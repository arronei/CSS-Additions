# Exact filters for `image-rendering`: tests

Conformance tests for the [image rendering filters spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill.

They're in [web-platform-tests](https://web-platform-tests.org/) format, so they run from a WPT server, not from this
site. [Running the tests](../../#tests) says how. The reftests compare at a device pixel ratio of 1, as WPT runs them.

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
| [image-rendering-inherited.html](image-rendering-inherited.html) | Reftest. A filter keyword on a parent applies to an `img` in it. |

Most test images are noise, so a different filter shows up as a failure. The references are made by
[support/generate.py](support/generate.py), which computes each one as the spec says, with Pillow's `Image.resize()`
on 32-bit float images for `box`, `bilinear`, `bicubic`, and `lanczos`, and directly for `nearest-neighbor`. To change
a test, edit the script and run it:

```sh
pip install pillow
python image-rendering/tests/support/generate.py
```

Reftests allow a difference of 1 in each color channel for rounding, and 2 for the test with transparency, whose
reference is premultiplied when it's decoded. The `nearest-neighbor` tests and `box` enlarged allow none.

Not tested: hint keywords with `in`, where the browser chooses the filter; what a browser draws while an image moves;
and that nothing is added, which a reftest can't tell from a correct filter.
