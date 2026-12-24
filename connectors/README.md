# CSS Connectors

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, and its names and details will change. It depends on two features that are new
themselves, `border-shape` and anchor positioning. It lives here so the idea has a definition to react to.

---

Anchor positioning can put a box beside another box, but can't draw the line between them. Flow charts, organization charts, and callouts
all measure both boxes in script and redraw an SVG. This proposal adds a shape that runs from one named element to another:

```css
.edge {
  --route: connector(--draft, --review, elbow round 8px);
  position: absolute;
  inset: 0;
  border: 2px solid gray;
  border-shape: var(--route);
}
.arrow { /* on an element after the line */
  --route: connector(--draft, --review, elbow round 8px);
  position: absolute; width: 10px; height: 10px; background: gray;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
  offset-path: var(--route); offset-distance: 100%; offset-anchor: right;
}
```

- **It's a shape, not a drawing property.** `border-shape` strokes it with the border's color, width, and style, and `offset-path` moves an
  arrowhead or a dot along the same line.
- **Three routes:** `straight`, `elbow`, and `curve`, with a radius for corners and a gap at each end.
- **The sides are automatic** unless they're named, so the line goes from the sides that face each other.
- **The line follows its ends** when they move, scroll, or are animated.
- **It doesn't go around things.** Finding a way between other boxes is left to the author.
- **Related work:** [csswg-drafts#9271](https://github.com/w3c/csswg-drafts/issues/9271) proposes a `::tether` pseudo-element, which
  could use this shape.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A polyfill, [connectors.js](polyfill/connectors.js); the [Polyfill demo](polyfill/demo.html), with a flow chart, boxes to drag, and a dot that travels along a line; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/connector-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=connectors), and the [patch file](patch/connectors.patch). |

## Polyfill

```html
<script src="connectors.js"></script>
```

Browsers drop a property whose shape they don't know, so the polyfill moves the value to a custom property and points the real property at
another one. In each frame it finds both anchors, works out the route, and, if it changed, sets that second property to the same line as a
`path()`. It needs a browser with `border-shape`, `offset-path`, and anchor positioning.

The polyfill does nothing in a browser that supports the feature. To run its own tests, from the repository's root:

```sh
node tools/run-polyfill-tests.mjs connectors
```

All 8 tests pass in Chrome 159.

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill connectors`. 241 of
their 348 subtests pass. The other 107 are in [expected-failures.json](polyfill/expected-failures.json), and
[tests/REQUIREMENTS.md](tests/REQUIREMENTS.md#polyfill-expected-failures) says why each one fails.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`connectors/polyfill/demo.html` (the Polyfill demo) or `connectors/demo/` (the Native demo, no polyfill, for a browser that implements
the feature).

Differences from the spec. A "gap" isn't done, and a "bug" is wrong.

1. Gap: lines follow a change, a scroll, or an animation at the next frame, so one frame late.
2. Gap: an element and its pseudo-elements share one path for each property, and the names are resolved for the element. So an arrowhead on a pseudo-element of a positioned line works, as in the Polyfill demo, and in the spec it wouldn't. A
   pseudo-element that isn't absolutely positioned is moved too.
3. Gap: on a pseudo-element, only `offset-path` works.
4. Bug: the element's background is painted in the area that the path would enclose, its shadow is that of the path, and `overflow: hidden` clips its contents to the path. Leave them out.
5. Gap: Chrome 159 draws the line solid whatever the `border-style` is.
6. Bug: an element that isn't absolutely positioned is drawn with its normal border, and isn't clipped away.
7. Bug: anchors are measured by their bounding rectangles in the viewport. In a chart that is rotated, scaled, or zoomed, or has a scrollbar at the left, and for fixed boxes in a page that
   is scrolled, the line is in the wrong place.
8. Whether an anchor is acceptable is decided by document order. Containing blocks and `content-visibility` aren't considered, and `anchor-scope` only counts for an anchor in the scope (bugs), and neither is the top layer (gap).
9. Gap: pseudo-elements aren't found as anchors.
10. Bug: a line from a center ignores the gap at the other end when it takes its direction, and gaps that leave nothing between two sides turn the line around.
11. Gap: a reference box after `connector()`, and `connector()` in the `offset` shorthand, aren't supported.
12. Gap: properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `getComputedStyle()`, `CSS.supports()`, animations between two `connector()` values, shadow trees, `@import`ed
    sheets, and constructed style sheets don't work.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
