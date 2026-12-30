# Screen capture media query: tests

Conformance tests for the [Screen capture media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is manual or untestable, where
  each condition of the old manual page is now, and the mutation check. The feature uses protected evaluation, whose own tests are in
  [Privacy Protections](../../privacy-protections/tests/).
- [baseline-passes.json](baseline-passes.json) would list the subtests that pass in a browser without the feature on purpose. There are none: every
  subtest fails there. `node tools/run-tests.mjs --baseline system-media-queries/screen-capture`, in a stock Chrome, checks that.
- With the polyfill (`--polyfill`), all 53 subtests fail, and are listed in [polyfill/expected-failures.json](../polyfill/expected-failures.json): 47 for a
  **polyfill gap** (it only rewrites `@media` rules in its own document, and doesn't replace `matchMedia()`), and 6 for a **limit of script** (a page's script
  can't reach into a cross-origin frame). REQUIREMENTS.md says which.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Script checks that nothing gives a capture away, and rows to check by eye show what changes while you share the tab. They are disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | A bank account page that hides its details while you share the tab, in any browser, with the polyfill. It doesn't check a native implementation. |

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says.

| Test | What it checks |
| --- | --- |
| [screen-capture-manual.https.html](screen-capture-manual.https.html) | Eleven tests, each with its own Pass and Fail: sharing the tab, the window, and the screen, sharing for another page, a screenshot, assistive technology, screen recording, a mirrored display, casting, turning the feature off for one capture and for all, and a private window. Skip the ones that your device can't do. In each step you type the codes that three documents show: a correct browser paints one code while the page is captured and another while it isn't. Script checks the captured frames, and that nothing it can observe changes. Pass is disabled until every code was right. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../tests/) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides.

| Test | What it checks |
| --- | --- |
| [screen-capture.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture.html) | Every document uses protected evaluation for screen-capture, whose observable value is none: script, layout, and fetches never see active. |
| [screen-capture-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture-syntax.html) | `screen-capture` takes `none` or `active`, in any case, with no range form, other type of value, or other keyword. How it combines and serializes. |
| [screen-capture-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture-contexts.html) | The feature in nested rules, `@import`, the `media` attributes of `link` and `style`, and media lists that script changes, and not in container queries. |
| [screen-capture-frames.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture-frames.html) | Frames of any origin, sandboxed and `about:blank` frames, and documents without script all see `none`, whatever their `allow` attribute. |
| [screen-capture-screenshot.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture-screenshot.html) | A reftest. With no capture running, the style for `none` is painted, and the runner's screenshot isn't a capture. |
| [screen-capture-display-media.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture-display-media.https.html) | While getDisplayMedia() captures the tab, the capture shows the painted style, and script, layout, transitions, and events still see only the observable style. Captures the tab. |
| [screen-capture-painted.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/screen-capture/tests/screen-capture-painted.https.html) | Every captured frame, from the first one, shows the style for `active`, in the page and in frames of any origin, until the last capture ends. Captures the tab. |

## Capture tests

The two tests that capture the tab (and some in [Privacy Protections](../../privacy-protections/tests/)) share
the repository's
[support/capture.js](https://github.com/arronei/CSS-Additions/blob/main/support/capture.js). They call `getDisplayMedia()` after a click that `testdriver.js` sends,
draw captured frames into a canvas, and read their colors. A strip of black and white squares in the page's corner tells them which state of the page a
frame shows. The browser must accept the capture without asking:

```sh
CHROME_ARGS="--auto-accept-this-tab-capture --window-size=1200,1000" node tools/run-tests.mjs system-media-queries/screen-capture
```

`--auto-accept-this-tab-capture` answers Chrome's prompt with this tab; `--use-fake-ui-for-media-stream` doesn't. `--window-size` makes the window larger than the
800 by 600 page of the tests. Without it a capture shows only part of the page, and in headless Chrome screenshots after a capture, such as those of
reftests, are wrong. The same switch works with web-platform-tests: `./wpt run --binary-arg=--auto-accept-this-tab-capture chrome <test>`.

In a browser that has the feature, and a runner that doesn't accept the capture, or captures a made-up picture as Chromium's content_shell does, both tests end with PRECONDITION_FAILED after a few seconds, which says nothing about
the browser. So do most subtests that read captured frames when the capture is scaled down. In a browser without the feature, all fail at once.
