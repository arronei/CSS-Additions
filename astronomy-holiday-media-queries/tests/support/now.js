// Helpers for the moon phase, season, and holiday media query tests, the same as the date and time ones. Load after /resources/testharness.js. They need Temporal, on which
// the spec is built.
'use strict';

const WEEKDAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

// Runs a check about the current date. If it fails and the date changed while it ran, runs it again, so that a test
// that runs across midnight doesn't fail.
function on_one_date(check) {
  for (let attempt = 0; ; attempt++) {
    const before = Temporal.Now.plainDateISO();
    try {
      return check(Temporal.Now.zonedDateTimeISO());
    } catch (e) {
      if (attempt > 0 || before.equals(Temporal.Now.plainDateISO())) throw e;
    }
  }
}

// Asserts that each [query, expected] pair matches, or doesn't, as expected.
function expect_matches(cases) {
  for (const [query, expected] of cases) assert_equals(matchMedia(query).matches, expected, query);
}
