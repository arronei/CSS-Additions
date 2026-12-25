// Polyfill for CSS Hit Area: https://arronei.github.io/CSS-Additions/hit-area/spec/
//
// This script splits `hit-area` into two registered custom properties, --hit-area-at-least and --hit-area-outset, so the
// browser resolves their lengths. Listeners on the window see each pointer event first. If the event is in an element's
// extended area, by the spec's hit test, they stop it and dispatch a copy on that element. `:hover` and `:active` in the
// page's style sheets also match attributes that the script sets.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('hit-area', 'at-least 44px')) return;

  for (const name of ['--hit-area-at-least', '--hit-area-outset']) {
    CSS.registerProperty({ name, syntax: 'none | <length>+', inherits: false, initialValue: 'none' });
  }

  // The end of a declaration's value: a ; or an unmatched bracket.
  function endOfValue(css, start) {
    let depth = 0;
    for (let i = start; i < css.length; i++) {
      if (css[i] === '\\') i++;
      else if ('([{'.includes(css[i])) depth++;
      else if (')]}'.includes(css[i]) && --depth < 0) return i;
      else if (css[i] === ';' && depth === 0) return i;
    }
    return css.length;
  }

  // Calls replace(name, value, important) for each declaration of the named properties. A result of undefined leaves the
  // declaration alone, so the browser drops one that isn't valid, and an earlier one can win.
  function rewriteDeclarations(css, names, replace) {
    const find = new RegExp(String.raw`(?<=^|[{};(\s]|\*\/)(${names})\s*:`, 'gi');
    let result = '';
    let last = 0;
    for (let match; (match = find.exec(css));) {
      const end = endOfValue(css, find.lastIndex);
      const [, value, important] = css.slice(find.lastIndex, end).replace(/\/\*.*?\*\//gs, ' ').match(/^\s*(.*?)\s*(!\s*important)?\s*$/is);
      const text = replace(match[1].toLowerCase(), value, important ? ' !important' : '');
      if (text === undefined) continue;
      result += css.slice(last, match.index) + text;
      last = find.lastIndex = end;
    }
    return result + css.slice(last);
  }

  const isWide = (value) => /^(initial|inherit|unset|revert|revert-layer)$/i.test(value) || /\b(var|env|if|attr)\(/i.test(value);

  // ---------------------------------------------------------------------------------------------------------------
  // The grammar

  const HOVER = 'data-hit-area-hover';
  const ACTIVE = 'data-hit-area-active';

  // Lengths that aren't negative: what `padding` takes, without percentages.
  const areLengths = (text, max) => !/%/.test(text) && !isWideKeyword(text) && CSS.supports('padding', text) &&
    (max === 4 || CSS.supports('padding-block', text));
  const isWideKeyword = (text) => /^(initial|inherit|unset|revert|revert-layer)$/i.test(text);

  // The two parts of a value, or null if it isn't valid.
  function parse(value) {
    if (/^auto$/i.test(value)) return { atLeast: 'none', outset: 'none' };
    if (isWideKeyword(value)) return { atLeast: value, outset: value };
    let outset = 'none';
    let rest = value;
    const at = value.search(/(?<![-\w])outset\(/i);
    if (at >= 0) {
      const end = endOfValue(value, at + 7);
      outset = value.slice(at + 7, end).trim();
      rest = `${value.slice(0, at).trim()} ${value.slice(end + 1).trim()}`.trim();
      if (!areLengths(outset, 4)) return null;
      if (!rest) return { atLeast: 'none', outset };
    }
    const atLeast = rest.match(/^at-least\s+(.+)$/is)?.[1];
    return atLeast && areLengths(atLeast, 2) ? { atLeast, outset } : null;
  }

  const rewrite = (css) => rewriteDeclarations(css, 'hit-area', (name, value, important) => {
    const parts = parse(value);
    return parts ? `--hit-area-at-least: ${parts.atLeast}${important}; --hit-area-outset: ${parts.outset}${important}` : undefined;
  }).replace(/(?<![\\:]):(hover|active)(?![-\w]|\s*,\s*\[data-hit-area)/gi, (_, state) =>
    `:is(:${state}, [${state.toLowerCase() === 'hover' ? HOVER : ACTIVE}])`);

  // ---------------------------------------------------------------------------------------------------------------
  // Rewriting the page's styles

  const seen = new WeakSet(); // <link> elements already read.

  async function rewriteLink(link) {
    if (seen.has(link) || !link.href) return;
    seen.add(link);
    // A cross-origin style sheet without CORS can't be read.
    const css = await fetch(link.href).then((response) => (response.ok ? response.text() : '')).catch(() => '');
    const rewritten = rewrite(css);
    if (rewritten === css) return;
    // In a <style>, relative URLs would resolve against the page.
    const text = rewritten.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (_, quote, url) => `url("${new URL(url, link.href)}")`);
    link.after(Object.assign(document.createElement('style'), { media: link.media, textContent: text }));
    link.disabled = true;
  }

  function fix(el) {
    if (el.localName === 'link') return void (el.matches('[rel~="stylesheet" i]') && rewriteLink(el));
    if (el.localName === 'style') {
      const rewritten = rewrite(el.textContent);
      if (rewritten !== el.textContent) el.textContent = rewritten;
    }
    const inline = el.getAttribute('style');
    if (inline) {
      const rewritten = rewrite(inline);
      if (rewritten !== inline) el.setAttribute('style', rewritten);
    }
  }

  const fixTree = (root) => {
    fix(root);
    root.querySelectorAll('style, [style], link[rel~="stylesheet" i]').forEach(fix);
  };

  function handle(records) {
    for (const record of records) {
      const target = record.type === 'characterData' ? record.target.parentNode : record.target;
      if (record.attributeName === 'style' || target?.localName === 'style') fix(target);
      for (const node of record.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) fixTree(node);
    }
  }

  // Updates run before the next frame is painted. What an update changes itself doesn't start another.
  const observer = new MutationObserver((records) => { handle(records); schedule(); });
  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      handle(observer.takeRecords());
      if (document.body) update();
      observer.takeRecords();
    });
  }
  // ---------------------------------------------------------------------------------------------------------------
  // Hit testing

  let areas = []; // Elements with a hit-area.

  function update() {
    areas = [...document.body.querySelectorAll('*')].filter((el) => {
      const style = getComputedStyle(el);
      return style.getPropertyValue('--hit-area-at-least') !== 'none' || style.getPropertyValue('--hit-area-outset') !== 'none';
    });
  }

  const lengths = (text) => (text === 'none' ? [0] : text.trim().split(/\s+/).map(parseFloat));
  const contains = (rect, x, y) => x >= rect.left && x < rect.right && y >= rect.top && y < rect.bottom;

  function extend(rect, style) {
    const [top, right = top, bottom = top, left = right] = lengths(style.getPropertyValue('--hit-area-outset'));
    const [width, height = width] = lengths(style.getPropertyValue('--hit-area-at-least'));
    const box = { left: rect.left - left, right: rect.right + right, top: rect.top - top, bottom: rect.bottom + bottom };
    const x = Math.max(0, width - (box.right - box.left)) / 2;
    const y = Math.max(0, height - (box.bottom - box.top)) / 2;
    return { left: box.left - x, right: box.right + x, top: box.top - y, bottom: box.bottom + y };
  }

  // Whether the point is over a character that is directly in the element.
  function isOnText(el, x, y) {
    const position = document.caretPositionFromPoint?.(x, y);
    const text = position?.offsetNode;
    if (text?.nodeType !== Node.TEXT_NODE || text.parentElement !== el) return false;
    const range = document.createRange();
    range.setStart(text, Math.max(0, position.offset - 1));
    range.setEnd(text, Math.min(text.length, position.offset + 1));
    return [...range.getClientRects()].some((rect) => contains(rect, x, y));
  }

  // TODO: arronei: an ancestor's clip-path isn't seen, and neither are shadow trees.
  function isClipped(el, target, x, y) {
    for (let node = el.parentElement; node && node !== target; node = node.parentElement) {
      if (getComputedStyle(node).overflow !== 'visible' && !contains(node.getBoundingClientRect(), x, y)) return true;
    }
    return false;
  }

  const elementFromPoint = Document.prototype.elementFromPoint;

  function hitTest(x, y) {
    const target = elementFromPoint.call(document, x, y);
    if (!target) return target;
    let best = null;
    let nearest = Infinity;
    for (const el of areas) {
      if (el === target || !target.contains(el) || el.closest('[inert]')) continue;
      const style = getComputedStyle(el);
      if (style.pointerEvents === 'none' || style.visibility !== 'visible') continue;
      for (const rect of el.getClientRects()) {
        if (!contains(extend(rect, style), x, y) || isClipped(el, target, x, y)) continue;
        const distance = Math.hypot(Math.max(rect.left - x, 0, x - rect.right), Math.max(rect.top - y, 0, y - rect.bottom));
        if (distance <= nearest) [best, nearest] = [el, distance]; // Later in the tree is painted later, mostly.
      }
    }
    return best && !isOnText(target, x, y) ? best : target;
  }

  Document.prototype.elementFromPoint = function (x, y) {
    return this === document ? hitTest(x, y) : elementFromPoint.call(this, x, y);
  };

  // ---------------------------------------------------------------------------------------------------------------
  // Events

  // Sets an attribute on an element and on its ancestors below the one that was hit, which has the state already.
  const marked = { [HOVER]: [], [ACTIVE]: [] };
  function mark(attribute, el, target) {
    const chain = [];
    for (let node = el; node && node !== target; node = node.parentElement) chain.push(node);
    for (const node of marked[attribute]) if (!chain.includes(node)) node.removeAttribute(attribute);
    for (const node of chain) if (!node.hasAttribute(attribute)) node.setAttribute(attribute, '');
    marked[attribute] = chain;
  }

  let withCursor = null;
  let cursor = '';
  function setCursor(target, value) {
    if (withCursor === target && cursor === value) return;
    withCursor?.style.removeProperty('cursor');
    [withCursor, cursor] = [target, value];
    target?.style.setProperty('cursor', value, 'important');
  }

  let pressed = null; // Where the last press landed.

  function redirect(event) {
    if (!event.isTrusted || (event.type === 'click' && event.detail === 0)) return; // Not from a pointer.
    if (!areas.length) return;
    const target = event.target;
    const hit = target instanceof Element ? hitTest(event.clientX, event.clientY) : target;
    const moved = hit !== target && target instanceof Element && target.contains(hit);

    if (event.type === 'pointermove' && event.pointerType !== 'touch') {
      mark(HOVER, moved ? hit : null, target);
      const value = moved ? getComputedStyle(hit).cursor : 'auto';
      setCursor(value === 'auto' ? null : target, value);
    }
    if (event.type === 'pointerdown') {
      pressed = hit;
      mark(ACTIVE, moved ? hit : null, target);
    }
    if (event.type === 'pointerup' || event.type === 'pointercancel') mark(ACTIVE, null);
    if (!moved) return;
    // A click needs its press on the same element.
    if (/click$/.test(event.type) && !hit.contains(pressed)) return;

    event.stopImmediatePropagation();
    const copy = new event.constructor(event.type, event);
    if (!hit.dispatchEvent(copy) || event.type === 'click') event.preventDefault();
    if (event.type === 'mousedown' && !copy.defaultPrevented) {
      event.preventDefault(); // The ancestor would take the focus away.
      for (let node = hit; node; node = node.parentElement) {
        node.focus({ preventScroll: true });
        if (document.activeElement === node) break;
      }
    }
  }

  for (const type of ['pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'mousedown', 'mouseup', 'mousemove', 'click',
    'dblclick', 'auxclick', 'contextmenu']) addEventListener(type, redirect, { capture: true });
  document.documentElement.addEventListener('pointerleave', () => { mark(HOVER, null); setCursor(null, ''); });

  observer.observe(document, { childList: true, subtree: true, characterData: true, attributes: true });
  fixTree(document.documentElement);
  schedule();
  for (const type of ['load', 'resize']) addEventListener(type, schedule, true);
  document.fonts.addEventListener('loadingdone', schedule);
})();
