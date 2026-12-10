# Exact filters for `image-rendering`: tests

Conformance tests for the [image rendering filters spec](../spec/), for browsers that implement it. There is no
polyfill.

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how.

| Test | What it checks |
| --- | --- |
| [image-rendering-filters-parsing.html](image-rendering-filters-parsing.html) | Parsing and computed values: the five filter keywords, `in` with a rectangular color space after any keyword, `in srgb` dropped after a filter keyword but kept after a hint keyword, the values left out (`trilinear`, `seam-carving`, `fractal`), and inheritance. |

Not tested yet: the pixels. The spec defines each filter exactly, and Pillow's `Image.resize()` on a 32-bit float
image (mode `"F"`) gives the same result, so reftests can use references made with it. Pick source images whose
results are whole numbers, so 8-bit rounding can't differ.
