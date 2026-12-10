// Polyfill for outline-radius: https://arronei.github.io/CSS-Additions/outline-radius/spec/
//
// Browsers drop `outline-radius`, so this script rewrites it in the page's style sheets to a custom property,
// --outline-radius, registered so that it isn't inherited. A script can't reshape the browser's outline, so while the
// focused element has an outline and an outline-radius, the script hides that outline and draws one of its own: a box
// at the outline's inner edge, with the radii as its border-radius, and an outline at zero offset. Browsers already
// draw an outline along border-radius, so that gives the spec's shape, outer edge included.
//
// TODO: arronei: only the focused element gets a ring, which covers focus rings, the main use. An outline on an element
// that isn't focused keeps its native shape. Drawing those means watching every element a rule matches.
// TODO: arronei: the ring is redrawn from getBoundingClientRect() every frame while it is shown. It isn't clipped by
// scrolling ancestors as a real outline is, and it doesn't rotate or skew with the element.
(() => {
  'use strict';

  if (CSS.supports('outline-radius', '0')) return;

  const PROP = '--outline-radius';
  try {
    CSS.registerProperty({ name: PROP, syntax: '*', inherits: false });
  } catch {
    // Registered already, by another copy of this script.
  }

  const USES = /(^|[\s;{])outline-radius(\s*:)/i; // Not -moz-outline-radius, --outline-radius, or @supports (...).
  const PATTERN = new RegExp(USES, 'gi');
  const REPLACEMENT = `$1${PROP}$2`;
  const TOP_LAYER = ':popover-open, :modal, :fullscreen';

  // ---------------------------------------------------------------------------------------------------------------
  // The ring

  const ring = document.createElement('outline-radius-polyfill');
  ring.setAttribute('aria-hidden', 'true');
  let target = null; // The element whose outline the ring replaces.
  let color = ''; // Its outline color, read before it was hidden.
  let inline = null; // Its inline outline-color and priority, to put back.
  let x = 0;
  let y = 0;

  function focused() {
    let el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    return el === document.body || el === document.documentElement ? null : el;
  }

  // The element's outline-radius, if it has an outline the polyfill should draw, or ''.
  function radiusOf(el) {
    const style = getComputedStyle(el);
    const value = style.getPropertyValue(PROP).trim();
    if (!value || value === 'auto' || !CSS.supports('border-radius', value)) return ''; // The same syntax, without auto.
    // The spec lets the user agent keep its own shape for outline-style: auto.
    if (style.outlineStyle === 'none' || style.outlineStyle === 'auto' || !parseFloat(style.outlineWidth)) return '';
    return value;
  }

  // The radii as a border-radius on the ring, whose box is the inner edge, not the element's border box. Percentages
  // refer to the border box, so they become lengths: of its width before the slash, and of its height after it.
  function radiiFor(value, width, height) {
    let depth = 0;
    let slash = -1;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === '(') depth++;
      else if (value[i] === ')') depth--;
      else if (value[i] === '/' && !depth) slash = i;
    }
    const across = slash < 0 ? value : value.slice(0, slash);
    const down = slash < 0 ? value : value.slice(slash + 1);
    const lengths = (radii, size) => radii.replace(/([+-]?[\d.]+(?:e[+-]?\d+)?)%/gi, `calc($1 * ${size}px / 100)`);
    return `${lengths(across, width)} / ${lengths(down, height)}`;
  }

  function start(el) {
    target = el;
    color = getComputedStyle(el).outlineColor;
    inline = [el.style.getPropertyValue('outline-color'), el.style.getPropertyPriority('outline-color')];
    el.style.setProperty('outline-color', 'transparent', 'important');
    x = y = 0;
    ring.style.cssText = 'position: fixed; left: 0; top: 0;';
    // In the top layer, the ring has to be in the same top layer to paint over the element.
    const layer = el.closest(TOP_LAYER);
    (layer && layer !== el ? layer : document.body).append(ring);
  }

  function stop() {
    if (!target) return;
    target.style.setProperty('outline-color', ...inline);
    ring.remove();
    target = null;
  }

  function draw(value) {
    const style = getComputedStyle(target);
    const box = target.getBoundingClientRect();
    // Where the last frame put the ring gives its containing block's origin, which a transformed ancestor can move.
    const at = ring.getBoundingClientRect();
    const originX = at.left - x;
    const originY = at.top - y;
    const offset = parseFloat(style.outlineOffset) || 0;
    x = box.left - offset - originX;
    y = box.top - offset - originY;
    ring.style.cssText = `
      display: block; position: fixed; left: ${x}px; top: ${y}px; z-index: 2147483647;
      width: ${Math.max(0, box.width + 2 * offset)}px; height: ${Math.max(0, box.height + 2 * offset)}px;
      margin: 0; padding: 0; border: 0; box-sizing: border-box; background: none; pointer-events: none;
      font-size: ${style.fontSize}; border-radius: ${radiiFor(value, box.width, box.height)};
      outline: ${style.outlineWidth} ${style.outlineStyle} ${color}; outline-offset: 0;`;
  }

  // Runs on focus changes and input, and every frame while a ring is shown, so the ring follows scrolling, layout,
  // and transitions of the outline's offset and width.
  let frame = 0;
  const schedule = () => (frame ||= requestAnimationFrame(tick));
  function tick() {
    frame = 0;
    const el = focused();
    const value = el ? radiusOf(el) : '';
    if (el !== target || !value) stop();
    if (!value) return;
    if (!target) start(el);
    draw(value);
    schedule();
  }
  for (const type of ['focusin', 'focusout', 'keydown', 'keyup', 'pointerdown', 'pointerup']) {
    addEventListener(type, schedule, { capture: true, passive: true });
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Rewriting style sheets

  const written = new WeakMap(); // <style> -> the text this script wrote
  const taken = new WeakSet(); // <link> elements already read

  async function rewrite(el) {
    if (el instanceof HTMLStyleElement) {
      if (!el.sheet || written.get(el) === el.textContent || !USES.test(el.textContent)) return;
      const text = el.textContent.replace(PATTERN, REPLACEMENT);
      written.set(el, text);
      el.textContent = text;
    } else if (el.href && !taken.has(el)) {
      taken.add(el);
      let text;
      try {
        text = await (await fetch(el.href)).text();
      } catch {
        return; // A cross-origin style sheet without CORS can't be read.
      }
      if (!USES.test(text)) return;
      const style = document.createElement('style');
      style.media = el.media;
      style.textContent = text.replace(PATTERN, REPLACEMENT)
        .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, q, url) => `url(${q}${new URL(url, el.href).href}${q})`);
      written.set(style, style.textContent);
      el.after(style);
      el.disabled = true;
    }
    schedule();
  }

  function update() {
    document.querySelectorAll('style, link[rel~="stylesheet" i]').forEach(rewrite);
    for (const el of document.querySelectorAll('[style*="outline-radius" i]')) {
      const text = el.getAttribute('style');
      if (USES.test(text)) el.setAttribute('style', text.replace(PATTERN, REPLACEMENT));
    }
    schedule();
  }

  // Adding and removing the ring isn't a change to the page.
  const ours = (m) => m.type === 'childList' && [...m.addedNodes, ...m.removedNodes].every((n) => n === ring);
  new MutationObserver((mutations) => {
    if (!mutations.every(ours)) update();
  }).observe(document, { childList: true, subtree: true, characterData: true });
  addEventListener('DOMContentLoaded', update);

  window.OutlineRadius = {
    // Re-read the style sheets and style attributes, for example after script sets a style attribute.
    update,
  };

  update();
})();
