# System media queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-31 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

698/698 proposal tests; web_tests: 57 tests ran as expected, 1 didn't: New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html

Ran 2026-12-31 02:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

141 tests: 114 passed, 26 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
    assert_true: the capture shows the painted style, rgb(1, 0, 243) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `system-media-queries/privacy-protections/tests/protected-evaluation-capture.https.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  the start and the end of a capture cause no events, observer callbacks, or performance entries
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document: the APIs that return styles return the observable style, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document: layout, scrolling, focus, selection, and hit testing use the observable style, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document: opacity and filter under the feature don&#39;t change which element is hit, or the layout of fixed descendants, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document: transitions and animations start only from the observable style, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document: a style sheet whose media query uses the feature is fetched either way, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document: no image or font is fetched for a rule under the feature, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document: a source element is chosen by the observable value, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document: the sizes attribute of an image, and the media attribute of a preload, use the observable value, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script: the APIs that return styles return the observable style, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script: layout, scrolling, focus, selection, and hit testing use the observable style, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script: opacity and filter under the feature don&#39;t change which element is hit, or the layout of fixed descendants, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script: transitions and animations start only from the observable style, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script: a style sheet whose media query uses the feature is fetched either way, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script: no image or font is fetched for a rule under the feature, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script: a source element is chosen by the observable value, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script: the sizes attribute of an image, and the media attribute of a preload, use the observable value, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  the accessibility tree uses the observable style, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  an SVG image drawn into a canvas shows the observable style, during a capture
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()</pre>

  </details>
- `wpt_internal/system-media-queries/window-focus/window-focus-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/virtual-keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-private-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-sharing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `system-media-queries/screen-capture/tests/screen-capture-painted.https.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  every captured frame, from the first one, has the painted style
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  while any capture runs, the document is painted as captured
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a capture whose first track was stopped, and has a live clone, still counts
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  the actual value of a captured document is active, and not none
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a same-origin frame in a captured tab is painted as captured
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a frame with an opaque origin in a captured tab is painted as captured
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a document without script in a captured tab is painted as captured
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  a cross-origin frame in a captured tab is painted as captured
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()</pre>

  </details>
- `system-media-queries/screen-capture/tests/screen-capture-display-media.https.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
  precondition: the test runner accepts getDisplayMedia() for this tab within 5 seconds (see README.md)</pre>

  </details>
- `system-media-queries/privacy-protections/tests/protected-evaluation-painted.https.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  painted: color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: background-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: background-image: linear-gradient(90deg, yellow, red)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: background-image: radial-gradient(yellow, red)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: background-image: conic-gradient(yellow, red)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: background-image: repeating-linear-gradient(red 0 5px, yellow 5px 10px)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: background-image: none, linear-gradient(transparent, red), linear-gradient(blue, yellow)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: background-image: none, over an image
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: border-top-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: border-right-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: border-bottom-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: border-left-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: border-block-start-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: border-block-end-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: border-inline-start-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: border-inline-end-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: outline-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: outline-style
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: outline-width
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: outline-offset
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: box-shadow
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: text-shadow
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: text-decoration-line
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: text-decoration-style
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: text-decoration-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: text-decoration-thickness
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: text-underline-offset
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: text-underline-position
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: -webkit-text-stroke-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: -webkit-text-stroke-width
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: -webkit-text-fill-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: text-emphasis-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: column-rule-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: accent-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: fill
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: fill: url() of an element in the same document
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: fill-opacity
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: stroke
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: stroke: url() of an element in the same document
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: stroke-opacity
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: stroke-width
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: stroke-dasharray
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: stroke-dashoffset
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: the border shorthand sets only the color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: the border-color shorthand
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: the outline shorthand
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: the background shorthand sets only the color and the image
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: the text-decoration shorthand
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: the text-emphasis shorthand sets only the color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: the -webkit-text-stroke shorthand
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: the column-rule shorthand sets only the color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: var() of a custom property that has another value under the feature
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: currentcolor
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a color that a child inherits
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: em units of a font size that has another value under the feature
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a declaration with !important
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a rule for a pseudo-element
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with isolation: isolate
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with position: relative; z-index: 0
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with will-change: opacity
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with mix-blend-mode: multiply
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with opacity: 0.9
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with will-change: filter
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with contain: paint
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with transform: translateX(0)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: opacity, on an element with filter: contrast(1)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: filter, on an element with will-change: filter
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: filter, on an element with contain: paint
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: filter, on an element with transform: translateX(0)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: filter, on an element with filter: contrast(1)
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: width
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: height
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: display
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: visibility
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: margin
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: position
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: font-size
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: font-weight
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: font-style
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: letter-spacing
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: text-transform
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: border-width
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: border-style
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: border-radius
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: border-image
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: background-position
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: background-size
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: transform
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: translate
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: clip-path
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: mask-image
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: mix-blend-mode
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: backdrop-filter
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: text-emphasis-style
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: stroke-linecap
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: background-image: url()
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: background-image: a gradient over a url()
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: fill: url() of an element in another document
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: stroke: url() of an element in another document
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: generated content
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: a gradient that loses the cascade to an image; the observable value is used
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: opacity, on an element that isn&#39;t a stacking context
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: filter, on an element with position: static, which isn&#39;t a containing block for fixed descendants
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: filter, on an element with isolation: isolate, which isn&#39;t a containing block for fixed descendants
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: filter, on an element with position: relative; z-index: 0, which isn&#39;t a containing block for fixed descendants
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: filter, on an element with will-change: opacity, which isn&#39;t a containing block for fixed descendants
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: filter, on an element with mix-blend-mode: multiply, which isn&#39;t a containing block for fixed descendants
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: filter, on an element with opacity: 0.9, which isn&#39;t a containing block for fixed descendants
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: filter: url(#flood), on a stable paint group
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: filter: blur(1px) url(#flood), on a stable paint group
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a rule that has the media query of a &lt;link&gt; element
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a rule that has the media query of an @import rule
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a rule that has the media query of an outer @media rule
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a rule that has the media query nested in a style rule
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a declaration that wins, while a transition of the observable style runs on the property
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: a declaration that wins, while an animation of the observable style runs on the property
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: a declaration that loses the cascade, while a transition of the observable style runs on the property; the transition is painted
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: a rule under the feature in an SVG image in an &lt;img&gt; element
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  not painted: a rule under the feature in an SVG image in a style sheet
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()
  PRECONDITION_FAILED  painted: scrollbar-color
  precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md): no answer to getDisplayMedia()</pre>

  </details>
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-battery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/network-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>114 passed</summary>

- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-contexts.html` (30/30 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-frames.html` (11/11 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-policy-header.html` (3/3 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-policy.html` (2/2 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-protected-paint.html` (1/1 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-protected.html` (13/13 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-syntax.html` (6/6 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences.html` (74/74 subtests)
- `system-media-queries/form-factor/tests/form-factor-contexts.html` (6/6 subtests)
- `system-media-queries/form-factor/tests/form-factor-frames.https.html` (14/14 subtests)
- `system-media-queries/form-factor/tests/form-factor-hint.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-insecure-context.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header-delegates.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header-self.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-syntax.html` (16/16 subtests)
- `system-media-queries/form-factor/tests/form-factor.https.html` (24/24 subtests)
- `system-media-queries/keyboard/tests/keyboard-computer.html` (6/6 subtests)
- `system-media-queries/keyboard/tests/keyboard-contexts.html` (12/12 subtests)
- `system-media-queries/keyboard/tests/keyboard-frames.html` (15/15 subtests)
- `system-media-queries/keyboard/tests/keyboard-policy-header.html` (3/3 subtests)
- `system-media-queries/keyboard/tests/keyboard-policy.html` (5/5 subtests)
- `system-media-queries/keyboard/tests/keyboard-syntax.html` (12/12 subtests)
- `system-media-queries/keyboard/tests/keyboard.html` (31/31 subtests)
- `system-media-queries/network/tests/network-contexts.html` (13/13 subtests)
- `system-media-queries/network/tests/network-frames.html` (10/10 subtests)
- `system-media-queries/network/tests/network-syntax.html` (12/12 subtests)
- `system-media-queries/network/tests/network.html` (30/30 subtests)
- `system-media-queries/platform/tests/platform-contexts.html` (6/6 subtests)
- `system-media-queries/platform/tests/platform-frames.https.html` (7/7 subtests)
- `system-media-queries/platform/tests/platform-insecure-context.html` (2/2 subtests)
- `system-media-queries/platform/tests/platform-syntax.html` (15/15 subtests)
- `system-media-queries/platform/tests/platform.https.html` (22/22 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-contexts.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-frames.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-syntax.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power.html` (15/15 subtests)
- `system-media-queries/privacy-protections/tests/protected-evaluation.html` (18/18 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-contexts.html` (5/5 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-emulated-locale.html` (23/23 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-locale.html` (11/11 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-syntax.html` (15/15 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences.html` (66/66 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-contexts.html` (7/7 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-frames.html` (9/9 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-screenshot.html` (1/1 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-syntax.html` (9/9 subtests)
- `system-media-queries/screen-capture/tests/screen-capture.html` (18/18 subtests)
- `system-media-queries/window-focus/tests/window-focus-changes.html` (5/5 subtests)
- `system-media-queries/window-focus/tests/window-focus-contexts.html` (5/5 subtests)
- `system-media-queries/window-focus/tests/window-focus-frames.html` (18/18 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header-delegates.html` (3/3 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header-self.html` (2/2 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header.html` (4/4 subtests)
- `system-media-queries/window-focus/tests/window-focus-syntax.html` (15/15 subtests)
- `system-media-queries/window-focus/tests/window-focus-windows.html` (2/2 subtests)
- `system-media-queries/window-focus/tests/window-focus.html` (18/18 subtests)
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected-paint.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`
- `wpt_internal/system-media-queries/keyboard/keyboard.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`
- `wpt_internal/system-media-queries/platform/platform.https.html`
- `wpt_internal/system-media-queries/platform/platform-syntax.html`
- `wpt_internal/system-media-queries/platform/platform-contexts.html`
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-screenshot.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`
- `wpt_internal/system-media-queries/window-focus/window-focus.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`
- `wpt_internal/system-media-queries/network/network-contexts.html`
- `wpt_internal/system-media-queries/network/network-frames.html`
- `wpt_internal/system-media-queries/network/network.html`
- `wpt_internal/system-media-queries/network/network-syntax.html`
- `wpt_internal/system-media-queries/edge-cases.html`

</details>

### Memory safety: Not passed

305 tests ran as expected, 15 didn't: 14 of them also fail without the feature. New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html

Ran 2026-12-31 02:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

343 tests: 296 passed, 23 skipped, 9 expected failures, 14 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
    assert_true: the capture shows the painted style, rgb(1, 0, 243) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after focusing different site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  [FAIL] Check focus event after focusing same site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Tests for all frames are in same origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for middle frame and inner frame are in same origin and outer frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for outer frame and middle frame are in same origin and inner frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for outer frame and inner frame are in same origin and middle frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for all frames are in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after same site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  [FAIL] Check focus event after different site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  [FAIL] Check focus event after innermost different site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:middlelog:innerlog:willfocuswindow,didfocuswindow,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
    assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/mediaqueries/mq-non-matching-lazy-load.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Ensure browser renders the page without waiting for non matching @import style
    assert_less_than: expected a number less than 1000 but got 1011.4000000357628
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/iframe-activeelement-after-focusing-out-iframes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check iframe activeElement after focusing out different site iframe
    assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  [FAIL] Check iframe activeElement after focusing out same site iframe
    assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/mediaqueries/at-custom-media-basic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402103680 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/media/mq-color-gamut-picture.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot set properties of null (setting &#39;innerHTML&#39;)</pre>

  </details>
- `external/wpt/css/mediaqueries/viewport-script-dynamic.html`: **skipped**. Chromium's NeverFixTests skips it: Tests that require support for `<meta name="viewport">` (`crbug.com/1343368 external/wpt/css/mediaqueries/viewport-script-dynamic.html [ Skip ]`)
- `wpt_internal/system-media-queries/keyboard/keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-private-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-sharing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/network-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-battery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/window-focus/window-focus-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/virtual-keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>296 passed</summary>

- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-screenshot.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected-paint.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`
- `wpt_internal/system-media-queries/network/network.html`
- `wpt_internal/system-media-queries/network/network-syntax.html`
- `wpt_internal/system-media-queries/network/network-frames.html`
- `wpt_internal/system-media-queries/network/network-contexts.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`
- `wpt_internal/system-media-queries/window-focus/window-focus.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy.html`
- `wpt_internal/system-media-queries/keyboard/keyboard.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`
- `wpt_internal/system-media-queries/platform/platform-contexts.html`
- `wpt_internal/system-media-queries/platform/platform-syntax.html`
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`
- `wpt_internal/system-media-queries/platform/platform.https.html`
- `wpt_internal/system-media-queries/edge-cases.html`
- `external/wpt/css/mediaqueries/scripting-print-noscript.html`
- `external/wpt/css/mediaqueries/relative-units-005.html`
- `external/wpt/css/mediaqueries/resizable.tentative.html`
- `external/wpt/css/mediaqueries/mq-calc-007.html`
- `external/wpt/css/mediaqueries/mq-calc-008.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-004.html`
- `external/wpt/css/mediaqueries/media-query-matches-in-iframe.html`
- `external/wpt/css/mediaqueries/prefers-contrast.html`
- `external/wpt/css/mediaqueries/nested-media-queries.html`
- `external/wpt/css/mediaqueries/relative-units-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-001.html`
- `external/wpt/css/mediaqueries/test_media_queries.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-light.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-003.html`
- `external/wpt/css/mediaqueries/mq-negative-range-001.html`
- `external/wpt/css/mediaqueries/preferences-reducedTransparency.tentative.https.html`
- `external/wpt/css/mediaqueries/duplicate-media-stylesheet-crash.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-dark.html`
- `external/wpt/css/mediaqueries/mq-gamut-001.html`
- `external/wpt/css/mediaqueries/scripting-print-script.html`
- `external/wpt/css/mediaqueries/mq-calc-002.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-001.html`
- `external/wpt/css/mediaqueries/navigation-controls.tentative.html`
- `external/wpt/css/mediaqueries/mq-gamut-003.html`
- `external/wpt/css/mediaqueries/inverted-colors.html`
- `external/wpt/css/mediaqueries/preferences-contrast.tentative.https.html`
- `external/wpt/css/mediaqueries/display-mode.html`
- `external/wpt/css/mediaqueries/mq-range-001.html`
- `external/wpt/css/mediaqueries/mq-unknown-feature-custom-property.html`
- `external/wpt/css/mediaqueries/prefers-reduced-transparency.html`
- `external/wpt/css/mediaqueries/at-custom-media-cssom.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-002.html`
- `external/wpt/css/mediaqueries/mq-calc-003.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-005.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/mq-calc-resolution.html`
- `external/wpt/css/mediaqueries/match-media-parsing.html`
- `external/wpt/css/mediaqueries/preferences-colorScheme.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-006.html`
- `external/wpt/css/mediaqueries/negation-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/mq-deprecated-001.html`
- `external/wpt/css/mediaqueries/style-media-attribute-change-in-iframe.html`
- `external/wpt/css/mediaqueries/mq-negative-range-002.html`
- `external/wpt/css/mediaqueries/dynamic-range.html`
- `external/wpt/css/mediaqueries/update-media-feature.html`
- `external/wpt/css/mediaqueries/mq-dynamic-empty-children.html`
- `external/wpt/css/mediaqueries/min-width-001.xht`
- `external/wpt/css/mediaqueries/mq-gamut-002.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-004.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/mq-calc-006.html`
- `external/wpt/css/mediaqueries/min-width-tables-001.html`
- `external/wpt/css/mediaqueries/mq-gamut-004.html`
- `external/wpt/css/mediaqueries/display-mode.tentative.html`
- `external/wpt/css/mediaqueries/negation-002.html`
- `external/wpt/css/mediaqueries/preferences-reducedMotion.tentative.https.html`
- `external/wpt/css/mediaqueries/prefers-reduced-motion.html`
- `external/wpt/css/mediaqueries/at-custom-media-parsing.html`
- `external/wpt/css/mediaqueries/preferences-reducedData.tentative.https.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-as-image.html`
- `external/wpt/css/mediaqueries/scripting.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image.html`
- `external/wpt/css/mediaqueries/aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/overflow-media-features.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-003.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/display-state.tentative.html`
- `external/wpt/css/mediaqueries/mq-calc-001.html`
- `external/wpt/css/mediaqueries/relative-units-002.html`
- `external/wpt/css/mediaqueries/relative-units-004.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-001.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal.html`
- `external/wpt/css/mediaqueries/mq-calc-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-calc-negative.html`
- `external/wpt/css/mediaqueries/aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/mq-calc-004.html`
- `external/wpt/css/mediaqueries/mq-escaped-serialization.html`
- `external/wpt/css/mediaqueries/prefers-bold-text.html`
- `external/wpt/css/mediaqueries/aspect-ratio-005.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-006.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-002.html`
- `external/wpt/css/mediaqueries/relative-units-003.html`
- `external/wpt/css/mediaqueries/forced-colors.html`
- `external/wpt/css/mediaqueries/mq-gamut-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-serialization.html`
- `external/wpt/css/mediaqueries/prefers-reduced-data.html`
- `external/wpt/css/mediaqueries/mq-case-insensitive-001.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `fast/media/mq-relative-constraints-03.html`
- `fast/media/mq-invalid-syntax-01.html`
- `fast/media/mq-parsing.html`
- `fast/media/media-svg-crash.html`
- `fast/media/mq-width-pagezoom.html`
- `fast/media/import-media-01.html`
- `fast/media/mq-simple-query-01.html`
- `fast/media/mq-js-media-except-01.html`
- `fast/media/mq-simple-neg-query-01.html`
- `fast/media/mq-simple-neg-query-05.html`
- `fast/media/mq-viewport-units.html`
- `fast/media/media-query-and.html`
- `fast/media/mq-width-absolute-02.html`
- `fast/media/media-query-list-callback.html`
- `fast/media/viewport-media-query-synchronous.html`
- `fast/media/mq-valueless.html`
- `fast/media/mq-relative-constraints-04.html`
- `fast/media/mq-simple-query-03.html`
- `fast/media/mq-relative-constraints-06.html`
- `fast/media/mq-min-constraint.html`
- `fast/media/mq-scan-01.html`
- `fast/media/implicit-media-all.html`
- `fast/media/mq-js-stylesheet-media-02.html`
- `fast/media/media-query-list-missing-arguments.html`
- `fast/media/mq-compound-query-01.html`
- `fast/media/mq-size-include-scrollbars.html`
- `fast/media/media-feature-monochrome.html`
- `fast/media/mq-scan-02.html`
- `fast/media/mq-js-media-except-03.html`
- `fast/media/mq-grid-01.html`
- `fast/media/mq-pointer.html`
- `fast/media/lifetime.html`
- `fast/media/content-visibility-video-insert-crash.html`
- `fast/media/print-restores-previous-mediatype.html`
- `fast/media/media-descriptor-syntax-05.html`
- `fast/media/viewport-media-query.html`
- `fast/media/media-query-list-listener.html`
- `fast/media/media-query-list-listener-ordering.html`
- `fast/media/mq-relative-constraints-02.html`
- `fast/media/mq-relative-constraints-08.html`
- `fast/media/mq-js-stylesheet-media-03.html`
- `fast/media/monochrome.html`
- `fast/media/mq-relative-constraints-10.html`
- `fast/media/mq-orientation.html`
- `fast/media/mq-compound-query-04.html`
- `fast/media/media-query-list-syntax.html`
- `fast/media/mq-width-absolute-03.html`
- `fast/media/mq-compound-query-03.html`
- `fast/media/mq-compound-query-05.html`
- `fast/media/mq-simple-query-04.html`
- `fast/media/mq-invalid-syntax-02.html`
- `fast/media/mq-invalid-syntax-03.html`
- `fast/media/readystate-update-in-detached-context.html`
- `fast/media/mq-invalid-syntax-04.html`
- `fast/media/mq-append-delete.html`
- `fast/media/media-query-list-dom-events.html`
- `fast/media/matchmedium-query-api.html`
- `fast/media/mq-color-index-02.html`
- `fast/media/media-query-overflow-value.html`
- `fast/media/mq-invalid-syntax-05.html`
- `fast/media/mq-resolution-dpi-dpcm-warning.html`
- `fast/media/mq-invalid-media-feature-03.html`
- `fast/media/mq-invalid-media-feature-01.html`
- `fast/media/mq-width-absolute-04.html`
- `fast/media/mq-simple-neg-query-02.html`
- `fast/media/mq-js-stylesheet-media-01.html`
- `fast/media/mq-simple-neg-query-04.html`
- `fast/media/mq-simple-query-02.html`
- `fast/media/invalid-lengths.html`
- `fast/media/HTMLMediaElement-construction-in-detached-document.html`
- `fast/media/mq-hover.html`
- `fast/media/media-element-move-to-new-document-crash.html`
- `fast/media/mq-max-pixel-ratio.html`
- `fast/media/media-descriptor-syntax-02.html`
- `fast/media/media-descriptor-syntax-01.html`
- `fast/media/mq-display-mode.html`
- `fast/media/mq-invalid-media-feature-04.html`
- `fast/media/mq-relative-constraints-05.html`
- `fast/media/mq-color-gamut-api.html`
- `fast/media/media-query-invalid-value.html`
- `fast/media/mq-js-media-forward-syntax.html`
- `fast/media/mq-pixel-ratio.html`
- `fast/media/mq-simple-query-05.html`
- `fast/media/media-descriptor-syntax-03.html`
- `fast/media/media-query-listener-gc.html`
- `fast/media/media-type-syntax-01.html`
- `fast/media/mq-js-stylesheet-media-04.html`
- `fast/media/update-media-query-css-parser.html`
- `fast/media/mq-relative-constraints-09.html`
- `fast/media/media-descriptor-syntax-06.html`
- `fast/media/mq-unknown-ident-values.html`
- `fast/media/mq-width-on-zoom.html`
- `fast/media/mq-aspect-ratio-overflow.html`
- `fast/media/media-type-syntax-02.html`
- `fast/media/mq-invalid-media-type.html`
- `fast/media/mq-js-update-media.html`
- `fast/media/media-descriptor-syntax-04.html`
- `fast/media/media-query-list-detached-document.html`
- `fast/media/mq-with-screen-size-in-physical-pixels-quirk.html`
- `fast/media/move-video-to-new-document-crash.html`
- `fast/media/media-query-list-01.html`
- `fast/media/mq-relative-constraints-07.html`
- `fast/media/mq-transform-02.html`
- `fast/media/mq-pixel-ratio-print.html`
- `fast/media/mq-min-pixel-ratio.html`
- `fast/media/mq-js-media-except-02.html`
- `fast/media/empty-media-rule.html`
- `fast/media/mq-aspect-ratio.html`
- `fast/media/resolution-change-on-page-zoom.html`
- `fast/media/mq-invalid-media-feature-02.html`
- `fast/media/mq-resolution.html`
- `fast/media/mq-color-index-01.html`
- `fast/media/mq-display-mode-fullscreen.html`
- `fast/media/color-does-not-include-alpha.html`
- `fast/media/mq-width-absolute-01.html`
- `fast/media/mq-resolution-pagezoom.html`
- `fast/media/mq-grid-02.html`
- `fast/media/mq-simple-neg-query-03.html`
- `fast/media/mq-compound-query-02.html`
- `inspector-protocol/emulation/set-css-media-feature-override.js`
- `inspector-protocol/emulation/system-media-queries-developer-tools.js`
- `inspector-protocol/emulation/restore-emulated-media-on-disconnect.js`

</details>

### Regressions: Passed

248 tests ran as expected, 14 didn't: 14 of them also fail without the feature.

Ran 2026-12-31 02:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

263 tests: 239 passed, 1 skipped, 9 expected failures, 14 known failures.

#### Didn't pass or didn't run

- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Tests for all frames are in same origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for middle frame and inner frame are in same origin and outer frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for outer frame and middle frame are in same origin and inner frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for outer frame and inner frame are in same origin and middle frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for all frames are in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after same site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  [FAIL] Check focus event after different site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  [FAIL] Check focus event after innermost different site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:middlelog:innerlog:willfocuswindow,didfocuswindow,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
    assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after focusing different site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  [FAIL] Check focus event after focusing same site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/iframe-activeelement-after-focusing-out-iframes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check iframe activeElement after focusing out different site iframe
    assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  [FAIL] Check iframe activeElement after focusing out same site iframe
    assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/media/mq-color-gamut-picture.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot set properties of null (setting &#39;innerHTML&#39;)</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/mediaqueries/at-custom-media-basic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006FEC02323638 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/mediaqueries/mq-non-matching-lazy-load.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Ensure browser renders the page without waiting for non matching @import style
    assert_less_than: expected a number less than 1000 but got 1009.8000000119209
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/mediaqueries/viewport-script-dynamic.html`: **skipped**. Chromium's NeverFixTests skips it: Tests that require support for `<meta name="viewport">` (`crbug.com/1343368 external/wpt/css/mediaqueries/viewport-script-dynamic.html [ Skip ]`)

<details markdown="1"><summary>239 passed</summary>

- `external/wpt/css/mediaqueries/mq-calc-008.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-001.html`
- `external/wpt/css/mediaqueries/mq-calc-006.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-005.html`
- `external/wpt/css/mediaqueries/preferences-reducedTransparency.tentative.https.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal.html`
- `external/wpt/css/mediaqueries/test_media_queries.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-002.html`
- `external/wpt/css/mediaqueries/nested-media-queries.html`
- `external/wpt/css/mediaqueries/aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-serialization.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image.html`
- `external/wpt/css/mediaqueries/aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/forced-colors.html`
- `external/wpt/css/mediaqueries/mq-negative-range-001.html`
- `external/wpt/css/mediaqueries/negation-001.html`
- `external/wpt/css/mediaqueries/min-width-tables-001.html`
- `external/wpt/css/mediaqueries/at-custom-media-parsing.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-001.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-002.html`
- `external/wpt/css/mediaqueries/match-media-parsing.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-003.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-006.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-006.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-004.html`
- `external/wpt/css/mediaqueries/duplicate-media-stylesheet-crash.html`
- `external/wpt/css/mediaqueries/mq-gamut-004.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-002.html`
- `external/wpt/css/mediaqueries/relative-units-005.html`
- `external/wpt/css/mediaqueries/mq-case-insensitive-001.html`
- `external/wpt/css/mediaqueries/relative-units-003.html`
- `external/wpt/css/mediaqueries/relative-units-004.html`
- `external/wpt/css/mediaqueries/prefers-contrast.html`
- `external/wpt/css/mediaqueries/preferences-contrast.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-calc-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-001.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/prefers-reduced-motion.html`
- `external/wpt/css/mediaqueries/prefers-reduced-transparency.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/overflow-media-features.html`
- `external/wpt/css/mediaqueries/relative-units-002.html`
- `external/wpt/css/mediaqueries/mq-gamut-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/scripting-print-noscript.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-004.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-as-image.html`
- `external/wpt/css/mediaqueries/scripting.html`
- `external/wpt/css/mediaqueries/style-media-attribute-change-in-iframe.html`
- `external/wpt/css/mediaqueries/mq-calc-004.html`
- `external/wpt/css/mediaqueries/mq-range-001.html`
- `external/wpt/css/mediaqueries/mq-deprecated-001.html`
- `external/wpt/css/mediaqueries/mq-gamut-005.html`
- `external/wpt/css/mediaqueries/update-media-feature.html`
- `external/wpt/css/mediaqueries/mq-gamut-001.html`
- `external/wpt/css/mediaqueries/mq-dynamic-empty-children.html`
- `external/wpt/css/mediaqueries/at-custom-media-cssom.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/mq-gamut-003.html`
- `external/wpt/css/mediaqueries/inverted-colors.html`
- `external/wpt/css/mediaqueries/mq-negative-range-002.html`
- `external/wpt/css/mediaqueries/min-width-001.xht`
- `external/wpt/css/mediaqueries/display-state.tentative.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-dark.html`
- `external/wpt/css/mediaqueries/resizable.tentative.html`
- `external/wpt/css/mediaqueries/negation-002.html`
- `external/wpt/css/mediaqueries/preferences-reducedMotion.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-001.html`
- `external/wpt/css/mediaqueries/mq-escaped-serialization.html`
- `external/wpt/css/mediaqueries/mq-calc-003.html`
- `external/wpt/css/mediaqueries/dynamic-range.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-light.html`
- `external/wpt/css/mediaqueries/mq-calc-005.html`
- `external/wpt/css/mediaqueries/mq-unknown-feature-custom-property.html`
- `external/wpt/css/mediaqueries/scripting-print-script.html`
- `external/wpt/css/mediaqueries/aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/preferences-colorScheme.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-calc-007.html`
- `external/wpt/css/mediaqueries/aspect-ratio-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-005.html`
- `external/wpt/css/mediaqueries/aspect-ratio-calc-negative.html`
- `external/wpt/css/mediaqueries/prefers-reduced-data.html`
- `external/wpt/css/mediaqueries/mq-calc-resolution.html`
- `external/wpt/css/mediaqueries/navigation-controls.tentative.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/display-mode.html`
- `external/wpt/css/mediaqueries/mq-calc-001.html`
- `external/wpt/css/mediaqueries/media-query-matches-in-iframe.html`
- `external/wpt/css/mediaqueries/prefers-bold-text.html`
- `external/wpt/css/mediaqueries/display-mode.tentative.html`
- `external/wpt/css/mediaqueries/relative-units-001.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-003.html`
- `external/wpt/css/mediaqueries/preferences-reducedData.tentative.https.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `fast/media/media-query-list-syntax.html`
- `fast/media/media-query-list-listener-ordering.html`
- `fast/media/media-query-invalid-value.html`
- `fast/media/mq-simple-neg-query-02.html`
- `fast/media/mq-aspect-ratio.html`
- `fast/media/mq-resolution-pagezoom.html`
- `fast/media/mq-simple-query-05.html`
- `fast/media/media-query-list-missing-arguments.html`
- `fast/media/mq-invalid-syntax-02.html`
- `fast/media/mq-invalid-media-feature-04.html`
- `fast/media/mq-js-update-media.html`
- `fast/media/mq-relative-constraints-06.html`
- `fast/media/mq-aspect-ratio-overflow.html`
- `fast/media/mq-min-pixel-ratio.html`
- `fast/media/mq-simple-query-01.html`
- `fast/media/media-query-list-01.html`
- `fast/media/mq-width-on-zoom.html`
- `fast/media/mq-relative-constraints-02.html`
- `fast/media/matchmedium-query-api.html`
- `fast/media/content-visibility-video-insert-crash.html`
- `fast/media/media-descriptor-syntax-02.html`
- `fast/media/mq-invalid-media-type.html`
- `fast/media/media-feature-monochrome.html`
- `fast/media/mq-pointer.html`
- `fast/media/mq-simple-neg-query-03.html`
- `fast/media/mq-scan-02.html`
- `fast/media/media-svg-crash.html`
- `fast/media/mq-resolution-dpi-dpcm-warning.html`
- `fast/media/lifetime.html`
- `fast/media/media-element-move-to-new-document-crash.html`
- `fast/media/media-query-list-listener.html`
- `fast/media/mq-invalid-media-feature-02.html`
- `fast/media/HTMLMediaElement-construction-in-detached-document.html`
- `fast/media/mq-js-stylesheet-media-04.html`
- `fast/media/mq-relative-constraints-07.html`
- `fast/media/mq-js-media-except-02.html`
- `fast/media/mq-simple-query-03.html`
- `fast/media/mq-relative-constraints-09.html`
- `fast/media/mq-width-absolute-03.html`
- `fast/media/monochrome.html`
- `fast/media/resolution-change-on-page-zoom.html`
- `fast/media/mq-js-stylesheet-media-03.html`
- `fast/media/media-descriptor-syntax-06.html`
- `fast/media/media-descriptor-syntax-05.html`
- `fast/media/mq-relative-constraints-08.html`
- `fast/media/mq-resolution.html`
- `fast/media/media-query-overflow-value.html`
- `fast/media/mq-display-mode-fullscreen.html`
- `fast/media/mq-js-stylesheet-media-01.html`
- `fast/media/mq-pixel-ratio-print.html`
- `fast/media/mq-orientation.html`
- `fast/media/mq-js-media-forward-syntax.html`
- `fast/media/media-descriptor-syntax-04.html`
- `fast/media/mq-append-delete.html`
- `fast/media/media-type-syntax-01.html`
- `fast/media/media-query-list-detached-document.html`
- `fast/media/mq-grid-02.html`
- `fast/media/mq-invalid-media-feature-01.html`
- `fast/media/viewport-media-query-synchronous.html`
- `fast/media/mq-invalid-media-feature-03.html`
- `fast/media/mq-simple-query-04.html`
- `fast/media/media-type-syntax-02.html`
- `fast/media/mq-color-index-02.html`
- `fast/media/mq-max-pixel-ratio.html`
- `fast/media/mq-compound-query-01.html`
- `fast/media/mq-invalid-syntax-01.html`
- `fast/media/mq-width-absolute-02.html`
- `fast/media/mq-invalid-syntax-03.html`
- `fast/media/import-media-01.html`
- `fast/media/mq-relative-constraints-05.html`
- `fast/media/mq-viewport-units.html`
- `fast/media/empty-media-rule.html`
- `fast/media/print-restores-previous-mediatype.html`
- `fast/media/mq-js-media-except-01.html`
- `fast/media/mq-width-absolute-01.html`
- `fast/media/media-query-list-callback.html`
- `fast/media/media-query-listener-gc.html`
- `fast/media/mq-simple-neg-query-05.html`
- `fast/media/mq-simple-query-02.html`
- `fast/media/mq-display-mode.html`
- `fast/media/mq-relative-constraints-04.html`
- `fast/media/media-descriptor-syntax-03.html`
- `fast/media/media-descriptor-syntax-01.html`
- `fast/media/mq-grid-01.html`
- `fast/media/mq-width-pagezoom.html`
- `fast/media/mq-compound-query-03.html`
- `fast/media/mq-compound-query-04.html`
- `fast/media/mq-js-stylesheet-media-02.html`
- `fast/media/mq-color-gamut-api.html`
- `fast/media/color-does-not-include-alpha.html`
- `fast/media/mq-width-absolute-04.html`
- `fast/media/viewport-media-query.html`
- `fast/media/mq-unknown-ident-values.html`
- `fast/media/mq-color-index-01.html`
- `fast/media/mq-hover.html`
- `fast/media/mq-with-screen-size-in-physical-pixels-quirk.html`
- `fast/media/mq-pixel-ratio.html`
- `fast/media/mq-parsing.html`
- `fast/media/mq-scan-01.html`
- `fast/media/mq-compound-query-05.html`
- `fast/media/mq-relative-constraints-10.html`
- `fast/media/mq-invalid-syntax-05.html`
- `fast/media/media-query-and.html`
- `fast/media/mq-js-media-except-03.html`
- `fast/media/mq-min-constraint.html`
- `fast/media/invalid-lengths.html`
- `fast/media/mq-simple-neg-query-01.html`
- `fast/media/mq-transform-02.html`
- `fast/media/readystate-update-in-detached-context.html`
- `fast/media/update-media-query-css-parser.html`
- `fast/media/mq-simple-neg-query-04.html`
- `fast/media/mq-valueless.html`
- `fast/media/mq-invalid-syntax-04.html`
- `fast/media/media-query-list-dom-events.html`
- `fast/media/mq-compound-query-02.html`
- `fast/media/move-video-to-new-document-crash.html`
- `fast/media/implicit-media-all.html`
- `fast/media/mq-size-include-scrollbars.html`
- `fast/media/mq-relative-constraints-03.html`
- `inspector-protocol/emulation/set-css-media-feature-override.js`
- `inspector-protocol/emulation/system-media-queries-developer-tools.js`
- `inspector-protocol/emulation/restore-emulated-media-on-disconnect.js`

</details>

### Security review: Passed

- No new IPC and no new parsing of binary data.
- Media feature values are matched against fixed keyword lists.
- window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences are new permissions policy features: their header and allow attribute are parsed by the existing permissions policy parsers, which only gain names, and their policies reach out-of-process frames through the existing replication; whether a document is allowed is fixed when it is created.
- The User-Agent token scan uses bounds-checked WTF::String indexing, and the Accept-Language tag goes to ICU's Locale::forLanguageTag, which accepts untrusted input; regional locales are kept as ICU locale IDs that ICU produced.
- Cross-origin:
  - window-focus in a document that isn't allowed reads only that document's own document.hasFocus().
  - virtual-keyboard in a document that isn't allowed is visible only while the keyboard types into that document itself (a WeakMember to the typing document, compared by identity), so a cross-origin frame doesn't learn when the user types into the page around it.
  - keyboard there is the platform default.
  - the accessibility preferences there use protected evaluation (no-preference).
- form-factor reads the parent's permissions policy (the replicated one for an out-of-process parent) only to ask whether it enables ch-ua-form-factors for this document's own origin.
- Delayed delivery is now per page, as the spec requires, so all frames of a page in one process, cross-origin ones included, learn of a change at the same moment; the spec says this tells them nothing new, because they can already tell they are together, and it stops a page from learning of a change early by creating many frames.
- A window opened by script copies its opener's delivered values; user navigations take the actual value, script and history navigations don't, so script can't reload to learn a change early.
- Per-document state is a `Supplement<Document>` and per-page state a `Supplement<Page>`; delayed deliveries are cancellable tasks on the page's agent group scheduler bound with WrapWeakPersistent, and check that the page is still open and visible.
- The new hooks (WebFrameWidgetImpl::UpdateVisualProperties, LocalFrame::SetVirtualKeyboardOverlayGeometry, WebViewImpl::UpdateRendererPreferences, and the existing focus, network and battery saver hooks) only read state and call Document::MediaQueryAffectingValueChanged on active documents, which marks style dirty and queues MediaQueryList change events asynchronously, so no script runs during style, layout, the visual properties update or the focus controller's own bookkeeping.
- Reading whether the focused element is editable (IsEditable) is done only on active documents.
- Evaluating a delayed feature during style can only post a task.
- Random delays use base::RandTimeDeltaUpTo, which needs no cryptographic strength.
- Making prefers-bold-text protected while Chromium's own PrefersBoldText is on reduces exposure.
- Limitations: the painted style isn't implemented, so protected evaluation shows no-preference everywhere (no exposure, but no adaptation either); and a page with frames in several renderer processes has one delivery state per process, so its out-of-process frames can learn of a change at a different moment than the main frame.
- Second independent review (one delay per page, keyboard, accessibility preferences): ok.
- No memory-safety, lifetime or lifecycle problems: delayed deliveries hold only weak references, and restyling runs from tasks or IPC handlers, never inside style or layout.
- Cross-origin frames without virtual-keyboard-state see only their own keyboard state, and a script-opened window takes only its opener page's delivered values.
- Residual privacy risk: the delay is per page and per renderer process, so a fresh cross-site iframe or window in another process, or a cross-site self-navigation, starts from the actual value; several windows in one process also narrow the delay.

Ran 2026-12-31 02:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 698/846 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 57 tests ran as expected, 4 couldn't be checked here (precondition failed), 1 didn't: New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/system-media-queries`.

Ran 2026-12-26 09:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

66 tests: 57 passed, 4 skipped, 5 failed.

### Didn't pass or didn't run

- `system-media-queries/privacy-protections/tests/protected-evaluation-capture.https.html`: **failed** (0/19 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the start and the end of a capture cause no events, observer callbacks, or performance entries
  assert_equals: precondition: the frame is painted as captured; captured rgb(255, 255, 255), which is nearest to expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(255, 255, 255)&quot;
  FAIL  a document: the APIs that return styles return the observable style, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document: layout, scrolling, focus, selection, and hit testing use the observable style, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document: opacity and filter under the feature don&#39;t change which element is hit, or the layout of fixed descendants, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document: transitions and animations start only from the observable style, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document: a style sheet whose media query uses the feature is fetched either way, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document: no image or font is fetched for a rule under the feature, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document: a source element is chosen by the observable value, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document: the sizes attribute of an image, and the media attribute of a preload, use the observable value, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document without script: the APIs that return styles return the observable style, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document without script: layout, scrolling, focus, selection, and hit testing use the observable style, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document without script: opacity and filter under the feature don&#39;t change which element is hit, or the layout of fixed descendants, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document without script: transitions and animations start only from the observable style, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document without script: a style sheet whose media query uses the feature is fetched either way, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document without script: no image or font is fetched for a rule under the feature, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document without script: a source element is chosen by the observable value, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a document without script: the sizes attribute of an image, and the media attribute of a preload, use the observable value, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  the accessibility tree uses the observable style, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  an SVG image drawn into a canvas shows the observable style, during a capture
  assert_equals: precondition: the page is painted as captured; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;</pre>

  </details>
- `system-media-queries/privacy-protections/tests/protected-evaluation-painted.https.html`: **failed** (0/120 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  painted: color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: background-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: background-image: linear-gradient(90deg, yellow, red)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: background-image: radial-gradient(yellow, red)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: background-image: conic-gradient(yellow, red)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: background-image: repeating-linear-gradient(red 0 5px, yellow 5px 10px)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: background-image: none, linear-gradient(transparent, red), linear-gradient(blue, yellow)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: background-image: none, over an image
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: border-top-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: border-right-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: border-bottom-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: border-left-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: border-block-start-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: border-block-end-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: border-inline-start-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: border-inline-end-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: outline-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: outline-style
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: outline-width
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: outline-offset
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: box-shadow
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: text-shadow
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: text-decoration-line
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: text-decoration-style
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: text-decoration-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: text-decoration-thickness
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: text-underline-offset
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: text-underline-position
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: -webkit-text-stroke-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: -webkit-text-stroke-width
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: -webkit-text-fill-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: text-emphasis-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: column-rule-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: accent-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: fill
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: fill: url() of an element in the same document
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: fill-opacity
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: stroke
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: stroke: url() of an element in the same document
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: stroke-opacity
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: stroke-width
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: stroke-dasharray
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: stroke-dashoffset
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: the border shorthand sets only the color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: the border-color shorthand
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: the outline shorthand
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: the background shorthand sets only the color and the image
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: the text-decoration shorthand
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: the text-emphasis shorthand sets only the color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: the -webkit-text-stroke shorthand
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: the column-rule shorthand sets only the color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: var() of a custom property that has another value under the feature
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: currentcolor
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a color that a child inherits
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: em units of a font size that has another value under the feature
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a declaration with !important
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a rule for a pseudo-element
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with isolation: isolate
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with position: relative; z-index: 0
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with will-change: opacity
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with mix-blend-mode: multiply
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with opacity: 0.9
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with will-change: filter
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with contain: paint
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with transform: translateX(0)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: opacity, on an element with filter: contrast(1)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: filter, on an element with will-change: filter
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: filter, on an element with contain: paint
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: filter, on an element with transform: translateX(0)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: filter, on an element with filter: contrast(1)
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: width
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: height
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: display
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: visibility
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: margin
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: position
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: font-size
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: font-weight
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: font-style
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: letter-spacing
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: text-transform
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: border-width
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: border-style
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: border-radius
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: border-image
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: background-position
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: background-size
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: transform
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: translate
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: clip-path
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: mask-image
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: mix-blend-mode
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: backdrop-filter
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: text-emphasis-style
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: stroke-linecap
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: background-image: url()
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: background-image: a gradient over a url()
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: fill: url() of an element in another document
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: stroke: url() of an element in another document
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: generated content
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: a gradient that loses the cascade to an image; the observable value is used
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: opacity, on an element that isn&#39;t a stacking context
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: filter, on an element with position: static, which isn&#39;t a containing block for fixed descendants
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: filter, on an element with isolation: isolate, which isn&#39;t a containing block for fixed descendants
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: filter, on an element with position: relative; z-index: 0, which isn&#39;t a containing block for fixed descendants
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: filter, on an element with will-change: opacity, which isn&#39;t a containing block for fixed descendants
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: filter, on an element with mix-blend-mode: multiply, which isn&#39;t a containing block for fixed descendants
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: filter, on an element with opacity: 0.9, which isn&#39;t a containing block for fixed descendants
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: filter: url(#flood), on a stable paint group
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: filter: blur(1px) url(#flood), on a stable paint group
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a rule that has the media query of a &lt;link&gt; element
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a rule that has the media query of an @import rule
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a rule that has the media query of an outer @media rule
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a rule that has the media query nested in a style rule
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a declaration that wins, while a transition of the observable style runs on the property
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: a declaration that wins, while an animation of the observable style runs on the property
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: a declaration that loses the cascade, while a transition of the observable style runs on the property; the transition is painted
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: a rule under the feature in an SVG image in an &lt;img&gt; element
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  not painted: a rule under the feature in an SVG image in a style sheet
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  painted: scrollbar-color
  assert_equals: precondition: active is the actual value in the captured frame; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;</pre>

  </details>
- `system-media-queries/screen-capture/tests/screen-capture-display-media.https.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
  assert_true: the capture shows the painted style, rgb(0, 14, 251) expected true got false</pre>

  </details>
- `system-media-queries/screen-capture/tests/screen-capture-painted.https.html`: **failed** (0/8 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  every captured frame, from the first one, has the painted style
  assert_equals: frame 1 of 3: &quot;the user agent must not include a frame showing a document in the capture until it has painted that document with its new painted style&quot; (#timing); captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  while any capture runs, the document is painted as captured
  assert_equals: precondition: painted while two captures run; captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a capture whose first track was stopped, and has a live clone, still counts
  assert_equals: a capture goes on while a clone of its track is live (#capture-definition); captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  the actual value of a captured document is active, and not none
  assert_equals: a rule under (screen-capture: active); captured rgb(255, 26, 1), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(255, 0, 0)&quot;
  FAIL  a same-origin frame in a captured tab is painted as captured
  assert_equals: a same-origin frame in the captured tab is captured too, so its actual value is active (#capture-definition); captured rgb(0, 14, 251), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(0, 0, 255)&quot;
  FAIL  a frame with an opaque origin in a captured tab is painted as captured
  assert_equals: a frame with an opaque origin in the captured tab is captured too, so its actual value is active (#capture-definition); captured rgb(0, 14, 251), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(0, 0, 255)&quot;
  FAIL  a document without script in a captured tab is painted as captured
  assert_equals: a document without script in the captured tab is captured too, so its actual value is active (#capture-definition); captured rgb(0, 14, 251), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(0, 0, 255)&quot;
  FAIL  a cross-origin frame in a captured tab is painted as captured
  assert_equals: a cross-origin frame in the captured tab is captured too, so its actual value is active (#capture-definition); captured rgb(0, 14, 251), which is nearest to expected &quot;rgb(0, 160, 0)&quot; but got &quot;rgb(0, 0, 255)&quot;</pre>

  </details>
- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
    assert_true: the capture shows the painted style, rgb(1, 0, 255) expected true got false</pre>

  </details>
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>57 passed</summary>

- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-contexts.html` (30/30 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-frames.html` (11/11 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-policy-header.html` (3/3 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-policy.html` (2/2 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-protected-paint.html` (1/1 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-protected.html` (13/13 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-syntax.html` (6/6 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences.html` (74/74 subtests)
- `system-media-queries/form-factor/tests/form-factor-contexts.html` (6/6 subtests)
- `system-media-queries/form-factor/tests/form-factor-frames.https.html` (14/14 subtests)
- `system-media-queries/form-factor/tests/form-factor-hint.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-insecure-context.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header-delegates.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header-self.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-syntax.html` (16/16 subtests)
- `system-media-queries/form-factor/tests/form-factor.https.html` (24/24 subtests)
- `system-media-queries/keyboard/tests/keyboard-computer.html` (6/6 subtests)
- `system-media-queries/keyboard/tests/keyboard-contexts.html` (12/12 subtests)
- `system-media-queries/keyboard/tests/keyboard-frames.html` (15/15 subtests)
- `system-media-queries/keyboard/tests/keyboard-policy-header.html` (3/3 subtests)
- `system-media-queries/keyboard/tests/keyboard-policy.html` (5/5 subtests)
- `system-media-queries/keyboard/tests/keyboard-syntax.html` (12/12 subtests)
- `system-media-queries/keyboard/tests/keyboard.html` (31/31 subtests)
- `system-media-queries/network/tests/network-contexts.html` (13/13 subtests)
- `system-media-queries/network/tests/network-frames.html` (10/10 subtests)
- `system-media-queries/network/tests/network-syntax.html` (12/12 subtests)
- `system-media-queries/network/tests/network.html` (30/30 subtests)
- `system-media-queries/platform/tests/platform-contexts.html` (6/6 subtests)
- `system-media-queries/platform/tests/platform-frames.https.html` (7/7 subtests)
- `system-media-queries/platform/tests/platform-insecure-context.html` (2/2 subtests)
- `system-media-queries/platform/tests/platform-syntax.html` (15/15 subtests)
- `system-media-queries/platform/tests/platform.https.html` (22/22 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-contexts.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-frames.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-syntax.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power.html` (15/15 subtests)
- `system-media-queries/privacy-protections/tests/protected-evaluation.html` (18/18 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-contexts.html` (5/5 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-emulated-locale.html` (23/23 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-locale.html` (11/11 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-syntax.html` (15/15 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences.html` (66/66 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-contexts.html` (7/7 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-frames.html` (9/9 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-screenshot.html` (1/1 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-syntax.html` (9/9 subtests)
- `system-media-queries/screen-capture/tests/screen-capture.html` (18/18 subtests)
- `system-media-queries/window-focus/tests/window-focus-changes.html` (5/5 subtests)
- `system-media-queries/window-focus/tests/window-focus-contexts.html` (5/5 subtests)
- `system-media-queries/window-focus/tests/window-focus-frames.html` (18/18 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header-delegates.html` (3/3 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header-self.html` (2/2 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header.html` (4/4 subtests)
- `system-media-queries/window-focus/tests/window-focus-syntax.html` (15/15 subtests)
- `system-media-queries/window-focus/tests/window-focus-windows.html` (2/2 subtests)
- `system-media-queries/window-focus/tests/window-focus.html` (18/18 subtests)

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Passed**: 247 tests ran as expected, 15 didn't: 14 of them also fail with every proposal feature off, and image-fallback, which was in the same build, causes the other.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-26 09:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

15 tests: 15 known failures.

### Didn't pass or didn't run

- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `fast/media/media-svg-crash.html`: **known failure** (FAIL). Caused by the image-fallback patch, which was in the same build, not by this one.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC and no new parsing of binary data.
- Media feature values are matched against fixed keyword lists.
- window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences are new permissions policy features: their header and allow attribute are parsed by the existing permissions policy parsers, which only gain names, and their policies reach out-of-process frames through the existing replication; whether a document is allowed is fixed when it is created.
- The User-Agent token scan uses bounds-checked WTF::String indexing, and the Accept-Language tag goes to ICU's Locale::forLanguageTag, which accepts untrusted input; regional locales are kept as ICU locale IDs that ICU produced.
- Cross-origin:
  - window-focus in a document that isn't allowed reads only that document's own document.hasFocus().
  - virtual-keyboard in a document that isn't allowed is visible only while the keyboard types into that document itself (a WeakMember to the typing document, compared by identity), so a cross-origin frame doesn't learn when the user types into the page around it.
  - keyboard there is the platform default.
  - the accessibility preferences there use protected evaluation (no-preference).
- form-factor reads the parent's permissions policy (the replicated one for an out-of-process parent) only to ask whether it enables ch-ua-form-factors for this document's own origin.
- Delayed delivery is now per page, as the spec requires, so all frames of a page in one process, cross-origin ones included, learn of a change at the same moment; the spec says this tells them nothing new, because they can already tell they are together, and it stops a page from learning of a change early by creating many frames.
- A window opened by script copies its opener's delivered values; user navigations take the actual value, script and history navigations don't, so script can't reload to learn a change early.
- Per-document state is a `Supplement<Document>` and per-page state a `Supplement<Page>`; delayed deliveries are cancellable tasks on the page's agent group scheduler bound with WrapWeakPersistent, and check that the page is still open and visible.
- The new hooks (WebFrameWidgetImpl::UpdateVisualProperties, LocalFrame::SetVirtualKeyboardOverlayGeometry, WebViewImpl::UpdateRendererPreferences, and the existing focus, network and battery saver hooks) only read state and call Document::MediaQueryAffectingValueChanged on active documents, which marks style dirty and queues MediaQueryList change events asynchronously, so no script runs during style, layout, the visual properties update or the focus controller's own bookkeeping.
- Reading whether the focused element is editable (IsEditable) is done only on active documents.
- Evaluating a delayed feature during style can only post a task.
- Random delays use base::RandTimeDeltaUpTo, which needs no cryptographic strength.
- Making prefers-bold-text protected while Chromium's own PrefersBoldText is on reduces exposure.
- Limitations: the painted style isn't implemented, so protected evaluation shows no-preference everywhere (no exposure, but no adaptation either); and a page with frames in several renderer processes has one delivery state per process, so its out-of-process frames can learn of a change at a different moment than the main frame.
- Second independent review (one delay per page, keyboard, accessibility preferences): ok.
- No memory-safety, lifetime or lifecycle problems: delayed deliveries hold only weak references, and restyling runs from tasks or IPC handlers, never inside style or layout.
- Cross-origin frames without virtual-keyboard-state see only their own keyboard state, and a script-opened window takes only its opener page's delivered values.
- Residual privacy risk: the delay is per page and per renderer process, so a fresh cross-site iframe or window in another process, or a cross-site self-navigation, starts from the actual value; several windows in one process also narrow the delay.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform.https.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/support/report-policy.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `webexposed/feature-policy-features-expected.txt`: Added window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `virtual/remote-client-data-json-policy/webexposed/feature-policy-features-expected.txt`: Added window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `wpt_internal/isolated-permissions-policy/permissions_policy.https.html`: Added 'window-focus-state', 'keyboard-state', 'virtual-keyboard-state' and 'accessibility-preferences' to non_isolated_policies.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/support/helpers.js`: The frame URL '../../../support/evaluate-frame.html', which is resolved against the test page's location, changed to '../support/evaluate-frame.html', with the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/support/helpers.js`: The frame URL '../../../support/evaluate-frame.html', which is resolved against the test page's location, changed to '../support/evaluate-frame.html', with the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/REQUIREMENTS.md`: The link ../../../support/delayed-delivery.js changed to ../support/delayed-delivery.js, with the script copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`: Script src ../../../support/ and the frame URL '../../../support/evaluate-frame.html' changed to ../support/, with the helpers and the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
