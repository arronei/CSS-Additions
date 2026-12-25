/**
 * Polyfill for the HTML `note` and `notes` elements, as defined in "The Note Element",
 * https://arronei.github.io/HTML-Additions/note-element/spec/, with the sidenote and popover presentations of
 * ../spec/index.bs. The note element is an HTML proposal. This file is the note presentations proposal's own copy
 * of a polyfill for it, kept here so that this proposal's demo and tests need nothing from outside this repository.
 *
 * Don't load it directly: load note-presentations.js, which turns on the sidenote and popover half and loads this.
 *
 * Function names follow the spec's terms, so the two can be read side by side. Script can't make pseudo-elements
 * or move boxes, so the polyfill inserts a <note-call> element where each note was written, a <note-marker>
 * element at the start of each note, and moves footnotes into their notes area. Those differences are listed in
 * README.md and marked `TODO: arronei:` here.
 *
 * Loaded on its own, the sidenote and popover half stays switched off: `float: sidenote` and `float: popover` are
 * dropped, as in a browser that has only the note element, and the note stays a footnote.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
 */
(() => {
  'use strict';
  const LEVEL2 = window.notePresentationsPolyfill === true;
  if (CSS.supports('float', LEVEL2 ? 'sidenote' : 'footnote')) return; // Native support.

  const SCOPE = 'article, aside, nav, section, body';
  const MOVED = new Set(LEVEL2 ? ['footnote', 'sidenote', 'popover'] : ['footnote']);
  const LATER = new Set(LEVEL2 ? [] : ['sidenote', 'popover']); // Unknown values: their declarations are dropped.

  // §3.6 User agent style sheet, with the polyfill's elements standing in for the pseudo-elements. :where() keeps
  // every rule at zero specificity, so the page's own styles win, as they win over a user agent style sheet.
  const STYLES = `
    :where(note) { --note-float: footnote; list-style-type: decimal; }
    :where(notes, note-area) { display: block; }
    :where(note-call, note-marker) { vertical-align: super; font-size: smaller; line-height: normal; cursor: pointer; }
    :where(note-call) { font-size: calc(var(--note-size, 1em) / 1.2); } /* smaller, but than the note's own text. */
    :where(note-marker) { margin-inline-end: 0.25em; }
    :where(note-call)::before { content: var(--note-mark) / "Footnote " var(--note-mark); }
    :where(note-marker)::before { content: var(--note-mark) / "Back to reference " var(--note-mark); }
    :where(note-call, note-marker):focus-visible { outline: auto; }
    :where(notes, note-area) > :where(note) { display: block; }
    :where(note-call[presentation=sidenote] + note) {
      display: block; float: inline-end; clear: inline-end; width: 12em; margin-inline-start: 1em;
    }
    :where(note[popover]) {
      inset: auto; margin: 0; max-inline-size: 30em;
      position-area: block-end span-inline-end; position-try-fallbacks: flip-block;
    }`;

  // CSS drops `float: sidenote` and the other new values, so rewrite them in <style> elements and style attributes
  // before the browser sees them: `float: sidenote` becomes `--note-float: sidenote`, and any other float value
  // also sets `--note-float: none`. The /**/ in `float/**/:` keeps a rewritten declaration from matching again.
  // TODO: arronei: linked style sheets and CSSOM changes aren't rewritten; set --note-float in them instead.
  const SUPPORTS = new RegExp(`\\(\\s*float\\s*:\\s*(${[...MOVED].join('|')})\\s*\\)`, 'gi');
  const FLOAT = /(^|[;{\s])float\s*:\s*([a-z-]+)(\s*!important)?/gi;
  const rewrite = (css) => css.replace(SUPPORTS, '(--note-float: $1)').replace(FLOAT, (match, before, value, important = '') =>
    MOVED.has(value.toLowerCase()) ? `${before}--note-float: ${value}${important}`
      : LATER.has(value.toLowerCase()) ? `${before}float/**/: ${value}${important}`
      : `${before}float/**/: ${value}${important}; --note-float: none${important}`);

  const ownStyle = document.createElement('style');
  ownStyle.textContent = STYLES;
  // A sidenote's margin box has no width, so it fits beside the call's line and sits in the margin. That needs a
  // negative margin as wide as the note, so measure each sidenote and write a rule for it.
  const sidenoteStyle = document.createElement('style');

  function rewriteStyles() {
    for (const style of document.querySelectorAll('style')) {
      if (style === ownStyle || !/float\s*:/i.test(style.textContent)) continue;
      const css = rewrite(style.textContent);
      if (css !== style.textContent) style.textContent = css;
    }
    for (const element of document.querySelectorAll('[style*="float" i]')) {
      const css = rewrite(element.getAttribute('style'));
      if (css !== element.getAttribute('style')) element.setAttribute('style', css);
    }
  }

  // §2.1 Footnote scope, note number, and note mark
  const footnoteScope = (element) => element.parentElement?.closest(SCOPE) ?? document.body ?? document.documentElement;

  function noteMark(listStyleType) { // A CSS value for content, so the browser renders the counter style itself.
    if (listStyleType === 'none') return '""';
    if (/^["']/.test(listStyleType)) return listStyleType;
    return `counter(footnote, ${listStyleType})`;
  }

  // note -> { call, marker, area }. `area` is the notes area the note is in, or null when it's beside its call.
  const records = new Map();
  let lastId = 0;
  let printing = false;

  function createRecord(note) {
    const call = document.createElement('note-call');
    call.id = `note-call-${++lastId}`;
    call.tabIndex = 0;
    call.setAttribute('role', 'doc-noteref');
    call.addEventListener('click', () => activateCall(note));
    const marker = document.createElement('note-marker');
    marker.tabIndex = 0;
    marker.setAttribute('role', 'link');
    marker.addEventListener('click', () => activateMarker(note));
    note.before(call);
    records.set(note, { call, marker, area: null, labelled: false });
  }

  function forget(note, record) {
    record.call.remove();
    record.marker.remove();
    if (record.labelled) note.removeAttribute('aria-labelledby');
    note.removeAttribute('role');
    if (note.matches(':popover-open')) note.hidePopover();
    note.removeAttribute('popover');
    records.delete(note);
  }

  // §4.1 Focus and activation
  function activateCall(note) {
    const { call, marker } = records.get(note) ?? {};
    if (!call) return;
    if (note.hasAttribute('popover')) {
      if (note.matches(':popover-open')) note.hidePopover();
      else note.showPopover({ source: call });
    } else {
      marker.focus(); // Focusing scrolls it into view.
    }
  }

  function activateMarker(note) {
    const { call } = records.get(note) ?? {};
    if (!call) return;
    if (note.matches(':popover-open')) note.hidePopover();
    call.focus();
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.matches?.('note-call, note-marker')) event.target.click();
  });

  // §3 Rendering and §4.2 Dynamic changes: number every note, choose its presentation, and put it in place.
  function update({ rehome = false } = {}) {
    const active = document.activeElement;
    rewriteStyles();
    if (!ownStyle.isConnected) document.head.prepend(ownStyle, sidenoteStyle);

    for (const [note, record] of records) {
      const { call, area } = record;
      if (!note.isConnected) {
        forget(note, record);
      } else if (!call.isConnected) { // Its text was removed; keep the note with it, in case it comes back.
        if (area && note.parentNode === area) call.after(note);
        forget(note, record);
      } else if (area ? note.parentNode !== area : call.nextSibling !== note) {
        forget(note, record); // The page moved the note itself.
      } else if (area && rehome) { // Styles may depend on where the note was written, so compute them there.
        call.after(note);
        record.area = null;
      }
    }
    for (const note of document.querySelectorAll('note')) {
      if (!records.has(note)) createRecord(note);
    }

    // §2.1.1 Notes in notes. Tree order, as the notes were written: a note that is in another note comes straight
    // after it. The inner note's call stays in the outer note, which may itself have moved to a notes area, so sort
    // the notes whose calls are in the text and then put each one's inner notes after it.
    const byCall = ([, a], [, b]) => a.call.compareDocumentPosition(b.call) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    const outerOf = (record) => record.call.parentElement?.closest('note') ?? null;
    const inner = new Map(); // outer note -> the entries of the notes written straight inside it
    const top = [];
    for (const entry of records) {
      const outer = outerOf(entry[1]);
      if (outer && records.has(outer)) inner.set(outer, [...(inner.get(outer) ?? []), entry]);
      else top.push(entry);
    }
    const ordered = [];
    const add = (entry) => {
      ordered.push(entry);
      for (const child of (inner.get(entry[0]) ?? []).sort(byCall)) add(child);
    };
    for (const entry of top.sort(byCall)) add(entry);
    // The call that is in the text: the note's own, or its outermost note's.
    const callInText = (record) => {
      let call = record.call;
      for (let outer = outerOf(record); outer && records.has(outer); outer = outerOf(records.get(outer))) call = records.get(outer).call;
      return call;
    };
    const notesElements = new Map(); // scope -> its <notes> elements, in tree order
    for (const notes of document.querySelectorAll('notes')) {
      const scope = footnoteScope(notes);
      if (!notesElements.has(scope)) notesElements.set(scope, []);
      notesElements.get(scope).push(notes);
    }
    const numbers = new Map(); // scope -> the last note number in it
    const footnotes = new Map(); // notes area (a <notes> element, or a scope that has none) -> its footnotes, in tree order
    const sidenotes = [];

    for (const [note, record] of ordered) {
      const { call, marker } = record;
      const scope = footnoteScope(call);
      const number = (numbers.get(scope) ?? 0) + 1;
      numbers.set(scope, number);

      const style = getComputedStyle(note);
      let presentation = style.getPropertyValue('--note-float').trim();
      if (!MOVED.has(presentation)) presentation = 'in place';
      if (presentation === 'popover' && printing) presentation = 'footnote';
      const moved = presentation !== 'in place';

      if (!record.area) record.size = style.fontSize; // In a notes area the note inherits from the area.
      for (const element of [call, marker]) {
        element.style.cssText = `counter-reset: footnote ${number}; --note-mark: ${noteMark(style.listStyleType)}; --note-size: ${record.size}`;
        element.hidden = !moved;
      }
      call.setAttribute('presentation', presentation);
      if (note.firstChild !== marker) note.prepend(marker);

      // §6 Accessibility: a note in a moved presentation is a doc-footnote, named by its call.
      if (moved) {
        note.setAttribute('role', 'doc-footnote');
        record.labelled ||= !note.hasAttribute('aria-label') && !note.hasAttribute('aria-labelledby');
        if (record.labelled) note.setAttribute('aria-labelledby', call.id);
      } else {
        note.removeAttribute('role');
        if (record.labelled) note.removeAttribute('aria-labelledby');
        record.labelled = false;
      }

      if (presentation === 'popover') {
        if (note.getAttribute('popover') !== 'auto') note.setAttribute('popover', 'auto');
      } else if (note.hasAttribute('popover')) {
        if (note.matches(':popover-open')) note.hidePopover();
        note.removeAttribute('popover');
      }

      if (presentation === 'sidenote') sidenotes.push(note);
      if (presentation === 'footnote') {
        // §2.2 The notes area: the first <notes> element after the call in its scope, or else the scope's last one.
        const candidates = notesElements.get(scope);
        const written = callInText(record);
        const key = candidates ? candidates.find((notes) => written.compareDocumentPosition(notes) & Node.DOCUMENT_POSITION_FOLLOWING) ?? candidates.at(-1) : scope;
        if (!footnotes.has(key)) footnotes.set(key, []);
        footnotes.get(key).push(note);
      } else if (record.area) {
        call.after(note);
        record.area = null;
      }
    }

    // A scope with no <notes> element gets a generated <note-area> at its end.
    for (const area of document.querySelectorAll('note-area')) {
      if (!footnotes.has(footnoteScope(area)) || notesElements.has(footnoteScope(area))) area.remove();
    }
    for (const [key, notes] of footnotes) {
      let area = key.localName === 'notes' ? key : null;
      const scope = key;
      if (!area) {
        area = [...scope.children].find((child) => child.localName === 'note-area') ?? document.createElement('note-area');
        if (scope.lastElementChild !== area) scope.append(area);
      }
      const inOrder = notes.length === area.children.length && notes.every((note, i) => area.children[i] === note);
      if (!inOrder) area.append(...notes);
      for (const note of notes) records.get(note).area = area;
    }

    sidenoteStyle.textContent = sidenotes.map((note) => {
      const width = note.getBoundingClientRect().width + parseFloat(getComputedStyle(note).marginInlineStart);
      return `#${records.get(note).call.id} + note { margin-inline-end: ${-width}px; }`;
    }).join('\n');

    if (active && active !== document.activeElement && active.isConnected) active.focus({ preventScroll: true });
    observer.takeRecords(); // Ignore the polyfill's own changes.
  }

  const observer = new MutationObserver((mutations) => {
    const relevant = mutations.some((m) => m.type === 'attributes' ||
      (m.type === 'characterData' ? m.target.parentNode?.localName === 'style'
        : [...m.addedNodes, ...m.removedNodes].some((node) => node.nodeType === Node.ELEMENT_NODE) ||
          m.target.localName === 'style'));
    if (relevant) update();
  });

  // TODO: arronei: media queries are only rechecked on resize and printing. A change that only a media query sees,
  // such as prefers-color-scheme, waits for the next change to the DOM.
  addEventListener('resize', () => update({ rehome: true }));
  // TODO: arronei: when printing, the page's screen styles still choose the presentation, except that popovers
  // become footnotes. A browser engine uses the print styles.
  addEventListener('beforeprint', () => { printing = true; update({ rehome: true }); });
  addEventListener('afterprint', () => { printing = false; update({ rehome: true }); });

  function start() {
    update();
    observer.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'],
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
