# Date and time media queries polyfill

A working JavaScript implementation of [Date and Time Media Queries](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [date-media-queries.js](date-media-queries.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports the features natively. |
| [demo.html](demo.html) | The Polyfill demo: the spec's examples as live `@media` rules, with a control to pretend it's another date or time zone. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The [conformance](../tests/) subtests that fail with the polyfill. |

The [Native demo (no polyfill)](../demo/) checks a browser's own implementation instead.

## Use it

```html
<script src="date-media-queries.js"></script>
<style>
  @media ("2026-09-09" <= date <= "2026-09-15") { .sale-banner { display: block; } }
</style>
```

The polyfill needs `Temporal`. In a browser without it, load a Temporal polyfill first.

It rewrites each `@media` rule that uses these features: every date feature and `calendar()` is
evaluated in script and replaced with a condition the browser already understands, and the browser does the rest. It
re-checks every second, when the page finishes parsing, and when it loads.

Another polyfill can add discrete features and functions with `DateMediaQueries.extend()`. The polyfill for
[Moon Phase, Season, and Holiday Media Queries](../../astronomy-holiday-media-queries/polyfill/) adds `moon-phase`,
`season`, and `holiday()` that way.

To try another date, call `DateMediaQueries.pretend(Temporal.ZonedDateTime.from("2026-12-25T08:00[Europe/London]"))`,
and `DateMediaQueries.pretend(null)` to go back to the clock.

## Run the tests

Open `test.html` in a browser, or run it headless:

```sh
chrome --headless=new --virtual-time-budget=3000 --dump-dom date-media-queries/polyfill/test.html | grep -E "PASS|FAIL"
```

All 13 tests pass in Chrome 158.

The spec's [conformance tests](../tests/) can run with the polyfill too, from the repository's root:
`node tools/run-tests.mjs --polyfill date-media-queries`. 40 of the 415 subtests pass, most of them in `@media` rules.
The 375 others are in [expected-failures.json](expected-failures.json), and
[REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-expected-failures) labels each one. None is a **limit of script**. 371
are a **polyfill gap** (differences 1 to 4 below), almost all because the tests ask `matchMedia()`, and 4 are a
**polyfill bug** (differences 6 to 8).

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 Syntax | `substitute`, `closingParen`, `feature` |
| 3 The current date and time | `currentInstant`, `tick` |
| 4.1 Date strings | `parseDate`, `compareDate` |
| 4.2 Time strings | `compareTime` |
| 5.1–5.5 `date`, `time`, `weekday`, `month`, `day` | `compare`, `compareMonth` |
| 5.1.1 Ranges that wrap | `after`, and the two-comparison branch of `feature` |
| 6.1 `calendar()` | `calendarFunction` |

## Where the polyfill differs from the spec

1. **Only `@media` rules.** Queries in `<link media>`, `<style media>`, `<source media>`,
   `@import … media`, `if(media(…))`, and `matchMedia()` aren't handled, so there are no `change` events either.
   (Polyfill gap: a script can do all of these.) Neither are cross-origin style sheets, which script can't read.
2. **Timing.** Style sheets that come after the script are rewritten when the page finishes parsing, so their date
   rules apply a moment late. They never apply early. A script
   that reads a style while the page is parsed, or right after it changes a rule, sees the old result: rules are looked
   at again once a second. (Polyfill gap.)
3. **Strings and comments.** CSS escapes inside date strings and identifiers aren't decoded, and a comment inside a
   feature makes it unknown. (Polyfill gap.)
4. **Documents without script.** The spec evaluates in UTC, to the minute, where script is off or the time zone is
   hidden. A polyfill is script, so it can't run there, and it doesn't detect a hidden time zone: it uses the time zone
   `Temporal` reports. It doesn't reach into frames either, so a sandboxed frame without script keeps its date rules
   unknown, though a script in the page around it could evaluate them. (Polyfill gap.)
5. **Automation.** The spec's WebDriver command isn't implemented. Tests use `DateMediaQueries.pretend()`.
6. **Month-days with a time zone.** `"--12-25[America/New_York]"` is a month-day by the spec's steps, which ignore the
   time zone. The polyfill makes it unknown. (Polyfill bug.)
7. **Dates outside Temporal's limits.** `"-271821-04-18"` and `"+275760-09-14"` are read as month-days, April 18 and
   September 14 of every year, and not as unknown. (Polyfill bug.)
8. **Integers with a plus sign.** `(month: +5)` and `(day: +1)` are unknown. (Polyfill bug.)

## Notes for browser engines

- **Evaluation.** Hook the features into the same machinery as `prefers-color-scheme`: they are environment values
  that change without a DOM mutation. Schedule one timer for the next instant any query in the document can change,
  rather than polling.
- **Parsing.** Reuse the engine's Temporal parser for strings. The spec's parsing steps are Temporal's own abstract
  operations, so a string means the same thing in CSS as in `Temporal.PlainDate.from()`.
- **Calendars.** `calendar()` uses the same ICU calendars as `Intl.DateTimeFormat`.
