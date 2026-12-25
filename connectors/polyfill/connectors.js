// Polyfill for CSS Connectors: https://arronei.github.io/CSS-Additions/connectors/spec/
//
// Browsers drop a `border-shape`, `offset-path`, or `clip-path` with an unknown shape in it, so this script moves the value to a
// custom property and points the real property at another one. In each frame it finds both anchors, works out the route, and,
// if it changed, sets that second property to the same line as a path().
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('border-shape', 'connector(--a, --b)')) return;

  const PROPERTIES = ['border-shape', 'offset-path', 'clip-path'];
  for (const name of PROPERTIES) CSS.registerProperty({ name: `--connector-${name}`, syntax: '*', inherits: false });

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

  const SIDES = ['auto', 'center', 'top', 'right', 'bottom', 'left', 'block-start', 'block-end', 'inline-start', 'inline-end'];
  const isLength = (text) => text !== undefined && !/%/.test(text) && CSS.supports('padding-top', text) && !/^(initial|inherit|unset|revert|revert-layer)$/i.test(text);

  // Splits at a separator that isn't in brackets.
  function split(text, separator) {
    const parts = [''];
    let depth = 0;
    for (const char of text.trim()) {
      if (char === '(') depth++;
      if (char === ')') depth--;
      if (depth === 0 && separator.test(char)) parts.push('');
      else parts[parts.length - 1] += char;
    }
    return parts.map((part) => part.trim()).filter((part, i, all) => part || (separator.source === ',' && all.length > 1));
  }

  function parseEnd(text) {
    const [name, side = 'auto', ...more] = split(text, /\s/);
    if (more.length || !/^--./.test(name ?? '') || !SIDES.includes(side.toLowerCase())) return null;
    return { name, side: side.toLowerCase() };
  }

  function parseRoute(text) {
    const route = {};
    const words = split(text, /\s/);
    if (!words.length) return null;
    while (words.length) {
      const word = words.shift().toLowerCase();
      if (['straight', 'elbow', 'curve'].includes(word) && !route.type) {
        route.type = word;
        if (word !== 'straight' && isLength(words[0])) route.reach = words.shift();
      } else if (word === 'round' && !route.round && isLength(words[0])) route.round = words.shift();
      else if (word === 'gap' && !route.gap && isLength(words[0])) {
        route.gap = [words.shift()];
        if (isLength(words[0])) route.gap.push(words.shift());
      } else return null;
    }
    return route;
  }

  // A connector(), or null if it isn't valid.
  function parse(value) {
    const match = value.trim().match(/^connector\((.*)\)$/is);
    if (!match) return null;
    const parts = split(match[1], /,/);
    if (parts.length < 2 || parts.length > 3) return null;
    const [from, to] = parts.map((part, i) => (i < 2 ? parseEnd(part) : null));
    const route = parts.length === 3 ? parseRoute(parts[2]) : {};
    return from && to && route ? { from, to, route } : null;
  }

  // A value with var() may turn out to be a connector, so it is kept in both places.
  const rewrite = (css) => rewriteDeclarations(css, PROPERTIES.join('|'), (name, value, important) => {
    if (/--connector-/.test(value)) return undefined;
    const isConnector = parse(value) !== null;
    if (!isConnector && !/\bvar\(/i.test(value)) return undefined;
    return `--connector-${name}: ${value}${important}; ${name}: var(--connector-${name}-path, ${isConnector ? 'none' : value})${important}`;
  });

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
  // Anchors

  const list = (text) => text.split(',').map((name) => name.trim());

  // The last element in tree order with the name, among those whose scope the edge is in too.
  function findAnchor(name, el) {
    let found = null;
    for (const anchor of anchors) {
      if (anchor === el || !anchor.isConnected || !list(getComputedStyle(anchor).anchorName).includes(name)) continue;
      if (!anchor.getClientRects().length || (el.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING && isPositioned(anchor))) continue;
      let scope = anchor;
      while (scope && !list(getComputedStyle(scope).anchorScope).some((s) => s === 'all' || s === name)) scope = scope.parentElement;
      if (scope && !scope.contains(el)) continue;
      found = anchor;
    }
    return found;
  }
  const isPositioned = (el) => /absolute|fixed/.test(getComputedStyle(el).position);

  // ---------------------------------------------------------------------------------------------------------------
  // The routes. Points and directions are [x, y].

  const VECTORS = { top: [0, -1], right: [1, 0], bottom: [0, 1], left: [-1, 0] };
  const move = (point, vector, distance) => [point[0] + vector[0] * distance, point[1] + vector[1] * distance];
  const center = (box) => [(box.left + box.right) / 2, (box.top + box.bottom) / 2];

  // "Choose automatic sides".
  function automaticSides(a, b) {
    const dx = Math.max(a.left, b.left) - Math.min(a.right, b.right);
    const dy = Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom);
    if (dx <= 0 && dy <= 0) return ['center', 'center'];
    if (dx > dy) return a.left < b.left ? ['right', 'left'] : ['left', 'right'];
    return a.top < b.top ? ['bottom', 'top'] : ['top', 'bottom'];
  }

  function physical(side, el) {
    const [axis, edge] = side.split('-');
    if (!edge) return side;
    const { writingMode, direction } = getComputedStyle(el.offsetParent ?? document.documentElement);
    const horizontal = writingMode === 'horizontal-tb';
    if (axis === 'block') {
      const start = horizontal ? 'top' : /-rl$/.test(writingMode) ? 'right' : 'left';
      return edge === 'start' ? start : { top: 'bottom', right: 'left', left: 'right' }[start];
    }
    const forward = (direction === 'ltr') === (edge === 'start') !== (writingMode === 'sideways-lr');
    return horizontal ? (forward ? 'left' : 'right') : (forward ? 'top' : 'bottom');
  }

  const sidePoint = (box, side) => {
    const [x, y] = center(box);
    return { top: [x, box.top], right: [box.right, y], bottom: [x, box.bottom], left: [box.left, y], center: [x, y] }[side];
  };

  // Where the line from the center of a box toward a point leaves the box.
  function exit(box, toward) {
    const from = center(box);
    const [dx, dy] = [toward[0] - from[0], toward[1] - from[1]];
    const scale = Math.min(dx ? (box.right - box.left) / 2 / Math.abs(dx) : Infinity, dy ? (box.bottom - box.top) / 2 / Math.abs(dy) : Infinity);
    return scale < 1 ? [from[0] + dx * scale, from[1] + dy * scale] : null;
  }

  // The points of a route, or a curve's four, or null for an empty path.
  function findRoute(a, b, sides, { type = 'straight', reach, gap: [gapA, gapB] }) {
    const facing = automaticSides(a, b);
    // Nothing is drawn between the centers of boxes that overlap.
    if (facing[0] === 'center' && sides[0] === 'center' && sides[1] === 'center') return null;
    if (type !== 'straight') {
      if (sides.includes('center') && facing[0] === 'center') type = 'straight';
      else {
        const directions = sides.map((side, i) => VECTORS[side === 'center' ? facing[i] : side]);
        const S = sides[0] === 'center' ? center(a) : move(sidePoint(a, sides[0]), directions[0], gapA);
        const E = sides[1] === 'center' ? center(b) : move(sidePoint(b, sides[1]), directions[1], gapB);
        return type === 'curve' ? curve(S, E, directions, reach) : elbow(S, E, directions, reach ?? 16);
      }
    }
    const ends = sides.map((side, i) => sidePoint([a, b][i], side));
    const starts = sides.map((side, i) => {
      const [box, gap] = [[a, b][i], [gapA, gapB][i]];
      if (side !== 'center') return move(ends[i], VECTORS[side], gap);
      const edge = exit(box, ends[1 - i]);
      if (!edge) return null;
      const length = Math.hypot(ends[1 - i][0] - ends[i][0], ends[1 - i][1] - ends[i][1]);
      return move(edge, [(ends[1 - i][0] - ends[i][0]) / length, (ends[1 - i][1] - ends[i][1]) / length], gap);
    });
    if (!starts[0] || !starts[1]) return null;
    // The gaps have eaten the whole line if it now runs backward.
    const along = (starts[1][0] - starts[0][0]) * (ends[1][0] - ends[0][0]) + (starts[1][1] - starts[0][1]) * (ends[1][1] - ends[0][1]);
    return along > 0 || !sides.includes('center') ? { points: starts } : null;
  }

  function curve(S, E, [s, e], reach = Math.hypot(E[0] - S[0], E[1] - S[1]) / 2) {
    return { points: [S, move(S, s, reach), move(E, e, reach), E], curve: true };
  }

  function elbow(S, E, [s, e], reach) {
    const P = move(S, s, reach);
    const Q = move(E, e, reach);
    const x = s[0] !== 0 ? 0 : 1; // The axis that the first side faces along.
    const y = 1 - x;
    const out = s[x]; // Which way is out: 1 or -1.
    const at = (along, across) => (x === 0 ? [along, across] : [across, along]);

    if (s[x] === -e[x] && e[x] !== 0) {
      if ((Q[x] - P[x]) * out >= 0) {
        const middle = (S[x] + E[x]) / 2;
        return { points: [S, at(middle, S[y]), at(middle, E[y]), E] };
      }
      const middle = (S[y] + E[y]) / 2;
      return { points: [S, P, at(P[x], middle), at(Q[x], middle), Q, E] };
    }
    if (s[x] === e[x]) {
      const far = out > 0 ? Math.max(P[x], Q[x]) : Math.min(P[x], Q[x]);
      return { points: [S, at(far, S[y]), at(far, E[y]), E] };
    }
    // One corner, level with both, if it is far enough out from each.
    if ((E[x] - P[x]) * out >= 0 && (S[y] - Q[y]) * e[y] >= 0) return { points: [S, at(E[x], S[y]), E] };
    return { points: [S, P, at(P[x], Q[y]), Q, E] };
  }

  const show = (point) => point.map((n) => Math.round(n * 100) / 100).join(' ');

  // A path() for the route, or undefined if it is empty.
  function toPath(route, radius) {
    if (!route) return undefined;
    if (route.curve) return `path("M ${show(route.points[0])} C ${route.points.slice(1).map(show).join(', ')}")`;
    // Drop repeated points, and points in the middle of a straight run.
    const same = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01;
    const points = [];
    for (const point of route.points) {
      if (points.length && same(points.at(-1), point)) continue;
      const [a, b] = points.slice(-2);
      if (b && Math.abs((b[0] - a[0]) * (point[1] - b[1]) - (b[1] - a[1]) * (point[0] - b[0])) < 0.01 &&
        (b[0] - a[0]) * (point[0] - b[0]) + (b[1] - a[1]) * (point[1] - b[1]) > 0) points.pop();
      points.push(point);
    }
    if (points.length < 2) return undefined;
    let path = `M ${show(points[0])}`;
    for (let i = 1; i < points.length; i++) {
      const [before, corner, after] = [points[i - 1], points[i], points[i + 1]];
      if (!after) { path += ` L ${show(corner)}`; break; }
      const [inLength, outLength] = [Math.hypot(corner[0] - before[0], corner[1] - before[1]), Math.hypot(after[0] - corner[0], after[1] - corner[1])];
      const r = Math.min(radius, inLength / 2, outLength / 2);
      const [into, away] = [[(corner[0] - before[0]) / inLength, (corner[1] - before[1]) / inLength], [(after[0] - corner[0]) / outLength, (after[1] - corner[1]) / outLength]];
      const turn = into[0] * away[1] - into[1] * away[0];
      path += ` L ${show(move(corner, into, -r))}`;
      if (r > 0 && turn) path += ` A ${r} ${r} 0 0 ${turn > 0 ? 1 : 0} ${show(move(corner, away, r))}`;
    }
    return `path("${path}")`;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Drawing

  const pixels = (length, el, fallback) => {
    if (length === undefined) return fallback;
    if (/^[\d.]+px$/i.test(length) || Number(length) === 0) return parseFloat(length);
    el.style.setProperty('--connector-length', length);
    const value = parseFloat(getComputedStyle(el).getPropertyValue('--connector-length'));
    el.style.removeProperty('--connector-length');
    return value;
  };
  CSS.registerProperty({ name: '--connector-length', syntax: '<length>', inherits: false, initialValue: '0px' });

  // Where the coordinates of a property's path() start, in the viewport.
  function origin(el, property, pseudo, style) {
    const box = el.getBoundingClientRect();
    const px = (name, s = style) => parseFloat(s[name]) || 0;
    const own = getComputedStyle(el);
    if (pseudo) {
      // A path() starts at the box's own corner. TODO: arronei: only offset-path works on a pseudo-element.
      return [box.left + px('borderLeftWidth', own) + px('left') + px('marginLeft'), box.top + px('borderTopWidth', own) + px('top') + px('marginTop')];
    }
    if (property === 'border-shape') return [box.left + px('borderLeftWidth') / 2, box.top + px('borderTopWidth') / 2];
    if (property === 'offset-path') {
      const parent = el.offsetParent ?? document.documentElement;
      const outer = parent.getBoundingClientRect();
      return [outer.left + parent.clientLeft - parent.scrollLeft + el.offsetLeft, outer.top + parent.clientTop - parent.scrollTop + el.offsetTop];
    }
    return [box.left, box.top];
  }

  const drawn = new WeakSet(); // Elements that have had a path.

  function draw(el) {
    for (const property of PROPERTIES) {
      let path;
      // A box with an empty path isn't moved, and in the other two properties an empty path draws or shows nothing.
      const empty = property === 'offset-path' ? 'none' : 'path("M 0 0")';
      for (const pseudo of [undefined, '::before', '::after']) {
        const style = getComputedStyle(el, pseudo);
        if (pseudo && style.content === 'none') continue;
        const connector = parse(style.getPropertyValue(`--connector-${property}`));
        if (!connector || !/absolute|fixed/.test(style.position)) continue;
        const { from, to, route } = connector;
        const boxes = [from, to].map((end) => findAnchor(end.name, el)?.getBoundingClientRect());
        if (!boxes[0] || !boxes[1]) { path = empty; break; }
        const facing = automaticSides(...boxes);
        const sides = [from, to].map((end, i) => (end.side === 'auto' ? facing[i] : physical(end.side, el)));
        const gapA = pixels(route.gap?.[0], el, 0);
        const found = findRoute(...boxes, sides, { type: route.type, reach: pixels(route.reach, el, undefined), gap: [gapA, pixels(route.gap?.[1], el, gapA)] });
        const [x, y] = origin(el, property, pseudo, style);
        if (found) found.points = found.points.map((point) => [point[0] - x, point[1] - y]);
        path = toPath(found, pixels(route.round, el, 0)) ?? empty;
        break;
      }
      // The page may have replaced the whole style attribute, so the old path is read from there.
      if (el.style.getPropertyValue(`--connector-${property}-path`) === (path ?? '')) continue;
      drawn.add(el);
      if (path) el.style.setProperty(`--connector-${property}-path`, path);
      else el.style.removeProperty(`--connector-${property}-path`);
    }
  }

  let anchors = [];
  let edges = [];

  function update() {
    const all = [...document.body.querySelectorAll('*')];
    anchors = all.filter((el) => getComputedStyle(el).anchorName !== 'none');
    edges = all.filter((el) => drawn.has(el) || [undefined, '::before', '::after'].some((pseudo) => {
      const style = getComputedStyle(el, pseudo);
      return PROPERTIES.some((property) => style.getPropertyValue(`--connector-${property}`));
    }));
    edges.forEach(draw);
  }

  // Anchors can move without any change to the page, when something scrolls or is animated.
  requestAnimationFrame(function frame() {
    if (edges.length) {
      handle(observer.takeRecords());
      edges.forEach(draw);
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
