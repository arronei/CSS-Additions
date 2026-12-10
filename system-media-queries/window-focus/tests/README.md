# Window focus media query: tests

Conformance tests for the [Window focus media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page
says what should happen.

- [window-focus-manual.html](window-focus-manual.html): window-focus: changes.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [window-focus.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus.html) | window-focus is active when the top-level traversable has system focus. A frame that isn't allowed window-focus-state gets document.hasFocus(), and a document without script is always active. |
