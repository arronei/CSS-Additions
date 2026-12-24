# CSS Position Obstacles

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, and its names and details will change. It changes one step of the position fallback
algorithm in CSS Anchor Positioning, which is still changing. It lives here so the idea has a definition to react to.

---

An anchored box tries a list of positions and takes the first that fits in its containing block. A tooltip that covers the button the user is
about to press fits perfectly well. This proposal lets the box name what it shouldn't cover:

```css
.toolbar { anchor-name: --toolbar; }

.tip {
  position-anchor: --field;
  position-area: top;
  position-try-fallbacks: flip-block, right, left;
  position-avoid: --toolbar;
}
```

- **A position that covers an obstacle fails,** just as one that overflows does, and the next one is tried.
- **Every element with the name counts,** so boxes with one name can avoid each other: `.label { anchor-name: --label; position-avoid: --label; }`.
  The earlier one stays, and the later one moves.
- **Obstacles are laid out first,** by the rule that anchors already follow, so there is no cycle and no second pass.
- **If nothing is free,** the box takes the position with the smallest overlap. Staying in the containing block always matters more.
- **The box stays put** when an obstacle goes away, so it doesn't jump back and forth.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A polyfill, [obstacles.js](polyfill/obstacles.js); the [Polyfill demo](polyfill/demo.html), with a tip that keeps off a toolbar you can drag, and a map whose labels keep off each other; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/position-avoid-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=obstacles), and the [patch file](patch/obstacles.patch). |

## Polyfill

```html
<script src="obstacles.js"></script>
```

The polyfill renames the property to a registered custom property. While a box collides with an obstacle, the polyfill applies its
`position-try-fallbacks` one at a time in the `style` attribute. The browser says whether each one overflows, by way of a fallback that is only
used then, and the polyfill compares rectangles for the rest. It needs a browser with anchor positioning.

The polyfill does nothing in a browser that supports the feature. To run its own tests, from the repository's root:

```sh
node tools/run-polyfill-tests.mjs obstacles
```

All 7 tests pass in Chrome 159.

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill obstacles`. 121 of
their 163 subtests pass. The other 42 are in [expected-failures.json](polyfill/expected-failures.json);
[REQUIREMENTS.md](tests/REQUIREMENTS.md#polyfill-expected-failures) says why each one fails.

Limits:

- `flip-block` and the other flips change `position-area` only. They don't mirror `inset`, margins, or alignment. (Gap)
- `position-try-order` is ignored while a box collides. (Gap)
- A box follows an obstacle one frame late. (Gap)
- Whether an element is laid out before the box is decided by document order. The top layer isn't considered (gap), and neither are the
  containing blocks of the two elements or `content-visibility` (bug).
- `anchor-scope` counts around the obstacle, not around the box. (Bug)
- Only `overflow` clips an obstacle, not `clip-path` or paint containment. (Gap)
- A box with `overflow` clips obstacles on both axes, even when it is `visible` on one, or when the obstacle is positioned outside it,
  and it clips at its border edge, not its padding edge. (Bug)
- A `transform` on the box itself changes what it collides with. (Bug)
- An obstacle in another scroll container is where it is drawn, which the spec leaves open.
- Pseudo-elements aren't obstacles, and can't avoid any. (Gap)
- Properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `getComputedStyle()`, `CSS.supports()`,
  animations, shadow trees, `@import`ed sheets, and constructed style sheets don't work. (Gap)

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
