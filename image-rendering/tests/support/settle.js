// For reftests. The page's root element has class="reftest-wait", and settle() removes it, so the page is captured,
// once every image has been decoded and about half a second of frames has been drawn, and no sooner than `least`
// milliseconds from now. A browser can decode and draw an image after the load event, after a script changes it, or
// after a transition ends, and only the picture it settles on is specified.
//
// It runs by itself after the load event. A page that has something to do first loads this with data-called, and calls
// settle() when that is done.
'use strict';

async function settle(least = 0) {
  const start = performance.now();
  const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
  await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
  for (let i = 0; i < 30 || performance.now() - start < least; i++) await frame();
  document.documentElement.classList.remove('reftest-wait');
}

if (!document.currentScript.hasAttribute('data-called')) addEventListener('load', () => settle());
