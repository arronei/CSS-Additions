# Privacy protections for media features: tests

Conformance tests for the [Privacy protections for media features spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

The spec defines no media feature of its own. The tests of protected evaluation use [screen-capture](../../screen-capture/), and each subtest first proves
that the browser knows it. The tests of the other protections are with the features that use them.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it here or in another proposal, what is manual or
  untestable, where each condition of the old manual pages is now, and the mutation check.
- [baseline-passes.json](baseline-passes.json) would list the subtests that pass in a browser without the feature on purpose. There are none: every
  subtest fails there. `node tools/run-tests.mjs --baseline system-media-queries/privacy-protections`, in a stock Chrome, checks that.
- With the polyfill (`--polyfill`), all 157 subtests fail, and are listed in [polyfill/expected-failures.json](../polyfill/expected-failures.json), for a **polyfill
  gap**: it is an engine without a feature, and doesn't replace `matchMedia()`.
- To see the behavior by hand, open the [Native demo (no polyfill)](../demo/). It checks the browser's own implementation only. A banner says whether the browser
  supports it. Script checks what a page can measure, and rows to check by eye show what is painted while you share the tab. They are disabled without the feature.

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says.

| Test | What it checks |
| --- | --- |
| [protected-evaluation-manual.https.html](protected-evaluation-manual.https.html) | You share the tab and stop. Codes that three documents show, which you type, and one sample for each paint-only property, the text cursor's too. Script checks that nothing it can observe changes, and that nothing is requested. Pass is disabled until every code was right. |
| [protected-evaluation-preferences-manual.html](protected-evaluation-preferences-manual.html) | The same with a setting such as Bold Text, which you turn on and off: not shared with websites, in a private window, and shared. Each test has its own Pass and Fail. Tests 1 and 2 need a device with one of five settings, and test 3 a browser that can share it. |
| [delayed-change-delivery-manual.html](delayed-change-delivery-manual.html) | Changes of `keyboard`, `connection`, `prefers-reduced-power`, or an accessibility preference that you share: when they arrive, in a hidden and in a visible page. Script measures it, and Pass is disabled until every check is right. It takes 3 or 12 minutes. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides, and capture their own tab:

```sh
CHROME_ARGS="--auto-accept-this-tab-capture --window-size=1200,1000" node tools/run-tests.mjs system-media-queries/privacy-protections
```

[The screen-capture tests](../../screen-capture/tests/README.md#capture-tests) say what the switches do. In a browser that has the feature, and a runner that doesn't
accept the capture, these two files end with PRECONDITION_FAILED, which says nothing about the browser.

| Test | What it checks |
| --- | --- |
| [protected-evaluation.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/privacy-protections/tests/protected-evaluation.html) | Style APIs, layout, focus, hit testing, the accessibility tree, fetches, transitions, `<source>`, and pixels in a canvas all use the observable value. In a page with script and one without. |
| [protected-evaluation-capture.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/privacy-protections/tests/protected-evaluation-capture.https.html) | The same while the tab is captured, so that the painted style differs, and that the start and the end of a capture can't be observed. Captures the tab. |
| [protected-evaluation-painted.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/privacy-protections/tests/protected-evaluation-painted.https.html) | Which properties a captured frame shows: each paint-only property, also while a transition runs on it, `opacity` and `filter` on stable paint groups only, and no others. SVG images keep the observable style. Captures the tab. |

The checks that the first two files share are in [support/protected.js](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/privacy-protections/tests/support/protected.js). Captures
and the codes of the manual pages come from the repository's [support/capture.js](https://github.com/arronei/CSS-Additions/blob/main/support/capture.js) and [support/capture-manual.js](https://github.com/arronei/CSS-Additions/blob/main/support/capture-manual.js).
