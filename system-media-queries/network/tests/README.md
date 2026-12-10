# Network media queries: tests

Conformance tests for the [Network media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page
says what should happen.

- [network-change-manual.html](network-change-manual.html): network: changes.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [network.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/network/tests/network.html) | network matches navigator.onLine, and offline is false in a boolean context. connection takes unmetered or metered, and unmetered is false in a boolean context. |
