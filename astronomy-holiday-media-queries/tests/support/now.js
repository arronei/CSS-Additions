// Helpers for the moon phase, season, and holiday media query tests, the same as the date and time ones. Load after
// /resources/testharness.js. They need Temporal, on which the spec is built.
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

// The current date-time, rounded down to a whole second, in the current time zone.
function now_in_seconds() {
  return Temporal.Now.zonedDateTimeISO().round({ smallestUnit: 'second', roundingMode: 'floor' });
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Resolves with the current date-time when the clock is at least `after` seconds past the start of a minute and at
// least `before` seconds from the end of it. A local date changes only at the start of a minute, so it doesn't change
// for `before` seconds, and a user agent has had `after` seconds to follow the last change.
async function inside_a_minute(after = 3, before = 3) {
  for (;;) {
    const { second } = Temporal.Now.plainTimeISO();
    if (second >= after && second <= 59 - before) return now_in_seconds();
    await wait(100);
  }
}

// A subtest whose expected results depend on the current date. `check(now)` is synchronous and runs well away from
// midnight, so the date can't change while it runs.
function date_test(check, name) {
  promise_test(async () => check(await inside_a_minute()), name);
}

// Resolves when the page has loaded and its style sheets have been applied.
const loaded = new Promise((resolve) => {
  if (document.readyState === 'complete') resolve();
  else addEventListener('load', () => resolve(), { once: true });
}).then(() => new Promise((resolve) => requestAnimationFrame(() => resolve())));

// A style sheet with a rule for each media query list given to add(). A page calls write() once, while it is parsed.
class RuleSheet {
  constructor(doc = document) {
    this.doc = doc;
    this.rules = [];
  }
  // Adds `@media <query>` with a rule in it, and returns a function that says whether the rule applies.
  add(query) {
    const name = `--rule-${this.rules.length}`;
    this.rules.push(`@media ${query} { :root { ${name}: yes; } }`);
    return () => this.doc.defaultView.getComputedStyle(this.doc.documentElement).getPropertyValue(name).trim() === 'yes';
  }
  write() {
    const style = this.doc.createElement('style');
    style.textContent = this.rules.join('\n');
    this.doc.head.append(style);
    return style;
  }
}
