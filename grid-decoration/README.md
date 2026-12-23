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
| [polyfill/](polyfill/) | A polyfill, [grid-decoration.js](polyfill/grid-decoration.js); the [Polyfill demo](polyfill/demo.html), with stripes, a table of numbers, panels behind areas, and a chessboard; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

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

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill grid-decoration`.
37 of their 63 subtests pass. The other 26 are in [expected-failures.json](polyfill/expected-failures.json): 25 are in
the parsing test, which needs the real feature, and the other is among the limits below.

Limits:

- Only elements that can have a shadow tree can be decorated: `<div>`, `<section>`, `<article>`, `<main>`, and a few more, but not `<ul>`,
  `<dl>`, or an element that has a shadow tree already.
- The grid container gets `position: relative` and `isolation: isolate`, and items with a negative `z-index` can end up below the decorations.
- A decoration that reaches past the grid makes it scrollable, if it has `overflow: auto`.
- Tracks before line 1 of the explicit grid shift the numbers, and tracks of size 0 aren't decorated.
- Any property can be set on a decoration, not only the ones in the spec's list.
- `CSS.supports('selector(::grid-row(1))')` is false in script.
- Properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `CSS.supports()`, shadow trees, `@import`ed
  sheets, and constructed style sheets don't work.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
