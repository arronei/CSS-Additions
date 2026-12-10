# Reduced power preference media query: tests

Conformance tests for the [Reduced power preference media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [prefers-reduced-power.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/power-saver/tests/prefers-reduced-power.html) | prefers-reduced-power takes no-preference or reduce, and no-preference is false in a boolean context. |
