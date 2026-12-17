# Moon phase, season, and holiday media queries: tests

Conformance tests for the [Moon phase, season, and holiday media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [holiday-function.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/holiday-function.html) | Each holiday in the registry matches today exactly when its rule does, the region is looked up before the regionless entry, and names and regions ignore ASCII case. |
| [moon-phase-and-season.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/moon-phase-and-season.html) | Exactly one moon phase and one season match. Away from the dates where they change, they are the ones a mean lunar cycle and the usual equinox and solstice dates give, and the season follows the hemisphere of the time zone. |
| [parsing.html](https://github.com/arronei/CSS-Additions/blob/main/astronomy-holiday-media-queries/tests/parsing.html) | moon-phase and season are discrete features with the listed values, and holiday() takes an optional two-letter region and a name from the registry. Other values, prefixes, regions, and names make the query unknown. |
