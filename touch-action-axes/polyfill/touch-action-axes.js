/*
 * Polyfill for `touch-action: pan-inline-axis` and `pan-block-axis`, as defined in ../spec/index.bs.
 *
 * Load it once, in the <head>:  <script src="touch-action-axes.js"></script>
 *
 * Browsers drop the unknown values, so this rewrites the page's CSS text before they do: every `touch-action` with one of
 * them becomes the value for horizontal text, and a custom property that says that the declaration was rewritten. Then it
 * looks for elements in vertical text whose custom property says so, and swaps the axes of those with an attribute.
 * It rewrites <style> elements and style attributes in place, as they are added, and replaces same-origin
 * <link rel=stylesheet> sheets with a rewritten <style> at the same spot, so the cascade order is kept.
 *
 * TODO: arronei: an ordinary touch-action that wins over a rewritten one on the same element, in vertical text, is
 * swapped too. Pseudo-elements and shadow trees aren't looked at. Constructed style sheets, @import, and
 * el.style.touchAction = '...' aren't rewritten.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
 */
(() => {
  'use strict';
  if (CSS.supports('touch-action', 'pan-block-axis')) return;

  const DECLARATION = /(?<![\w-])touch-action\s*:([\w\s-]*)(!\s*important)?/gi;
  const AXES = ['pan-inline-axis', 'pan-block-axis', 'pinch-zoom'];
  const ATTRIBUTE = 'data-touch-action-axes';
  const PROPERTY = '--touch-action-axes';

  // The two values for horizontal and for vertical text, or null if the value has none of the keywords or isn't valid.
  const physical = (value) => {
    const words = value.trim().toLowerCase().split(/\s+/);
    if (!words.some((word) => word.endsWith('-axis')) || !words.every((word) => AXES.includes(word)) || new Set(words).size !== words.length) return null;
    const list = (inline, block) => [words.includes('pan-inline-axis') && inline, words.includes('pan-block-axis') && block,
      words.includes('pinch-zoom') && 'pinch-zoom'].filter(Boolean).join(' ');
    return [list('pan-x', 'pan-y'), list('pan-y', 'pan-x')];
  };
  const rewrite = (css) => css.replace(DECLARATION, (all, value, important = '') => {
    const values = physical(value);
    return values ? `touch-action:${values[0]}${important};${PROPERTY}:${values[1].replaceAll(' ', '_')}${important}` : all;
  });
  // Nothing is written back when nothing changes, so an invalid value doesn't keep the observer busy.
  const has = (css) => css && rewrite(css) !== css;

  CSS.registerProperty({ name: PROPERTY, syntax: '*', inherits: false });
  const style = document.createElement('style');
  style.textContent = ['pan-x', 'pan-y', 'pan-y pan-x', 'pan-x pinch-zoom', 'pan-y pinch-zoom', 'pan-y pan-x pinch-zoom']
    .map((value) => `[${ATTRIBUTE}="${value}"] { touch-action: ${value} !important; }`).join('\n');
  (document.head ?? document.documentElement).append(style);

  const fix = (node) => {
    if (node?.nodeType !== 1) return;
    if (node.localName === 'style' && has(node.textContent)) node.textContent = rewrite(node.textContent);
    if (has(node.getAttribute('style'))) node.setAttribute('style', rewrite(node.getAttribute('style')));
    if (node.localName === 'link' && node.relList.contains('stylesheet')) fixLink(node);
    node.querySelectorAll('style, [style], link[rel~=stylesheet]').forEach(fix);
  };

  const fixLink = async (link) => {
    if (link.dataset.touchActionAxes || new URL(link.href, location).origin !== location.origin) return;
    link.dataset.touchActionAxes = 'checked';
    const css = await fetch(link.href).then((r) => r.text()).catch(() => '');
    if (!has(css)) return;
    // Moved into a <style>, relative url()s would resolve against the page, so make them absolute first.
    const absolute = css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (_, q, url) => `url("${new URL(url, link.href)}")`);
    link.after(Object.assign(document.createElement('style'), { media: link.media, textContent: rewrite(absolute) }));
    link.disabled = true;
  };

  // Swaps the axes where the text is vertical.
  let waiting = false;
  const update = () => {
    waiting = false;
    for (const el of document.querySelectorAll('*')) {
      const computed = getComputedStyle(el);
      const value = computed.getPropertyValue(PROPERTY).trim().replaceAll('_', ' ');
      const wanted = value && computed.writingMode !== 'horizontal-tb' ? value : null;
      if (el.getAttribute(ATTRIBUTE) === wanted) continue;
      if (wanted) el.setAttribute(ATTRIBUTE, wanted); else el.removeAttribute(ATTRIBUTE);
    }
  };
  const later = () => {
    if (!waiting) requestAnimationFrame(update);
    waiting = true;
  };

  // Parser-inserted <style> text arrives as a child of the <style>, so changes inside a <style> fix the <style>.
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.attributeName === ATTRIBUTE) continue;
      const target = r.type === 'characterData' ? r.target.parentNode : r.target;
      if (r.type !== 'childList' || target?.localName === 'style') fix(target);
      else r.addedNodes.forEach(fix);
      later();
    }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true });
  addEventListener('load', later);
  addEventListener('resize', later);

  fix(document.documentElement);
  later();
})();
