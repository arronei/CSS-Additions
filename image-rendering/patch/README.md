# Try Exact filters for `image-rendering` in Chromium

This folder holds a Chromium patch that implements [Exact filters for `image-rendering`](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`image-rendering.patch`](image-rendering.patch) · <a href="image-rendering.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=image-rendering), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `ImageRenderingFilters` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): 2 tests ran as expected, 15 didn't: New failures: wpt_internal/image-rendering/image-rendering-srgb-linear.html, wpt_internal/image-rendering/image-rendering-box-shrink.html, wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html, wpt_internal/image-rendering/image-rendering-premultiplied.html, wpt_internal/image-rendering/image-rendering-background.html, wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html, wpt_internal/image-rendering/image-rendering-bicubic-shrink.html, wpt_internal/image-rendering/image-rendering-object-fit-cover.html, wpt_internal/image-rendering/image-rendering-box-enlarge.html, wpt_internal/image-rendering/edge-cases.html, wpt_internal/image-rendering/image-rendering-inherited.html, wpt_internal/image-rendering/image-rendering-bilinear-shrink.html, wpt_internal/image-rendering/image-rendering-lanczos-shrink.html, wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html, wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: Parsing is token-based through the existing CSSParserTokenStream helpers (ConsumeIdent, Peek().Id()), with no string indexing, so there is no new bounds or overflow risk. The new ComputedStyle field is a plain CSSValueID enum, not a pointer or GC object. ApplyValue only accepts the 3-item list that ParseSingleValue builds (DCHECKed). No script runs during style or layout, no IPC, nothing cross-origin: the paint change only picks a Skia sampling level that already exists (nearest or bilinear), so no new pixel data is exposed. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the filter keywords nearest-neighbor, box, bilinear, bicubic and lanczos to image-rendering, plus the CSS Images 3 hint keywords smooth and high-quality, which Chromium didn't support and the proposal's grammar uses, all behind the ImageRenderingFilters runtime feature, which CSSAdditions implies. Any keyword except -webkit-optimize-contrast can be followed by `in <rectangular-color-space>` (srgb, srgb-linear, display-p3, a98-rgb, prophoto-rgb, rec2020, lab, oklab, xyz, xyz-d50, xyz-d65, and display-p3-linear and rec2100-linear where Chromium enables them). `in srgb` is dropped after a filter keyword and kept after a hint keyword, in both the specified and the computed value. image-rendering becomes a keyword_custom property with its own ParseSingleValue, so it can parse the clause; with the feature off it parses exactly the old single keywords. The color space is stored in a new inherited ComputedStyle field, ImageRenderingColorSpace, which initial, inherit, getComputedStyle, transitions (property equality) and paint invalidation follow. For img (including object-fit crops) and background images (each tile on its own), a new ResampleForImageRendering() resamples the whole current frame on the CPU exactly as the spec's Resampling section says: separable passes with the five kernels (the half-open box, widened when shrinking, normalized near edges), premultiplied, at full precision between passes, in sRGB or, with `in srgb-linear`, in linear light, with nearest-neighbor picking the second pixel when a center falls exactly on an edge. The result is drawn at the device size with no further filtering. Images larger than 4096x4096 (source or result), vector and generated images, and unscaled images are drawn as before. Elsewhere (border images, SVG images, masks, canvases) each filter keyword still maps to the closest filter Skia offers through InterpolationQuality: nearest-neighbor and box use nearest sampling, bilinear uses bilinear without mipmaps, and bicubic and lanczos use the default filter.

### Not implemented yet

- Exact resampling covers img and background images only. Border images (each slice on its own), mask images, list-style-image, content, cursor, the SVG image element, canvas, and video frames and posters still use the closest Skia filter, so box doesn't average when shrinking there, bilinear doesn't widen, and bicubic and lanczos are the default mipmapped filter. Video and accelerated canvas layers pick their cc filter quality only from `pixelated`/`crisp-edges`, and drag images ignore the new keywords.
- The device size is the pixel-snapped layout size, which is in device pixels when the device scale factor is applied as zoom. CSS transforms aren't taken into account: the spec's Transforms section (resample to each axis's scale factor, then draw through the rest of the transform with bilinear) isn't implemented, so a scaled or rotated image is resampled at its untransformed size and the transform's filter does the rest.
- Only `in srgb` and `in srgb-linear` change the blending. The other color spaces are parsed, computed and inherited, but blend in sRGB. Pixels are read as 8-bit sRGB, so wide-gamut and HDR images lose range before resampling.
- The resampled image is computed on the main thread at paint time and isn't cached across repaints; an animated image is resampled for each frame it paints. Images larger than 4096x4096 fall back to the Skia filter, as the spec allows for images that are too large.
- The motion rules (a cheaper filter while an image moves, `bilinear` for video frames that can't keep up) aren't implemented.
- Nothing prevents super resolution or other processing, but Chromium doesn't apply any to images today.
- The root element's image-rendering propagates to the viewport without its color space (StyleResolver::PropagateStyleToViewport copies only the keyword).
- image-rendering is no longer on the keyword-only parsing fast path, even with the feature off. The result is the same, but parsing it is a little slower.
- `smooth` and `high-quality` are added as hints that behave like `auto`.
- Typed OM reifies a value with `in` as an unsupported CSSStyleValue.
- Web tests run with experimental features on, so existing image-rendering parsing tests that expect `smooth` or `high-quality` to be invalid may change result.
- Not built: the resampler was checked by reading, and its arithmetic by a Python port that matches every reference of the proposal's reftests (within 1 per channel).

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
git checkout -b incubator/image-rendering 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/image-rendering.patch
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
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/paint/box_painter_base.cc`
- `third_party/blink/renderer/core/paint/build.gni`
- `third_party/blink/renderer/core/paint/html_canvas_painter.cc`
- `third_party/blink/renderer/core/paint/image_painter.cc`
- `third_party/blink/renderer/core/paint/image_rendering_resampler.cc`
- `third_party/blink/renderer/core/paint/image_rendering_resampler.h`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/image-rendering/README.md`
- `third_party/blink/web_tests/wpt_internal/image-rendering/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-background.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bicubic-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bicubic-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bilinear-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bilinear-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-inherited.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-lanczos-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-lanczos-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object-fit-cover-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-premultiplied-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-srgb-linear-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/generate.py`
- `tools/metrics/histograms/enums.xml`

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
out/Default/chrome --enable-blink-features=ImageRenderingFilters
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ImageRenderingFilters node tools/run-tests.mjs image-rendering
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/image-rendering/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ImageRenderingFilters wpt_internal/image-rendering
```

## Changes since the last patch

Implements the spec's exact resampling for img and background images: a CPU resampler (core/paint/image_rendering_resampler.cc) used by ImagePainter and BoxPainterBase, which fixes the reftests that failed because Skia's filters aren't the spec's (including nearest-neighbor's exact-edge rule, which Skia's sampling got wrong when enlarging 2.5 times). Fixed a harness error in edge-cases.html (a cleanup function that returned a value). The spec's new sections on which images, precision and transforms are recorded in the gaps where not implemented.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "image-rendering patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
