# CSS Hit Area

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, and its names and details will change. No specification defines hit testing in full,
so this one describes a step that is added after it. It lives here so the idea has a definition to react to.

---

A 16px icon can look right and still be hard to hit. Padding makes it bigger and moves everything around it, and an oversized
`::after` covers the link beside it. This proposal separates the size an element reacts to from the size it looks:

```css
.icon-button { hit-area: at-least 44px; }
.splitter { hit-area: outset(0 12px); }
```

- **Two ways to say how big:** `at-least`, a minimum width and height around the middle of the box, and `outset()`, an amount to add on
  each side. The area is never smaller than the box.
- **It never covers a neighbor.** The extra area only takes hits that would have gone to one of the element's ancestors. Any other
  element, and an ancestor's own text, keeps its clicks.
- **Where two areas meet, the nearer element wins.**
- **Everything about the pointer follows:** clicks, `:hover`, `cursor`, `touch-action`, drops, and `elementFromPoint()`.
- **Nothing else changes:** no layout, no paint, no scrollable overflow.
- **Related work:** [csswg-drafts#4708](https://github.com/w3c/csswg-drafts/issues/4708) asks for this, for the target sizes in
  [WCAG 2.2](https://www.w3.org/TR/WCAG22/#target-size-minimum).

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A polyfill, [hit-area.js](polyfill/hit-area.js); the [Polyfill demo](polyfill/demo.html), with a small button, two neighbors, and a splitter 1px wide; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

## Polyfill

```html
<script src="hit-area.js"></script>
```

The polyfill splits `hit-area` into two registered custom properties, so the browser resolves the lengths. Listeners on the window see
each pointer event first, and if the event is in an extended area, they stop it and dispatch a copy on that element. `:hover` and
`:active` in the page's style sheets are rewritten to also match attributes that the polyfill sets, and
`document.elementFromPoint()` is replaced.

The polyfill does nothing in a browser that supports the feature. To run its own tests, from the repository's root:

```sh
node tools/run-polyfill-tests.mjs hit-area
```

All 8 tests pass in Chrome 159.

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill hit-area`. 32 of
their 43 subtests pass. The other 11 are in [expected-failures.json](polyfill/expected-failures.json): 10 are in the
parsing test, which needs the real feature, and the other is among the limits below.

Limits:

- The events it dispatches have `isTrusted: false`. A click still activates buttons and links.
- `pointerenter`, `pointerover`, and similar events aren't sent, and neither are touch events. `touch-action` doesn't apply in the area.
- `clip-path` on ancestors and shadow trees aren't taken into account.
- When two elements are equally near, the later one in the document wins, even if `z-index` says otherwise.
- `var()` works for a length, but not for the whole value.
- Properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `CSS.supports()`, shadow trees, `@import`ed
  sheets, and constructed style sheets don't work.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
