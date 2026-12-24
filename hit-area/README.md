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
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A polyfill, [hit-area.js](polyfill/hit-area.js); the [Polyfill demo](polyfill/demo.html), with a small button, two neighbors, and a splitter 1px wide; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/hit-area-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=hit-area), and the [patch file](patch/hit-area.patch). |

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

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill hit-area`. 152 of
their 291 subtests pass. The other 139 are in [expected-failures.json](polyfill/expected-failures.json), and
[tests/REQUIREMENTS.md](tests/REQUIREMENTS.md#polyfill-expected-failures) says why each one fails.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`hit-area/polyfill/demo.html` (the Polyfill demo) or `hit-area/demo/` (the Native demo, no polyfill, for a browser that implements
the feature).

Differences from the spec. A "gap" isn't done, and a "bug" is wrong.

1. Gap: the events it dispatches have `isTrusted: false`. A click still activates buttons and links.
2. Gap: `pointerenter`, `pointerover`, and similar events aren't sent, and neither are wheel, drag, and touch events. The first event of a touch, or at a new place, is probably a limit of script. `touch-action` doesn't apply in the area.
   `:hover` and `:active` work in style sheets only, not in `matches()`.
3. Gap: `clip-path`, `contain: paint`, `overflow-clip-margin`, and rounded corners of ancestors, and shadow trees, aren't taken into account. With slots, an element can take a hit
   that isn't its own.
4. Gap: when two elements are equally near, the later one in the document wins, even if `z-index` says otherwise.
5. Gap: `var()` works for a length, but not for the whole value.
6. Gap: properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `getComputedStyle()`, `el.animate()`, `transition: hit-area`,
   `CSS.supports()`, shadow trees, `@import`ed sheets, and constructed style sheets don't work.
7. Gap: a change applies at the next frame, not at once.
8. Bug: `overflow` on any ancestor clips both axes, at its border edge, so the area covers borders and scrollbars. It also clips positioned elements that it
   shouldn't, and `overflow` on the body clips at the body.
9. Bug: the border box itself isn't left out of the area, so a part of the box that its `clip-path` or an ancestor's background hides is hit.
10. With transforms, the area is found from the rectangle around the element on the screen, not in the element's own coordinate system (a bug), and the `zoom` property doesn't scale the lengths (a gap).

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
