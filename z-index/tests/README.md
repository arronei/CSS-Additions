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
| [z-index-relative-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-parsing.html) | z-index accepts top-most, bottom-most, and stack() with a dashed name or anchor and an optional integer of any sign, and rejects the earlier drafts' element(), above(), and below(). |
| [z-index-relative-extremes.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-extremes.html) | top-most is above, and bottom-most below, every other box in the stacking context, and neither leaves it. Boxes that share a value paint in tree order. A box placed relative to an extreme is above it and isn't counted by it, and top-most stays on top when its level is clamped. |
| [z-index-relative-stack.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-stack.html) | stack() paints a box the number of levels from the box named by anchor-name, above it for a positive integer, below it for a negative one, and at its level for 0, compared at the shared stacking context. A cycle, a missing name, and a box that holds the named one are auto. A name on more than one box uses the last before the box. The level follows a change to the named box. |
| [z-index-relative-computed.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-computed.html) | The computed value of z-index is the keyword or function as specified, not the used level, and isn't inherited. An invalid value leaves the earlier one in place. |
| [z-index-relative-applies.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-applies.html) | The values apply to positioned boxes and to flex and grid items, and have no effect on a box that z-index doesn't apply to, such as a static block. |
| [z-index-relative-anchor-top-layer.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-anchor-top-layer.html) | stack(anchor) is one level above the box's default anchor element, and auto without one. A box in the top layer is above a top-most box that isn't, and can't be a reference: the value is auto. |
