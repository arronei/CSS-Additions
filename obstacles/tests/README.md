# CSS Position Obstacles: tests

Conformance tests for the [CSS Position Obstacles spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs obstacles`, not from this site.
[Running the tests](../../tests/) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is manual, and what the
  spec leaves open.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: values that must stay
  invalid. Every other subtest fails without it. `node tools/run-tests.mjs --baseline obstacles`, in a stock Chrome, checks that.
- With the polyfill (`--polyfill`), 42 of the 163 subtests fail, as [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists.
  REQUIREMENTS.md labels each one:
  - polyfill gap (possible, not done): CSSOM, shadow trees, pseudo-elements, flipped margins and insets, `position-try-order`, the top layer,
    `clip-path` and paint containment, and the same frame;
  - polyfill bug (wrong): clips on one axis or by boxes that don't clip the obstacle, a transform on the box, containing blocks,
    `content-visibility`, and `anchor-scope` around the box;
  - limit of script (impossible in JS): none.

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with automated checks, and checks by eye that are disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's browsers with anchor positioning, through the polyfill. It doesn't check a native implementation. |

## Manual tests

- [position-avoid-manual.html](position-avoid-manual.html): dragging an obstacle, scrolling, and a box anchored to the pointer (which also
  needs the [Pointer Anchoring](../../pointer-anchor/) proposal). A step whose precondition fails is failed at once, with its buttons disabled.

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so.

| Test | What it checks |
| --- | --- |
| [position-avoid-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-parsing.html) | The values the property accepts, and that it isn't inherited. |
| [position-avoid-computed.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-computed.html) | Computed values, the CSS-wide keywords, `all`, style rules, and discrete animation. |
| [position-avoid-obstacles.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-obstacles.html) | What is an obstacle: names, several elements with one name, hidden and clipped elements, order, and `anchor-scope`. |
| [position-avoid-names.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-names.html) | Every element with a name, every name in the list, scopes, shadow trees, frames, the box's own name, and the anchor itself. |
| [position-avoid-conditions.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-conditions.html) | Order of layout and containing blocks, ancestors, pseudo-elements, visibility, elements without a box, skipped contents, and which boxes the property applies to. |
| [position-avoid-area.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-area.html) | Touching and overlaps of 1px, margin and border boxes, transforms, fragments, clips, and scrolling. |
| [position-avoid-choice.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-choice.html) | Which position is chosen: touching edges, margins, flips, `@position-try`, overflow, the smallest overlap, and boxes that avoid each other. |
| [position-avoid-fallback.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-fallback.html) | Options with their own size and margin, the total collision and ties, overflow, no options, `position-try-order`, z-order, and `position-visibility`. |
| [position-avoid-changes.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-changes.html) | What happens when an obstacle moves, leaves, or is added. |
| [position-avoid-stability.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-stability.html) | The last successful option, changes that move the box and changes that don't, the same frame, and scrolling the anchor. |
| [position-avoid-top-layer.html](https://github.com/arronei/CSS-Additions/blob/main/obstacles/tests/position-avoid-top-layer.html) | Popovers and the page, and popovers opened before and after. |

`support/helpers.js` has the map and the helpers these share.
