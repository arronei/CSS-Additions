// A server that runs in the test page, for the external queries tests. Load after /resources/testharness.js and
// helpers.js. A service worker, page-server-worker.js, hands each request under support/page-server/ to the page, so a
// test can see what was requested (its mode, credentials, destination, referrer, and so on) and answer with any
// headers, at any time. Cross-origin URLs work too, but their CORS checks don't run, because the answer comes from the
// worker: use answer.py for those.
//
//   const server = page_server();                      // once in a file, before its tests
//   promise_test(async (t) => {
//     const source = server.serve((request) => api_answer(true));
//     add_style(t, `@api --x url("${source.url}"); @param(--x) {}`);
//     …
//     source.requests;                                 // what was asked, in order
//   });
//
// A handler returns { status, headers, body, delay, redirect } or { networkError: true }, or a promise of one. With
// `stall`, the headers and half of the body are sent at once, and the rest after that many ms, or never if it is null;
// source.bodies then gets 'finished', or 'canceled' if the user agent aborted the fetch first.
'use strict';

const API_TYPE = 'application/external-query+json';

// An answer of an @api source.
const api_answer = (result, { headers = {}, ...rest } = {}) =>
  ({ headers: { 'Content-Type': API_TYPE, ...headers }, body: JSON.stringify({ result }), ...rest });

// A module. `optIn` is the value of its External-Query-Module header, or null for none.
const module_answer = (text, { headers = {}, optIn = '?1', ...rest } = {}) =>
  ({ headers: { 'Content-Type': 'text/javascript', ...(optIn !== null && { 'External-Query-Module': optIn }), ...headers }, body: text, ...rest });

const sheet_answer = (text) => ({ headers: { 'Content-Type': 'text/css' }, body: text });

function page_server() {
  const handlers = new Map(); // id -> { handler, requests, bodies }
  let registration;
  navigator.serviceWorker?.addEventListener('message', async ({ data, ports: [port] }) => {
    const id = /\/page-server\/([^/?]+)/.exec(data.url)?.[1];
    const entry = handlers.get(id);
    if (!entry) return;
    entry.requests.push(data);
    port.onmessage = (event) => entry.bodies.push(event.data);
    port.postMessage(await entry.handler(data));
  });
  promise_setup(async () => {
    assert_true(isSecureContext, 'this file needs a secure context');
    // The scope is this page alone, so files that run at the same time don't share a worker.
    registration = await navigator.serviceWorker.register('support/page-server-worker.js', { scope: location.pathname });
    if (!navigator.serviceWorker.controller) {
      await new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    }
  });
  add_completion_callback(() => registration?.unregister());
  return {
    // Serves a new URL. `name` ends the URL's path, and `origin` is its origin.
    serve(handler, { name = 'answer', origin = location.origin } = {}) {
      const id = crypto.randomUUID();
      const requests = [];
      const bodies = [];
      handlers.set(id, { handler, requests, bodies });
      const { pathname } = new URL(`support/page-server/${id}/${name}`, location.href);
      return { url: origin + pathname, requests, bodies };
    },
  };
}
