# Relative stacking: tests

Conformance tests for the [Relative stacking spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. None of them needs trusted
input. They check what is on top with `elementsFromPoint()`, because the spec doesn't say what `getComputedStyle()`
returns for a used level.

| Test | What it checks |
| --- | --- |
| [z-index-relative-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-parsing.html) | z-index accepts top-most, bottom-most, and above() or below() with a dashed name or anchor and an optional integer of 1 or more, and rejects the first draft's element(). |
| [z-index-relative-extremes.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-extremes.html) | top-most is above, and bottom-most below, every other box in the stacking context, and neither leaves it. Boxes that share a value paint in tree order. |
| [z-index-relative-above-below.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-above-below.html) | above() and below() paint a box the number of levels from the box named by anchor-name, compared at the shared stacking context. A cycle, a missing name, and a box that holds the named one are auto. A name on more than one box uses the last before the box. The level follows a change to the named box. |
