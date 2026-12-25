// Polyfill for Relative Stacking: https://arronei.github.io/CSS-Additions/z-index/spec/
//
// Browsers drop `z-index: top-most` and `z-index: stack(--card, 1)`, so this script rewrites them in the page's style
// sheets and style attributes to `z-index: var(--zr-level, MARK); --zr-spec: <the original value>`. MARK is an
// integer the author won't use, and tells the script that the rewritten declaration won the cascade. The script then
// finds each such element's stack level by the spec's rules and sets it in --zr-level, which the declaration reads.
// Painting is the browser's own.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('z-index', 'top-most')) return; // Supported natively.

  const MARK = '2147480001';
  const USES = /z-index\s*:\s*((?:top-most|bottom-most|stack\([^)]*\))\s*)(!important)?/i;
  const PATTERN = new RegExp(USES, 'gi');
  const swap = (text) => text.replace(PATTERN, (all, value, important = '') =>
    `z-index: var(--zr-level, ${MARK})${important}; --zr-spec: ${value.trim()}${important}`);

  // Custom properties inherit; these must not, or a child would read its parent's level.
  for (const name of ['--zr-level', '--zr-spec']) {
    try { CSS.registerProperty({ name, syntax: '*', inherits: false }); } catch { /* already registered */ }
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Stacking contexts

  const root = document.documentElement;
  const css = (el) => getComputedStyle(el);

  const flexOrGrid = (el) => el.parentElement && /flex|grid/.test(css(el.parentElement).display);

  // An element whose z-index is an integer, and that it applies to, has a stack level.
  const hasLevel = (el, s) => s.zIndex !== 'auto' && (s.position !== 'static' || flexOrGrid(el));

  function establishes(el) {
    if (el === root) return true;
    const s = css(el);
    return hasLevel(el, s) || s.position === 'fixed' || s.position === 'sticky' || Number(s.opacity) < 1 ||
      ['transform', 'scale', 'rotate', 'translate', 'filter', 'backdropFilter', 'perspective', 'clipPath', 'maskImage']
        .some((p) => s[p] && s[p] !== 'none') ||
      (s.mixBlendMode !== 'normal') || s.isolation === 'isolate' ||
      /transform|opacity|filter|perspective|clip-path|mask/.test(s.willChange) ||
      /paint|layout|strict|content/.test(s.contain) || /size/.test(s.containerType) ||
      el.matches(':popover-open, :modal');
  }

  function contextOf(el) {
    let p = el.parentElement;
    while (p && !establishes(p)) p = p.parentElement;
    return p || root;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Finding levels

  const written = new Set(); // elements that have --zr-level set inline

  function parse(text) {
    const m = /^(top-most|bottom-most)$|^stack\(\s*(--[\w-]+|anchor)\s*(?:,\s*([+-]?\d+)\s*)?\)$/i.exec(text);
    if (!m) return null;
    return m[1] ? { kind: m[1].toLowerCase() } : { kind: 'stack', name: m[2], n: m[3] === undefined ? 1 : Number(m[3]) };
  }

  // The element a name refers to: the last one before the box in tree order, as for an anchor.
  function referenced(box, name) {
    if (name === 'anchor') {
      const named = css(box).positionAnchor;
      if (named && named !== 'auto' && named !== 'none') return referenced(box, named);
      return box.id ? document.querySelector(`[popovertarget="${CSS.escape(box.id)}"]`) : null;
    }
    let found = null;
    for (const el of document.querySelectorAll('*')) {
      if (el === box || !(el.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
      if ((css(el).anchorName || '').split(/\s*,\s*/).includes(name)) found = el;
    }
    return found;
  }

  function resolveAll() {
    for (const el of written) el.style.removeProperty('--zr-level');
    written.clear();

    const specs = new Map(); // element -> parsed value, for every element whose rewritten declaration won
    for (const el of document.querySelectorAll('*')) {
      const s = css(el);
      if (s.zIndex !== MARK) continue;
      const spec = parse(s.getPropertyValue('--zr-spec').trim());
      if (spec) specs.set(el, spec);
    }
    if (!specs.size) return;

    const levels = new Map(); // element -> its used level, once found
    const working = new Set(); // elements being found, to catch a cycle

    // The level of an element that is a child of a stacking context, or null if it has none.
    function levelOf(el) {
      if (specs.has(el)) return find(el);
      const s = css(el);
      return hasLevel(el, s) ? parseInt(s.zIndex, 10) : null;
    }

    // The peer of a stack() box: the reference, or its nearest ancestor, that is a child of the box's stacking
    // context. Null if there is none.
    function peerOf(el, spec) {
      const ctx = contextOf(el);
      let peer = referenced(el, spec.name);
      while (peer && peer !== root && contextOf(peer) !== ctx) peer = peer.parentElement;
      return peer && peer !== root && peer !== el && !el.contains(peer) && contextOf(peer) === ctx ? peer : null;
    }

    // Whether a box is top-most or bottom-most, or is stack() on a peer that is, through any number of references.
    function dependsOnExtreme(el, seen = new Set()) {
      const spec = specs.get(el);
      if (!spec || seen.has(el)) return false;
      if (spec.kind === 'top-most' || spec.kind === 'bottom-most') return true;
      seen.add(el);
      const peer = peerOf(el, spec);
      return !!peer && dependsOnExtreme(peer, seen);
    }

    // Levels past the largest integer are clamped. (The spec also keeps top-most on top of a box that shares the
    // clamped level; this script can't change painting order within a level.)
    const MAX_LEVEL = 2147483647;
    const clamp = (n) => Math.max(-MAX_LEVEL, Math.min(MAX_LEVEL, n));

    function find(el) {
      if (levels.has(el)) return levels.get(el);
      if (working.has(el)) return null; // A cycle.
      working.add(el);
      const spec = specs.get(el);
      const ctx = contextOf(el);
      let level = null;
      if (spec.kind === 'top-most' || spec.kind === 'bottom-most') {
        const top = spec.kind === 'top-most';
        let best = null;
        for (const other of ctx.querySelectorAll('*')) {
          if (other === el || contextOf(other) !== ctx) continue;
          if (dependsOnExtreme(other)) continue; // Only ordinary boxes count, so an extreme can't be in a cycle.
          const l = levelOf(other);
          if (l !== null) best = best === null ? l : top ? Math.max(best, l) : Math.min(best, l);
        }
        level = clamp(best === null ? 0 : top ? best + 1 : best - 1);
      } else {
        const peer = peerOf(el, spec);
        if (peer) {
          const base = levelOf(peer) ?? 0; // auto counts as 0
          level = clamp(base + spec.n); // A negative n is below.
        }
      }
      working.delete(el);
      levels.set(el, level);
      return level;
    }

    for (const el of specs.keys()) {
      const level = find(el);
      // No reference or a cycle is auto, as the spec says.
      el.style.setProperty('--zr-level', level === null ? 'auto' : String(level));
      written.add(el);
    }
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Rewriting style sheets, and running

  const done = new WeakMap(); // <style> -> the text this script wrote
  const taken = new WeakSet(); // <link> elements already read

  async function rewrite(el) {
    if (el instanceof HTMLStyleElement) {
      if (!el.sheet || done.get(el) === el.textContent || !USES.test(el.textContent)) return;
      done.set(el, el.textContent = swap(el.textContent));
    } else if (el.href && !taken.has(el)) {
      taken.add(el);
      let text;
      try { text = await (await fetch(el.href)).text(); } catch { return; } // No CORS: can't be read.
      if (!USES.test(text)) return;
      const style = document.createElement('style');
      style.media = el.media;
      style.textContent = swap(text)
        .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, q, url) => `url(${q}${new URL(url, el.href).href}${q})`);
      done.set(style, style.textContent);
      el.after(style);
      el.disabled = true;
      schedule();
    }
  }

  function update() {
    document.querySelectorAll('style, link[rel~="stylesheet" i]').forEach(rewrite);
    for (const el of document.querySelectorAll('[style*="z-index" i]')) {
      const style = el.getAttribute('style');
      if (USES.test(style)) el.setAttribute('style', swap(style));
    }
    resolveAll();
    observer.takeRecords(); // Don't react to this script's own writes.
  }

  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    const run = () => { if (queued) { queued = false; update(); } };
    requestAnimationFrame(run);
    setTimeout(run, 50); // A background tab doesn't run animation frames.
  }

  // TODO: arronei: every change re-reads every element, which is O(n) per frame. Tracking just the elements that use
  // the rewritten properties, and the ones they can depend on, would be cheaper.
  const observer = new MutationObserver(schedule);
  observer.observe(document, {
    childList: true, subtree: true, characterData: true, attributes: true,
    attributeFilter: ['class', 'style', 'id', 'hidden', 'open', 'popover'],
  });
  addEventListener('DOMContentLoaded', update);
  addEventListener('resize', schedule);
  document.addEventListener('toggle', schedule, { capture: true });

  window.RelativeStacking = {
    // Re-read the style sheets and find every level again, for example after a change the observer can't see, such as
    // a :hover rule that changes a transform.
    update,
  };

  update();
})();
