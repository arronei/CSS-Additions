# Date and time media queries: tests

Conformance tests for the [Date and time media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested or untestable, the changes to existing subtests that need the owner's approval, the mutation check, and
  ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature. It
  is a deliberate no-regression guard: `width` and the other features of Media Queries still don't accept a string.
  Every other subtest fails without the feature, so a pass means the browser does what the spec says: a subtest that
  expects a query to be unknown, which every date query is without the feature, first checks that a valid query with
  the same feature or function is known. If another subtest passes in a browser without the feature, that subtest is
  broken: `node tools/run-tests.mjs --baseline date-media-queries`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 40 of the 415 subtests pass. The 375 others are in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json), each labelled in REQUIREMENTS.md. None is a
  **limit of script**. 371 are a **polyfill gap**: it handles only `@media` rules in the page's own document, and not
  `matchMedia()`, which most subtests ask, nor `change` events, media attributes, `if()`, or frames; it looks at rules
  once a second; and it doesn't parse escapes or comments in a feature. 4 are a **polyfill bug**: month-days with a time
  zone, dates outside Temporal's limits, and integers with a plus sign.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the queries; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), and two are checked by eye. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples as live `@media` rules, in any browser, with the polyfill, and a control to pretend it's another date or time zone. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../tests/) says how. Select a test to read it.

They work at any date, time, and time zone, because they work out each expected result with `Temporal` from the current
date and time. They share [support/now.js](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/support/now.js),
which keeps that right at midnight and when daylight saving time starts or ends, and
[support/date-queries.js](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/support/date-queries.js),
the valid and invalid queries that date-parsing.html and date-rules.html check. The tests that wait for a boundary take
a few seconds, and about 15 more near the end of a minute. Run them in a time zone other than UTC, where a browser
that mixes up local time and UTC passes.

| Test | What it checks |
| --- | --- |
| [date-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-parsing.html) | Valid date and time features and functions are known, in every format Temporal parses, with any case, white space, comments, and escapes. Invalid strings, values, comparisons, and calendars make the query unknown, and not false, and an unknown query doesn't stop the rest of a query. Each feature is true in a boolean context. Queries serialize to valid queries. |
| [date-comparison.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-comparison.html) | `date`, `time`, `weekday`, `month`, and `day` compare with values around the current date and time as Temporal compares them, with every operator, in both orders, and with `min-` and `max-`. An instant string is the same moment however it is written, a date with a time zone is the start of that day there, a month-day compares by month and day every year, and annotations on a date don't change it. The current instant is rounded down to a whole second. |
| [date-evaluation.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-evaluation.html) | The features agree with `Temporal.Now` in the system time zone: dates and date-times compare locally, strings with a zone or offset compare as instants, and month-days compare every year. A range of month-days or of times whose lower bound is after its upper bound wraps. Style rules and `<source media>` use the features. |
| [date-range-wrap.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-range-wrap.html) | A range of month-days or of times wraps exactly when its lower bound is after its upper bound, in all eight forms, with each comparison strict or not as written. Ranges with a year in either bound, equal bounds, and two joined conditions don't wrap. Ranges that meet are true at every moment, also around February 29. |
| [calendar-function.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/calendar-function.html) | `calendar()` evaluates `month` and `day` in another calendar, as Temporal's `withCalendar()` reports them, in 13 calendars, and leaves `date`, `time`, and `weekday` alone. The innermost one wins. An unsupported calendar makes it unknown. |
| [date-rules.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-rules.html) | `@media` rules know the same queries, and apply when they are true now. So do `@import`, the `media` attributes of `<link>`, `<style>`, and `<source>`, and `if()`. Rules follow changes that script makes. |
| [date-change-boundary.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-change-boundary.html) | For nine kinds of query, styles change and `change` events fire at the boundary, not before it and within about a second after it, and at both ends of a range. A list whose result stays the same gets no event. Queries about one moment never disagree. |
| [date-change-event.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-change-event.html) | When time passing changes the result of a query, the user agent restyles and fires a `change` event, not before the boundary and within about a second after it. |
| [date-reduced-clock.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-reduced-clock.html) | A sandboxed frame without `allow-scripts` sees UTC, and an instant rounded down to a whole minute, in its styles and its `matchMedia()`. A frame that can run script has the local time zone, to the second. |

## Manual test

| Test | What it checks |
| --- | --- |
| [date-clock-change-manual.html](date-clock-change-manual.html) | Styles and events follow a change of the computer's time zone and of its clock, a document without script changes only at the start of a minute, and one whose script the user turned off is in UTC. The page checks by script that the feature is there and that each change happened, before a step can pass. |

The spec's WebDriver BiDi command, `emulation.setDateMediaQueryInstant`, would let a test choose the date, such as a leap
day. Tests for that command, and for the time zone override, need web-platform-tests' WebDriver tests, and are the gaps
that [REQUIREMENTS.md](REQUIREMENTS.md#clock-and-time-zone-in-tests) lists.
