# Platform media query: tests

Conformance tests for the [Platform media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides.

| Test | What it checks |
| --- | --- |
| [platform.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/platform/tests/platform.https.html) | platform is the platform that navigator.userAgentData.platform reports, or else the User-Agent header. It is always true in a boolean context, and a keyword outside the closed list is unknown, negated or not. |
