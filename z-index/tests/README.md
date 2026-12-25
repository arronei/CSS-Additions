# Relative stacking: tests

Conformance tests for the [Relative stacking spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../#polyfill). These are in [web-platform-tests](https://web-platform-tests.org/) format, so they run from
a WPT server or this repository's runner: [Running the tests](../../tests/) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested or untestable, the changes to existing subtests that need the owner's approval, the mutation check, and
  ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature. They
  are deliberate no-regression guards: `auto` and integers parse and compute as before, and near misses, malformed
  `stack()`, and the earlier drafts' `element()`, `above()`, and `below()` stay invalid. Every other subtest fails
  without the feature, so a pass means the browser does what the spec says: each assertion that a value is `auto`, has
  no effect, or doesn't change something first checks, in the same subtest, that `top-most` and `stack()` work (or uses
  a control box in its own fixture). If another subtest passes in a browser without the feature, that subtest is
  broken: `node tools/run-tests.mjs --baseline z-index`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 76 of the 147 subtests pass. The 71 others are in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json), each labelled in REQUIREMENTS.md as a
  **limit of script** (the values aren't in CSSOM or in animations, and a script can't change the order of boxes that
  share a level), a **polyfill gap** (levels are found in a later animation frame, so the older subtests, which look
  while the page is parsed, see the old order; a level change is a change of the computed value, so it transitions;
  shadow trees and `anchor-scope` aren't followed), or a **polyfill bug** (references later in tree order, and so
  cycles, elements that generate no box, and references into the top layer aren't handled as the spec says, and levels
  are clamped to ±2147483647 rather than the browser's range).
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the values; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), and the painting order is checked by eye, disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | A card list with badges, shadows, and a toast, in any browser, with the polyfill. It doesn't check a native implementation. |

## Automated tests

Select a test to read it. Each assertion message in the subtests added with REQUIREMENTS.md says what the spec expects
and which section says so. They share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/support/helpers.js). None of them
needs trusted input except interaction.html, which uses testdriver.js. They check what is on top with
`elementsFromPoint()`, because the spec doesn't say what script sees of a used level; two reftests compare the painting
with pages drawn with the integers the spec finds.

| Test | What it checks |
| --- | --- |
| [z-index-relative-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-parsing.html) | z-index accepts top-most, bottom-most, and stack() with a dashed name or anchor and an optional integer of any sign (case, white space, `+`, `-0`, `calc()`), and rejects near misses, malformed stack(), and the earlier drafts' element(), above(), and below(). CSS.supports(), @supports, and style rules know the values. |
| [z-index-relative-computed.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-computed.html) | The computed value of z-index is the keyword or function as specified, not the used level, even when that is auto, and isn't inherited unless asked with `inherit`. An invalid value leaves the earlier one in place. |
| [z-index-relative-extremes.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-extremes.html) | top-most is exactly one above, and bottom-most one below, the ordinary boxes of the stacking context (counting boxes through elements that aren't stacking contexts, not boxes in nested ones), also when that puts top-most behind the in-flow content or bottom-most in front of it, and 0 when there are none; neither leaves the stacking context. Boxes that share a value paint in tree order. A box placed relative to an extreme, directly or through a chain, is above it and isn't counted by it, as in the spec's toast example. Levels follow changes, are clamped, and top-most stays on top (bottom-most at the bottom) of a level it shares by clamping. |
| [z-index-relative-stack.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-stack.html) | stack() paints a box the number of levels from the box named by anchor-name (1 if omitted), above it for a positive integer, below it for a negative one, and at exactly its level for 0, compared at the shared stacking context (through the nearest ancestor there, for a reference inside a nested stacking context). An auto peer counts as 0 and isn't a stacking context; a negative level is behind the in-flow content. Chains resolve in any tree order. A cycle, a self-reference, a missing name, a reference outside the stacking context, and a referenced element that generates no box are auto. A name on more than one box uses the last before the box; a later box can be named. Names are tree-scoped and limited by anchor-scope. Levels are clamped, and follow changes to levels and to anchor-name. |
| [z-index-relative-applies.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-applies.html) | The values apply to absolutely, relatively, sticky, and fixed positioned boxes and to flex and grid items, and make a stacking context there, but not on a flex or grid item whose `stack()` is `auto`; they give no level and no stacking context to a static block. |
| [z-index-relative-anchor-top-layer.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-anchor-top-layer.html) | stack(anchor) is relative to the box's default anchor element, and auto without one. A box in the top layer is above a top-most box that isn't, and a reference to a box in the top layer, by name or by anchor, is auto. A tooltip that flips with position-try-fallbacks stays one level above its trigger. |
| [z-index-relative-animation.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-animation.html) | The values animate discretely, with Web Animations and with CSS transitions (only with allow-discrete), and a change of the used level that comes from another box isn't a transition. |
| [z-index-relative-interaction.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-interaction.html) | With testdriver.js: a real click reaches the box that stack() puts on top, and Tab follows the tree order whatever the levels. |
| [z-index-relative-paint.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-paint.html) | Reftest: top-most, bottom-most, and stack() paint as the integers they resolve to, and are repainted at their new levels when the box they depend on changes. |
| [z-index-relative-paint-clamp.html](https://github.com/arronei/CSS-Additions/blob/main/z-index/tests/z-index-relative-paint-clamp.html) | Reftest: a top-most box clamped to the largest integer paints above a later box at that integer. |
