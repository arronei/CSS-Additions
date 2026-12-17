# `visibility: visually-hidden`

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft. The idea has been raised before, as a `display` value
([csswg-drafts #560](https://github.com/w3c/csswg-drafts/issues/560), closed in 2025 after accessibility experts
argued against standardizing the pattern) and as a `content-visibility` value
([csswg-drafts #9579](https://github.com/w3c/csswg-drafts/issues/9579), open). Read both before citing this as new.
It is the CSS companion to HTML-Additions' [`hidden="visually"`](https://github.com/arronei/HTML-Additions/tree/main/hidden-visually).

---

CSS has no way to hide something from sight only. `display: none`, `visibility: hidden`, and
`content-visibility: hidden` all hide it from screen readers too, so sites copy a `.visually-hidden` class of six
declarations, any of which an unrelated author rule can undo. This proposal adds one value that does the whole job:

```css
.visually-hidden:not(:focus-within) {
  visibility: visually-hidden;
}
```

- **Hidden from sight, not from assistive technology.** Nothing of the box is painted and it can't be hit, but it
  stays in the accessibility tree, is rendered to speech, and stays focusable and in the tab order.
- **It takes up no space.** The outermost visually hidden element computes to `position: absolute`, so it sits where
  it would have been, at its natural size, without moving anything. It adds no scrollbars. Its width is its
  max-content width, so the space left at that spot doesn't squeeze it to one word per line.
- **Table parts stay table parts.** A visually hidden cell, row, or caption keeps its place in the table, with its
  contents taken out of the flow, so a hidden header still names its column for assistive technology.
- **Focus stays findable.** The browser should draw its own focus indicator at a visually hidden box that has
  keyboard focus. Revealing the content with `:focus-within` is still better.
- **Descendants can't show themselves.** `visibility: visible` inside it stays hidden, as with `force-hidden`.
  `visibility: hidden` inside it still hides from everyone.
- **Only `visibility` undoes it.** Author rules that set `position`, `width`, or `overflow` can't show the content by
  accident, which is the weakness of the class it replaces.
- **Text behaves as with the class.** `innerText`, selection, and copy include it. Find-in-page doesn't match it.
  The hidden text is exposed with spaces around it, so "Read more" and a hidden "about pricing" don't run together.
- **Other APIs.** `checkVisibility()` returns true unless it is asked about `visibility`. Intersection Observer sees
  the box. A visually hidden `iframe` still runs and is exposed to assistive technology.
- **Not included:** a reveal-on-focus keyword. `:focus-within` already does that.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | [visually-hidden.js](polyfill/visually-hidden.js) and a [demo](polyfill/demo.html), and a self-checking [test page](polyfill/test.html). |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

## Polyfill

Browsers drop the unknown value, so the polyfill rewrites the page's CSS text first: each
`visibility: visually-hidden` becomes the declarations of the `.visually-hidden` class. It rewrites `<style>` elements
and `style` attributes in place, including ones added later, and replaces same-origin `<link>` style sheets with a
rewritten `<style>` at the same spot.

```html
<script src="visually-hidden.js"></script>
<style>
  .visually-hidden { visibility: visually-hidden; }
</style>
```

Where it differs from the spec:

1. **Author rules still win.** It uses the class, so rules that set `position`, `width`, `height`, `overflow`,
   `clip-path`, or `white-space` on the element still undo it.
2. **The box is 1px**, not its natural size, and `getComputedStyle()` reports `visibility: visible`.
3. **Find-in-page still matches** the text.
4. **Style sheets.** Constructed style sheets, `@import`, cross-origin sheets, and `el.style.visibility` aren't read.

To try the demo, serve this folder over HTTP (for example `python -m http.server`) and open `polyfill/demo.html`. To
run the tests, open `polyfill/test.html` the same way.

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
