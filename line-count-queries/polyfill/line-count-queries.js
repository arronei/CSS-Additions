// Polyfill for CSS Line Count Queries: https://arronei.github.io/CSS-Additions/line-count-queries/spec/
//
// This script rewrites `@container line-count(lines > 3)` to a style query, `style(--line-count > 3)`, and sets that custom
// property on each container to its base line count: the lines it has while the property isn't set, so that no line-count
// query on it matches. It counts them from the rectangles of the text, again whenever the page or a container's size changes.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('container-type', 'line-count')) return;

  CSS.registerProperty({ name: '--line-count-container', syntax: '*', inherits: false });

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

  // `container-type: line-count` becomes `container-type: inline-size` and a custom property that says so. `@container line-count(…)` becomes
  // a style query for the number, which descendants inherit.
  function rewriteContainer(css) {
    if (!/line-count/i.test(css)) return css;
    const declared = rewriteDeclarations(css, 'container-type|container', (name, value, important) => {
      const slash = value.lastIndexOf('/');
      const [before, types] = name === 'container' ? (slash < 0 ? [value, ''] : [value.slice(0, slash + 1), value.slice(slash + 1)]) : ['', value];
      if (!/(^|\s)line-count(\s|$)/i.test(types)) return undefined;
      const rest = types.replace(/(^|\s)line-count(?=\s|$)/i, ' ').trim();
      return `${name}: ${before} ${/\b(inline-)?size\b/i.test(rest) ? rest : `inline-size ${rest}`}${important}; --line-count-container: yes${important}`;
    });
    return declared.replace(/@container\b[^{;]*/gi, (prelude) => {
      let result = '';
      let rest = prelude;
      for (let match; (match = /(?<![-\w])line-count\(/i.exec(rest));) {
        const start = match.index + match[0].length;
        const end = endOfValue(rest, start);
        result += rest.slice(0, match.index) + `style(${toStyleQuery(rest.slice(start, end))}`;
        rest = rest.slice(end);
      }
      return result + rest;
    });
  }

  const toStyleQuery = (condition) => condition
    .replace(/(^|\()\s*lines\s*(?=\)|$)/gi, '$1--line-count > 0')
    .replace(/\bmin-lines\s*:/gi, '--line-count >=')
    .replace(/\bmax-lines\s*:/gi, '--line-count <=')
    .replace(/(?<![-\w])lines(?![-\w])/gi, '--line-count');

  const rewrite = (css) => rewriteContainer(css);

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
  // Counting lines

  const isBlockContainer = (style) => /^(block|flow-root|list-item|inline-block|table-cell|table-caption)$/.test(style.display) ||
    (style.display === '-webkit-box' && style.webkitLineClamp !== 'none');

  // A rectangle's extent in the block direction, and in the inline one.
  const extents = ({ left, top, right, bottom }, mode) => (mode === 'horizontal-tb' ? [top, bottom, left, right]
    : mode === 'vertical-lr' || mode === 'sideways-lr' ? [left, right, top, bottom] : [-right, -left, top, bottom]);

  function countLines(block) {
    const mode = getComputedStyle(block).writingMode;
    let count = 0;
    let line = null; // Where the current line's text is, or null between lines.

    const add = (rects) => {
      for (const rect of rects) {
        const [from, to, start, end] = extents(rect, mode);
        if (from === to) continue;
        const middle = (from + to) / 2;
        // A new line is past the one before it. If the line height is tight, the two overlap, but then they also overlap in
        // the inline direction, which two pieces of one line never do.
        if (!line || middle > line.to || (middle > line.middle + 1 && start < line.end - 1 && end > line.start + 1)) {
          count++;
          line = { to, middle, start, end };
        } else {
          line = { to: Math.max(line.to, to), middle: Math.max(line.middle, middle), start: Math.min(line.start, start), end: Math.max(line.end, end) };
        }
      }
    };

    const walk = (parent) => {
      for (const node of parent.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          const range = document.createRange();
          range.selectNodeContents(node);
          add(range.getClientRects());
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const style = getComputedStyle(node);
          if (style.display === 'none' || /absolute|fixed/.test(style.position) || style.float !== 'none') continue;
          if (style.display === 'contents') walk(node);
          else if (/^(inline|ruby)$/.test(style.display) && !node.matches('br, img, video, audio, canvas, iframe, object, embed, input, textarea, svg, math')) walk(node);
          else if (style.display.startsWith('inline')) add([node.getBoundingClientRect()]);
          else {
            line = null;
            if (isBlockContainer(style)) count += countLines(node);
          }
        }
      }
    };
    walk(block);
    return count;
  }

  const sizes = new ResizeObserver(() => schedule());
  const containers = new Set();

  function update() {
    // In tree order, so the containers around one are settled before it is counted.
    for (const el of document.body.querySelectorAll('*')) {
      const style = getComputedStyle(el);
      if (style.getPropertyValue('--line-count-container').trim() !== 'yes') {
        if (containers.delete(el)) el.style.removeProperty('--line-count');
        continue;
      }
      containers.add(el);
      // Without a value, a style query for it is unknown. This is what gives the base styles.
      el.style.setProperty('--line-count', 'initial');
      if (isBlockContainer(style)) el.style.setProperty('--line-count', countLines(el));
      sizes.observe(el);
    }
  }

  observer.observe(document, { childList: true, subtree: true, characterData: true, attributes: true });
  fixTree(document.documentElement);
  schedule();
  for (const type of ['load', 'resize', 'transitionend']) addEventListener(type, schedule, true);
  document.fonts.addEventListener('loadingdone', schedule);
})();
