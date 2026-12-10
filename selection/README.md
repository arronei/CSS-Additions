# Selection behavior

## Disclaimer

This proposal is an early draft. It adds one property next to `user-select` in CSS UI, and leaves the parts that
the Selection API, Clipboard APIs, and Editing would need to define as notes. It lives here so the idea has a
definition to react to.

---

A selection is everything between two points, taken one character at a time. That splits things that are one thing,
such as an order number or a mention, and picks up things that aren't part of the text, such as a photo, an aside,
or the line numbers of a code sample. This proposal adds a `selection` property that says what a selection holds.

```css
.order-number, .mention, kbd { selection: atomic; }
article aside, article figure, .share-buttons { selection: skip; }
pre .line-number { selection: skip; }
```

| Value | A selection… |
| --- | --- |
| `individual` (initial) | holds any part of the element, as today. |
| `atomic` | holds the element whole or not at all, like one character. Its ends go to the element's nearer edge, a double-click selects just the element, and the keyboard moves over it in one step. |
| `skip` | that started outside the element leaves it out. One that started inside it holds it as usual. |

- **Two questions, two properties.** `user-select` says where a selection can start and end. `selection` says what it
  holds. They combine: `user-select: contain` with `selection: skip` is an island, and `user-select: none` with
  `selection: skip` is never selected, with the same copy in every browser.
- **`atomic` isn't `user-select: all`.** `all` grows the selection over the whole element as soon as any of it is
  selected, so a drag jumps. `atomic` uses the nearer edge, the way an image or a letter does. WebKit proposed an
  `atomic` value for this reason in 2012.
- **`skip` isn't copy protection.** It leaves content out of selections that pass over it, not out of reach: the user
  can still select a caption or a line number by starting inside it. `user-select: none` doesn't allow that.
- **What is highlighted is what is copied.** Painting, copy, cut, drag, `toString()`, share, and search all use the
  same selected content. The range itself, and `getRangeAt()`, are unchanged.
- **Editable content.** In an editor, `atomic` keeps the caret out of a unit and deletes it whole, which editors do
  today with `contenteditable=false`. `skip` has no effect there, so deleting a selection can't remove content the
  user didn't see selected.
- **Related:** `user-select` in [CSS UI 4](https://drafts.csswg.org/css-ui-4/#content-selection),
  [csswg-drafts#13838](https://github.com/w3c/csswg-drafts/issues/13838) on `user-select: none` used as copy
  protection, and WebKit's [2012 `atomic` proposal](https://lists.w3.org/Archives/Public/www-style/2012Jul/0541.html).

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A polyfill, [selection.js](polyfill/selection.js); a demo, [demo.html](polyfill/demo.html); and self-checking tests, [test.html](polyfill/test.html). |

## Polyfill

```html
<script src="selection.js"></script>
<style>
  .order-number, .mention { selection: atomic; }
  article aside { selection: skip; }
</style>
```

Browsers drop `selection`, so the polyfill rewrites it in `<style>` elements, same-origin or CORS `<link>` style sheets,
and `style` attributes, to a registered, non-inherited custom property, and lets the cascade work out each element's
value.

- **`skip`:** while a selection is anchored outside a skipped element, the element gets `user-select: none`, which
  browsers already leave out of the highlight, the copy, and `toString()`. The mark comes off at `pointerdown` in the
  element, so a selection can still start inside it.
- **`atomic`:** after each selection change, an end inside a unit moves to the unit's nearer edge, or past it in the
  direction the keyboard moved. A double-click in a unit selects the unit. In editable content, deleting into a unit
  deletes all of it.

`SelectionBehavior.update()` re-reads the style sheets and the selection. `SelectionBehavior.refresh({ input, clicks,
target, from })` applies the spec to the current selection as if the user made it, for tests, which can't send
trusted input.

To run the tests, from the repository's root:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom selection/polyfill/test.html | grep -E "PASS|FAIL"
```

All 13 tests pass in Chrome 158.

Limits:

- It rescans every element after a change to the DOM, which is slow on a big page.
- Selections made with a pointer or keyboard are corrected after the browser has made them, so a highlight can flash
  across a unit for a frame.
- Style sheets in shadow roots, `@import`ed sheets, and constructed style sheets aren't read.
- Copy, drag, and `toString()` of a `skip` element rely on `user-select: none`, so a browser that copies it anyway does.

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
