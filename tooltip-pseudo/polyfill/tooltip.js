// Polyfill for the ::tooltip pseudo-element (https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/) and for
// tooltip templates (https://arronei.github.io/CSS-Additions/tooltip-template/spec/).
//
// The browser's native tooltip can't be styled, so this script shows its own, for `title` attributes and SVG <title>
// children, and hides the native one while it does. The page's style sheets are rewritten:
//   X::tooltip { … }       -> :where(:root:has(:is(X)[data-tooltip-polyfill-origin])) tooltip-polyfill:is(X, *) { … }
//                             which matches the tooltip box only while X is the originating element, with the
//                             specificity of X::tooltip. Only the tooltip properties are kept.
//   tooltip-template: #id  -> --tooltip-template: #id, a non-inherited custom property.
//   TooltipText            -> ButtonText, and TooltipBackground -> ButtonFace, the spec's fallbacks.
// The tooltip box is a <tooltip-polyfill> element in a popover, so it is above the top layer. Its host copies the
// originating element's inherited properties, so the box inherits from the originating element.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (CSS.supports('selector(::tooltip)')) return; // Supported natively.

  const ORIGIN = 'data-tooltip-polyfill-origin';
  const MIGHT_USE = /::tooltip|tooltip-template|tooltip(text|background)/i;
  // The tooltip properties, as the longhands CSSOM gives: the core set, the extended set, and tooltip-template.
  const TOOLTIP_PROPERTIES = new RegExp('^(--.*|' + [
    'font(-.*)?', 'line-height', 'text-transform', 'letter-spacing', 'word-spacing', 'direction', 'unicode-bidi',
    'writing-mode', 'text-orientation', 'text-combine-upright', 'background(-.*)?', 'color', 'box-shadow', 'text-shadow',
    'border(-.*)?', 'padding(-.*)?', 'opacity', 'max-inline-size', 'transition(-.*)?', 'transform', 'transform-origin', 'rotate', 'scale',
    'translate', 'clip-path', 'filter', 'backdrop-filter', 'mix-blend-mode', 'outline(-.*)?', 'text-decoration(-.*)?',
    'fill', 'stroke', 'animation(-.*)?', 'color-scheme',
  ].join('|') + ')$');
  // Inherited properties the box takes from the originating element. Custom properties are copied too.
  const INHERITED = ['font-family', 'font-size', 'font-style', 'font-weight', 'font-stretch', 'font-variant',
    'font-feature-settings', 'font-variation-settings', 'font-kerning', 'font-optical-sizing', 'font-size-adjust',
    'font-synthesis', 'font-palette', 'line-height', 'letter-spacing', 'word-spacing', 'text-transform', 'text-shadow',
    'color', 'color-scheme', 'direction', 'writing-mode', 'text-orientation', 'hyphens', 'tab-size', 'quotes',
    'text-rendering', 'accent-color', 'caret-color'];
  // The elements a template can contain. Anything else is removed with its descendants.
  const ALLOWED = new Set(('div span p br wbr hr pre blockquote b i u s em strong small mark sub sup code kbd samp var ' +
    'abbr cite q dfn time data bdi bdo ruby rt rp ul ol li dl dt dd h1 h2 h3 h4 h5 h6 figure figcaption table caption ' +
    'thead tbody tfoot tr th td a slot style img picture source svg g defs path rect circle ellipse line polyline ' +
    'polygon text tspan lineargradient radialgradient stop clippath mask pattern filter title desc use').split(' '));
  // SVG's filter primitives are feBlend, feFlood, and so on.
  const allowed = (el) => ALLOWED.has(el.localName.toLowerCase()) ||
    (el.namespaceURI === 'http://www.w3.org/2000/svg' && /^fe[A-Z]/.test(el.localName));

  // ---------------------------------------------------------------------------------------------------------------
  // The user agent style sheet

  const ua = document.createElement('style');
  ua.textContent = `
    @property --tooltip-template { syntax: "*"; inherits: false; }
    tooltip-polyfill-host {
      position: fixed; inset: auto; margin: 0; padding: 0; border: 0; background: none; overflow: visible;
      width: max-content; height: max-content; max-width: calc(100vw - 16px); max-height: none; cursor: default;
    }`;
  document.head.prepend(ua);
  // The tooltip box's own defaults live in its shadow tree, in a layer, so that they lose to a template's :host
  // rules as user agent styles would. The page's ::tooltip rules beat both.
  const defaults = new CSSStyleSheet();
  defaults.replaceSync(`
    @layer defaults {
      /* As tooltip templates say: pre-line on the tooltip slot, and normal on the box, so line feeds in the title end
         lines and a template's indentation collapses. With no template the tree is a bare slot, so the text lays out
         as with the ::tooltip spec's pre-line on the box.
         TODO: arronei: every unnamed slot gets it, not only the first, which is the one that gets the text. */
      slot:not([name]:not([name=""])) { white-space: pre-line; }
      :host {
        display: block; position: relative; contain: layout; white-space: normal; text-align: start; text-indent: 0;
        visibility: visible; max-inline-size: min(30em, calc(100vw - 16px)); max-block-size: calc(100vh - 16px);
        color: ButtonText; background: ButtonFace; font-size: .8rem; padding: .25em .5em;
        box-shadow: .1rem .1rem .2rem rgb(0 0 0 / .2);
      }
    }
    @media (forced-colors: active) {
      :host { box-shadow: none !important; text-shadow: none !important; }
    }`);

  // ---------------------------------------------------------------------------------------------------------------
  // Rewriting style sheets

  function skip(text, i) {
    if (text[i] === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2);
      return end < 0 ? text.length : end + 2;
    }
    if (text[i] === '"' || text[i] === "'") {
      for (let j = i + 1; j < text.length; j++) {
        if (text[j] === '\\') j++;
        else if (text[j] === text[i] || text[j] === '\n') return j + 1;
      }
      return text.length;
    }
    return i;
  }

  // Splits a selector list at its top-level commas.
  function split(list) {
    const parts = [];
    let depth = 0;
    let from = 0;
    for (let i = 0; i < list.length; i++) {
      const after = skip(list, i);
      if (after !== i) {
        i = after - 1;
        continue;
      }
      if ('([{'.includes(list[i])) depth++;
      else if (')]}'.includes(list[i])) depth--;
      else if (list[i] === ',' && depth === 0) {
        parts.push(list.slice(from, i));
        from = i + 1;
      }
    }
    return [...parts, list.slice(from)];
  }

  function selector(prelude, nested) {
    return split(prelude).map((part) => {
      const m = /^([^]*?)::tooltip\s*$/i.exec(part.trim());
      if (!m) return part;
      // `.a ::tooltip` is `.a *::tooltip`: a trailing combinator needs its compound.
      let x = (/[\s>+~]$/.test(m[1]) ? `${m[1]}*` : m[1]).trim();
      // A nested rule with no & is relative to its parent; the rewritten selector says so explicitly.
      if (nested && !x.includes('&')) x = x ? `& ${x}` : '&';
      const origin = x ? `:is(${x})[${ORIGIN}]` : `[${ORIGIN}]`;
      return ` :where(:root:has(${origin})) tooltip-polyfill${x ? `:is(${x}, *)` : ''} `;
    }).join(',');
  }

  function rewrite(text) {
    const out = [];
    const stack = [];
    let start = 0; // Where the current prelude starts.
    let at = false; // Whether it is an at-rule's.
    let copied = 0;
    for (let i = 0; i < text.length; i++) {
      const after = skip(text, i);
      if (after !== i) {
        i = after - 1;
        continue;
      }
      const c = text[i];
      if (c === '@' && !text.slice(start, i).trim()) at = true;
      else if (c === '{') {
        const prelude = text.slice(start, i);
        if (!at && /::tooltip/i.test(prelude)) {
          out.push(text.slice(copied, start), selector(prelude, stack.includes('style')));
          copied = i;
        }
        stack.push(at ? 'at' : 'style');
        at = false;
        start = i + 1;
      } else if (c === '}' || c === ';') {
        if (c === '}') stack.pop();
        at = false;
        start = i + 1;
      }
    }
    out.push(text.slice(copied));
    return out.join('')
      .replace(/(^|[\s;{])tooltip-template(\s*:)/gi, '$1--tooltip-template$2')
      .replace(/\bTooltipText\b/gi, 'ButtonText')
      .replace(/\bTooltipBackground\b/gi, 'ButtonFace');
  }

  // Keeps only the tooltip properties in `rule` and everything nested in it.
  function restrict(rule) {
    if (rule.style && !(rule instanceof CSSFontFaceRule)) {
      for (const p of [...rule.style]) if (!TOOLTIP_PROPERTIES.test(p)) rule.style.removeProperty(p);
    }
    for (const child of rule.cssRules ?? []) restrict(child);
  }

  function restrictTooltipRules(parent) {
    for (const rule of parent.cssRules ?? []) {
      if (rule instanceof CSSStyleRule && rule.selectorText.includes('tooltip-polyfill')) restrict(rule);
      else restrictTooltipRules(rule);
    }
  }

  const written = new WeakMap(); // <style> -> the text this script wrote
  const taken = new WeakSet(); // <link> elements already read

  async function take(el) {
    let text;
    if (el instanceof HTMLStyleElement) {
      if (el === ua || !el.sheet || written.get(el) === el.textContent || !MIGHT_USE.test(el.textContent)) return;
      text = rewrite(el.textContent);
      written.set(el, text);
      el.textContent = text;
    } else {
      if (!el.href || taken.has(el)) return;
      taken.add(el);
      try {
        text = await (await fetch(el.href)).text();
      } catch {
        return; // A cross-origin style sheet without CORS can't be read.
      }
      if (!MIGHT_USE.test(text)) return;
      const style = document.createElement('style');
      style.media = el.media;
      style.textContent = rewrite(text)
        .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, q, url) => `url(${q}${new URL(url, el.href).href}${q})`);
      written.set(style, style.textContent);
      el.after(style);
      el.disabled = true;
      el = style;
    }
    restrictTooltipRules(el.sheet);
  }

  function update() {
    document.querySelectorAll('style, link[rel~="stylesheet" i]').forEach(take);
  }

  new MutationObserver(update).observe(document, { childList: true, subtree: true, characterData: true });
  addEventListener('DOMContentLoaded', update);

  // ---------------------------------------------------------------------------------------------------------------
  // The tooltip box

  const host = document.createElement('tooltip-polyfill-host');
  host.popover = 'manual';
  host.setAttribute('aria-hidden', 'true'); // The text is exposed through the originating element, as it always is.
  const box = document.createElement('tooltip-polyfill');
  const tree = box.attachShadow({ mode: 'closed' });
  tree.adoptedStyleSheets = [defaults];
  host.append(box);
  // Input over the tooltip isn't delivered to the page.
  for (const type of ['pointerdown', 'pointerup', 'pointermove', 'mousedown', 'mouseup', 'mousemove', 'click',
    'dblclick', 'contextmenu', 'wheel', 'touchstart', 'touchend']) {
    host.addEventListener(type, (event) => event.stopPropagation());
  }

  let shown = null; // { origin, text, viaPointer, restore }
  let dismissed = null; // The element whose tooltip was dismissed, until the pointer or the focus leaves it.
  let hideTimer;
  let showTimer;

  // The element whose title the tooltip shows: the nearest with a title attribute, or an SVG element with a <title>.
  function originOf(node) {
    for (let el = node; el; el = el.parentElement) {
      if (el === shown?.origin) return el;
      if (el instanceof SVGElement) {
        if (!(el instanceof SVGTitleElement) && el.querySelector(':scope > title')) return el;
      } else if (el.hasAttribute?.('title')) {
        return el;
      }
    }
    return null;
  }

  const titleOf = (el) => (el instanceof SVGElement ? el.querySelector(':scope > title').textContent :
    el.getAttribute('title'));

  // Takes the title away while the tooltip shows, so the native one doesn't show too, and keeps it for assistive
  // technology. Returns a function that puts it back.
  function suppressNative(el, text) {
    if (el instanceof SVGElement) {
      const title = el.querySelector(':scope > title');
      const next = title.nextSibling;
      const label = !el.hasAttribute('aria-label') && !el.hasAttribute('aria-labelledby');
      title.remove();
      if (label) el.setAttribute('aria-label', text);
      return () => {
        el.insertBefore(title, next?.parentNode === el ? next : null);
        if (label) el.removeAttribute('aria-label');
      };
    }
    const describe = !el.hasAttribute('aria-description') && !el.hasAttribute('aria-describedby');
    el.removeAttribute('title');
    if (describe) el.setAttribute('aria-description', text);
    return () => {
      el.setAttribute('title', text);
      if (describe) el.removeAttribute('aria-description');
    };
  }

  // Makes the tooltip tree from the template that --tooltip-template names, or a bare slot.
  function buildTree() {
    const ref = getComputedStyle(box).getPropertyValue('--tooltip-template').trim();
    const id = /^#(.+)$/.exec(ref)?.[1].replace(/\\(.)/g, '$1');
    // TODO: arronei: the id is looked up in the document, not in the tree of the declaration's style sheet.
    const template = id && document.getElementById(id);
    if (!(template instanceof HTMLTemplateElement)) {
      tree.replaceChildren(document.createElement('slot'));
      return;
    }
    const clone = template.content.cloneNode(true);
    for (const el of [...clone.querySelectorAll('*')]) if (!allowed(el)) el.remove();
    // A template has to show the text: with no tooltip slot, it isn't used.
    if (!clone.querySelector('slot:not([name]), slot[name=""]')) {
      tree.replaceChildren(document.createElement('slot'));
      return;
    }
    for (const el of clone.querySelectorAll('*')) {
      for (const { name } of [...el.attributes]) {
        if (/^on/i.test(name) || ['tabindex', 'contenteditable', 'autofocus', 'popover', 'draggable'].includes(name) ||
          (el.localName === 'a' && /^(xlink:)?href$/.test(name))) el.removeAttribute(name);
      }
    }
    for (const style of clone.querySelectorAll('style')) {
      style.textContent = style.textContent.replace(/@import[^;]*;/gi, ''); // The tree fetches no style sheets.
    }
    tree.replaceChildren(clone);
    // A :host rule styles the tooltip box, so it is limited to the tooltip properties.
    for (const sheet of tree.styleSheets) {
      for (const rule of sheet.cssRules) {
        if (rule instanceof CSSStyleRule && split(rule.selectorText).some((s) => /^:host(\(.*\))?$/.test(s.trim()))) {
          restrict(rule);
        }
      }
    }
  }

  function copyInherited(origin) {
    const style = getComputedStyle(origin);
    const declarations = [...INHERITED, ...[...style].filter((p) => p.startsWith('--') && p !== '--tooltip-template')]
      .map((p) => `${p}: ${style.getPropertyValue(p)};`);
    host.style.cssText = declarations.join(' ');
  }

  // interest-delay-start or interest-delay-end of an element, in milliseconds. `normal`, or a browser without the
  // property, gives the fallback, which stands for the platform's own delay.
  function delayOf(origin, property, fallback) {
    // The property is inherited in CSS UI 4. Chrome 158 doesn't inherit it, so the nearest ancestor's value is used.
    let value = 'normal';
    for (let el = origin; el && value === 'normal'; el = el.parentElement) value = getComputedStyle(el)[property] ?? 'normal';
    const time = /^(-?[\d.]+)(m?s)$/.exec(value);
    return time ? Math.max(0, parseFloat(time[1]) * (time[2] === 's' ? 1000 : 1)) : fallback;
  }

  // The box is built at once, so the native tooltip is held back, and is displayed when the delay has passed.
  function show(origin, point, delay = 0) {
    hide();
    const text = titleOf(origin);
    if (!text?.trim()) return; // An empty title means no tooltip, even when an ancestor has one.
    shown = { origin, text, point, restore: point ? suppressNative(origin, text) : null };
    origin.setAttribute(ORIGIN, '');
    copyInherited(origin);
    host.lang = origin.closest('[lang]')?.lang ?? '';
    box.textContent = text;
    if (!host.isConnected) document.body.append(host);
    buildTree();
    const display = () => {
      host.showPopover();
      place();
    };
    if (delay > 0) showTimer = setTimeout(display, delay);
    else display();
  }

  function hide() {
    clearTimeout(hideTimer);
    clearTimeout(showTimer);
    if (!shown) return;
    if (host.matches(':popover-open')) host.hidePopover(); // At once: no exit transition.
    shown.origin.removeAttribute(ORIGIN);
    shown.restore?.();
    shown = null;
  }

  // The user agent's placement: below the pointer, or below the element for keyboard focus, kept in the window.
  function place() {
    const margin = 4;
    const width = box.offsetWidth;
    const height = box.offsetHeight;
    const viewWidth = document.documentElement.clientWidth;
    const viewHeight = document.documentElement.clientHeight;
    const anchor = shown.point
      ? { left: shown.point.x, top: shown.point.y, bottom: shown.point.y + 18 }
      : shown.origin.getBoundingClientRect();
    let x = anchor.left;
    let y = anchor.bottom + margin;
    if (y + height > viewHeight - margin) y = anchor.top - height - margin;
    x = Math.max(margin, Math.min(x, viewWidth - width - margin));
    y = Math.max(margin, Math.min(y, viewHeight - height - margin));
    host.style.left = `${x}px`;
    host.style.top = `${y}px`;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // When a tooltip shows

  document.addEventListener('pointerover', (event) => {
    if (host.contains(event.target)) return clearTimeout(hideTimer); // Hoverable.
    const origin = originOf(event.target);
    if (origin !== dismissed) dismissed = null;
    if (origin && origin === shown?.origin) return clearTimeout(hideTimer);
    if (!origin || origin === dismissed) {
      clearTimeout(hideTimer);
      // A tooltip that is still waiting to show is dropped at once. One that is showing gets time for the pointer
      // to move onto it: interest-delay-end, and never too short to do it.
      const showing = shown && host.matches(':popover-open');
      if (showing) hideTimer = setTimeout(hide, Math.max(300, delayOf(shown.origin, 'interestDelayEnd', 300)));
      else hide();
      return;
    }
    show(origin, { x: event.clientX, y: event.clientY }, delayOf(origin, 'interestDelayStart', 500));
  }, true);

  document.addEventListener('pointerout', (event) => {
    if (!event.relatedTarget && shown?.point) hide(); // The pointer left the window.
  }, true);

  // Until the delay ends, the tooltip follows the pointer, so it appears where the pointer rests.
  document.addEventListener('pointermove', (event) => {
    if (!shown?.point || !shown.origin.contains(event.target)) return;
    if (host.matches(':popover-open')) return;
    shown.point = { x: event.clientX, y: event.clientY };
  }, true);

  document.addEventListener('pointerdown', (event) => {
    if (!shown) return;
    if (host.contains(event.target)) {
      // A press on the tooltip dismisses it, and isn't delivered to anything under it.
      event.preventDefault();
      const swallow = (e) => e.stopPropagation() || e.preventDefault();
      addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => removeEventListener('click', swallow, true), 1000);
    }
    dismissed = shown.origin;
    hide();
  }, true);

  // Scrolling moves the element away from the pointer, so a pointer tooltip goes, as a native one does. A focus
  // tooltip follows its element.
  addEventListener('scroll', () => shown && (shown.point ? hide() : place()), true);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && shown) {
      dismissed = shown.origin; // Dismissible.
      hide();
    }
  }, true);

  // Keyboard focus shows the tooltip, below the element.
  document.addEventListener('focusin', (event) => {
    const origin = originOf(event.target);
    if (origin === event.target && origin !== shown?.origin && event.target.matches(':focus-visible')) {
      show(origin, null);
    }
  }, true);
  document.addEventListener('focusout', (event) => {
    if (shown && !shown.point && event.target === shown.origin) hide();
    if (event.target === dismissed) dismissed = null;
  }, true);

  window.TooltipPolyfill = {
    // Re-read the page's style sheets.
    update,
    // Show the tooltip for an element, at a point { x, y } as if the pointer rested there, or with null, as for
    // keyboard focus. hide() hides it.
    show: (element, point = null) => show(element, point),
    hide,
    // For tests and debugging: the tooltip box, its tooltip tree, and the element it belongs to.
    get box() {
      return shown ? box : null;
    },
    get tree() {
      return shown ? tree : null;
    },
    get origin() {
      return shown?.origin ?? null;
    },
  };

  update();
})();
