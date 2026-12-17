# Date and time media queries: tests

Conformance tests for the [Date and time media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [calendar-function.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/calendar-function.html) | calendar() evaluates month and day in another calendar, as Temporal's withCalendar() reports them, and leaves date, time, and weekday alone. An unsupported calendar makes it unknown. |
| [date-change-event.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-change-event.html) | When time passing changes the result of a query, the user agent restyles and fires a change event, not before the boundary and within about a second after it. |
| [date-evaluation.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-evaluation.html) | The features agree with Temporal.Now in the system time zone: dates and date-times compare locally, strings with a zone or offset compare as instants, and month-days compare every year. A range of month-days or of times whose lower bound is after its upper bound wraps. |
| [date-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-parsing.html) | Valid date and time features and functions are known; invalid strings, values, and calendars make the query unknown. |

The tests compare each query with `Temporal.Now`, because a test can't set the clock yet. The spec's WebDriver BiDi
command, `emulation.setDateMediaQueryInstant`, would let them check a leap day, a time zone change, and the second a
query starts to match. Tests for it, and for documents without script, are still to be written.
