# Form factor media query: tests

Conformance tests for the [Form factor media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides.

| Test | What it checks |
| --- | --- |
| [form-factor.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor.https.html) | form-factor matches each of the document's form factors, which are those of Sec-CH-UA-Form-Factors plus tv. A frame that isn't allowed ch-ua-form-factors gets the coarse form factor, mobile or desktop. |
