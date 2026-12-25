// Polyfill for Anchoring to the Pointer: https://arronei.github.io/CSS-Additions/pointer-anchor/spec/
//
// Browsers drop `position-anchor: pointer`, so this script rewrites it in the page's style sheets to an anchor name,
// --pointer-anchor-polyfill, that the cascade keeps. When a box with that name starts being displayed, the script
// records the point: it puts a zero-size anchor element at the last pointer position, in the box's containing block,
// and anchors the box to it. Everything else (position-area, anchor(), fallbacks, scrolling) is the browser's own
// anchor positioning.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  // Supported natively, or no anchor positioning to build on.
  if (CSS.supports('position-anchor', 'pointer') || !CSS.supports('anchor-name', '--a')) return;

  const NAME = '--pointer-anchor-polyfill';
  const USES = /(position-anchor\s*:\s*)pointer\b/i;
  const PATTERN = new RegExp(USES, 'gi');

  // ---------------------------------------------------------------------------------------------------------------
  // The last pointer position (where a mouse or pen is resting), and the triggering interaction (the user's most
  // recent action, with its point if a pointer made it).

  const MOVE = 8; // How far a mouse has to move after typing before it counts as the user's latest interaction.
  let last = null; // { x, y } in the viewport, or null.
  let resting = false; // Whether the latest interaction was a mouse or pen moving or pressing.
  let movedFrom = null; // Where the pointer was at the last interaction that wasn't pointer input.
  let trigger = null; // { point: { x, y } or null, time, pinned }

  function notPointer(action) {
    if (action) trigger = { point: null, time: performance.now() };
    resting = false;
    movedFrom = last;
  }

  function pointerInput(event) {
    if (!event.isTrusted) return; // Events that script dispatches don't count.
    const action = event.type !== 'pointermove';
    if (!event.pointerType) return notPointer(action); // A click or contextmenu from the keyboard or assistive technology.
    const point = { x: event.clientX, y: event.clientY };
    if (action) trigger = { point, time: performance.now() }; // From any pointer, primary or not.
    if (event.pointerType === 'touch') {
      resting = false; // A finger isn't anywhere once it lifts.
      return;
    }
    if (document.pointerLockElement) {
      last = null; // A locked pointer has no position on the page.
      return;
    }
    const bumped = !action && !resting && movedFrom && Math.hypot(point.x - movedFrom.x, point.y - movedFrom.y) < MOVE;
    last = point;
    if (bumped) return;
    resting = true;
    movedFrom = null;
  }
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'click', 'auxclick', 'contextmenu']) {
    addEventListener(type, pointerInput, { capture: true, passive: true });
  }
  for (const type of ['keydown', 'keyup']) {
    addEventListener(type, (event) => event.isTrusted && notPointer(true), { capture: true });
  }
  // A mouse or pen that leaves the window, or moves over a frame, gives no point.
  addEventListener('pointerout', (event) => {
    if (event.isTrusted && !event.relatedTarget && event.pointerType !== 'touch') last = null;
  }, { capture: true });

  // The initiating point of a box that is about to be recorded, or null if it isn't pointer-initiated. `at` is the
  // event or point that the host language passed, if any.
  function initiatingPoint(at) {
    if (at instanceof Event) return at.isTrusted && at.pointerType ? { x: at.clientX, y: at.clientY } : null;
    if (at) return { x: at.x, y: at.y };
    // The triggering interaction is current while its event is dispatched (approximated as the same 50 ms) and
    // while the window still has transient activation.
    if (trigger && (trigger.pinned || performance.now() - trigger.time < 50 || navigator.userActivation?.isActive)) {
      return trigger.point;
    }
    trigger = null;
    return resting ? last : null;
  }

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
  function record(box, at) {
    release(box);
    if (getComputedStyle(box).positionAnchor !== NAME) return;
    const inline = box.style.getPropertyValue('position-anchor');
    const point = initiatingPoint(at);
    if (!point) {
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
    anchor.style.left = `${point.x - origin.left}px`;
    anchor.style.top = `${point.y - origin.top}px`;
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
    // Record the point for one box now, as the spec's host-language hook would. `at` is optional: a trusted event
    // or a point { x, y } in the viewport, as the spec's showPopover({ at }) would pass.
    record,
    // The last pointer position, or null.
    get lastPointerPosition() {
      return last && { ...last };
    },
    // For tests, which can't fire trusted events: pretend the last interaction was the pointer at { x, y }, or with
    // null, the keyboard.
    pretend(point) {
      if (point) last = { ...point };
      resting = Boolean(point);
      trigger = { point: point ? { ...point } : null, time: performance.now(), pinned: true };
    },
    // For tests: what pretend() can't reach. The action at `point` (or from the keyboard, with null) is no longer
    // current, and the mouse now rests at `now` (or, with null, the user has typed since it moved).
    pretendLater(point, now) {
      trigger = { point: point ? { ...point } : null, time: -Infinity };
      last = now ? { ...now } : null;
      resting = Boolean(now);
    },
  };

  update();
})();
