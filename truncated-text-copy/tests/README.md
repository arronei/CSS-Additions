# Copying truncated text: tests

Conformance tests for the [Copying truncated text spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

The two copy commands are browser interface, which a page can't open or read, so most of this proposal can only be
tested by hand.

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page
says what should happen.

- [truncated-text-copy-manual.html](truncated-text-copy-manual.html): selecting the ellipsis, plain copy, and copy
  with hidden text. The cases tagged "baseline" record what a browser does today, and the cases tagged "spec" pass
  only in a browser that implements the proposal.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [truncated-text-copy-selection-api.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-selection-api.html) | A selection that ends where an ellipsis begins has the same range and text as before. Plain copy copies only the visible text and fires one copy event. A selection that covers the whole line still copies the hidden text. |
