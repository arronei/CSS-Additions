// Polyfill for Anchoring to the Pointer: https://arronei.github.io/CSS-Additions/pointer-anchor/spec/
//
// Browsers drop `position-anchor: pointer`, so this script rewrites it in the page's style sheets to an anchor name,
// --pointer-anchor-polyfill, that the cascade keeps. When a box with that name starts being displayed, the script
// records the point: it puts a zero-size anchor element at the last pointer position, in the box's containing block,
// and anchors the box to it. Everything else (position-area, anchor(), fallbacks, scrolling) is the browser's own
// anchor positioning.
(() => {
  'use strict';

  // Supported natively, or no anchor positioning to build on.
  if (CSS.supports('position-anchor', 'pointer') || !CSS.supports('anchor-name', '--a')) return;

  const NAME = '--pointer-anchor-polyfill';
  const USES = /(position-anchor\s*:\s*)pointer\b/i;
  const PATTERN = new RegExp(USES, 'gi');

  // ---------------------------------------------------------------------------------------------------------------
  // The last pointer position, and whether the user's last interaction was with a pointer.

  let last = null; // { x, y } in the viewport, or null.
  let pointerInitiated = false;

  function pointerInput(event) {
    if (!event.isTrusted) return; // Events that script dispatches don't count.
    if (!event.pointerType) {
      pointerInitiated = false; // A click or contextmenu from the keyboard or assistive technology.
      return;
    }
    if (event.isPrimary === false) return;
    last = { x: event.clientX, y: event.clientY };
    pointerInitiated = true;
  }
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'click', 'auxclick', 'contextmenu']) {
    addEventListener(type, pointerInput, { capture: true, passive: true });
  }
  for (const type of ['keydown', 'keyup']) {
    addEventListener(type, (event) => event.isTrusted && (pointerInitiated = false), { capture: true });
  }
  // A mouse or pen that leaves the window, or moves over a frame, gives no point. A finger that lifts keeps its point.
  addEventListener('pointerout', (event) => {
    if (event.isTrusted && !event.relatedTarget && event.pointerType !== 'touch') last = null;
  }, { capture: true });

  // ---------------------------------------------------------------------------------------------------------------
  // Recording the point

  const recorded = new Map(); // box -> { anchor element or null, the inline position-anchor it had }
  let count = 0;

  const usesPointer = (box) => recorded.has(box) || getComputedStyle(box).positionAnchor === NAME;

  function release(box) {
    const record = recorded.get(box);
    if (!record) return;
    recorded.delete(box);
    record.anchor?.remove();
    box.style.setProperty('position-anchor', record.inline);
  }

  // The record steps of the spec.
  function record(box) {
    release(box);
    if (getComputedStyle(box).positionAnchor !== NAME) return;
    const inline = box.style.getPropertyValue('position-anchor');
    if (!pointerInitiated || !last) {
      // No pointer, no point: behave as `auto`, which uses the implicit anchor element.
      recorded.set(box, { anchor: null, inline });
      box.style.setProperty('position-anchor', 'auto');
      return;
    }
    const style = getComputedStyle(box);
    const fixed = style.position === 'fixed' || box.matches(':popover-open, :modal');
    // A sibling with the same `position` has the same containing block, and comes first in tree order, so the box
    // can anchor to it. Measuring it at 0,0 gives the containing block's origin, through borders and scrolling.
    const anchor = document.createElement('pointer-anchor-polyfill');
    const name = `--pointer-anchor-${++count}`;
    anchor.setAttribute('aria-hidden', 'true');
    anchor.style.cssText = `position: ${fixed ? 'fixed' : 'absolute'}; left: 0; top: 0; width: 0; height: 0;
      margin: 0; padding: 0; border: 0; pointer-events: none; anchor-name: ${name};`;
    box.before(anchor);
    const origin = anchor.getBoundingClientRect();
    anchor.style.left = `${last.x - origin.left}px`;
    anchor.style.top = `${last.y - origin.top}px`;
    recorded.set(box, { anchor, inline });
    box.style.setProperty('position-anchor', name);
  }

  // Popovers and dialogs record the point when they are shown. The microtask runs after showPopover() or showModal()
  // has put the box in the top layer, and before the next rendering.
  document.addEventListener('beforetoggle', (event) => {
    if (event.newState === 'open') queueMicrotask(() => record(event.target));
  }, { capture: true });
  document.addEventListener('toggle', async (event) => {
    if (event.newState !== 'closed' || !recorded.has(event.target)) return;
    await Promise.all(event.target.getAnimations().map((a) => a.finished.catch(() => {}))); // An exit transition.
    if (!event.target.matches(':popover-open, [open]')) release(event.target);
  }, { capture: true });

  // Other boxes record it when they start generating boxes, which a change to the DOM causes.
  // TODO: arronei: a box shown by a selector such as :hover, with no change to the DOM, isn't noticed. Checking every
  // element under a changed one is O(n) per change; matching the rewritten selectors would be cheaper.
  const displayed = new WeakMap();
  function check(roots) {
    for (const root of roots) {
      for (const box of [root, ...root.querySelectorAll('*')]) {
        // Popovers and dialogs are handled by their toggle events.
        if (box.localName === 'pointer-anchor-polyfill' || box.hasAttribute('popover') ||
          box instanceof HTMLDialogElement || !usesPointer(box)) continue;
        const now = box.checkVisibility();
        if (now && !displayed.get(box)) record(box);
        if (!now) release(box);
        displayed.set(box, now);
      }
    }
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Rewriting style sheets

  const written = new WeakMap(); // <style> -> the text this script wrote
  const taken = new WeakSet(); // <link> elements already read

  async function rewrite(el) {
    if (el instanceof HTMLStyleElement) {
      if (!el.sheet || written.get(el) === el.textContent || !USES.test(el.textContent)) return;
      const text = el.textContent.replace(PATTERN, `$1${NAME}`);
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
      style.textContent = text.replace(PATTERN, `$1${NAME}`)
        .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, q, url) => `url(${q}${new URL(url, el.href).href}${q})`);
      written.set(style, style.textContent);
      el.after(style);
      el.disabled = true;
    }
  }

  function update(roots = [document.documentElement]) {
    document.querySelectorAll('style, link[rel~="stylesheet" i]').forEach(rewrite);
    for (const el of document.querySelectorAll('[style*="position-anchor" i]')) {
      if (USES.test(el.getAttribute('style')) && !recorded.has(el)) el.style.setProperty('position-anchor', NAME);
    }
    check(roots.filter((root) => root.isConnected));
  }

  new MutationObserver((mutations) => {
    const roots = new Set();
    for (const m of mutations) {
      if (m.type === 'attributes') roots.add(m.target);
      for (const node of m.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) roots.add(node);
      if (m.target.localName === 'style') roots.add(document.documentElement);
    }
    update([...roots]);
  }).observe(document, {
    childList: true, subtree: true, characterData: true, attributes: true,
    attributeFilter: ['class', 'style', 'hidden', 'open', 'id'],
  });
  addEventListener('DOMContentLoaded', () => update());

  window.PointerAnchor = {
    // Re-read the style sheets and check every element, for example after showing a box without changing the DOM.
    update: () => update(),
    // Record the point for one box now, as the spec's host-language hook would.
    record,
    // The last pointer position, or null.
    get lastPointerPosition() {
      return last && { ...last };
    },
    // For tests, which can't fire trusted events: pretend the last interaction was the pointer at { x, y }, or with
    // null, the keyboard.
    pretend(point) {
      if (point) last = { ...point };
      pointerInitiated = Boolean(point);
    },
  };

  update();
})();
