# Moon phase, season, and holiday media queries: tests

Conformance tests for the [Moon phase, season, and holiday media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested or untestable, the changes to existing subtests that need the owner's approval, the mutation check, and
  ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) lists the only subtest that passes in a browser without the feature. It
  checks the tests' own Easter algorithms against published dates, and asks no query. Every other subtest fails without
  the feature, so a pass means the browser does what the spec says: a subtest that expects a query to be false or
  unknown, which every one of these queries is without the feature, first checks that a valid query is known. If another
  subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline astronomy-holiday-media-queries`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 14 of the 245 subtests pass. The 231 others are in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json), each labelled in REQUIREMENTS.md. All are a
  **polyfill gap**: it handles only `@media` rules in the page's own document, and not `matchMedia()`, which most subtests
  ask, media attributes, `@import`, `if()`, or frames; it looks at rules once a second; and it doesn't parse escapes or
  comments in a feature. None is a **limit of script** or a **polyfill bug**.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the queries; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), and the drawing of today's Moon is checked by eye. |
| [Polyfill demo](../polyfill/demo.html) | Every phase and season and a set of holidays as live `@media` rules, in any browser, with the polyfill, and a control to pretend it's another date or time zone. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../tests/) says how. Select a test to read it.

They work at any date, time, and time zone, because they work out each expected result from the current date. Near a
minute's end they wait a few seconds, so that the date can't change under them. What they can see depends on the day and
on the time zone: `holiday(easter)` can be seen to be true only on Easter, and a southern season only in a southern time
zone. [REQUIREMENTS.md](REQUIREMENTS.md) says more, and the manual test below goes through every date that matters. Run
the tests in a time zone other than UTC, and once in a southern one, such as Pacific/Auckland.

| Test | What it checks |
| --- | --- |
| [holiday-function.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/holiday-function.html) | Each holiday in the registry matches today exactly when its rule does, also inside `calendar()`; the region is looked up before the regionless entry; a holiday that only some regions have is unknown elsewhere; and names and regions ignore ASCII case. |
| [media-rules.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/media-rules.html) | `@media` rules know the same queries, and apply when they are true today. So do `@import`, the `media` attributes of `<link>`, `<style>`, and `<source>`, and `if()`. Rules follow changes that script makes. |
| [moon-phase-and-season-dates.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/moon-phase-and-season-dates.html) | `moon-phase` is the principal phase whose local date is today, or else the phase after the last one, and `season` is the one that the dates of the equinoxes and solstices and the time zone's hemisphere give, both by the Jet Propulsion Laboratory's ephemeris, and also inside `calendar()`. |
| [moon-phase-and-season.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/moon-phase-and-season.html) | Exactly one moon phase and one season match. The phase is the one that the dates of the principal phases give, and away from the dates where it changes, the season is the one that the usual equinox and solstice dates give, and the season follows the hemisphere of the time zone. |
| [parsing.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/parsing.html) | `moon-phase` and `season` are discrete features with the listed values, always true in a boolean context, and `holiday()` takes an optional two-letter region and a name from the registry, with any case, white space, comments, and escapes. Other values, prefixes, comparisons, regions, and names make the query unknown, and not false, and an unknown query doesn't stop the rest of a query. Queries serialize to valid queries. |
| [reduced-clock.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/reduced-clock.html) | In a sandboxed frame without `allow-scripts`, the season is the northern one, and phases, seasons, and holidays go by the date in UTC. A frame that can run script has the local date and hemisphere. |

They share four files:
[support/now.js](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/support/now.js), the clock;
[support/sky.js](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/support/sky.js), the instants of the phases, equinoxes, and solstices from 2025 to 2045, and the hemisphere of each time zone;
[support/holidays.js](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/support/holidays.js), the registry; and
[support/queries.js](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/support/queries.js), valid and invalid queries.
After 2045 the tests still work, but accept two values near a change of phase or season, until sky.js gets more years.

## Manual test

| Test | What it checks |
| --- | --- |
| [clock-change-manual.html](clock-change-manual.html) | The season follows a change of the computer's time zone to the other hemisphere, a holiday starts at midnight, with `change` events, and every principal phase, season, and holiday is true on its own date, 36 in all, which the page lists with commands to set the clock. The page checks by script that the features are there and that each change happened, before a step can pass. |
