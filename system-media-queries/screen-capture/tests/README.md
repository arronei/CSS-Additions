# Screen capture media query: tests

Conformance tests for the [Screen capture media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page
says what should happen.

- [screen-capture-manual.html](screen-capture-manual.html): screen-capture: captures.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides.

| Test | What it checks |
| --- | --- |
| [screen-capture-display-media.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture-display-media.https.html) | While getDisplayMedia() captures the tab, the capture shows the painted style, and script, layout, transitions, and events still see only the observable style. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [screen-capture.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture.html) | Every document uses protected evaluation for screen-capture, whose observable value is none: script, layout, and fetches never see active. |
