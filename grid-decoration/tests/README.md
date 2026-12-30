# CSS Grid Decoration: tests

Conformance tests for the [CSS Grid Decoration spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs grid-decoration`, not from this site.
[Running the tests](../../tests/) says how. Select a test to read it.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is manual, the
  mutation check, and the spec's ambiguities.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: values that must stay invalid. If another one does, that
  subtest is broken: `node tools/run-tests.mjs --baseline grid-decoration`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 181 of the 356 subtests fail, as [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists.
  [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-expected-failures) labels each one a polyfill gap or a polyfill bug, or says that it can't run here.

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Script checks the styles, and the pixels of small grids that it draws; some things are checked by eye. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's Chrome, through the polyfill. It doesn't check a native implementation. |

| Test | What it checks |
| --- | --- |
| [grid-decoration-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-parsing.html) | The arguments that each pseudo-element accepts. |
| [grid-decoration-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-syntax.html) | More arguments, valid and not: every form of `an+b`, capitals, comments, and escapes; what can stand before and after the selector; nested rules, `@supports`, and `insertRule()`. |
| [grid-decoration-matching.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-matching.html) | Which rows, columns, cells, and areas match, `from-end`, the cascade, and inheritance. |
| [grid-decoration-numbers.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-numbers.html) | Which tracks each argument matches, for all four pseudo-elements: tracks before line 1, `auto-fill`, collapsed `auto-fit` tracks, and subgrids. |
| [grid-decoration-areas.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-areas.html) | Which areas there are: from `grid-template-areas`, from named lines, and in subgrids. |
| [grid-decoration-hosts.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-hosts.html) | Which elements can have decorations: grids of every kind, grid lanes, and shadow trees, and nothing else. Two subtests need `display: grid-lanes`, and report PRECONDITION_FAILED without it. |
| [grid-decoration-cascade.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-cascade.html) | Specificity, one style for each decoration, and inheritance. |
| [grid-decoration-cssom.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-cssom.html) | `getComputedStyle()` with a decoration, and with arguments that name none or several. |
| [grid-decoration-changes.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-changes.html) | Decorations follow items, templates, names, and classes that change. |
| [grid-decoration-animation.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-animation.html) | Animations and transitions on decorations. |
| [grid-decoration-layout.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-layout.html) | Items, tracks, overflow, hit testing, and structural selectors aren't affected. |
| [grid-decoration-unaffected.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-unaffected.html) | More of the same: placement, track sizes, scrollable overflow in every direction, real pointer input, and the DOM. |
| [grid-decoration-manual.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-manual.html) | By hand: resizing the window, forced colors, screen readers, and printing. Each step's buttons are disabled if its grid has no decorations. |

These are reftests, which compare a picture with one made of ordinary elements:

| Reftest | What it checks |
| --- | --- |
| [grid-decoration-boxes.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-boxes.html) | The boxes, with gaps, `inset`, borders, a name that isn't there, and `align-content`. |
| [grid-decoration-tracks.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-tracks.html) | Rows, columns, cells, and areas in a grid with tracks before line 1 and after the template, and with padding. |
| [grid-decoration-collapsed.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-collapsed.html) | Collapsed tracks have no box, and tracks of size zero have one. |
| [grid-decoration-alignment.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-alignment.html) | Tracks that `align-content` and `justify-content` moved. |
| [grid-decoration-subpixel.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-subpixel.html) | Tracks that start and end between two pixels. |
| [grid-decoration-writing-modes.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-writing-modes.html) | Vertical and right-to-left grids. |
| [grid-decoration-inset.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-inset.html) | `inset`: every form, percentages, `auto`, and negative values. |
| [grid-decoration-area-boxes.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-area-boxes.html) | The boxes of areas, the first of two with one name, and their order. |
| [grid-decoration-properties.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-properties.html) | Backgrounds, borders, corners, shadows, outlines, opacity, and blending. |
| [grid-decoration-ignored-properties.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-ignored-properties.html) | The properties that don't apply, such as `width`, `margin`, and `transform`. |
| [grid-decoration-display.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-display.html) | `display` and `visibility`. |
| [grid-decoration-once.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-once.html) | A row that several rules match has one box. |
| [grid-decoration-paint-order.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-paint-order.html) | Decorations are above the grid's background and below its items, in the spec's order. |
| [grid-decoration-paint-groups.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-paint-groups.html) | Columns, rows, cells, and areas, whatever the order of the rules, their specificity, or `z-index`. |
| [grid-decoration-paint-tracks.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-paint-tracks.html) | The order in each group. |
| [grid-decoration-paint-atomic.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-paint-atomic.html) | Each decoration is painted completely before the next one. |
| [grid-decoration-isolation.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-isolation.html) | `mix-blend-mode` blends a decoration only with what is in the grid's stacking context. |
| [grid-decoration-paint-contents.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-paint-contents.html) | Above the grid's background and border, below its items and text, and negative `z-index`. |
| [grid-decoration-paint-around.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-paint-around.html) | A grid that isn't a stacking context, and what is around it. |
| [grid-decoration-gap-rules.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-gap-rules.html) | Below `row-rule` and `column-rule`. |
| [grid-decoration-clip.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-clip.html) | What clips a decoration that reaches out of the grid. |
| [grid-decoration-scroll.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-scroll.html) | Decorations scroll with the contents. |
| [grid-decoration-fragmentation.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-fragmentation.html) | Rows and columns that a column break cuts, and `box-decoration-break`. |
| [grid-decoration-fragmentation-moved.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-fragmentation-moved.html) | Rows that a column break moves. |
| [grid-decoration-fragmentation-corners.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-fragmentation-corners.html) | A column break inside a border and inside a rounded corner. |
| [grid-decoration-subgrid.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-subgrid.html) | A subgrid and its parent, both decorated. |
| [grid-decoration-lanes.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-lanes.html) | Grid lanes. It needs `display: grid-lanes`, and fails without it. |
| [grid-decoration-repaint.html](https://github.com/arronei/CSS-Additions/blob/main/grid-decoration/tests/grid-decoration-repaint.html) | The picture after changes to the grid, its items, and its style sheet. |

`support/helpers.js` has the helpers these share.
