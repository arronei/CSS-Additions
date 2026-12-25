/*
 * Polyfill for :broken and ::fallback on <img>.
 *
 * It marks a failed image with a data-broken attribute, then rewrites the page's style sheets:
 *   :broken     -> [data-broken]
 *   ::fallback  -> ::before
 * and adds the rewritten copy as a new <style>. Browsers draw ::before on a failed <img> that has alt text,
 * though no spec says they must, so this works in Chromium and Firefox and not in Safari.
 *
 * TODO: arronei: only <style> elements and same-origin <link rel=stylesheet> are rewritten, not
 * constructed style sheets or @import. Add them if a page needs it.
 * The spec keeps ::before and ::after on a failed image and puts ::fallback between them. This polyfill uses up
 * ::before for ::fallback, so a page's own img::before rule and its ::fallback rule land on the same box.
 * TODO: arronei: the browser's own icon and alt text still draw next to the ::before content. Hiding
 * them without a spec'd hook isn't possible, so `content: normal` and the author's content show together.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
 */
(() => {
  if (CSS.supports('selector(::fallback)')) return; // Supported natively.
  const mark = img => img.toggleAttribute('data-broken', img.complete && !img.naturalWidth && !!img.currentSrc);

  // error and load don't bubble, but a capturing listener on document still sees them.
  for (const type of ['error', 'load'])
    document.addEventListener(type, e => e.target instanceof HTMLImageElement && mark(e.target), true);

  const rewrite = css => css.replace(/::fallback/g, '::before').replace(/:broken/g, '[data-broken]');
  const run = () => {
    document.querySelectorAll('img').forEach(mark);
    const sources = [...document.querySelectorAll('style')].map(s => s.textContent);
    const links = [...document.querySelectorAll('link[rel~=stylesheet]')]
      .filter(l => new URL(l.href, location).origin === location.origin)
      .map(l => fetch(l.href).then(r => r.text()).catch(() => ''));

    Promise.all(links).then(texts => {
      let css = [...sources, ...texts].filter(t => /:broken|::fallback/.test(t)).map(rewrite).join('\n');
      // A failed <img> with alt text turns inline and ignores width and height. The spec's box keeps them.
      // Flex puts ::before first and as tall as the image, so the native icon and text fall below it and are clipped.
      if (css) css = 'img[data-broken]{display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box}\n' +
        'img[data-broken]::before{flex:none;height:100%;box-sizing:border-box}\n' + css;
      if (css) document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
    });
  };

  // The style sheets don't exist yet when the script is in <head>.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
