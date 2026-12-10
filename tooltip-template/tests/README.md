# Tooltip templates: tests

Conformance tests for the [Tooltip templates spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page
says what should happen.

- [tooltip-template-manual.html](tooltip-template-manual.html): tooltip-template: rendering, encapsulation, and inertness.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [tooltip-template-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-parsing.html) | tooltip-template accepts none or an ID selector, computes as specified, isn't inherited, and is a tooltip property. |
