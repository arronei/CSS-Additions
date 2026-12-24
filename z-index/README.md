# Relative stacking

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, and an update of an older one. It adds values to `z-index`, and leaves the parts that
CSS Positioned Layout would need to define as notes. Includes a polyfill.

---

`z-index` is a number, and a number doesn't say what it is above. Pages end up with `z-index: 9999`, then
`2147483647`. This proposal lets a box say what it means.

```css
.toast   { z-index: top-most; }
.shadow  { z-index: bottom-most; }
.card    { anchor-name: --card; }
.badge   { z-index: stack(--card, 1); }
.caption { z-index: stack(--card, -2); }
```

- **`top-most` and `bottom-most`** are above or below every other box in the *same stacking context*. They aren't the
  top layer: a modal that has to beat the whole page belongs in a `dialog` or a popover.
- **`stack(name, n)`** takes the stack level of another element and adds `n` (1 if left out). A positive `n` is above
  the element, a negative one below it, and 0 is its level. The result is an ordinary integer, so painting order and
  stacking contexts work as they do now.
- **The other element is named with an `anchor-name`**, with its tree scoping and `anchor-scope`, and `anchor` means the
  box's own anchor, so `z-index: stack(anchor)` keeps a tooltip over its trigger. The element isn't made an anchor.
- **If the other element is in a different stacking context,** the box is compared with its ancestor in the shared one.
  If there is none, or the references form a cycle, the value is `auto`.

## What changed from the first draft

The first draft was `top-most | bottom-most | <element-reference> <integer>`, with
`element( [<id-selector> | <identifier>] || <integer> )`.

- **`element()` is taken.** CSS Images 4 uses it for an image of an element, and GCPM for running elements, and those two
  already conflict.
- **Dashed names replace ids**, so a component can refer to its own parts, and the name is tree-scoped.
- **The sign of the integer is still the direction**, now in one `stack()` function. A later version of this draft had
  `above()` and `below()`; one function is one name, and also allows 0.
- **Other stacking contexts, cycles, and the top layer are now defined.**
- **Related:** anchor-based z-index is [csswg-drafts#9816](https://github.com/w3c/csswg-drafts/issues/9816), and named
  stacking contexts are [csswg-drafts#9108](https://github.com/w3c/csswg-drafts/issues/9108).

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A polyfill, [z-index.js](polyfill/z-index.js); the [Polyfill demo](polyfill/demo.html); self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=z-index), and the [patch file](patch/z-index.patch). |

## Polyfill

```html
<script src="z-index.js"></script>
<style>
  .card  { anchor-name: --card; }
  .badge { position: absolute; z-index: stack(--card, 1); }
  .toast { position: fixed; z-index: top-most; }
</style>
```

Browsers drop these values, so the polyfill rewrites them in `<style>` elements, same-origin or CORS `<link>` style
sheets, and `style` attributes, to `z-index: var(--zr-level, <marker>)` and a `--zr-spec` custom property that keeps the
original. It finds each box's stack level by the spec's rules, using computed styles and `anchor-name`, and sets it in
`--zr-level`. Painting is the browser's own. It reruns when the DOM, a class, or a style attribute changes, and does
nothing in a browser that supports the values. `RelativeStacking.update()` runs it by hand.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`z-index/polyfill/demo.html` (the Polyfill demo) or `z-index/demo/` (the Native demo, no polyfill, for a browser that
implements the values).

To run the polyfill's own tests, from the repository's root:

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom z-index/polyfill/test.html | grep -E "PASS|FAIL"
```

All 12 tests pass in Chrome 158.

Limits:

- It reads every element on each change, which is slow on a big page.
- A change it can't see, such as a `:hover` rule that adds a `transform`, isn't noticed until `RelativeStacking.update()`.
- Names are looked up in the whole document, so shadow trees and `anchor-scope` aren't followed.
- `stack(anchor)` uses `position-anchor`, or the `popovertarget` button for a popover, and no other implicit anchor.
- Style sheets in shadow roots, `@import`ed sheets, and constructed style sheets aren't read.
- A box with `z-index: auto` counts as level 0 as a reference, but not in the range `top-most` and `bottom-most` look at.

The conformance tests found these too. Each is listed in [expected-failures.json](polyfill/expected-failures.json), and
[tests/REQUIREMENTS.md](tests/REQUIREMENTS.md) says which subtests fail and why. "Limit of script" means a script can't
do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong.

- **The values aren't in CSSOM** (limit of script). The browser's parser drops them, so `el.style`,
  `getComputedStyle()`, `CSS.supports()`, `@supports`, and style rules don't know them, and the computed value is the
  integer the polyfill writes. Keyframes and transitions of `z-index` don't know them either.
- **Boxes that share a level paint in tree order** (limit of script). The spec paints `top-most` boxes last, and
  `bottom-most` boxes first, within a level that clamping made them share; a script can't change that order without
  moving elements.
- **Levels are found in a later animation frame** (polyfill gap). Script that runs while the page is parsed, or that
  changes a style and looks at once, sees the old order. The polyfill could find them synchronously in its mutation
  observer's callback.
- **A change of level transitions** (polyfill gap). The level is written into `z-index`, so with
  `transition: z-index` a box that moves because another box's level changed is animated.
- **Only elements before the box are found** (polyfill bug). The spec lets the named element come later in tree order.
  A cycle always has a reference to a later element, so the polyfill never sees a cycle: the box whose reference is
  later is `auto`, and the others get levels from it, where the spec makes every box in the cycle `auto`. (Its cycle
  check would be wrong too if it found later elements: the box where the cycle is found would count as 0, and every box
  in the cycle would get a level.)
- **Elements that generate no box are still found** (polyfill bug): `display: none`, `display: contents`, and contents
  skipped by `content-visibility` should make the value `auto`.
- **A reference into the top layer isn't `auto`** (polyfill bug). An open popover is compared by its place in the tree.
- **Levels are clamped to ±2147483647** (polyfill bug), not to the browser's range: Chromium's least integer is
  −2147483648.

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
