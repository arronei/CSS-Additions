# The `::fallback` pseudo-element: tests

Conformance tests for the [image fallback spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill.

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how.

| Test | What it checks |
| --- | --- |
| [fallback-parsing.html](fallback-parsing.html) | `::fallback` is a pseudo-element that can end a compound selector. A failed `img` matches `:broken` and takes author style on `::fallback`. An `img` that loads doesn't. |
| [fallback-box.html](fallback-box.html) | A failed `img` with a size keeps it, and one without is as long as its fallback content. Its contents are `::before`, `::fallback`, `::after`, in that order. `::fallback` can't be positioned out of the box or floated, inherits from the `img`, and exists for an `img` with no `src` and for an image button, but not after an image loads. |
