// The demo's pretend server. The answers of an @api source and the modules of an @script source need response headers
// that a static site can't send, so this service worker hands each request under demo/pretend/ to the demo page, which
// says how to answer. It is part of the demo, not of the feature, and it touches no other request.
'use strict';

addEventListener('install', () => skipWaiting());
addEventListener('activate', (event) => event.waitUntil(clients.claim()));
addEventListener('fetch', (event) => {
  if (event.request.url.startsWith(new URL('pretend/', registration.scope).href)) event.respondWith(answer(event.request));
});

async function answer(request) {
  // The page that a request is for is named in its path: pretend/<page>/<number>/<name>.
  const data = { url: request.url, method: request.method, accept: request.headers.get('Accept'), mode: request.mode, credentials: request.credentials };
  const reply = await new Promise((resolve) => {
    clients.matchAll({ type: 'window' }).then((pages) => {
      for (const page of pages) {
        const { port1, port2 } = new MessageChannel();
        port1.onmessage = (event) => resolve(event.data);
        page.postMessage(data, [port2]); // only the page with that name replies
      }
    });
  });
  await new Promise((resolve) => setTimeout(resolve, reply.delay ?? 0));
  return new Response(reply.body ?? null, { status: reply.status ?? 200, headers: reply.headers });
}
