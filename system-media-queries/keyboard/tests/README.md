# Keyboard media queries: tests

Conformance tests for the [Keyboard media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page
says what should happen.

- [keyboard-manual.html](keyboard-manual.html): keyboard and virtual-keyboard: devices.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [keyboard.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/keyboard/tests/keyboard.html) | keyboard takes none or physical, and virtual-keyboard hidden or visible; none and hidden are false in a boolean context. virtual-keyboard is hidden when nothing in the page is being typed into. |
