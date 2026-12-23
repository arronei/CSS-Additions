# CSS Fit Priority: tests

Conformance tests for the [CSS Fit Priority spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs fit-priority`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [fit-priority-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-parsing.html) | The values each property accepts, that neither is inherited, and `container-type: fit-state`. |
| [fit-priority-order.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-order.html) | Which items are hidden and in what order: priorities, ties, `order`, `always`, indicator items, and containers that hide nothing. |
| [fit-priority-fit.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-fit.html) | What fits: gaps, margins, padding, flexible items, columns, indefinite sizes, and the container's automatic minimum size. |
| [fit-priority-hidden-items.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-hidden-items.html) | What a hidden item is, focus, and `fit-state(hidden-items)`. |

`support/helpers.js` has the helper these share. [baseline-passes.json](baseline-passes.json) lists the subtests that
pass in a browser without the feature: values that must stay invalid, and behavior that mustn't change.
