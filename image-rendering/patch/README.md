# Try Exact filters for `image-rendering` in Chromium

This folder holds a Chromium patch that implements [Exact filters for `image-rendering`](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`image-rendering.patch`](image-rendering.patch) · <a href="image-rendering.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=image-rendering), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 195 of 199 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `ImageRenderingFilters` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 195/199 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 69 tests ran as expected, 4 didn't: New failures: wpt_internal/image-rendering/image-rendering-after-transition.html, wpt_internal/image-rendering/image-rendering-border-image.html, wpt_internal/image-rendering/image-rendering-canvas.html, wpt_internal/image-rendering/image-rendering-video.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds five filter keywords and an interpolation color space to `image-rendering`, with exact resampling of images, all behind the `ImageRenderingFilters` runtime feature, which CSSAdditions implies.

**Syntax**

- The filter keywords are `nearest-neighbor`, `box`, `bilinear`, `bicubic` and `lanczos`.
- The patch also adds the CSS Images 3 hint keywords `smooth` and `high-quality`, which Chromium didn't support and the proposal's grammar uses.
- Any keyword except `-webkit-optimize-contrast` can be followed by `in <rectangular-color-space>`, exactly CSS Color 4's list: `srgb`, `srgb-linear`, `display-p3`, `display-p3-linear`, `a98-rgb`, `prophoto-rgb`, `rec2020`, `lab`, `oklab`, `xyz`, `xyz-d50` and `xyz-d65`.
- `in srgb` is dropped after a filter keyword and kept after a hint keyword, in both the specified and the computed value.
- With the feature off, the property parses exactly the old single keywords.

**Computed style**

- `image-rendering` becomes a `keyword_custom` property with its own `ParseSingleValue`.
- The color space is stored in a new inherited ComputedStyle field, `ImageRenderingColorSpace`, which `initial`, `inherit`, `getComputedStyle`, transitions and paint invalidation follow.

**What is resampled exactly**

- Replaced images: `img`, `input type=image`, `object`, a video's poster, and `content` and `list-style-image` images.
- The SVG `image` element.
- Background and mask images, each tile on its own.
- Border images, each slice on its own.
- 2D and `bitmaprenderer` canvases, and a paused video's frame, which are painted instead of drawn as layers.

**How it resamples**

- The whole image is resampled as the spec's Resampling section says, in a new `PaintImageGenerator` (`platform/graphics/exact_image_resampler.cc`) that cc runs when it rasterizes the image, for every frame of an animated image.
- It makes separable passes with the five kernels, widened when shrinking and normalized near edges, at full precision between the passes. Box's half-open interval and nearest-neighbor's edge rule are computed from exact numerators, so shrinking 7 to 6 is right.
- Colors are converted to the interpolation color space without clamping, then premultiplied. The result is converted back to the image's own color space and clamped there.
- `image-orientation` is applied first.
- Every rectangular color space blends in its own space, with CSS Color 4's conversions.

**Scale and transforms**

- The scale factors come from the transform from the painter's coordinates to the root of the property trees.
- With a scale and a translation, the result covers the device pixels the image touches at its exact (also fractional) scale and offset, and is drawn without a filter, clipped to the part shown. So an image at its own size but half a pixel off is resampled.
- With a rotation, skew or perspective, the image is resampled to the scale factors at its center and drawn with bilinear.
- An image whose transform changes without a repaint, as at the end of a transition, is repainted for its new size (`ImageRenderingInvalidator`).

**Hint keywords and fallbacks**

- A hint keyword with `in` (`auto`, `smooth`, `high-quality`) is resampled with a widened bilinear in that space. Without `in`, and for every image without these keywords, painting is unchanged.
- An image too large to resample is drawn with Skia's mipmapped linear filter, Chromium's closest to bilinear. The limits are 64 million pixels of image or result, a 256 MiB buffer between the passes, or about a billion multiply-adds.
- Elsewhere (a playing video, WebGL and WebGPU canvases, cursors) each filter keyword still maps to the closest Skia filter.

### Not implemented yet

- The frames of a playing video, and WebGL, WebGPU, low latency and offscreen canvases, are drawn with the closest filter the compositor has. A paused video's frame and 2D and `bitmaprenderer` canvases are resampled exactly. Cursors and drag images use the closest Skia filter.
- A resampled canvas is painted instead of being its own layer, so an animated one is read back from the GPU for each frame, which is slower.
- After a seek the video is repainted when the seek ends. If the new frame arrives later than that, the old one stays until the next repaint.
- An image is repainted when its transform changes in another way than by whole device pixels, once no animation is running on it. Not covered: a transform on the root element for a page background, and a layer that the compositor rasters at another scale. A recording drawn later (a PaintRecordBuilder) is taken as drawn at its own coordinates.
- A border image slice that ends within an image pixel (a percentage) counts that whole pixel as a neighbor.
- A background or mask tile whose size isn't a whole number of device pixels, or that is rotated, is resampled to the nearest whole size and drawn with bilinear, because its tiles land at different fractions of a pixel; whole-pixel tiles are also assumed to start on a device pixel.
- An animated image keeps cc's own frame timing, with each frame resampled when cc rasterizes it; the spec's allowance to use bilinear for a frame that isn't ready in time isn't used. A repaint with the same inputs reuses the same resampled image (a 64-entry main-thread cache, which keeps those source images' data alive), and an image is decoded at full size to be resampled.
- While an animation changes the transform, the image painted before is scaled by the compositor, as the motion rules allow. No cheaper filter is used in other cases.
- The color conversions go through Skia's (16.16 fixed-point ICC) sRGB and Adobe RGB matrices rather than CSS Color 4's exact ones, and Skia's raster pipeline for transfer functions; the difference is well under one 8-bit step, but nearest-neighbor tests that allow no difference rely on it rounding back. The result is stored as 8 bits per channel premultiplied, in the image's color space, so 16-bit and HDR images lose precision.
- `embed` (an image in its own document) isn't reached, as the proposal's tests note (Ambiguity 4).
- The root element's image-rendering propagates to the viewport without its color space (StyleResolver::PropagateStyleToViewport copies only the keyword).
- image-rendering is no longer on the keyword-only parsing fast path, even with the feature off. The result is the same, but parsing it is a little slower.
- `smooth` and `high-quality` are added as hints that behave like `auto` (with `in`, all three resample with bilinear in that space).
- Typed OM reifies a value with `in` as an unsupported CSSStyleValue.
- Web tests run with experimental features on, so existing image-rendering parsing tests that expect `smooth` or `high-quality` to be invalid may change result.
- Not sure by reading alone: that Skia's F32 readPixels converts between color spaces without clamping (wide-gamut.html, space-lab.html and space-oklab.html depend on it), and that cc animates a PaintImage whose generator is ours as it does Blink's own.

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
git fetch origin dc3b9634bb4664b52211370ae928274251ffc280
git checkout -b incubator/image-rendering dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/image-rendering.patch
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
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/frame/local_frame_view.cc`
- `third_party/blink/renderer/core/frame/local_frame_view.h`
- `third_party/blink/renderer/core/html/canvas/html_canvas_element.cc`
- `third_party/blink/renderer/core/html/canvas/html_canvas_element.h`
- `third_party/blink/renderer/core/html/media/html_media_element.cc`
- `third_party/blink/renderer/core/html/media/html_video_element.cc`
- `third_party/blink/renderer/core/layout/layout_html_canvas.cc`
- `third_party/blink/renderer/core/paint/box_painter_base.cc`
- `third_party/blink/renderer/core/paint/build.gni`
- `third_party/blink/renderer/core/paint/html_canvas_painter.cc`
- `third_party/blink/renderer/core/paint/image_painter.cc`
- `third_party/blink/renderer/core/paint/image_rendering_resampler.cc`
- `third_party/blink/renderer/core/paint/image_rendering_resampler.h`
- `third_party/blink/renderer/core/paint/nine_piece_image_painter.cc`
- `third_party/blink/renderer/core/paint/svg_image_painter.cc`
- `third_party/blink/renderer/core/paint/video_painter.cc`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/platform/BUILD.gn`
- `third_party/blink/renderer/platform/graphics/exact_image_resampler.cc`
- `third_party/blink/renderer/platform/graphics/exact_image_resampler.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/external/wpt/css/css-images/parsing/image-rendering-computed-expected.txt`
- `third_party/blink/web_tests/external/wpt/css/css-images/parsing/image-rendering-valid-expected.txt`
- `third_party/blink/web_tests/external/wpt/css/css-typed-om/the-stylepropertymap/properties/image-rendering-expected.txt`
- `third_party/blink/web_tests/wpt_internal/image-rendering/README.md`
- `third_party/blink/web_tests/wpt_internal/image-rendering/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/image-rendering/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/image-rendering/canvas-drawn-again.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-after-transition.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-alpha-clamp-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-animated-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-animated-image.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-background-crop-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-background-crop.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-background-repeat-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-background.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bicubic-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bicubic-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bilinear-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bilinear-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-border-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-border-image.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-uneven-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-canvas.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-cascade.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-clip-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-clip.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-content-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-content.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-decode-size-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-decode-size.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-dynamic-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-dynamic.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-flip-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-flip.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-fractional-size-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-full-precision-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-full-precision.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-hint-auto-linear-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-hint-smooth-linear-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-inherited.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-input-image.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-lanczos-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-lanczos-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-list-style-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-manual.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-mask-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-mask-image.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-mixed-scale-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-no-pixels-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object-fit-contain-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object-fit-cover-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object-view-box-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-object.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-orientation-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-orientation.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-perspective-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-perspective.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-premultiplied-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-rotate-90-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-rotate-middle-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-rotate-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-rotate-shrink-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-rotate.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-skew-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-skew.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-a98-rgb-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-alpha-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-display-p3-linear-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-display-p3-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-lab-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-lab.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-no-blend-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-oklab-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-prophoto-rgb-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-rec2020-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-xyz-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-srgb-linear-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-svg-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-svg-image.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-svg-raster-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-unaligned-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-unaligned.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-unscaled-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-unscaled.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-values.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-video-poster.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-video-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-video.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-wide-gamut-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/image-rendering-zoom.html`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/generate.py`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/generate_more.py`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/noise.webm`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/oriented.jpg`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/reference.js`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/settle.js`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/spec_model.py`
- `third_party/blink/web_tests/wpt_internal/image-rendering/support/stripes.jpg`
- `third_party/blink/web_tests/wpt_internal/image-rendering/transform-changed.html`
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

Canvas, paused video and border images are resampled exactly, and an image is drawn again at its new size after a transition.

- 2D and `bitmaprenderer` canvases and a paused video's frame are painted and resampled, instead of being drawn as layers with the compositor's filter.
- Each slice of a border image is resampled on its own, whether it's stretched or tiled.
- An image is repainted once its transform has changed and no animation is running on it. Scrolling by whole pixels doesn't repaint it.
- Two new tests: a transform that changes without a transition, and a canvas drawn on after it was shown.

**Before that**

Brought up to the reviewed spec and tests (CSS-Additions 9e611f8, 199 subtests in 72 files, synced into `wpt_internal/image-rendering/`).

- Resampling moved from the main thread at paint time to a `PaintImageGenerator` that cc runs at raster time, for every frame, so animated images no longer freeze on their first frame.
- Box and nearest-neighbor positions are computed from exact numerators, so box no longer picks the wrong pixels when shrinking 7 to 6 or 13 to 12.
- The scale factors now include transforms and fractional sizes and offsets (from the property tree transform to the root), so a drawn size of 20.4 device pixels isn't rounded first, an image half a pixel off is resampled, and rotated, skewed or perspective images are resampled to the scale at their center and drawn with bilinear.
- All the rectangular color spaces now blend in their own space, converted from the image's own color space without clamping and before premultiplying, and back to it after.
- A hint keyword with `in` now blends in that space (the spec requires it; it was ignored).
- An image too large to resample now falls back to bilinear (Skia's mipmapped linear filter), not nearest or the default filter, and the limits are on memory and work, well above 4096x4096.
- display-p3-linear no longer needs its own flag, and rec2100-linear, which isn't in CSS Color 4's list, is now invalid.
- The SVG image element and mask images are resampled exactly too.
- Shared files now only get insertions (`css_property_equality.cc`, `image_painter.cc`, `box_painter_base.cc`, `longhands_custom.cc`), for stacking.
- `edge-cases.html` tests display-p3-linear and rec2100-linear.

**Review follow-up**

- A resampled image now keeps one `PaintImage` id and generator for as long as its source image (id, content, frames), orientation, filter, color space and result geometry stay the same, through a bounded (64 entries, least recently used) main-thread cache, so repaints keep cc's decoded frames and an animated image's animation state instead of restarting it at frame 0.

**Since then**

- Removed three of Chromium's expected-failure files for `image-rendering`: the values they list as unsupported now parse.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "image-rendering patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Exact filters for `image-rendering`](https://github.com/arronei/CSS-Additions/tree/main/image-rendering) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
