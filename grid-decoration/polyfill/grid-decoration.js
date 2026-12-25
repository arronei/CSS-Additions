// Polyfill for CSS Grid Decoration: https://arronei.github.io/CSS-Additions/grid-decoration/spec/
//
// This script gives each grid that a style rule decorates a shadow tree, with the page's own content in a slot and one empty
// box for each decorated track, cell, or area. The boxes are absolutely positioned grid children, so they are placed
// by the browser and never move an item. `::grid-row(even)` becomes `::part(grid-1)`, a pseudo-element with the same
// specificity, and every box whose number matches has that part, so the cascade works.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('selector(::grid-row(1))')) return;

  // ---------------------------------------------------------------------------------------------------------------
  // The selectors

  // <an+b> [ from-end ]? as a function of a track's number and the number of tracks, or null.
  function parseIndex(text) {
    const match = text.trim().toLowerCase().match(/^(.*?)(\s+from-end)?$/s);
    const formula = { odd: '2n+1', even: '2n' }[match[1]] ?? match[1];
    const parts = formula.match(/^(?:([-+]?\d*)n(?:\s*([-+])\s*(\d+))?|([-+]?\d+))$/);
    if (!parts) return null;
    const a = parts[4] !== undefined ? 0 : /^[-+]?$/.test(parts[1]) ? Number(`${parts[1]}1`) : Number(parts[1]);
    const b = parts[4] !== undefined ? Number(parts[4]) : Number(`${parts[2] ?? ''}${parts[3] ?? 0}`);
    const test = (n) => (a === 0 ? n === b : (n - b) / a >= 0 && Number.isInteger((n - b) / a));
    return (n, count) => test(match[2] ? count - n + 1 : n);
  }

  function parseArgument(kind, text) {
    if (kind === 'area') return /^(?!(?:auto|span|initial|inherit|unset|default|revert|revert-layer)$)-?[_a-z\u0080-\uffff][-\w\u0080-\uffff]*$/i.test(text) ? text : null;
    if (kind !== 'cell') return parseIndex(text);
    const [row, column, ...more] = text.split('/').map(parseIndex);
    return row && column && !more.length ? (r, c, rows, columns) => row(r, rows) && column(c, columns) : null;
  }

  const decorations = new Map(); // `kind(argument)` -> { kind, test, part, hosts }

  const rewrite = (css) => css.replace(/([^{}();,]*)::grid-(row|column|cell|area)\(([^()]*)\)/gi, (all, before, kind, argument) => {
    kind = kind.toLowerCase();
    const text = argument.replace(/\s+/g, ' ').trim();
    const test = parseArgument(kind, text);
    if (!test) return all; // Not valid, so the browser drops the rule.
    const key = `${kind}(${text})`;
    if (!decorations.has(key)) decorations.set(key, { kind, test, part: `grid-${decorations.size + 1}`, hosts: new Set() });
    const { part, hosts } = decorations.get(key);
    // The grids it can match, so that others get no shadow tree. A nested rule can match any grid.
    const selector = before.replace(/\/\*.*?\*\//gs, '').trim();
    hosts.add(!selector || /&|^[>+~]/.test(selector) || !CSS.supports(`selector(${selector})`) ? '*' : selector);
    return `${before}::part(${part})`;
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
  // The boxes

  const SHADOW = `<style>
      :host { position: relative; isolation: isolate; }
      b { position: absolute !important; z-index: -1 !important; pointer-events: none !important; box-sizing: border-box !important;
          inset: 0; margin: 0 !important; padding: 0 !important; width: auto !important; height: auto !important; }
    </style><slot></slot>`;

  const shadows = new WeakMap();
  function shadowOf(grid) {
    if (!shadows.has(grid)) {
      let shadow = null;
      try {
        shadow = grid.attachShadow({ mode: 'open' });
        shadow.innerHTML = SHADOW;
      } catch {
        console.warn('grid-decoration polyfill: this element can’t have a shadow tree, so its grid isn’t decorated.', grid);
      }
      shadows.set(grid, shadow);
    }
    return shadows.get(grid);
  }

  // Which tracks of an axis exist and aren't collapsed, by number.
  function tracks(template) {
    if (template === 'none') return [];
    if (template.startsWith('subgrid')) return Array((template.match(/\[/g)?.length ?? 1) - 1).fill(true);
    return template.replace(/\[[^\]]*\]/g, ' ').trim().split(/\s+/).map((size) => size !== '0px');
  }

  const areaExists = (name, style) => style.gridTemplateAreas.replace(/"/g, ' ').split(/\s+/).includes(name) ||
    [style.gridTemplateRows, style.gridTemplateColumns].every((template) => {
      const lines = [...template.matchAll(/\[([^\]]*)\]/g)].flatMap((match) => match[1].split(/\s+/));
      return lines.includes(`${name}-start`) && lines.includes(`${name}-end`);
    });

  const boxes = new WeakMap(); // grid -> Map of `row 2`, `cell 1 3`, `area x` to its box

  function decorate(grid, style, rules) {
    const rows = tracks(style.gridTemplateRows);
    const columns = tracks(style.gridTemplateColumns);
    const wanted = []; // [key, grid-area, rules], in painting order
    const add = (key, area, matching) => { if (matching.length) wanted.push([key, area, matching]); };
    const of = (kind) => rules.filter((rule) => rule.kind === kind);
    const [rowRules, columnRules, cellRules, areaRules] = ['row', 'column', 'cell', 'area'].map(of);

    if (rows.length && columns.length) {
      columns.forEach((exists, i) => exists && add(`column ${i + 1}`, `1 / ${i + 1} / ${rows.length + 1} / ${i + 2}`,
        columnRules.filter((rule) => rule.test(i + 1, columns.length))));
      rows.forEach((exists, i) => exists && add(`row ${i + 1}`, `${i + 1} / 1 / ${i + 2} / ${columns.length + 1}`,
        rowRules.filter((rule) => rule.test(i + 1, rows.length))));
      if (cellRules.length) {
        rows.forEach((row, r) => columns.forEach((column, c) => row && column && add(`cell ${r + 1} ${c + 1}`,
          `${r + 1} / ${c + 1} / ${r + 2} / ${c + 2}`,
          cellRules.filter((rule) => rule.test(r + 1, c + 1, rows.length, columns.length)))));
      }
      for (const rule of areaRules) if (areaExists(rule.test, style)) add(`area ${rule.test}`, rule.test, [rule]);
    }

    const shadow = shadowOf(grid);
    if (!shadow) return;
    const old = boxes.get(grid) ?? new Map();
    const now = new Map();
    let last = shadow.querySelector('slot');
    for (const [key, area, matching] of wanted) {
      const box = old.get(key) ?? document.createElement('b');
      const part = matching.map((rule) => rule.part).join(' ');
      if (box.getAttribute('part') !== part) box.setAttribute('part', part);
      if (box.dataset.area !== area) box.style.setProperty('grid-area', box.dataset.area = area, 'important');
      if (last.nextSibling !== box) last.after(box);
      last = box;
      now.set(key, box);
    }
    for (const [key, box] of old) if (!now.has(key)) box.remove();
    boxes.set(grid, now);
  }

  const sizes = new ResizeObserver(() => schedule());

  function update() {
    if (!decorations.size) return;
    const all = [...decorations.values()];
    for (const el of document.body.querySelectorAll('*')) {
      const rules = all.filter((rule) => [...rule.hosts].some((selector) => el.matches(selector)));
      if (!rules.length && !boxes.has(el)) continue;
      const style = getComputedStyle(el);
      const isGrid = /grid$/.test(style.display);
      if (!isGrid && !boxes.has(el)) continue;
      decorate(el, style, isGrid ? rules : []);
      sizes.observe(el);
      for (const item of el.children) sizes.observe(item);
    }
  }

  // getComputedStyle(grid, '::grid-row(2)'), for an argument that names one box.
  const { getComputedStyle: nativeComputedStyle } = window;
  window.getComputedStyle = function (el, pseudo) {
    const match = typeof pseudo === 'string' && pseudo.match(/^::grid-(row|column|cell|area)\(([^()]*)\)$/i);
    if (!match) return nativeComputedStyle.call(window, el, pseudo);
    const key = `${match[1].toLowerCase()} ${match[2].trim().replace(/\s*\/\s*/, ' ')}`;
    return nativeComputedStyle.call(window, boxes.get(el)?.get(key) ?? document.createElement('b'));
  };

  observer.observe(document, { childList: true, subtree: true, characterData: true, attributes: true });
  fixTree(document.documentElement);
  schedule();
  for (const type of ['load', 'resize', 'transitionend']) addEventListener(type, schedule, true);
  document.fonts.addEventListener('loadingdone', schedule);
})();
