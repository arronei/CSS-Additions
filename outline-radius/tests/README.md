# `outline-radius`: tests

Conformance tests for the [`outline-radius` spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/test.html). These are in [web-platform-tests](https://web-platform-tests.org/) format, so
they run from a WPT server or this repository's runner: [Running the tests](../../#tests) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable. Script can't see the shape of an outline, so the shape is checked by reftests:
  most references draw the expected ring as an outline along a `border-radius` on an empty box at the outline's inner
  edge, and the one for a radius smaller than the outline width draws it as an SVG path from the spec's formula.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards (malformed values stay invalid). Every other subtest fails without the
  feature, so a pass means the browser does what the spec says: each assertion that something doesn't change first
  checks, in the same subtest, that the `outline-radius` it sets reaches the element, and each reftest of something
  that doesn't change also draws an explicit radius. If another subtest passes in a browser without the feature, that
  subtest is broken: `node tools/run-tests.mjs --baseline outline-radius`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 87 of the 107 subtests fail, as
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists; the 20 that pass are the guards. Each
  failure is labelled in REQUIREMENTS.md: a **limit of script** (impossible in JS), a **polyfill gap** (possible, not
  done), or a **polyfill bug** (wrong). None is a limit of script:
  - polyfill gap: the property isn't in CSSOM (`CSS.supports()`, `style.outlineRadius`, `getComputedStyle()`,
    animation), because the polyfill only rewrites style sheet text to a custom property; and only the focused element
    gets a ring, so no reftest, where nothing is focused, is drawn by it;
  - polyfill bug: a radius smaller than the outline width grows by the whole width, a wrapped inline box or a box
    broken across columns gets one ring around all its fragments, and the ring is painted above everything.
- To see the behavior by hand, open the demos:
  - the [Native demo (no polyfill)](../demo/), which checks a browser's own implementation, with automated checks and
    checks by eye, and is disabled where the feature is missing;
  - the [Polyfill demo](../polyfill/demo.html), which shows the polyfill's rings on focus.
- [outline-radius-manual.html](outline-radius-manual.html) has the checks only a person can make: forced colors, a link
  that wraps onto touching lines, and an animation from zero. Each step first checks by script that the browser
  supports `outline-radius` and that the step's rule reaches its element, and disables its Pass and Fail buttons if
  not.

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so. The
testharness files share [support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/support/helpers.js),
and fragments.html, which draws in Ahem, waits with [support/reftest-wait.js](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/support/reftest-wait.js).

| Test | What it checks |
| --- | --- |
| [outline-radius-parsing.html](outline-radius-parsing.html) | Parsing: `auto`, one to four lengths and percentages, an optional `/` and one to four more, case-insensitive `auto`, `calc()` below zero; no negative values, no fifth value, no second slash, no `auto` with lengths, no commas or other types. A style rule keeps a valid declaration and drops an invalid one, and `@supports` applies. Negative percentages are invalid too, in parsing and in `CSS.supports()`. `10px / 10px` serializes as `10px`. Initial value `auto`, not inherited. |
| [outline-radius-computed.html](outline-radius-computed.html) | Computed values: lengths made absolute, percentages kept, `calc()` below zero clamped to 0. Not inherited, initial `auto`. It applies to pseudo-elements, replaced elements, inline boxes, table cells, SVG elements, and `display: contents`. The `outline` shorthand doesn't reset it. |
| [outline-radius-animation.html](outline-radius-animation.html) | Each corner's radii interpolate as length-percentages, are clamped at zero, and add; `@keyframes` and transitions animate it. Between `auto` and a value the change is discrete, and a transition from `auto` runs only with `allow-discrete`. |
| [outline-radius-unchanged.html](outline-radius-unchanged.html) | A radius doesn't change `border-radius`, the other outline properties, layout, scrollable overflow (a no-regression proxy for ink overflow, which script can't read), hit testing (the ring isn't hit; the box's corners are), or the clip of `overflow: hidden`. |
| [outline-radius-explicit.html](outline-radius-explicit.html) | Reftest. An explicit radius rounds the outline of a square box like `border-radius` does when `outline-offset` is zero. |
| [outline-radius-corners.html](outline-radius-corners.html) | Reftest. One to four values and a slash are assigned to the corners as for `border-radius`. |
| [outline-radius-zero.html](outline-radius-zero.html) | Reftest. A radius of zero keeps the outline square on an element that has a `border-radius`. |
| [outline-radius-auto.html](outline-radius-auto.html) | Reftest. `auto` draws the outline as if the property didn't exist; a second box with an explicit radius proves the feature is there. |
| [outline-radius-auto-cases.html](outline-radius-auto-cases.html) | Reftest. `auto` keeps the browser's own outline with a positive offset, a `border-radius` smaller than a thick outline, and a negative offset with elliptical corners: the shape rules for explicit radii don't apply to it. |
| [outline-radius-not-border.html](outline-radius-not-border.html) | Reftest, mismatch. An explicit radius changes the outline of a square box. |
| [outline-radius-offset.html](outline-radius-offset.html) | Reftest. With a positive `outline-offset`, the radii round the inner edge and aren't grown by the offset. |
| [outline-radius-overlap.html](outline-radius-overlap.html) | Reftest. Radii that are too big scale down together, so a huge radius on a square box gives a circle. |
| [outline-radius-scale.html](outline-radius-scale.html) | Reftest. Radii are scaled by one factor, the smallest that makes every side of the inner edge (not the border box) fit. |
| [outline-radius-scale-thick.html](outline-radius-scale-thick.html) | Reftest. The outer edge grows the radii after they are scaled: `300px 100px` on a 100px box with a 20px outline has 75px and 25px inner corners and 95px and 45px outer ones. |
| [outline-radius-outer-small.html](outline-radius-outer-small.html) | Reftest. The outer edge adds the outline width to a radius at least as large as it, and less to a smaller one, by the `box-shadow` spread rule, so 0 stays square. The reference is an SVG path. |
| [outline-radius-percent.html](outline-radius-percent.html) | Reftest. A percentage is resolved against the outline's inner edge, so `50%` on a square box with an `outline-offset` is a circle. |
| [outline-radius-percent-ellipse.html](outline-radius-percent-ellipse.html) | Reftest. Horizontal percentages refer to the inner edge's width and vertical ones to its height. |
| [outline-radius-negative-offset.html](outline-radius-negative-offset.html) | Reftest. With a negative offset, percentages and scaling use the smaller inner edge, and an inner edge with no width has square corners. |
| [outline-radius-fragments.html](outline-radius-fragments.html) | Reftest. Each fragment of a wrapped inline box gets a ring with the radii, around its own inner edge. |
| [outline-radius-fragments-columns.html](outline-radius-fragments-columns.html) | Reftest. Each column fragment of a box broken across two columns gets a ring with the radii at all four corners, around its own inner edge. |
| [outline-radius-styles.html](outline-radius-styles.html) | Reftest. Dashed, dotted, double, and colored outlines follow the radii. |
| [outline-radius-style-none.html](outline-radius-style-none.html) | Reftest. `outline-style: none` and a zero width draw nothing, whatever the radius. |
| [outline-radius-corner-shape.html](outline-radius-corner-shape.html) | Reftest. Explicit radii are round whatever `corner-shape` is. |
| [outline-radius-painting-order.html](outline-radius-painting-order.html) | Reftest. Siblings that overlap the ring are painted above or below it as for an outline without a radius. |
| [outline-radius-ink-overflow.html](outline-radius-ink-overflow.html) | Reftest. A ring with a radius on an element with `will-change: transform`, painted into a layer the size of its ink overflow, isn't cut off: its ink overflow is still the outer edge's bounding rectangle. |
| [outline-radius-box-unchanged.html](outline-radius-box-unchanged.html) | Reftest. The element's border, background, and the clip of its `overflow: hidden` content keep their square corners. |
| [outline-radius-replaced.html](outline-radius-replaced.html) | Reftest. An `<img>`, which can't have a pseudo-element, gets a shaped outline. |
| [outline-radius-replaced-elements.html](outline-radius-replaced-elements.html) | Reftest. A `<canvas>`, `<video>`, `<input>`, and `<svg>` get a shaped outline. |

Not tested: `outline-style: auto`, which a user agent may draw its own way; the limit CSS UI 4 puts on how far a
negative offset can shrink an outline, which is a "should"; percentages on one outline drawn around several
touching boxes, which depend on how the user agent draws it; and outlines around page fragments, since the runner has
no print reftests. REQUIREMENTS.md says why for each.
