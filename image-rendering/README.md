# Exact filters for `image-rendering`

## Disclaimer

This proposal is an early draft, with a spec and parsing tests. It answers
[csswg-drafts #6252](https://github.com/w3c/csswg-drafts/issues/6252), which asks for named algorithms in
`image-rendering` and is still open, and [#4195](https://github.com/w3c/csswg-drafts/issues/4195), about gamma errors
when images shrink. Check both before citing this as new.

---

When an image is drawn at a size other than its own, the browser picks the filter. `image-rendering` lets a page say
what matters (`pixelated`, `smooth`), but those values are hints: one browser's photo is softer than another's, a
browser can add detail with super resolution, and pixels are blended in gamma-encoded sRGB, which darkens fine detail
as an image shrinks. This proposal adds values that name the filter exactly, and an `in` clause for the color space.

```css
/* Pixel art: big square pixels when enlarged, averaged when shrunk.
   A browser without box keeps pixelated. */
.sprite { image-rendering: pixelated; image-rendering: box; }

/* A heat map: every pixel shown is one of the image's own values */
.heatmap { image-rendering: nearest-neighbor; }

/* Photos: sharp when shrunk, blended in linear light */
.gallery img { image-rendering: lanczos in srgb-linear; }

/* The browser's own filter, but in linear light */
.thumbnails img { image-rendering: smooth in srgb-linear; }
```

## Syntax

```
image-rendering: [ auto | smooth | high-quality | pixelated | crisp-edges | <scaling-filter> ]
                 [ in <rectangular-color-space> ]?

<scaling-filter> = nearest-neighbor | box | bilinear | bicubic | lanczos
```

- **The old values are hints, the new ones are exact.** `auto`, `smooth`, `high-quality`, `pixelated`, and
  `crisp-edges` still let the browser choose. A filter keyword names one filter, and the spec defines its result to
  the pixel, so it can be tested.
- **`nearest-neighbor`** takes the pixel each device pixel's center falls in. Nothing is blended, ever, so when an
  image shrinks some pixels are skipped.
- **`box`** averages when shrinking and is the same as `nearest-neighbor` when enlarging. That is what pixel art
  wants in a layout that resizes.
- **`bilinear`**, **`bicubic`**, and **`lanczos`** are a triangle, the Catmull-Rom cubic, and a 3-lobe Lanczos. Each
  widens when shrinking, so every source pixel counts and the result doesn't alias.
- **`in <color-space>`** says where colors are blended. `srgb-linear` is linear light. Without `in`, a filter keyword
  blends in `srgb`, as browsers do now, and a hint keyword leaves the space to the browser.
- **Nothing is added.** With a filter keyword, the browser can't apply super resolution, sharpening, or artifact
  removal. Today a page has no way to ask for that.
- **Moving images may be cheaper.** During a transition, a scroll, or a pinch-zoom, a browser can use a faster
  filter, but once the image stops moving it must draw the exact result. A video frame that can't be resampled in
  time may use `bilinear`.
- **Same results as Pillow.** Python's `Image.resize()` on a 32-bit float image gives the spec's result for all five
  filters, so it can make test references. I checked this on images enlarged and shrunk by whole and fractional
  factors.

## The values, and what changed from the first list

| First list | Now | Why |
| --- | --- | --- |
| `nearest-neighbor` | Kept | Same as the [nearest neighbor](https://drafts.csswg.org/css-images-3/#nearest-neighbor) algorithm CSS Images already defines, with the sample point fixed at the center. |
| `bilinear` | Kept | Widened when shrinking, so it doesn't alias. That makes `trilinear`, a GPU shortcut for the same thing, unnecessary. |
| `bicubic` | Kept, as Catmull-Rom | "Bicubic" is a family and tools disagree on which. Catmull-Rom is the one #6252 preferred. |
| `seam-carving` | Left out | It isn't a filter: it removes content to change the aspect ratio, and still needs a filter afterward. It would be an `object-fit` value. It's slow to redo on every resize, its result isn't standard, and US 7,477,800 is listed as active until about March 2027. |
| `fractal` | Left out | Not one algorithm, and the products that use it are proprietary, so it can't be exact. What it does, inventing detail, is what super resolution does now. Every filter keyword rules that out instead. |
| | `box` added | Averaging when shrinking, for pixel art and screenshots. |
| | `lanczos` added | The sharpest common filter for shrinking photos. |
| | `in <color-space>` added | Linear light, for #4195. |

## Prior art

- **CSS Images 3** defines `image-rendering` with hint values, and says it doesn't dictate a filter.
  `optimizeSpeed` and `optimizeQuality` are deprecated aliases.
- **[csswg-drafts #6252](https://github.com/w3c/csswg-drafts/issues/6252)** (2021, open) asks for `nearest-neighbor`,
  `bilinear`, `trilinear`, and a cubic. The spec editor said they'd add specific keywords with support from more than
  one browser. Comments asked for Lanczos and a linear-light opt-in. This proposal is a concrete answer to that issue.
- **[csswg-drafts #4195](https://github.com/w3c/csswg-drafts/issues/4195)** (open, from 2014) reports that every
  browser downscales in gamma-encoded space.
- **Internet Explorer** had `-ms-interpolation-mode: nearest-neighbor | bicubic`, the same names.
- **Canvas** has `imageSmoothingQuality: low | medium | high`, which is a hint too.

An earlier sketch used a new property, `image-scaling`. Adding values to `image-rendering` is what #6252 asks for,
none of the new names clashes with an old value, and the cascade gives a fallback for free.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format. |

There's no polyfill yet. A script can't change how the browser scales an image, so one would draw each image into a
canvas with the spec's filters.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## Next steps

- Post the filter definitions and the `in` clause on #6252, and ask which browsers would implement them.
- Add reftests with references made by Pillow: `box` and `nearest-neighbor` shrinking, `bilinear` and `bicubic`
  enlarging, and `srgb-linear` against `srgb` on a fine light-on-dark pattern.
- A polyfill for `<img>` that draws through a canvas.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
