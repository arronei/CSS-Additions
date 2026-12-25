// Polyfill for Privacy Protections for Media Features:
// https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/
//
// The shared engine for the system media query polyfills whose features use protected evaluation or delayed change
// delivery: power saver, screen capture, and accessibility preferences. Each of those scripts defines its features
// here and reports their actual values; this script rewrites the page's @media rules.
//
// Protected evaluation: an @media rule that uses a protected feature is split in two. One copy keeps the rule's
// paint-only declarations and is evaluated with the actual value; the other keeps everything else and is evaluated
// with the observable value. Together they give the spec's painted style without changing layout.
//
// Delayed change delivery: in full evaluation, a document gets a new value after a random delay, at most once per
// interval, and a hidden document gets it when it becomes visible.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (window.MediaFeaturePrivacy) return;

  const TRUE = '(min-width: 0px)';
  const FALSE = '(not (min-width: 0px))';
  const UNKNOWN = '(x-media-feature-unknown)'; // An unknown feature: the browser applies three-valued logic.

  const features = new Map(); // name -> feature

  // The spec's paint-only properties, as the longhands CSSOM gives (logical ones included).
  const PAINT_ONLY = new RegExp('^(' + [
    'color', 'background-color', 'background-image',
    'border-(top|right|bottom|left|block-start|block-end|inline-start|inline-end)-color',
    'outline-(color|style|width|offset)', 'box-shadow', 'text-shadow',
    'text-decoration-(line|style|color|thickness)', 'text-underline-(offset|position)',
    '-webkit-text-stroke-(color|width)', 'column-rule-color', 'caret-(color|animation|shape)',
    'accent-color', 'scrollbar-color',
    'fill', 'fill-opacity', 'stroke', 'stroke-opacity', 'stroke-width', 'stroke-dasharray', 'stroke-dashoffset',
    // TODO: arronei: the spec also allows opacity and filter, but only on a stable paint group (an element that is
    // already a stacking context, and for filter a containing block, in the observable style). A rule can't be
    // checked for that, and painting them on any other element would let a page detect the value, so they never
    // count here.
  ].join('|') + ')$');

  // A background image counts only when every layer is none or a gradient, and a paint server only when it points into
  // this document. var() can't be checked before it's substituted, so it counts as neither.
  function paintOnly(property, value) {
    if (property.startsWith('--')) return true; // Custom properties take part in the painted style.
    if (!PAINT_ONLY.test(property)) return false;
    if (property === 'background-image') return !/\b(url|image|image-set|cross-fade|element|paint|var)\(/i.test(value);
    if (/^(fill|stroke)$/.test(property)) return !/\burl\(\s*['"]?(?!#)/i.test(value) && !/\bvar\(/i.test(value);
    return true;
  }

  // Replaces each (feature) and (feature: value) group of a defined feature with what `valueOf(feature)` gives.
  function evaluate(mediaText, valueOf) {
    return mediaText.replace(/\(\s*([a-z-]+)\s*(?::\s*([a-z0-9-]+)\s*)?\)/gi, (group, name, value) => {
      const feature = features.get(name.toLowerCase());
      if (!feature) return group;
      const current = valueOf(feature);
      if (value === undefined) return current !== feature.falsy ? TRUE : FALSE;
      if (!feature.values.includes(value.toLowerCase())) return UNKNOWN;
      return current === value.toLowerCase() ? TRUE : FALSE;
    });
  }

  const uses = (text) => [...features.keys()].filter((name) => new RegExp(`\\b${name}\\b`, 'i').test(text));
  const painted = (f) => (f.protected() ? f.actual : f.delivered);
  const observable = (f) => (f.protected() ? f.observable : f.delivered);

  // The rules this script inserted -> { original cssText, count of copies }. The first copy carries the record.
  const owned = new WeakMap();

  function update() {
    for (const sheet of document.styleSheets) visit(sheet);
  }

  function visit(parent) {
    let rules;
    try {
      rules = parent.cssRules;
    } catch {
      return; // A cross-origin style sheet can't be read.
    }
    if (!rules) return;
    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i];
      const record = owned.get(rule);
      const original = record?.original ?? (rule instanceof CSSMediaRule && rule.cssText);
      if (original && uses(original.slice(0, original.indexOf('{'))).length) {
        for (let n = record?.count ?? 1; n > 0; n--) parent.deleteRule(i);
        i += replace(parent, i, original) - 1;
      } else if (rule.cssRules) {
        visit(rule);
      }
      if (rule.styleSheet) visit(rule.styleSheet);
    }
  }

  // Inserts the copies of one @media rule at `index` and returns how many it inserted.
  function replace(parent, index, original) {
    const named = uses(original).map((name) => features.get(name));
    const copies = named.some((f) => f.protected())
      ? [[observable, (p, v) => !paintOnly(p, v)], [painted, paintOnly]]
      : [[painted, () => true]];
    copies.forEach(([valueOf, keep], n) => {
      parent.insertRule(original, index + n);
      rewrite(parent.cssRules[index + n], valueOf, keep, valueOf === painted && copies.length === 2);
    });
    owned.set(parent.cssRules[index], { original, count: copies.length });
    return copies.length;
  }

  // Declarations nested in a style rule after a nested rule (CSSNestedDeclarations).
  const isDeclarations = (rule) => rule.constructor.name === 'CSSNestedDeclarations';

  function rewrite(rule, valueOf, keep, paintedCopy) {
    if (rule.media) rule.media.mediaText = evaluate(rule.media.mediaText, valueOf);
    if (rule instanceof CSSStyleRule || isDeclarations(rule)) {
      const drop = [...rule.style].filter((p) => !keep(p, rule.style.getPropertyValue(p)));
      for (const p of drop) rule.style.removeProperty(p);
    }
    const children = rule.cssRules ?? [];
    for (let i = children.length - 1; i >= 0; i--) {
      const child = children[i];
      // Keyframes, font faces, and the like aren't paint: the painted copy leaves them to the observable one.
      const styles = child instanceof CSSStyleRule || child instanceof CSSGroupingRule || isDeclarations(child);
      if (paintedCopy && !styles) rule.deleteRule(i);
      else rewrite(child, valueOf, keep, paintedCopy);
    }
  }

  // Delayed change delivery, step by step as the spec writes it.
  function deliver(f) {
    f.delivered = f.actual;
    f.last = Date.now();
    update();
  }

  function schedule(f, becameVisible = false) {
    if (!f.timing || f.delivered === f.actual || document.visibilityState === 'hidden') return;
    const wait = f.last + f.timing.minInterval - Date.now();
    if (wait > 0) {
      clearTimeout(f.waiting);
      f.waiting = setTimeout(() => schedule(f), wait);
      return;
    }
    if (becameVisible) return deliver(f);
    if (f.pending) return;
    f.pending = setTimeout(() => {
      f.pending = null;
      if (document.visibilityState === 'visible' && f.delivered !== f.actual) deliver(f);
    }, Math.random() * f.timing.maxDelay);
  }

  window.MediaFeaturePrivacy = {
    // Defines a feature. Returns a function to call with its new actual value.
    //   values: its values, falsy: the value that is false in a boolean context,
    //   observable: the observable value, if it's protected; protected(): whether this document uses protected
    //   evaluation for it now; timing: { maxDelay, minInterval } in milliseconds, if it uses delayed delivery.
    define(name, { values, falsy, observable, protected: isProtected = () => false, timing = null, actual }) {
      const f = { values, falsy, observable, protected: isProtected, timing, actual, delivered: actual, last: 0 };
      features.set(name, f);
      update();
      return (value) => {
        if (value === f.actual) return;
        f.actual = value;
        if (f.protected() || !f.timing) f.delivered = value; // Not observable, or no delay: paint at once.
        if (f.delivered === value) update();
        else schedule(f);
      };
    },
    // The media text for one copy of a rule: 'painted' uses actual values, 'observable' the ones script can see.
    evaluate: (mediaText, copy = 'painted') => evaluate(mediaText, copy === 'painted' ? painted : observable),
    paintOnly,
    update,
  };

  document.addEventListener('visibilitychange', () => {
    for (const f of features.values()) schedule(f, true);
  });
  addEventListener('pageshow', () => {
    for (const f of features.values()) schedule(f, true);
    update();
  });
  addEventListener('DOMContentLoaded', update);
  addEventListener('load', update);
})();
