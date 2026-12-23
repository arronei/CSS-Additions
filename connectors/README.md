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
.edge::after { /* an arrowhead */
  content: ""; position: absolute; width: 10px; height: 10px; background: gray;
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
| [polyfill/](polyfill/) | A polyfill, [connectors.js](polyfill/connectors.js); the [Polyfill demo](polyfill/demo.html), with a flow chart, boxes to drag, and a dot that travels along a line; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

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

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill connectors`. 45 of
their 70 subtests pass. The other 25 are in [expected-failures.json](polyfill/expected-failures.json): 24 are in the
parsing test, which needs the real feature, and the other is among the limits below.

Limits:

- Lines follow a scroll or an animation one frame late.
- An element and its pseudo-elements share one path for each property. That's enough for an arrowhead on its own line.
- On a pseudo-element, only `offset-path` works.
- The element's background is painted in the area that the path would enclose. Leave the background out.
- Chrome 159 draws the line solid whatever the `border-style` is.
- Anchors are measured by their bounding rectangles, and ones that are broken over columns or pages aren't handled.
- Properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `CSS.supports()`, shadow trees, `@import`ed
  sheets, and constructed style sheets don't work.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
