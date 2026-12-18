// For the ::fallback reftests. Load it in the <head>, before the elements it waits for. Once every img, image button,
// object, and SVG image on the page has loaded or failed, every URL listed in the root's data-wait-for (a video's
// poster, which fires no event) has been fetched, and Ahem has loaded, the reftest-wait class comes off the root, so
// the page is captured.
'use strict';
(() => {
  const settled = new WeakSet();
  const done = new Map();
  const mark = (event) => {
    settled.add(event.target);
    done.get(event.target)?.();
  };
  // load and error don't bubble, but a capturing listener on the document sees them.
  document.addEventListener('load', mark, true);
  document.addEventListener('error', mark, true);
  const wait = (el) => new Promise((resolve) => {
    if (settled.has(el) || (el instanceof HTMLImageElement && el.complete)) resolve();
    else done.set(el, resolve);
  });
  document.addEventListener('DOMContentLoaded', async () => {
    const waits = [...document.querySelectorAll('img[src], input[type=image], object[data], image')].map(wait);
    for (const url of (document.documentElement.dataset.waitFor ?? '').split(' ').filter(Boolean)) {
      const image = new Image();
      image.src = url;
      waits.push(image.decode().catch(() => {}));
    }
    await Promise.all(waits);
    await document.fonts.load('20px Ahem');
    await document.fonts.ready;
    for (let i = 0; i < 2; i++) await new Promise((resolve) => requestAnimationFrame(() => resolve()));
    document.documentElement.classList.remove('reftest-wait');
  });
})();
