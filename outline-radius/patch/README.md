# Try `outline-radius` in Chromium

This folder holds a Chromium patch that implements [`outline-radius`](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`outline-radius.patch`](outline-radius.patch) · <a href="outline-radius.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=outline-radius), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-17. |
| Runtime flag | `OutlineRadius` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 107/107 proposal tests; web_tests: 28 tests ran as expected, 1 didn't: New failures: wpt_internal/outline-radius/edge-cases.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 298 tests ran as expected (293 passed, 5 didn't), 23 didn't: 22 of them also fail without the feature. New failures: wpt_internal/outline-radius/edge-cases.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 270 tests ran as expected (265 passed, 5 didn't), 22 didn't: 22 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `outline-radius` property, which rounds an outline separately from the border, behind the `OutlineRadius` runtime feature, which CSSAdditions implies.

**Syntax and values**

- The grammar is `auto | <length-percentage [0,inf]>{1,4} [ / <length-percentage [0,inf]>{1,4} ]?`, parsed with the `border-radius` grammar (`css_parsing_utils::ConsumeRadii`).
- Specified and computed values serialize in the shortest `border-radius` form.
- The four corners are stored in new ComputedStyle fields, where auto lengths mean `auto`.

**How the radius applies**

- `auto` keeps today's behavior. An explicit value replaces `border-radius` for the outline.
- The radii apply to the outline's inner edge, and scale down together to fit it. Percentages are of the inner edge, so 50% is an ellipse whatever the offset.
- They grow outward by the `box-shadow` spread rule for the outer edge and for the stripes of double, dotted, dashed, groove and ridge outlines. The rule is `r + w` when `r` is at least `w`, otherwise `r + w(1 + (r/w - 1)^3)`.
- So a zero radius stays square, and an animation from zero doesn't jump.
- After Blink's limit on a negative `outline-offset`, an inner edge with no width or height has no radius in that direction.

**Painting and animation**

- Both the single-rect outline path (`BoxBorderPainter`) and the multi-rect path (`ComplexOutlinePainter`, used for wrapped inline outlines) use it. A change to the property repaints the outline.
- Each corner's horizontal and vertical radius interpolates as a length-percentage, clamped at zero and additive (a `CSSLengthListInterpolationType` of eight lengths). To or from `auto` it is discrete.

### Not implemented yet

- `outline-style: auto` focus rings ignore outline-radius (the spec allows this).
- An element with a `border-shape` keeps the border-shape outline and ignores outline-radius.
- Wrapped inline outlines drawn as one ring (ComplexOutlinePainter) resolve and constrain the radii against the reference box's inner edge, not the polygon's bounding rectangle, and don't limit a convex corner's radius to half the shorter of its two edges, as #fragments asks. Concave corners keep Blink's own rounding.
- No Typed OM support beyond the `auto` keyword (`typedom_types: ["Keyword"]`).
- The CSSSampleId use counter takes 976, the next free number on this revision. Another CSS Additions patch that adds a property on the same base would pick the same number, so stacking two of them needs one renumbered.
- In web tests the property is on, because its status is experimental, so the `webexposed/` property listings will show `outline-radius` as new until their baselines are updated.
- Not built or run: everything was checked by reading only.

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/outline-radius 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/outline-radius.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other CSS Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable CSS Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/public/mojom/use_counter/metrics/css_property_id.mojom`
- `third_party/blink/renderer/core/animation/interpolation_types_map.cc`
- `third_party/blink/renderer/core/animation/length_list_property_functions.cc`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/paint/box_border_painter.cc`
- `third_party/blink/renderer/core/paint/box_border_painter.h`
- `third_party/blink/renderer/core/paint/contoured_border_geometry.cc`
- `third_party/blink/renderer/core/paint/contoured_border_geometry.h`
- `third_party/blink/renderer/core/paint/outline_painter.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/outline-radius/README.md`
- `third_party/blink/web_tests/wpt_internal/outline-radius/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-animation.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-auto-cases-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-auto-cases.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-auto-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-auto.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-box-unchanged-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-box-unchanged.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-computed.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-corner-shape-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-corner-shape.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-corners-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-corners.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-explicit-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-explicit.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-fragments-columns-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-fragments-columns.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-fragments-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-fragments.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-ink-overflow-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-ink-overflow.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-manual.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-negative-offset-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-negative-offset.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-not-border-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-not-border.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-offset-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-offset.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-outer-small-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-outer-small.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-overlap-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-overlap.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-painting-order-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-painting-order.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-parsing.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-percent-ellipse-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-percent-ellipse.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-percent-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-percent.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-replaced-elements-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-replaced-elements.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-replaced-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-replaced.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-scale-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-scale-thick-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-scale-thick.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-scale.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-style-none-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-style-none.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-styles-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-styles.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-unchanged.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-zero-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-zero.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/outline-radius/support/reftest-wait.js`
- `tools/metrics/histograms/enums.xml`
- `tools/metrics/histograms/metadata/blink/enums.xml`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable CSS Additions**, set it to Enabled, and restart. That one switch turns on every CSS Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=OutlineRadius
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/outline-radius/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=OutlineRadius node tools/run-tests.mjs outline-radius
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/outline-radius/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=OutlineRadius wpt_internal/outline-radius
```

## Changes since the last patch

Synced to the proposal's rewritten spec and tests (50 test files with their references and support/).

**What changed**

- Percentages now refer to the outline's inner edge, not the border box.
- The outer edge uses the box-shadow spread rule (with its cubic case for a radius smaller than the width) instead of growing every non-zero radius by the width.
- An inner edge with no width or height (from a negative offset) has no radius in that direction.
- The property is now animatable (interpolable: true, with an interpolation type of eight lengths), so `animation.html`'s interpolation, addition and transition subtests can pass.

**Tests**

- `edge-cases.html` adds three animation subtests (corner by corner, discrete from auto, length to percentage).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "outline-radius patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [`outline-radius`](https://github.com/arronei/CSS-Additions/tree/main/outline-radius) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
