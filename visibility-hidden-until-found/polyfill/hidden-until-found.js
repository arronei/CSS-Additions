/*
 * Polyfill for `visibility: hidden-until-found`, as defined in ../spec/index.bs.
 *
 * Load it once, in the <head>:  <script src="hidden-until-found.js"></script>
 *
 * Browsers drop the unknown value, so this rewrites the page's CSS text before they do: every
 * `visibility: hidden-until-found` becomes `content-visibility: hidden`, which find-in-page can search where HTML can open
 * the element, and declarations that leave nothing of the box. It rewrites <style> elements and style attributes in
 * place, as they are added, and replaces same-origin <link rel=stylesheet> sheets with a rewritten <style> at the same
 * spot, so the cascade order is kept.
 *
 * TODO: arronei: author rules that set position, padding, border, and so on still win over these declarations. The
 * element itself can take focus. Constructed style sheets, @import, cross-origin sheets, and el.style.visibility = '...'
 * aren't rewritten.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
 */
(() => {
  'use strict';
  if (CSS.supports('visibility', 'hidden-until-found')) return;

  const VALUE = /visibility\s*:\s*hidden-until-found\s*(!\s*important)?/gi;
  const CLASS = ['content-visibility:hidden', 'position:absolute', 'width:0', 'height:0', 'min-width:0', 'min-height:0',
    'margin:0', 'padding:0', 'border-width:0', 'outline:0', 'background:none', 'box-shadow:none', 'pointer-events:none'];
  const rewrite = (css) => css.replace(VALUE, (_, important) => CLASS.map((d) => d + (important ? '!important' : '')).join(';'));
  const has = (css) => css && css.search(VALUE) !== -1;

  const fix = (node) => {
    if (node?.nodeType !== 1) return;
    if (node.localName === 'style' && has(node.textContent)) node.textContent = rewrite(node.textContent);
    if (has(node.getAttribute('style'))) node.setAttribute('style', rewrite(node.getAttribute('style')));
    if (node.localName === 'link' && node.relList.contains('stylesheet')) fixLink(node);
    node.querySelectorAll('style, [style], link[rel~=stylesheet]').forEach(fix);
  };

  const fixLink = async (link) => {
    if (link.dataset.hiddenUntilFound || new URL(link.href, location).origin !== location.origin) return;
    link.dataset.hiddenUntilFound = 'checked';
    const css = await fetch(link.href).then((r) => r.text()).catch(() => '');
    if (!has(css)) return;
    // Moved into a <style>, relative url()s would resolve against the page, so make them absolute first.
    const absolute = css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (_, q, url) => `url("${new URL(url, link.href)}")`);
    link.after(Object.assign(document.createElement('style'), { media: link.media, textContent: rewrite(absolute) }));
    link.disabled = true;
  };

  // Parser-inserted <style> text arrives as a child of the <style>, so changes inside a <style> fix the <style>.
  new MutationObserver((records) => {
    for (const r of records) {
      const target = r.type === 'characterData' ? r.target.parentNode : r.target;
      if (r.type !== 'childList' || target.localName === 'style') fix(target);
      else r.addedNodes.forEach(fix);
    }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributeFilter: ['style'] });

  fix(document.documentElement);
})();
