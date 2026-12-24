# Anchoring to the pointer

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft. It adds one value to CSS Anchor Positioning, and leaves the parts that HTML and
Pointer Events would need to define as notes. It lives here so the idea has a definition to react to.

---

A context menu, a tooltip, or a card often belongs where the user clicked, tapped, or rested the pointer, not next to
an element. Today a page uses script to move a hidden anchor element to the pointer before it opens the popover. This
proposal adds `position-anchor: pointer`, which anchors a box to where the pointer was when the box was displayed.

```css
#file-menu {
  position-anchor: pointer;
  position-area: bottom span-right;
  position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
  margin: 2px;
}
```

```js
files.addEventListener("contextmenu", event => {
  event.preventDefault();
  fileMenu.showPopover({ source: event.target.closest("li") });
});
```

- **The point is recorded once**, when the box starts being displayed. That is the anchor recalculation point,
  when anchor positioning already measures its anchors. The box doesn't follow the pointer afterwards, and nothing is
  laid out again when the pointer moves.
- **The anchor is a box with no size** at that point, in the positioned box's containing block. `position-area`,
  `anchor()`, `anchor-center`, and position fallbacks all work with it. `anchor-size()` uses its fallback value.
- **Changing position fallbacks keeps the point**, so a menu that flips near the edge of the window doesn't jump to
  where the pointer is now.
- **The box stays with its containing block.** A popover stays in place in the window, like a native context menu.
  An absolutely positioned box in scrolled content scrolls with that content.
- **The point belongs to the action that opened the box.** A menu opened by a click appears where the click was, even
  if the page waited a moment and the pointer drifted. A tap gives its point too, though a finger rests nowhere
  afterwards. With no action to go by, such as a card shown by a timer, the point is where the mouse or pen rests.
- **No pointer, no point.** If the box wasn't opened with the pointer (from the keyboard, by assistive technology,
  or by voice control), it uses its implicit anchor element, as `auto` does. In the example above, a menu opened with
  the Menu key appears below the list item.
- **Nothing new is exposed.** The point comes only from pointer events fired at the same document, with the same
  coordinates the page could already read. A pointer over a frame or outside the window gives no point.
- **Related work:** anchoring that *follows* the pointer is [csswg-drafts#8639](https://github.com/w3c/csswg-drafts/issues/8639),
  and anchoring a context menu to the point that opened it was [open-ui#427](https://github.com/openui/open-ui/issues/427).
  This proposal is the second one, and leaves room for the first.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A polyfill, [pointer-anchor.js](polyfill/pointer-anchor.js); the [Polyfill demo](polyfill/demo.html), with a context menu, a scrolling map, and a chart; a shorter demo that doubles as a manual test, [index.html](polyfill/index.html); self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks, checks that wait for a click or a key press, and checks by eye. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=pointer-anchor), and the [patch file](patch/pointer-anchor.patch). |

## Polyfill

```html
<script src="pointer-anchor.js"></script>
<style>
  #file-menu { position-anchor: pointer; position-area: bottom span-right; }
</style>
```

Browsers drop `position-anchor: pointer` as an unknown value, so the polyfill rewrites it in the page's `<style>`
elements, same-origin or CORS `<link>` style sheets, and `style` attributes, to an anchor name the cascade keeps.
When a box with that name starts being displayed, the polyfill records the point: it puts an anchor element with no
size at the point of the click or tap that opened the box (or, with no such action, where the mouse or pen rests), just before the box, so it has the box's containing block, and sets the box's
`position-anchor` to it, inline. Popovers and dialogs get their point when they are shown, from the `beforetoggle`
event. Other boxes get it when a change to the DOM displays them, from a `MutationObserver`. A box that wasn't opened
with the pointer gets `position-anchor: auto`, so it uses its implicit anchor element. Everything else, such as
`position-area`, `anchor()`, fallbacks, and scrolling, is the browser's own anchor positioning. The polyfill does
nothing in a browser that supports `position-anchor: pointer`, or one without anchor positioning.

`PointerAnchor.update()` re-reads the style sheets and checks every element, for a box shown without a change to the
DOM. `PointerAnchor.record(box, at)` records the point for one box now; `at` is optional, and is an event or a point
`{ x, y }`, as the spec's suggested `showPopover({ at })` would take. `PointerAnchor.pretend({ x, y })` and
`PointerAnchor.pretendLater(point, now)` stand in for pointer input in tests, which can't fire trusted events.

To try the demos, serve this folder over HTTP (for example `python -m http.server`) and open `polyfill/demo.html` (the
Polyfill demo) or `polyfill/index.html`; `demo/` is the Native demo (no polyfill), for a browser that implements the
value. To run the polyfill's own tests, from the repository's root:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom pointer-anchor/polyfill/test.html | grep -E "PASS|FAIL"
```

All 13 tests pass in Chrome 158.

The conformance tests in [tests/](tests/) also run against the polyfill: `node tools/run-tests.mjs --polyfill
pointer-anchor`. 33 of their 77 subtests pass; the other 44 are in
[expected-failures.json](polyfill/expected-failures.json), and [tests/REQUIREMENTS.md](tests/REQUIREMENTS.md) says which
subtests fail and why. Each limit below is labelled: "limit of script" means a script can't do it, "polyfill gap" that
it could but doesn't, and "polyfill bug" that it does something wrong.

Limits:

- It needs native anchor positioning. (Limit of script.)
- Whether an action is still current is a guess: the same 50 milliseconds, or while the window has transient
  activation. The spec ties it to the event being dispatched. (Polyfill gap.)
- A box that is shown again by a `display` transition, with no change to the DOM, keeps its old point. (Polyfill gap.)
- A box shown by a selector such as `:hover`, with no change to the DOM, isn't noticed until `PointerAnchor.update()`.
  (Polyfill gap.)
- Style sheets in shadow roots, `@import`ed sheets, and constructed style sheets aren't read. (Polyfill gap.)
- The anchor element is a sibling just before the box, so a selector such as `+` or `:nth-child()` can see it. (Limit of
  script.)
- `anchor-size()` resolves to 0 and not to its fallback, as the spec asks. (Polyfill gap.)
- A containing block that is scaled or rotated puts the point in the wrong place. (Polyfill bug.)
- The point is recorded in a microtask, after `beforetoggle` or from a `MutationObserver`, so a box measured in the same
  task as `showPopover()`, or whose `position-anchor` changes to `pointer` while it is displayed, has no point yet.
  (Polyfill gap.)
- A box whose containing block changes to a different box keeps its old point. (Polyfill gap.)
- A containing block whose transform can't be inverted, such as `scale(0)`, still gives the box a point. (Polyfill bug.)
- The value isn't in CSSOM: `el.style`, `getComputedStyle()`, `CSS.supports()`, and style rules see the anchor name
  the polyfill writes, not `pointer`. (Limit of script.)
- `position-anchor: match-parent` works only where the browser supports it; Chrome 158 doesn't, and the polyfill
  doesn't rewrite it. (Polyfill gap.)
- A frame gets a point only if it loads the polyfill too. (Limit of script.)

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
