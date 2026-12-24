# Date and time media queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: web_tests (the proposal's tests and the patch's own): All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/date-media-queries`.

Ran 2026-12-18 05:38 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

7 tests: 7 passed.

<details markdown="1"><summary>7 passed</summary>

- `wpt_internal/date-media-queries/moon-phase-and-season.html`
- `wpt_internal/date-media-queries/edge-cases.html`
- `wpt_internal/date-media-queries/date-parsing.html`
- `wpt_internal/date-media-queries/date-change-event.html`
- `wpt_internal/date-media-queries/calendar-function.html`
- `wpt_internal/date-media-queries/holiday-function.html`
- `wpt_internal/date-media-queries/date-evaluation.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Parses author strings (date and time strings, month codes, calendar and holiday names) in C++: every read goes through a bounds-checked cursor that returns 0 past the end, digit counts are fixed, years have at most 6 digits and day counts use int64, integer tokens are clamped before conversion, and the calendar index stored in the node and the thread-local only comes from a lookup in a fixed table.
- Author time zone names are passed to ICU's TimeZone::createTimeZone, which validates them (unknown names give Etc/Unknown and are rejected).
- The once-a-second timer is a HeapTaskRunnerTimer on a GC'd object that holds the document weakly and checks Document::IsActive() before calling MediaQueryAffectingValueChanged from its own task, never during style or layout; no script runs during style.
- No new IPC beyond the existing favicon and theme color updates that media query changes already send, and nothing cross-origin: the clock and time zone are already exposed to the page's script.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `date-parsing.html`: Loads the shared helper from support/media-queries.js (copied from the proposal repo's support/ folder into the test folder) instead of ../../support/media-queries.js.
  - Why: Harness path: the proposal repo keeps the helper two folders up, which doesn't exist under wpt_internal.
- `date-reduced-clock.html`: Loads the shared helper from support/media-queries.js (copied from the proposal repo's support/ folder into the test folder) instead of ../../support/media-queries.js.
  - Why: Harness path: the proposal repo keeps the helper two folders up, which doesn't exist under wpt_internal.
- `edge-cases.html`: The patch's own test: the subtest 'ranges that every or no date satisfies' is now 'ranges that wrap, and ranges that every or no date satisfies', and checks that ranges of two month-days or two times whose lower bound is after the upper one wrap, and that ranges with a year in a bound don't. The patch's previous copy of date-evaluation.html asserted that ("--12-31" &lt;= date &lt;= "--01-01") is false; it is replaced by the proposal's current date-evaluation.html, which asserts that it wraps.
  - Why: The no-wrap assertions were wrong against the spec.
  - Spec: #wrapping: "A wrapping range is true when the feature is on or after its lower bound or on or before its upper bound, with each comparison strict or not as it was written."

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
