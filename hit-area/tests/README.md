# CSS Hit Area: tests

Conformance tests for the [CSS Hit Area spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs hit-area`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [hit-area-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-parsing.html) | The values the property accepts, how they serialize, and that it isn't inherited. |
| [hit-area-size.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-size.html) | The size of the area for `at-least`, `outset()`, and both, rounded corners, and that layout doesn't change. |
| [hit-area-arbitration.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-arbitration.html) | Who gets the hit: siblings, two areas that meet, nested elements, clipping, text, and elements that can't be hit. |
| [hit-area-events.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-events.html) | Events, focus, and `:hover`. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or `run-tests.mjs`. |

`support/helpers.js` has the helper these share. [baseline-passes.json](baseline-passes.json) lists the subtests that
pass in a browser without the feature: values that must stay invalid, and behavior that mustn't change.
