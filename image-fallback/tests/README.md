# The `::fallback` pseudo-element: tests

Conformance tests for the [image fallback spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/test.html). These are in [web-platform-tests](https://web-platform-tests.org/) format, so
they run from a WPT server or this repository's runner: [Running the tests](../../#tests) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable. Whether a failed image is drawn as the spec says is measured in
  [Ahem](https://web-platform-tests.org/writing-tests/ahem.html), where every glyph is a square, so the width of a
  failed image says what its `::fallback` drew; what is painted is checked by reftests.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards (malformed forms of the selector stay invalid). Every other subtest fails
  without the feature, so a pass means the browser does what the spec says: each assertion that something isn't
  generated, doesn't apply, or doesn't change first checks, in the same subtest, that a failed image generates
  `::fallback` and that a rule for it is drawn. If another subtest passes in a browser without the feature, that
  subtest is broken: `node tools/run-tests.mjs --baseline image-fallback`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 70 of the 82 subtests fail, as
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists; the 12 that pass are the 7 guards and 5
  checks of sized images. Each failure is labelled in REQUIREMENTS.md: a **limit of script** (impossible in JS), a
  **polyfill gap** (possible, not done), or a **polyfill bug** (wrong):
  - polyfill gap: `CSS.supports()`, `querySelector()`, `insertRule()`, `replaceSync()`, `matches(':broken')`, and
    `getComputedStyle(img, '::fallback')` don't know the selectors, because the polyfill doesn't wrap CSSOM; and an
    image with no source isn't marked;
  - polyfill bug: every failed image with a `::fallback` rule becomes a block-level flex column with `overflow:
    hidden`, so an image with no size is as wide as the line, not as long as its content, and a sized one reports
    `display: flex`;
  - limit of script: the browser's own icon and alt text can only be clipped, not removed; an image has only two
    generated boxes, `::before` and `::after`, for the spec's three; and an image button gets no generated boxes.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports `::fallback`; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), and what is painted, what a screen reader says, forced colors, and images turned off are checks by eye, disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's Chromium and Firefox, through the polyfill. It doesn't check a native implementation. |

## Manual tests

Run these in any browser, from a WPT server or this repository's runner's server: open one and follow what the page
says. Each step has Pass and Fail buttons; a step whose script precondition fails (the selector doesn't parse, the
step's `::fallback` rule doesn't reach its element, or the element's image didn't fail) fails at once with its
buttons disabled.

- [fallback-manual.html](fallback-manual.html): images turned off by the user, the default rendering (the icon, if
  any, and the alt text, styled by `::fallback` and by the image's own `color`), an image button's default text,
  forced colors, and what a screen reader says. The first press of Pass or Fail is a step's answer; both buttons are
  then disabled and the step shows the choice. Do the images-off step last, since it needs a reload, which clears the
  answers (or do every step with images off: with images off, Chromium neither loads nor fails an image, and steps 2
  to 5 accept that, because their images are showing fallback either way).

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so. They share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/image-fallback/tests/support/helpers.js), and
the reftests [support/reftest-wait.js](https://github.com/arronei/CSS-Additions/blob/main/image-fallback/tests/support/reftest-wait.js).

| Test | What it checks |
| --- | --- |
| [fallback-parsing.html](fallback-parsing.html) | `::fallback` is a pseudo-element that can end a compound selector, case-insensitively, and nothing follows it. `@supports selector(::fallback)` is true, a style rule keeps it and its declarations, and, while an `img` is showing fallback, `querySelectorAll()` finds no element for it and the `img` doesn't match it. A failed `img` matches `:broken` and takes author style on `::fallback`. An `img` that loads doesn't. |
| [fallback-generation.html](fallback-generation.html) | Which elements generate `::fallback`, and when: a failed `img`, one in a `picture` whose source fails, a failed image button, an `img` with no `src` or an empty one; not an `img` whose `picture` source loads, one whose image is loading, a lazy `img` not fetched yet, one that loaded (and again once a new image loads), one whose `content: url()` image loaded, an `object`, a video's poster, or another element. |
| [fallback-box.html](fallback-box.html) | A failed `img` with a size keeps it, and one without is as long as its fallback content. Its contents are `::before`, `::fallback`, `::after`, in that order. `::fallback` can't be positioned out of the box or floated, inherits from the `img`, and exists for an `img` with no `src` and for an image button, but not after an image loads. |
| [fallback-box-model.html](fallback-box-model.html) | An inline failed `img` behaves as inline-block when its width, height, or aspect-ratio is set, while its computed display stays inline; with none it wraps with the line, and min- and max- sizes don't apply. `display: block` and `inline-block` are kept. Min- and max- sizes, padding, border, margin, and `box-sizing` apply. `overflow` is `clip` on a box that isn't inline, and the page can change it. |
| [fallback-content.html](fallback-content.html) | `content: normal` draws the alt text in the font of `::fallback`; `none` draws nothing, leaving `::before` and `::after`; `attr(alt)`, a string, and `url() attr(alt)` replace the icon and alt text. With an empty `alt`, `normal` draws nothing and the box keeps its size. An image button's `normal` is its alt text. |
| [fallback-properties.html](fallback-properties.html) | `::fallback` is inline by default and its display can be set, but `contents` (and `none`) compute to `inline`; `position: absolute` and `fixed` compute to `static`, `relative` and `sticky` are kept, and `float` computes to `none`. Properties that apply to `::before` apply. It inherits from the `img`, also through `inherit`. |
| [fallback-accessibility.html](fallback-accessibility.html) | With testdriver.js: the `alt` attribute stays the accessible name whatever `::fallback` draws, the alt text is the name once with `content: normal`, a link around a failed image is named by its `alt`, and an image with no `alt`, or a link or button around a failed image with an empty or no `alt`, gets no name from `::fallback`. |
| [fallback-replaces-default.html](fallback-replaces-default.html) | Reftest: a string, `none`, `attr(alt)`, and `url() attr(alt)` on `::fallback` draw only what they say, with no icon or alt text of the browser's, in the color `::fallback` inherits. |
| [fallback-order.html](fallback-order.html) | Reftest: `::before`, `::fallback`, and `::after` are drawn in that order, each in its own style, with and without a size. |
| [fallback-sized-clip.html](fallback-sized-clip.html) | Reftest: a sized failed image keeps its size and background, clips `::fallback` content longer than it unless the page sets `overflow: visible`, and ignores `object-fit`, `object-position`, and `image-rendering`. |
| [fallback-alt-empty.html](fallback-alt-empty.html) | Reftest: a failed image with an empty `alt` draws its `::fallback` content, and with `content: normal` draws nothing in its sized box but its background. |
| [fallback-out-of-scope.html](fallback-out-of-scope.html) | Reftest: a failed `img` draws its `::fallback`; an SVG `image`, a video's poster, and an `object` that fail never draw one. |
