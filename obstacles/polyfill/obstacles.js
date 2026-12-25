// Polyfill for CSS Position Obstacles: https://arronei.github.io/CSS-Additions/obstacles/spec/
//
// This script renames `position-avoid` to a registered custom property. While the box that has it collides with an obstacle, the
// script tries its position-try-fallbacks itself: it applies one option at a time in the style attribute, lets the browser say
// whether that option overflows, by way of a fallback that is only used then, and compares rectangles for the rest.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('position-avoid', '--a')) return;

  CSS.registerProperty({ name: '--position-avoid', syntax: '*', inherits: false });

  const NAMES = /^--(?:[-\w]|[^\x00-\x7f]|\\.)+(?:\s*,\s*--(?:[-\w]|[^\x00-\x7f]|\\.)+)*$/;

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

  const rewrite = (css) => rewriteDeclarations(css, 'position-avoid', (name, value, important) =>
    (/^none$/i.test(value) || NAMES.test(value) || isWide(value) ? `--position-avoid: ${value}${important}` : undefined));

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
  // The options

  const list = (text) => text.split(/,(?![^(]*\))/).map((item) => item.trim());
  const OVERFLOWS = '--position-avoid-overflows';
  const own = document.createElement('style');
  own.textContent = `@position-try ${OVERFLOWS} { position-area: none; inset: 0; margin: 0; width: 0; height: 0; min-width: 0; min-height: 0;
    max-width: 0; max-height: 0; }`;

  // The declarations of a @position-try rule.
  function findRule(name) {
    let found = null;
    const search = (rules) => {
      for (const rule of rules) {
        if (rule instanceof CSSPositionTryRule) { if (rule.name === name) found = rule.style; }
        else if (rule.cssRules && (!rule.media || matchMedia(rule.media.mediaText).matches)) search(rule.cssRules);
      }
    };
    for (const sheet of document.styleSheets) {
      if (sheet.disabled) continue;
      try { search(sheet.cssRules); } catch { /* A cross-origin style sheet. */ }
    }
    if (!found) return null;
    // Chrome doesn't list the names in a @position-try rule's style, but a style attribute takes its text.
    const { style } = document.createElement('div');
    style.cssText = found.cssText;
    return Object.fromEntries([...style].map((property) => [property, style.getPropertyValue(property)]));
  }

  // TODO: arronei: the flips change position-area only. They don't mirror insets, margins or alignment.
  const FLIPS = {
    'flip-block': { top: 'bottom', bottom: 'top', 'block-start': 'block-end', 'block-end': 'block-start' },
    'flip-inline': { left: 'right', right: 'left', 'inline-start': 'inline-end', 'inline-end': 'inline-start' },
    'flip-start': { top: 'left', left: 'top', bottom: 'right', right: 'bottom', 'block-start': 'inline-start', 'inline-start': 'block-start',
      'block-end': 'inline-end', 'inline-end': 'block-end' },
  };
  FLIPS['flip-x'] = FLIPS['flip-inline'];
  FLIPS['flip-y'] = FLIPS['flip-block'];
  const flip = (area, tactic) => area.split(/\s+/).map((word) => {
    const [, span, side] = word.match(/^(span-)?(.*)$/);
    return (span ?? '') + (FLIPS[tactic][side] ?? side);
  }).join(' ');

  // The base styles and each fallback, as declarations to put over the page's own.
  function optionsOf(style) {
    const base = style.positionArea;
    const options = [{}];
    const fallbacks = style.positionTryFallbacks;
    for (const item of fallbacks === 'none' ? [] : list(fallbacks)) {
      if (item === OVERFLOWS) continue;
      const words = item.split(/\s+/);
      const name = words.find((word) => word.startsWith('--'));
      const tactics = words.filter((word) => word in FLIPS);
      if (!name && !tactics.length) options.push({ 'position-area': item });
      else {
        const declarations = name ? findRule(name) : {};
        if (!declarations) continue;
        const area = declarations['position-area'] ?? base;
        options.push(tactics.length && area !== 'none' ? { ...declarations, 'position-area': tactics.reduce(flip, area) } : declarations);
      }
    }
    return options;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Obstacles

  const intersect = (a, b) => ({ left: Math.max(a.left, b.left), top: Math.max(a.top, b.top), right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom) });
  const sizeOf = (rect) => Math.max(0, rect.right - rect.left) * Math.max(0, rect.bottom - rect.top);

  function marginBox(el) {
    const rect = el.getBoundingClientRect();
    const [top, right, bottom, left] = ['Top', 'Right', 'Bottom', 'Left'].map((side) => parseFloat(getComputedStyle(el)[`margin${side}`]) || 0);
    return { left: rect.left - left, top: rect.top - top, right: rect.right + right, bottom: rect.bottom + bottom };
  }

  // An element's border box, cut down by the scroll containers and clips around it.
  function visibleBox(el, box) {
    let rect = el.getBoundingClientRect();
    for (let node = el.parentElement; node && !node.contains(box); node = node.parentElement) {
      if (getComputedStyle(node).overflow !== 'visible') rect = intersect(rect, node.getBoundingClientRect());
    }
    return rect;
  }

  const inScope = (el, name, box) => {
    let scope = el;
    while (scope && !list(getComputedStyle(scope).anchorScope).some((s) => s === 'all' || s === name)) scope = scope.parentElement;
    return !scope || scope.contains(box);
  };

  function obstaclesOf(box, names) {
    return anchors.filter((el) => {
      if (el === box || el.contains(box) || box.contains(el)) return false;
      const style = getComputedStyle(el);
      if (style.visibility !== 'visible' || !list(style.anchorName).some((name) => names.includes(name) && inScope(el, name, box))) return false;
      // Boxes that are positioned later are laid out later.
      return !(/absolute|fixed/.test(style.position) && box.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    }).map((el) => visibleBox(el, box)).filter((rect) => sizeOf(rect) > 0);
  }

  const collision = (el, obstacles) => {
    const box = marginBox(el);
    const total = obstacles.reduce((sum, rect) => sum + sizeOf(intersect(box, rect)), 0);
    return total < 0.5 ? 0 : total; // Boxes that touch may overlap by a rounding error.
  };

  // ---------------------------------------------------------------------------------------------------------------
  // Choosing

  const applied = new WeakMap(); // element -> { index, properties: Map of what its style attribute had }

  function restore(el) {
    for (const [name, [value, priority]] of applied.get(el)?.properties ?? []) {
      if (value) el.style.setProperty(name, value, priority);
      else el.style.removeProperty(name);
    }
    applied.delete(el);
  }

  function apply(el, index, option, fallbacks) {
    restore(el);
    const properties = new Map();
    for (const [name, value] of [...Object.entries(option), ['position-try-fallbacks', fallbacks]]) {
      properties.set(name, [el.style.getPropertyValue(name), el.style.getPropertyPriority(name)]);
      el.style.setProperty(name, value, 'important');
    }
    applied.set(el, { index, properties });
  }

  function overflows(el, index, option) {
    apply(el, index, option, 'none');
    el.getBoundingClientRect(); // Makes the browser forget the option that it used last.
    apply(el, index, option, OVERFLOWS);
    const result = getComputedStyle(el).maxWidth === '0px';
    apply(el, index, option, 'none');
    return result;
  }

  function choose(el) {
    const last = applied.get(el)?.index;
    restore(el);
    const style = getComputedStyle(el);
    const names = style.getPropertyValue('--position-avoid').trim();
    if (!names || names === 'none' || !/absolute|fixed/.test(style.position) || !el.getClientRects().length) return;
    const obstacles = obstaclesOf(el, list(names));
    if (last === undefined && collision(el, obstacles) === 0) return; // The browser's own choice is fine.

    const options = optionsOf(style);
    if (options.length === 1) return;
    const order = [...options.keys()];
    if (last < options.length) order.unshift(...order.splice(last, 1)); // The last successful option goes first.
    let best = null;
    let least = Infinity;
    for (const index of order) {
      if (overflows(el, index, options[index])) continue;
      const total = collision(el, obstacles);
      if (total === 0) return;
      if (total < least || (total === least && index < best)) [best, least] = [index, total];
    }
    if (best === null) restore(el);
    else apply(el, best, options[best], 'none');
  }

  let anchors = [];
  let boxes = [];
  let before = '';

  // Everything that a choice depends on, to skip the frames in which nothing moved.
  const snapshot = () => JSON.stringify([innerWidth, innerHeight, ...[...anchors, ...boxes].map((el) => {
    const { x, y, width, height } = el.getBoundingClientRect();
    return [x, y, width, height].map(Math.round);
  })]);

  function chooseAll() {
    boxes.forEach(choose);
    before = snapshot();
  }

  function update() {
    if (!own.isConnected) document.head.append(own);
    const all = [...document.body.querySelectorAll('*')];
    anchors = all.filter((el) => getComputedStyle(el).anchorName !== 'none');
    boxes = all.filter((el) => applied.has(el) || !['', 'none'].includes(getComputedStyle(el).getPropertyValue('--position-avoid').trim()));
    chooseAll();
  }

  // Obstacles can move without any change to the page, when something scrolls or is animated.
  requestAnimationFrame(function frame() {
    if (boxes.length && snapshot() !== before) {
      handle(observer.takeRecords());
      chooseAll();
      observer.takeRecords();
    }
    requestAnimationFrame(frame);
  });

  observer.observe(document, { childList: true, subtree: true, characterData: true, attributes: true });
  fixTree(document.documentElement);
  schedule();
  for (const type of ['load', 'resize']) addEventListener(type, schedule, true);
  document.fonts.addEventListener('loadingdone', schedule);
})();
