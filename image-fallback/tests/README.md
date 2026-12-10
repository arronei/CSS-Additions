# The `::fallback` pseudo-element: tests

Conformance tests for the [image fallback spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill.

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how.

| Test | What it checks |
| --- | --- |
| [fallback-parsing.html](fallback-parsing.html) | `::fallback` is a pseudo-element that can end a compound selector. A failed `img` matches `:broken` and takes author style on `::fallback`. An `img` that loads doesn't. |
