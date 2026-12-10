# Accessibility preference media queries: tests

Conformance tests for the [Accessibility preference media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [accessibility-preferences.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences.html) | Each feature takes no-preference or one other value. A document that isn't allowed accessibility-preferences, or that has no script, uses protected evaluation: it sees no-preference, and fetches only what no-preference needs. |
