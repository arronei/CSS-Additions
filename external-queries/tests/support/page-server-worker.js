// The service worker of page-server.js: hands each request under support/page-server/ to the test page.
'use strict';

addEventListener('install', () => skipWaiting());
addEventListener('activate', (event) => event.waitUntil(clients.claim()));
addEventListener('fetch', (event) => {
  if (new URL(event.request.url).pathname.includes('/page-server/')) event.respondWith(answer(event.request));
});

async function answer(request) {
  const { url, method, mode, credentials, destination, referrer, referrerPolicy, integrity, cache } = request;
  const data = { url, method, mode, credentials, destination, referrer, referrerPolicy, integrity, cache,
    headers: Object.fromEntries(request.headers) };
  // The page is the one window whose URL is the worker's scope. It may not be the client that made the request, which
  // can be a frame in it.
  const pages = await clients.matchAll({ type: 'window', includeUncontrolled: true });
  let tell; // sends the page a message about this request
  const reply = await new Promise((resolve) => {
    for (const page of pages) {
      if (!page.url.startsWith(registration.scope)) continue;
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = (event) => { tell = (message) => port1.postMessage(message); resolve(event.data); };
      page.postMessage(data, [port2]);
    }
  });
  if (reply.delay) await new Promise((resolve) => setTimeout(resolve, reply.delay));
  if (reply.networkError) return Response.error();
  if (reply.redirect) return Response.redirect(new URL(reply.redirect, url), 302);
  if (reply.stall !== undefined) {
    // The headers and half of the body come at once, and the rest after `stall` ms, or never if it is null.
    const bytes = new TextEncoder().encode(reply.body);
    let timer;
    const body = new ReadableStream({
      start(controller) {
        controller.enqueue(bytes.slice(0, bytes.length / 2));
        if (reply.stall === null) return;
        timer = setTimeout(() => { controller.enqueue(bytes.slice(bytes.length / 2)); controller.close(); tell('finished'); }, reply.stall);
      },
      cancel() { clearTimeout(timer); tell('canceled'); },
    });
    return new Response(body, { status: reply.status ?? 200, headers: reply.headers });
  }
  return new Response(reply.body ?? null, { status: reply.status ?? 200, headers: reply.headers });
}
