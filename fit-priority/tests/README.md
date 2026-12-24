# CSS Fit Priority: tests

Conformance tests for the [CSS Fit Priority spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs fit-priority`, not from this site.
[Running the tests](../../tests/) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is manual, and what the
  spec leaves open.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: values that must stay
  invalid. Every other subtest fails without it. `node tools/run-tests.mjs --baseline fit-priority`, in a stock Chrome, checks that.
- With the polyfill (`--polyfill`), 58 of the 215 subtests fail, as [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists.
  REQUIREMENTS.md labels each one:
  - polyfill gap (possible, not done): CSSOM, items that aren't child elements, shadow trees, the same frame, `display: none` on hidden items, and
    intrinsic sizes;
  - polyfill bug (wrong): transforms, vertical writing modes, containers in containers, a container as wide as its items, and which containers and
    conditions `fit-state()` accepts;
  - limit of script (impossible in JS): none.
- The two subtests in fit-priority-collapse.html need a browser that collapses flex items with `visibility: collapse`. In one that doesn't, such as
  Chrome 159, they end as PRECONDITION_FAILED, with or without the feature.

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only, with automated checks, and checks by eye that are disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's browsers, through the polyfill. It doesn't check a native implementation. |

## Manual tests

- [fit-priority-manual.html](fit-priority-manual.html): dragging, zooming while a button has focus, printing, and a screen reader. A step whose
  precondition fails is failed at once, with its buttons disabled.

## Automated tests

Select a test to read it. Each assertion message in the newer files says what the spec expects and which section says so.

| Test | What it checks |
| --- | --- |
| [fit-priority-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-parsing.html) | The values each property accepts, that neither is inherited, and `container-type: fit-state`. |
| [fit-priority-computed.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-computed.html) | Computed values, the CSS-wide keywords, `all`, style rules, `@supports`, discrete animation, and `fit-state` with the other container types. |
| [fit-priority-order.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-order.html) | Which items are hidden and in what order: priorities, ties, `order`, `always`, indicator items, and containers that hide nothing. |
| [fit-priority-algorithm.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-algorithm.html) | Every step of the algorithm, ranks at the widths where the answer changes, indicators, and everything that makes a flex item: text, pseudo-elements, `display: contents`, and slots. |
| [fit-priority-fit.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-fit.html) | What fits: gaps, margins, padding, flexible items, columns, indefinite sizes, and the container's automatic minimum size. |
| [fit-priority-sizes.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-sizes.html) | Outer sizes after flexing, gaps and margins, columns and vertical text, definite and indefinite sizes, and how the items that are left are laid out. |
| [fit-priority-intrinsic.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-intrinsic.html) | The container's min-content and max-content sizes, its automatic minimum size in flex and grid containers, and what is hidden when its size comes from its contents. |
| [fit-priority-hidden-items.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-hidden-items.html) | What a hidden item is, focus, and `fit-state(hidden-items)`. |
| [fit-priority-hidden-boxes.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-hidden-boxes.html) | Fragments, computed style, hit testing, focus and the Tab key, accessible names, counters, and animations of hidden items. |
| [fit-priority-paint.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-paint.html) | A reftest: nothing of a hidden item is painted. |
| [fit-priority-focus.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-focus.html) | Items and indicators with focus in them, shadow trees, menus, and nested containers. |
| [fit-priority-changes.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-changes.html) | Changes to sizes, priorities, items, and styles, in the same layout and the same frame. |
| [fit-priority-query.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-query.html) | `fit-state(hidden-items)`: its grammar, what is counted, which container is asked, containment, and the snapshot. |
| [fit-priority-collapse.html](https://github.com/arronei/CSS-Additions/blob/main/fit-priority/tests/fit-priority-collapse.html) | Items with `visibility: collapse`, in a browser that collapses flex items. |

`support/helpers.js` has the container and the helpers these share.
