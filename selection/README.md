# Selection behavior

**Stage 0: Proposal.** [What the stages mean](../process/)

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
| `atomic` | holds the element whole or not at all, like one character. Its ends go to the element's nearer edge, a double-click selects just the element, and the keyboard moves over it in one step. It has no effect on an `input` or a `textarea`. |
| `skip` | that started outside the element leaves it out, as if it weren't rendered. One that started inside it holds it as usual. |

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
- **Editable content.** In an editor, `atomic` keeps the caret and typed text out of a unit, and deleting or
  typing over any part of a unit removes all of it. Editors do this today with `contenteditable=false`. `skip` has no effect there, so deleting a selection can't remove content the
  user didn't see selected.
- **Related:** `user-select` in [CSS UI 4](https://drafts.csswg.org/css-ui-4/#content-selection),
  [csswg-drafts#13838](https://github.com/w3c/csswg-drafts/issues/13838) on `user-select: none` used as copy
  protection, and WebKit's [2012 `atomic` proposal](https://lists.w3.org/Archives/Public/www-style/2012Jul/0541.html).

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks, checks after your drag, double-click, or paste, and checks by eye. |
| [polyfill/](polyfill/) | A polyfill, [selection.js](polyfill/selection.js); the [Polyfill demo](polyfill/demo.html), with units, an article, code, tags, and an editor; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, and a [manual test](tests/selection-copy-manual.html) for what script can't see, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=selection), and the [patch file](patch/selection.patch). |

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
  browsers already leave out of the highlight, the copied and dragged data, and `toString()`. The mark comes off at
  `pointerdown` in the element, so a selection can still start inside it, and the old selection is dropped, since a
  press on it would otherwise drag it. A drag that ends over a skipped element puts the focus at its nearer edge.
- **`atomic`:** after each selection change, an end inside a unit moves to the unit's nearer edge, or past it in the
  direction the keyboard moved. A double-click in a unit selects the unit, and a drag after a double-click takes a
  unit as one word. In editable content, deleting into a unit deletes all of it, as one step that undo puts back.

`SelectionBehavior.update()` re-reads the style sheets and applies the spec to the selection now.
`SelectionBehavior.refresh({ input, clicks, target, dragged, from })` applies it as if the user had made the selection
that way, for tests, which can't send trusted input.

To run the tests, from the repository's root:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom selection/polyfill/test.html | grep -E "PASS|FAIL"
```

All 17 tests pass in Chrome 158. In the demo, drags, double-clicks, the keyboard, and Backspace were also tried
by hand in Chrome 156.

Limits:

- It rescans every element after a change to the DOM, which is slow on a big page.
- Selections made with a pointer or keyboard are corrected after the browser has made them, so a highlight can flash
  across a unit for a frame.
- Selections made by script are corrected at the next `selectionchange`, so `toString()` straight after
  `setBaseAndExtent()` is out of date until then, or until `SelectionBehavior.update()`. An end that script puts
  inside a unit is moved to the nearer edge, where the spec keeps the range and holds the whole unit.
- A press on a link, button, or other control in a skipped element keeps the old selection, which the control may act
  on, and the selection's highlight takes in the element until the press ends.
- Style sheets in shadow roots, `@import`ed sheets, and constructed style sheets aren't read.
- Copy, drag, and `toString()` of a `skip` element rely on `user-select: none`, so a browser that copies it anyway does.
  A skipped block can leave an extra blank line in the copied text, and a skipped phrase an extra space. An editing host
  inside a skipped element, and the text of a skipped `textarea`, aren't left out.
- The nearer edge of a unit is by half of its characters, not half of its box, so it's wrong for a unit with padding,
  with characters of different widths, or whose direction isn't that of the text around it.
- There is no word boundary at the edge of a unit or a skipped element that touches other text, so moving by word takes
  both, and a double-click can too. Extending backwards by word over a skipped element gets stuck, and extending by
  character takes a press that changes nothing.
- Moving by line into a unit or a skipped element goes past it, not to its nearer edge, and `modify()` doesn't move over a
  unit in one step.
- A drag that stays inside a unit selects nothing. A triple-click stops at a skipped element in the paragraph.
- A drag that starts just after a skipped element and goes back over it holds the element. Shift and a click in a skipped
  element drops the selection.
- `atomic` moves the ends of a selection in an element with `user-select: all` too.
- Text typed just after a unit in an editor goes into the unit.
- Script doesn't see the property: not in `CSS.supports()`, `style`, computed styles, or animations. The mark on a
  skipped element is a `data-selection-skipped` attribute in the page's DOM.

With `--polyfill`, 71 of the 170 conformance subtests fail for these reasons.
[tests/REQUIREMENTS.md](tests/REQUIREMENTS.md) says which, and labels each one a polyfill gap (a script could do it) or a
polyfill bug (it's wrong). None is a limit of script.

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
