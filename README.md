# CSS Additions

Ideas for new CSS features. Each one has a spec, a polyfill and demo you can try in today's browsers, and tests. Many
also have an experimental Chromium patch, so you can build a browser with the feature built in.

> These proposals are general ideas and musings from many years of working on the web platform and its browsers. In that
> time I have seen features shipped with poor or inadequate decisions, and some areas of the platform that never got the
> love or growth I think they deserve. My ideas may fall short too: they may have compatibility problems, or raise
> security, privacy, accessibility, or other concerns I have not thought of. They are here to start or continue a
> conversation about making the web better for users and developers alike. Please treat the specs, polyfills, demos,
> tests, and patches as exploratory work, the beginning of a future design. I hope some of them spark the right
> conversations and the right implementations in the future.

## Try a proposal

Every proposal in the table below has its own folder, and there are two ways to try one:

- **With the polyfill, in the browser you have.** The **Details** column links to the proposal's spec, polyfill, demo,
  and tests. Start with the demo. The polyfill's page says how to use it in a page of your own, and the
  tests' page says what each test checks and how to run it.
- **With the patch, in a Chromium you build.** [Daily patches](daily-patch/) says how the patches are made and
  how to build one. Where there is a patch, the **Patch** column links to what you need:
  - **Info**: what the patch implements, what it leaves out, and how to apply, build, and turn it on.
  - **Diff**: its changes to Chromium, side by side.
  - **Demo**: a demo that uses only the browser's own support, with no polyfill. Not every patch has one yet.
  - **Results**: which tests and checks have run, and how they went.
  - **Download**: the `.patch` file.

### Patches are provided as is

The patches are experiments, written and updated by [Project Incubator](https://arronei.github.io/project-incubator/).
**They come with no guarantee that they build, work correctly, or are secure.** Some are published before they have been
built or tested, and some are behind the current spec. The table says where each patch stands, and "last verified" only
means it was tested on the Chromium revision shown, not that it is free of bugs. Use them in a separate test build, not
in the browser you rely on or in a product.

If a patch breaks, that is useful to know too: please [open an issue](https://github.com/arronei/CSS-Additions/issues).

## Stages

Proposals move through three [stages](process/): 0, Proposal; 1, Under consideration by a standards group; and 2,
Complete. Proposals that stop are moved to stage -1, Shelved.

## Stage 0: Proposal

Written up here, with a spec, a polyfill, a demo, and tests. No standards group is considering them yet.

| Proposal | What it adds | Details | Patch |
| --- | --- | --- | --- |
| [Date and time media queries](date-media-queries/) | Media features that test the current date and time: `(date >= "2026-09-09")`, `(time >= "18:00")`, `(weekday: saturday)`, `(month: 11) and (22 <= day <= 28)`, and `calendar(hebrew, (month: M07))`, which evaluates them in another calendar. A range of month-days or times can wrap: `("--12-20" <= date <= "--01-05")`. Includes a polyfill.<br><br>Chromium patch last verified 2026-12-18 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 7 of 7 tests pass. | [Spec](date-media-queries/spec/) · [Polyfill](date-media-queries/polyfill/) · [Demo](date-media-queries/polyfill/demo.html) · [Tests](date-media-queries/tests/) | [Info](date-media-queries/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=date-media-queries) · [Demo](date-media-queries/demo/)<br>[Results](date-media-queries/patch/RESULTS.md) · <a href="date-media-queries/patch/date-media-queries.patch" download>Download</a> |
| [Moon phase, season, and holiday media queries](astronomy-holiday-media-queries/) | Media features that follow astronomy and a function that names a holiday, built on date and time media queries: `(moon-phase: full-moon)`, `(season: winter)`, with the hemisphere taken from the time zone, and `holiday(us, thanksgiving)` from a registry. Kept apart from the date features because they need an ephemeris and a registry that someone maintains. Includes a polyfill. | [Spec](astronomy-holiday-media-queries/spec/) · [Polyfill](astronomy-holiday-media-queries/polyfill/) · [Demo](astronomy-holiday-media-queries/polyfill/demo.html) · [Tests](astronomy-holiday-media-queries/tests/) |  |
| [System media queries](system-media-queries/) | Nine proposals for media features about the user's system, each with a detailed privacy analysis, built on a shared privacy protections spec: `(prefers-reduced-power: reduce)`, `(network: offline)`, `(connection: metered)`, `(window-focus: inactive)`, `(screen-capture: active)`, `(keyboard: physical)`, `(virtual-keyboard: visible)`, accessibility settings such as `(prefers-button-shapes: show)`, regional preferences such as `(hour-cycle: h23)`, `(platform: macos)`, and `(form-factor: tv)`.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [A spec, polyfill, demo, and tests for each](system-media-queries/) | [Info](system-media-queries/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=system-media-queries)<br>[Results](system-media-queries/patch/RESULTS.md) · <a href="system-media-queries/patch/system-media-queries.patch" download>Download</a> |
| [External queries](external-queries/) | Style rules that ask a web API or a JavaScript module a yes-or-no question and style the page by the answer: `@api --moon-phase url("https://moon.example/phase");`, `@script --moon-calc url("/queries/moon.js");`, `@param(--moon-phase, "full") { … }`, `@param-error(--moon-phase, 404) { … }`, and `if(param(--store-open): …)`. Includes a polyfill.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [Spec](external-queries/spec/) · [Polyfill](external-queries/polyfill/) · [Demo](external-queries/polyfill/demo.html) · [Tests](external-queries/tests/) | [Info](external-queries/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=external-queries)<br>[Results](external-queries/patch/RESULTS.md) · <a href="external-queries/patch/external-queries.patch" download>Download</a> |
| [Copying truncated text](truncated-text-copy/) | Makes the `text-overflow: ellipsis` marker selectable and adds a context-menu command, "copy with hidden text", that copies the selection plus the text the ellipsis hides. Ordinary copy is unchanged. Includes a polyfill.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [Spec](truncated-text-copy/spec/) · [Polyfill](truncated-text-copy/polyfill/) · [Demo](truncated-text-copy/polyfill/demo.html) · [Tests](truncated-text-copy/tests/) | [Info](truncated-text-copy/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=truncated-text-copy) · [Demo](truncated-text-copy/demo/)<br>[Results](truncated-text-copy/patch/RESULTS.md) · <a href="truncated-text-copy/patch/truncated-text-copy.patch" download>Download</a> |
| [`::tooltip` pseudo-element](tooltip-pseudo/) | Styles the tooltip a browser shows for `title`, following the CSS Working Group's 2023 resolution: `::tooltip { background: #1d1d1f; border-radius: .4em; transition: opacity .3s; @starting-style { opacity: 0; } }`. The browser keeps the trigger, text, and placement. Defines the property list from csswg-drafts #9447, `TooltipText` and `TooltipBackground` system colors, and the accessibility behavior a styled tooltip must keep. Includes a polyfill.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [Spec](tooltip-pseudo/spec/) · [Polyfill](tooltip-pseudo/polyfill/) · [Demo](tooltip-pseudo/polyfill/demo.html) · [Tests](tooltip-pseudo/tests/) | [Info](tooltip-pseudo/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=tooltip-pseudo) · [Demo](tooltip-pseudo/demo/)<br>[Results](tooltip-pseudo/patch/RESULTS.md) · <a href="tooltip-pseudo/patch/tooltip-pseudo.patch" download>Download</a> |
| [Tooltip templates](tooltip-template/) | A `tooltip-template` property for `::tooltip`: `::tooltip { tooltip-template: #bubble; }` copies a `<template>` into the tooltip and puts the tooltip's text in its `<slot>`, so a tooltip can have an arrow, an icon, or a header. The template carries its own styles, and is inert and presentation-only. Includes a polyfill.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [Spec](tooltip-template/spec/) · [Polyfill](tooltip-template/polyfill/) · [Demo](tooltip-template/polyfill/demo.html) · [Tests](tooltip-template/tests/) | [Info](tooltip-template/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=tooltip-template) · [Demo](tooltip-template/demo/)<br>[Results](tooltip-template/patch/RESULTS.md) · <a href="tooltip-template/patch/tooltip-template.patch" download>Download</a> |
| [Anchoring to the pointer](pointer-anchor/) | A `pointer` value for `position-anchor` that anchors a box to where the pointer was when the box was displayed, and keeps it there: `#menu { position-anchor: pointer; position-area: bottom span-right; }`. The point is recorded once, so nothing is laid out again as the pointer moves. A box opened from the keyboard or by assistive technology uses its implicit anchor element. Includes a polyfill.<br><br>Chromium patch last verified 2026-12-18 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 7 of 7 tests pass. | [Spec](pointer-anchor/spec/) · [Polyfill](pointer-anchor/#polyfill) · [Demo](pointer-anchor/polyfill/demo.html) · [Tests](pointer-anchor/tests/) | [Info](pointer-anchor/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=pointer-anchor) · [Demo](pointer-anchor/demo/)<br>[Results](pointer-anchor/patch/RESULTS.md) · <a href="pointer-anchor/patch/pointer-anchor.patch" download>Download</a> |
| [Selection behavior](selection/) | A `selection` property that says what a selection holds, next to `user-select`, which says where it can start and end: `.order-number { selection: atomic; }` makes an element one unit that a selection holds whole or not at all, like one character, and `article aside { selection: skip; }` leaves an element out of selections that pass over it while a selection started inside it still works. What is highlighted is what is copied. Includes a polyfill.<br><br>Chromium patch last verified 2026-12-18 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 7 of 7 tests pass. | [Spec](selection/spec/) · [Polyfill](selection/#polyfill) · [Demo](selection/polyfill/demo.html) · [Tests](selection/tests/) | [Info](selection/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=selection) · [Demo](selection/demo/)<br>[Results](selection/patch/RESULTS.md) · <a href="selection/patch/selection.patch" download>Download</a> |
| [Relative stacking](z-index/) | New `z-index` values that say what a box is above instead of how big its number is: `.toast { z-index: top-most; }` is above everything in its stacking context, and `.badge { z-index: stack(--card, 1); }` is one level above the element named `--card`, using `anchor-name` (a negative number is below). Replaces an earlier draft that used `element()`, which CSS Images and GCPM already use. Includes a polyfill.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [Spec](z-index/spec/) · [Polyfill](z-index/#polyfill) · [Demo](z-index/polyfill/demo.html) · [Tests](z-index/tests/) | [Info](z-index/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=z-index) · [Demo](z-index/demo/)<br>[Results](z-index/patch/RESULTS.md) · <a href="z-index/patch/z-index.patch" download>Download</a> |
| [Outline radius](outline-radius/) | An `outline-radius` property that gives an outline its own corner radii: `.card:focus-visible { outline: 2px solid; outline-radius: 12px; }`. Today an outline can only follow `border-radius`, and an `<img>`, `<video>`, or `<input>` can't have a pseudo-element to draw a ring instead. `auto` is the initial value and changes nothing. Reopens the CSS Working Group's 2014 resolution against the property. Includes a polyfill for focus rings.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 8 of 8 tests pass. | [Spec](outline-radius/spec/) · [Polyfill](outline-radius/#polyfill) · [Demo](outline-radius/polyfill/demo.html) · [Tests](outline-radius/tests/) | [Info](outline-radius/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=outline-radius) · [Demo](outline-radius/demo/)<br>[Results](outline-radius/patch/RESULTS.md) · <a href="outline-radius/patch/outline-radius.patch" download>Download</a> |
| [Image fallback](image-fallback/) | A `::fallback` pseudo-element for what a browser draws when an `<img>` fails: `img:broken::fallback { content: "Photo unavailable: " attr(alt); }`. Builds on the `:broken` pseudo-class the CSS Working Group resolved to add in csswg-drafts #7467, and adds the styleable part that issue doesn't cover. Includes a polyfill.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 2 of 2 tests pass. | [Spec](image-fallback/spec/) · [Polyfill](image-fallback/#polyfill) · [Demo](image-fallback/polyfill/demo.html) · [Tests](image-fallback/tests/) | [Info](image-fallback/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=image-fallback) · [Demo](image-fallback/demo/)<br>[Results](image-fallback/patch/RESULTS.md) · <a href="image-fallback/patch/image-fallback.patch" download>Download</a> |
| [Scroll synchronization](scroll-sync/) | Properties that make scroll containers scroll together, in the same frame, like the two panes of a side-by-side diff: `.diff pre { scroll-sync: --diff; }`. `scroll-sync-axis` puts an element in one group per axis, for a frozen header row and column, `scroll-sync-mode: proportional` keeps the same proportion of the scroll range, and `scroll-sync-scope` lets repeated components reuse a name. The CSS version of the [`scrollsync` attribute](https://github.com/arronei/HTML-Additions/tree/main/scrollsync-attribute) in HTML-Additions, with a comparison of the two. Includes a polyfill.<br><br>Chromium patch written 2026-12-17, not built or tested yet. | [Spec](scroll-sync/spec/) · [Polyfill](scroll-sync/#polyfill) · [Demo](scroll-sync/polyfill/demo.html) · [Tests](scroll-sync/tests/) | [Info](scroll-sync/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=scroll-sync)<br>[Results](scroll-sync/patch/RESULTS.md) · <a href="scroll-sync/patch/scroll-sync.patch" download>Download</a> |
| [Native picker size](native-picker-size/) | Sets the width of the browser's own drop-down list for a `<select>`, without `appearance: base-select`: `select::picker(select native) { max-inline-size: anchor-size(self-inline); }`. `::picker(select native)` is a pseudo-element of its own, separate from `::picker(select)`, so a style sheet written for base appearance never resizes a native picker by accident. The browser keeps the picker's position and its limits, and long options wrap. Includes a polyfill, which stands in a `base-select` picker for the native one.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 3 of 3 tests pass. | [Spec](native-picker-size/spec/) · [Polyfill](native-picker-size/#polyfill) · [Demo](native-picker-size/polyfill/demo.html) · [Tests](native-picker-size/tests/) | [Info](native-picker-size/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=native-picker-size) · [Demo](native-picker-size/demo/)<br>[Results](native-picker-size/patch/RESULTS.md) · <a href="native-picker-size/patch/native-picker-size.patch" download>Download</a> |
| [Image rendering filters](image-rendering/) | New `image-rendering` values that name the filter used to scale an image, and define its result exactly: `.sprite { image-rendering: box; }` averages when shrinking and keeps square pixels when enlarging, and `.gallery img { image-rendering: lanczos in srgb-linear; }` shrinks photos in linear light, which keeps fine detail from darkening. The filters are `nearest-neighbor`, `box`, `bilinear`, `bicubic` (Catmull-Rom), and `lanczos`. A filter keyword rules out super resolution and sharpening, so the image shows only its own pixels. The existing values stay hints. Answers csswg-drafts #6252 and #4195. Includes a polyfill for `<img>`.<br><br>Chromium patch last verified 2026-12-18 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 17 of 17 tests pass. | [Spec](image-rendering/spec/) · [Polyfill](image-rendering/#polyfill) · [Demo](image-rendering/polyfill/demo.html) · [Tests](image-rendering/tests/) | [Info](image-rendering/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=image-rendering)<br>[Results](image-rendering/patch/RESULTS.md) · <a href="image-rendering/patch/image-rendering.patch" download>Download</a> |
| [Visually hidden](visibility-visually-hidden/) | A `visually-hidden` value for `visibility` that hides an element from sight but not from assistive technology, in one declaration: `.visually-hidden:not(:focus-within) { visibility: visually-hidden; }`. The box isn't painted and can't be hit, takes up no space, and stays in the accessibility tree and the tab order. Descendants can't show themselves with `visibility: visible`, and only a rule that sets `visibility` can undo it, unlike the copied `.sr-only` class. The CSS form of the [`hidden="visually"` attribute](https://github.com/arronei/HTML-Additions/tree/main/hidden-visually) in HTML-Additions. Includes a polyfill.<br><br>Chromium patch last verified 2026-12-17 on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044): 6 of 6 tests pass. | [Spec](visibility-visually-hidden/spec/) · [Polyfill](visibility-visually-hidden/#polyfill) · [Demo](visibility-visually-hidden/polyfill/demo.html) · [Tests](visibility-visually-hidden/tests/) | [Info](visibility-visually-hidden/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=visibility-visually-hidden) · [Demo](visibility-visually-hidden/demo/)<br>[Results](visibility-visually-hidden/patch/RESULTS.md) · <a href="visibility-visually-hidden/patch/visibility-visually-hidden.patch" download>Download</a> |
| [Event state](event-state/) | Two properties that remember what the user did, so attribute selectors can style it: `.photo { event-attribute: data-zoomed; event-fire: toggle click, clear keydown(Escape); }` adds and removes `data-zoomed` on the element. Changes happen when an event is dispatched, never while styles are computed, so there is no cycle. Only `data-*` attributes can be changed, and the events are a short list that can't reveal what the user types. Compares itself with the `state-trigger` property proposed in csswg-drafts #13579. Includes a polyfill.<br><br>Chromium patch written 2026-12-24, not built or tested yet. | [Spec](event-state/spec/) · [Polyfill](event-state/#polyfill) · [Demo](event-state/polyfill/demo.html) · [Tests](event-state/tests/) | [Info](event-state/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=event-state) · [Demo](event-state/demo/)<br>[Results](event-state/patch/RESULTS.md) · <a href="event-state/patch/event-state.patch" download>Download</a> |
| [Fit priority](fit-priority/) | Lets a flex container hide the items that don't fit, least important first, instead of letting them overflow: `.toolbar { overflow-items: hide; }` with `.print { fit-priority: 1; }`, `.save { fit-priority: always; }`, and `.more { fit-priority: when-hidden; }` for a "More" button that shows only when something is hidden. `@container fit-state(hidden-items >= 2)` lets a menu list exactly what went. Follows up csswg-drafts #4199 and #4519. Includes a polyfill.<br><br>Still being drafted, so it has no Chromium patch yet. | [Spec](fit-priority/spec/) · [Polyfill](fit-priority/#polyfill) · [Demo](fit-priority/polyfill/demo.html) · [Tests](fit-priority/tests/) |  |
| [Hit area](hit-area/) | A `hit-area` property that makes the area where an element reacts to the pointer larger than its box, with no change to layout or paint: `.icon-button { hit-area: at-least 44px; }` or `.splitter { hit-area: outset(0 12px); }`. The extra area only takes hits from the element's ancestors, so it never covers a neighbor, and where two areas meet the nearer element wins. Follows up csswg-drafts #4708. Includes a polyfill.<br><br>Still being drafted, so it has no Chromium patch yet. | [Spec](hit-area/spec/) · [Polyfill](hit-area/#polyfill) · [Demo](hit-area/polyfill/demo.html) · [Tests](hit-area/tests/) |  |
| [Grid decoration](grid-decoration/) | Pseudo-elements that paint the rows, columns, cells, and named areas of a grid: `.products::grid-row(even) { background: #f4f4f6; }` and `.page::grid-area(sidebar) { border-radius: 12px; inset: -8px; }`. They sit behind the items and never affect placement or sizing. `from-end` counts from the last row, including implicit ones. Follows up csswg-drafts #499. Includes a polyfill.<br><br>Still being drafted, so it has no Chromium patch yet. | [Spec](grid-decoration/spec/) · [Polyfill](grid-decoration/#polyfill) · [Demo](grid-decoration/polyfill/demo.html) · [Tests](grid-decoration/tests/) |  |
| [Connectors](connectors/) | A `connector()` shape that is a line from one anchor to another: `.edge { border: 2px solid gray; border-shape: connector(--draft, --review, elbow round 8px); }`. The line is straight, curved, or made of right angles, and follows its ends when they move. In `offset-path`, the same shape puts an arrowhead or a moving dot on the line. Related to csswg-drafts #9271. Includes a polyfill.<br><br>Still being drafted, so it has no Chromium patch yet. | [Spec](connectors/spec/) · [Polyfill](connectors/#polyfill) · [Demo](connectors/polyfill/demo.html) · [Tests](connectors/tests/) |  |
| [Position obstacles](obstacles/) | A `position-avoid` property that names what an anchored box shouldn't cover: `.tip { position-area: top; position-try-fallbacks: flip-block, right; position-avoid: --toolbar; }`. A position that overlaps an obstacle fails as one that overflows does. Every element with the name counts, so the labels on a map can avoid each other. Includes a polyfill.<br><br>Still being drafted, so it has no Chromium patch yet.<br><br>Chromium patch written 2026-12-24, not built or tested yet. | [Spec](obstacles/spec/) · [Polyfill](obstacles/#polyfill) · [Demo](obstacles/polyfill/demo.html) · [Tests](obstacles/tests/) | [Info](obstacles/patch/) · [Diff](https://arronei.github.io/CSS-Additions/diff/?patch=obstacles) · [Demo](obstacles/demo/)<br>[Results](obstacles/patch/RESULTS.md) · <a href="obstacles/patch/obstacles.patch" download>Download</a> |
| [Line count queries](line-count-queries/) | A container query for how many lines of text there are: `@container line-count(lines > 3) { .description button { display: block; } }` shows a "Show more" button only when text is cut off. Lines are counted without the query's own styles, so the answer can't change its own question and nothing flickers. Includes a polyfill.<br><br>Still being drafted, so it has no Chromium patch yet. | [Spec](line-count-queries/spec/) · [Polyfill](line-count-queries/#polyfill) · [Demo](line-count-queries/polyfill/demo.html) · [Tests](line-count-queries/tests/) |  |
| [Note presentations](note-presentations/) | Two `float` values that choose how a footnote is shown, without changing the markup: `@media (min-width: 60em) { note { float: sidenote; } }` puts each note in the margin beside its line, and `note { float: popover; }` hides it until the reader activates its mark. In print, footnotes go to the foot of the page. They apply to the `note` element, which is an HTML proposal, so the polyfill carries its own copy of one. Moved here from HTML-Additions. | [Spec](note-presentations/spec/) · [Polyfill](note-presentations/polyfill/) · [Demo](note-presentations/polyfill/demo.html) · [Tests](note-presentations/tests/) |  |

Specs are written in [Bikeshed](https://speced.github.io/bikeshed/). To build one:

```sh
pip install bikeshed
bikeshed spec <proposal>/spec/index.bs <proposal>/spec/index.html
```

## Tests

Each proposal's `tests/` folder holds conformance tests for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. They're written in [web-platform-tests](https://web-platform-tests.org/) format, so
they can move into WPT as they are:

- `*.https.html` tests need a secure context.
- `*-manual.html` tests are run by a person, and say on the page what to do and what should happen.
- Tests that use `testdriver.js` send trusted input, such as pointer moves and key presses.
- `external-queries/tests/support/answer.py` is a [wptserve](https://web-platform-tests.org/tools/wptserve/docs/)
  handler that answers external queries and records the requests it gets.
- `support/media-queries.js` has helpers shared by the media query tests.

To run them, put this repository inside a WPT checkout, start its server, and open a test:

```sh
git clone https://github.com/web-platform-tests/wpt
git clone https://github.com/arronei/CSS-Additions wpt/css-additions
cd wpt
./wpt make-hosts-file | sudo tee -a /etc/hosts
./wpt serve
# then open http://web-platform.test:8000/css-additions/<proposal>/tests/<test>.html
```

Or run them in a browser with `./wpt run <browser> css-additions/`.

Manual tests need no WPT server: open one from this site, or from a local copy, and follow what it says.

### Running the tests without WPT

`tools/run-tests.mjs` runs every automated test in headless Chrome without a WPT checkout. It serves the repository
with a small stand-in for the WPT server, which has pinned copies of the WPT files the tests use, and answers
`answer.py` itself. It needs Node 22 or later and Chrome or Chromium.

```sh
node tools/run-tests.mjs                     # the browser alone; set CHROME to a build with the features
node tools/run-tests.mjs --polyfill          # with each proposal's polyfill, against its polyfill/expected-failures.json
node tools/run-tests.mjs --baseline          # in a stock browser: which subtests pass without the feature
node tools/run-tests.mjs system-media-queries/keyboard   # one proposal, or a file
```

Set `CHROME` to the browser's path and `CHROME_ARGS` to extra arguments, such as `--no-sandbox`. Manual tests are
skipped. [tools/README.md](tools/README.md#run-testsmjs) says more.

### Polyfill tests

Each polyfill has its own page of self-checking tests, `polyfill/test.html`. Open one in a browser, or run them all
in headless Chrome:

```sh
node tools/run-polyfill-tests.mjs
```

[tools/](tools/) says more. These tests, and a build of every spec, run on each push.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.