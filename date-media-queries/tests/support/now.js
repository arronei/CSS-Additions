// Helpers for the date and time media query tests. Load after /resources/testharness.js. They need Temporal, on which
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

// Helpers for the tests listed in REQUIREMENTS.md. They work at any date and time, in any time zone, and on a slow
// machine: every expected result is worked out from the clock when the queries are evaluated, and a check that the
// clock may have moved under is run again.

const FLIP = { '<': '>', '<=': '>=', '=': '=', '>=': '<=', '>': '<' };
const HOLDS = { '<': (c) => c < 0, '<=': (c) => c <= 0, '=': (c) => c === 0, '>=': (c) => c >= 0, '>': (c) => c > 0 };

// Fails unless the user agent implements the feature. A subtest that expects a query not to match, or to be unknown,
// calls this first, because a user agent without the feature gives the same result for every query.
function assert_date_queries_supported() {
  assert_true(matchMedia('(date >= "0001-01-01")').matches, 'precondition: (date >= "0001-01-01") matches, so the feature is implemented');
}

// The current date-time, rounded down to a whole second, in the current time zone (#now).
function now_in_seconds() {
  return Temporal.Now.zonedDateTimeISO().round({ smallestUnit: 'second', roundingMode: 'floor' });
}

// Runs a synchronous check with the current date-time, and again if it fails and the second or the time zone changed
// while it ran.
function on_one_second(check) {
  for (let attempt = 1; ; attempt++) {
    const now = now_in_seconds();
    try {
      return check(now);
    } catch (e) {
      if (attempt >= 20 || now.equals(now_in_seconds())) throw e;
    }
  }
}

// Every way to write one comparison of a range feature with a value, as [query, expected] pairs. `order` is -1, 0,
// or 1 when the feature is less than, equal to, or greater than the value.
function comparison_cases(feature, value, order) {
  return [
    ...Object.keys(HOLDS).flatMap((op) => [
      [`(${feature} ${op} ${value})`, HOLDS[op](order)],
      [`(${value} ${FLIP[op]} ${feature})`, HOLDS[op](order)],
    ]),
    [`(${feature}: ${value})`, order === 0],
    [`(min-${feature}: ${value})`, order >= 0],
    [`(max-${feature}: ${value})`, order <= 0],
  ];
}

// The eight ways to write a range with two comparisons, as [query, expected] pairs. `low` and `high` are the lower
// and upper bounds, `from_low` and `to_high` the feature's order against them, and `wraps` whether the range wraps
// (#wrapping).
function range_cases(feature, low, high, from_low, to_high, wraps) {
  const cases = [];
  for (const lower of ['>', '>=']) {
    for (const upper of ['<', '<=']) {
      const a = HOLDS[lower](from_low);
      const b = HOLDS[upper](to_high);
      const expected = wraps ? a || b : a && b;
      cases.push([`(${low} ${FLIP[lower]} ${feature} ${upper} ${high})`, expected]);
      cases.push([`(${high} ${FLIP[upper]} ${feature} ${lower} ${low})`, expected]);
    }
  }
  return cases;
}

const pad = (n) => String(n).padStart(2, '0');
// A date's month and day, as "12-25".
const month_day = (date) => `${pad(date.month)}-${pad(date.day)}`;
// 1972-MM-DD, the date that a month-day stands for when month-days are compared (#date-strings).
const in_1972 = (date) => Temporal.PlainDate.from({ year: 1972, month: date.month, day: date.day });
// An instant or date-time as a quoted string without a bracketed time zone.
const quoted = (value) => `"${value.toString({ timeZoneName: 'never' })}"`;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Resolves when the clock is at least `after` seconds past the start of a minute and at least `before` seconds from
// the end of it. The local date, daylight saving time, and any boundary that a test writes to the minute change only
// at the start of a minute, so none of them changes for `before` seconds.
async function inside_a_minute(after, before) {
  for (;;) {
    const { second } = Temporal.Now.plainTimeISO();
    if (second >= after && second <= 59 - before) return now_in_seconds();
    await wait(100);
  }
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
