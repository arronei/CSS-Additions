// Polyfill for CSS Selection Behavior: https://arronei.github.io/CSS-Additions/selection/spec/
//
// Browsers drop the `selection` property, so this script rewrites it in the page's style sheets to a registered,
// non-inherited custom property, --selection-polyfill, and lets the cascade work out each element's value.
//
// - skip: while a selection is anchored outside a skipped element, the element gets `user-select: none`. Browsers
//   already leave such content out of the highlight, the copied and dragged data, and toString(). The mark comes off
//   at pointerdown in the element, so a selection can still start inside it.
// - atomic: after every selection change, an end inside an atomic unit moves to the unit's nearer edge, or past the
//   unit in the direction the keyboard moved it. A double-click inside a unit selects the unit. In editable content,
//   deleting into a unit deletes all of it.
(() => {
  'use strict';

  if (CSS.supports('selection', 'skip')) return;

  const PROP = '--selection-polyfill';
  const MARK = 'data-selection-skipped';
  CSS.registerProperty({ name: PROP, syntax: 'individual | atomic | skip', inherits: false, initialValue: 'individual' });

  const style = document.createElement('style');
  style.textContent = `[${MARK}], [${MARK}] * { user-select: none !important; -webkit-user-select: none !important; }`;
  document.head.append(style);

  // ---------------------------------------------------------------------------------------------------------------
  // Values

  const valueOf = (el) => getComputedStyle(el).getPropertyValue(PROP).trim() || 'individual';
  const elementOf = (node) => (node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement);
  const isHost = (el) => el.isContentEditable && !el.parentElement?.isContentEditable;
  const isControl = (el) => el.matches('input, textarea, select');

  // The atomic unit a node is in: the outermost element with `atomic`, or null.
  function unitOf(node) {
    let unit = null;
    for (let el = elementOf(node); el; el = el.parentElement) {
      if (valueOf(el) === 'atomic' && !isHost(el) && !isControl(el)) unit = el;
    }
    return unit;
  }

  // TODO: arronei: rescans every element after any change to the DOM, which is O(n). Matching the rewritten
  // selectors would be cheaper on large pages.
  let skips = null;
  const skipElements = () => (skips ??= [...document.querySelectorAll('*')].filter((el) => valueOf(el) === 'skip'));

  // ---------------------------------------------------------------------------------------------------------------
  // Positions

  const before = (el) => [el.parentNode, [...el.parentNode.childNodes].indexOf(el)];
  const after = (el) => [el.parentNode, [...el.parentNode.childNodes].indexOf(el) + 1];

  // Which edge of `el` is nearer to the point (node, offset) inside it, counted in characters of its text.
  function nearer(el, node, offset) {
    const range = document.createRange();
    range.setStart(el, 0);
    range.setEnd(node, offset);
    return range.toString().length * 2 <= el.textContent.length ? before(el) : after(el);
  }

  // -1 if (a, ao) is before (b, bo), 0 if they're the same, 1 if it's after.
  function compare(a, ao, b, bo) {
    const range = document.createRange();
    range.setStart(b, bo);
    return range.comparePoint(a, ao);
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Input: how the last change to the selection was made

  let input = 'pointer'; // 'pointer' or 'key'
  let clicks = 0; // The click count of the last mousedown, so 2 for a double-click.
  let target = null; // What the last mousedown was on.
  let lastFocus = null; // [node, offset] of the focus after the last change.

  addEventListener('pointerdown', (event) => {
    input = 'pointer';
    // A selection can start inside a skipped element, so take the mark off before the browser starts one.
    for (const el of document.querySelectorAll(`[${MARK}]`)) {
      if (el.contains(event.target)) el.removeAttribute(MARK);
    }
  }, { capture: true });
  addEventListener('mousedown', (event) => {
    clicks = event.detail;
    target = event.target;
  }, { capture: true });
  addEventListener('keydown', () => {
    input = 'key';
    clicks = 0;
  }, { capture: true });
  // A click that didn't change the selection still needs the marks put back.
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => refresh(), { capture: true });

  // ---------------------------------------------------------------------------------------------------------------
  // The selection

  function mark(anchor) {
    for (const el of skipElements()) {
      const skipped = !el.isContentEditable && !(anchor && el.contains(anchor));
      if (skipped !== el.hasAttribute(MARK)) el.toggleAttribute(MARK, skipped);
    }
  }

  // Where an end at (node, offset) goes, if it's inside an atomic unit or a skipped element, or null.
  function snap(node, offset, { skipped = false, forward = true, other = null } = {}) {
    let unit = unitOf(node);
    if (skipped) {
      for (let el = elementOf(node); el; el = el.parentElement) if (el.hasAttribute(MARK)) unit = el;
    }
    if (!unit) return null;
    if (clicks === 2 && input === 'pointer') {
      // A double-click selects the unit it was in, and leaves out a unit it only reached.
      if (unit.contains(target)) return forward ? after(unit) : before(unit);
      return other && compare(...other, ...before(unit)) <= 0 ? before(unit) : after(unit);
    }
    if (input === 'key') return forward ? after(unit) : before(unit);
    return nearer(unit, node, offset);
  }

  function refresh() {
    const sel = getSelection();
    if (!sel.rangeCount) {
      mark(null);
      lastFocus = null;
      return;
    }
    let { anchorNode, anchorOffset, focusNode, focusOffset } = sel;
    const forward = compare(anchorNode, anchorOffset, focusNode, focusOffset) <= 0; // Is the focus after the anchor?
    const moved = lastFocus && lastFocus[0].isConnected ? compare(focusNode, focusOffset, ...lastFocus) : 1;

    const a = snap(anchorNode, anchorOffset, {
      forward: sel.isCollapsed ? moved >= 0 : !forward,
      other: [focusNode, focusOffset],
    });
    if (a) [anchorNode, anchorOffset] = a;
    if (sel.isCollapsed) {
      [focusNode, focusOffset] = [anchorNode, anchorOffset];
      mark(anchorNode);
    } else {
      mark(anchorNode);
      const f = snap(focusNode, focusOffset, {
        skipped: true,
        forward: input === 'key' ? moved >= 0 : forward,
        other: [anchorNode, anchorOffset],
      });
      if (f) [focusNode, focusOffset] = f;
    }

    if (anchorNode !== sel.anchorNode || anchorOffset !== sel.anchorOffset ||
      focusNode !== sel.focusNode || focusOffset !== sel.focusOffset) {
      sel.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
    }
    lastFocus = [focusNode, focusOffset];
  }

  document.addEventListener('selectionchange', () => refresh());

  // In editable content, deleting into an atomic unit deletes the whole unit.
  function expandForDelete(range) {
    const start = unitOf(range.startContainer);
    const end = unitOf(range.endContainer);
    if (!start && !end) return null;
    const expanded = document.createRange();
    expanded.setStart(...(start ? before(start) : [range.startContainer, range.startOffset]));
    expanded.setEnd(...(end ? after(end) : [range.endContainer, range.endOffset]));
    return expanded;
  }
  document.addEventListener('beforeinput', (event) => {
    if (!event.inputType.startsWith('delete')) return;
    const [range] = event.getTargetRanges();
    const expanded = range && expandForDelete(range);
    if (!expanded) return;
    event.preventDefault();
    getSelection().removeAllRanges();
    getSelection().addRange(expanded);
    document.execCommand('delete'); // Keeps the deletion on the undo stack.
  }, { capture: true });

  // ---------------------------------------------------------------------------------------------------------------
  // Rewriting style sheets

  const USES = /(^|[{;\s])selection(\s*:)/i;
  const PATTERN = new RegExp(USES, 'gi');
  const written = new WeakMap(); // <style> -> the text this script wrote
  const taken = new WeakSet(); // <link> elements already read

  async function rewrite(el) {
    if (el === style) return;
    if (el instanceof HTMLStyleElement) {
      if (written.get(el) === el.textContent || !USES.test(el.textContent)) return;
      const text = el.textContent.replace(PATTERN, `$1${PROP}$2`);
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
      const copy = document.createElement('style');
      copy.media = el.media;
      copy.textContent = text.replace(PATTERN, `$1${PROP}$2`)
        .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, q, url) => `url(${q}${new URL(url, el.href).href}${q})`);
      written.set(copy, copy.textContent);
      el.after(copy);
      el.disabled = true;
      update();
    }
  }

  const ATTRIBUTE = /(?:^|;)\s*selection\s*:\s*([a-z-]+)/i;

  function update() {
    document.querySelectorAll('style, link[rel~="stylesheet" i]').forEach(rewrite);
    for (const el of document.querySelectorAll('[style*="selection" i]')) {
      const value = el.getAttribute('style').match(ATTRIBUTE)?.[1];
      if (value && el.style.getPropertyValue(PROP) !== value) el.style.setProperty(PROP, value);
    }
    skips = null;
    refresh();
  }

  new MutationObserver(() => {
    skips = null;
    update();
  }).observe(document, {
    childList: true, subtree: true, characterData: true, attributes: true,
    attributeFilter: ['class', 'style', 'id', 'hidden', 'contenteditable'],
  });
  addEventListener('resize', () => (skips = null));
  addEventListener('DOMContentLoaded', () => update());

  window.SelectionBehavior = {
    // Re-read the style sheets and the selection, for example after a change that a media query or :hover made.
    update,
    // An element's value of `selection`.
    valueOf,
    // The atomic unit a node is in, or null.
    unitOf,
    // The range that deleting `range` in editable content removes, or null if it doesn't reach an atomic unit.
    expandForDelete,
    // Apply the spec to the current selection now, as if the user made it: with 'pointer' or 'key', and for a
    // pointer, the click count and target of a double-click. Tests use this, since they can't send trusted input.
    refresh(as = {}) {
      if (as.input) input = as.input;
      if ('clicks' in as) clicks = as.clicks;
      if ('target' in as) target = as.target;
      if ('from' in as) lastFocus = as.from;
      refresh();
    },
  };

  update();
})();
