# Try `outline-radius` in Chromium

This folder holds a Chromium patch that implements [`outline-radius`](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`outline-radius.patch`](outline-radius.patch) · <a href="outline-radius.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=outline-radius), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-17: it applied, built, and passed 8 of 8 tests |
| Runtime flag | `OutlineRadius` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: web_tests (the proposal's tests and the patch's own): All 8 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 270 tests ran as expected (265 passed, 5 didn't), 22 didn't: 22 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: Parsing reuses ConsumeRadii (bounded to four values per list, non-negative lengths), and ApplyValue only reads lists the parser built, with CHECKs on their length. Painting computes float radii, constrains them with FloatRoundedRect::ConstrainRadii, and only grows them by non-negative outline outsets; gfx::Rect clamps an inner edge that a negative offset collapses to zero size. No new GC objects held across calls, no script during style or paint, no IPC, nothing cross-origin. The ink-overflow rect is unchanged, so the outline can't paint outside the area it already invalidates. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the outline-radius property (auto | <length-percentage [0,inf]>{1,4} [ / <length-percentage [0,inf]>{1,4} ]?), behind the OutlineRadius runtime feature, which CSSAdditions implies. It parses with the border-radius grammar (css_parsing_utils::ConsumeRadii), serializes its specified and computed values in the shortest border-radius form, and stores the four corners in new ComputedStyle fields (auto lengths mean auto). An explicit value replaces border-radius for the outline: the radii apply to the outline's inner edge (percentages of the border box), scale down together to fit it, and grow by the distance from the inner edge for the outer edge and the stripes of double, dotted, dashed, groove and ridge outlines, so a zero radius stays square. Both the single-rect outline path (BoxBorderPainter) and the multi-rect path (ComplexOutlinePainter, used for wrapped inline outlines) use it, and a change to the property repaints the outline. auto keeps today's behavior.

### Not implemented yet

- Not animatable: transitions and animations between two lengths are discrete, though the spec says they interpolate like border-radius. `transition: all allow-discrete` doesn't pick up a change either, because the value lives in extra ComputedStyle fields.
- `outline-style: auto` focus rings ignore outline-radius (the spec allows this).
- An element with a `border-shape` keeps the border-shape outline and ignores outline-radius.
- The spec changed after this patch was written: percentages now refer to the outline's inner edge, not the border box, and the outer radius uses the whole box-shadow spread rule for a radius smaller than the width. The patch still does what the earlier draft said.
- Wrapped inline outlines (several rects) constrain the radii against the first fragment's border box, not each line.
- No Typed OM support beyond the `auto` keyword (`typedom_types: ["Keyword"]`).
- The CSSSampleId use counter takes 976, the next free number on this revision. Another CSS Additions patch that adds a property on the same base would pick the same number, so stacking two of them needs one renumbered.
- In web tests the property is on, because its status is experimental, so the `webexposed/` property listings will show `outline-radius` as new until their baselines are updated.
- Two cases in the proposal's outline-radius-parsing.html probably fail by serialization, not behavior: Blink serializes a specified `0` as `0px` and `calc(1px + 2%)` as `calc(2% + 1px)`, while the test expects the input back unchanged.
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
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/outline-radius 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/outline-radius.patch
```

[`apply-patches.py`](../../tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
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
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-auto-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-auto.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-explicit-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-explicit.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-not-border-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-not-border.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-overlap-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-overlap.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-parsing.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-replaced-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-replaced.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-zero-ref.html`
- `third_party/blink/web_tests/wpt_internal/outline-radius/outline-radius-zero.html`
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
- [Polyfill](../polyfill/): compare your build against it in another browser.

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

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "outline-radius patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
