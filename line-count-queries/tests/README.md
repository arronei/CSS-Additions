# CSS Line Count Queries: tests

Conformance tests for the [CSS Line Count Queries spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs line-count-queries`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [line-count-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-parsing.html) | `container-type: line-count`, alone and with other types, and `line-count()` in `@container`. |
| [line-count-counting.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-counting.html) | Which lines count: nested blocks, floats, inline blocks, flex and grid containers, clipped and clamped lines, and vertical text. |
| [line-count-base.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-base.html) | The base line count: styles that add or remove lines don't change the answer. Also negation, nested containers, and changes to the page. |

`support/helpers.js` has the helper these share. [baseline-passes.json](baseline-passes.json) lists the subtests that
pass in a browser without the feature: values that must stay invalid, and behavior that mustn't change.
