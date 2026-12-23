# CSS Grid Decoration: tests

Conformance tests for the [CSS Grid Decoration spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs grid-decoration`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [grid-decoration-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-parsing.html) | The arguments that each pseudo-element accepts. |
| [grid-decoration-matching.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-matching.html) | Which rows, columns, cells, and areas match, `from-end`, the cascade, and inheritance. |
| [grid-decoration-boxes.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-boxes.html) | A reftest: the boxes, with gaps, `inset`, borders, a name that isn't there, and `align-content`. |
| [grid-decoration-paint-order.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-paint-order.html) | A reftest: decorations are above the grid's background and below its items, in the spec's order. |
| [grid-decoration-layout.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-layout.html) | Items, tracks, overflow, hit testing, and structural selectors aren't affected. |

`support/helpers.js` has the helper these share. [baseline-passes.json](baseline-passes.json) lists the subtests that
pass in a browser without the feature: values that must stay invalid, and behavior that mustn't change.
