// A query module for the demo: @script --moon url("moon.js"); @param(--moon, "full") { … }
// The default export answers whether the moon is in the named phase now.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit

const SYNODIC_MONTH = 29.530588853; // Days from one new moon to the next.
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14); // 6 January 2000, 18:14 UTC.
const PHASES = ['new', 'waxing-crescent', 'first-quarter', 'waxing-gibbous', 'full', 'waning-gibbous', 'last-quarter',
  'waning-crescent'];

export function phaseOn(date) {
  const age = (((date - KNOWN_NEW_MOON) / 86_400_000) % SYNODIC_MONTH + SYNODIC_MONTH) % SYNODIC_MONTH;
  return PHASES[Math.round((age / SYNODIC_MONTH) * 8) % 8];
}

export default function (name) {
  return phaseOn(new Date()) === name;
}

// The phase changes every few days: ask again every hour.
export function watch(refresh, signal) {
  const timer = setInterval(refresh, 60 * 60 * 1000);
  signal.addEventListener('abort', () => clearInterval(timer));
}
