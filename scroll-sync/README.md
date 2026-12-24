# Scroll synchronization

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, with a spec, tests, and a polyfill. It is the CSS version of the
[`scrollsync` attribute](https://github.com/arronei/HTML-Additions/tree/main/scrollsync-attribute) in HTML-Additions,
written so the two can be compared. They differ in how a group is written, and in what lines a group up apart from a
scroll. See
[Compared with the HTML attribute](#compared-with-the-html-attribute).

Try it: [Native demo (no polyfill)](demo/), for a browser that implements the proposal, or
[Polyfill demo](polyfill/demo.html), for any browser. [tests/REQUIREMENTS.md](tests/REQUIREMENTS.md) lists what the
spec requires, how each requirement is tested, and the choices that could go the other way.

---

Pages that show two versions of the same content side by side, such as a diff, a translation, or an editor and its
preview, want the panes to scroll together. Today that takes `scroll` event listeners, which are a frame late in
browsers that scroll on a separate thread, have to stop the panes copying each other back, and fight smooth scrolling
and snapping. This proposal adds properties that put scroll containers in a group that the browser scrolls together,
in the same frame.

```css
/* A side-by-side diff: both panes keep the same offset, down and sideways */
.diff pre { overflow: auto; scroll-sync: --diff; }

/* Stacked on a narrow screen, they scroll on their own */
@media (width < 40em) { .diff pre { scroll-sync: none; } }

/* An editor and its longer preview: the same proportion of the scroll range, vertically only */
.editor, .preview { scroll-sync: --doc block proportional; }

/* A frozen header row and first column: the cells are in one group per axis */
.col-head { overflow: hidden; scroll-sync: --cols inline; }
.row-head { overflow: hidden; scroll-sync: --rows block; }
.cells    { overflow: auto;   scroll-sync: --cols inline, --rows block; }

/* Many diffs on one page, each in its own group */
.file-diff { scroll-sync-scope: --diff; }
```

## Syntax

| Property | Value | Initial |
| --- | --- | --- |
| `scroll-sync-name` | `none \| <dashed-ident>#` | `none` |
| `scroll-sync-axis` | `[ block \| inline \| x \| y \| both ]#` | `both` |
| `scroll-sync-mode` | `[ offset \| proportional ]#` | `offset` |
| `scroll-sync` | `none \| [ <dashed-ident> [ block \| inline \| x \| y \| both ]? [ offset \| proportional ]? ]#` | shorthand |
| `scroll-sync-scope` | `none \| all \| <dashed-ident>#` | `none` |

- **`scroll-sync-name`** names the groups. Its list coordinates `scroll-sync-axis` and `scroll-sync-mode`, as
  `scroll-timeline-name` does. Names are tree-scoped, as anchor names are.
- **`scroll-sync-axis`** says which axes each name covers. The keywords are those of `scroll-snap-type`. Each axis of
  an element is in at most one group: if two names cover the same axis, the later one wins.
- **`scroll-sync-mode`**: `offset` keeps the same distance from the start, and `proportional` the same proportion of
  the scroll range. Two members use `proportional` only if both are.
- **`scroll-sync-scope`** keeps names inside a subtree, as `anchor-scope` does, so repeated components can reuse one.
- **The root element's** values apply to the viewport, as `scroll-snap-type`'s do.
- None of the properties is inherited, and all animate discretely.

## Behavior notes

- **Same frame.** The browser moves the group while the source is scrolled, so no frame shows them out of step, and
  script never sees a scroll that has moved only part of the group.
- **Only the axes that moved** are copied. A pane that follows stops at its own end.
- **One position for the group.** A pane that is stopped at its end remembers how far the group has gone. Turning the
  wheel over it, either way, moves the group by that distance, so the longer pane doesn't jump back to meet it. The page
  scrolls once the whole group is at its end.
- **Targets** fire `scroll` events, ignore their own `scroll-behavior`, and aren't snapped. Snapping the source works,
  and the targets follow it.
- **Style changes**, such as a media query, take effect at the next frame. A pane that joins a group is moved to the
  group's position. When a whole group forms at once, the others move to the pane that was scrolled last.
- **Layout changes.** When a pane's content grows or shrinks, the pane that was scrolled last stays still, and the
  others line up with it again.
- **Scroll anchoring** is off in synced panes, and only the pane that was scrolled last snaps.
- **Sticky first.** Inside one scroll container, `position: sticky` already freezes a header. This is for content that
  has to be in separate scroll containers.
- **Accessibility:** each pane is its own scroll container, so each needs an accessible name. A group adds no motion
  of its own.
- **Privacy:** nothing new is exposed.

## Compared with the HTML attribute

The [`scrollsync` attribute spec](https://arronei.github.io/HTML-Additions/scrollsync-attribute/spec/) is the same
idea written in HTML: `<div scrollsync="diff">` around the panes, and `name="diff"` on each. Scrolling a pane does the
same in both, and so does one pane joining a group. The two differ on purpose in what else moves a group:

| | This proposal | `scrollsync` |
| --- | --- | --- |
| A pane's content changes size | The group lines up again with the pane scrolled last | Nothing moves until the next scroll, unless a pane has to scroll back |
| A whole group forms at once | The others move to the pane scrolled last | Each pane stays where it is |
| Scroll anchoring | Off in synced panes | On, and the others follow |
| A pane stopped at its end | Remembers how far the group has gone | The others jump to it when it is scrolled |

The [spec's comparison](https://arronei.github.io/CSS-Additions/scroll-sync/spec/#comparison) has the full tables, with
the reason for each difference. In how a group is written, CSS can:

- turn syncing off in a media or container query, for example when the panes stack;
- put one element in a different group on each axis, for a frozen header row and column;
- use `x` and `y` as well as `block` and `inline`;
- keep a component's names inside its shadow tree, and join a pane to a page group with `::part()`.

The argument for HTML is that which panes belong together is about the content, like `name` on radio buttons.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. [images/](spec/images/) holds its figures, which [screenshots.mjs](spec/screenshots.mjs) takes from the demo. |
| [demo/](demo/) | Native demo (no polyfill): checks each behavior in a browser that implements the proposal, by script where script can see it and by eye where it can't. |
| [polyfill/](polyfill/) | The polyfill, [scroll-sync.js](polyfill/scroll-sync.js), and [where it differs from the spec](polyfill/README.md); the polyfill demo with a diff, repeated diffs, an editor and preview, and a frozen header row and column, [demo.html](polyfill/demo.html); and self-checking tests, [test.html](polyfill/test.html). |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps them to the spec. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=scroll-sync), and the [patch file](patch/scroll-sync.patch). |

## Polyfill

```html
<script src="scroll-sync.js"></script>
<style>
  .diff pre { overflow: auto; scroll-sync: --diff; }
</style>
```

Browsers drop these properties, so the polyfill rewrites them in `<style>` elements, same-origin or CORS `<link>`
style sheets, and `style` attributes, to custom properties it registers as not inherited: `--scroll-sync-name`,
`--scroll-sync-axis`, `--scroll-sync-mode`, and `--scroll-sync-scope`. It expands the `scroll-sync` shorthand into the
three longhands, and drops invalid declarations, as CSS does. It reads the computed values to find each element's
groups, and copies scroll positions by the spec's algorithm when a `scroll` event fires. It finds the groups' members
again when the DOM, a class, or a style attribute changes, and when the window is resized, so media queries work. It
does nothing in a browser that supports `scroll-sync-name`. `ScrollSync.update()` runs it by hand.

To try the demo or run the tests, open `polyfill/demo.html` or `polyfill/test.html`. They don't fetch anything, so a
file URL works. All 13 tests pass in Chrome.

Limits:

- It moves the group when the `scroll` event fires, at the next frame. In browsers that scroll on a separate thread,
  the other panes are drawn a frame behind, and right after `a.scrollTop = 100` the rest of the group hasn't moved.
  This is the main reason for the proposal.
- It lines a group up again after a join or a layout change when it next looks at the page (a DOM change, a resize, or
  `ScrollSync.update()`), not at every frame.
- It can't tell what caused a scroll, so it treats a scroll within 200 milliseconds of a wheel, touch, or key event as a
  scroll by a distance.
- The wheel over a pane that is stopped at its end doesn't move the longer panes on. The page scrolls instead.
- A pane that follows still snaps if it has `scroll-snap-type`, and scroll anchoring stays on in synced panes.
- Style sheets in shadow roots aren't read, and panes in shadow trees aren't found, so `::part()` doesn't join a
  group. `scroll-sync-scope` follows the DOM tree, not the flat tree.
- A change it can't see, such as a `:hover` rule that changes a name, isn't noticed until `ScrollSync.update()`.
- It reads every element's style on each change, which is slow on a big page.
- A `scroll` event doesn't say which axes moved, so it compares each pane with the offsets it saw last. The first time
  it sees a pane, an axis counts as moved if it isn't at its start.
- `@import`ed sheets and constructed style sheets aren't read.

[polyfill/README.md](polyfill/README.md#where-the-polyfill-differs-from-the-spec) has the full list, with the
conformance tests that fail for each: 100 of 244.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

To regenerate the spec's images after changing the demo, run `node spec/screenshots.mjs` from this folder. It needs
Node 22 or later and Chrome or Edge, and it prints each image's size for the `width` and `height` attributes in
`index.bs`.

## Next steps

- Decide between this and the HTML attribute, or both, with the attribute as a presentational hint.
- Settle the spec's other [open issues](https://arronei.github.io/CSS-Additions/scroll-sync/spec/#open-issues).

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
