# Exact filters for `image-rendering`: requirements and tests

Every testable requirement in the [image rendering filters
spec](https://arronei.github.io/CSS-Additions/image-rendering/spec/), section by section, with the tests that check
it: the explicit "must" statements, and what the spec states as plain declaratives (the property definition table, the
values, the resampling steps).

Rows marked "Derived" follow from another specification rather than from a sentence of this one. The introduction, the
examples (except where a row quotes one), the alternatives considered, and the open questions are non-normative and
have no rows.

Summary: 68 requirements.

- **56 covered**
- **1 by proxy** (IR-25)
- **6 partly** (IR-3, IR-16, IR-34, IR-40, IR-62, IR-63)
- **1 gap** (IR-29, `embed`, which waits for an answer to Ambiguity 4)
- **4 untestable** (IR-17, IR-50, IR-61, IR-68)

The status column says why for each.

Before this work there were 66 subtests in 16 files (one testharness file with 51 subtests, and 15 reftests) and no
requirement list. 13 of them passed in a browser without the feature, all of them invalid values.

Now there are 199 subtests in 72 files (4 testharness files with 131 subtests, and 68 reftests), and a manual page
with 3 steps. The 40 that pass without the feature are the guards in [baseline-passes.json](baseline-passes.json).

How it's checked:

- **automated** (testharness.js, no input)
- **reftest** (a screenshot compared with a reference page that draws the expected pixels at their own size)
- **manual** (a person, with [image-rendering-manual.html](image-rendering-manual.html) or the [native
  demo](../demo/))

**Where the expected pixels come from.**

[support/generate.py](support/generate.py) makes the first references with Pillow, and
[support/generate_more.py](support/generate_more.py) makes the others with
[support/spec_model.py](support/spec_model.py), which computes the spec's formulas directly and checks itself against
Pillow before it writes anything.

As a third check, all the references of generate.py were computed again from the spec's text by a separate program,
which isn't in the repository: they agree to within rounding (at most 0.55 of 255).

**How tight the tolerances are.** Reftests allow 1 of 255 in each channel, which is what
[#precision](https://arronei.github.io/CSS-Additions/image-rendering/spec/#precision) allows, and 2 where the
reference is itself rounded a second time (transparency, a video, or color-managed colors).

The two filters that are hardest to tell apart, `bicubic` and `lanczos` when shrinking, differ by at least 11 in those
tests, and the two color spaces that are, `a98-rgb` and `rec2020`, by 4.6.

The linear-light spaces (`srgb-linear`, `display-p3-linear`, and `xyz`) draw the same picture by definition, so no
test can tell one from another; each has a test, which fails any space that isn't linear.

The totalPixels value is the area of the images, so any pixel outside them must be exact.

File names drop the `image-rendering-` prefix. "Guard" marks a subtest in baseline-passes.json.

No reftest passes without the feature: each one whose own subject wouldn't change (unscaled.html, no-pixels.html,
space-no-blend.html) also draws an image shrunk with `box`, which only a browser with the feature draws right.

The subtests of cascade.html and accessible-name.html first check, in the same subtest, that the value they set
reaches the element.

| ID | Section | Requirement | Tests | How | Status |
| --- | --- | --- | --- | --- | --- |
| IR-1 | [#image-pixel](https://arronei.github.io/CSS-Additions/image-rendering/spec/#image-pixel) | An image pixel is one pixel of the image's data "after `image-orientation` is applied". | orientation.html (a JPEG whose orientation turns it a quarter: a center on an edge shows the second pixel in the turned order) | reftest | covered |
| IR-2 | [#scale-factor](https://arronei.github.io/CSS-Additions/image-rendering/spec/#scale-factor) | The scale factor "includes everything that sizes the image: its box, `object-fit`, `background-size`, `zoom`, transforms", on each axis. | box-shrink.html, object-fit-contain.html, background-crop.html, zoom.html, transform-scale.html, mixed-scale.html, svg-image.html (a `viewBox`) | reftest | covered |
| IR-3 | [#scale-factor](https://arronei.github.io/CSS-Additions/image-rendering/spec/#scale-factor) | The scale factor includes the device pixel ratio. | manual page, step "density"; every by-eye row of the native demo. Reftests run at a ratio of 1; zoom.html covers the same arithmetic. | manual | partly: WPT can't set a device pixel ratio |
| IR-4 | [#scaled](https://arronei.github.io/CSS-Additions/image-rendering/spec/#scaled) | An image whose scale factors are 1 and whose pixels line up with device pixels isn't scaled, and shows its own pixels. | unscaled.html | reftest | covered |
| IR-5 | [#scaled](https://arronei.github.io/CSS-Additions/image-rendering/spec/#scaled) | An image is scaled when "its image pixels don't line up with device pixels", even at its own size. | unaligned.html (moved by half a pixel each way) | reftest | covered (Ambiguity 8) |
| IR-6 | [#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering) | Value: any hint or filter keyword. | filters-parsing.html: "… should set the property value" for the five filter keywords; values.html: the same for the five hint keywords (`auto`, `pixelated`, `crisp-edges` are guards) | automated | covered |
| IR-7 | [#valdef-image-rendering-in-rectangular-color-space](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-in-rectangular-color-space) | Value: `in` and any `<rectangular-color-space>` after either kind of keyword (CSS Color 4's list, `display-p3-linear` included). | filters-parsing.html: the subtests with `in`; values.html: "bilinear in …", "auto in …", "box in xyz"; cascade.html: "@supports in a style sheet knows the filter keywords and the in clause"; filters-parsing.html: "CSS.supports agrees with parsing" | automated | covered (Ambiguity 1) |
| IR-8 | [#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering) | Nothing else is valid: no polar color space or hue method, no second keyword or clause, no `in` alone, no order but the grammar's, none of the values left out. | filters-parsing.html: 12 "should not set the property value"; values.html: 20 more (guards); cascade.html: "an invalid value is dropped and the filter keyword before it stays" | automated | covered |
| IR-9 | [#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering) | Derived (CSS Values): keywords are ASCII case-insensitive, and white space and comments may separate them. | values.html: `BOX`, `Lanczos IN sRGB-Linear`, `Nearest-Neighbor In SRGB`, <code>&#32;&#32;bicubic/&#42;&#42;/in   oklab&#32;</code> | automated | covered |
| IR-10 | [#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering) | "Initial: auto". | cascade.html: "initial is auto, and unset and inherit take the parent's keyword and color space" | automated | covered |
| IR-11 | [#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering) | "Applies to: all elements", pseudo-elements and the SVG presentation attribute (Derived, SVG 2) included. | cascade.html: "filter keywords and the in clause apply to all elements", "… to pseudo-elements", "the SVG presentation attribute takes a filter keyword and an in clause"; content.html (`::before`), svg-image.html | automated + reftest | covered |
| IR-12 | [#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering) | "Inherited: yes", as one value: a value without `in` doesn't keep the parent's color space. | filters-parsing.html: "image-rendering with a filter keyword is inherited"; cascade.html: "a value without in replaces an inherited value with in as a whole"; inherited-from-parent.html (reftest; inherited.html's own style also sets `box` on the image, so it doesn't check this) | automated + reftest | covered |
| IR-13 | [#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering) | Computed value: the keyword and the color space, "except that `in srgb` is dropped after a `<scaling-filter>`", and so kept after a hint keyword. | filters-parsing.html and values.html: "Property image-rendering value '…'" | automated | covered |
| IR-14 | [#example-values](https://arronei.github.io/CSS-Additions/image-rendering/spec/#example-values) | `bicubic in srgb` "serializes as `bicubic`": the specified value too. | filters-parsing.html: "bicubic in srgb", "nearest-neighbor in srgb" and the others should set the property value | automated | covered (Ambiguity 2) |
| IR-15 | [#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering) | "Animation type: discrete", between any two values, color spaces included. | cascade.html: "an animation between two filter keywords is discrete", "… two color spaces with the same keyword …", "… a hint keyword and a filter keyword …", "a CSS animation of filter keywords in @keyframes is discrete", "a transition that changes only the color space needs allow-discrete, and is discrete" | automated | covered |
| IR-16 | [#property](https://arronei.github.io/CSS-Additions/image-rendering/spec/#property) | The deprecated `optimizeSpeed` and `optimizeQuality` "stay as that specification says, and don't take `in`". | filters-parsing.html: "optimizeSpeed in srgb-linear"; values.html: "optimizeQuality in srgb-linear" (guards) | automated | partly: that they stay valid isn't tested (Ambiguity 9) |
| IR-17 | [#hint-keywords](https://arronei.github.io/CSS-Additions/image-rendering/spec/#hint-keywords) | With a hint keyword, the user agent chooses the filter, and can change it under load. | — | — | untestable: a permission |
| IR-18 | [#valdef-image-rendering-nearest-neighbor](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-nearest-neighbor) | `nearest-neighbor`: the pixel the center falls in, "No colors are blended, when enlarging or shrinking". | nearest-neighbor-enlarge.html, -shrink.html, -centers.html | reftest, exact | covered |
| IR-19 | [#valdef-image-rendering-box](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-box) | `box`: the average of the pixels whose centers a device pixel covers when shrinking; the same as `nearest-neighbor` when enlarging. | box-shrink.html, box-enlarge.html, box-uneven.html (the spec's 3-to-2 example) | reftest | covered |
| IR-20 | [#valdef-image-rendering-bilinear](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-bilinear) | `bilinear`: the triangle filter. | bilinear-enlarge.html, bilinear-shrink.html | reftest | covered |
| IR-21 | [#valdef-image-rendering-bicubic](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-bicubic) | `bicubic`: Catmull-Rom, *a* = −0.5. | bicubic-enlarge.html, bicubic-shrink.html | reftest | covered |
| IR-22 | [#valdef-image-rendering-lanczos](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-lanczos) | `lanczos`: three lobes. | lanczos-enlarge.html, lanczos-shrink.html | reftest | covered |
| IR-23 | [#valdef-image-rendering-in-rectangular-color-space](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-in-rectangular-color-space) | With a filter keyword, colors are blended in the space given with `in`. | srgb-linear.html, space-display-p3.html, -display-p3-linear, -a98-rgb, -prophoto-rgb, -rec2020, -lab, -oklab, -xyz | reftest | covered (`xyz-d50` and `xyz-d65` by parsing only: linear, so drawn the same as `xyz`) |
| IR-24 | [#valdef-image-rendering-in-rectangular-color-space](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-in-rectangular-color-space) | "With a filter keyword, when `in` is omitted, colors are blended in `srgb`", whatever the image's own space is. | box-shrink.html and the other filter tests; wide-gamut.html (a Display P3 image) | reftest | covered |
| IR-25 | [#valdef-image-rendering-in-rectangular-color-space](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-in-rectangular-color-space) | With a hint keyword and `in`, whatever filter the user agent chooses "must blend in the given space". | hint-auto-linear.html (`auto`), hint-smooth-linear.html (`smooth`, `high-quality`), in `srgb-linear` and `srgb` | reftest | proxy: one-pixel stripes shrunk to half give one gray with any symmetric filter that blends (Ambiguity 7); `pixelated` and `crisp-edges` may not blend |
| IR-26 | [#valdef-image-rendering-in-rectangular-color-space](https://arronei.github.io/CSS-Additions/image-rendering/spec/#valdef-image-rendering-in-rectangular-color-space) | "The space has no effect when nothing is blended": `nearest-neighbor`, and `box` when enlarging. | space-no-blend.html | reftest | covered (`crisp-edges` is the user agent's choice) |
| IR-27 | [#example-intro](https://arronei.github.io/CSS-Additions/image-rendering/spec/#example-intro) | A browser without a filter keyword keeps the declaration before it, and one with it uses the later one. | cascade.html: "a filter keyword wins over a hint keyword declared before it" | automated | covered |
| IR-28 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | Applies to the content of `img`, `input type=image`, and `object`. | box-shrink.html, input-image.html, object.html | reftest | covered |
| IR-29 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | Applies to the content of `embed`. | — | — | gap: HTML loads an `embed`'s image as a document of its own, which the page's value doesn't reach (Ambiguity 4) |
| IR-30 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | Applies to "a `video` element's frames and poster". | video.html, video-poster.html | reftest | covered |
| IR-31 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | Applies to "the bitmap of a `canvas` element when it is drawn at a size other than its own". | canvas.html | reftest | covered |
| IR-32 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | Applies to the SVG `image` element. | svg-image.html | reftest | covered |
| IR-33 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | Applies to raster images in `background-image`, `border-image-source`, `mask-image`, `list-style-image`, and `content`. | background.html, border-image.html, mask-image.html, list-style-image.html, content.html | reftest | covered |
| IR-34 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | Applies to raster images in `cursor`. | manual page, step "cursor" | manual | partly: a screenshot has no cursor (Ambiguity 10) |
| IR-35 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | "Each slice of a border image is resampled on its own", with neighbors only from that slice. | border-image.html | reftest | covered |
| IR-36 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | A mask image is resampled before it is used as a mask. | mask-image.html | reftest | covered |
| IR-37 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | The property has no effect on an SVG image. | no-pixels.html | reftest | covered |
| IR-38 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | A raster image inside an SVG image uses the value inside that document, "which the page's value doesn't reach". | svg-raster.html | reftest | covered |
| IR-39 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | The property has no effect on gradients. | no-pixels.html | reftest | covered |
| IR-40 | [#images](https://arronei.github.io/CSS-Additions/image-rendering/spec/#images) | For video, the filter applies "after the user agent has converted it to RGB". | video.html | reftest | partly: its frames are black and white, because how chroma is brought up to size isn't defined, and a gray depends on the transfer function the browser gives the file, so only luma is checked |
| IR-41 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | Step 1: convert to the interpolation space "without clamping", and before premultiplying. | wide-gamut.html (P3 colors outside sRGB, blended in `srgb`), space-lab.html, space-oklab.html, space-alpha.html (partly transparent colors) | reftest | covered |
| IR-42 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | Step 1: "premultiply its color by its alpha". | premultiplied.html, alpha-clamp.html, space-alpha.html | reftest | covered |
| IR-43 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | Steps 2 and 3: horizontally then vertically, each with its own scale factor. | mixed-scale.html, border-image.html, orientation.html | reftest | covered |
| IR-44 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | Step 2: "Keep the results at full precision: don't round or clamp them." | full-precision.html (overshoot between the passes) | reftest | covered |
| IR-45 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | Step 4: "Clamp alpha to the range 0 to 1, and divide the color by it. A pixel whose alpha is 0 is transparent black." | alpha-clamp.html, space-alpha.html | reftest | covered |
| IR-46 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | Step 5: "Convert the color back to the image's color space, and clamp it to that space's range." | wide-gamut.html, full-precision.html | reftest | covered |
| IR-47 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | "The image is the whole image": what `object-fit`, `object-view-box`, or a clip hides is still a neighbor. | object-fit-cover.html, object-view-box.html, clip.html, background-crop.html | reftest | covered |
| IR-48 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | "Each tile of a repeated background is resampled on its own". | background-repeat.html | reftest | covered |
| IR-49 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | A user agent that decodes at a smaller size "must still give the result above". | decode-size.html (a 1024 by 1024 JPEG at 64 by 64) | reftest | covered |
| IR-50 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | An image too large to resample may be drawn with `bilinear`, "only for images it would otherwise fail to draw". | — | — | untestable: the limit is the user agent's, and the second half is a "should" |
| IR-51 | [#one-axis](https://arronei.github.io/CSS-Additions/image-rendering/spec/#one-axis) | `nearest-neighbor` is *v*<sub>⌊*p*⌋</sub>: a center on an edge shows the second pixel. | nearest-neighbor-enlarge.html, unaligned.html, flip.html, rotate-90.html | reftest | covered |
| IR-52 | [#one-axis](https://arronei.github.io/CSS-Additions/image-rendering/spec/#one-axis) | *s* is the larger of 1 and 1 / *r*: a kernel widens when shrinking and keeps its width when enlarging. | every -shrink and -enlarge test; mixed-scale.html (both at once) | reftest | covered |
| IR-53 | [#one-axis](https://arronei.github.io/CSS-Additions/image-rendering/spec/#one-axis) | "near an edge, the weights of the pixels inside are divided by their own sum": edge pixels aren't repeated, and nothing outside counts. | bilinear-shrink.html, bicubic-enlarge.html, lanczos-enlarge.html, and the others that show an image's edges | reftest | covered |
| IR-54 | [#one-axis](https://arronei.github.io/CSS-Additions/image-rendering/spec/#one-axis) | The box kernel is half open, −0.5 < *x* ≤ 0.5. | box-enlarge.html, box-uneven.html | reftest | covered (Ambiguity 12) |
| IR-55 | [#precision](https://arronei.github.io/CSS-Additions/image-rendering/spec/#precision) | Every channel of every pixel is within 1 in the 8-bit range. | every reftest: 1, or 2 where the reference itself is rounded a second time (transparency, a video, color-managed colors) | reftest | covered (Ambiguity 5) |
| IR-56 | [#precision](https://arronei.github.io/CSS-Additions/image-rendering/spec/#precision) | `nearest-neighbor`, and `box` when enlarging, show the exact pixel, except where a center is within 1/256 of an edge "but not on it". | nearest-neighbor-centers.html (centers 1/200 and 1/128 from an edge, and none nearer), nearest-neighbor-enlarge.html (on the edge) | reftest | covered |
| IR-57 | [#transforms](https://arronei.github.io/CSS-Additions/image-rendering/spec/#transforms) | With a scale and a translation, the steps apply as written, once, from the image's own pixels. | transform-scale.html (two nested scales), fractional-size.html (a size that isn't whole), unaligned.html (a translation), flip.html | reftest | covered (Ambiguity 6) |
| IR-58 | [#transforms](https://arronei.github.io/CSS-Additions/image-rendering/spec/#transforms) | Step 1: each scale factor is the length the mapping gives an image pixel along that axis, "measured at the center of the image". | skew.html, perspective.html | reftest | covered |
| IR-59 | [#transforms](https://arronei.github.io/CSS-Additions/image-rendering/spec/#transforms) | Step 2: resample with the named filter "to the size those two factors give". | rotate.html, rotate-shrink.html, rotate-90.html, skew.html, perspective.html | reftest | covered (whole sizes only, Ambiguity 6) |
| IR-60 | [#transforms](https://arronei.github.io/CSS-Additions/image-rendering/spec/#transforms) | Step 3: draw that result through the rest of the mapping "with `bilinear`". | rotate-middle.html (computed reference); rotate.html, rotate-shrink.html, skew.html, perspective.html (the browser's own drawing of the step 2 image) | reftest | covered |
| IR-61 | [#motion](https://arronei.github.io/CSS-Additions/image-rendering/spec/#motion) | While the mapping is changing, the user agent may draw with a faster filter. | — | — | untestable: a permission |
| IR-62 | [#motion](https://arronei.github.io/CSS-Additions/image-rendering/spec/#motion) | "Once the mapping stops changing, the image must be drawn as #resampling says." | after-transition.html; manual page, step "pinch" | reftest + manual | partly: a transition is tested; a pinch-zoom is manual; a scroll by part of a pixel isn't tested, because scroll positions may be snapped |
| IR-63 | [#motion](https://arronei.github.io/CSS-Additions/image-rendering/spec/#motion) | "For a video or an animated image, the user agent must resample each frame", or use `bilinear` for one that isn't ready in time. | animated-image.html (the last frame), video.html (a paused frame) | reftest | partly: a frame that is replaced can be late, so only frames that stay are checked |
| IR-64 | [#faithful](https://arronei.github.io/CSS-Additions/image-rendering/spec/#faithful) | With a filter keyword, no super resolution, sharpening, or artifact removal. | every filter reftest, most of them noise; the "sharpen" mutant below fails them | reftest | covered |
| IR-65 | [#faithful](https://arronei.github.io/CSS-Additions/image-rendering/spec/#faithful) | "Color management still applies." | wide-gamut.html (`nearest-neighbor` on a Display P3 image) | reftest | covered |
| IR-66 | [#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling) | Derived: a change of the value alone, or of its color space alone, draws the image again. | dynamic.html | reftest | covered |
| IR-67 | [#a11y](https://arronei.github.io/CSS-Additions/image-rendering/spec/#a11y) | "The property never changes an image's alternative text or accessible name." | accessible-name.html: "an image with a filter keyword keeps its role and accessible name" | automated | covered |
| IR-68 | [#privacy](https://arronei.github.io/CSS-Additions/image-rendering/spec/#privacy) | Privacy and security: nothing new is exposed. | — | — | untestable: a statement about the design |

## Changes to existing subtests (needs owner approval)

No assertion, reference, tolerance, or name was changed, and nothing was removed. New cases are in new files. One
addition was made to the 15 reftests that existed, through generate.py:

| Subtest | Old | New | Why |
| --- | --- | --- | --- |
| The 15 existing reftests (background, bicubic-enlarge, bicubic-shrink, bilinear-enlarge, bilinear-shrink, box-enlarge, box-shrink, inherited, lanczos-enlarge, lanczos-shrink, nearest-neighbor-enlarge, nearest-neighbor-shrink, object-fit-cover, premultiplied, srgb-linear) | Captured two frames after the load event. | The root element has `class="reftest-wait"`, and [support/settle.js](support/settle.js) removes it once the images are decoded and 30 frames have been drawn. | A browser can decode and draw an image after the load event.<br><br>With the polyfill, which always does, whether a test passed depended on how busy the machine was: up to 9 of them and of the new ones differed from run to run.<br><br>The picture that is compared is the same. The spec allows the delay: "Only the result is defined. A user agent can compute it any way it likes" ([#resampling](https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling)). |

One proposed change, not made: in srgb-linear.html, `<meta name="assert" content="Black and white rows shrunk to half with
"box in srgb-linear" average …">` has unescaped quotes, so the assertion text ends at "with". generate.py should escape
them. Nothing that is checked depends on it.

A second one, not made: inherited.html claims to test inheritance, but the style that generate.py gives every test,
`img { … image-rendering: box; }`, also sets the property on the image itself, so the test passes in a browser that
doesn't inherit it.

"Inherited: yes"
([#propdef-image-rendering](https://arronei.github.io/CSS-Additions/image-rendering/spec/#propdef-image-rendering)) is
checked by the new inherited-from-parent.html, where only the parent has a value. inherited.html could be removed.

## Polyfill expected failures

[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new; it was written with
`--update-expectations` after every failure was triaged. Before this work, 39 of 66 subtests failed with the polyfill
and none was listed.

Now 74 of 199 pass and 125 fail, all listed. The labels: **limit of script** (no script could pass), **polyfill gap**
(possible, not done), **polyfill bug** (wrong). The numbers are the differences in the [polyfill
README](../polyfill/README.md#differences-from-the-spec).

None is a limit of script: the reference model of the mutation check below is a script, and passes every subtest.

| Subtests | Label | Why |
| --- | --- | --- |
| filters-parsing.html: the 38 that aren't guards. values.html: the 39 that aren't guards. cascade.html: all 13. accessible-name.html (its precondition reads the computed value) | polyfill gap | The property's new values aren't in CSSOM (difference 1). |
| dynamic.html | polyfill gap | Script sets `style.imageRendering`, which drops the new value before the polyfill can see it (difference 1). |
| background.html, background-crop.html, background-repeat.html, border-image.html, mask-image.html, list-style-image.html, content.html, input-image.html, object.html, canvas.html, video.html, video-poster.html, svg-image.html | polyfill gap | Only `img` elements are drawn (difference 2). |
| svg-raster.html | polyfill gap | A raster image inside an SVG image isn't drawn (difference 2). |
| transform-scale.html, fractional-size.html, after-transition.html (its transition is of `transform`), unaligned.html, zoom.html, rotate.html, rotate-middle.html, rotate-shrink.html, skew.html, perspective.html | polyfill gap | Transforms and `zoom` aren't in the scale factor (difference 3). |
| space-display-p3.html, space-a98-rgb.html, space-prophoto-rgb.html, space-rec2020.html, space-lab.html | polyfill gap | Blended in `srgb`, with a console warning (difference 4). |
| space-display-p3-linear.html | polyfill gap | The value isn't known, so the whole declaration is ignored (difference 4). |
| animated-image.html | polyfill bug | An animated image is frozen on its first frame (difference 5). |
| object-view-box.html | polyfill bug | `object-view-box` is ignored, so the whole image is squeezed into the box (difference 6). |
| wide-gamut.html | polyfill bug | The image is read through an sRGB canvas, which clamps colors outside sRGB, even with `nearest-neighbor` (difference 7). |

## Mutation check

A reference model of the spec was written in a scratch folder (it isn't in the repository, and isn't a polyfill): a
script that patches CSSOM, resamples every kind of image, and takes the polyfill's place in a copy of the tree. The
correct model passes all 199 subtests, so the tests can all be passed at once.

Each of the 50 broken variants below was run on the whole suite, and each was caught. Up to ten files are listed for
each. One more variant, which runs `bicubic` on images at their own size, passes, as it should: every filter gives
such an image its own pixels.

| Mutant | Subtests that fail | Files |
| --- | --- | --- |
| Kernels don't widen when shrinking (what a GPU's own `bilinear` does) | 44 | after-transition, animated-image, background, bicubic-shrink, bilinear-shrink, border-image, box-shrink, box-uneven, canvas, content, and 34 more |
| `box` averages by area | 5 | box-enlarge, box-uneven, mixed-scale, nearest-neighbor-centers, space-no-blend |
| The box kernel is closed at both ends | 4 | box-enlarge, box-uneven, mixed-scale, space-no-blend |
| The box kernel is open at the other end | 4 | box-enlarge, box-uneven, mixed-scale, space-no-blend |
| `nearest-neighbor` picks the first pixel when a center is on an edge | 8 | decode-size, flip, nearest-neighbor-enlarge, orientation, rotate-90, space-no-blend, unaligned, wide-gamut |
| Positions are off by 1/100 of an image pixel | 27 | alpha-clamp, background-crop, background-repeat, bicubic-enlarge, bilinear-enlarge, border-image, box-enlarge, box-uneven, clip, decode-size, and 17 more |
| `bicubic` with *a* = −0.75 | 11 | alpha-clamp, bicubic-enlarge, bicubic-shrink, border-image, full-precision, mixed-scale, object-fit-contain, orientation, unaligned, video, and 1 more |
| `bicubic` is Mitchell-Netravali | 11 | alpha-clamp, bicubic-enlarge, bicubic-shrink, border-image, full-precision, mixed-scale, object-fit-contain, orientation, unaligned, video, and 1 more |
| `lanczos` has two lobes | 13 | alpha-clamp, background-crop, background-repeat, clip, full-precision, lanczos-enlarge, lanczos-shrink, mixed-scale, object-fit-cover, object-view-box, and 3 more |
| Edge pixels are repeated outside the image | 17 | alpha-clamp, background-repeat, bicubic-enlarge, bicubic-shrink, bilinear-shrink, border-image, full-precision, lanczos-enlarge, lanczos-shrink, mixed-scale, and 7 more |
| Weights aren't divided by their sum | 24 | alpha-clamp, background-crop, background-repeat, bicubic-enlarge, bicubic-shrink, bilinear-enlarge, bilinear-shrink, border-image, box-uneven, clip, and 14 more |
| Colors are clamped between the two passes | 21 | alpha-clamp, background-crop, background-repeat, bicubic-enlarge, border-image, clip, full-precision, lanczos-enlarge, mixed-scale, object-fit-cover, and 11 more |
| Colors aren't premultiplied | 3 | alpha-clamp, premultiplied, space-alpha |
| Color is divided by alpha that isn't clamped | 1 | alpha-clamp |
| Colors are converted after they are premultiplied, and converted back before alpha is divided out | 1 | space-alpha |
| One scale factor is used for both axes | 2 | mixed-scale, orientation |
| `in` is ignored | 15 | dynamic, hint-auto-linear, hint-smooth-linear, space-a98-rgb, space-display-p3-linear, space-display-p3, space-lab, space-no-blend, space-oklab, space-prophoto-rgb, and 5 more |
| Every color space but `srgb` blends in linear light | 7 | space-a98-rgb, space-alpha, space-display-p3, space-lab, space-oklab, space-prophoto-rgb, space-rec2020 |
| `rec2020` uses BT.2020's older transfer function | 1 | space-rec2020 |
| Colors are clamped when converted to the interpolation space | 5 | space-alpha, space-lab, space-no-blend, space-oklab, wide-gamut |
| Without `in`, colors blend in the image's own space | 1 | wide-gamut |
| A hint keyword accepts `in` and ignores it | 2 | hint-auto-linear, hint-smooth-linear |
| `image-orientation` is ignored | 1 | orientation |
| A tie is broken in the order of the data, not of the turned image | 1 | orientation |
| A large image is decoded at a smaller size, with a filter | 1 | decode-size |
| An image is cropped before it is resampled | 3 | background-crop, object-fit-cover, object-view-box |
| A tile's neighbors come from the next tile | 1 | background-repeat |
| A border image's slices see the slices next to them | 1 | border-image |
| Only `img` elements are resampled | 13 | background-crop, background-repeat, background, border-image, canvas, content, input-image, list-style-image, mask-image, object, and 3 more |
| Mask images are left out | 1 | mask-image |
| An SVG's `viewBox` isn't in the scale factor | 1 | svg-image |
| `zoom` isn't in the scale factor | 1 | zoom |
| A drawn size that isn't whole is rounded before the image is resampled | 1 | fractional-size |
| Transforms aren't in the scale factor | 9 | after-transition, fractional-size, perspective, rotate, rotate-middle, rotate-shrink, skew, transform-scale, unaligned |
| Both scale factors are the square root of the change in area | 1 | perspective |
| Scale factors are measured at the image's corner | 1 | perspective |
| The resampled image is turned with nearest neighbor | 5 | perspective, rotate-middle, rotate-shrink, rotate, skew |
| Enlarged images are sharpened a little (contrast up by 10%) | 25 | alpha-clamp, background-crop, background-repeat, bicubic-enlarge, bilinear-enlarge, border-image, box-enlarge, clip, flip, full-precision, and 15 more |
| An image at its own size but between device pixels isn't resampled | 1 | unaligned |
| The page's value reaches the images inside an SVG image that sets none | 1 | svg-raster |
| The page's value wins inside an SVG image | 1 | svg-raster |
| An animated image stays on its first frame | 1 | animated-image |
| The faster filter stays after a transition ends | 1 | after-transition |
| A change of the value doesn't draw the image again | 3 | after-transition, canvas, dynamic |
| Polar color spaces are accepted | 7 | cascade, filters-parsing, values |
| `in` is accepted only after a filter keyword | 28 | filters-parsing, hint-auto-linear, hint-smooth-linear, values |
| `in srgb` is kept after a filter keyword | 11 | filters-parsing, values |
| `in srgb` is dropped after a hint keyword too | 8 | filters-parsing, values |
| An `img` with no value of its own doesn't use its parent's | 1 | inherited-from-parent |
| The property isn't inherited | 6 | cascade, filters-parsing, inherited-from-parent, list-style-image |

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **`in xyz`.** `xyz` is another name for `xyz-d65`, and CSS Color serializes `color(xyz …)` as `xyz-d65`. The spec
   doesn't say which name this property keeps. values.html takes either.
2. **The specified value of `in srgb`.** Only the computed value is said to drop it. That the specified value does too is
   only in an example's comment, "the same; serializes as "bicubic"", which filters-parsing.html follows.
3. **Images that are too large** (settled by the owner on 2026-12-23, and now in the spec). A user agent may draw an image with
   `bilinear` when it would otherwise fail to draw it. #property used to allow only what #motion does.
4. **`embed`.** #images lists "The content of `img`, `input type=image`, `object`, and `embed` elements", but HTML
   displays an `embed`'s resource, an image included, in a child navigable, which has its own root element that the
   page's `image-rendering` isn't inherited by. The spec should drop `embed`, or say how the value gets there.
5. **The precision of transparent pixels.** "every channel of every pixel is within 1" can't be met by a buffer of 8 bits
   premultiplied by alpha: at low alpha, one step of the premultiplied color is many steps of the color. The tests compare
   the pixels drawn on a background. The spec should ask for the precision of the premultiplied, or the composited, color.
6. **Transforms.** "to the size those two factors give" doesn't say how a size that isn't whole is rounded, and
   nothing says how the partly covered pixels at the image's edges are drawn.

   It also isn't said if a flip (a negative scale) is "a scale and a translation".

   The tests use sizes that are whole, compare edges with the browser's own drawing of the expected image, and take
   the flip as the same result, mirrored.
7. **A hint keyword with `in`** can only be seen where the browser's filter blends, so only a proxy is possible.
   hint-auto-linear.html and hint-smooth-linear.html would fail a browser whose `auto`, `smooth`, or `high-quality`
   skips pixels when shrinking to half. The spec allows that, so
   a browser that fails for this reason isn't wrong.
8. **Snapping.** Browsers snap an image's box to device pixels in layout, so an image at a fractional position is
   usually "lined up" after all. The spec doesn't mention it. unaligned.html uses a transform, which isn't snapped.
9. **`optimizeSpeed` and `optimizeQuality`** "stay as that specification says", and CSS Images 3 says user agents must
   accept them, but Chrome doesn't accept them in `image-rendering`. The tests check only that they don't take `in`.
10. **Cursors.** The size of a cursor image in device pixels is the platform's, so a scale factor can't be known. The
    manual page asks only if the pixels are hard.
11. **`rec2020`.** CSS Color 4 now defines its transfer function as a gamma of 2.4. Chrome's `color-mix()` still uses the
    older piecewise function, so an implementation that reuses it fails space-rec2020.html, by up to 5. The
    test follows CSS Color 4.
12. **Rounding at the ends of the box kernel.**

    [#precision](https://arronei.github.io/CSS-Additions/image-rendering/spec/#precision) lets `nearest-neighbor`, and
    `box` when enlarging, show either pixel when a center is within 1/256 of an edge, but says nothing for `box` when
    shrinking, where a pixel's center can also fall on the end of the interval, and rounding moves the whole pixel in
    or out.

    Shrunk from 7 to 6, the plain formula in 64-bit floating point gives the third device pixel one image pixel, not
    the average of two that real numbers give.

    As written, that doesn't conform. box-uneven.html uses 3 to 2, where floating point is exact, and no test checks
    the others. The spec should give `box` the same allowance when shrinking, or say that it is computed exactly.
