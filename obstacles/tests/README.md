# CSS Position Obstacles: tests

Conformance tests for the [CSS Position Obstacles spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs obstacles`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [position-avoid-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-parsing.html) | The values the property accepts, and that it isn't inherited. |
| [position-avoid-obstacles.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-obstacles.html) | What is an obstacle: names, several elements with one name, hidden and clipped elements, order, and `anchor-scope`. |
| [position-avoid-choice.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-choice.html) | Which position is chosen: touching edges, margins, flips, `@position-try`, overflow, the smallest overlap, and boxes that avoid each other. |
| [position-avoid-changes.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-changes.html) | What happens when an obstacle moves, leaves, or is added. |

`support/helpers.js` has the helper these share. [baseline-passes.json](baseline-passes.json) lists the subtests that
pass in a browser without the feature: values that must stay invalid, and behavior that mustn't change.
