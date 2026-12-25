// Polyfill for Accessibility Preference Media Queries:
// https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/
//
// Needs ../../privacy-protections/polyfill/media-feature-privacy.js, loaded first, which rewrites the @media rules.
// This script defines the five features there. Each is protected (paint-only) until the user shares it; a shared
// feature changes anything, and gets new values by delayed change delivery.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (matchMedia('(prefers-bold-text: no-preference), (prefers-bold-text: bold)').matches) return;

  const FEATURES = {
    'prefers-bold-text': 'bold',
    'prefers-button-shapes': 'show',
    'prefers-differentiate-without-color': 'differentiate',
    'prefers-on-off-labels': 'show',
    'prefers-reduced-caret-blink': 'reduce',
  };

  // The spec's timing for shared features. A demo or test can lower it.
  const timing = { maxDelay: 60_000, minInterval: 600_000 };

  // Frame-scoped exposure: the "accessibility-preferences" policy allows only the top-level document and same-origin
  // frames by default.
  // TODO: arronei: an iframe allow attribute can't be read from inside the frame, so cross-origin frames stay protected.
  let sameOriginAsTop;
  try {
    sameOriginAsTop = Boolean(window.top.document);
  } catch {
    sameOriginAsTop = false;
  }

  const shared = new Set(); // The features the user shares. Private by default.
  const setters = {};
  for (const [name, on] of Object.entries(FEATURES)) {
    // TODO: arronei: browsers don't expose these settings to script, so each is no-preference until pretend() sets it.
    setters[name] = MediaFeaturePrivacy.define(name, {
      values: ['no-preference', on],
      falsy: 'no-preference',
      observable: 'no-preference',
      protected: () => !(shared.has(name) && sameOriginAsTop),
      timing,
      actual: 'no-preference',
    });
  }

  const names = (which) => (which === undefined ? Object.keys(FEATURES) : [which].flat());

  window.AccessibilityPreferenceMediaQueries = {
    // The delivery timing for shared features, in milliseconds. Set both to 0 to deliver at once.
    timing,
    // Pretend the user turned settings on or off: { 'prefers-bold-text': 'bold', ... }. Pass null to turn all off.
    pretend(values) {
      for (const name of Object.keys(FEATURES)) setters[name](values?.[name] ?? 'no-preference');
    },
    // Pretend the user shared (true) or stopped sharing (false) one feature, a list of them, or, with no name, all.
    share(on, which) {
      for (const name of names(which)) on ? shared.add(name) : shared.delete(name);
      MediaFeaturePrivacy.update();
    },
    update: MediaFeaturePrivacy.update,
  };
})();
