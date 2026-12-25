# Exact filters for `image-rendering`

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, with a spec, a polyfill, and tests. It answers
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
  the pixel, so it can be tested. "To the pixel" allows a difference of 1 in 255 per channel, since browsers compute
  in floating point, often on a GPU.
- **Which images.** Raster images everywhere `image-rendering` applies: `img`, `video`, a scaled `canvas`, SVG
  `image`, backgrounds, border images, masks, list markers, and cursors. SVG images and gradients have no pixels to
  resample, so nothing changes for them.
- **`nearest-neighbor`** takes the pixel each device pixel's center falls in. Nothing is blended, ever, so when an
  image shrinks some pixels are skipped.
- **`box`** averages when shrinking and is the same as `nearest-neighbor` when enlarging. That is what pixel art
  wants in a layout that resizes. It counts a pixel by its center, so it is even only when shrinking by a whole
  number. An area average is an open question.
- **`bilinear`**, **`bicubic`**, and **`lanczos`** are a triangle, the Catmull-Rom cubic, and a 3-lobe Lanczos. Each
  widens when shrinking, so every source pixel counts and the result doesn't alias.
- **`in <color-space>`** says where colors are blended. `srgb-linear` is linear light. Without `in`, a filter keyword
  blends in `srgb`, as browsers do now, and a hint keyword leaves the space to the browser.
- **Nothing is added.** With a filter keyword, the browser can't apply super resolution, sharpening, or artifact
  removal. Today a page has no way to ask for that.
- **Moving images may be cheaper.** During a transition, a scroll, or a pinch-zoom, a browser can use a faster
  filter, but once the image stops moving it must draw the exact result. A video frame that can't be resampled in
  time may use `bilinear`, and so may an image too large to resample within the browser's limits.
- **Rotated and skewed images** are resampled with the named filter to the size they are drawn at, then turned with
  `bilinear`.
- **Same results as Pillow.** Python's `Image.resize()` on a 32-bit float image gives the spec's result for `box`,
  `bilinear`, `bicubic`, and `lanczos`, so it can make test references. Its `NEAREST` can pick the other pixel when a
  center falls exactly on a pixel edge, so the tests compute `nearest-neighbor` directly.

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
| [polyfill/](polyfill/) | A polyfill for `<img>`, [image-rendering.js](polyfill/image-rendering.js), with a [README](polyfill/README.md) that lists its differences from the spec; the [Polyfill demo](polyfill/demo.html), with pixel art, a zone plate, and linear light; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it doesn't pass. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/image-rendering-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the tests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=image-rendering), and the [patch file](patch/image-rendering.patch). |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## Polyfill

```html
<script src="image-rendering.js"></script>
<style>
  .sprite { image-rendering: pixelated; image-rendering: box; }
  .gallery img { image-rendering: lanczos in srgb-linear; }
</style>
```

Browsers drop the new values, so the polyfill copies every `image-rendering` declaration in the page's `<style>`
elements, same-origin or CORS `<link>` style sheets, and `style` attributes to `--image-rendering`, a custom
property that inherits as `image-rendering` does. The original declaration stays, so the browser still uses a hint
keyword, and keeps the declaration before a filter keyword it doesn't know. A hint keyword with `in` is given to the
browser without it.

A script can't change how the browser scales an image, so for each `<img>` whose `--image-rendering` is a filter
keyword, the polyfill reads the image's pixels, resamples them with the spec's filters to the device pixels the image
covers, and shows the result as the `<img>`'s background, one bitmap pixel to one device pixel. It moves the browser's
own copy out of the box with `object-position`, where the browser's `overflow: clip` for images hides it.
`object-fit` and `object-position` are followed. The image is drawn again when it loads, changes size, or moves to a
screen with a different pixel density, and while it changes the browser draws it, as the spec allows. A hint keyword
with `in` is drawn with `bilinear` for `auto` and `smooth`, and `lanczos` for `high-quality`. The polyfill does
nothing in a browser that supports the new values.

`ImageRenderingFilters.update()` re-reads the style sheets and style attributes, for example after script sets a
`style` attribute. `ImageRenderingFilters.resample(imageData, options)` is the spec's resampling for an `ImageData`,
which a canvas can use.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`image-rendering/polyfill/demo.html` (the Polyfill demo; move the sliders) or `image-rendering/demo/` (the Native demo,
no polyfill, for a browser that implements the filter keywords). To run the polyfill's own tests, open
`polyfill/test.html` the same way. All 26 pass in Chrome 156. The polyfill's pixels also match the reftests' references,
within one level, for every case it covers.

Limits, in short:

- Only `<img>` elements. Background images, videos, and canvases are scaled by the browser.
- It needs to read the image's pixels, so a cross-origin image without CORS is left to the browser.
- Images are resampled on the main thread. A large image with `lanczos` can take a moment.
- Transforms and `zoom` aren't part of the scale, and an image's box is assumed to start on a device pixel.
- `in` blends in `srgb`, `srgb-linear`, `xyz`, `xyz-d50`, `xyz-d65`, and `oklab`. Other color spaces blend in `srgb`,
  with a console warning, except `display-p3-linear`, which isn't known.
- An animated image is frozen on its first frame, `object-view-box` is ignored, and colors outside sRGB are clamped.
- The new values aren't in CSSOM: `CSS.supports()`, `style.imageRendering`, and `getComputedStyle()` don't know them.
- While the polyfill draws an image, its `background-image`, `background-size`, and `background-position` are the
  polyfill's. Its `background-color` still shows behind transparent pixels.
- Style sheets in shadow roots, `@import`ed sheets, and constructed style sheets aren't read.

The [polyfill README](polyfill/README.md#differences-from-the-spec) says which of these a script could fix.

## Next steps

- Post the filter definitions and the `in` clause on #6252, and ask which browsers would implement them.
- Draw background images in the polyfill, and resample in a worker.

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Exact filters for `image-rendering`](https://github.com/arronei/CSS-Additions/tree/main/image-rendering) by Arron Eicholz
