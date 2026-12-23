# CSS Connectors: tests

Conformance tests for the [CSS Connectors spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs connectors`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [connector-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-parsing.html) | The arguments that `connector()` accepts in each property. |
| [connector-ends.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-ends.html) | Where the path starts and ends: automatic and named sides, centers, gaps, a missing anchor, and an anchor that moves. |
| [connector-routes.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-routes.html) | Points along straight, curved, and elbow routes, for each way that the sides can face. |
| [connector-border-shape.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-border-shape.html) | A reftest: `border-shape` strokes the open path, and an empty one draws nothing. |
| [connector-background.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-background.html) | A reftest: the path encloses no background. |

`support/helpers.js` has the helper these share. [baseline-passes.json](baseline-passes.json) lists the subtests that
pass in a browser without the feature: values that must stay invalid, and behavior that mustn't change.
