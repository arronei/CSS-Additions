// Polyfill for CSS Event State: https://arronei.github.io/CSS-Additions/event-state/spec/
//
// Browsers drop `event-attribute` and `event-fire` as unknown properties, so this script renames them in the page's
// style sheets to registered custom properties, --event-attribute and --event-fire, that aren't inherited. The cascade,
// media queries, and var() then work as they do for any property. Listeners on the window read the computed values
// before the page's own listeners run (the spec's "collect attribute changes"), and change the attributes after them
// (the spec's "apply attribute changes").
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('event-fire', 'toggle click')) return;

  // ---------------------------------------------------------------------------------------------------------------
  // The grammar

  const EVENTS = ['click', 'dblclick', 'change', 'focusin', 'focusout', 'pointerenter', 'pointerleave'];
  const KEYS = ['enter', 'escape', 'tab', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'home', 'end', 'pageup',
    'pagedown'];
  const NAME = String.raw`data-(?:[-\w]|[^\x00-\x7f]|\\[^\n])+`;
  const ITEM = new RegExp(String.raw`^(set|clear|toggle)(?:\s+(${NAME}))?\s+(?:(${EVENTS.join('|')})|keydown\(([^()]*)\))$`, 'i');

  const unescape = (name) => name.replace(/\\(?:([0-9a-f]{1,6})\s?|(.))/gi, (_, hex, char) =>
    char ?? String.fromCodePoint(parseInt(hex, 16) || 0xfffd));

  // An <event-attribute-name>, or null. The lowercase data- is checked here because ITEM ignores case.
  function parseName(text) {
    if (!new RegExp(`^${NAME}$`).test(text)) return null;
    const name = unescape(text);
    return /[\t\n\f\r \0/=>]/.test(name) ? null : name;
  }

  // The items of an event-fire value, or null if it isn't valid.
  function parseFire(text) {
    if (/^none$/i.test(text.trim())) return [];
    const items = [];
    for (const part of text.split(',')) {
      const match = part.trim().match(ITEM);
      if (!match) return null;
      const name = match[2] === undefined ? undefined : parseName(match[2]);
      const keys = match[4]?.trim().toLowerCase().split(/\s+/);
      if (name === null || keys?.some((key) => !KEYS.includes(key))) return null;
      items.push({ action: match[1].toLowerCase(), name, type: match[3]?.toLowerCase() ?? 'keydown', keys });
    }
    return items;
  }

  const isValid = (property, value) => {
    const text = value.replace(/\/\*.*?\*\//gs, ' ').replace(/!\s*important\s*$/i, '').trim();
    if (/^(initial|inherit|unset|revert|revert-layer)$/i.test(text) || /\b(var|env|if|attr)\(/i.test(text)) return true;
    return property.toLowerCase() === 'event-fire' ? parseFire(text) !== null : /^none$/i.test(text) || parseName(text) !== null;
  };

  // ---------------------------------------------------------------------------------------------------------------
  // Renaming the properties

  for (const name of ['--event-attribute', '--event-fire']) CSS.registerProperty({ name, syntax: '*', inherits: false });

  const DECLARATION = /(^|[{};(\s]|\*\/)(event-attribute|event-fire)(\s*:)/gi;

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

  // A declaration that isn't valid keeps its own name, so the browser drops it, and an earlier one can win.
  const rename = (css) => css.replace(DECLARATION, (all, before, property, colon, offset) => {
    const start = offset + all.length;
    return isValid(property, css.slice(start, endOfValue(css, start))) ? `${before}--${property.toLowerCase()}${colon}` : all;
  });

  const seen = new WeakSet(); // <link> elements already read.

  async function renameLink(link) {
    if (seen.has(link) || !link.href) return;
    seen.add(link);
    // A cross-origin style sheet without CORS can't be read.
    const css = await fetch(link.href).then((response) => (response.ok ? response.text() : '')).catch(() => '');
    const renamed = rename(css);
    if (renamed === css) return;
    // In a <style>, relative URLs would resolve against the page.
    const text = renamed.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (_, quote, url) => `url("${new URL(url, link.href)}")`);
    link.after(Object.assign(document.createElement('style'), { media: link.media, textContent: text }));
    link.disabled = true;
  }

  function fix(el) {
    if (el.localName === 'link') return void renameLink(el);
    if (el.localName === 'style') {
      const renamed = rename(el.textContent);
      if (renamed !== el.textContent) el.textContent = renamed;
    }
    const inline = el.getAttribute('style');
    if (inline) {
      const renamed = rename(inline);
      if (renamed !== inline) el.setAttribute('style', renamed);
    }
  }

  const fixTree = (root) => {
    fix(root);
    root.querySelectorAll('style, [style], link[rel~="stylesheet" i]').forEach(fix);
  };

  function handle(records) {
    for (const record of records) {
      const target = record.type === 'characterData' ? record.target.parentNode : record.target;
      if (record.type === 'attributes' || target?.localName === 'style') fix(target);
      for (const node of record.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) fixTree(node);
    }
  }
  const observer = new MutationObserver(handle);
  observer.observe(document, { childList: true, subtree: true, characterData: true, attributeFilter: ['style'] });
  fixTree(document.documentElement);

  // ---------------------------------------------------------------------------------------------------------------
  // Events

  const matches = (item, event) => item.type === event.type && (item.type !== 'keydown' ||
    (event instanceof KeyboardEvent && item.keys.includes(event.key.toLowerCase()) &&
      !event.ctrlKey && !event.altKey && !event.metaKey && !event.repeat && !event.isComposing));

  const isControl = (el) => el.isContentEditable && !el.parentElement?.isContentEditable || (el.matches(
    'a[href], area[href], button, select, textarea, label, input:not([type="hidden" i]), audio[controls], ' +
    'video[controls], details > summary:first-of-type') && el.namespaceURI === 'http://www.w3.org/1999/xhtml');

  const targetName = (name, el) => (el.namespaceURI === 'http://www.w3.org/1999/xhtml' &&
    el.ownerDocument.contentType === 'text/html' ? name.replace(/[A-Z]/g, (c) => c.toLowerCase()) : name);

  function collect(event) {
    const changes = [];
    const toggled = new Set();
    const keepsToControl = ['click', 'dblclick'].includes(event.type) || (event.type === 'keydown' && event.key !== 'Escape');
    let pastControl = false;
    const path = event.composedPath().filter((node) => node instanceof Element);
    for (const el of event.bubbles ? path : path.slice(0, 1)) {
      if (el.isConnected && !(keepsToControl && pastControl)) {
        const style = getComputedStyle(el);
        const here = [];
        for (const item of parseFire(style.getPropertyValue('--event-fire')) ?? []) {
          if (!matches(item, event)) continue;
          const written = item.name ?? parseName(style.getPropertyValue('--event-attribute').trim());
          if (!written) continue;
          const name = targetName(written, el);
          if (item.action === 'toggle') {
            if (toggled.has(name)) continue;
            here.push(name);
          }
          changes.push({ el, action: item.action, name });
        }
        here.forEach((name) => toggled.add(name));
      }
      pastControl ||= isControl(el);
    }
    return changes;
  }

  function apply(event, changes) {
    if (event.defaultPrevented) return;
    for (const { el, action, name } of changes) {
      if (!el.isConnected) continue;
      const present = el.hasAttributeNS(null, name);
      if (present && action !== 'set') el.removeAttributeNS(null, name);
      else if (!present && action !== 'clear') el.setAttributeNS(null, name, '');
    }
  }

  for (const type of [...EVENTS, 'keydown']) {
    addEventListener(type, (event) => {
      handle(observer.takeRecords()); // Style sheets that were changed since the last microtask.
      const changes = collect(event);
      if (!changes.length) return;
      // Added now, so it runs after the page's own listeners at the last place the event gets to: the window, or the
      // target of an event that doesn't bubble. If a listener stops the event before that, a task makes the changes.
      const end = event.bubbles ? window : event.composedPath()[0];
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        end.removeEventListener(type, last);
        apply(event, changes);
      };
      const last = (e) => { if (e === event) finish(); };
      end.addEventListener(type, last);
      setTimeout(finish);
    }, { capture: true });
  }
  // Chrome doesn't dispatch these two at all unless the element or an ancestor node listens, and the window isn't a node.
  for (const type of ['pointerenter', 'pointerleave']) document.addEventListener(type, () => {}, { capture: true });
})();
