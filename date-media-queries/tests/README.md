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
| [date-evaluation.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-evaluation.html) | The features agree with Temporal.Now in the system time zone: dates and date-times compare locally, strings with a zone or offset compare as instants, and month-days compare every year. |
| [date-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/date-parsing.html) | Valid date and time features and functions are known; invalid strings, values, calendars, regions, and holidays make the query unknown. |
| [holiday-function.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/holiday-function.html) | Each holiday in the registry matches today exactly when its rule does, the region is looked up before the regionless entry, and names and regions ignore ASCII case. |
| [moon-phase-and-season.html](https://github.com/arronei/CSS-Additions/blob/main/date-media-queries/tests/moon-phase-and-season.html) | Exactly one moon phase and one season match. Away from the dates where they change, they are the ones a mean lunar cycle and the usual equinox and solstice dates give, and the season follows the hemisphere of the time zone. |
