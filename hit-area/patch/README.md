# Try CSS Hit Area in Chromium

This folder holds a Chromium patch that implements [CSS Hit Area](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`hit-area.patch`](hit-area.patch) · <a href="hit-area.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=hit-area), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 291 of 291 tests |
| Runtime flag | `HitArea` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 291/291 proposal tests; web_tests: All 17 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 540 tests ran as expected (527 passed, 13 didn't), 25 didn't: 22 of them also fail without the feature. Unsteady: external/wpt/pointerevents/pointerlock/pointerevent_pointerrawupdate_in_pointerlock.https.html. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 523 tests ran as expected (511 passed, 12 didn't), 25 didn't: 22 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `hit-area` property, which extends where an element can be clicked or tapped, behind the `HitArea` runtime flag, implied by CSSAdditions.

**Syntax and values**

- The grammar is `auto | [ at-least <length [0,∞]>{1,2} || outset(<length [0,∞]>{1,4}) ]`, with shortest-form serialization.
- Computed values have absolute unzoomed lengths.
- Lengths interpolate, clamped at 0 and with additive composition. Values with different parts are discrete.

**Hit testing**

- A step after ordinary hit testing, in `LayoutView::HitTestNoLifecycleUpdate()` after the hit-test cache, implements the spec's "hit test with extended areas" on the ordinary result.
- An ancestor's own text and replaced targets keep their hits.
- Otherwise the nearest flat-tree descendant whose extended area contains the point gets the hit, if it can be hit (`pointer-events`, visibility, inertness, not in skipped content).
- Ties go to the element painted later, by layer stacking order.
- Because the result is replaced, events, `:hover`, `:active`, the cursor, drag and drop, focus and `elementFromPoint()` all follow.

**The area**

- It is computed per fragment in the element's own coordinates, so transforms apply.
- The border box is a hole, except outside its rounded, corner-shaped or `border-shape` edge.
- Ancestors' `overflow`, `clip-path`, `contain: paint` and the viewport clip it through the paint property tree's clip chain, without the element's own clips.

**Cost when unused**

- Each `LayoutView` keeps the set of objects with a non-auto value, updated in `LayoutObject::SetStyle()` and removed in `WillBeDestroyed()`. Pages that don't use the property skip the step with one emptiness check.

### Not implemented yet

- **Compositor (off the main thread).** The compositor's touch-action regions and wheel and touch handler regions don't know extended areas: `touch-action` in the area applies only where the main thread decides the touch action (a blocking touch listener covers the point).
  - A scroll that starts in the area of a scroller is hit tested on the main thread, and so is one over that scroller's own box while it isn't composited, which is slower.
  - The scroller's own `clip-path` wrongly clips the area for this, and so does its own `clip`.
  - The areas of elements that don't scroll aren't recorded, which matters only for a positioned element whose containing block skips a scroller.
- **List-based and rect-based hit tests keep their ordinary results:** `elementsFromPoint()`, touch adjustment and the tap highlight's rect test (Ambiguity 8). The point test that follows touch adjustment does use extended areas.
- **Paint order for ties** uses the stacking order of layers (z-index, negative z-index, stacking contexts) and, inside one painting layer, tree order with `order` for flex and grid items. The separate paint phases inside a layer (block backgrounds, floats, inline content) aren't modelled.
- **Fragments.** An inline box's fragments are holes up to their border box: their rounded or shaped corners aren't put back, and `box-decoration-break` isn't taken into account. A block's fragments use the full radii. Inlines drawn into a canvas and ruby text fragments aren't handled.
- **Clipping.** Uses the paint property tree's clip chain (`FragmentData::PreClip()`, or the nearest container's contents clip). A fragmented container is skipped, so its own overflow clip doesn't clip; only the first fragment's clips are followed. A `clip-path` that needs a mask clips only to its bounding box. The element's own `clip` and mask clip don't clip its area (Ambiguity 15).
- **Distances** are measured on the screen (frame coordinates), so transforms count (Ambiguity 4).
- **Not given an area:** pseudo-elements and SVG shapes (Ambiguity 9). A replaced target, including inline `<svg>`, keeps its hits (Ambiguity 5). A press on a scrollbar, resizer or scroll corner keeps its ordinary result (Ambiguity 16).
- **Interpolation** of `at-least` with one and two lengths interpolates the expanded pair (Ambiguity 2).
- **Performance.** Each point hit test scans every element in the document that has the property, with a coordinate mapping for each one that is a flat-tree descendant of the ordinary target. There is no spatial index.
- **Not verified by reading:** that `AbsoluteToLocalPoint()` and `LocalRectToAbsoluteQuad()` agree for a block broken over columns; that LayoutNG reports a line box (not a text node) beside the characters of a line; and that Blink's elementFromPoint() fallback is the root element where the root has `pointer-events: none`.
- **Web-exposed lists.** `webexposed` and other tests that list every CSS property will see `hit-area` with the feature on; their expectations aren't updated in this patch.
- An iframe given a hit-area passes wheel events from its extended area to a same-process child frame, with coordinates outside the frame.
- Clipping applies even to hit tests that ask to ignore clipping.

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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/hit-area 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/hit-area.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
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
- `third_party/blink/renderer/build/scripts/core/style/make_computed_style_base.py`
- `third_party/blink/renderer/core/animation/BUILD.gn`
- `third_party/blink/renderer/core/animation/css_hit_area_interpolation_type.cc`
- `third_party/blink/renderer/core/animation/css_hit_area_interpolation_type.h`
- `third_party/blink/renderer/core/animation/interpolation_types_map.cc`
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/hit_area_custom.cc`
- `third_party/blink/renderer/core/layout/build.gni`
- `third_party/blink/renderer/core/layout/hit_area.cc`
- `third_party/blink/renderer/core/layout/hit_area.h`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/layout/layout_view.cc`
- `third_party/blink/renderer/core/layout/layout_view.h`
- `third_party/blink/renderer/core/paint/box_painter.cc`
- `third_party/blink/renderer/core/style/build.gni`
- `third_party/blink/renderer/core/style/style_hit_area.h`
- `third_party/blink/renderer/platform/graphics/compositing/paint_artifact_compositor.cc`
- `third_party/blink/renderer/platform/graphics/paint/display_item.cc`
- `third_party/blink/renderer/platform/graphics/paint/display_item.h`
- `third_party/blink/renderer/platform/graphics/paint/paint_chunker.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/hit-area/README.md`
- `third_party/blink/web_tests/wpt_internal/hit-area/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/hit-area/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/hit-area/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-ancestors.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-animation.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-arbitration.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-area.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-clipping.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-events.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-fragments.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-input.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-manual.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-nearest.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-paint-ref.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-paint.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-parsing.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-size.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-touch.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-transforms.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-unchanged.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/hit-area-values.html`
- `third_party/blink/web_tests/wpt_internal/hit-area/support/helpers.js`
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
out/Default/chrome --enable-blink-features=HitArea
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/hit-area/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=HitArea node tools/run-tests.mjs hit-area
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/hit-area/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=HitArea wpt_internal/hit-area
```

## Changes since the last patch

**Scrolling in the extended area**

- A wheel or a finger in the extended area of a scroller now scrolls that scroller. While painting, `BoxPainter::RecordScrollHitTestData()` records the area as a region where the compositor asks the main thread's hit test, which knows extended areas, what to scroll.
- A change of `hit-area` at runtime updates that region, and so does scrolling an outer scroller.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "hit-area patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [CSS Hit Area](https://github.com/arronei/CSS-Additions/tree/main/hit-area) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
