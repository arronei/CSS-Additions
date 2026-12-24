# CSS Grid Decoration

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, and its names and details will change. The CSS Working Group has discussed
pseudo-elements for grid cells since 2016 without settling whether they take part in placement. This draft says no,
and only paints. It lives here so the idea has a definition to react to.

---

A grid has rows, columns, and areas, and CSS can't paint any of them. A striped background or a panel behind the sidebar needs an empty
element, placed by hand. This proposal adds pseudo-elements for the tracks and areas:

```css
.products::grid-row(even) { background: #f4f4f6; }
.prices::grid-row(1 from-end) { border-top: 2px solid; }
.board::grid-cell(odd / even), .board::grid-cell(even / odd) { background: sienna; }
.page::grid-area(sidebar) { background: #eef3ff; border-radius: 12px; inset: -8px; }
```

- **They're only paint.** Decorations sit behind the items, have no contents, and never take part in placement or sizing, so adding one can't
  move anything.
- **`an+b` selects tracks,** as in `:nth-child()`, and `from-end` counts from the last row, including rows that auto-placement made.
- **One box for each track, cell, or area.** Rules with different arguments that match the same row cascade.
- **`inset` moves the edges,** and a negative one reaches into the gaps.
- **It goes with gap decorations,** `row-rule` and `column-rule`, which draw the lines between the tracks.
- **Related work:** [csswg-drafts#499](https://github.com/w3c/csswg-drafts/issues/499), and
  [csswg-drafts#1943](https://github.com/w3c/csswg-drafts/issues/1943), which asks how to stripe the rows of an `auto-fill` grid.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A polyfill, [grid-decoration.js](polyfill/grid-decoration.js); the [Polyfill demo](polyfill/demo.html), with stripes, a table of numbers, panels behind areas, and a chessboard; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/grid-decoration-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=grid-decoration), and the [patch file](patch/grid-decoration.patch). |

## Polyfill

```html
<script src="grid-decoration.js"></script>
```

The polyfill gives each decorated grid a shadow tree with the page's content in a slot, and one empty, absolutely positioned box for each
decorated track, cell, or area. The browser places the boxes on the grid's own lines. `::grid-row(even)` becomes `::part(…)`, a
pseudo-element with the same specificity, so the cascade works. The page's DOM doesn't change.

The polyfill does nothing in a browser that supports the feature. To run its own tests, from the repository's root:

```sh
node tools/run-polyfill-tests.mjs grid-decoration
```

All 7 tests pass in Chrome 159.

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill grid-decoration`. 175 of
their 356 subtests pass. The other 181 are in [expected-failures.json](polyfill/expected-failures.json), and
[tests/REQUIREMENTS.md](tests/REQUIREMENTS.md#polyfill-expected-failures) says why each one fails.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`grid-decoration/polyfill/demo.html` (the Polyfill demo) or `grid-decoration/demo/` (the Native demo, no polyfill, for a browser that implements
the feature).

Differences from the spec. A "gap" isn't done, and a "bug" is wrong.

1. Gap: the grid container gets `position: relative` and `isolation: isolate`, so it is a stacking context. A decoration that reaches out of the grid is
   painted above elements that should cover it, and the container is the containing block of absolutely positioned descendants.
2. Gap: in columns and printed pages, when a break moves a row, its decoration stays where the row was.
3. Gap: `row-rule` and `column-rule` are painted below the decorations.
4. Bug: items with a negative `z-index` are painted below the decorations.
5. Bug: tracks before line 1 of the explicit grid shift the numbers and the boxes.
6. Bug: tracks of size 0 aren't decorated, and a collapsed track has no style in `getComputedStyle()`.
7. Bug: areas are painted in the order of the rules.
8. Gap: only elements that can have a shadow tree can be decorated: `<div>`, `<section>`, `<article>`, `<main>`, and a few more, but not `<ul>`,
   `<dl>`, or an element that has a shadow tree already. Grids in shadow trees aren't decorated.
9. Gap: a decoration that reaches past the grid makes it, or what is around it, scrollable.
10. Gap: nearly any property can be set on a decoration, not only the ones in the spec's list. `display: contents` and `display: table`, and `inset: auto`, change the box.
11. Gap: a change applies at the next frame, not at once, and a change of `:hover` or another state alone isn't noticed.
12. Gap: properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `insertRule()`, `CSS.supports()`, `@import`ed
    sheets, and constructed style sheets don't work. `getComputedStyle()` works for an argument such as `2`, but not `1 from-end`.
13. Gap: area names with escapes, and the parent's areas in a subgrid, don't match.
14. Gap: `display: grid-lanes` isn't supported.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
