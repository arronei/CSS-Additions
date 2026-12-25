// Polyfill for CSS Fit Priority: https://arronei.github.io/CSS-Additions/fit-priority/spec/
//
// Browsers drop `overflow-items` and `fit-priority` as unknown properties, so this script renames them in the page's style
// sheets to registered custom properties that aren't inherited. The cascade, media queries, and var() then work. When the
// page or a container's size changes, it shows every item, runs the spec's algorithm, and hides the items that don't fit.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('overflow-items', 'hide')) return;

  // ---------------------------------------------------------------------------------------------------------------
  // The grammar

  const VALID = {
    'overflow-items': /^(show|hide)$/i,
    'fit-priority': /^(always|when-hidden|[-+]?\d+)$/i,
  };

  for (const name of ['--overflow-items', '--fit-priority', '--fit-state-container']) {
    CSS.registerProperty({ name, syntax: '*', inherits: false });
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

  // `container-type: fit-state` becomes `container-type: normal` and a custom property that says so. `@container fit-state(…)` becomes
  // a style query for the number, which descendants inherit.
  function rewriteContainer(css) {
    if (!/fit-state/i.test(css)) return css;
    const declared = rewriteDeclarations(css, 'container-type|container', (name, value, important) => {
      const slash = value.lastIndexOf('/');
      const [before, types] = name === 'container' ? (slash < 0 ? [value, ''] : [value.slice(0, slash + 1), value.slice(slash + 1)]) : ['', value];
      if (!/(^|\s)fit-state(\s|$)/i.test(types)) return undefined;
      const rest = types.replace(/(^|\s)fit-state(?=\s|$)/i, ' ').trim();
      return `${name}: ${before} ${rest || 'normal'}${important}; --fit-state-container: yes${important}`;
    });
    return declared.replace(/@container\b[^{;]*/gi, (prelude) => {
      let result = '';
      let rest = prelude;
      for (let match; (match = /(?<![-\w])fit-state\(/i.exec(rest));) {
        const start = match.index + match[0].length;
        const end = endOfValue(rest, start);
        result += rest.slice(0, match.index) + `style(${toStyleQuery(rest.slice(start, end))}`;
        rest = rest.slice(end);
      }
      return result + rest;
    });
  }

  const toStyleQuery = (condition) => condition
    .replace(/(^|\()\s*hidden-items\s*(?=\)|$)/gi, '$1--fit-hidden-items > 0')
    .replace(/\bmin-hidden-items\s*:/gi, '--fit-hidden-items >=')
    .replace(/\bmax-hidden-items\s*:/gi, '--fit-hidden-items <=')
    .replace(/(?<![-\w])hidden-items(?![-\w])/gi, '--fit-hidden-items');

  const rewrite = (css) => rewriteContainer(rewriteDeclarations(css, 'overflow-items|fit-priority', (name, value, important) =>
    (isWide(value) || VALID[name].test(value) ? `--${name}: ${value}${important}` : undefined)));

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
  // Which items are hidden

  const own = document.createElement('style');
  own.textContent = `[data-fit-hidden] { display: none !important; }
    :where([data-overflow-items="row"]) { min-width: 0; }
    :where([data-overflow-items="column"]) { min-height: 0; }
    [data-fit-measure] { min-width: 0 !important; max-width: none !important; }
    [data-fit-measure="min"] { width: min-content !important; }
    [data-fit-measure="max"] { width: max-content !important; }
    [data-fit-measure="available"] { width: stretch !important; }
    [data-fit-measure="height"] { max-height: none !important; }
    [data-fit-room="row"] { width: var(--fit-room) !important; }
    [data-fit-room="column"] { height: var(--fit-room) !important; }`;

  const css = (el, name) => getComputedStyle(el).getPropertyValue(name).trim().toLowerCase();
  const number = (text) => parseFloat(text) || 0;

  // Whether the items that are displayed fit on the line. Flexible lengths are resolved by the browser, because the
  // other items aren't displayed.
  function fits(container, items, row) {
    const style = getComputedStyle(container);
    const box = container.getBoundingClientRect();
    const inner = row
      ? box.width - ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'].reduce((sum, name) => sum + number(style[name]), 0)
      : box.height - ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((sum, name) => sum + number(style[name]), 0);
    let used = number(row ? style.columnGap : style.rowGap) * (items.length - 1);
    for (const item of items) {
      const rect = item.getBoundingClientRect();
      const margins = getComputedStyle(item);
      used += row ? rect.width + number(margins.marginLeft) + number(margins.marginRight)
        : rect.height + number(margins.marginTop) + number(margins.marginBottom);
    }
    return used <= inner + 0.1; // Layout rounds to a 64th of a pixel.
  }

  // Whether the container's width is as wide as its contents, if there is room.
  function shrinksToFit(container, style) {
    const width = container.computedStyleMap().get('width').toString();
    if (/^(min|max|fit)-content$/.test(width)) return true;
    if (width !== 'auto') return false;
    if (/absolute|fixed/.test(style.position)) return ['left', 'right'].some((side) => container.computedStyleMap().get(side).toString() === 'auto');
    const parent = getComputedStyle(container.parentElement);
    const stretched = (own, inherited) => /^(normal|stretch)/.test(own === 'auto' ? inherited : own);
    if (/grid$/.test(parent.display)) return !stretched(style.justifySelf, parent.justifyItems);
    if (/flex$/.test(parent.display)) return parent.flexDirection.startsWith('column') && !stretched(style.alignSelf, parent.alignItems);
    return style.float !== 'none' || style.display === 'inline-flex';
  }

  // "Limits the room": if the container's size depends on its contents, finds that size, and keeps the container at it while
  // items are hidden. Returns false if nothing limits the room. The indicators are hidden when this is called.
  function limitsRoom(container, row, candidates, indicators, show) {
    const size = row ? 'width' : 'height';
    const measure = (what) => {
      if (what) container.setAttribute('data-fit-measure', what);
      const result = number(getComputedStyle(container)[size]);
      container.removeAttribute('data-fit-measure');
      return result;
    };
    const toggle = (items, value) => items.forEach((item) => show(item, value));
    let room, most;
    if (row) {
      const style = getComputedStyle(container);
      if (!shrinksToFit(container, style)) return true;
      const width = container.computedStyleMap().get('width').toString();
      most = measure('max');
      toggle(candidates, false);
      toggle(indicators, true);
      const least = measure('min');
      toggle(candidates, true);
      toggle(indicators, false);
      room = width === 'max-content' ? most : width === 'min-content' ? least : Math.max(least, Math.min(most, measure('available')));
    } else {
      room = measure();
      most = measure('height');
      toggle(candidates, false);
      const fixed = measure() === room;
      toggle(candidates, true);
      if (fixed) return true;
    }
    container.style.setProperty('--fit-room', `${room}px`);
    container.setAttribute('data-fit-room', row ? 'row' : 'column');
    // The container doesn't change its size with these any more.
    for (const el of [container.parentElement, container.offsetParent]) if (el) sizes.observe(el);
    return measure() < most - 0.05; // With min-width and max-width.
  }

  function layOut(container) {
    const all = [...container.children];
    all.forEach((el) => el.removeAttribute('data-fit-hidden'));
    container.removeAttribute('data-fit-room');
    const style = getComputedStyle(container);
    let hidden = 0;
    const on = css(container, '--overflow-items') === 'hide' && /flex$/.test(style.display) && style.flexWrap === 'nowrap';
    if (on) {
      const row = style.flexDirection.startsWith('row');
      container.setAttribute('data-overflow-items', row ? 'row' : 'column');
      const items = all.filter((el) => {
        const { display, position, visibility } = getComputedStyle(el);
        return display !== 'none' && !/absolute|fixed/.test(position) && visibility !== 'collapse';
      }).map((el, index) => {
        // An item with focus in it is kept.
        const priority = el.contains(document.activeElement) ? 'always' : css(el, '--fit-priority') || '0';
        return { el, index, priority, order: number(getComputedStyle(el).order) };
      });
      const indicators = items.filter((item) => item.priority === 'when-hidden');
      const candidates = items.filter((item) => /^[-+]?\d+$/.test(item.priority))
        .sort((a, b) => a.priority - b.priority || b.order - a.order || b.index - a.index);
      const show = (item, value) => item.el.toggleAttribute('data-fit-hidden', !value);
      const shown = new Set(items.filter((item) => !indicators.includes(item)));
      indicators.forEach((item) => show(item, false));
      const fit = () => fits(container, [...shown].map((item) => item.el), row);
      if (candidates.length && limitsRoom(container, row, candidates, indicators, show) && !fit()) {
        indicators.forEach((item) => { show(item, true); shown.add(item); });
        do {
          const item = candidates.shift();
          show(item, false);
          shown.delete(item);
          hidden++;
        } while (candidates.length && !fit());
      }
    } else {
      container.removeAttribute('data-overflow-items');
    }
    if (css(container, '--fit-state-container') === 'yes') container.style.setProperty('--fit-hidden-items', hidden);
    return on;
  }

  const sizes = new ResizeObserver(() => schedule());

  function update() {
    if (!own.isConnected) document.head.append(own);
    for (const el of document.body.querySelectorAll('*')) {
      if (css(el, '--overflow-items') !== 'hide' && css(el, '--fit-state-container') !== 'yes' && !el.hasAttribute('data-overflow-items')) continue;
      if (!layOut(el)) continue;
      sizes.observe(el);
      for (const item of el.children) sizes.observe(item);
    }
  }

  observer.observe(document, { childList: true, subtree: true, characterData: true, attributes: true });
  fixTree(document.documentElement);
  schedule();
  for (const type of ['load', 'resize', 'focusin', 'focusout', 'transitionend']) addEventListener(type, schedule, true);
  document.fonts.addEventListener('loadingdone', schedule);
})();
