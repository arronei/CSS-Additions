# Anchoring to the pointer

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
| [polyfill/](polyfill/) | A polyfill, [pointer-anchor.js](polyfill/pointer-anchor.js), and a demo page that doubles as a manual test, [index.html](polyfill/index.html). |

## Polyfill

Browsers drop `position-anchor: pointer` as an unknown value, so the polyfill reads a custom property. Write both, so
the rule keeps working when browsers support the value:

```html
<script src="pointer-anchor.js"></script>
<style>
  #file-menu {
    position-anchor: pointer;
    --position-anchor: pointer;
    position-area: bottom span-right;
  }
</style>
```

For each box with `--position-anchor: pointer`, the polyfill puts an anchor element with no size at the pointer and
sets the box's `position-anchor` to it, inline. Popovers and dialogs get their point when they are shown, from the
`beforetoggle` event. Other boxes get it when they start being rendered, from a `ResizeObserver`, which runs before
paint. A box that wasn't opened with the pointer gets `position-anchor: auto`. The polyfill does nothing in a browser
that supports `position-anchor: pointer`, or one without anchor positioning.

To try the demo, serve this folder over HTTP (for example `python -m http.server`) and open `polyfill/index.html`.

Limits:

- It needs native anchor positioning.
- Set `--position-anchor` in a style sheet. The polyfill doesn't watch inline style changes, and doesn't look inside
  shadow roots.
- The anchor element goes first in the box's containing block (first in `body` for a fixed box). A selector such as
  `:first-child` on that element's children can see it.
- `anchor-size()` resolves to 0 and not to its fallback, as the spec asks.
- A containing block that is scaled or rotated puts the point in the wrong place.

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
