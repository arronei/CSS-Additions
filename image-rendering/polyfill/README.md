# Exact filters for `image-rendering`: polyfill

A working JavaScript implementation of the [image rendering filters spec](../spec/) for `<img>` elements,
[image-rendering.js](image-rendering.js). It exists to show that the spec's behavior can be built and is useful. It
isn't meant as a production library.

| File | What it is |
| --- | --- |
| [image-rendering.js](image-rendering.js) | The polyfill. It does nothing in a browser that supports the new values. |
| [demo.html](demo.html) | The Polyfill demo: pixel art, a zone plate, and linear light. The [native demo](../demo/) checks a browser's own implementation, with no polyfill. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The conformance subtests in [tests/](../tests/) that the polyfill doesn't pass, for `node tools/run-tests.mjs --polyfill image-rendering`. |

The [proposal README](../README.md#polyfill) says how to use it and how it works.

## Differences from the spec

The conformance tests found these. With the polyfill, 74 of their 199 subtests pass and 125 fail;
[tests/REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-expected-failures) says which fail for which reason. "Limit
of script" means a script can't do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does
something wrong. None of these is a limit of script: a scratch model used to check the tests does all of them in a script.

1. **The new values aren't in CSSOM** (polyfill gap). The polyfill copies declarations in style sheet text and `style`
   attributes to `--image-rendering`. So `CSS.supports()`, `@supports`, `style.imageRendering`, `getComputedStyle()`,
   and animations don't know the new values, and a value set through `style.imageRendering` is dropped by the browser.
   Set the `style` attribute instead.
2. **Only `<img>` elements** (polyfill gap). Backgrounds, border images, masks, list markers, `content`, `object`,
   `input type=image`, `canvas`, `video` and its poster, the SVG `image` element, cursors, and images inside an SVG image
   are scaled by the browser.
3. **Transforms and `zoom` aren't in the scale** (polyfill gap). The image is resampled for its layout size, and the
   browser scales or turns the result. An image that a transform moves by part of a pixel isn't resampled again.
4. **Some color spaces** (polyfill gap). `display-p3`, `a98-rgb`, `prophoto-rgb`, `rec2020`, and `lab` blend in `srgb`,
   with a console warning. `display-p3-linear` isn't in the polyfill's list, so a declaration with it is ignored.
5. **An animated image is frozen on its first frame** (polyfill bug). Leaving it to the browser would be better, or
   drawing each frame with `ImageDecoder`.
6. **`object-view-box` is ignored** (polyfill bug). The whole image is drawn in the box, not the part it selects.
7. **Colors outside sRGB are clamped** (polyfill bug). The image is read through an sRGB canvas, so a Display P3 image
   loses its brightest colors, with every filter.

These aren't found by the tests:

8. A cross-origin image without CORS can't be read, so it is left to the browser (limit of script).
9. Images are resampled on the main thread, after they load. A large image with `lanczos` can take a moment (polyfill
   gap: a worker could do it).
10. While the polyfill draws an image, its `background-image`, `background-size`, and `background-position` are the
    polyfill's. Its `background-color` still shows behind transparent pixels (polyfill gap).
11. Style sheets in shadow roots, `@import`ed sheets, and constructed style sheets aren't read, and neither are images
    in shadow roots (polyfill gap).
