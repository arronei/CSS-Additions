/*
 * Polyfill for ::picker(select native).
 *
 * No script can size a browser's native picker, so the polyfill stands in the closest thing that can be sized: a
 * select that a ::picker(select native) rule matches gets base appearance (appearance: base-select), and the rule's
 * sizes go to its ::picker(select). It rewrites the page's style sheets:
 *   X::picker(select native)  ->  X[data-picker-native]::picker(select)
 * keeps only the picker sizing properties, and adds the result as a new <style>. The page's own ::picker(select) rules
 * are reverted on those pickers, because the spec keeps them away from the native picker.
 *
 * It does nothing where the browser supports ::picker(select native), where it doesn't support
 * appearance: base-select, or where the primary pointer is coarse: there the native picker is usually a sheet or a
 * wheel, which the spec leaves alone.
 *
 * TODO: arronei: the stand-in has base appearance, so the list and the select's button look like the browser's base
 * picker, not its native one.
 * TODO: arronei: which selects match is decided at load and when a select is added. A class or media change after
 * that isn't followed: call NativePickerPolyfill.update() after one.
 * TODO: arronei: only <style> elements and same-origin <link rel=stylesheet> are read, not constructed style sheets
 * or @import. Add them if a page needs it.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
 */
(() => {
  if (CSS.supports('selector(::picker(select native))') || !CSS.supports('appearance', 'base-select') ||
    !matchMedia('(pointer: fine)').matches) return;

  const ATTR = 'data-picker-native';
  const MARK = `[${ATTR}]::picker(select)`;
  const NATIVE = /::picker\(\s*select\s+native\s*\)/gi;
  const SIZING = new Set(['inline-size', 'min-inline-size', 'max-inline-size', 'width', 'min-width', 'max-width']);
  const PROBE = '--picker-native-polyfill'; // set by every native rule, so a select can tell whether one matches it

  // A selector list split at its top-level commas, so `:is(a, b)` stays whole.
  const split = (list) => {
    const out = [];
    let depth = 0, start = 0;
    for (let i = 0; i < list.length; i++) {
      if ('(['.includes(list[i])) depth++;
      else if (')]'.includes(list[i])) depth--;
      else if (list[i] === ',' && !depth) { out.push(list.slice(start, i).trim()); start = i + 1; }
    }
    return [...out, list.slice(start).trim()];
  };

  // The native rules under `parent`, inside their @media, @supports, @layer, and nesting wrappers, with only the
  // picker sizing properties. They're !important to beat the revert below, and to keep the page's base rules out.
  const collect = (parent) => [...parent.cssRules].map((rule) => {
    const inner = rule.cssRules ? collect(rule) : '';
    if (rule instanceof CSSStyleRule && rule.selectorText.includes(MARK)) {
      const sizes = [...rule.style].filter((p) => SIZING.has(p))
        .map((p) => `${p}: ${rule.style.getPropertyValue(p)} !important;`).join(' ');
      return `${split(rule.selectorText).filter((s) => s.includes(MARK)).join(', ')} { ${PROBE}: 1; ${sizes} ${inner} }`;
    }
    return inner && `${rule.cssText.slice(0, rule.cssText.indexOf('{'))}{ ${inner} }`;
  }).filter(Boolean).join('\n');

  // A drop-down select the page left native gets the attribute while it's checked, and keeps it, set to "on", if a
  // native rule matches it. "on" turns on base appearance.
  const mark = (select) => {
    select.removeAttribute(ATTR);
    if (select.multiple || select.size > 1 || getComputedStyle(select).appearance === 'base-select') return;
    select.setAttribute(ATTR, '');
    if (getComputedStyle(select, '::picker(select)').getPropertyValue(PROBE).trim() === '1') select.setAttribute(ATTR, 'on');
    else select.removeAttribute(ATTR);
  };

  const style = document.createElement('style');
  async function update() {
    const texts = [...document.querySelectorAll('style')].filter((s) => s !== style).map((s) => s.textContent);
    const links = [...document.querySelectorAll('link[rel~=stylesheet]')]
      .filter((l) => new URL(l.href, location).origin === location.origin)
      .map((l) => fetch(l.href).then((r) => r.text()).catch(() => ''));
    const sheet = new CSSStyleSheet();
    sheet.replaceSync([...texts, ...await Promise.all(links)].filter((t) => t.match(NATIVE))
      .map((t) => t.replace(NATIVE, MARK)).join('\n'));
    style.textContent = `
      select[${ATTR}=on] { appearance: base-select !important; }
      :where(select[${ATTR}=on])::picker(select) { all: revert !important; appearance: base-select !important; }
      select[${ATTR}=on] option { white-space: normal; overflow-wrap: anywhere; }
      ${collect(sheet)}`;
    document.head.append(style);
    document.querySelectorAll('select').forEach(mark);
  }

  const start = () => update().then(() => new MutationObserver((records) => {
    for (const record of records) for (const node of record.addedNodes) {
      if (node instanceof HTMLSelectElement) mark(node);
      else if (node instanceof Element) node.querySelectorAll('select').forEach(mark);
    }
  }).observe(document.documentElement, { childList: true, subtree: true }));

  window.NativePickerPolyfill = { update };
  // The style sheets don't exist yet when the script is in <head>.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
