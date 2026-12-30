# CSS Grid Decoration: requirements and tests

Every testable requirement in the [CSS Grid Decoration spec](https://arronei.github.io/CSS-Additions/grid-decoration/spec/), with the subtests that check it. It covers the explicit
statements and the plain declaratives. "Derived" marks what follows from a spec this one builds on: CSS Grid, Selectors, CSS Syntax, CSS Scoping, Backgrounds, or CSSOM.

**How it is measured.** Script can't see what is painted, so there are two kinds of test. Harness tests read the style
of one decoration with `getComputedStyle(grid, "::grid-row(2)")`, which says which rules match which rows.

Reftests compare the picture with one made of ordinary elements: boxes at places worked out from the spec, or the same
grid with an item on the same lines, where a margin does what `inset` does.

Each subtest that says that something doesn't match or doesn't change first shows that a decoration is there. The
guards in [baseline-passes.json](baseline-passes.json) pass anyway; every other subtest fails in a browser without the
feature. File names drop the `grid-decoration-` prefix. A reftest has one subtest, "looks like …-ref.html".

Summary: 68 requirements.

- **66 covered**
- **no gaps**
- **2 n/a** (informative; two of the statements in the accessibility section have manual steps)

Before this work there were 63 subtests in 5 files, and 30 of them passed without the feature. Now there are 356 in 38 files, and a manual page with 4 steps.
The 26 that pass without the feature are the guards.

**Grid lanes.** Three subtests need a browser with `display: grid-lanes`, which stock Chrome 159 has only behind a flag: the two in hosts report PRECONDITION_FAILED without it, and the lanes reftest fails.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| GD-1 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | `::grid-row()` and `::grid-column()` take an `<an+b>`, in every form of css-syntax-3. | parsing: the 14 "::grid-row(…) is valid" and "::grid-column(…) is valid" without from-end; syntax: the 15 "valid: ::grid-row(…)" | automated | covered |
| GD-2 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | `from-end` can follow any `<an+b>`. Derived (css-values): keywords are case-insensitive. | parsing: "::grid-row(1 from-end) is valid", "::grid-row(2n from-end) is valid", "::grid-column(1 from-end) is valid", "::grid-column(2n from-end) is valid"; syntax: the 6 "valid: ::grid-column(…)" | automated | covered |
| GD-3 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | `::grid-cell()` takes two indexes with a slash between them. | parsing: "::grid-cell(1 / 1) is valid", "::grid-cell(odd / even) is valid", "::grid-cell(1 from-end / n) is valid"; syntax: the 6 "valid: ::grid-cell(…)" | automated | covered |
| GD-4 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | `::grid-area()` takes a `<custom-ident>`. | parsing: "::grid-area(side) is valid", "::grid-area(-side) is valid", "::grid-area(Side1) is valid"; syntax: the 7 "valid: ::grid-area(…)" | automated | covered |
| GD-5 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | Derived (selectors-4): the four can end any compound selector, in style rules, nested rules, and `@supports`. | parsing: ".grid::grid-row(2) is valid"; syntax: "valid: ::GRID-ROW(1)", "valid: *::grid-row(1)", "valid: main > .a:hover::grid-row(1)", "valid: :host::grid-column(n)", "a nested rule", "@supports", "insertRule()", "selectorText can be parsed again" | automated | covered (the exact text: Ambiguity 2) |
| GD-6 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | Anything else is invalid. Derived (selectors-4): the whole rule is dropped, and no combinator, class, or `:not()` can hold or follow one. | parsing: the 26 guards "… is invalid"; syntax: the 52 "invalid: …", "an invalid argument drops the whole rule", "insertRule()" | automated | covered |
| GD-7 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | The originating element is a grid container: `grid` or `inline-grid`, on any element. | hosts: "display: grid has decorations", "display: inline-grid has decorations", "<ul> has decorations", "<form> has decorations", "<x-custom> has decorations", "<a> has decorations", "an absolutely positioned grid has decorations", "a grid that is an item of a grid has decorations" | automated | covered |
| GD-8 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | Derived (css-shadow): a shadow host, and a grid in a shadow tree. | hosts: "a grid that has a shadow tree of its own", "a grid in a shadow tree", ":host::grid-row()" | automated | covered |
| GD-9 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | "On any other element they match nothing." | hosts: the 6 "display: … has none", "an item of a grid has none"; changes: "the element is no longer a grid" | automated | covered |
| GD-10 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | The argument matches a number as `:nth-child()` matches an index. | numbers: the 19 "::grid-row(…) in 7 rows" and "::grid-column(…) in 7 columns" without from-end; matching: "implicit rows match by number, and rules with different arguments cascade", "a column" | automated | covered |
| GD-11 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | A cell matches if its row matches the part before the slash and its column the part after it. | numbers: the 8 "::grid-cell(…) …"; matching: "a cell, row first"; boxes: "looks like grid-decoration-boxes-ref.html" | automated | covered |
| GD-12 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | `::grid-area()` is the named area with that name, from `grid-template-areas` or named lines, with or without items. | areas: "an area from grid-template-areas, with no items", "an area of several cells", "an area from named lines", "an area in rows that grid-template-areas adds", "a name that isn’t ASCII", "a name with an escape is the same name"; matching: "a named area with no items"; area-boxes: "looks like grid-decoration-area-boxes-ref.html" | automated | covered (lines in one axis only: Ambiguity 9) |
| GD-13 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | "If several areas have the name, … it represents the first." | area-boxes: "looks like grid-decoration-area-boxes-ref.html" | automated | covered |
| GD-14 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | "If none has it, it represents nothing." | areas: "a name that no area has", "names are case-sensitive", "lines named side, not side-start and side-end, make no area", "an item that asks for an area doesn’t make one"; boxes: "looks like grid-decoration-boxes-ref.html" | automated | covered |
| GD-15 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | There is one pseudo-element for each row, column, cell, and area, and the cascade decides between rules that match it. | cascade: the 11 for two rules (from "rows, 4 then even: the arguments have the same specificity, so the later rule wins" to "an id beats a class"), "!important", "a row, a column, a cell, and an area in the same place have their own styles"; matching: "implicit rows match by number, and rules with different arguments cascade" | automated | covered |
| GD-16 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | "The row is painted once." | once: "looks like grid-decoration-once-ref.html" | automated | covered |
| GD-17 | [#pseudos](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#pseudos) | The specificity is that of any pseudo-element, whatever the argument is. | cascade: the 11 for two rules | automated | covered |
| GD-18 | [#numbers](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#numbers) | A track’s number is the number of the line at its start. | numbers: "row 1 starts at line 1, although there are rows before it", "column 1 starts at line 1, although there are columns before it", and the subtests of GD-10; tracks: "looks like grid-decoration-tracks-ref.html" | automated | covered |
| GD-19 | [#numbers](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#numbers) | With `from-end`, the last track of the implicit grid is 1, and numbers go up toward the start. | numbers: the 13 "::grid-row(… from-end) in 7 rows" and "::grid-column(… from-end) in 7 columns", "::grid-row(odd from-end) in 6 rows: the last one is odd", "from-end in auto-fill columns"; matching: "from-end follows rows that are added"; tracks: "looks like grid-decoration-tracks-ref.html" | automated | covered |
| GD-20 | [#numbers](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#numbers) | Tracks before line 1 have no number, and only `from-end` can match them. | numbers: "rows before line 1 have no number, so n doesn’t match them", "columns before line 1 have no number, so n doesn’t match them", "rows before line 1 aren’t 0, -1, and so on", "columns before line 1 aren’t 0, -1, and so on", "from-end matches rows before line 1", "from-end matches columns before line 1"; tracks: "looks like grid-decoration-tracks-ref.html" | automated | covered |
| GD-21 | [#numbers](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#numbers) | Tracks that `auto-fit` collapsed keep their number. | numbers: "collapsed auto-fit columns keep their number: two of four are empty", "a collapsed column between two others keeps its number"; cssom: "the style of a collapsed column" | automated | covered |
| GD-22 | [#numbers](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#numbers) | Their pseudo-elements generate no box. A track with no size does. | collapsed: "looks like grid-decoration-collapsed-ref.html"; numbers: "a row with no height has a number" | automated | covered (cells: Ambiguity 4) |
| GD-23 | [#numbers](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#numbers) | "The gutters aren’t tracks." | numbers: "gutters aren’t tracks, and have no number"; tracks: "looks like grid-decoration-tracks-ref.html" | automated | covered |
| GD-24 | [#numbers](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#numbers) | In a subgrid, the tracks are the ones it spans, numbered from its own first line. | numbers: "a subgrid’s columns are numbered from its own first line", "from-end in a subgrid is the last column that it spans", "a subgrid’s rows, when only the rows are subgridded", "the subgrid’s own rows, when only the columns are subgridded"; subgrid: "looks like grid-decoration-subgrid-ref.html" | automated | covered |
| GD-25 | [#numbers](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#numbers) | Derived (css-grid-2, line names of subgridded lines): an area of the parent is an area of a subgrid that covers it. | areas: "an area that a subgrid names itself", "an area of the parent, in a subgrid that covers it", "an area of the parent, in a subgrid that covers its start", "an area of the parent, in a subgrid that covers its end", "an area from the parent’s named lines, in a subgrid", "an area of the parent, in a nested grid that isn’t a subgrid"; subgrid: "looks like grid-decoration-subgrid-ref.html" (a partly covered one) | automated | covered |
| GD-26 | [#existence](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#existence) | A decoration generates a box when its track, cell, or area exists after placement, so it follows the grid. | changes: all 10; matching: "from-end follows rows that are added"; repaint: "looks like grid-decoration-repaint-ref.html"; manual step 1 | automated + manual | covered |
| GD-27 | [#existence](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#existence) | `display: none` generates no box. | display: "looks like grid-decoration-display-ref.html"; boxes: "looks like grid-decoration-boxes-ref.html" | automated | covered |
| GD-28 | [#existence](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#existence) | "It doesn’t need `content`, and it has no contents." | ignored-properties: "looks like grid-decoration-ignored-properties-ref.html"; unaffected: "an empty grid stays empty"; every other reftest, none of which sets `content` | automated | covered |
| GD-29 | [#existence](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#existence) | "An unmatched one has initial styles and paints nothing." | cascade: "a row that no rule matches has no background or border"; and the reftests, where unmatched tracks are empty | automated | covered (its inherited properties: Ambiguity 3) |
| GD-30 | [#existence](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#existence) | No other box’s style or size depends on them: placement, track sizes, and the container’s size are the same. | unaffected: the 7 "layout: …"; layout: "items and tracks are where they were" | automated | covered |
| GD-31 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | For a cell or an area, the rectangle is its grid area. | tracks: "looks like grid-decoration-tracks-ref.html"; area-boxes: "looks like grid-decoration-area-boxes-ref.html"; subpixel: "looks like grid-decoration-subpixel-ref.html"; boxes: "looks like grid-decoration-boxes-ref.html" | automated | covered |
| GD-32 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | A row reaches from its start edge to its end edge, and across every column of the implicit grid with the gutters between them. | tracks: "looks like grid-decoration-tracks-ref.html"; collapsed: "looks like grid-decoration-collapsed-ref.html"; subpixel: "looks like grid-decoration-subpixel-ref.html" | automated | covered |
| GD-33 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | A column is the same with the axes exchanged. Derived: rows and columns follow the writing mode. | tracks: "looks like grid-decoration-tracks-ref.html"; writing-modes: "looks like grid-decoration-writing-modes-ref.html" | automated | covered |
| GD-34 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | The edges are where the tracks are after content alignment. | alignment: "looks like grid-decoration-alignment-ref.html"; boxes: "looks like grid-decoration-boxes-ref.html" | automated | covered |
| GD-35 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | "The container’s padding isn’t covered." | tracks, alignment, writing-modes: the reftests, whose grids have a different padding on each side | automated | covered |
| GD-36 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | The properties in the list apply to the box. | properties: "looks like grid-decoration-properties-ref.html"; cssom: "the style has the properties that apply" | automated | covered |
| GD-37 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | "Only these properties apply to the box." | ignored-properties: "looks like grid-decoration-ignored-properties-ref.html"; unaffected: the 7 "layout: …" | automated | covered (properties the list leaves open: Ambiguity 6) |
| GD-38 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | Every `display` value other than `none` is the same. | display: "looks like grid-decoration-display-ref.html" | automated | covered |
| GD-39 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | `visibility` applies. Derived: it is inherited, and a decoration of a hidden grid can be visible. | display: "looks like grid-decoration-display-ref.html" | automated | covered |
| GD-40 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | The transition and animation properties apply. | animation: all 6 | automated | covered (events and the Web Animations API: Ambiguity 11) |
| GD-41 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | Custom properties apply. | cascade: "inherited properties come from the grid container, and other properties don’t", "a cell and an area don’t inherit from the row and column they are in"; properties: "looks like grid-decoration-properties-ref.html" | automated | covered |
| GD-42 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | `inset` moves each edge inward from the rectangle, or outward if it is negative. `auto` is zero. | inset: "looks like grid-decoration-inset-ref.html"; writing-modes: "looks like grid-decoration-writing-modes-ref.html"; boxes: "looks like grid-decoration-boxes-ref.html" | automated | covered (edges that cross: Ambiguity 5) |
| GD-43 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | "Percentages refer to the rectangle’s own size." | inset: "looks like grid-decoration-inset-ref.html" | automated | covered |
| GD-44 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | A border is drawn inside the resulting box. | inset: "looks like grid-decoration-inset-ref.html"; properties: "looks like grid-decoration-properties-ref.html"; ignored-properties: "looks like grid-decoration-ignored-properties-ref.html" | automated | covered |
| GD-45 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | Pseudo-elements inherit from their originating element, also custom properties. | cascade: "inherited properties come from the grid container, and other properties don’t", "the inherit keyword", "an inherited value follows the grid container"; matching: "it inherits from the grid container" | automated | covered |
| GD-46 | [#paint](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#paint) | Decorations are painted right after the container’s own background and border. | paint-contents: "looks like grid-decoration-paint-contents-ref.html"; paint-around: "looks like grid-decoration-paint-around-ref.html"; paint-order: "looks like grid-decoration-paint-order-ref.html" | automated | covered |
| GD-47 | [#paint](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#paint) | Below the gap decorations. | gap-rules: "looks like grid-decoration-gap-rules-ref.html" | automated | covered |
| GD-48 | [#paint](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#paint) | Below all contents, including items with a negative `z-index` if the container is a stacking context. If it isn’t, such items are below its background, and so below the decorations. | paint-contents: "looks like grid-decoration-paint-contents-ref.html"; paint-around: "looks like grid-decoration-paint-around-ref.html" | automated | covered |
| GD-49 | [#paint](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#paint) | The order is columns, rows, cells, named areas. | paint-groups: "looks like grid-decoration-paint-groups-ref.html"; paint-order: "looks like grid-decoration-paint-order-ref.html" | automated | covered |
| GD-50 | [#paint](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#paint) | Areas are in the order of the row and then the column of their first cell. | area-boxes: "looks like grid-decoration-area-boxes-ref.html" | automated | covered (areas with the same first cell: Ambiguity 7) |
| GD-51 | [#paint](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#paint) | Within a group, a lower track number is painted first, and cells go row by row. | paint-tracks: "looks like grid-decoration-paint-tracks-ref.html" | automated | covered (tracks with no number: Ambiguity 7) |
| GD-52 | [#paint](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#paint) | Each decoration is painted as if it were a stacking context. | paint-atomic: "looks like grid-decoration-paint-atomic-ref.html"; isolation: "looks like grid-decoration-isolation-ref.html"; properties: "looks like grid-decoration-properties-ref.html" | automated | covered |
| GD-53 | [#paint](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#paint) | "`z-index` doesn’t apply." | paint-groups: "looks like grid-decoration-paint-groups-ref.html" | automated | covered |
| GD-54 | [#overflow](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#overflow) | A decoration that extends past the container is ink overflow, and doesn’t make the container, or anything around it, scrollable. | unaffected: the 5 "no scrollable overflow in …"; layout: "no scrollable overflow"; clip: "looks like grid-decoration-clip-ref.html" | automated | covered |
| GD-55 | [#overflow](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#overflow) | It is clipped as the container’s contents are, and not otherwise. | clip: "looks like grid-decoration-clip-ref.html" | automated | covered |
| GD-56 | [#overflow](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#overflow) | It scrolls with the contents. | scroll: "looks like grid-decoration-scroll-ref.html" | automated | covered |
| GD-57 | [#hit](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#hit) | Decorations aren’t hit tested: the pointer hits the grid container, or what is there outside it. | unaffected: "the pointer hits the grid container, or what is under a decoration outside it", "a click and :hover"; layout: "decorations aren’t hit" | automated | covered |
| GD-58 | [#fragmentation](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#fragmentation) | A decoration is broken where its tracks are. | fragmentation: "looks like grid-decoration-fragmentation-ref.html"; fragmentation-moved: "looks like grid-decoration-fragmentation-moved-ref.html"; fragmentation-corners: "looks like grid-decoration-fragmentation-corners-ref.html"; manual step 4 (pages) | automated + manual | covered (a column when rows move: Ambiguity 10) |
| GD-59 | [#fragmentation](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#fragmentation) | `box-decoration-break` says how its edges look at the break. | fragmentation: "looks like grid-decoration-fragmentation-ref.html"; manual step 4 (pages) | automated + manual | covered |
| GD-60 | [#other-grids](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#other-grids) | In a grid lanes container, the pseudo-elements of the one axis work, and cells and areas match nothing. | hosts: "display: grid-lanes with columns: only the columns have decorations", "display: grid-lanes with rows: only the rows have decorations"; lanes: "looks like grid-decoration-lanes-ref.html" | automated | covered (needs `display: grid-lanes`, see below) |
| GD-61 | [#other-grids](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#other-grids) | There, a track is as long as the whole container’s content in the other axis. | lanes: "looks like grid-decoration-lanes-ref.html" | automated | covered (needs `display: grid-lanes`; a container larger than its content: Ambiguity 8) |
| GD-62 | [#other-grids](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#other-grids) | "`::grid-row()` doesn’t match" in tables. | hosts: "a table has none", "a table row group has none", "display: table has none" | automated | covered |
| GD-63 | [#other-grids](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#other-grids) | A subgrid’s decorations are painted with the subgrid, above the parent’s. | subgrid: "looks like grid-decoration-subgrid-ref.html" | automated | covered |
| GD-64 | [#cssom](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#cssom) | `getComputedStyle()` returns the style of the pseudo-element that an integer, with or without `from-end`, a pair, or a name identifies. | cssom: the 12 "getComputedStyle(grid, "::…")", "the style of a decoration with display: none", "the style of a collapsed column", "the style has the properties that apply"; and every harness test | automated | covered (a row that isn’t there: Ambiguity 3) |
| GD-65 | [#cssom](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#cssom) | "For anything else, the result is the same as for an unknown pseudo-element." | cssom: the 13 "getComputedStyle(grid, "…") is unknown" | automated | covered |
| GD-66 | [#box](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#box) | Derived ("only paint"): no nodes, no text, and structural selectors count the items only. | unaffected: "an empty grid stays empty"; layout: "the DOM and structural selectors don’t see them" | automated | covered |
| GD-67 | [#a11y](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#a11y) | Not in the accessibility tree; in forced colors mode, backgrounds are replaced as an element’s are. The section is non-normative. | manual steps 2 and 3 | manual | n/a (informative) |
| GD-68 | [#open](https://arronei.github.io/CSS-Additions/grid-decoration/spec/#open) | A limit on the number of decorations; introduction, open questions, alternatives, privacy. | — | — | n/a (informative) |

## Changes to existing subtests (needs owner approval)

None was renamed, and no assertion was changed, removed, or loosened.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| layout: "items and tracks are where they were" | Checked where two items are, and the grid's height. | First checks that `::grid-cell(1 / 1)` has its 5px border. The assertions have messages. | Vacuous: it passed without the feature. Removed from baseline-passes.json. |
| layout: "no scrollable overflow" | Checked `scrollWidth` and `scrollHeight`. | As above. | As above. |
| layout: "decorations aren’t hit" | Checked two hits. | As above. | As above. |
| layout: "the DOM and structural selectors don’t see them" | Checked the child nodes and two selectors. | As above. | As above. |

Two older ones, "::grid-area(auto) is invalid" and "::grid-area(span) is invalid", weren't backed by the spec. The spec now says that both keywords are excluded, as in the
grid-placement properties, so they are right as they were.

## Polyfill expected failures

175 of 356 subtests pass with the polyfill; [expected-failures.json](../polyfill/expected-failures.json) lists the other 181 (26 before this work). Numbers are the differences in the
[proposal README](../README.md#polyfill).

| Subtests | Label | Why |
| --- | --- | --- |
| syntax: the 92 that fail. parsing: the 25 that fail | polyfill gap | `CSS.supports()` and `insertRule()` don't know the selectors (12). The "invalid" ones fail at their precondition. |
| repaint: "looks like grid-decoration-repaint-ref.html" | polyfill gap | One of its changes is an `insertRule()` (12). |
| cssom: the 7 with `from-end`, `+2`, or capitals | polyfill gap | `getComputedStyle()` only knows plain integers (12). |
| cssom: "the style of a collapsed column" | polyfill bug | (6) |
| changes: all 10. animation: "a transition, when another rule starts to match" | polyfill gap | Changes apply at the next frame (11). |
| unaffected: "a click and :hover" | polyfill gap | A change of `:hover` isn't noticed (11). |
| hosts: "<ul> has decorations", "<form> has decorations", "<a> has decorations", "a grid that has a shadow tree of its own", "a grid in a shadow tree", ":host::grid-row()" | polyfill gap | (8) |
| hosts: the 2 for grid lanes. lanes: "looks like grid-decoration-lanes-ref.html" | not run | The browser has no `display: grid-lanes`. The polyfill doesn't support it either (14). |
| areas: "a name with an escape is the same name", and the 4 for the parent’s areas in a subgrid. subgrid: "looks like grid-decoration-subgrid-ref.html" | polyfill gap | (13) |
| unaffected: the 5 for scrollable overflow. layout: "no scrollable overflow". clip: "looks like grid-decoration-clip-ref.html" | polyfill gap | Decorations are scrollable overflow; in the clip test, that shows scrollbars (9). |
| numbers: the 8 for tracks before line 1. tracks: "looks like grid-decoration-tracks-ref.html" | polyfill bug | (5) |
| numbers: the 3 with collapsed or empty tracks. collapsed: "looks like grid-decoration-collapsed-ref.html" | polyfill bug | Tracks with no size have no box (6). |
| area-boxes: "looks like grid-decoration-area-boxes-ref.html" | polyfill bug | Areas are painted in the order of the rules (7). |
| paint-contents: "looks like grid-decoration-paint-contents-ref.html" | polyfill bug | Items with a negative `z-index` are below the decorations (4). |
| display, ignored-properties, inset: the 3 reftests | polyfill gap | Most properties apply, and `display` and `inset: auto` change the size (10). |
| gap-rules: "looks like grid-decoration-gap-rules-ref.html" | polyfill gap | The lines are below the decorations (3). Script could draw them again above, as the reference model does. |
| paint-around: "looks like grid-decoration-paint-around-ref.html" | polyfill gap | The grid has to be a stacking context (1). The reference model passes only by adding elements to the page beside the grid. |
| fragmentation-moved: "looks like grid-decoration-fragmentation-moved-ref.html" | polyfill gap | Absolutely positioned boxes don't move with rows that are pushed to the next column (2). The reference model passes only because every row in the test has an item to measure. |

## Mutation check

The polyfill fails too many subtests to test them, so a reference model was written in a scratch folder (it isn't in
the repository): a script that puts one box for each row, column, cell, and area in a shadow tree, on the grid's own
lines. It passes all 356 subtests in Chrome 159 with grid lanes turned on.

Each of the 98 broken variants below is caught (the number is how many subtests fail). The first one that fails is
named; many also fail others. Counts for all but the last five are from the run before the review, less the subtests
that were taken out then.

Four more variants were tried and left out. Two changed the specificity of the pseudo-element alone, which nothing can observe, because no selector without a pseudo-element competes with it. The other two changed nothing in the model.

| Mutant | Caught by |
| --- | --- |
| Tokens after a valid argument are allowed | "::grid-row(1 2) is invalid" (12) |
| CSS-wide keywords and `default` are area names | "invalid: ::grid-area(inherit)" (4) |
| `from-end` is case-sensitive | "getComputedStyle(grid, "::GRID-ROW(1 FROM-END)")" (3) |
| Any element can have decorations, not only grids | "the element becomes a grid" (7) |
| Flex containers have decorations | "display: flex has none" (1) |
| Tables have decorations | "display: table has none" (2) |
| Numbers start at 0 | "looks like grid-decoration-alignment-ref.html" (148) |
| `::grid-cell()` is column first | "looks like grid-decoration-alignment-ref.html" (28) |
| In a cell, `from-end` counts for both parts | "getComputedStyle(grid, "::grid-cell(1 from-end / 2)")" (4) |
| Area names ignore case | "names are case-sensitive" (1) |
| Only `grid-template-areas` makes areas, not named lines | "looks like grid-decoration-area-boxes-ref.html" (2) |
| An area with no items has no decoration | "an animation on ::grid-area(a)" (6) |
| If several areas have the name, the last is used | "looks like grid-decoration-area-boxes-ref.html" (1) |
| A name that no area has is the whole grid | "a name that no area has" (7) |
| Each rule makes a box of its own | "a transition, when another rule starts to match" (85) |
| An integer is more specific than another argument | "rows, 4 then even: the arguments have the same specificity, so the later rule wins" (8) |
| Tracks before line 1 are numbered, from the first track | "rows before line 1 have no number, so n doesn’t match them" (5) |
| Tracks before line 1 are 0, -1, and so on | "rows before line 1 aren’t 0, -1, and so on" (2) |
| `from-end` counts from the start | "rows, 1 from-end then n: the arguments have the same specificity, so the later rule wins" (49) |
| `from-end` counts in the explicit grid only | "rows before line 1 have no number, so n doesn’t match them" (9) |
| Collapsed tracks have no number | "looks like grid-decoration-collapsed-ref.html" (9) |
| Collapsed tracks have a box | "looks like grid-decoration-collapsed-ref.html" (1) |
| Any track with no size has no box | "looks like grid-decoration-collapsed-ref.html" (1) |
| `getComputedStyle()` has no style for a decoration without a box | "the style of a collapsed column" (3) |
| A track includes the gutter after it | "looks like grid-decoration-alignment-ref.html" (22) |
| A subgrid’s tracks have the parent’s numbers | "a subgrid’s columns are numbered from its own first line" (4) |
| The parent’s areas aren’t areas of the subgrid | "an area of the parent, in a subgrid that covers it" (1) |
| Decorations are made once, and don’t follow changes | "an animation on ::grid-column(1)" (161) |
| Only tracks of the explicit grid have decorations | "rows before line 1 have no number, so n doesn’t match them" (9) |
| Rows only cross the explicit columns | "looks like grid-decoration-tracks-ref.html" (1) |
| A decoration needs `content` | "looks like grid-decoration-alignment-ref.html" (168) |
| Decorations take part in placement | "looks like grid-decoration-area-boxes-ref.html" (42) |
| `getComputedStyle()` returns the grid’s own style | "an animation on ::grid-row(2)" (177) |
| `getComputedStyle()` accepts arguments that name many decorations | "getComputedStyle(grid, "::grid-row(n)") is unknown" (4) |
| A row is a box in each column, not one box | "looks like grid-decoration-alignment-ref.html" (18) |
| Rows and columns cover the padding | "looks like grid-decoration-alignment-ref.html" (14) |
| Content alignment is ignored | "looks like grid-decoration-alignment-ref.html" (14) |
| Edges are rounded to whole pixels | "looks like grid-decoration-alignment-ref.html" (4) |
| A positive `inset` moves the edges outward | "an animation of inset and opacity" (25) |
| A negative `inset` is zero | "an animation of inset and opacity" (18) |
| `inset: auto` makes the box as small as its contents | "looks like grid-decoration-inset-ref.html" (1) |
| Percentages in `inset` are of the grid | "looks like grid-decoration-inset-ref.html" (1) |
| Percentages in `inset` are of the width, also at the top and bottom | "looks like grid-decoration-inset-ref.html" (1) |
| `left` and `right` trade places in right-to-left text | "looks like grid-decoration-writing-modes-ref.html" (1) |
| The border is drawn outside the box | "looks like grid-decoration-boxes-ref.html" (13) |
| Decorations inherit nothing | "inherited properties come from the grid container, and other properties don’t" (8) |
| `width` applies | "looks like grid-decoration-ignored-properties-ref.html" (2) |
| `height` applies | "looks like grid-decoration-ignored-properties-ref.html" (2) |
| `min-width` and `min-height` apply | "looks like grid-decoration-ignored-properties-ref.html" (2) |
| `margin` applies | "looks like grid-decoration-ignored-properties-ref.html" (2) |
| `padding` applies | "looks like grid-decoration-ignored-properties-ref.html" (2) |
| `align-self` and `justify-self` apply | "looks like grid-decoration-ignored-properties-ref.html" (1) |
| `transform` applies | "looks like grid-decoration-ignored-properties-ref.html" (1) |
| `translate` applies | "looks like grid-decoration-ignored-properties-ref.html" (1) |
| `filter` applies | "looks like grid-decoration-ignored-properties-ref.html" (1) |
| `clip-path` applies | "looks like grid-decoration-ignored-properties-ref.html" (1) |
| `mask` applies | "looks like grid-decoration-ignored-properties-ref.html" (1) |
| `z-index` applies | "looks like grid-decoration-fragmentation-moved-ref.html" (4) |
| `box-shadow` doesn’t apply | "looks like grid-decoration-clip-ref.html" (3) |
| `outline` doesn’t apply | "rows, 4 then even: the arguments have the same specificity, so the later rule wins" (16) |
| `border-image` doesn’t apply | "looks like grid-decoration-properties-ref.html" (1) |
| `corner-shape` doesn’t apply | "looks like grid-decoration-properties-ref.html" (1) |
| `mix-blend-mode` doesn’t apply | "looks like grid-decoration-properties-ref.html" (1) |
| Transitions don’t run | "a transition, when another rule starts to match" (1) |
| Animations don’t run | "an animation on ::grid-row(2)" (5) |
| `display: contents` generates no box | "looks like grid-decoration-display-ref.html" (1) |
| `visibility` doesn’t apply | "inherited properties come from the grid container, and other properties don’t" (3) |
| A decoration of a hidden grid can’t be visible | "looks like grid-decoration-display-ref.html" (1) |
| Decorations are below the grid’s background | "looks like grid-decoration-alignment-ref.html" (10) |
| Decorations are above the items | "looks like grid-decoration-gap-rules-ref.html" (5) |
| Decorations are above items with a negative `z-index` | "looks like grid-decoration-gap-rules-ref.html" (2) |
| Decorations are above the gap decorations | "looks like grid-decoration-gap-rules-ref.html" (1) |
| A decorated grid is a stacking context | "looks like grid-decoration-paint-around-ref.html" (1) |
| Rows are below columns | "looks like grid-decoration-alignment-ref.html" (11) |
| Cells are painted first | "looks like grid-decoration-gap-rules-ref.html" (6) |
| Areas are painted first | "looks like grid-decoration-paint-groups-ref.html" (3) |
| Cells are above the areas | "looks like grid-decoration-paint-groups-ref.html" (2) |
| Areas are painted in the order of the rules | "looks like grid-decoration-area-boxes-ref.html" (1) |
| Areas are painted in the order of their names | "looks like grid-decoration-area-boxes-ref.html" (1) |
| Areas are painted column by column | "looks like grid-decoration-area-boxes-ref.html" (1) |
| Cells are painted column by column | "looks like grid-decoration-paint-tracks-ref.html" (1) |
| A higher number is painted first | "looks like grid-decoration-area-boxes-ref.html" (3) |
| `opacity` applies to all the decorations as one group | "an animation of inset and opacity" (5) |
| Outlines are above all the decorations | "looks like grid-decoration-clip-ref.html" (8) |
| Decorations are scrollable overflow | "looks like grid-decoration-clip-ref.html" (7) |
| Decorations are always clipped to the grid | "looks like grid-decoration-area-boxes-ref.html" (16) |
| Decorations don’t scroll with the contents | "looks like grid-decoration-scroll-ref.html" (1) |
| Decorations are hit | "the pointer hits the grid container, or what is under a decoration outside it" (2) |
| Each decoration is broken as a block of its own, not where the tracks are | "looks like grid-decoration-fragmentation-moved-ref.html" (2) |
| `box-decoration-break: clone` is ignored | "looks like grid-decoration-fragmentation-ref.html" (1) |
| Rows that an item pushes to the next column leave their decoration behind | "looks like grid-decoration-fragmentation-moved-ref.html" (1) |
| Grid lanes have decorations in both axes | "display: grid-lanes with columns: only the columns have decorations" (3) |
| In grid lanes, a track covers the padding | "looks like grid-decoration-lanes-ref.html" (1) |
| A pseudo-element can follow another | "invalid: ::grid-row(1)::before" (1) |
| `getComputedStyle()` takes `0n+2` for an integer | "getComputedStyle(grid, "::grid-row(0n+2)") is unknown" (1) |
| `getComputedStyle()` accepts one colon | "getComputedStyle(grid, ":grid-row(1)") is unknown" (1) |
| Cells inherit from their row | "a cell and an area don’t inherit from the row and column they are in" (2) |
| `backdrop-filter` applies | "looks like grid-decoration-ignored-properties-ref.html" (1) |

## Ambiguities and possible problems in the spec

Listed for the editor. The spec is unchanged, except for 1. None of these is asserted, except where it says so.

1. **`auto` and `span` as area names.** Settled: the spec now excludes them. `grid-area` can't name such an area.
2. **How the selectors serialize.** It isn't said whether `::grid-row(even)` stays `even` or becomes `2n`, as `:nth-child()` does, or how the slash is spaced. A subtest only checks that `selectorText` can be parsed again and matches the same rows.
3. **A row, area, or grid that isn't there.** `getComputedStyle(grid, "::grid-row(9)")` in a grid with 3 rows: initial styles, or nothing, as for an unknown pseudo-element? And "an unmatched one has initial styles" can't be right for
   inherited properties and custom properties, which come from the grid container.
4. **Cells in collapsed tracks.** The spec says that the collapsed track's pseudo-element has no box. It doesn't say so of the cells in it, or of an area that has only collapsed tracks.
5. **Boxes that `inset` or borders make impossible.** Insets that cross: is the size zero, and at which edge? Borders wider than the box: does the box grow, as an element's does? Also not said: whether `getComputedStyle()` returns
   computed or used values for `inset`, and what `width` and `height` are.
6. **Properties that the list leaves open.** "Only these properties apply", and `outline-offset`, `forced-color-adjust`, and `print-color-adjust` aren't in the list. Neither are `color`, `font-size`, `direction`, `writing-mode`, and `zoom`, which
   set what `currentcolor`, `em`, and `inset-inline` mean on the decoration itself. The tests only use inherited values of them.
7. **Painting order.** "A lower track number is painted first" gives no order for tracks before line 1, which have no number. Two areas with the same first cell have no order either.
8. **Grid lanes.** A track is "as long as the whole container's content in the other axis". If the container is taller than its content, or its content is aligned to the end, it isn't clear where the track starts and ends. Named areas match nothing,
   though the one axis can have named lines.
9. **Areas from lines.** `side-start` and `side-end` in only one axis: an item with `grid-area: side` is placed by them, but it isn't said whether there is an area. The same goes for `side-end` before `side-start`, and for an area `side` in
   `grid-template-areas` with a line `side-start` before it, where an item with `grid-area: side` starts at that line.
10. **Fragmentation.** When a break moves a row to the next page or column, it isn't said whether a grid column's decoration fills the space that is left, or where it ends. The test only checks rows there.
11. **Animations in script.** Whether `transitionend` and `animationstart` fire on the grid container with `pseudoElement: "::grid-row(2)"`, and whether `el.animate()` accepts such a `pseudoElement`, isn't said. A rule for `n` runs one animation for each
    row.
12. **Smaller questions.** `::before` or `::after` that is a grid container; `::slotted()` and `::part()` before these; buttons and fieldsets with `display: grid`; a grid with rows and no columns; contents that
    `content-visibility: hidden` skips; and a limit on the number of boxes, for a rule such as `::grid-cell(n / n)` in a very large grid.
