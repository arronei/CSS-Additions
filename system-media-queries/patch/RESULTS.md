# System media queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2027-01-01 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

698/698 proposal tests; web_tests: 57 tests ran as expected, 1 didn't: New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html

Ran 2027-01-01 05:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

141 tests: 114 passed, 26 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
  +  assert_true: the capture shows the painted style, rgb(1, 0, 243) expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/system-media-queries/window-focus/window-focus-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/virtual-keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/network-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-sharing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-private-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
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
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-battery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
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
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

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
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-screenshot.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected-paint.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`
- `wpt_internal/system-media-queries/network/network-syntax.html`
- `wpt_internal/system-media-queries/network/network-contexts.html`
- `wpt_internal/system-media-queries/network/network.html`
- `wpt_internal/system-media-queries/network/network-frames.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`
- `wpt_internal/system-media-queries/keyboard/keyboard.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy.html`
- `wpt_internal/system-media-queries/window-focus/window-focus.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`
- `wpt_internal/system-media-queries/platform/platform-syntax.html`
- `wpt_internal/system-media-queries/platform/platform.https.html`
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`
- `wpt_internal/system-media-queries/platform/platform-contexts.html`
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`
- `wpt_internal/system-media-queries/edge-cases.html`

</details>

### Memory safety: Not passed

- 1450 tests ran as expected, 63 didn't: 44 of them also fail without the feature.
- Unsteady: external/wpt/intersection-observer/transformed-iframe-002-cross-origin.html.
- New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html

Ran 2027-01-01 05:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

1612 tests: 1371 passed, 99 skipped, 17 unexpected pass, 79 expected failures, 44 known failures, 1 unsteady, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
  +  assert_true: the capture shows the painted style, rgb(1, 0, 243) expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-002-cross-origin.html`: **unsteady** (FAIL PASS). Failed, then passed when run again (FAIL PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Scroll such that target is just out of view, target is not visible
  +  assert_false: expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F7D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02103710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/mediacapture-streams/GUM-permissions-query.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] camera is granted after getUserMedia, according to permissions.query()
  +  assert_equals: initial camera state is prompt expected &quot;prompt&quot; but got &quot;denied&quot;
  +[FAIL] microphone is granted after getUserMedia, according to permissions.query()
  +  assert_equals: initial microphone state is prompt expected &quot;prompt&quot; but got &quot;denied&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003e.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112E88 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F3F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210ED38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210F320 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003c.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021132C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003f.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107788 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02114118 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F488 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [34016:47048:1231/205611.685:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [34016:47048:1231/205611.685:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007ED40210D108 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021137D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210EDC8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021076B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [22644:36720:1231/205203.597:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [22644:36720:1231/205203.598:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007E8C0210FCF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210C2A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003g.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402113230 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107DF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02107668 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check trailing events
  +  assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F0E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003d.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402113308 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-001-cross-origin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Scroll such that target is just out of view, target is not visible
  -  assert_false: expected false got true
  +[FAIL] Target is initially visible
  +  assert_true: expected true got false</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check trailing events
  +  assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event after same site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +[FAIL] Check focus event after different site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +[FAIL] Check focus event after innermost different site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:middlelog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402110E48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Tests for all frames are in same origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for middle frame and inner frame are in same origin and outer frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for outer frame and middle frame are in same origin and inner frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for outer frame and inner frame are in same origin and middle frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for all frames are in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
  +  assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event after focusing different site iframe
  +  assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  +[FAIL] Check focus event after focusing same site iframe
  +  assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/cross-origin-tall-iframe-rendering.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402105450 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004e.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402108748 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021103B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B2F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021131A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B458 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F098 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112FA8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F4D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004f.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021076F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F5A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402110B40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-3.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402108478 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-filled-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402105B98 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001z.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B430 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021072C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210EF78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/lch-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021073E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/oklch-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021037E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/mediaqueries/at-custom-media-basic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402103680 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/mediaqueries/mq-non-matching-lazy-load.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Ensure browser renders the page without waiting for non matching @import style
  +  assert_less_than: expected a number less than 1000 but got 1011.3999999761581
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-per-origin-ids.sub.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] enumerateDevices has stable deviceIds across same-origin iframe
  +  assert_true: deviceIds stay the same when loaded in same origin expected true got false
  +[FAIL] enumerateDevices rotates deviceId after clearing site data
  +  assert_false: deviceIds are not kept after clearing site data expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-srcObject.https.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [41416:52500:1231/210639.666:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [41416:52500:1231/210639.667:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-004-cross-origin.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Target is not visible as it&#39;s rotated perpendicularly to viewport
  -  assert_false: expected false got true</pre>

  </details>
- `external/wpt/intersection-observer/same-origin-grand-child-iframe.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] rootBounds in a same-origin iframe in the case where there is a cross-origin iframe in between the top document and the same origin iframe
  +  assert_equals: expected 800 but got 300
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/scroll-margin-propagation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Scroll margin is applied to iframe 2, because it&#39;s same-origin-domain with iframe 3
  +  assert_true: Target is fully visible and intersecting expected true got false
  +[FAIL] Scroll margin is not applied to iframe 1, because it&#39;s cross-origin-domain with iframe 3
  +  assert_true: Target is fully visible expected true got false
  +[FAIL] Scroll margin is not applied to top page, because scroll margin doesn&#39;t propagate past cross-origin-domain iframe 1
  +  assert_true: Target is fully visible expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/cross-origin-iframe.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] topDocument.scrollingElement.scrollTop = 200
  +  assert_equals: expected 1 but got 0
  +[FAIL] iframeDocument.scrollingElement.scrollTop = 250
  +  assert_equals: expected 2 but got 3
  +[FAIL] topDocument.scrollingElement.scrollTop = 100
  +  assert_equals: expected 3 but got 0
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-003-cross-origin.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Target is not visible as it&#39;s rotated perpendicularly to viewport
  -  assert_false: expected false got true</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/iframe-activeelement-after-focusing-out-iframes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check iframe activeElement after focusing out different site iframe
  +  assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  +[FAIL] Check iframe activeElement after focusing out same site iframe
  +  assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/css-color/border-color-currentcolor.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/color-layers-no-blend-mode.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112930 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/lch-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/currentcolor-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103A28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-string-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103E58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F4D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103EE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004g.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112FF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-marked-text-gap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021076B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210FAF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112ED0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402107A50 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402113978 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-underline-position-auto-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402107FF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/at-color-profile-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/hsl-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021138A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/oklch-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210B260 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/hsl-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210F160 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210FE50 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B530 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/media/mq-color-gamut-picture.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot set properties of null (setting &#39;innerHTML&#39;)</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402113A58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210FAF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02103878 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-shape-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02109160 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000126C0210D030 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210B650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02103EE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02107668 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210F5A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210B5C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021132C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [27376:31824:1231/205325.509:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [27376:31824:1231/205325.509:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007E940210D5A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210AE28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402111640 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-padding.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107620 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-open-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402105B98 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02103998 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-color-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-ruby-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-007.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-016.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004c.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-010.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-2.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-021.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-012.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004d.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-decoration-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-072-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/virtual-keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-private-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-sharing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-battery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/network-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `external/wpt/css/css-text-decor/text-decoration-line-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-offset-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-074-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-014.xht`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/css/css-text-decor/text-decoration-line-014.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-line-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/window-focus/window-focus-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-2-c.xht`: **skipped**. Chromium's NeverFixTests skips it: so these may also be incorrect tests, but probably some real issues too. (`external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-2-c.xht [ Skip ]`)
- `external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-1-c.xht`: **skipped**. Chromium's NeverFixTests skips it: so these may also be incorrect tests, but probably some real issues too. (`external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-1-c.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/intersection-observer/clip-path-animation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-text-decor/text-decoration-thickness-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-075-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-video.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-transfer-video.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-iframe-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-iframe-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/GUM-echoCancellation-all.https.html`: **skipped**. Chromium's NeverFixTests skips it: EchoCancellation mode "all" is not supported on Linux (`[ Linux ] external/wpt/mediacapture-streams/GUM-echoCancellation-all.https.html [ Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-iframe-audio-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-iframe-audio-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-end-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-cascade/important-transition-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-076-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/mediaqueries/viewport-script-dynamic.html`: **skipped**. Chromium's NeverFixTests skips it: Tests that require support for `<meta name="viewport">` (`crbug.com/1343368 external/wpt/css/mediaqueries/viewport-script-dynamic.html [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-071-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-073-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1371 passed</summary>

- `external/wpt/css/css-text-decor/text-decoration-inset-019.html`
- `external/wpt/css/css-text-decor/text-underline-offset-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single.html`
- `external/wpt/css/css-text-decor/text-underline-offset-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-023.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-fixed.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-030.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-atomic-inline-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-009.html`
- `external/wpt/css/css-text-decor/text-decoration-wavy-phase-across-elements-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-006.html`
- `external/wpt/css/css-text-decor/text-decoration-line-013.xht`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-propagated-ink-overflow.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006c.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002a.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-013.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-014.html`
- `external/wpt/css/css-text-decor/text-underline-position-001b.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005d.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-orthogonal-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-multiline.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-auto.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-008.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical-ja.html`
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-1.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-one-value.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-026.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal2.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-001.html`
- `external/wpt/css/css-text-decor/text-decoration-lines-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-007.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-propagated.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-initial.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-008.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-003.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-002.html`
- `external/wpt/css/css-text-decor/ruby-text-decoration-01.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single2.html`
- `external/wpt/css/css-text-decor/animations/text-underline-offset-interpolation.html`
- `external/wpt/css/css-text-decor/animations/discrete-no-interpolation.html`
- `external/wpt/css/css-text-decor/animations/text-decoration-thickness-interpolation.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006g.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-001.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-02.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-child-display-none-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-empty-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-layer-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-multi-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-animation-crash.html`
- `external/wpt/css/css-text-decor/crashtests/pseudo-element-text-decoration-under-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/text-underline-offset-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-002.html`
- `external/wpt/css/css-text-decor/decorating-box/text-decoration-decorating-box-thickness-001.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-002.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-001.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-inset-invalidation.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-thickness.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-double.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-solid.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-dashed.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-wavy.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-002.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-004.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002c.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-block-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-valid.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-022.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-shorthand.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed-vertical-lr.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-bidi-seam.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-003.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-ink-skip-dilation.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-005.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-underline-001.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-valid.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-computed.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-invalid.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/color-parserorder.html`
- `external/wpt/css/css-text-decor/text-shadow/text-shadow-emoji-transparent.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-none.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-near-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-1.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-2.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/color-inherit.html`
- `external/wpt/css/css-text-decor/text-shadow/multiple-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/lineoverflow.html`
- `external/wpt/css/css-text-decor/text-shadow/padding-decoration.html`
- `external/wpt/css/css-text-decor/text-shadow/quirks-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/currentcolor.html`
- `external/wpt/css/css-text-decor/text-shadow/textindent.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur-2.html`
- `external/wpt/css/css-text-decor/text-shadow/dynamic-blur.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke-dasharray.html`
- `external/wpt/css/css-text-decor/text-shadow/blur.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/decorations-multiple-zorder.html`
- `external/wpt/css/css-text-decor/text-shadow/basic.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-negcoord.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-trims-underline.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-negative.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005e.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-004.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-shadow.html`
- `external/wpt/css/css-text-decor/text-underline-offset-zero-position.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-028.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-010.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-002.html`
- `external/wpt/css/css-text-decor/text-underline-offset-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-initial.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-017.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006a.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-002.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-005.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-05.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-unrepresentable-characters.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-none-001.xht`
- `external/wpt/css/css-text-decor/text-underline-offset-percentage.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-not-inherited.html`
- `external/wpt/css/css-text-decor/text-underline-offset-scroll-001.html`
- `external/wpt/css/css-text-decor/line-through-vertical.html`
- `external/wpt/css/css-text-decor/text-underline-position-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-01.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-011.html`
- `external/wpt/css/css-text-decor/text-underline-offset-invalid.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-024.html`
- `external/wpt/css/css-text-decor/text-decoration-line-011.xht`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-001-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-valid.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005f.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-zero-sized-font.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005g.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016a.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001c.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zs.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-incremental.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006f.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zl.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-min-val.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-zero.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-decorating-element.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-repaint.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-equivalence.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-006.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-clone.html`
- `external/wpt/css/css-text-decor/text-underline-offset-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-018.html`
- `external/wpt/css/css-text-decor/text-decoration-color-selection-pseudo-01.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-line-012.xht`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-002.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-015.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005c.html`
- `external/wpt/css/css-text-decor/text-decoration-line-010.xht`
- `external/wpt/css/css-text-decor/text-decoration-inset-012.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zp.html`
- `external/wpt/css/css-text-decor/text-decoration-line-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-layer.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-020.html`
- `external/wpt/css/css-text-decor/text-combine-emphasis.html`
- `external/wpt/css/css-text-decor/text-underline-position-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-style-multiple.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-027.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-029.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-grow.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-03.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-004.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cn.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-007.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cc.html`
- `external/wpt/css/css-text-decor/text-decoration-line-through-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-dynamic-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006b.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-005.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-04.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-default-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-021.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-line.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-scroll-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-009.html`
- `external/wpt/css/css-text-decor/inheritance.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-003.html`
- `external/wpt/css/css-text-decor/text-decoration-overline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-style-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-004.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-016.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006d.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-004.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-percent-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012a.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-non-inherit.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-line-through.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice-multiline.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-color-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-025.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006e.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-grammar-error-color-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004a.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-001.html`
- `external/wpt/css/css-text-decor/text-decoration-underline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cf.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005b.html`
- `external/wpt/css/css-color/rec2020-gamma-006.html`
- `external/wpt/css/css-color/oklab-l-over-1-2.html`
- `external/wpt/css/css-color/lch-004.html`
- `external/wpt/css/css-color/deprecated-sameas-018.html`
- `external/wpt/css/css-color/light-dark-currentcolor.html`
- `external/wpt/css/css-color/animation/color-interpolation.html`
- `external/wpt/css/css-color/animation/opacity-animation-ending-correctly-002.html`
- `external/wpt/css/css-color/animation/opacity-animation-ending-correctly-001.html`
- `external/wpt/css/css-color/animation/opacity-interpolation.html`
- `external/wpt/css/css-color/animation/contrast-color-interpolation.html`
- `external/wpt/css/css-color/animation/color-composition.html`
- `external/wpt/css/css-color/animation/opacity-auto-keyframe.tentative.html`
- `external/wpt/css/css-color/t32-opacity-offscreen-b.xht`
- `external/wpt/css/css-color/display-p3-linear-003.html`
- `external/wpt/css/css-color/oklch-007.html`
- `external/wpt/css/css-color/system-color-compute.html`
- `external/wpt/css/css-color/light-dark-image-none-interpolation.html`
- `external/wpt/css/css-color/a98rgb-004.html`
- `external/wpt/css/css-color/t424-hsl-values-b-12.html`
- `external/wpt/css/css-color/crashtests/stop-color-invalid-rgb.html`
- `external/wpt/css/css-color/crashtests/light-dark-animation-crash.html`
- `external/wpt/css/css-color/crashtests/firefox-bug-2072488.html`
- `external/wpt/css/css-color/hsla-008.html`
- `external/wpt/css/css-color/parsing/opacity-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-system-color.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color-opaque-alpha.html`
- `external/wpt/css/css-color/parsing/color-invalid-hsl.html`
- `external/wpt/css/css-color/parsing/contrast-color-function-calc-container.html`
- `external/wpt/css/css-color/parsing/opacity-computed.html`
- `external/wpt/css/css-color/parsing/color-valid.html`
- `external/wpt/css/css-color/parsing/color-valid-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-named-color.html`
- `external/wpt/css/css-color/parsing/color-valid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-valid.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-lab.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-relative-color.html`
- `external/wpt/css/css-color/parsing/opacity-auto-computed.tentative.html`
- `external/wpt/css/css-color/parsing/color-computed-powerless.html`
- `external/wpt/css/css-color/parsing/relative-color-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-invalid-hwb.html`
- `external/wpt/css/css-color/parsing/color-mix-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-computed-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-invalid.html`
- `external/wpt/css/css-color/parsing/color-invalid.html`
- `external/wpt/css/css-color/parsing/color-invalid-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-lab.html`
- `external/wpt/css/css-color/parsing/color-invalid-named-color.html`
- `external/wpt/css/css-color/parsing/color-computed-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-hsl.html`
- `external/wpt/css/css-color/parsing/color-computed-none.html`
- `external/wpt/css/css-color/parsing/color-computed.html`
- `external/wpt/css/css-color/parsing/color-invalid-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-valid-hwb.html`
- `external/wpt/css/css-color/parsing/color-computed-hwb.html`
- `external/wpt/css/css-color/parsing/color-computed-hex-color.html`
- `external/wpt/css/css-color/parsing/color-computed-hsl.html`
- `external/wpt/css/css-color/parsing/opacity-auto-valid.tentative.html`
- `external/wpt/css/css-color/parsing/alpha-color-computed.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/opacity-valid.html`
- `external/wpt/css/css-color/parsing/color-computed-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-valid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-contrast-color-function.html`
- `external/wpt/css/css-color/relative-currentcolor-xyzd50-01.html`
- `external/wpt/css/css-color/xyz-d50-005.html`
- `external/wpt/css/css-color/opacity-overlapping-letters.html`
- `external/wpt/css/css-color/rec2020-002.html`
- `external/wpt/css/css-color/lch-l-over-100-1.html`
- `external/wpt/css/css-color/rec2020-gamma-001.html`
- `external/wpt/css/css-color/system-color-hightlights-vs-getSelection-001.html`
- `external/wpt/css/css-color/xyz-d50-004.html`
- `external/wpt/css/css-color/hsl-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-9.html`
- `external/wpt/css/css-color/oklab-l-almost-0.html`
- `external/wpt/css/css-color/lch-008.html`
- `external/wpt/css/css-color/t421-rgb-hex6-a.xht`
- `external/wpt/css/css-color/color-001.html`
- `external/wpt/css/css-color/oklch-006.html`
- `external/wpt/css/css-color/rgb-007.html`
- `external/wpt/css/css-color/rgba-002.html`
- `external/wpt/css/css-color/oklch-l-almost-1.html`
- `external/wpt/css/css-color/background-color-rgb-003.html`
- `external/wpt/css/css-color/light-dark-currentcolor-in-color.html`
- `external/wpt/css/css-color/lab-005.html`
- `external/wpt/css/css-color/relative-currentcolor-hsl-01.html`
- `external/wpt/css/css-color/display-p3-001.html`
- `external/wpt/css/css-color/rgb-006.html`
- `external/wpt/css/css-color/oklch-004.html`
- `external/wpt/css/css-color/hsla-001.html`
- `external/wpt/css/css-color/rgba-006.html`
- `external/wpt/css/css-color/relative-currentcolor-oklch-01.html`
- `external/wpt/css/css-color/t421-rgb-func-int-a.xht`
- `external/wpt/css/css-color/oklch-002.html`
- `external/wpt/css/css-color/t32-opacity-offscreen-with-alpha-c.xht`
- `external/wpt/css/css-color/prophoto-rgb-004.html`
- `external/wpt/css/css-color/rec2020-gamma-008.html`
- `external/wpt/css/css-color/deprecated-sameas-010.html`
- `external/wpt/css/css-color/t32-opacity-basic-0.0-a.xht`
- `external/wpt/css/css-color/xyz-004.html`
- `external/wpt/css/css-color/t422-rgba-clamping-a0.0-b.xht`
- `external/wpt/css/css-color/deprecated-sameas-021.html`
- `external/wpt/css/css-color/t422-rgba-func-pct-a.xht`
- `external/wpt/css/css-color/color-initial-canvastext.html`
- `external/wpt/css/css-color/hsl-006.html`
- `external/wpt/css/css-color/oklab-l-over-1-1.html`
- `external/wpt/css/css-color/predefined-005.html`
- `external/wpt/css/css-color/t31-color-text-a.xht`
- `external/wpt/css/css-color/lch-001.html`
- `external/wpt/css/css-color/color-mix-currentcolor-parent-change.html`
- `external/wpt/css/css-color/background-color-hsl-002.html`
- `external/wpt/css/css-color/xyz-d65-003.html`
- `external/wpt/css/css-color/rgba-003.html`
- `external/wpt/css/css-color/color-mix-currentcolor-002.html`
- `external/wpt/css/css-color/hsl-004.html`
- `external/wpt/css/css-color/out-of-gamut-legacy-rgb.html`
- `external/wpt/css/css-color/rec2020-gamma-007.html`
- `external/wpt/css/css-color/oklab-008.html`
- `external/wpt/css/css-color/display-p3-006.html`
- `external/wpt/css/css-color/predefined-012.html`
- `external/wpt/css/css-color/color-mix-basic-001.html`
- `external/wpt/css/css-color/deprecated-sameas-004.html`
- `external/wpt/css/css-color/oklch-l-almost-0.html`
- `external/wpt/css/css-color/background-color-hsl-003.html`
- `external/wpt/css/css-color/srgb-linear-003.html`
- `external/wpt/css/css-color/relative-currentcolor-rgb-02.html`
- `external/wpt/css/css-color/t424-hsl-h-rotating-b.xht`
- `external/wpt/css/css-color/relative-currentcolor-a98rgb-01.html`
- `external/wpt/css/css-color/t41-html4-keywords-a.xht`
- `external/wpt/css/css-color/deprecated-sameas-023.html`
- `external/wpt/css/css-color/a98rgb-001.html`
- `external/wpt/css/css-color/t44-currentcolor-border-b.xht`
- `external/wpt/css/css-color/hsla-006.html`
- `external/wpt/css/css-color/relative-currentcolor-rec2020-01.html`
- `external/wpt/css/css-color/border-bottom-color.xht`
- `external/wpt/css/css-color/oklab-007.html`
- `external/wpt/css/css-color/inheritance.html`
- `external/wpt/css/css-color/lch-002.html`
- `external/wpt/css/css-color/rgb-008.html`
- `external/wpt/css/css-color/color-mix-currentcolor-visited.html`
- `external/wpt/css/css-color/t32-opacity-zorder-c.xht`
- `external/wpt/css/css-color/t422-rgba-func-no-mixed-f.xht`
- `external/wpt/css/css-color/a98rgb-002.html`
- `external/wpt/css/css-color/prophoto-rgb-001.html`
- `external/wpt/css/css-color/currentcolor-visited-fallback.html`
- `external/wpt/css/css-color/hsl-005.html`
- `external/wpt/css/css-color/predefined-009.html`
- `external/wpt/css/css-color/hwb-005.html`
- `external/wpt/css/css-color/deprecated-sameas-006.html`
- `external/wpt/css/css-color/light-dark-image.html`
- `external/wpt/css/css-color/color-mix-variadic-invalidation.html`
- `external/wpt/css/css-color/oklab-004.html`
- `external/wpt/css/css-color/oklch-011.html`
- `external/wpt/css/css-color/hsl-clamp-negative-saturation.html`
- `external/wpt/css/css-color/canvas-srgb-gamut-mapping.html`
- `external/wpt/css/css-color/t424-hsl-values-b-5.html`
- `external/wpt/css/css-color/untagged-images-001.html`
- `external/wpt/css/css-color/inline-opacity-float-child.html`
- `external/wpt/css/css-color/t424-hsl-values-b-13.html`
- `external/wpt/css/css-color/lab-006.html`
- `external/wpt/css/css-color/hsl-011.html`
- `external/wpt/css/css-color/rgba-005.html`
- `external/wpt/css/css-color/display-p3-linear-005.html`
- `external/wpt/css/css-color/xyz-003.html`
- `external/wpt/css/css-color/relative-color-with-system-color.html`
- `external/wpt/css/css-color/t424-hsl-values-b-3.html`
- `external/wpt/css/css-color/border-right-color.xht`
- `external/wpt/css/css-color/relative-color-with-zoom.html`
- `external/wpt/css/css-color/hex-003.html`
- `external/wpt/css/css-color/composited-filters-under-opacity.html`
- `external/wpt/css/css-color/nested-color-mix-with-currentcolor.html`
- `external/wpt/css/css-color/deprecated-sameas-014.html`
- `external/wpt/css/css-color/predefined-008.html`
- `external/wpt/css/css-color/hsl-002.html`
- `external/wpt/css/css-color/xyz-d50-003.html`
- `external/wpt/css/css-color/deprecated-sameas-017.html`
- `external/wpt/css/css-color/hwb-004.html`
- `external/wpt/css/css-color/color-mix-currentcolor-nested-for-color-property.html`
- `external/wpt/css/css-color/hsla-002.html`
- `external/wpt/css/css-color/srgb-linear-004.html`
- `external/wpt/css/css-color/hex-002.html`
- `external/wpt/css/css-color/deprecated-sameas-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-2.html`
- `external/wpt/css/css-color/clip-opacity-out-of-flow.html`
- `external/wpt/css/css-color/predefined-016.html`
- `external/wpt/css/css-color/oklab-006.html`
- `external/wpt/css/css-color/predefined-010.html`
- `external/wpt/css/css-color/currentcolor-005.html`
- `external/wpt/css/css-color/relative-currentcolor-prophoto-01.html`
- `external/wpt/css/css-color/lab-008.html`
- `external/wpt/css/css-color/deprecated-sameas-011.html`
- `external/wpt/css/css-color/named-001.html`
- `external/wpt/css/css-color/prophoto-rgb-003.html`
- `external/wpt/css/css-color/color-mix-percents-01.html`
- `external/wpt/css/css-color/oklch-l-over-1-2.html`
- `external/wpt/css/css-color/t421-rgb-hex-parsing-f.xht`
- `external/wpt/css/css-color/xyz-d65-001.html`
- `external/wpt/css/css-color/lab-003.html`
- `external/wpt/css/css-color/lab-007.html`
- `external/wpt/css/css-color/oklch-008.html`
- `external/wpt/css/css-color/color-mix-currentcolor-001.html`
- `external/wpt/css/css-color/a98rgb-003.html`
- `external/wpt/css/css-color/t44-currentcolor-inherited-c.xht`
- `external/wpt/css/css-color/background-color-rgb-002.html`
- `external/wpt/css/css-color/t422-rgba-func-whitespace-b.xht`
- `external/wpt/css/css-color/contrast-color-currentcolor-inherited.html`
- `external/wpt/css/css-color/t421-rgb-func-pct-a.xht`
- `external/wpt/css/css-color/rgb-005.html`
- `external/wpt/css/css-color/t424-hsl-values-b-1.html`
- `external/wpt/css/css-color/deprecated-sameas-008.html`
- `external/wpt/css/css-color/rec2020-gamma-010.html`
- `external/wpt/css/css-color/lch-005.html`
- `external/wpt/css/css-color/light-dark-inheritance.html`
- `external/wpt/css/css-color/xyz-002.html`
- `external/wpt/css/css-color/deprecated-sameas-003.html`
- `external/wpt/css/css-color/t425-hsla-basic-a.xht`
- `external/wpt/css/css-color/t424-hsl-values-b-10.html`
- `external/wpt/css/css-color/display-p3-linear-006.html`
- `external/wpt/css/css-color/lab-l-over-100-2.html`
- `external/wpt/css/css-color/system-color-consistency.html`
- `external/wpt/css/css-color/hsla-003.html`
- `external/wpt/css/css-color/hwb-002.html`
- `external/wpt/css/css-color/prophoto-rgb-002.html`
- `external/wpt/css/css-color/predefined-001.html`
- `external/wpt/css/css-color/t422-rgba-a0.0-a.xht`
- `external/wpt/css/css-color/t424-hsl-values-b-11.html`
- `external/wpt/css/css-color/t424-hsl-values-b-15.html`
- `external/wpt/css/css-color/deprecated-sameas-016.html`
- `external/wpt/css/css-color/predefined-006.html`
- `external/wpt/css/css-color/t32-opacity-clamping-0.0-b.xht`
- `external/wpt/css/css-color/oklab-001.html`
- `external/wpt/css/css-color/relative-currentcolor-lab-01.html`
- `external/wpt/css/css-color/lab-l-over-100-1.html`
- `external/wpt/css/css-color/display-p3-005.html`
- `external/wpt/css/css-color/t43-svg-keywords-a.xht`
- `external/wpt/css/css-color/currentcolor-004.html`
- `external/wpt/css/css-color/oklab-003.html`
- `external/wpt/css/css-color/tagged-images-002.html`
- `external/wpt/css/css-color/relative-currentcolor-xyzd65-01.html`
- `external/wpt/css/css-color/none-components-treated-as-zero.html`
- `external/wpt/css/css-color/t421-rgb-hex3-a.xht`
- `external/wpt/css/css-color/display-p3-003.html`
- `external/wpt/css/css-color/currentcolor-002.html`
- `external/wpt/css/css-color/deprecated-sameas-012.html`
- `external/wpt/css/css-color/srgb-linear-002.html`
- `external/wpt/css/css-color/t421-rgb-func-no-mixed-f.xht`
- `external/wpt/css/css-color/xyz-d50-001.html`
- `external/wpt/css/css-color/xyz-d65-002.html`
- `external/wpt/css/css-color/rgb-003.html`
- `external/wpt/css/css-color/rec2020-gamma-003.html`
- `external/wpt/css/css-color/t32-opacity-clamping-1.0-b.xht`
- `external/wpt/css/css-color/color-mix-currentcolor-003.html`
- `external/wpt/css/css-color/deprecated-sameas-002.html`
- `external/wpt/css/css-color/t32-opacity-basic-1.0-a.xht`
- `external/wpt/css/css-color/color-mix-non-srgb-001.html`
- `external/wpt/css/css-color/xyz-001.html`
- `external/wpt/css/css-color/deprecated-sameas-013.html`
- `external/wpt/css/css-color/oklab-005.html`
- `external/wpt/css/css-color/color-mix-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/css/css-color/deprecated-sameas-015.html`
- `external/wpt/css/css-color/rgb-004.html`
- `external/wpt/css/css-color/tagged-images-003.html`
- `external/wpt/css/css-color/filters-under-will-change-opacity.html`
- `external/wpt/css/css-color/oklch-001.html`
- `external/wpt/css/css-color/lch-l-over-100-2.html`
- `external/wpt/css/css-color/t422-rgba-a1.0-a.xht`
- `external/wpt/css/css-color/display-p3-linear-004.html`
- `external/wpt/css/css-color/color-mix-variadic-computed-integration.html`
- `external/wpt/css/css-color/t421-rgb-clip-outside-gamut-b.xht`
- `external/wpt/css/css-color/border-left-color.xht`
- `external/wpt/css/css-color/relative-currentcolor-lch-01.html`
- `external/wpt/css/css-color/rec2020-gamma-002.html`
- `external/wpt/css/css-color/relative-currentcolor-rec2020-02.html`
- `external/wpt/css/css-color/canvas-change-opacity.html`
- `external/wpt/css/css-color/rec2020-004.html`
- `external/wpt/css/css-color/currentcolor-001.html`
- `external/wpt/css/css-color/relative-currentcolor-hsl-02.html`
- `external/wpt/css/css-color/t421-rgb-values-meaning-b.xht`
- `external/wpt/css/css-color/body-opacity-0-to-1-stacking-context.html`
- `external/wpt/css/css-color/t424-hsl-values-b-6.html`
- `external/wpt/css/css-color/t423-transparent-1-a.xht`
- `external/wpt/css/css-color/hsl-003.html`
- `external/wpt/css/css-color/hsl-007.html`
- `external/wpt/css/css-color/oklch-003.html`
- `external/wpt/css/css-color/rgba-001.html`
- `external/wpt/css/css-color/lab-004.html`
- `external/wpt/css/css-color/hsla-004.html`
- `external/wpt/css/css-color/t425-hsla-h-rotating-b.xht`
- `external/wpt/css/css-color/t422-rgba-func-int-a.xht`
- `external/wpt/css/css-color/oklch-l-over-1-1.html`
- `external/wpt/css/css-color/rec2020-003.html`
- `external/wpt/css/css-color/t422-rgba-a0.6-a.xht`
- `external/wpt/css/css-color/srgb-linear-001.html`
- `external/wpt/css/css-color/xyz-005.html`
- `external/wpt/css/css-color/computed-color.html`
- `external/wpt/css/css-color/lch-006.html`
- `external/wpt/css/css-color/deprecated-sameas-019.html`
- `external/wpt/css/css-color/predefined-007.html`
- `external/wpt/css/css-color/t422-rgba-clamping-a1.0-b.xht`
- `external/wpt/css/css-color/hsl-008.html`
- `external/wpt/css/css-color/color-002.html`
- `external/wpt/css/css-color/deprecated-sameas-009.html`
- `external/wpt/css/css-color/display-p3-002.html`
- `external/wpt/css/css-color/relative-currentcolor-hwb-01.html`
- `external/wpt/css/css-color/lch-003.html`
- `external/wpt/css/css-color/t424-hsl-values-b-4.html`
- `external/wpt/css/css-color/tagged-images-001.html`
- `external/wpt/css/css-color/color-mix-percents-02.html`
- `external/wpt/css/css-color/hex-001.html`
- `external/wpt/css/css-color/contrast-color-style-query.html`
- `external/wpt/css/css-color/system-color-hightlights-vs-getSelection-002.html`
- `external/wpt/css/css-color/t423-transparent-2-a.xht`
- `external/wpt/css/css-color/rgba-007.html`
- `external/wpt/css/css-color/hwb-003.html`
- `external/wpt/css/css-color/display-p3-linear-001.html`
- `external/wpt/css/css-color/t425-hsla-values-b.xht`
- `external/wpt/css/css-color/t424-hsl-basic-a.xht`
- `external/wpt/css/css-color/xyz-d65-004.html`
- `external/wpt/css/css-color/display-p3-004.html`
- `external/wpt/css/css-color/light-dark-basic.html`
- `external/wpt/css/css-color/rec2020-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-14.html`
- `external/wpt/css/css-color/color-svg-visited.html`
- `external/wpt/css/css-color/lch-007.html`
- `external/wpt/css/css-color/rgba-008.html`
- `external/wpt/css/css-color/rgba-004.html`
- `external/wpt/css/css-color/canvas-display-p3-gamut-mapping.html`
- `external/wpt/css/css-color/contrast-color-001.html`
- `external/wpt/css/css-color/display-p3-linear-002.html`
- `external/wpt/css/css-color/hex-004.html`
- `external/wpt/css/css-color/color-mix-missing-components.html`
- `external/wpt/css/css-color/t422-rgba-values-meaning-b.xht`
- `external/wpt/css/css-color/t424-hsl-parsing-f.xht`
- `external/wpt/css/css-color/oklab-l-almost-1.html`
- `external/wpt/css/css-color/rec2020-005.html`
- `external/wpt/css/css-color/border-top-color.xht`
- `external/wpt/css/css-color/rgb-001.html`
- `external/wpt/css/css-color/relative-currentcolor-displayp3-01.html`
- `external/wpt/css/css-color/t425-hsla-parsing-f.xht`
- `external/wpt/css/css-color/t424-hsl-values-b-8.html`
- `external/wpt/css/css-color/rec2020-gamma-004.html`
- `external/wpt/css/css-color/t44-currentcolor-background-b.xht`
- `external/wpt/css/css-color/deprecated-sameas-022.html`
- `external/wpt/css/css-color/prophoto-rgb-005.html`
- `external/wpt/css/css-color/deprecated-sameas-005.html`
- `external/wpt/css/css-color/t424-hsl-values-b-7.html`
- `external/wpt/css/css-color/hsla-005.html`
- `external/wpt/css/css-color/background-color-rgb-001.html`
- `external/wpt/css/css-color/oklab-002.html`
- `external/wpt/css/css-color/background-color-hsl-004.html`
- `external/wpt/css/css-color/xyz-d65-005.html`
- `external/wpt/css/css-color/hsla-007.html`
- `external/wpt/css/css-color/t31-color-currentColor-b.xht`
- `external/wpt/css/css-color/t422-rgba-clip-outside-device-gamut-b.xht`
- `external/wpt/css/css-color/lab-002.html`
- `external/wpt/css/css-color/hsla-clamp-negative-saturation.html`
- `external/wpt/css/css-color/deprecated-sameas-020.html`
- `external/wpt/css/css-color/lab-001.html`
- `external/wpt/css/css-color/t421-rgb-hex3-expand-b.xht`
- `external/wpt/css/css-color/relative-currentcolor-oklab-01.html`
- `external/wpt/css/css-color/hwb-001.html`
- `external/wpt/css/css-color/rec2020-gamma-009.html`
- `external/wpt/css/css-color/relative-currentcolor-rgb-01.html`
- `external/wpt/css/css-color/background-color-hsl-001.html`
- `external/wpt/css/css-color/deprecated-sameas-007.html`
- `external/wpt/css/css-color/predefined-011.html`
- `external/wpt/css/css-color/oklch-005.html`
- `external/wpt/css/css-color/color-003.html`
- `external/wpt/css/css-color/rgb-002.html`
- `external/wpt/css/css-color/light-dark-image-none.html`
- `external/wpt/css/css-color/relative-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/css/css-color/rec2020-gamma-005.html`
- `external/wpt/css/css-color/system-color-support.html`
- `external/wpt/css/css-color/tagged-images-004.html`
- `external/wpt/css/css-color/xyz-d50-002.html`
- `external/wpt/css/css-color/t421-rgb-func-whitespace-b.xht`
- `external/wpt/css/css-color/oklab-009.html`
- `external/wpt/css/css-color/t32-opacity-basic-0.6-a.xht`
- `external/wpt/css/css-color/predefined-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/match-media-parsing.html`
- `external/wpt/css/mediaqueries/prefers-reduced-transparency.html`
- `external/wpt/css/mediaqueries/mq-calc-008.html`
- `external/wpt/css/mediaqueries/prefers-reduced-data.html`
- `external/wpt/css/mediaqueries/nested-media-queries.html`
- `external/wpt/css/mediaqueries/mq-calc-004.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-005.html`
- `external/wpt/css/mediaqueries/mq-escaped-serialization.html`
- `external/wpt/css/mediaqueries/mq-negative-range-002.html`
- `external/wpt/css/mediaqueries/mq-case-insensitive-001.html`
- `external/wpt/css/mediaqueries/scripting-print-script.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/display-state.tentative.html`
- `external/wpt/css/mediaqueries/prefers-bold-text.html`
- `external/wpt/css/mediaqueries/aspect-ratio-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-light.html`
- `external/wpt/css/mediaqueries/scripting-print-noscript.html`
- `external/wpt/css/mediaqueries/mq-calc-003.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-001.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-002.html`
- `external/wpt/css/mediaqueries/relative-units-005.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-003.html`
- `external/wpt/css/mediaqueries/mq-calc-002.html`
- `external/wpt/css/mediaqueries/inverted-colors.html`
- `external/wpt/css/mediaqueries/overflow-media-features.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal.html`
- `external/wpt/css/mediaqueries/resizable.tentative.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-003.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-002.html`
- `external/wpt/css/mediaqueries/mq-calc-resolution.html`
- `external/wpt/css/mediaqueries/aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/relative-units-004.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-001.html`
- `external/wpt/css/mediaqueries/preferences-colorScheme.tentative.https.html`
- `external/wpt/css/mediaqueries/relative-units-002.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-004.html`
- `external/wpt/css/mediaqueries/mq-calc-006.html`
- `external/wpt/css/mediaqueries/relative-units-001.html`
- `external/wpt/css/mediaqueries/scripting.html`
- `external/wpt/css/mediaqueries/mq-calc-007.html`
- `external/wpt/css/mediaqueries/mq-deprecated-001.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-006.html`
- `external/wpt/css/mediaqueries/media-query-matches-in-iframe.html`
- `external/wpt/css/mediaqueries/mq-calc-005.html`
- `external/wpt/css/mediaqueries/mq-gamut-001.html`
- `external/wpt/css/mediaqueries/duplicate-media-stylesheet-crash.html`
- `external/wpt/css/mediaqueries/mq-gamut-005.html`
- `external/wpt/css/mediaqueries/aspect-ratio-serialization.html`
- `external/wpt/css/mediaqueries/forced-colors.html`
- `external/wpt/css/mediaqueries/negation-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-005.html`
- `external/wpt/css/mediaqueries/relative-units-003.html`
- `external/wpt/css/mediaqueries/prefers-contrast.html`
- `external/wpt/css/mediaqueries/dynamic-range.html`
- `external/wpt/css/mediaqueries/mq-gamut-003.html`
- `external/wpt/css/mediaqueries/mq-negative-range-001.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme.html`
- `external/wpt/css/mediaqueries/test_media_queries.html`
- `external/wpt/css/mediaqueries/mq-range-001.html`
- `external/wpt/css/mediaqueries/at-custom-media-cssom.html`
- `external/wpt/css/mediaqueries/aspect-ratio-calc-negative.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-dark.html`
- `external/wpt/css/mediaqueries/mq-dynamic-empty-children.html`
- `external/wpt/css/mediaqueries/prefers-reduced-motion.html`
- `external/wpt/css/mediaqueries/at-custom-media-parsing.html`
- `external/wpt/css/mediaqueries/min-width-tables-001.html`
- `external/wpt/css/mediaqueries/min-width-001.xht`
- `external/wpt/css/mediaqueries/preferences-contrast.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-001.html`
- `external/wpt/css/mediaqueries/mq-calc-001.html`
- `external/wpt/css/mediaqueries/preferences-reducedMotion.tentative.https.html`
- `external/wpt/css/mediaqueries/negation-001.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-006.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-as-image.html`
- `external/wpt/css/mediaqueries/mq-gamut-002.html`
- `external/wpt/css/mediaqueries/update-media-feature.html`
- `external/wpt/css/mediaqueries/preferences-reducedData.tentative.https.html`
- `external/wpt/css/mediaqueries/style-media-attribute-change-in-iframe.html`
- `external/wpt/css/mediaqueries/display-mode.tentative.html`
- `external/wpt/css/mediaqueries/display-mode.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-004.html`
- `external/wpt/css/mediaqueries/navigation-controls.tentative.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-002.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/mq-unknown-feature-custom-property.html`
- `external/wpt/css/mediaqueries/preferences-reducedTransparency.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-gamut-004.html`
- `external/wpt/css/css-cascade/scope-implicit-002-print.html`
- `external/wpt/css/css-cascade/all-prop-revert-color.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=1`
- `external/wpt/css/css-cascade/scope-implicit-external.html`
- `external/wpt/css/css-cascade/scope-rule-attr-with-colons.html`
- `external/wpt/css/css-cascade/revert-val-007.html`
- `external/wpt/css/css-cascade/layer-namespace-sandwich-crash.html`
- `external/wpt/css/css-cascade/parsing/layer-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/all-valid.html`
- `external/wpt/css/css-cascade/parsing/all-invalid.html`
- `external/wpt/css/css-cascade/parsing/supports-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/layer.html`
- `external/wpt/css/css-cascade/layer-order-invalidation-shadow-dom.html`
- `external/wpt/css/css-cascade/scope-specificity.html`
- `external/wpt/css/css-cascade/revert-layer-011.html`
- `external/wpt/css/css-cascade/revert-layer-006.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=7`
- `external/wpt/css/css-cascade/layer-cssom-insert-after-style.html`
- `external/wpt/css/css-cascade/layer-font-face-override.html`
- `external/wpt/css/css-cascade/all-prop-001.html`
- `external/wpt/css/css-cascade/important-vs-inline-002.html`
- `external/wpt/css/css-cascade/scope-style-sharing-001.html`
- `external/wpt/css/css-cascade/all-prop-initial-color.html`
- `external/wpt/css/css-cascade/revert-val-010.html`
- `external/wpt/css/css-cascade/import-conditional-002.html`
- `external/wpt/css/css-cascade/layer-counter-style-override.html`
- `external/wpt/css/css-cascade/scope-implicit-crash-print.html`
- `external/wpt/css/css-cascade/scope-implicit-003-print.html`
- `external/wpt/css/css-cascade/import-conditions.html`
- `external/wpt/css/css-cascade/scope-starting-style.html`
- `external/wpt/css/css-cascade/scope-nesting.html`
- `external/wpt/css/css-cascade/revert-rule-basic.html`
- `external/wpt/css/css-cascade/scope-import-scope-start.html`
- `external/wpt/css/css-cascade/scope-invalidation.html`
- `external/wpt/css/css-cascade/scope-declaration-list-crash.html`
- `external/wpt/css/css-cascade/scope-insert-rule.html`
- `external/wpt/css/css-cascade/scope-shadow-sharing.html`
- `external/wpt/css/css-cascade/scope-pseudo-element.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer.html`
- `external/wpt/css/css-cascade/scope-import-implicit.html`
- `external/wpt/css/css-cascade/revert-val-005.html`
- `external/wpt/css/css-cascade/layer-rules-cssom.html`
- `external/wpt/css/css-cascade/scope-ua-shadow-host.html`
- `external/wpt/css/css-cascade/inline-style-background.html`
- `external/wpt/css/css-cascade/all-prop-inherit-color.html`
- `external/wpt/css/css-cascade/presentational-hints-rollback.html`
- `external/wpt/css/css-cascade/important-vs-inline-001.html`
- `external/wpt/css/css-cascade/layer-statement-before-import.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=0`
- `external/wpt/css/css-cascade/revert-val-001.html`
- `external/wpt/css/css-cascade/at-scope-relative-syntax.html`
- `external/wpt/css/css-cascade/initial-color-background-001.html`
- `external/wpt/css/css-cascade/layer-media-query.html`
- `external/wpt/css/css-cascade/scope-implicit-sibling-mutations.html`
- `external/wpt/css/css-cascade/scope-inner-pseudo-scope-crash.html`
- `external/wpt/css/css-cascade/revert-rule-important.html`
- `external/wpt/css/css-cascade/scope-container.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=3`
- `external/wpt/css/css-cascade/scope-import-scope-pseudo.html`
- `external/wpt/css/css-cascade/declaration-context.html`
- `external/wpt/css/css-cascade/revert-rule-shadow.html`
- `external/wpt/css/css-cascade/revert-layer-002.html`
- `external/wpt/css/css-cascade/scope-implicit.html`
- `external/wpt/css/css-cascade/layer-keyframes-override.html`
- `external/wpt/css/css-cascade/import-removal.html`
- `external/wpt/css/css-cascade/all-prop-initial-xml.html`
- `external/wpt/css/css-cascade/initial-background-color.html`
- `external/wpt/css/css-cascade/revert-val-006.html`
- `external/wpt/css/css-cascade/scope-import-inner-scope.html`
- `external/wpt/css/css-cascade/layer-import.html`
- `external/wpt/css/css-cascade/revert-rule-layer.html`
- `external/wpt/css/css-cascade/scope-implicit-005-print.html`
- `external/wpt/css/css-cascade/scope-sheet-invalidation.html`
- `external/wpt/css/css-cascade/scope-import-multiple.html`
- `external/wpt/css/css-cascade/scope-media.html`
- `external/wpt/css/css-cascade/revert-layer-001.html`
- `external/wpt/css/css-cascade/scope-implicit-006-print.html`
- `external/wpt/css/css-cascade/revert-rule-cycle.tentative.html`
- `external/wpt/css/css-cascade/layer-media-toggle.html`
- `external/wpt/css/css-cascade/scope-import-scope-end.html`
- `external/wpt/css/css-cascade/revert-val-008.html`
- `external/wpt/css/css-cascade/scope-focus.html`
- `external/wpt/css/css-cascade/inherit-initial.html`
- `external/wpt/css/css-cascade/layer-vs-inline-style.html`
- `external/wpt/css/css-cascade/scope-implicit-001-print.html`
- `external/wpt/css/css-cascade/tons-of-declarations-crash.html`
- `external/wpt/css/css-cascade/layer-property-override.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=4`
- `external/wpt/css/css-cascade/duplicate-stylesheets.html`
- `external/wpt/css/css-cascade/scope-supports.html`
- `external/wpt/css/css-cascade/scope-implicit-constructed-document.html`
- `external/wpt/css/css-cascade/revert-layer-003.html`
- `external/wpt/css/css-cascade/scope-visited-cssom.html`
- `external/wpt/css/css-cascade/scope-proximity.html`
- `external/wpt/css/css-cascade/scope-deep.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=3`
- `external/wpt/css/css-cascade/important-vs-inline-003.html`
- `external/wpt/css/css-cascade/revert-rule-revert-layer.html`
- `external/wpt/css/css-cascade/revert-layer-005.html`
- `external/wpt/css/css-cascade/unset-val-001.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=1`
- `external/wpt/css/css-cascade/revert-layer-008.html`
- `external/wpt/css/css-cascade/scope-has-inner-crash.html`
- `external/wpt/css/css-cascade/revert-layer-014.html`
- `external/wpt/css/css-cascade/all-prop-002.html`
- `external/wpt/css/css-cascade/all-prop-revert-visited.html`
- `external/wpt/css/css-cascade/scope-implicit-004-print.xhtml`
- `external/wpt/css/css-cascade/import-conditional-001.html`
- `external/wpt/css/css-cascade/revert-rule-custom-property.html`
- `external/wpt/css/css-cascade/scope-has-crash.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=2`
- `external/wpt/css/css-cascade/revert-val-002.html`
- `external/wpt/css/css-cascade/inline-style-revert-layer-crash.html`
- `external/wpt/css/css-cascade/scope-layer.html`
- `external/wpt/css/css-cascade/unset-val-002.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=5`
- `external/wpt/css/css-cascade/presentational-hints-cascade.html`
- `external/wpt/css/css-cascade/revert-val-009.html`
- `external/wpt/css/css-cascade/layer-replaceSync-clears-stale.html`
- `external/wpt/css/css-cascade/layer-slotted-rule.html`
- `external/wpt/css/css-cascade/scope-start-mixed-case-type-selector.html`
- `external/wpt/css/css-cascade/at-scope-parsing.html`
- `external/wpt/css/css-cascade/revert-layer-009.html`
- `external/wpt/css/css-cascade/import-mime-type-quirks.html`
- `external/wpt/css/css-cascade/layer-statement-copy-crash.html`
- `external/wpt/css/css-cascade/scope-placeholder.html`
- `external/wpt/css/css-cascade/all-prop-initial-visited.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=0`
- `external/wpt/css/css-cascade/scope-slotted.html`
- `external/wpt/css/css-cascade/revert-layer-012.html`
- `external/wpt/css/css-cascade/all-prop-unset-color.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse-at-property.html`
- `external/wpt/css/css-cascade/layer-stylesheet-multi-adoption.html`
- `external/wpt/css/css-cascade/scope-evaluation.html`
- `external/wpt/css/css-cascade/scope-visited.html`
- `external/wpt/css/css-cascade/scope-nested-declarations-invalidation-crash.html`
- `external/wpt/css/css-cascade/revert-val-011.html`
- `external/wpt/css/css-cascade/revert-layer-010.html`
- `external/wpt/css/css-cascade/layers-basic.html`
- `external/wpt/css/css-cascade/scope-import-parent-pseudo.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=6`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing.html`
- `external/wpt/css/css-cascade/scope-name-defining-rules.html`
- `external/wpt/css/css-cascade/revert-layer-015.html`
- `external/wpt/css/css-cascade/scope-hover.html`
- `external/wpt/css/css-cascade/scope-shadow.html`
- `external/wpt/css/css-cascade/scope-overlapping-has.html`
- `external/wpt/css/css-cascade/layer-rule-invalid-name.html`
- `external/wpt/css/css-cascade/scope-style-sharing-002.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=6`
- `external/wpt/css/css-cascade/scope-implicit-remove-sheet.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=4`
- `external/wpt/css/css-cascade/idlharness.html`
- `external/wpt/css/css-cascade/revert-val-004.html`
- `external/wpt/css/css-cascade/scope-part.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=2`
- `external/wpt/css/css-cascade/scope-cssom.html`
- `external/wpt/css/css-cascade/revert-layer-007.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=5`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=7`
- `external/wpt/css/css-cascade/all-prop-unset-visited.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing-important.html`
- `external/wpt/css/css-cascade/scope-declarations.html`
- `external/wpt/css/css-cascade/scope-featureless.html`
- `external/wpt/css/css-cascade/unset-value-storage.html`
- `external/wpt/css/css-cascade/revert-layer-004.html`
- `external/wpt/css/css-cascade/scope-shadow-host-outer-and-inner-scope.html`
- `external/wpt/css/css-cascade/important-prop.html`
- `external/wpt/css/css-cascade/revert-layer-013.html`
- `external/wpt/css/css-cascade/layer-basic.html`
- `external/wpt/css/css-cascade/layer-important.html`
- `external/wpt/css/css-cascade/revert-val-003.html`
- `external/wpt/css/css-cascade/scope-pseudo-element-matching.html`
- `external/wpt/mediacapture-streams/GUM-non-applicable-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaStream-clone.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-after-discard.https.html`
- `external/wpt/mediacapture-streams/MediaStream-gettrackid.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-getUserMedia.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-MediaElement-disabled-video-is-black.https.html`
- `external/wpt/mediacapture-streams/GUM-deny.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-returned-objects.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getSettings.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-not-allowed-camera.https.html`
- `external/wpt/mediacapture-streams/GUM-echoCancellation-remote-only.https.html`
- `external/wpt/mediacapture-streams/GUM-echoCancellation-boolean.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-getSupportedConstraints.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getConstraints.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getSettings-ended.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-SecureContext.html`
- `external/wpt/mediacapture-streams/MediaStream-audio-only.https.html`
- `external/wpt/mediacapture-streams/MediaStream-supported-by-permissions-policy.html`
- `external/wpt/mediacapture-streams/MediaStream-finished-add.https.html`
- `external/wpt/mediacapture-streams/parallel-capture-requests.https.html`
- `external/wpt/mediacapture-streams/historical.https.html`
- `external/wpt/mediacapture-streams/BrowserCaptureMediaStreamTrack-restrictTo.https.html`
- `external/wpt/mediacapture-streams/MediaStream-idl.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-persistent-permission.https.html`
- `external/wpt/mediacapture-streams/GUM-invalid-facing-mode.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-cross-agent-cluster.https.html`
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-firstframe.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-init.https.html`
- `external/wpt/mediacapture-streams/enumerateDevices-with-navigation.https.html`
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-preload-none.https.html`
- `external/wpt/mediacapture-streams/GUM-unknownkey-option-param.https.html`
- `external/wpt/mediacapture-streams/GUM-impossible-constraint.https.html`
- `external/wpt/mediacapture-streams/GUM-optional-constraint.https.html`
- `external/wpt/mediacapture-streams/GUM-trivial-constraint.https.html`
- `external/wpt/mediacapture-streams/GUM-empty-option-param.https.html`
- `external/wpt/mediacapture-streams/GUM-api.https.html`
- `external/wpt/mediacapture-streams/MediaStream-add-audio-track.https.html`
- `external/wpt/mediacapture-streams/MediaStream-removetrack.https.html`
- `external/wpt/mediacapture-streams/MediaStream-default-permissions-policy.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-to-shared-and-service-workers.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-not-allowed-mic.https.html`
- `external/wpt/mediacapture-streams/crashtests/enumerateDevices-after-discard-1.https.html`
- `external/wpt/mediacapture-streams/MediaStream-video-only.https.html`
- `external/wpt/mediacapture-streams/overconstrained_error.https.html`
- `external/wpt/mediacapture-streams/idlharness.https.window.html`
- `external/wpt/mediacapture-streams/MediaStreamTrackEvent-constructor.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-MediaElement-disabled-audio-is-silence.https.html`
- `external/wpt/mediacapture-streams/MediaStream-id.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getCapabilities.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-applyConstraints.https.html`
- `external/wpt/mediacapture-streams/BrowserCaptureMediaStreamTrack-cropTo.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-id.https.html`
- `external/wpt/mediacapture-streams/GUM-required-constraint-with-ideal-value.https.html`
- `external/wpt/intersection-observer/scroll-and-root-margin.html`
- `external/wpt/intersection-observer/target-is-root.html`
- `external/wpt/intersection-observer/disconnect.html`
- `external/wpt/intersection-observer/inline-with-block-child-client-rect.html`
- `external/wpt/intersection-observer/isIntersecting-threshold.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds-in-iframe.html`
- `external/wpt/intersection-observer/transformed-iframe-004-same-origin.html`
- `external/wpt/intersection-observer/scroll-margin-non-scrolling-root.html`
- `external/wpt/intersection-observer/svg-rect-target.html`
- `external/wpt/intersection-observer/empty-root-margin.html`
- `external/wpt/intersection-observer/root-margin-rounding.html`
- `external/wpt/intersection-observer/observer-without-js-reference.html`
- `external/wpt/intersection-observer/img-lazy-loading-not-blocked-by-img-outside-viewport.html`
- `external/wpt/intersection-observer/scroll-margin-nested-3.html`
- `external/wpt/intersection-observer/fixed-position-iframe-scroll.html`
- `external/wpt/intersection-observer/scroll-margin-iframe.html`
- `external/wpt/intersection-observer/svg-stroke-change.html`
- `external/wpt/intersection-observer/explicit-root-different-document.html`
- `external/wpt/intersection-observer/scroll-margin-horizontal.html`
- `external/wpt/intersection-observer/root-margin-root-element.html`
- `external/wpt/intersection-observer/clip-path.html`
- `external/wpt/intersection-observer/intersection-ratio-ib-split.html`
- `external/wpt/intersection-observer/initial-observation-with-threshold.html`
- `external/wpt/intersection-observer/scroll-margin-4-val.html`
- `external/wpt/intersection-observer/multicol-2.html`
- `external/wpt/intersection-observer/multiple-thresholds.html`
- `external/wpt/intersection-observer/svg-intersection-with-fractional-bounds-2.html`
- `external/wpt/intersection-observer/padding-clip.html`
- `external/wpt/intersection-observer/target-in-detached-document.html`
- `external/wpt/intersection-observer/display-none.html`
- `external/wpt/intersection-observer/svg-image.html`
- `external/wpt/intersection-observer/multiple-targets.html`
- `external/wpt/intersection-observer/iframe-no-root-with-wrapping-scroller.html`
- `external/wpt/intersection-observer/scroll-margin-nested.html`
- `external/wpt/intersection-observer/multicol.html`
- `external/wpt/intersection-observer/scroll-margin-clip-path.html`
- `external/wpt/intersection-observer/thresholds-frozen-array.html`
- `external/wpt/intersection-observer/same-document-no-root.html`
- `external/wpt/intersection-observer/same-document-zero-size-target.html`
- `external/wpt/intersection-observer/nested-cross-origin-iframe.sub.html`
- `external/wpt/intersection-observer/transform-animation.html`
- `external/wpt/intersection-observer/svg-intersection-with-fractional-bounds.html`
- `external/wpt/intersection-observer/scroll-margin-with-border-outline.html`
- `external/wpt/intersection-observer/svg-clipped-rect-target.html`
- `external/wpt/intersection-observer/svg-viewbox.html`
- `external/wpt/intersection-observer/root-vertical-rl.html`
- `external/wpt/intersection-observer/cross-document-root.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds-2.html`
- `external/wpt/intersection-observer/zero-area-element-visible.html`
- `external/wpt/intersection-observer/svg-container-element.html`
- `external/wpt/intersection-observer/zoom-scaled-target.html`
- `external/wpt/intersection-observer/unclipped-root.html`
- `external/wpt/intersection-observer/observer-callback-arguments.html`
- `external/wpt/intersection-observer/observer-attributes.html`
- `external/wpt/intersection-observer/root-margin.html`
- `external/wpt/intersection-observer/svg-group-target.html`
- `external/wpt/intersection-observer/fixed-position-scroll.html`
- `external/wpt/intersection-observer/visibility-hidden.html`
- `external/wpt/intersection-observer/root-margin-scroll-margin-units.html`
- `external/wpt/intersection-observer/isIntersecting-change-events.html`
- `external/wpt/intersection-observer/remove-element.html`
- `external/wpt/intersection-observer/rtl-clipped-root.html`
- `external/wpt/intersection-observer/containing-block.html`
- `external/wpt/intersection-observer/animating.html`
- `external/wpt/intersection-observer/transformed-non-invertible-iframe-cross-origin-crash.sub.html`
- `external/wpt/intersection-observer/scroll-margin-nested-2.html`
- `external/wpt/intersection-observer/scroll-margin.html`
- `external/wpt/intersection-observer/slotted-target.html`
- `external/wpt/intersection-observer/callback-cross-realm-report-exception.html`
- `external/wpt/intersection-observer/transformed-iframe-001-same-origin.html`
- `external/wpt/intersection-observer/hidden-iframe-target-crash.html`
- `external/wpt/intersection-observer/scroll-margin-percent.html`
- `external/wpt/intersection-observer/idlharness.window.html`
- `external/wpt/intersection-observer/svg-target-changes-position.html`
- `external/wpt/intersection-observer/transformed-iframe-003-same-origin.html`
- `external/wpt/intersection-observer/scroll-margin-no-intersect.html`
- `external/wpt/intersection-observer/offset-iframe-same-origin.html`
- `external/wpt/intersection-observer/offset-iframe-cross-origin.html`
- `external/wpt/intersection-observer/observe-after-unobserve.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds.html`
- `external/wpt/intersection-observer/bounding-box.html`
- `external/wpt/intersection-observer/client-rect.html`
- `external/wpt/intersection-observer/same-document-root.html`
- `external/wpt/intersection-observer/timestamp.html`
- `external/wpt/intersection-observer/grow-height-and-scrolled.html`
- `external/wpt/intersection-observer/cross-origin-tall-iframe.sub.html`
- `external/wpt/intersection-observer/display-contents.html`
- `external/wpt/intersection-observer/transformed-iframe-002-same-origin.html`
- `external/wpt/intersection-observer/iframe-root-with-overflow-propagation.html`
- `external/wpt/intersection-observer/target-in-different-window.html`
- `external/wpt/intersection-observer/scroll-margin-explicit-root-nested-scroller.html`
- `external/wpt/intersection-observer/root-margin-in-same-origin-iframe.html`
- `external/wpt/intersection-observer/observer-exceptions.html`
- `external/wpt/intersection-observer/scroll-margin-zero.html`
- `external/wpt/intersection-observer/root-is-table-with-overflow-scroll.html`
- `external/wpt/intersection-observer/same-document-with-document-root.html`
- `external/wpt/intersection-observer/inline-client-rect.html`
- `external/wpt/intersection-observer/iframe-no-root.html`
- `external/wpt/intersection-observer/edge-inclusive-intersection.html`
- `external/wpt/intersection-observer/reinsert-element.html`
- `external/wpt/intersection-observer/scroll-margin-dynamic.html`
- `external/wpt/intersection-observer/document-scrolling-element-root.html`
- `external/wpt/intersection-observer/fixed-position-child-scroll.html`
- `external/wpt/intersection-observer/text-target.html`
- `external/wpt/intersection-observer/transformed-non-invertible-iframe-same-origin-crash.html`
- `external/wpt/intersection-observer/zero-area-element-hidden.html`
- `external/wpt/intersection-observer/shadow-content.html`
- `external/wpt/intersection-observer/v2/svg-image-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/content-visibility-changes.html`
- `external/wpt/intersection-observer/v2/drop-shadow-filter-vertical-rl.html`
- `external/wpt/intersection-observer/v2/svg-text-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/animated-occlusion.html`
- `external/wpt/intersection-observer/v2/fragmented-occluder.html`
- `external/wpt/intersection-observer/v2/scaled-target.html`
- `external/wpt/intersection-observer/v2/position-relative.html`
- `external/wpt/intersection-observer/v2/iframe-target.html`
- `external/wpt/intersection-observer/v2/border-radius-shadow-occlusion.html`
- `external/wpt/intersection-observer/v2/inline-occlusion.html`
- `external/wpt/intersection-observer/v2/delay-without-track-visibility.html`
- `external/wpt/intersection-observer/v2/svg-drop-shadow-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-foreign-object-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/simple-occlusion.html`
- `external/wpt/intersection-observer/v2/position-absolute-overflow-visible-and-not-visible.html`
- `external/wpt/intersection-observer/v2/nested-cross-origin.sub.html`
- `external/wpt/intersection-observer/v2/svg-root-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/border-shape-occlusion.html`
- `external/wpt/intersection-observer/v2/shared-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-shape-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/simple-occlusion-svg-foreign-object.html`
- `external/wpt/intersection-observer/v2/border-shape-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-occlusion-2.html`
- `external/wpt/intersection-observer/v2/gap-decorations-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/box-reflect.html`
- `external/wpt/intersection-observer/v2/border-shape-dynamic-relevant-side-occlusion.html`
- `external/wpt/intersection-observer/v2/cross-origin-effects.sub.html`
- `external/wpt/intersection-observer/v2/cross-origin-occlusion.sub.html`
- `external/wpt/intersection-observer/v2/video-poster-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-group-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-interior-cap-inset-occlusion.html`
- `external/wpt/intersection-observer/v2/text-shadow.html`
- `external/wpt/intersection-observer/v2/animated-opacity.html`
- `external/wpt/intersection-observer/v2/box-shadow.html`
- `external/wpt/intersection-observer/v2/z-index-changes.html`
- `external/wpt/intersection-observer/v2/3d-transform-overflow-control-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-dynamic-occlusion.html`
- `external/wpt/intersection-observer/v2/delay-test.html`
- `external/wpt/intersection-observer/v2/simple-effects.html`
- `external/wpt/intersection-observer/v2/blur-filter.html`
- `external/wpt/intersection-observer/v2/svg-foreign-object-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-overlap-inset-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-flattened-preserve-3d-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-z-order-occlusion.html`
- `external/wpt/intersection-observer/v2/border-radius-shadow-occlusion-replaced.html`
- `external/wpt/intersection-observer/v2/first-line-occlusion.html`
- `external/wpt/intersection-observer/v2/text-editor-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-negative-margin-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-occlusion.html`
- `external/wpt/intersection-observer/scroll-margin-not-contained.html`
- `external/wpt/intersection-observer/svg-transformed-rect-target.html`
- `external/wpt/intersection-observer/svg-overflow-clip-margin-iframe.sub.html`
- `external/wpt/intersection-observer/not-in-containing-block-chain.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`
- `wpt_internal/system-media-queries/network/network-frames.html`
- `wpt_internal/system-media-queries/network/network-contexts.html`
- `wpt_internal/system-media-queries/network/network-syntax.html`
- `wpt_internal/system-media-queries/network/network.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected-paint.html`
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`
- `wpt_internal/system-media-queries/keyboard/keyboard.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-screenshot.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`
- `wpt_internal/system-media-queries/platform/platform-syntax.html`
- `wpt_internal/system-media-queries/platform/platform.https.html`
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`
- `wpt_internal/system-media-queries/platform/platform-contexts.html`
- `wpt_internal/system-media-queries/window-focus/window-focus.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`
- `wpt_internal/system-media-queries/edge-cases.html`
- `fast/media/mq-invalid-syntax-04.html`
- `fast/media/mq-width-pagezoom.html`
- `fast/media/matchmedium-query-api.html`
- `fast/media/mq-js-media-except-01.html`
- `fast/media/media-descriptor-syntax-05.html`
- `fast/media/mq-viewport-units.html`
- `fast/media/mq-min-constraint.html`
- `fast/media/mq-compound-query-02.html`
- `fast/media/mq-simple-query-01.html`
- `fast/media/mq-transform-02.html`
- `fast/media/media-query-list-01.html`
- `fast/media/media-type-syntax-02.html`
- `fast/media/update-media-query-css-parser.html`
- `fast/media/mq-invalid-syntax-02.html`
- `fast/media/mq-resolution-pagezoom.html`
- `fast/media/mq-js-media-except-03.html`
- `fast/media/media-descriptor-syntax-03.html`
- `fast/media/mq-width-absolute-04.html`
- `fast/media/mq-simple-neg-query-05.html`
- `fast/media/mq-simple-neg-query-03.html`
- `fast/media/mq-simple-neg-query-02.html`
- `fast/media/viewport-media-query-synchronous.html`
- `fast/media/mq-color-gamut-api.html`
- `fast/media/mq-valueless.html`
- `fast/media/color-does-not-include-alpha.html`
- `fast/media/mq-invalid-media-feature-03.html`
- `fast/media/mq-relative-constraints-02.html`
- `fast/media/mq-compound-query-04.html`
- `fast/media/mq-relative-constraints-04.html`
- `fast/media/media-element-move-to-new-document-crash.html`
- `fast/media/mq-compound-query-03.html`
- `fast/media/media-descriptor-syntax-04.html`
- `fast/media/mq-js-stylesheet-media-04.html`
- `fast/media/media-feature-monochrome.html`
- `fast/media/move-video-to-new-document-crash.html`
- `fast/media/mq-max-pixel-ratio.html`
- `fast/media/mq-pointer.html`
- `fast/media/mq-grid-02.html`
- `fast/media/mq-js-stylesheet-media-01.html`
- `fast/media/mq-invalid-syntax-05.html`
- `fast/media/empty-media-rule.html`
- `fast/media/media-query-listener-gc.html`
- `fast/media/mq-display-mode.html`
- `fast/media/import-media-01.html`
- `fast/media/media-query-and.html`
- `fast/media/mq-simple-query-02.html`
- `fast/media/media-query-list-callback.html`
- `fast/media/media-query-list-dom-events.html`
- `fast/media/mq-invalid-media-feature-04.html`
- `fast/media/media-type-syntax-01.html`
- `fast/media/mq-append-delete.html`
- `fast/media/mq-pixel-ratio-print.html`
- `fast/media/mq-scan-01.html`
- `fast/media/mq-with-screen-size-in-physical-pixels-quirk.html`
- `fast/media/media-query-list-detached-document.html`
- `fast/media/media-descriptor-syntax-01.html`
- `fast/media/mq-color-index-02.html`
- `fast/media/mq-display-mode-fullscreen.html`
- `fast/media/mq-relative-constraints-07.html`
- `fast/media/mq-invalid-syntax-01.html`
- `fast/media/mq-simple-query-04.html`
- `fast/media/mq-parsing.html`
- `fast/media/mq-js-media-forward-syntax.html`
- `fast/media/media-query-list-listener.html`
- `fast/media/mq-grid-01.html`
- `fast/media/media-query-invalid-value.html`
- `fast/media/mq-simple-query-03.html`
- `fast/media/media-descriptor-syntax-06.html`
- `fast/media/print-restores-previous-mediatype.html`
- `fast/media/mq-relative-constraints-09.html`
- `fast/media/media-query-list-missing-arguments.html`
- `fast/media/mq-js-stylesheet-media-03.html`
- `fast/media/viewport-media-query.html`
- `fast/media/mq-js-media-except-02.html`
- `fast/media/media-query-overflow-value.html`
- `fast/media/resolution-change-on-page-zoom.html`
- `fast/media/mq-relative-constraints-05.html`
- `fast/media/mq-invalid-media-feature-01.html`
- `fast/media/mq-orientation.html`
- `fast/media/mq-scan-02.html`
- `fast/media/mq-width-absolute-03.html`
- `fast/media/mq-resolution-dpi-dpcm-warning.html`
- `fast/media/monochrome.html`
- `fast/media/mq-width-absolute-02.html`
- `fast/media/mq-invalid-media-type.html`
- `fast/media/media-svg-crash.html`
- `fast/media/mq-min-pixel-ratio.html`
- `fast/media/mq-color-index-01.html`
- `fast/media/mq-aspect-ratio.html`
- `fast/media/mq-relative-constraints-03.html`
- `fast/media/mq-js-update-media.html`
- `fast/media/media-descriptor-syntax-02.html`
- `fast/media/mq-simple-neg-query-04.html`
- `fast/media/implicit-media-all.html`
- `fast/media/mq-size-include-scrollbars.html`
- `fast/media/mq-relative-constraints-10.html`
- `fast/media/mq-relative-constraints-08.html`
- `fast/media/mq-unknown-ident-values.html`
- `fast/media/mq-simple-query-05.html`
- `fast/media/mq-resolution.html`
- `fast/media/mq-pixel-ratio.html`
- `fast/media/content-visibility-video-insert-crash.html`
- `fast/media/HTMLMediaElement-construction-in-detached-document.html`
- `fast/media/mq-invalid-media-feature-02.html`
- `fast/media/media-query-list-listener-ordering.html`
- `fast/media/mq-simple-neg-query-01.html`
- `fast/media/mq-hover.html`
- `fast/media/mq-width-absolute-01.html`
- `fast/media/lifetime.html`
- `fast/media/mq-compound-query-01.html`
- `fast/media/invalid-lengths.html`
- `fast/media/mq-js-stylesheet-media-02.html`
- `fast/media/readystate-update-in-detached-context.html`
- `fast/media/media-query-list-syntax.html`
- `fast/media/mq-compound-query-05.html`
- `fast/media/mq-aspect-ratio-overflow.html`
- `fast/media/mq-invalid-syntax-03.html`
- `fast/media/mq-relative-constraints-06.html`
- `fast/media/mq-width-on-zoom.html`
- `inspector-protocol/emulation/set-css-media-feature-override.js`
- `inspector-protocol/emulation/restore-emulated-media-on-disconnect.js`
- `inspector-protocol/emulation/system-media-queries-developer-tools.js`

</details>

### Regressions: Passed

1395 tests ran as expected, 60 didn't: 43 of them also fail without the feature.

Ran 2027-01-01 05:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

1532 tests: 1317 passed, 77 skipped, 17 unexpected pass, 78 expected failures, 43 known failures.

#### Didn't pass or didn't run

- `external/wpt/css/css-text-decor/text-emphasis-style-property-018.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402107728 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402112D28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402107458 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003g.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402112308 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210F1B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003c.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D940210F050 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D940210B668 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D94021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210F5A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402113E20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402107728 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C021142F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D940210ACD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D940210B470 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003d.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D940210B398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003e.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D94021110A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D94021077B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210B3E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [44880:31068:1231/203711.362:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [44880:31068:1231/203711.362:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 0000665C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210B428 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02112F00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003f.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402107728 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000674C021072A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210B428 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event after focusing different site iframe
  +  assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  +[FAIL] Check focus event after focusing same site iframe
  +  assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-001-cross-origin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Scroll such that target is just out of view, target is not visible
  -  assert_false: expected false got true
  +[FAIL] Target is initially visible
  +  assert_true: expected true got false</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Tests for all frames are in same origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for middle frame and inner frame are in same origin and outer frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for outer frame and middle frame are in same origin and inner frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for outer frame and inner frame are in same origin and middle frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for all frames are in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event after same site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +[FAIL] Check focus event after different site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +[FAIL] Check focus event after innermost different site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:middlelog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/mediacapture-streams/GUM-permissions-query.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] camera is granted after getUserMedia, according to permissions.query()
  +  assert_equals: initial camera state is prompt expected &quot;prompt&quot; but got &quot;denied&quot;
  +[FAIL] microphone is granted after getUserMedia, according to permissions.query()
  +  assert_equals: initial microphone state is prompt expected &quot;prompt&quot; but got &quot;denied&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
  +  assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check trailing events
  +  assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check trailing events
  +  assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004f.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210B398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402113650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [8884:58996:1231/203734.841:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [8884:58996:1231/203734.841:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00004FF40210BA10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402103908 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210F8C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02112C30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210EF78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-open-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02115898 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02107410 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210B158 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/iframe-activeelement-after-focusing-out-iframes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check iframe activeElement after focusing out different site iframe
  +  assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  +[FAIL] Check iframe activeElement after focusing out same site iframe
  +  assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02113450 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210B5D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402103908 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C0210EF78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-3.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C021141D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-srcObject.https.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [40872:57788:1231/204037.442:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [40872:57788:1231/204037.442:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-string-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402103E10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210F488 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000674C0210D6C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000674C021074E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/at-color-profile-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000047D4021037E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/currentcolor-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000047D4021074E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/hsl-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045E402110208 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/hsl-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045E4021037E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210F870 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/lch-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000071E40210CB08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/oklch-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000071E4020473C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/oklch-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000071E4020437A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/border-color-currentcolor.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CFC02107410 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/color-layers-no-blend-mode.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CFC02112C70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/mediaqueries/at-custom-media-basic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000031AC02107188 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/mediaqueries/mq-non-matching-lazy-load.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Ensure browser renders the page without waiting for non matching @import style
  +  assert_less_than: expected a number less than 1000 but got 1006.6000000238419
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-color/lch-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000071E40210B1A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210B938 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402107D98 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004e.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402113188 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402103C20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF4021132A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-004-cross-origin.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Target is not visible as it&#39;s rotated perpendicularly to viewport
  -  assert_false: expected false got true</pre>

  </details>
- `external/wpt/intersection-observer/same-origin-grand-child-iframe.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] rootBounds in a same-origin iframe in the case where there is a cross-origin iframe in between the top document and the same origin iframe
  +  assert_equals: expected 800 but got 300
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210B010 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-003-cross-origin.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Target is not visible as it&#39;s rotated perpendicularly to viewport
  -  assert_false: expected false got true</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210F3F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402103EA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001z.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402113ED0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/intersection-observer/scroll-margin-propagation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Scroll margin is applied to iframe 2, because it&#39;s same-origin-domain with iframe 3
  +  assert_true: Target is fully visible and intersecting expected true got false
  +[FAIL] Scroll margin is not applied to iframe 1, because it&#39;s cross-origin-domain with iframe 3
  +  assert_true: Target is fully visible expected true got false
  +[FAIL] Scroll margin is not applied to top page, because scroll margin doesn&#39;t propagate past cross-origin-domain iframe 1
  +  assert_true: Target is fully visible expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-padding.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C021130F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210B110 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF402103A70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210CA18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-shape-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004FF40210CED8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-per-origin-ids.sub.https.html`: **expected failure** (TIMEOUT (alone: FAIL)). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] enumerateDevices has stable deviceIds across same-origin iframe
  +  assert_true: deviceIds stay the same when loaded in same origin expected true got false
  +[FAIL] enumerateDevices rotates deviceId after clearing site data
  +  assert_false: deviceIds are not kept after clearing site data expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/media/mq-color-gamut-picture.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot set properties of null (setting &#39;innerHTML&#39;)</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004g.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D940210B590 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-filled-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402109970 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-marked-text-gap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D940210D0D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000EC40210AA78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402107380 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402103EA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D940210B4B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000665C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-underline-position-auto-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402112B58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D94021104D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402112FD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D9402103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D94021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007D94021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-color-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-012.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-021.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-ruby-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-007.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-010.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-2.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004d.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-016.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004c.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-decoration-line-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/intersection-observer/clip-path-animation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-text-decor/text-underline-position-075-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-end-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/mediacapture-streams/MediaStreamTrack-iframe-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-iframe-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-iframe-audio-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-iframe-audio-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/GUM-echoCancellation-all.https.html`: **skipped**. Chromium's NeverFixTests skips it: EchoCancellation mode "all" is not supported on Linux (`[ Linux ] external/wpt/mediacapture-streams/GUM-echoCancellation-all.https.html [ Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-video.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-transfer-video.https.html [ Failure Skip ]`)
- `external/wpt/css/css-cascade/important-transition-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-073-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-071-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-offset-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-014.xht`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/css/css-text-decor/text-decoration-line-014.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-074-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-thickness-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-076-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/mediaqueries/viewport-script-dynamic.html`: **skipped**. Chromium's NeverFixTests skips it: Tests that require support for `<meta name="viewport">` (`crbug.com/1343368 external/wpt/css/mediaqueries/viewport-script-dynamic.html [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-072-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-2-c.xht`: **skipped**. Chromium's NeverFixTests skips it: so these may also be incorrect tests, but probably some real issues too. (`external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-2-c.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-line-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-1-c.xht`: **skipped**. Chromium's NeverFixTests skips it: so these may also be incorrect tests, but probably some real issues too. (`external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-1-c.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-line-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1317 passed</summary>

- `external/wpt/css/css-text-decor/crashtests/pseudo-element-text-decoration-under-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-multi-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-layer-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-empty-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-child-display-none-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-animation-crash.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-wavy.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-thickness.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-inset-invalidation.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-001.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-dashed.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-solid.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-double.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-002.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/basic.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-computed.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-invalid.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-valid.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke-dasharray.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-2.html`
- `external/wpt/css/css-text-decor/text-shadow/blur.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/color-parserorder.html`
- `external/wpt/css/css-text-decor/text-shadow/dynamic-blur.html`
- `external/wpt/css/css-text-decor/text-shadow/textindent.html`
- `external/wpt/css/css-text-decor/text-shadow/currentcolor.html`
- `external/wpt/css/css-text-decor/text-shadow/padding-decoration.html`
- `external/wpt/css/css-text-decor/text-shadow/multiple-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-1.html`
- `external/wpt/css/css-text-decor/text-shadow/color-inherit.html`
- `external/wpt/css/css-text-decor/text-shadow/lineoverflow.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/quirks-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-none.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur-2.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-near-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/decorations-multiple-zorder.html`
- `external/wpt/css/css-text-decor/text-shadow/text-shadow-emoji-transparent.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-negcoord.html`
- `external/wpt/css/css-text-decor/decorating-box/text-decoration-decorating-box-thickness-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006f.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-008.html`
- `external/wpt/css/css-text-decor/animations/text-decoration-thickness-interpolation.html`
- `external/wpt/css/css-text-decor/animations/discrete-no-interpolation.html`
- `external/wpt/css/css-text-decor/animations/text-underline-offset-interpolation.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-021.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-shorthand.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed-vertical-lr.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-006.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-04.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005c.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-027.html`
- `external/wpt/css/css-text-decor/text-decoration-line-010.xht`
- `external/wpt/css/css-text-decor/text-decoration-propagation-01.html`
- `external/wpt/css/css-text-decor/text-underline-offset-initial.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-underline-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-013.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-005.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-008.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-auto.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-003.html`
- `external/wpt/css/css-text-decor/text-decoration-underline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-default-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-024.html`
- `external/wpt/css/css-text-decor/text-decoration-style-multiple.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-repaint.html`
- `external/wpt/css/css-text-decor/text-decoration-color-selection-pseudo-01.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-propagated.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012b.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zl.html`
- `external/wpt/css/css-text-decor/text-decoration-line.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-02.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005d.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-017.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002a.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-002.html`
- `external/wpt/css/css-text-decor/text-decoration-line-013.xht`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-002.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal2.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005b.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-016.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-dynamic-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-012.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-line-through.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-023.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-029.html`
- `external/wpt/css/css-text-decor/text-decoration-style-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-001-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-002.html`
- `external/wpt/css/css-text-decor/text-decoration-line-011.xht`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-lines-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006d.html`
- `external/wpt/css/css-text-decor/text-combine-emphasis.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-006.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice.html`
- `external/wpt/css/css-text-decor/text-underline-position-001a.html`
- `external/wpt/css/css-text-decor/text-underline-offset-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002c.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-scroll-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-through-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-zero.html`
- `external/wpt/css/css-text-decor/text-decoration-overline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005a.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cc.html`
- `external/wpt/css/css-text-decor/text-underline-offset-negative.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016.html`
- `external/wpt/css/css-text-decor/text-underline-position-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-026.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006a.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice-multiline.html`
- `external/wpt/css/css-text-decor/text-emphasis-unrepresentable-characters.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006.html`
- `external/wpt/css/css-text-decor/text-decoration-line-012.xht`
- `external/wpt/css/css-text-decor/text-underline-position-vertical-ja.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005g.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-001.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-atomic-inline-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-004.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-color-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-011.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-none-001.xht`
- `external/wpt/css/css-text-decor/text-decoration-inset-orthogonal-block-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-zero-position.html`
- `external/wpt/css/css-text-decor/text-underline-position-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-014.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-019.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-equivalence.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-002.html`
- `external/wpt/css/css-text-decor/text-underline-offset-calc.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001b.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single2.html`
- `external/wpt/css/css-text-decor/text-underline-offset-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-015.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-020.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-001.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zs.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-009.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-007.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-03.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-002.html`
- `external/wpt/css/css-text-decor/text-decoration-propagated-ink-overflow.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-trims-underline.html`
- `external/wpt/css/css-text-decor/text-underline-offset-percentage.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-018.html`
- `external/wpt/css/css-text-decor/line-through-vertical.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cn.html`
- `external/wpt/css/css-text-decor/text-underline-offset-decorating-element.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-bidi-seam.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003b.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006b.html`
- `external/wpt/css/css-text-decor/text-decoration-wavy-phase-across-elements-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-non-inherit.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-003.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-ink-skip-dilation.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016a.html`
- `external/wpt/css/css-text-decor/text-underline-offset-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012a.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-003.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-zero-sized-font.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc-002.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-shadow.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006c.html`
- `external/wpt/css/css-text-decor/inheritance.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-clone.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-010.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-025.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001a.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cf.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006e.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-05.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-fixed.html`
- `external/wpt/css/css-text-decor/text-underline-offset-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004a.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-003.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-percent-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-incremental.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-004.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-one-value.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-007.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-grow.html`
- `external/wpt/css/css-text-decor/text-underline-offset-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-028.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-004.html`
- `external/wpt/css/css-text-decor/text-underline-offset-scroll-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-1.html`
- `external/wpt/css/css-text-decor/ruby-text-decoration-01.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zp.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-layer.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-initial.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-grammar-error-color-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001c.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002b.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-004.html`
- `external/wpt/css/css-text-decor/text-underline-offset-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-004.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-009.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005f.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-min-val.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-030.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-multiline.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-022.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006g.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005e.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-not-inherited.html`
- `external/wpt/css/css-color/predefined-009.html`
- `external/wpt/css/css-color/oklch-l-over-1-1.html`
- `external/wpt/css/css-color/oklch-008.html`
- `external/wpt/css/css-color/background-color-rgb-003.html`
- `external/wpt/css/css-color/animation/opacity-auto-keyframe.tentative.html`
- `external/wpt/css/css-color/animation/color-interpolation.html`
- `external/wpt/css/css-color/animation/opacity-interpolation.html`
- `external/wpt/css/css-color/animation/contrast-color-interpolation.html`
- `external/wpt/css/css-color/animation/color-composition.html`
- `external/wpt/css/css-color/animation/opacity-animation-ending-correctly-001.html`
- `external/wpt/css/css-color/animation/opacity-animation-ending-correctly-002.html`
- `external/wpt/css/css-color/relative-currentcolor-hsl-01.html`
- `external/wpt/css/css-color/relative-currentcolor-lch-01.html`
- `external/wpt/css/css-color/oklch-001.html`
- `external/wpt/css/css-color/crashtests/light-dark-animation-crash.html`
- `external/wpt/css/css-color/crashtests/stop-color-invalid-rgb.html`
- `external/wpt/css/css-color/crashtests/firefox-bug-2072488.html`
- `external/wpt/css/css-color/rgb-002.html`
- `external/wpt/css/css-color/parsing/contrast-color-function-calc-container.html`
- `external/wpt/css/css-color/parsing/color-computed-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-named-color.html`
- `external/wpt/css/css-color/parsing/color-valid-lab.html`
- `external/wpt/css/css-color/parsing/color-valid-hwb.html`
- `external/wpt/css/css-color/parsing/color-invalid-hwb.html`
- `external/wpt/css/css-color/parsing/color-computed-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-hwb.html`
- `external/wpt/css/css-color/parsing/color-invalid-hex-color.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-computed.html`
- `external/wpt/css/css-color/parsing/color-computed-relative-color.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color-opaque-alpha.html`
- `external/wpt/css/css-color/parsing/opacity-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-system-color.html`
- `external/wpt/css/css-color/parsing/color-valid.html`
- `external/wpt/css/css-color/parsing/opacity-auto-valid.tentative.html`
- `external/wpt/css/css-color/parsing/opacity-auto-computed.tentative.html`
- `external/wpt/css/css-color/parsing/color-computed-hsl.html`
- `external/wpt/css/css-color/parsing/color-invalid-relative-color.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-valid.html`
- `external/wpt/css/css-color/parsing/color-computed-hex-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-rgb.html`
- `external/wpt/css/css-color/parsing/opacity-valid.html`
- `external/wpt/css/css-color/parsing/color-computed-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-powerless.html`
- `external/wpt/css/css-color/parsing/color-invalid-lab.html`
- `external/wpt/css/css-color/parsing/relative-color-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-computed-none.html`
- `external/wpt/css/css-color/parsing/color-valid-hsl.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-lab.html`
- `external/wpt/css/css-color/parsing/color-valid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-computed-named-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color.html`
- `external/wpt/css/css-color/parsing/alpha-color-computed.html`
- `external/wpt/css/css-color/parsing/color-valid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-hsl.html`
- `external/wpt/css/css-color/parsing/opacity-computed.html`
- `external/wpt/css/css-color/parsing/color-mix-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-valid-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid.html`
- `external/wpt/css/css-color/deprecated-sameas-002.html`
- `external/wpt/css/css-color/color-mix-currentcolor-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-5.html`
- `external/wpt/css/css-color/out-of-gamut-legacy-rgb.html`
- `external/wpt/css/css-color/oklab-006.html`
- `external/wpt/css/css-color/t421-rgb-hex-parsing-f.xht`
- `external/wpt/css/css-color/srgb-linear-003.html`
- `external/wpt/css/css-color/t424-hsl-parsing-f.xht`
- `external/wpt/css/css-color/border-right-color.xht`
- `external/wpt/css/css-color/lch-006.html`
- `external/wpt/css/css-color/prophoto-rgb-004.html`
- `external/wpt/css/css-color/t421-rgb-func-no-mixed-f.xht`
- `external/wpt/css/css-color/lab-006.html`
- `external/wpt/css/css-color/rgb-005.html`
- `external/wpt/css/css-color/deprecated-sameas-003.html`
- `external/wpt/css/css-color/oklab-002.html`
- `external/wpt/css/css-color/predefined-011.html`
- `external/wpt/css/css-color/color-mix-currentcolor-visited.html`
- `external/wpt/css/css-color/rec2020-gamma-006.html`
- `external/wpt/css/css-color/background-color-hsl-004.html`
- `external/wpt/css/css-color/oklch-l-over-1-2.html`
- `external/wpt/css/css-color/a98rgb-002.html`
- `external/wpt/css/css-color/composited-filters-under-opacity.html`
- `external/wpt/css/css-color/relative-currentcolor-a98rgb-01.html`
- `external/wpt/css/css-color/system-color-hightlights-vs-getSelection-001.html`
- `external/wpt/css/css-color/contrast-color-currentcolor-inherited.html`
- `external/wpt/css/css-color/system-color-hightlights-vs-getSelection-002.html`
- `external/wpt/css/css-color/t424-hsl-values-b-4.html`
- `external/wpt/css/css-color/xyz-d50-004.html`
- `external/wpt/css/css-color/prophoto-rgb-005.html`
- `external/wpt/css/css-color/color-mix-missing-components.html`
- `external/wpt/css/css-color/rgb-008.html`
- `external/wpt/css/css-color/t424-hsl-values-b-10.html`
- `external/wpt/css/css-color/rgb-007.html`
- `external/wpt/css/css-color/hex-004.html`
- `external/wpt/css/css-color/t31-color-text-a.xht`
- `external/wpt/css/css-color/t423-transparent-1-a.xht`
- `external/wpt/css/css-color/relative-currentcolor-oklab-01.html`
- `external/wpt/css/css-color/color-mix-variadic-invalidation.html`
- `external/wpt/css/css-color/color-mix-currentcolor-002.html`
- `external/wpt/css/css-color/rec2020-gamma-007.html`
- `external/wpt/css/css-color/oklch-l-almost-0.html`
- `external/wpt/css/css-color/relative-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/css/css-color/t424-hsl-values-b-11.html`
- `external/wpt/css/css-color/system-color-consistency.html`
- `external/wpt/css/css-color/hsl-005.html`
- `external/wpt/css/css-color/lch-008.html`
- `external/wpt/css/css-color/t421-rgb-hex3-expand-b.xht`
- `external/wpt/css/css-color/background-color-hsl-001.html`
- `external/wpt/css/css-color/predefined-008.html`
- `external/wpt/css/css-color/xyz-d65-003.html`
- `external/wpt/css/css-color/rec2020-gamma-005.html`
- `external/wpt/css/css-color/relative-currentcolor-rec2020-01.html`
- `external/wpt/css/css-color/display-p3-004.html`
- `external/wpt/css/css-color/deprecated-sameas-021.html`
- `external/wpt/css/css-color/lab-008.html`
- `external/wpt/css/css-color/hex-002.html`
- `external/wpt/css/css-color/rec2020-gamma-002.html`
- `external/wpt/css/css-color/deprecated-sameas-013.html`
- `external/wpt/css/css-color/color-mix-non-srgb-001.html`
- `external/wpt/css/css-color/oklch-007.html`
- `external/wpt/css/css-color/relative-currentcolor-oklch-01.html`
- `external/wpt/css/css-color/rgba-007.html`
- `external/wpt/css/css-color/background-color-rgb-002.html`
- `external/wpt/css/css-color/lab-l-over-100-2.html`
- `external/wpt/css/css-color/t421-rgb-func-pct-a.xht`
- `external/wpt/css/css-color/display-p3-003.html`
- `external/wpt/css/css-color/rec2020-gamma-008.html`
- `external/wpt/css/css-color/deprecated-sameas-016.html`
- `external/wpt/css/css-color/relative-currentcolor-rgb-02.html`
- `external/wpt/css/css-color/none-components-treated-as-zero.html`
- `external/wpt/css/css-color/rgba-008.html`
- `external/wpt/css/css-color/predefined-010.html`
- `external/wpt/css/css-color/hsl-004.html`
- `external/wpt/css/css-color/predefined-012.html`
- `external/wpt/css/css-color/nested-color-mix-with-currentcolor.html`
- `external/wpt/css/css-color/relative-currentcolor-hsl-02.html`
- `external/wpt/css/css-color/hsla-004.html`
- `external/wpt/css/css-color/xyz-d65-001.html`
- `external/wpt/css/css-color/light-dark-image-none-interpolation.html`
- `external/wpt/css/css-color/srgb-linear-001.html`
- `external/wpt/css/css-color/hsla-001.html`
- `external/wpt/css/css-color/oklab-004.html`
- `external/wpt/css/css-color/t31-color-currentColor-b.xht`
- `external/wpt/css/css-color/t32-opacity-offscreen-with-alpha-c.xht`
- `external/wpt/css/css-color/rec2020-gamma-003.html`
- `external/wpt/css/css-color/lch-005.html`
- `external/wpt/css/css-color/t422-rgba-a0.6-a.xht`
- `external/wpt/css/css-color/predefined-016.html`
- `external/wpt/css/css-color/t425-hsla-h-rotating-b.xht`
- `external/wpt/css/css-color/computed-color.html`
- `external/wpt/css/css-color/relative-color-with-system-color.html`
- `external/wpt/css/css-color/hsl-003.html`
- `external/wpt/css/css-color/oklch-004.html`
- `external/wpt/css/css-color/t44-currentcolor-background-b.xht`
- `external/wpt/css/css-color/display-p3-001.html`
- `external/wpt/css/css-color/light-dark-image.html`
- `external/wpt/css/css-color/hwb-004.html`
- `external/wpt/css/css-color/relative-currentcolor-xyzd50-01.html`
- `external/wpt/css/css-color/t424-hsl-values-b-6.html`
- `external/wpt/css/css-color/light-dark-currentcolor-in-color.html`
- `external/wpt/css/css-color/lch-003.html`
- `external/wpt/css/css-color/background-color-rgb-001.html`
- `external/wpt/css/css-color/light-dark-currentcolor.html`
- `external/wpt/css/css-color/xyz-d65-005.html`
- `external/wpt/css/css-color/deprecated-sameas-009.html`
- `external/wpt/css/css-color/rec2020-gamma-001.html`
- `external/wpt/css/css-color/oklab-008.html`
- `external/wpt/css/css-color/t424-hsl-values-b-1.html`
- `external/wpt/css/css-color/t422-rgba-values-meaning-b.xht`
- `external/wpt/css/css-color/lab-002.html`
- `external/wpt/css/css-color/display-p3-linear-004.html`
- `external/wpt/css/css-color/t425-hsla-basic-a.xht`
- `external/wpt/css/css-color/oklab-l-almost-1.html`
- `external/wpt/css/css-color/t421-rgb-hex6-a.xht`
- `external/wpt/css/css-color/t424-hsl-h-rotating-b.xht`
- `external/wpt/css/css-color/tagged-images-001.html`
- `external/wpt/css/css-color/system-color-compute.html`
- `external/wpt/css/css-color/t423-transparent-2-a.xht`
- `external/wpt/css/css-color/relative-currentcolor-displayp3-01.html`
- `external/wpt/css/css-color/tagged-images-004.html`
- `external/wpt/css/css-color/oklab-l-almost-0.html`
- `external/wpt/css/css-color/deprecated-sameas-001.html`
- `external/wpt/css/css-color/prophoto-rgb-001.html`
- `external/wpt/css/css-color/t422-rgba-func-pct-a.xht`
- `external/wpt/css/css-color/rec2020-gamma-010.html`
- `external/wpt/css/css-color/t422-rgba-func-whitespace-b.xht`
- `external/wpt/css/css-color/oklch-l-almost-1.html`
- `external/wpt/css/css-color/hsla-008.html`
- `external/wpt/css/css-color/a98rgb-003.html`
- `external/wpt/css/css-color/hsla-007.html`
- `external/wpt/css/css-color/currentcolor-002.html`
- `external/wpt/css/css-color/xyz-002.html`
- `external/wpt/css/css-color/hex-003.html`
- `external/wpt/css/css-color/deprecated-sameas-017.html`
- `external/wpt/css/css-color/deprecated-sameas-014.html`
- `external/wpt/css/css-color/currentcolor-004.html`
- `external/wpt/css/css-color/deprecated-sameas-004.html`
- `external/wpt/css/css-color/xyz-d50-003.html`
- `external/wpt/css/css-color/color-001.html`
- `external/wpt/css/css-color/color-mix-currentcolor-003.html`
- `external/wpt/css/css-color/lch-004.html`
- `external/wpt/css/css-color/contrast-color-style-query.html`
- `external/wpt/css/css-color/lch-007.html`
- `external/wpt/css/css-color/t425-hsla-values-b.xht`
- `external/wpt/css/css-color/t422-rgba-clamping-a1.0-b.xht`
- `external/wpt/css/css-color/untagged-images-001.html`
- `external/wpt/css/css-color/canvas-change-opacity.html`
- `external/wpt/css/css-color/t32-opacity-basic-0.0-a.xht`
- `external/wpt/css/css-color/lab-001.html`
- `external/wpt/css/css-color/display-p3-linear-003.html`
- `external/wpt/css/css-color/hwb-002.html`
- `external/wpt/css/css-color/oklch-003.html`
- `external/wpt/css/css-color/color-002.html`
- `external/wpt/css/css-color/light-dark-image-none.html`
- `external/wpt/css/css-color/color-mix-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/css/css-color/color-mix-currentcolor-nested-for-color-property.html`
- `external/wpt/css/css-color/prophoto-rgb-002.html`
- `external/wpt/css/css-color/rgb-003.html`
- `external/wpt/css/css-color/display-p3-linear-001.html`
- `external/wpt/css/css-color/lab-l-over-100-1.html`
- `external/wpt/css/css-color/rgba-004.html`
- `external/wpt/css/css-color/deprecated-sameas-008.html`
- `external/wpt/css/css-color/predefined-002.html`
- `external/wpt/css/css-color/rgb-001.html`
- `external/wpt/css/css-color/rgba-003.html`
- `external/wpt/css/css-color/hwb-005.html`
- `external/wpt/css/css-color/light-dark-basic.html`
- `external/wpt/css/css-color/t421-rgb-func-int-a.xht`
- `external/wpt/css/css-color/t424-hsl-values-b-12.html`
- `external/wpt/css/css-color/oklab-007.html`
- `external/wpt/css/css-color/t44-currentcolor-inherited-c.xht`
- `external/wpt/css/css-color/t425-hsla-parsing-f.xht`
- `external/wpt/css/css-color/lch-001.html`
- `external/wpt/css/css-color/lch-002.html`
- `external/wpt/css/css-color/display-p3-002.html`
- `external/wpt/css/css-color/inline-opacity-float-child.html`
- `external/wpt/css/css-color/t421-rgb-func-whitespace-b.xht`
- `external/wpt/css/css-color/display-p3-linear-005.html`
- `external/wpt/css/css-color/lab-005.html`
- `external/wpt/css/css-color/canvas-display-p3-gamut-mapping.html`
- `external/wpt/css/css-color/hsla-006.html`
- `external/wpt/css/css-color/predefined-005.html`
- `external/wpt/css/css-color/background-color-hsl-003.html`
- `external/wpt/css/css-color/rec2020-gamma-009.html`
- `external/wpt/css/css-color/rgba-005.html`
- `external/wpt/css/css-color/deprecated-sameas-022.html`
- `external/wpt/css/css-color/relative-currentcolor-prophoto-01.html`
- `external/wpt/css/css-color/hsl-008.html`
- `external/wpt/css/css-color/t421-rgb-hex3-a.xht`
- `external/wpt/css/css-color/deprecated-sameas-006.html`
- `external/wpt/css/css-color/t41-html4-keywords-a.xht`
- `external/wpt/css/css-color/color-003.html`
- `external/wpt/css/css-color/relative-currentcolor-rgb-01.html`
- `external/wpt/css/css-color/t424-hsl-values-b-7.html`
- `external/wpt/css/css-color/deprecated-sameas-012.html`
- `external/wpt/css/css-color/prophoto-rgb-003.html`
- `external/wpt/css/css-color/oklab-001.html`
- `external/wpt/css/css-color/color-mix-variadic-computed-integration.html`
- `external/wpt/css/css-color/lab-007.html`
- `external/wpt/css/css-color/deprecated-sameas-005.html`
- `external/wpt/css/css-color/named-001.html`
- `external/wpt/css/css-color/deprecated-sameas-015.html`
- `external/wpt/css/css-color/lab-003.html`
- `external/wpt/css/css-color/rgba-002.html`
- `external/wpt/css/css-color/hex-001.html`
- `external/wpt/css/css-color/border-bottom-color.xht`
- `external/wpt/css/css-color/color-initial-canvastext.html`
- `external/wpt/css/css-color/inheritance.html`
- `external/wpt/css/css-color/hsla-005.html`
- `external/wpt/css/css-color/display-p3-linear-002.html`
- `external/wpt/css/css-color/oklch-006.html`
- `external/wpt/css/css-color/hsl-clamp-negative-saturation.html`
- `external/wpt/css/css-color/a98rgb-001.html`
- `external/wpt/css/css-color/light-dark-inheritance.html`
- `external/wpt/css/css-color/currentcolor-001.html`
- `external/wpt/css/css-color/color-mix-basic-001.html`
- `external/wpt/css/css-color/t421-rgb-clip-outside-gamut-b.xht`
- `external/wpt/css/css-color/rgb-006.html`
- `external/wpt/css/css-color/predefined-007.html`
- `external/wpt/css/css-color/rec2020-004.html`
- `external/wpt/css/css-color/canvas-srgb-gamut-mapping.html`
- `external/wpt/css/css-color/tagged-images-003.html`
- `external/wpt/css/css-color/hwb-001.html`
- `external/wpt/css/css-color/t422-rgba-clamping-a0.0-b.xht`
- `external/wpt/css/css-color/relative-currentcolor-xyzd65-01.html`
- `external/wpt/css/css-color/hsl-001.html`
- `external/wpt/css/css-color/t32-opacity-basic-0.6-a.xht`
- `external/wpt/css/css-color/xyz-d65-004.html`
- `external/wpt/css/css-color/clip-opacity-out-of-flow.html`
- `external/wpt/css/css-color/oklab-l-over-1-2.html`
- `external/wpt/css/css-color/oklab-003.html`
- `external/wpt/css/css-color/hsl-007.html`
- `external/wpt/css/css-color/rgb-004.html`
- `external/wpt/css/css-color/t424-hsl-values-b-8.html`
- `external/wpt/css/css-color/t421-rgb-values-meaning-b.xht`
- `external/wpt/css/css-color/rec2020-gamma-004.html`
- `external/wpt/css/css-color/t422-rgba-a0.0-a.xht`
- `external/wpt/css/css-color/t424-hsl-values-b-13.html`
- `external/wpt/css/css-color/oklab-009.html`
- `external/wpt/css/css-color/color-mix-percents-02.html`
- `external/wpt/css/css-color/t422-rgba-func-int-a.xht`
- `external/wpt/css/css-color/hsla-003.html`
- `external/wpt/css/css-color/deprecated-sameas-020.html`
- `external/wpt/css/css-color/lch-l-over-100-1.html`
- `external/wpt/css/css-color/t422-rgba-clip-outside-device-gamut-b.xht`
- `external/wpt/css/css-color/border-top-color.xht`
- `external/wpt/css/css-color/deprecated-sameas-011.html`
- `external/wpt/css/css-color/t424-hsl-basic-a.xht`
- `external/wpt/css/css-color/rgba-006.html`
- `external/wpt/css/css-color/t43-svg-keywords-a.xht`
- `external/wpt/css/css-color/lch-l-over-100-2.html`
- `external/wpt/css/css-color/xyz-d50-002.html`
- `external/wpt/css/css-color/display-p3-linear-006.html`
- `external/wpt/css/css-color/relative-currentcolor-hwb-01.html`
- `external/wpt/css/css-color/t424-hsl-values-b-14.html`
- `external/wpt/css/css-color/tagged-images-002.html`
- `external/wpt/css/css-color/oklab-005.html`
- `external/wpt/css/css-color/relative-color-with-zoom.html`
- `external/wpt/css/css-color/deprecated-sameas-018.html`
- `external/wpt/css/css-color/hsl-006.html`
- `external/wpt/css/css-color/currentcolor-005.html`
- `external/wpt/css/css-color/xyz-d50-001.html`
- `external/wpt/css/css-color/xyz-001.html`
- `external/wpt/css/css-color/t32-opacity-clamping-1.0-b.xht`
- `external/wpt/css/css-color/rec2020-003.html`
- `external/wpt/css/css-color/relative-currentcolor-lab-01.html`
- `external/wpt/css/css-color/xyz-005.html`
- `external/wpt/css/css-color/relative-currentcolor-rec2020-02.html`
- `external/wpt/css/css-color/srgb-linear-004.html`
- `external/wpt/css/css-color/oklch-002.html`
- `external/wpt/css/css-color/deprecated-sameas-023.html`
- `external/wpt/css/css-color/t422-rgba-func-no-mixed-f.xht`
- `external/wpt/css/css-color/a98rgb-004.html`
- `external/wpt/css/css-color/t32-opacity-clamping-0.0-b.xht`
- `external/wpt/css/css-color/srgb-linear-002.html`
- `external/wpt/css/css-color/t32-opacity-zorder-c.xht`
- `external/wpt/css/css-color/predefined-006.html`
- `external/wpt/css/css-color/system-color-support.html`
- `external/wpt/css/css-color/contrast-color-001.html`
- `external/wpt/css/css-color/oklch-011.html`
- `external/wpt/css/css-color/color-svg-visited.html`
- `external/wpt/css/css-color/xyz-d65-002.html`
- `external/wpt/css/css-color/deprecated-sameas-019.html`
- `external/wpt/css/css-color/currentcolor-visited-fallback.html`
- `external/wpt/css/css-color/rec2020-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-3.html`
- `external/wpt/css/css-color/hsl-011.html`
- `external/wpt/css/css-color/t424-hsl-values-b-2.html`
- `external/wpt/css/css-color/opacity-overlapping-letters.html`
- `external/wpt/css/css-color/hsla-clamp-negative-saturation.html`
- `external/wpt/css/css-color/color-mix-percents-01.html`
- `external/wpt/css/css-color/t44-currentcolor-border-b.xht`
- `external/wpt/css/css-color/xyz-004.html`
- `external/wpt/css/css-color/t424-hsl-values-b-9.html`
- `external/wpt/css/css-color/deprecated-sameas-007.html`
- `external/wpt/css/css-color/t422-rgba-a1.0-a.xht`
- `external/wpt/css/css-color/oklab-l-over-1-1.html`
- `external/wpt/css/css-color/t32-opacity-basic-1.0-a.xht`
- `external/wpt/css/css-color/body-opacity-0-to-1-stacking-context.html`
- `external/wpt/css/css-color/xyz-d50-005.html`
- `external/wpt/css/css-color/hsla-002.html`
- `external/wpt/css/css-color/display-p3-006.html`
- `external/wpt/css/css-color/predefined-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-15.html`
- `external/wpt/css/css-color/rgba-001.html`
- `external/wpt/css/css-color/deprecated-sameas-010.html`
- `external/wpt/css/css-color/border-left-color.xht`
- `external/wpt/css/css-color/hsl-002.html`
- `external/wpt/css/css-color/rec2020-005.html`
- `external/wpt/css/css-color/display-p3-005.html`
- `external/wpt/css/css-color/oklch-005.html`
- `external/wpt/css/css-color/filters-under-will-change-opacity.html`
- `external/wpt/css/css-color/hwb-003.html`
- `external/wpt/css/css-color/lab-004.html`
- `external/wpt/css/css-color/t32-opacity-offscreen-b.xht`
- `external/wpt/css/css-color/xyz-003.html`
- `external/wpt/css/css-color/color-mix-currentcolor-parent-change.html`
- `external/wpt/css/css-color/background-color-hsl-002.html`
- `external/wpt/css/css-color/rec2020-002.html`
- `external/wpt/css/mediaqueries/style-media-attribute-change-in-iframe.html`
- `external/wpt/css/mediaqueries/nested-media-queries.html`
- `external/wpt/css/mediaqueries/relative-units-002.html`
- `external/wpt/css/mediaqueries/mq-calc-008.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-005.html`
- `external/wpt/css/mediaqueries/min-width-001.xht`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-dark.html`
- `external/wpt/css/mediaqueries/media-query-matches-in-iframe.html`
- `external/wpt/css/mediaqueries/mq-gamut-004.html`
- `external/wpt/css/mediaqueries/scripting-print-script.html`
- `external/wpt/css/mediaqueries/update-media-feature.html`
- `external/wpt/css/mediaqueries/aspect-ratio-005.html`
- `external/wpt/css/mediaqueries/preferences-reducedMotion.tentative.https.html`
- `external/wpt/css/mediaqueries/prefers-reduced-motion.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-light.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-003.html`
- `external/wpt/css/mediaqueries/resizable.tentative.html`
- `external/wpt/css/mediaqueries/mq-calc-resolution.html`
- `external/wpt/css/mediaqueries/mq-calc-006.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/mq-calc-004.html`
- `external/wpt/css/mediaqueries/mq-unknown-feature-custom-property.html`
- `external/wpt/css/mediaqueries/forced-colors.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-003.html`
- `external/wpt/css/mediaqueries/scripting.html`
- `external/wpt/css/mediaqueries/aspect-ratio-serialization.html`
- `external/wpt/css/mediaqueries/inverted-colors.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/mq-calc-002.html`
- `external/wpt/css/mediaqueries/mq-calc-007.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-002.html`
- `external/wpt/css/mediaqueries/preferences-colorScheme.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-negative-range-002.html`
- `external/wpt/css/mediaqueries/negation-001.html`
- `external/wpt/css/mediaqueries/overflow-media-features.html`
- `external/wpt/css/mediaqueries/mq-gamut-003.html`
- `external/wpt/css/mediaqueries/preferences-contrast.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-dynamic-empty-children.html`
- `external/wpt/css/mediaqueries/prefers-reduced-transparency.html`
- `external/wpt/css/mediaqueries/aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/mq-calc-005.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image.html`
- `external/wpt/css/mediaqueries/display-state.tentative.html`
- `external/wpt/css/mediaqueries/mq-case-insensitive-001.html`
- `external/wpt/css/mediaqueries/navigation-controls.tentative.html`
- `external/wpt/css/mediaqueries/aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/relative-units-003.html`
- `external/wpt/css/mediaqueries/relative-units-004.html`
- `external/wpt/css/mediaqueries/mq-escaped-serialization.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-006.html`
- `external/wpt/css/mediaqueries/relative-units-001.html`
- `external/wpt/css/mediaqueries/negation-002.html`
- `external/wpt/css/mediaqueries/mq-calc-003.html`
- `external/wpt/css/mediaqueries/mq-deprecated-001.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/at-custom-media-parsing.html`
- `external/wpt/css/mediaqueries/display-mode.tentative.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-006.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-002.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-004.html`
- `external/wpt/css/mediaqueries/prefers-bold-text.html`
- `external/wpt/css/mediaqueries/mq-range-001.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-as-image.html`
- `external/wpt/css/mediaqueries/preferences-reducedData.tentative.https.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal.html`
- `external/wpt/css/mediaqueries/at-custom-media-cssom.html`
- `external/wpt/css/mediaqueries/test_media_queries.html`
- `external/wpt/css/mediaqueries/relative-units-005.html`
- `external/wpt/css/mediaqueries/match-media-parsing.html`
- `external/wpt/css/mediaqueries/mq-calc-001.html`
- `external/wpt/css/mediaqueries/preferences-reducedTransparency.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-gamut-002.html`
- `external/wpt/css/mediaqueries/mq-gamut-005.html`
- `external/wpt/css/mediaqueries/scripting-print-noscript.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/display-mode.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-001.html`
- `external/wpt/css/mediaqueries/dynamic-range.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-001.html`
- `external/wpt/css/mediaqueries/mq-negative-range-001.html`
- `external/wpt/css/mediaqueries/min-width-tables-001.html`
- `external/wpt/css/mediaqueries/prefers-contrast.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-002.html`
- `external/wpt/css/mediaqueries/prefers-reduced-data.html`
- `external/wpt/css/mediaqueries/duplicate-media-stylesheet-crash.html`
- `external/wpt/css/mediaqueries/aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/mq-gamut-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-calc-negative.html`
- `external/wpt/css/mediaqueries/aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-004.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-001.html`
- `external/wpt/css/css-cascade/parsing/layer.html`
- `external/wpt/css/css-cascade/parsing/all-valid.html`
- `external/wpt/css/css-cascade/parsing/layer-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/supports-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/all-invalid.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=5`
- `external/wpt/css/css-cascade/all-prop-revert-visited.html`
- `external/wpt/css/css-cascade/scope-import-implicit.html`
- `external/wpt/css/css-cascade/scope-featureless.html`
- `external/wpt/css/css-cascade/important-vs-inline-001.html`
- `external/wpt/css/css-cascade/scope-import-scope-pseudo.html`
- `external/wpt/css/css-cascade/scope-specificity.html`
- `external/wpt/css/css-cascade/scope-declarations.html`
- `external/wpt/css/css-cascade/scope-cssom.html`
- `external/wpt/css/css-cascade/revert-layer-009.html`
- `external/wpt/css/css-cascade/layer-statement-before-import.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=0`
- `external/wpt/css/css-cascade/revert-rule-custom-property.html`
- `external/wpt/css/css-cascade/scope-implicit-004-print.xhtml`
- `external/wpt/css/css-cascade/import-conditions.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=1`
- `external/wpt/css/css-cascade/revert-rule-shadow.html`
- `external/wpt/css/css-cascade/revert-rule-cycle.tentative.html`
- `external/wpt/css/css-cascade/scope-implicit-sibling-mutations.html`
- `external/wpt/css/css-cascade/scope-shadow-host-outer-and-inner-scope.html`
- `external/wpt/css/css-cascade/scope-implicit.html`
- `external/wpt/css/css-cascade/layer-rules-cssom.html`
- `external/wpt/css/css-cascade/scope-import-scope-start.html`
- `external/wpt/css/css-cascade/scope-inner-pseudo-scope-crash.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=6`
- `external/wpt/css/css-cascade/all-prop-001.html`
- `external/wpt/css/css-cascade/presentational-hints-rollback.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=7`
- `external/wpt/css/css-cascade/revert-val-011.html`
- `external/wpt/css/css-cascade/scope-has-inner-crash.html`
- `external/wpt/css/css-cascade/presentational-hints-cascade.html`
- `external/wpt/css/css-cascade/scope-pseudo-element.html`
- `external/wpt/css/css-cascade/scope-style-sharing-001.html`
- `external/wpt/css/css-cascade/scope-import-inner-scope.html`
- `external/wpt/css/css-cascade/layer-statement-copy-crash.html`
- `external/wpt/css/css-cascade/all-prop-initial-color.html`
- `external/wpt/css/css-cascade/layer-counter-style-override.html`
- `external/wpt/css/css-cascade/scope-proximity.html`
- `external/wpt/css/css-cascade/scope-implicit-006-print.html`
- `external/wpt/css/css-cascade/layer-keyframes-override.html`
- `external/wpt/css/css-cascade/import-mime-type-quirks.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=5`
- `external/wpt/css/css-cascade/revert-layer-006.html`
- `external/wpt/css/css-cascade/revert-val-001.html`
- `external/wpt/css/css-cascade/layer-rule-invalid-name.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=3`
- `external/wpt/css/css-cascade/layer-media-toggle.html`
- `external/wpt/css/css-cascade/scope-implicit-005-print.html`
- `external/wpt/css/css-cascade/revert-layer-014.html`
- `external/wpt/css/css-cascade/unset-val-001.html`
- `external/wpt/css/css-cascade/important-vs-inline-003.html`
- `external/wpt/css/css-cascade/scope-implicit-001-print.html`
- `external/wpt/css/css-cascade/scope-slotted.html`
- `external/wpt/css/css-cascade/scope-ua-shadow-host.html`
- `external/wpt/css/css-cascade/scope-declaration-list-crash.html`
- `external/wpt/css/css-cascade/inherit-initial.html`
- `external/wpt/css/css-cascade/layer-namespace-sandwich-crash.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=3`
- `external/wpt/css/css-cascade/revert-val-004.html`
- `external/wpt/css/css-cascade/scope-nesting.html`
- `external/wpt/css/css-cascade/scope-visited.html`
- `external/wpt/css/css-cascade/scope-part.html`
- `external/wpt/css/css-cascade/unset-val-002.html`
- `external/wpt/css/css-cascade/initial-background-color.html`
- `external/wpt/css/css-cascade/inline-style-revert-layer-crash.html`
- `external/wpt/css/css-cascade/revert-val-010.html`
- `external/wpt/css/css-cascade/revert-layer-008.html`
- `external/wpt/css/css-cascade/scope-nested-declarations-invalidation-crash.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing.html`
- `external/wpt/css/css-cascade/all-prop-unset-visited.html`
- `external/wpt/css/css-cascade/revert-rule-layer.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse-at-property.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer.html`
- `external/wpt/css/css-cascade/scope-sheet-invalidation.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=4`
- `external/wpt/css/css-cascade/revert-layer-002.html`
- `external/wpt/css/css-cascade/revert-val-003.html`
- `external/wpt/css/css-cascade/tons-of-declarations-crash.html`
- `external/wpt/css/css-cascade/layer-media-query.html`
- `external/wpt/css/css-cascade/initial-color-background-001.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=6`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=1`
- `external/wpt/css/css-cascade/all-prop-initial-xml.html`
- `external/wpt/css/css-cascade/revert-layer-013.html`
- `external/wpt/css/css-cascade/layer-vs-inline-style.html`
- `external/wpt/css/css-cascade/scope-implicit-003-print.html`
- `external/wpt/css/css-cascade/revert-val-009.html`
- `external/wpt/css/css-cascade/revert-layer-007.html`
- `external/wpt/css/css-cascade/scope-starting-style.html`
- `external/wpt/css/css-cascade/scope-has-crash.html`
- `external/wpt/css/css-cascade/revert-layer-010.html`
- `external/wpt/css/css-cascade/scope-layer.html`
- `external/wpt/css/css-cascade/scope-deep.html`
- `external/wpt/css/css-cascade/scope-implicit-external.html`
- `external/wpt/css/css-cascade/at-scope-relative-syntax.html`
- `external/wpt/css/css-cascade/scope-media.html`
- `external/wpt/css/css-cascade/revert-layer-005.html`
- `external/wpt/css/css-cascade/layer-font-face-override.html`
- `external/wpt/css/css-cascade/unset-value-storage.html`
- `external/wpt/css/css-cascade/scope-import-scope-end.html`
- `external/wpt/css/css-cascade/layer-stylesheet-multi-adoption.html`
- `external/wpt/css/css-cascade/layer-import.html`
- `external/wpt/css/css-cascade/revert-rule-basic.html`
- `external/wpt/css/css-cascade/all-prop-002.html`
- `external/wpt/css/css-cascade/scope-pseudo-element-matching.html`
- `external/wpt/css/css-cascade/scope-insert-rule.html`
- `external/wpt/css/css-cascade/revert-val-008.html`
- `external/wpt/css/css-cascade/important-prop.html`
- `external/wpt/css/css-cascade/scope-implicit-crash-print.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing-important.html`
- `external/wpt/css/css-cascade/revert-val-007.html`
- `external/wpt/css/css-cascade/all-prop-unset-color.html`
- `external/wpt/css/css-cascade/scope-import-multiple.html`
- `external/wpt/css/css-cascade/scope-implicit-002-print.html`
- `external/wpt/css/css-cascade/revert-layer-001.html`
- `external/wpt/css/css-cascade/layer-basic.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=2`
- `external/wpt/css/css-cascade/scope-import-parent-pseudo.html`
- `external/wpt/css/css-cascade/layer-replaceSync-clears-stale.html`
- `external/wpt/css/css-cascade/all-prop-inherit-color.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=7`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=0`
- `external/wpt/css/css-cascade/layer-important.html`
- `external/wpt/css/css-cascade/revert-layer-003.html`
- `external/wpt/css/css-cascade/declaration-context.html`
- `external/wpt/css/css-cascade/revert-layer-015.html`
- `external/wpt/css/css-cascade/revert-val-005.html`
- `external/wpt/css/css-cascade/import-conditional-001.html`
- `external/wpt/css/css-cascade/revert-val-002.html`
- `external/wpt/css/css-cascade/revert-rule-important.html`
- `external/wpt/css/css-cascade/inline-style-background.html`
- `external/wpt/css/css-cascade/important-vs-inline-002.html`
- `external/wpt/css/css-cascade/duplicate-stylesheets.html`
- `external/wpt/css/css-cascade/scope-container.html`
- `external/wpt/css/css-cascade/revert-val-006.html`
- `external/wpt/css/css-cascade/scope-shadow-sharing.html`
- `external/wpt/css/css-cascade/revert-layer-011.html`
- `external/wpt/css/css-cascade/all-prop-initial-visited.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=2`
- `external/wpt/css/css-cascade/scope-visited-cssom.html`
- `external/wpt/css/css-cascade/scope-placeholder.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=4`
- `external/wpt/css/css-cascade/layer-order-invalidation-shadow-dom.html`
- `external/wpt/css/css-cascade/scope-rule-attr-with-colons.html`
- `external/wpt/css/css-cascade/revert-layer-012.html`
- `external/wpt/css/css-cascade/scope-implicit-constructed-document.html`
- `external/wpt/css/css-cascade/idlharness.html`
- `external/wpt/css/css-cascade/at-scope-parsing.html`
- `external/wpt/css/css-cascade/all-prop-revert-color.html`
- `external/wpt/css/css-cascade/layer-property-override.html`
- `external/wpt/css/css-cascade/scope-invalidation.html`
- `external/wpt/css/css-cascade/import-removal.html`
- `external/wpt/css/css-cascade/scope-evaluation.html`
- `external/wpt/css/css-cascade/scope-style-sharing-002.html`
- `external/wpt/css/css-cascade/scope-hover.html`
- `external/wpt/css/css-cascade/import-conditional-002.html`
- `external/wpt/css/css-cascade/layers-basic.html`
- `external/wpt/css/css-cascade/layer-cssom-insert-after-style.html`
- `external/wpt/css/css-cascade/scope-overlapping-has.html`
- `external/wpt/css/css-cascade/scope-name-defining-rules.html`
- `external/wpt/css/css-cascade/revert-layer-004.html`
- `external/wpt/css/css-cascade/scope-implicit-remove-sheet.html`
- `external/wpt/css/css-cascade/revert-rule-revert-layer.html`
- `external/wpt/css/css-cascade/scope-shadow.html`
- `external/wpt/css/css-cascade/scope-supports.html`
- `external/wpt/css/css-cascade/scope-focus.html`
- `external/wpt/css/css-cascade/layer-slotted-rule.html`
- `external/wpt/css/css-cascade/scope-start-mixed-case-type-selector.html`
- `external/wpt/mediacapture-streams/crashtests/enumerateDevices-after-discard-1.https.html`
- `external/wpt/mediacapture-streams/MediaStream-idl.https.html`
- `external/wpt/mediacapture-streams/GUM-unknownkey-option-param.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-persistent-permission.https.html`
- `external/wpt/mediacapture-streams/GUM-deny.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-applyConstraints.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices.https.html`
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-preload-none.https.html`
- `external/wpt/mediacapture-streams/enumerateDevices-with-navigation.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-init.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrackEvent-constructor.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-after-discard.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-getSupportedConstraints.https.html`
- `external/wpt/mediacapture-streams/idlharness.https.window.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-not-allowed-camera.https.html`
- `external/wpt/mediacapture-streams/BrowserCaptureMediaStreamTrack-cropTo.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-cross-agent-cluster.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getSettings-ended.https.html`
- `external/wpt/mediacapture-streams/historical.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getSettings.https.html`
- `external/wpt/mediacapture-streams/MediaStream-supported-by-permissions-policy.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getCapabilities.https.html`
- `external/wpt/mediacapture-streams/GUM-echoCancellation-boolean.https.html`
- `external/wpt/mediacapture-streams/parallel-capture-requests.https.html`
- `external/wpt/mediacapture-streams/MediaStream-removetrack.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-not-allowed-mic.https.html`
- `external/wpt/mediacapture-streams/GUM-non-applicable-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-firstframe.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-getUserMedia.https.html`
- `external/wpt/mediacapture-streams/MediaStream-clone.https.html`
- `external/wpt/mediacapture-streams/GUM-required-constraint-with-ideal-value.https.html`
- `external/wpt/mediacapture-streams/MediaStream-finished-add.https.html`
- `external/wpt/mediacapture-streams/MediaStream-gettrackid.https.html`
- `external/wpt/mediacapture-streams/GUM-empty-option-param.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-returned-objects.https.html`
- `external/wpt/mediacapture-streams/GUM-echoCancellation-remote-only.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-MediaElement-disabled-audio-is-silence.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-MediaElement-disabled-video-is-black.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-SecureContext.html`
- `external/wpt/mediacapture-streams/GUM-invalid-facing-mode.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-id.https.html`
- `external/wpt/mediacapture-streams/MediaStream-audio-only.https.html`
- `external/wpt/mediacapture-streams/BrowserCaptureMediaStreamTrack-restrictTo.https.html`
- `external/wpt/mediacapture-streams/GUM-trivial-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-to-shared-and-service-workers.https.html`
- `external/wpt/mediacapture-streams/MediaStream-default-permissions-policy.https.html`
- `external/wpt/mediacapture-streams/MediaStream-video-only.https.html`
- `external/wpt/mediacapture-streams/GUM-api.https.html`
- `external/wpt/mediacapture-streams/overconstrained_error.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getConstraints.https.html`
- `external/wpt/mediacapture-streams/GUM-optional-constraint.https.html`
- `external/wpt/mediacapture-streams/GUM-impossible-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaStream-id.https.html`
- `external/wpt/mediacapture-streams/MediaStream-add-audio-track.https.html`
- `external/wpt/intersection-observer/shadow-content.html`
- `external/wpt/intersection-observer/svg-transformed-rect-target.html`
- `external/wpt/intersection-observer/observer-without-js-reference.html`
- `external/wpt/intersection-observer/clip-path.html`
- `external/wpt/intersection-observer/display-contents.html`
- `external/wpt/intersection-observer/transformed-iframe-004-same-origin.html`
- `external/wpt/intersection-observer/containing-block.html`
- `external/wpt/intersection-observer/scroll-margin-dynamic.html`
- `external/wpt/intersection-observer/inline-with-block-child-client-rect.html`
- `external/wpt/intersection-observer/scroll-margin-not-contained.html`
- `external/wpt/intersection-observer/transformed-non-invertible-iframe-cross-origin-crash.sub.html`
- `external/wpt/intersection-observer/svg-viewbox.html`
- `external/wpt/intersection-observer/svg-clipped-rect-target.html`
- `external/wpt/intersection-observer/grow-height-and-scrolled.html`
- `external/wpt/intersection-observer/offset-iframe-cross-origin.html`
- `external/wpt/intersection-observer/root-margin-root-element.html`
- `external/wpt/intersection-observer/client-rect.html`
- `external/wpt/intersection-observer/v2/z-index-changes.html`
- `external/wpt/intersection-observer/v2/shared-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/fragmented-occluder.html`
- `external/wpt/intersection-observer/v2/first-line-occlusion.html`
- `external/wpt/intersection-observer/v2/nested-cross-origin.sub.html`
- `external/wpt/intersection-observer/v2/position-relative.html`
- `external/wpt/intersection-observer/v2/border-radius-shadow-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-flattened-preserve-3d-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-occlusion.html`
- `external/wpt/intersection-observer/v2/drop-shadow-filter-vertical-rl.html`
- `external/wpt/intersection-observer/v2/content-visibility-changes.html`
- `external/wpt/intersection-observer/v2/svg-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-overlap-inset-occlusion.html`
- `external/wpt/intersection-observer/v2/simple-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-shape-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-root-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/cross-origin-effects.sub.html`
- `external/wpt/intersection-observer/v2/inline-occlusion.html`
- `external/wpt/intersection-observer/v2/video-poster-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-foreign-object-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-group-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/border-shape-occlusion.html`
- `external/wpt/intersection-observer/v2/delay-test.html`
- `external/wpt/intersection-observer/v2/gap-decorations-negative-margin-occlusion.html`
- `external/wpt/intersection-observer/v2/position-absolute-overflow-visible-and-not-visible.html`
- `external/wpt/intersection-observer/v2/border-shape-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-occlusion-2.html`
- `external/wpt/intersection-observer/v2/simple-effects.html`
- `external/wpt/intersection-observer/v2/animated-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-interior-cap-inset-occlusion.html`
- `external/wpt/intersection-observer/v2/iframe-target.html`
- `external/wpt/intersection-observer/v2/text-shadow.html`
- `external/wpt/intersection-observer/v2/border-shape-dynamic-relevant-side-occlusion.html`
- `external/wpt/intersection-observer/v2/scaled-target.html`
- `external/wpt/intersection-observer/v2/border-radius-shadow-occlusion-replaced.html`
- `external/wpt/intersection-observer/v2/gap-decorations-dynamic-occlusion.html`
- `external/wpt/intersection-observer/v2/delay-without-track-visibility.html`
- `external/wpt/intersection-observer/v2/text-editor-occlusion.html`
- `external/wpt/intersection-observer/v2/blur-filter.html`
- `external/wpt/intersection-observer/v2/svg-drop-shadow-occlusion.html`
- `external/wpt/intersection-observer/v2/cross-origin-occlusion.sub.html`
- `external/wpt/intersection-observer/v2/animated-opacity.html`
- `external/wpt/intersection-observer/v2/simple-occlusion-svg-foreign-object.html`
- `external/wpt/intersection-observer/v2/svg-image-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/box-reflect.html`
- `external/wpt/intersection-observer/v2/box-shadow.html`
- `external/wpt/intersection-observer/v2/3d-transform-z-order-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-text-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-overflow-control-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-foreign-object-filter-occlusion.html`
- `external/wpt/intersection-observer/target-in-different-window.html`
- `external/wpt/intersection-observer/same-document-with-document-root.html`
- `external/wpt/intersection-observer/intersection-ratio-ib-split.html`
- `external/wpt/intersection-observer/display-none.html`
- `external/wpt/intersection-observer/scroll-and-root-margin.html`
- `external/wpt/intersection-observer/bounding-box.html`
- `external/wpt/intersection-observer/transformed-iframe-001-same-origin.html`
- `external/wpt/intersection-observer/edge-inclusive-intersection.html`
- `external/wpt/intersection-observer/multicol-2.html`
- `external/wpt/intersection-observer/fixed-position-scroll.html`
- `external/wpt/intersection-observer/root-margin-in-same-origin-iframe.html`
- `external/wpt/intersection-observer/observe-after-unobserve.html`
- `external/wpt/intersection-observer/rtl-clipped-root.html`
- `external/wpt/intersection-observer/transformed-iframe-002-same-origin.html`
- `external/wpt/intersection-observer/transformed-non-invertible-iframe-same-origin-crash.html`
- `external/wpt/intersection-observer/timestamp.html`
- `external/wpt/intersection-observer/transformed-iframe-003-same-origin.html`
- `external/wpt/intersection-observer/transform-animation.html`
- `external/wpt/intersection-observer/root-is-table-with-overflow-scroll.html`
- `external/wpt/intersection-observer/empty-root-margin.html`
- `external/wpt/intersection-observer/cross-origin-iframe.sub.html`
- `external/wpt/intersection-observer/inline-client-rect.html`
- `external/wpt/intersection-observer/scroll-margin-horizontal.html`
- `external/wpt/intersection-observer/isIntersecting-change-events.html`
- `external/wpt/intersection-observer/fixed-position-child-scroll.html`
- `external/wpt/intersection-observer/zero-area-element-hidden.html`
- `external/wpt/intersection-observer/multicol.html`
- `external/wpt/intersection-observer/root-margin-scroll-margin-units.html`
- `external/wpt/intersection-observer/same-document-zero-size-target.html`
- `external/wpt/intersection-observer/svg-target-changes-position.html`
- `external/wpt/intersection-observer/multiple-thresholds.html`
- `external/wpt/intersection-observer/reinsert-element.html`
- `external/wpt/intersection-observer/initial-observation-with-threshold.html`
- `external/wpt/intersection-observer/same-document-root.html`
- `external/wpt/intersection-observer/scroll-margin-no-intersect.html`
- `external/wpt/intersection-observer/animating.html`
- `external/wpt/intersection-observer/svg-overflow-clip-margin-iframe.sub.html`
- `external/wpt/intersection-observer/scroll-margin-nested.html`
- `external/wpt/intersection-observer/target-is-root.html`
- `external/wpt/intersection-observer/zero-area-element-visible.html`
- `external/wpt/intersection-observer/disconnect.html`
- `external/wpt/intersection-observer/svg-image.html`
- `external/wpt/intersection-observer/unclipped-root.html`
- `external/wpt/intersection-observer/scroll-margin-clip-path.html`
- `external/wpt/intersection-observer/observer-exceptions.html`
- `external/wpt/intersection-observer/idlharness.window.html`
- `external/wpt/intersection-observer/scroll-margin-nested-3.html`
- `external/wpt/intersection-observer/explicit-root-different-document.html`
- `external/wpt/intersection-observer/zoom-scaled-target.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds-in-iframe.html`
- `external/wpt/intersection-observer/slotted-target.html`
- `external/wpt/intersection-observer/svg-container-element.html`
- `external/wpt/intersection-observer/svg-group-target.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds.html`
- `external/wpt/intersection-observer/callback-cross-realm-report-exception.html`
- `external/wpt/intersection-observer/nested-cross-origin-iframe.sub.html`
- `external/wpt/intersection-observer/same-document-no-root.html`
- `external/wpt/intersection-observer/multiple-targets.html`
- `external/wpt/intersection-observer/target-in-detached-document.html`
- `external/wpt/intersection-observer/iframe-root-with-overflow-propagation.html`
- `external/wpt/intersection-observer/thresholds-frozen-array.html`
- `external/wpt/intersection-observer/transformed-iframe-002-cross-origin.html`
- `external/wpt/intersection-observer/scroll-margin-percent.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds-2.html`
- `external/wpt/intersection-observer/visibility-hidden.html`
- `external/wpt/intersection-observer/scroll-margin-non-scrolling-root.html`
- `external/wpt/intersection-observer/img-lazy-loading-not-blocked-by-img-outside-viewport.html`
- `external/wpt/intersection-observer/cross-origin-tall-iframe-rendering.sub.html`
- `external/wpt/intersection-observer/hidden-iframe-target-crash.html`
- `external/wpt/intersection-observer/iframe-no-root-with-wrapping-scroller.html`
- `external/wpt/intersection-observer/observer-attributes.html`
- `external/wpt/intersection-observer/svg-stroke-change.html`
- `external/wpt/intersection-observer/scroll-margin.html`
- `external/wpt/intersection-observer/root-margin.html`
- `external/wpt/intersection-observer/fixed-position-iframe-scroll.html`
- `external/wpt/intersection-observer/scroll-margin-4-val.html`
- `external/wpt/intersection-observer/iframe-no-root.html`
- `external/wpt/intersection-observer/text-target.html`
- `external/wpt/intersection-observer/remove-element.html`
- `external/wpt/intersection-observer/not-in-containing-block-chain.html`
- `external/wpt/intersection-observer/padding-clip.html`
- `external/wpt/intersection-observer/scroll-margin-zero.html`
- `external/wpt/intersection-observer/document-scrolling-element-root.html`
- `external/wpt/intersection-observer/svg-rect-target.html`
- `external/wpt/intersection-observer/cross-origin-tall-iframe.sub.html`
- `external/wpt/intersection-observer/root-margin-rounding.html`
- `external/wpt/intersection-observer/scroll-margin-iframe.html`
- `external/wpt/intersection-observer/root-vertical-rl.html`
- `external/wpt/intersection-observer/scroll-margin-nested-2.html`
- `external/wpt/intersection-observer/svg-intersection-with-fractional-bounds-2.html`
- `external/wpt/intersection-observer/observer-callback-arguments.html`
- `external/wpt/intersection-observer/cross-document-root.html`
- `external/wpt/intersection-observer/scroll-margin-with-border-outline.html`
- `external/wpt/intersection-observer/isIntersecting-threshold.html`
- `external/wpt/intersection-observer/svg-intersection-with-fractional-bounds.html`
- `external/wpt/intersection-observer/scroll-margin-explicit-root-nested-scroller.html`
- `external/wpt/intersection-observer/offset-iframe-same-origin.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `inspector-protocol/emulation/set-css-media-feature-override.js`
- `inspector-protocol/emulation/system-media-queries-developer-tools.js`
- `inspector-protocol/emulation/restore-emulated-media-on-disconnect.js`
- `fast/media/mq-js-media-forward-syntax.html`
- `fast/media/media-query-list-listener.html`
- `fast/media/mq-js-update-media.html`
- `fast/media/mq-compound-query-04.html`
- `fast/media/mq-min-constraint.html`
- `fast/media/mq-simple-query-05.html`
- `fast/media/mq-invalid-syntax-02.html`
- `fast/media/media-type-syntax-01.html`
- `fast/media/mq-append-delete.html`
- `fast/media/mq-grid-01.html`
- `fast/media/mq-max-pixel-ratio.html`
- `fast/media/mq-orientation.html`
- `fast/media/media-descriptor-syntax-04.html`
- `fast/media/update-media-query-css-parser.html`
- `fast/media/mq-js-stylesheet-media-04.html`
- `fast/media/mq-min-pixel-ratio.html`
- `fast/media/matchmedium-query-api.html`
- `fast/media/mq-relative-constraints-06.html`
- `fast/media/mq-compound-query-02.html`
- `fast/media/color-does-not-include-alpha.html`
- `fast/media/media-type-syntax-02.html`
- `fast/media/mq-invalid-media-feature-03.html`
- `fast/media/mq-simple-query-04.html`
- `fast/media/mq-invalid-media-type.html`
- `fast/media/mq-display-mode-fullscreen.html`
- `fast/media/media-query-list-missing-arguments.html`
- `fast/media/media-feature-monochrome.html`
- `fast/media/mq-width-on-zoom.html`
- `fast/media/mq-relative-constraints-05.html`
- `fast/media/mq-invalid-media-feature-04.html`
- `fast/media/mq-relative-constraints-02.html`
- `fast/media/mq-simple-neg-query-03.html`
- `fast/media/media-query-invalid-value.html`
- `fast/media/mq-grid-02.html`
- `fast/media/mq-scan-01.html`
- `fast/media/mq-invalid-media-feature-02.html`
- `fast/media/monochrome.html`
- `fast/media/mq-hover.html`
- `fast/media/mq-transform-02.html`
- `fast/media/mq-pixel-ratio.html`
- `fast/media/lifetime.html`
- `fast/media/media-query-overflow-value.html`
- `fast/media/mq-pointer.html`
- `fast/media/mq-display-mode.html`
- `fast/media/media-query-list-detached-document.html`
- `fast/media/mq-js-media-except-02.html`
- `fast/media/mq-simple-neg-query-02.html`
- `fast/media/mq-js-stylesheet-media-01.html`
- `fast/media/mq-width-absolute-01.html`
- `fast/media/mq-compound-query-05.html`
- `fast/media/mq-width-absolute-04.html`
- `fast/media/invalid-lengths.html`
- `fast/media/viewport-media-query-synchronous.html`
- `fast/media/mq-color-gamut-api.html`
- `fast/media/media-query-list-dom-events.html`
- `fast/media/mq-simple-query-03.html`
- `fast/media/media-query-list-syntax.html`
- `fast/media/mq-invalid-syntax-04.html`
- `fast/media/mq-simple-neg-query-05.html`
- `fast/media/mq-simple-query-02.html`
- `fast/media/mq-color-index-01.html`
- `fast/media/mq-invalid-syntax-01.html`
- `fast/media/import-media-01.html`
- `fast/media/mq-width-pagezoom.html`
- `fast/media/mq-js-media-except-03.html`
- `fast/media/media-query-listener-gc.html`
- `fast/media/mq-aspect-ratio-overflow.html`
- `fast/media/media-element-move-to-new-document-crash.html`
- `fast/media/mq-relative-constraints-09.html`
- `fast/media/mq-js-stylesheet-media-02.html`
- `fast/media/mq-invalid-syntax-05.html`
- `fast/media/mq-invalid-syntax-03.html`
- `fast/media/mq-compound-query-01.html`
- `fast/media/media-descriptor-syntax-03.html`
- `fast/media/mq-relative-constraints-08.html`
- `fast/media/resolution-change-on-page-zoom.html`
- `fast/media/mq-simple-neg-query-01.html`
- `fast/media/media-descriptor-syntax-01.html`
- `fast/media/mq-simple-neg-query-04.html`
- `fast/media/mq-aspect-ratio.html`
- `fast/media/implicit-media-all.html`
- `fast/media/media-query-list-01.html`
- `fast/media/media-svg-crash.html`
- `fast/media/mq-js-stylesheet-media-03.html`
- `fast/media/print-restores-previous-mediatype.html`
- `fast/media/mq-relative-constraints-07.html`
- `fast/media/mq-scan-02.html`
- `fast/media/mq-size-include-scrollbars.html`
- `fast/media/media-query-list-callback.html`
- `fast/media/mq-valueless.html`
- `fast/media/mq-with-screen-size-in-physical-pixels-quirk.html`
- `fast/media/viewport-media-query.html`
- `fast/media/media-query-and.html`
- `fast/media/mq-relative-constraints-10.html`
- `fast/media/mq-resolution-pagezoom.html`
- `fast/media/media-descriptor-syntax-05.html`
- `fast/media/mq-viewport-units.html`
- `fast/media/media-descriptor-syntax-02.html`
- `fast/media/mq-resolution.html`
- `fast/media/mq-simple-query-01.html`
- `fast/media/content-visibility-video-insert-crash.html`
- `fast/media/mq-js-media-except-01.html`
- `fast/media/mq-invalid-media-feature-01.html`
- `fast/media/mq-parsing.html`
- `fast/media/mq-relative-constraints-03.html`
- `fast/media/mq-color-index-02.html`
- `fast/media/readystate-update-in-detached-context.html`
- `fast/media/move-video-to-new-document-crash.html`
- `fast/media/mq-unknown-ident-values.html`
- `fast/media/mq-width-absolute-02.html`
- `fast/media/media-descriptor-syntax-06.html`
- `fast/media/HTMLMediaElement-construction-in-detached-document.html`
- `fast/media/mq-resolution-dpi-dpcm-warning.html`
- `fast/media/mq-width-absolute-03.html`
- `fast/media/mq-pixel-ratio-print.html`
- `fast/media/media-query-list-listener-ordering.html`
- `fast/media/empty-media-rule.html`
- `fast/media/mq-compound-query-03.html`
- `fast/media/mq-relative-constraints-04.html`

</details>

### Security review: Passed

- One new bit goes from the browser to the renderer: page_is_captured in WebPreferences.
- Nothing new goes from the renderer to the browser, and there is no new parsing of binary data.
- A compromised renderer would learn that its tab is captured.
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
- Limitations: a page with frames in several renderer processes has one delivery state per process, so its out-of-process frames can learn of a change at a different moment than the main frame.
- Second independent review (one delay per page, keyboard, accessibility preferences): ok.
- No memory-safety, lifetime or lifecycle problems: delayed deliveries hold only weak references, and restyling runs from tasks or IPC handlers, never inside style or layout.
- Cross-origin frames without virtual-keyboard-state see only their own keyboard state, and a script-opened window takes only its opener page's delivered values.
- Residual privacy risk: the delay is per page and per renderer process, so a fresh cross-site iframe or window in another process, or a cross-site self-navigation, starts from the actual value; several windows in one process also narrow the delay.
- Third independent review (painted styles and capture signal): the review by reading found one failed debug check and three places where a page could have noticed a capture (occlusion in IntersectionObserver, performance entries, animations on the compositor).
- All are fixed.

Ran 2027-01-01 05:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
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

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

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
