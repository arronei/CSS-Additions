// Polyfill for Copying Truncated Text (https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/).
//
// A page can't add to the browser's context menu, so "Copy with hidden text" is a button that appears next to a
// selection that includes an ellipsis, and the shortcut Alt+Shift+C. Plain copy is left alone.
//
// The ellipsis is found from layout. In an element whose text overflows with text-overflow: ellipsis, or that is
// line-clamped, the truncation point is the first character laid out where the ellipsis is, or past it.
// The hidden run goes from there to the end of the line for text-overflow, and to the end of the box for line-clamp. The ellipsis can't be selected (the
// browser draws it), so a selection includes it when it reaches the truncation point.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  const SHORTCUT = (e) => e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyC';
  const canvas = document.createElement('canvas').getContext('2d');

  // Point comparison: <0 if (n2, o2) is before (n1, o1), 0 if equal, >0 if after.
  function compare(n1, o1, n2, o2) {
    const r = document.createRange();
    r.setStart(n1, o1);
    return r.comparePoint(n2, o2);
  }

  // The boundary point after the last character of el that is laid out on the same line as the character at
  // (node, offset), whose rect is given. Clipped characters still have rects, so the line is found from them.
  function endOfLine(el, node, offset, first) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    walker.currentNode = node;
    let end = [node, offset + 1];
    for (let n = node, i = offset + 1; n; n = walker.nextNode(), i = 0) {
      for (; i < n.length; i++) {
        range.setStart(n, i);
        range.setEnd(n, i + 1);
        const rect = range.getClientRects()[0];
        if (!rect) continue; // Not rendered, or a collapsed space or line feed.
        if (n.data[i] === '\n') return end; // A preserved line feed ends the line, and isn't in the run.
        if (Math.abs(rect.top - first.top) > first.height / 2) return end; // The next line.
        end = [n, i + 1];
      }
    }
    return [el, el.childNodes.length];
  }

  // The truncation marker an element draws: { element, node, offset, run }, or null.
  // TODO: arronei: one marker per element, at the end of the text; no start markers (no engine draws them) and no
  // vertical writing modes. A text-overflow element with several overflowing lines gets only the first.
  function marker(el) {
    const s = getComputedStyle(el);
    const clamped = [s.lineClamp, s.webkitLineClamp].some((v) => v && v !== 'none');
    if (clamped ? el.scrollHeight <= el.clientHeight :
      !(s.textOverflow === 'ellipsis' && s.overflowX !== 'visible' && el.scrollWidth > el.clientWidth)) return null;

    const box = el.getBoundingClientRect();
    const left = box.left + el.clientLeft + parseFloat(s.paddingLeft);
    const right = box.left + el.clientLeft + el.clientWidth - parseFloat(s.paddingRight);
    const bottom = box.top + el.clientTop + el.clientHeight - parseFloat(s.paddingBottom);
    canvas.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    const room = canvas.measureText('…').width;
    const rtl = s.direction === 'rtl';

    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node; (node = walker.nextNode());) {
      for (let i = 0; i < node.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getClientRects()[0];
        if (!rect?.width) continue; // Collapsed white space, or nothing to paint.
        const lastLine = !clamped || rect.bottom + rect.height > bottom + 1; // The next line wouldn't fit.
        const past = rtl ? rect.left < left + room - 0.05 : rect.right > right - room + 0.05;
        if ((clamped && rect.bottom > bottom + 1) || (lastLine && past)) {
          const run = document.createRange();
          run.setStart(node, i);
          if (clamped) run.setEnd(el, el.childNodes.length); // Everything after the clamp is hidden.
          else run.setEnd(...endOfLine(el, node, i, rect)); // text-overflow hides the rest of this line only.
          return { element: el, node, offset: i, run };
        }
      }
    }
    return null;
  }

  const textNodesIn = (range) => {
    const root = range.commonAncestorContainer;
    if (root.nodeType === Node.TEXT_NODE) return [root];
    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) if (range.intersectsNode(n)) nodes.push(n);
    return nodes;
  };

  // The markers a selection's range includes, in document order.
  // TODO: arronei: a range that ends exactly where the visible text ends counts as reaching the ellipsis, since
  // the polyfill can't tell the two apart.
  function markersIn(range) {
    if (range.collapsed) return [];
    const seen = new Set();
    const markers = [];
    for (const node of textNodesIn(range)) {
      for (let el = node.parentElement; el && !seen.has(el); el = el.parentElement) {
        seen.add(el);
        const m = marker(el);
        if (m && compare(m.node, m.offset, range.endContainer, range.endOffset) >= 0 &&
          compare(range.startContainer, range.startOffset, m.run.endContainer, m.run.endOffset) > 0) markers.push(m);
      }
    }
    return markers.sort((a, b) => compare(b.node, b.offset, a.node, a.offset));
  }

  function hasVisibleText(range, markers) {
    return textNodesIn(range).some((node) => {
      const from = node === range.startContainer ? range.startOffset : 0;
      let to = node === range.endContainer ? range.endOffset : node.length;
      for (const m of markers) {
        if (node === m.node) to = Math.min(to, m.offset);
        else if (m.run.intersectsNode(node)) to = 0;
      }
      return node.data.slice(from, to).trim() !== '';
    });
  }

  // The visible part of the word the ellipsis cuts through, as the offset where it starts, or null.
  // TODO: arronei: only within the text node that holds the truncation point.
  function attachedWord(m) {
    if (m.offset === 0) return null;
    const lang = m.element.closest('[lang]')?.lang || undefined;
    const word = new Intl.Segmenter(lang, { granularity: 'word' }).segment(m.node.data).containing(m.offset - 1);
    return word?.isWordLike ? word.index : null;
  }

  // The extended copy range of a range, or null if it includes no ellipsis.
  function extendedRange(range) {
    const markers = markersIn(range);
    if (!markers.length) return null;
    const ext = range.cloneRange();
    const extend = (node, offset) => {
      if (compare(ext.startContainer, ext.startOffset, node, offset) < 0) ext.setStart(node, offset);
      if (compare(ext.endContainer, ext.endOffset, node, offset) > 0) ext.setEnd(node, offset);
    };
    if (!hasVisibleText(range, markers)) {
      for (const m of markers) {
        const start = attachedWord(m);
        if (start !== null) extend(m.node, start);
      }
    }
    for (const { run } of markers) {
      extend(run.startContainer, run.startOffset);
      extend(run.endContainer, run.endOffset);
    }
    return ext;
  }

  // Runs fn with the selection set to range, then puts the selection back, direction included.
  function withSelection(range, fn) {
    const sel = getSelection();
    const { anchorNode, anchorOffset, focusNode, focusOffset, rangeCount } = sel;
    sel.removeAllRanges();
    sel.addRange(range);
    try {
      return fn(sel);
    } finally {
      if (rangeCount) sel.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
      else sel.removeAllRanges();
    }
  }

  const currentRange = () => {
    const sel = getSelection();
    return sel.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0) : null;
  };

  // The text extended copy gives, serialized as a selection is, so user-select: none and display: none stay out.
  function text(range = currentRange()) {
    const ext = range && extendedRange(range);
    return ext ? withSelection(ext, (sel) => sel.toString()) : null;
  }

  const selectionKey = () => {
    const { anchorNode, anchorOffset, focusNode, focusOffset } = getSelection();
    return [anchorNode, anchorOffset, focusNode, focusOffset];
  };
  let copiedFrom = []; // The selection last copied from, so that the command doesn't come back for it.

  // Copy with hidden text. The page gets one ordinary copy event. Returns whether there was an ellipsis to copy.
  function copy() {
    const range = currentRange();
    const ext = range && extendedRange(range);
    if (!ext) return false;
    withSelection(ext, () => document.execCommand('copy'));
    copiedFrom = selectionKey();
    if (button.matches(':popover-open')) {
      button.textContent = 'Copied';
      setTimeout(() => button.hidePopover(), 800);
    }
    return true;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // The command

  const button = document.createElement('button');
  button.type = 'button';
  button.popover = 'manual';
  button.style.cssText = 'position: fixed; inset: auto; margin: 0; padding: .3em .7em; font: 13px system-ui, sans-serif;' +
    'color: CanvasText; background: Canvas; border: 1px solid GrayText; border-radius: .4em; cursor: pointer;' +
    'box-shadow: 0 .1em .4em rgb(0 0 0 / .25); user-select: none;';
  button.addEventListener('pointerdown', (event) => event.preventDefault()); // Keeps the selection.
  button.addEventListener('click', copy);

  function refresh() {
    const key = selectionKey();
    if (key.every((v, i) => v === copiedFrom[i])) return;
    copiedFrom = [];
    const range = currentRange();
    const ext = range && extendedRange(range);
    const added = ext ? ext.toString().length - range.toString().length : 0;
    if (added <= 0 || button.contains(range?.commonAncestorContainer)) {
      if (button.matches(':popover-open')) button.hidePopover();
      return;
    }
    button.textContent = `Copy with hidden text (${added} character${added === 1 ? '' : 's'})`;
    button.title = 'Alt+Shift+C';
    if (!button.isConnected) document.body.append(button);
    if (!button.matches(':popover-open')) button.showPopover();
    const rects = range.getClientRects();
    const end = rects[rects.length - 1] ?? range.getBoundingClientRect();
    const x = Math.min(end.right, innerWidth - button.offsetWidth - 4);
    const below = end.bottom + 6;
    const y = below + button.offsetHeight > innerHeight - 4 ? end.top - button.offsetHeight - 6 : below;
    button.style.left = `${Math.max(4, x)}px`;
    button.style.top = `${Math.max(4, y)}px`;
  }

  let timer;
  const later = () => {
    clearTimeout(timer);
    timer = setTimeout(refresh, 150);
  };
  document.addEventListener('selectionchange', later);
  addEventListener('scroll', later, true);
  addEventListener('resize', later);
  addEventListener('keydown', (event) => {
    if (SHORTCUT(event) && copy()) event.preventDefault();
  }, true);

  window.TruncatedTextCopy = {
    // The marker an element draws: { element, node, offset, run }, where (node, offset) is the first hidden
    // character and run is the hidden run, or null.
    marker,
    // The extended copy range of a range, or null if it includes no ellipsis.
    extendedRange,
    // What copy with hidden text would copy for a range (the selection's by default), or null.
    text,
    // Copy with hidden text, as the button and the shortcut do.
    copy,
  };
})();
