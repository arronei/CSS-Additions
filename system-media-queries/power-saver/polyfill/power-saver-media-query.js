// Polyfill for Reduced Power Preference Media Query:
// https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/
//
// Needs ../../privacy-protections/polyfill/media-feature-privacy.js, loaded first, which rewrites the @media rules.
// This script defines (prefers-reduced-power) there, with delayed change delivery: a random delay of up to 60 seconds,
// at most once every 10 minutes, and at once when a hidden page becomes visible.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (matchMedia('(prefers-reduced-power: reduce), (prefers-reduced-power: no-preference)').matches) return;

  // The spec's timing. A demo or test can lower it to watch delivery happen.
  const timing = { maxDelay: 60_000, minInterval: 600_000 };

  // TODO: arronei: browsers don't expose power-saving modes to script, so the actual value is always no-preference
  // until pretend() sets it. Wire a real signal here if one appears.
  const set = MediaFeaturePrivacy.define('prefers-reduced-power', {
    values: ['no-preference', 'reduce'],
    falsy: 'no-preference',
    timing,
    actual: 'no-preference',
  });

  window.PowerSaverMediaQuery = {
    // The delivery timing, in milliseconds. Set both to 0 to deliver at once.
    timing,
    // Pretend a power-saving mode is on ('reduce') or off ('no-preference'). The page gets the change by delayed
    // change delivery, not at once.
    pretend: (value) => set(value ?? 'no-preference'),
    update: MediaFeaturePrivacy.update,
  };
})();
