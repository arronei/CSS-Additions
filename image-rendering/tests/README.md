# Exact filters for `image-rendering`: tests

Conformance tests for the [image rendering filters spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill.

They're in [web-platform-tests](https://web-platform-tests.org/) format, so they run from a WPT server, not from this
site. [Running the tests](../../tests/) says how. The reftests compare at a device pixel ratio of 1, as WPT runs them.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the tests that check it, and what is
  still manual or untestable, with the ambiguities found in the spec.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: 34
  invalid values, and the three hint keywords that browsers already have, specified and computed. They are deliberate
  no-regression guards. If another subtest passes in a browser without the feature, that subtest is broken:
  `node tools/run-tests.mjs --baseline image-rendering`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 74 of the 199 subtests pass, and the 125 in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) fail. Each is labelled in REQUIREMENTS.md. None is
  a **limit of script** (impossible in JS):
  - **polyfill gap** (possible, not done): the new values aren't in CSSOM; only `img` elements are drawn; transforms and
    `zoom` aren't in the scale; and `in` doesn't blend in every color space;
  - **polyfill bug** (wrong): an animated image is frozen on its first frame, `object-view-box` is ignored, and colors
    outside sRGB are clamped.
- To see the filters, open the demos:
  - the [Native demo (no polyfill)](../demo/), which checks a browser's own implementation, with automated checks and
    checks by eye, and is disabled where the feature is missing;
  - the [Polyfill demo](../polyfill/demo.html), which shows the polyfill's images.
- [image-rendering-manual.html](image-rendering-manual.html) has the checks only a person can make: a cursor image, the
  screen's pixel density and the browser's zoom, and a pinch-zoom. Each step first checks by script that the browser
  supports the filter keywords and that the step's value reaches its element, and disables its Pass and Fail buttons if
  not.

## Automated tests

| Test | What it checks |
| --- | --- |
| [image-rendering-filters-parsing.html](image-rendering-filters-parsing.html) | Parsing and computed values: the five filter keywords, `in` with a rectangular color space after any keyword, `in srgb` dropped after a filter keyword but kept after a hint keyword, the values left out (`trilinear`, `seam-carving`, `fractal`), and inheritance. |
| [image-rendering-nearest-neighbor-shrink.html](image-rendering-nearest-neighbor-shrink.html) | Reftest, exact. Shrunk to a third, each device pixel is the image pixel its center falls in. |
| [image-rendering-nearest-neighbor-enlarge.html](image-rendering-nearest-neighbor-enlarge.html) | Reftest, exact. Enlarged 2.5 times, with centers that fall exactly on pixel edges, which pick the second pixel. |
| [image-rendering-box-shrink.html](image-rendering-box-shrink.html) | Reftest. Shrunk to a third, each device pixel is the average of a 3 by 3 block. |
| [image-rendering-box-enlarge.html](image-rendering-box-enlarge.html) | Reftest, exact. Enlarged, `box` is `nearest-neighbor`. |
| [image-rendering-bilinear-enlarge.html](image-rendering-bilinear-enlarge.html), [-shrink](image-rendering-bilinear-shrink.html) | Reftests. The triangle filter, enlarged 3 times and shrunk to 10/24, where it widens. |
| [image-rendering-bicubic-enlarge.html](image-rendering-bicubic-enlarge.html), [-shrink](image-rendering-bicubic-shrink.html) | Reftests. The Catmull-Rom cubic, enlarged and shrunk. |
| [image-rendering-lanczos-enlarge.html](image-rendering-lanczos-enlarge.html), [-shrink](image-rendering-lanczos-shrink.html) | Reftests. The 3-lobe Lanczos, enlarged and shrunk. |
| [image-rendering-srgb-linear.html](image-rendering-srgb-linear.html) | Reftest. Black and white rows shrunk with `box in srgb-linear` are `rgb(188, 188, 188)`, not sRGB's 128. |
| [image-rendering-premultiplied.html](image-rendering-premultiplied.html) | Reftest. Colors are blended premultiplied by alpha, so transparent pixels' colors don't show. |
| [image-rendering-object-fit-cover.html](image-rendering-object-fit-cover.html) | Reftest. An image cropped by `object-fit: cover` is resampled whole, so the pixels cut off are still neighbors. |
| [image-rendering-background.html](image-rendering-background.html) | Reftest. A filter keyword applies to a background image. |
| [image-rendering-inherited.html](image-rendering-inherited.html) | Reftest. A filter keyword on a parent applies to an `img` in it. (Its style also sets the keyword on the `img`; the next test doesn't.) |
| [image-rendering-inherited-from-parent.html](image-rendering-inherited-from-parent.html) | Reftest. An `img` with no value of its own is drawn with its parent's filter keyword. |
| [image-rendering-values.html](image-rendering-values.html) | Every hint and filter keyword, alone and with every rectangular color space, specified and computed; letter case, white space, and comments; and 21 more values that are invalid. |
| [image-rendering-cascade.html](image-rendering-cascade.html) | The fallback in the cascade, `@supports`, inheritance as one value, the initial value, pseudo-elements and other elements, the SVG presentation attribute, and discrete animation and transitions. |
| [image-rendering-accessible-name.html](image-rendering-accessible-name.html) | An image with a filter keyword keeps its role and accessible name. |
| [image-rendering-nearest-neighbor-centers.html](image-rendering-nearest-neighbor-centers.html) | Reftest, exact. Centers just farther from an edge between two pixels than the 1/256 the spec leaves open. |
| [image-rendering-box-uneven.html](image-rendering-box-uneven.html) | Reftest. Shrunk from 3 to 2, `box` averages the pixels whose centers are in its half-open interval, not by area. |
| [image-rendering-mixed-scale.html](image-rendering-mixed-scale.html) | Reftest. Shrunk on one axis and enlarged on the other. |
| [image-rendering-full-precision.html](image-rendering-full-precision.html) | Reftest. The overshoot of `bicubic` and `lanczos` is kept between the two passes. |
| [image-rendering-alpha-clamp.html](image-rendering-alpha-clamp.html) | Reftest. Alpha that overshoots is clamped before the color is divided by it. |
| [image-rendering-unscaled.html](image-rendering-unscaled.html) | Reftest. An image at its own size shows its own pixels with every filter. |
| [image-rendering-unaligned.html](image-rendering-unaligned.html) | Reftest. An image at its own size, moved by half a pixel, is resampled. |
| [image-rendering-fractional-size.html](image-rendering-fractional-size.html) | Reftest. An image drawn 20.4 or 8.4 device pixels wide is resampled at that scale, not at a whole size's. |
| [image-rendering-space-display-p3.html](image-rendering-space-display-p3.html), [space-display-p3-linear](image-rendering-space-display-p3-linear.html), [space-a98-rgb](image-rendering-space-a98-rgb.html), [space-prophoto-rgb](image-rendering-space-prophoto-rgb.html), [space-rec2020](image-rendering-space-rec2020.html), [space-lab](image-rendering-space-lab.html), [space-oklab](image-rendering-space-oklab.html), [space-xyz](image-rendering-space-xyz.html) | Reftests. Colors are blended in each rectangular color space, with CSS Color 4's conversions. |
| [image-rendering-space-alpha.html](image-rendering-space-alpha.html) | Reftest. Partly transparent colors are converted to the color space before they are premultiplied. |
| [image-rendering-space-no-blend.html](image-rendering-space-no-blend.html) | Reftest. The color space has no effect when nothing is blended. |
| [image-rendering-hint-auto-linear.html](image-rendering-hint-auto-linear.html), [hint-smooth-linear](image-rendering-hint-smooth-linear.html) | Reftests. A hint keyword with `in` blends in the color space given, whatever filter the browser chooses. |
| [image-rendering-wide-gamut.html](image-rendering-wide-gamut.html) | Reftest. A Display P3 image is blended in `srgb` without clamping, converted back to its own space, and color managed. |
| [image-rendering-input-image.html](image-rendering-input-image.html), [object](image-rendering-object.html), [canvas](image-rendering-canvas.html), [video-poster](image-rendering-video-poster.html) | Reftests. The filters apply to `input type=image`, `object`, `canvas`, and a video's poster. |
| [image-rendering-video.html](image-rendering-video.html) | Reftest. A video's frame, shrunk and enlarged. |
| [image-rendering-svg-image.html](image-rendering-svg-image.html) | Reftest. The SVG `image` element, with a style and with the presentation attribute, in a `viewBox`. |
| [image-rendering-background-repeat.html](image-rendering-background-repeat.html) | Reftest. A tile's neighbors come only from that tile. |
| [image-rendering-background-crop.html](image-rendering-background-crop.html) | Reftest. The hidden parts of a background image are still neighbors. |
| [image-rendering-border-image.html](image-rendering-border-image.html) | Reftest. Each slice is resampled on its own. |
| [image-rendering-mask-image.html](image-rendering-mask-image.html) | Reftest. A mask image is resampled before it masks. |
| [image-rendering-list-style-image.html](image-rendering-list-style-image.html) | Reftest. A marker image. |
| [image-rendering-content.html](image-rendering-content.html) | Reftest. An image from `content`, in an element and in a pseudo-element. |
| [image-rendering-no-pixels.html](image-rendering-no-pixels.html) | Reftest. An SVG image and a gradient don't change. |
| [image-rendering-svg-raster.html](image-rendering-svg-raster.html) | Reftest. A raster image inside an SVG image uses the value in that document, not the page's. |
| [image-rendering-object-view-box.html](image-rendering-object-view-box.html), [clip](image-rendering-clip.html) | Reftests. The parts that `object-view-box`, `overflow`, or `clip-path` hides are still neighbors. |
| [image-rendering-object-fit-contain.html](image-rendering-object-fit-contain.html) | Reftest. The scale factor is the one `object-fit` gives. |
| [image-rendering-zoom.html](image-rendering-zoom.html), [transform-scale](image-rendering-transform-scale.html) | Reftests. `zoom` and scaling transforms are part of the scale factor, and the image is resampled once. |
| [image-rendering-flip.html](image-rendering-flip.html), [rotate-90](image-rendering-rotate-90.html) | Reftests. A flip and a quarter turn don't change which pixel is second at an edge. |
| [image-rendering-rotate.html](image-rendering-rotate.html), [rotate-shrink](image-rendering-rotate-shrink.html), [skew](image-rendering-skew.html), [perspective](image-rendering-perspective.html) | Reftests. A turned, skewed, or tilted image is resampled to the size its scale factors give, then drawn with `bilinear`. |
| [image-rendering-rotate-middle.html](image-rendering-rotate-middle.html) | Reftest, with a computed reference. The resampled image is turned with `bilinear`, not with the filter named. |
| [image-rendering-orientation.html](image-rendering-orientation.html) | Reftest. Pixels are counted after `image-orientation` is applied. |
| [image-rendering-decode-size.html](image-rendering-decode-size.html) | Reftest. A JPEG decoded at a smaller size gives the result of the whole image. |
| [image-rendering-after-transition.html](image-rendering-after-transition.html) | Reftest. After a transition ends, the image is drawn exactly. |
| [image-rendering-dynamic.html](image-rendering-dynamic.html) | Reftest. Changing the filter, or only the color space, draws the image again. |
| [image-rendering-animated-image.html](image-rendering-animated-image.html) | Reftest. The last frame of an animated PNG is resampled. |

Most test images are noise, so a different filter shows up as a failure. The references are made by
[support/generate.py](support/generate.py), which computes each one as the spec says, with Pillow's `Image.resize()`
on 32-bit float images for `box`, `bilinear`, `bicubic`, and `lanczos`, and directly for `nearest-neighbor`.
[support/generate_more.py](support/generate_more.py) makes the tests that Pillow can't (color spaces, offsets,
transforms, other elements and properties) from the spec's formulas, in [support/spec_model.py](support/spec_model.py),
which first checks itself against Pillow. To change a test, edit the script that makes it and run them both:

```sh
pip install pillow
python image-rendering/tests/support/generate_more.py
```

[support/settle.js](support/settle.js) holds each reftest's screenshot until its images are decoded and about half a second
of frames has been drawn, because a browser can draw an image after the load event, a change by script, or the end of a transition.

The three media files in support/ need an encoder, so they are made again only with `--media`.

Reftests allow a difference of 1 in each color channel for rounding, as the spec does, and 2 where the reference is
rounded a second time (transparency, a video, color-managed colors). The `nearest-neighbor` tests and `box` enlarged
allow none, except space-no-blend, which also draws a blended gray. Any two filters differ by at least 11 in the tests that tell them apart, so a wrong filter can't pass.

Not tested: what a browser draws while an image moves, and an image too large to resample, where the browser may choose;
`embed`, whose image is in a document that the page's value doesn't reach; and color in a video, because the spec leaves
chroma to the decoder. REQUIREMENTS.md says why for each.
