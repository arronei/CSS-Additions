# Moon phase, season, and holiday media queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

233/245 proposal tests; web_tests: 6 tests ran as expected, 1 didn't: New failures: wpt_internal/astronomy-holiday-media-queries/edge-cases.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

14 tests: 8 passed, 1 skipped, 5 failed.

#### Didn't pass or didn't run

- `astronomy-holiday-media-queries/tests/holiday-function.html`: **failed** (31/33 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  holiday() gives the result of the media condition that is its rule
  assert_true: precondition: (date = &quot;--01-01&quot;) is known (Date and Time Media Queries) expected true got false
  FAIL  holiday() uses the ISO calendar inside calendar(), and doesn&#39;t change the calendar of the rest of the condition
  assert_equals: calendar(hebrew, not holiday(new-years-day)) expected true but got false</pre>

  </details>
- `astronomy-holiday-media-queries/tests/media-rules.html`: **failed** (28/30 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  @media rules know valid queries: in conditions
  assert_true: calendar(chinese, (moon-phase: new-moon)) is known expected true got false
  FAIL  @media rules combine the queries with and, or, not, and other features
  assert_equals: @media calendar(hebrew, (season) and (moon-phase)) expected true but got false</pre>

  </details>
- `astronomy-holiday-media-queries/tests/moon-phase-and-season-dates.html`: **failed** (2/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  moon-phase and season are the same inside calendar()
  assert_equals: one value of moon-phase matches; matching:  expected 1 but got 0</pre>

  </details>
- `astronomy-holiday-media-queries/tests/parsing.html`: **failed** (164/171 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  calendar(hebrew, (season: winter)) is known
  assert_true: expected true got false
  FAIL  calendar(chinese, (moon-phase: new-moon)) is known
  assert_true: expected true got false
  FAIL  calendar(hebrew, holiday(us, thanksgiving)) is known
  assert_true: expected true got false
  FAIL  calendar(hebrew, (month: M03) and holiday(hanukkah)) is known
  assert_true: expected true got false
  FAIL  (moon-phase) is always true in a boolean context, and one of its values always matches
  assert_equals: calendar(hebrew, (moon-phase)): the feature has &quot;a value at all times&quot;, so it is always true in a boolean context (#media-features) expected true but got false
  FAIL  (season) is always true in a boolean context, and one of its values always matches
  assert_equals: calendar(hebrew, (season)): the feature has &quot;a value at all times&quot;, so it is always true in a boolean context (#media-features) expected true but got false
  FAIL  queries serialize to valid queries
  assert_true: precondition: calendar(hebrew, (season: winter)) is known expected true got false</pre>

  </details>
- `wpt_internal/astronomy-holiday-media-queries/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the features combine with the date features
    assert_true: season and holiday() in one list expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/astronomy-holiday-media-queries/clock-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>8 passed</summary>

- `astronomy-holiday-media-queries/tests/moon-phase-and-season.html` (4/4 subtests)
- `astronomy-holiday-media-queries/tests/reduced-clock.html` (4/4 subtests)
- `wpt_internal/astronomy-holiday-media-queries/media-rules.html`
- `wpt_internal/astronomy-holiday-media-queries/moon-phase-and-season.html`
- `wpt_internal/astronomy-holiday-media-queries/reduced-clock.html`
- `wpt_internal/astronomy-holiday-media-queries/parsing.html`
- `wpt_internal/astronomy-holiday-media-queries/moon-phase-and-season-dates.html`
- `wpt_internal/astronomy-holiday-media-queries/holiday-function.html`

</details>

### Memory safety: Not passed

282 tests ran as expected, 4 didn't: 3 of them also fail without the feature. New failures: wpt_internal/astronomy-holiday-media-queries/edge-cases.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

288 tests: 279 passed, 2 skipped, 3 expected failures, 3 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/astronomy-holiday-media-queries/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the features combine with the date features
    assert_true: season and holiday() in one list expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `inspector-protocol/emulation/set-date-media-query-instant.js`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Tests Emulation.setDateMediaQueryInstant.
  Before: (date &gt;= &quot;2030-01-01T00:00Z&quot;) false
  Emulated: (date &gt;= &quot;2030-01-01T00:00Z&quot;) true
  Emulated: (date = &quot;2031-06-15T12:00:30Z&quot;) true
  Emulated: (date &gt; &quot;2031-06-15T12:00:30Z&quot;) false
  Later: (date = &quot;2031-06-15T12:00:30Z&quot;) true
  Frame: (date = &quot;2031-06-15T12:00:30Z&quot;) true
  Date.now() before 2030: true
  Invalid 2031-06-15: -32602
  Invalid 2031-06-15T12:00: -32602
  Invalid nope: -32602
  Still emulated: (date = &quot;2031-06-15T12:00:30Z&quot;) true
  Removed: (date &gt;= &quot;2030-01-01T00:00Z&quot;) false
  Removed: (date = &quot;2031-06-15T12:00:30Z&quot;) false
  2027-02-06T12:00Z: calendar(chinese, (month: M01) and (day = 1)) true</pre>

  </details>
- `inspector-protocol/emulation/astronomy-holiday-media-queries.js`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Tests moon-phase, season and holiday() on chosen dates and time zones.
  2027-02-06 in Asia/Shanghai:
    holiday(lunar-new-year): true
    holiday(mid-autumn-festival): false
  2027-02-07 in Asia/Shanghai:
    holiday(lunar-new-year): false
    holiday(mid-autumn-festival): false
  2030-02-02 in Asia/Shanghai:
    holiday(lunar-new-year): false
    holiday(mid-autumn-festival): false
  2030-02-03 in Asia/Shanghai:
    holiday(lunar-new-year): true
    holiday(mid-autumn-festival): false
  2026-09-25 in Asia/Shanghai:
    holiday(lunar-new-year): false</pre>

  </details>
- `fast/media/media-svg-crash.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS - SVG image with media type does not crash.</pre>

  </details>
- `external/wpt/css/mediaqueries/at-custom-media-basic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210B0E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/mediaqueries/mq-non-matching-lazy-load.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Ensure browser renders the page without waiting for non matching @import style
    assert_less_than: expected a number less than 1000 but got 1021.0999999046326
  Harness: the test ran to completion.</pre>

  </details>
- `fast/media/mq-color-gamut-picture.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot set properties of null (setting &#39;innerHTML&#39;)</pre>

  </details>
- `wpt_internal/astronomy-holiday-media-queries/clock-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/mediaqueries/viewport-script-dynamic.html`: **skipped**. Chromium's NeverFixTests skips it: Tests that require support for `<meta name="viewport">` (`crbug.com/1343368 external/wpt/css/mediaqueries/viewport-script-dynamic.html [ Skip ]`)

<details markdown="1"><summary>279 passed</summary>

- `wpt_internal/astronomy-holiday-media-queries/holiday-function.html`
- `wpt_internal/astronomy-holiday-media-queries/media-rules.html`
- `wpt_internal/astronomy-holiday-media-queries/moon-phase-and-season-dates.html`
- `wpt_internal/astronomy-holiday-media-queries/parsing.html`
- `wpt_internal/astronomy-holiday-media-queries/moon-phase-and-season.html`
- `wpt_internal/astronomy-holiday-media-queries/reduced-clock.html`
- `external/wpt/css/mediaqueries/display-state.tentative.html`
- `external/wpt/css/mediaqueries/prefers-bold-text.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/preferences-reducedTransparency.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-003.html`
- `external/wpt/css/mediaqueries/preferences-contrast.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-gamut-005.html`
- `external/wpt/css/mediaqueries/mq-calc-003.html`
- `external/wpt/css/mediaqueries/nested-media-queries.html`
- `external/wpt/css/mediaqueries/aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/mq-gamut-004.html`
- `external/wpt/css/mediaqueries/dynamic-range.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-as-image.html`
- `external/wpt/css/mediaqueries/mq-calc-004.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-004.html`
- `external/wpt/css/mediaqueries/relative-units-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-calc-negative.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-dark.html`
- `external/wpt/css/mediaqueries/negation-002.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-002.html`
- `external/wpt/css/mediaqueries/mq-dynamic-empty-children.html`
- `external/wpt/css/mediaqueries/overflow-media-features.html`
- `external/wpt/css/mediaqueries/duplicate-media-stylesheet-crash.html`
- `external/wpt/css/mediaqueries/scripting-print-script.html`
- `external/wpt/css/mediaqueries/mq-gamut-002.html`
- `external/wpt/css/mediaqueries/prefers-reduced-transparency.html`
- `external/wpt/css/mediaqueries/mq-case-insensitive-001.html`
- `external/wpt/css/mediaqueries/preferences-reducedMotion.tentative.https.html`
- `external/wpt/css/mediaqueries/scripting.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-005.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-light.html`
- `external/wpt/css/mediaqueries/mq-calc-resolution.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-002.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-002.html`
- `external/wpt/css/mediaqueries/at-custom-media-parsing.html`
- `external/wpt/css/mediaqueries/aspect-ratio-001.html`
- `external/wpt/css/mediaqueries/relative-units-001.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/resizable.tentative.html`
- `external/wpt/css/mediaqueries/min-width-tables-001.html`
- `external/wpt/css/mediaqueries/mq-calc-001.html`
- `external/wpt/css/mediaqueries/at-custom-media-cssom.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-001.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/display-mode.tentative.html`
- `external/wpt/css/mediaqueries/style-media-attribute-change-in-iframe.html`
- `external/wpt/css/mediaqueries/prefers-reduced-motion.html`
- `external/wpt/css/mediaqueries/mq-escaped-serialization.html`
- `external/wpt/css/mediaqueries/inverted-colors.html`
- `external/wpt/css/mediaqueries/aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/mq-calc-002.html`
- `external/wpt/css/mediaqueries/update-media-feature.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-006.html`
- `external/wpt/css/mediaqueries/aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/forced-colors.html`
- `external/wpt/css/mediaqueries/mq-calc-007.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-004.html`
- `external/wpt/css/mediaqueries/mq-calc-006.html`
- `external/wpt/css/mediaqueries/mq-unknown-feature-custom-property.html`
- `external/wpt/css/mediaqueries/mq-calc-005.html`
- `external/wpt/css/mediaqueries/min-width-001.xht`
- `external/wpt/css/mediaqueries/prefers-reduced-data.html`
- `external/wpt/css/mediaqueries/mq-range-001.html`
- `external/wpt/css/mediaqueries/prefers-contrast.html`
- `external/wpt/css/mediaqueries/test_media_queries.html`
- `external/wpt/css/mediaqueries/mq-gamut-003.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-006.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme.html`
- `external/wpt/css/mediaqueries/mq-negative-range-001.html`
- `external/wpt/css/mediaqueries/display-mode.html`
- `external/wpt/css/mediaqueries/negation-001.html`
- `external/wpt/css/mediaqueries/media-query-matches-in-iframe.html`
- `external/wpt/css/mediaqueries/preferences-colorScheme.tentative.https.html`
- `external/wpt/css/mediaqueries/preferences-reducedData.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-serialization.html`
- `external/wpt/css/mediaqueries/mq-gamut-001.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-005.html`
- `external/wpt/css/mediaqueries/relative-units-003.html`
- `external/wpt/css/mediaqueries/mq-negative-range-002.html`
- `external/wpt/css/mediaqueries/relative-units-002.html`
- `external/wpt/css/mediaqueries/scripting-print-noscript.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/relative-units-004.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-003.html`
- `external/wpt/css/mediaqueries/mq-calc-008.html`
- `external/wpt/css/mediaqueries/navigation-controls.tentative.html`
- `external/wpt/css/mediaqueries/mq-deprecated-001.html`
- `external/wpt/css/mediaqueries/match-media-parsing.html`
- `external/wpt/css/mediaqueries/aspect-ratio-005.html`
- `inspector-protocol/emulation/idle_detection/idle-emulation-tests.js`
- `inspector-protocol/emulation/device-emulation-device-posture.js`
- `inspector-protocol/emulation/device-emulation-save-data.js`
- `inspector-protocol/emulation/device-emulation-insets.js`
- `inspector-protocol/emulation/set-scrollbars-hidden.js`
- `inspector-protocol/emulation/set-small-viewport-height-difference-override.js`
- `inspector-protocol/emulation/device-emulation-text-size-adjust-two-pages.js`
- `inspector-protocol/emulation/set-device-metrics-override-invalid-scale.js`
- `inspector-protocol/emulation/set-device-metrics-override-scrollbar-type.js`
- `inspector-protocol/emulation/set-initial-virtual-time.js`
- `inspector-protocol/emulation/set-device-metrics-override-text-layout-mode.js`
- `inspector-protocol/emulation/device-emulation-controls.js`
- `inspector-protocol/emulation/set-safe-area-insets-override.js`
- `inspector-protocol/emulation/device-metrics-override-cleared-on-disconnect.js`
- `inspector-protocol/emulation/performance-return-real-time.js`
- `inspector-protocol/emulation/set-css-media-feature-override.js`
- `inspector-protocol/emulation/device-emulation-dw-2x.js`
- `inspector-protocol/emulation/set-navigator-platform.js`
- `inspector-protocol/emulation/device-emulation-viewport-segments.js`
- `inspector-protocol/emulation/device-scale-not-persistant.js`
- `inspector-protocol/emulation/device-emulation-partial.js`
- `inspector-protocol/emulation/capture-screenshot-and-touch-emulation.js`
- `inspector-protocol/emulation/set-device-metrics-override-viewport-meta.js`
- `inspector-protocol/emulation/device-emulation-cpu-throttling-multiple.js`
- `inspector-protocol/emulation/device-emulation-none-2x.js`
- `inspector-protocol/emulation/set-invalid-timezone-override.js`
- `inspector-protocol/emulation/capture-screenshot-and-auto-dark-mode.js`
- `inspector-protocol/emulation/touch-emulation.js`
- `inspector-protocol/emulation/capture-screenshot-and-text-size-adjust.js`
- `inspector-protocol/emulation/device-emulation-980-2x.js`
- `inspector-protocol/emulation/set-force-dark-mode.js`
- `inspector-protocol/emulation/device-emulation-none.js`
- `inspector-protocol/emulation/set-document-cookie-disabled.js`
- `inspector-protocol/emulation/set-timezone-override.js`
- `inspector-protocol/emulation/device-emulation-desktop.js`
- `inspector-protocol/emulation/device-emulation-restore.js`
- `inspector-protocol/emulation/set-automation-override.js`
- `inspector-protocol/emulation/device-emulation-cpu-performance.js`
- `inspector-protocol/emulation/set-small-viewport-height-difference-override-negative.js`
- `inspector-protocol/emulation/device-emulation-320-only-viewport.js`
- `inspector-protocol/emulation/device-emulation-initial-scale.js`
- `inspector-protocol/emulation/device-emulation-dw.js`
- `inspector-protocol/emulation/device-emulation-multiclient.js`
- `inspector-protocol/emulation/device-emulation-no-size.js`
- `inspector-protocol/emulation/device-emulation-small.js`
- `inspector-protocol/emulation/device-emulation-320-2x.js`
- `inspector-protocol/emulation/screen-orientation-lock-emulation-event-opt-in.js`
- `inspector-protocol/emulation/emulation-device-override.js`
- `inspector-protocol/emulation/set-emulated-os-text-scale.js`
- `inspector-protocol/emulation/device-emulation-320.js`
- `inspector-protocol/emulation/device-emulation-980.js`
- `inspector-protocol/emulation/system-media-queries-developer-tools.js`
- `inspector-protocol/emulation/device-emulation-hardware-concurrency.js`
- `inspector-protocol/emulation/set-vision-deficiency.js`
- `inspector-protocol/emulation/set-device-metrics-override-and-visible-size-bounds.js`
- `inspector-protocol/emulation/device-override-intersection-observer.js`
- `inspector-protocol/emulation/device-emulation-980-only-viewport.js`
- `inspector-protocol/emulation/device-emulation-small-dw.js`
- `inspector-protocol/emulation/device-emulation-text-size-adjust.js`
- `inspector-protocol/emulation/set-geolocation-override.js`
- `inspector-protocol/emulation/restore-emulated-media-on-disconnect.js`
- `fast/media/media-type-syntax-01.html`
- `fast/media/media-descriptor-syntax-01.html`
- `fast/media/mq-simple-query-02.html`
- `fast/media/media-query-list-listener-ordering.html`
- `fast/media/mq-resolution-pagezoom.html`
- `fast/media/media-descriptor-syntax-04.html`
- `fast/media/mq-relative-constraints-10.html`
- `fast/media/mq-pointer.html`
- `fast/media/mq-min-pixel-ratio.html`
- `fast/media/mq-aspect-ratio-overflow.html`
- `fast/media/mq-width-pagezoom.html`
- `fast/media/mq-invalid-syntax-03.html`
- `fast/media/mq-width-absolute-03.html`
- `fast/media/mq-relative-constraints-06.html`
- `fast/media/media-descriptor-syntax-05.html`
- `fast/media/mq-compound-query-03.html`
- `fast/media/mq-js-stylesheet-media-01.html`
- `fast/media/mq-simple-neg-query-04.html`
- `fast/media/mq-simple-query-04.html`
- `fast/media/mq-append-delete.html`
- `fast/media/mq-parsing.html`
- `fast/media/mq-invalid-syntax-02.html`
- `fast/media/mq-simple-query-01.html`
- `fast/media/mq-size-include-scrollbars.html`
- `fast/media/viewport-media-query-synchronous.html`
- `fast/media/mq-relative-constraints-07.html`
- `fast/media/mq-relative-constraints-08.html`
- `fast/media/mq-pixel-ratio.html`
- `fast/media/media-query-invalid-value.html`
- `fast/media/mq-js-media-except-01.html`
- `fast/media/mq-viewport-units.html`
- `fast/media/mq-compound-query-02.html`
- `fast/media/matchmedium-query-api.html`
- `fast/media/mq-color-index-01.html`
- `fast/media/invalid-lengths.html`
- `fast/media/mq-js-update-media.html`
- `fast/media/import-media-01.html`
- `fast/media/mq-invalid-media-feature-04.html`
- `fast/media/mq-simple-neg-query-02.html`
- `fast/media/mq-min-constraint.html`
- `fast/media/implicit-media-all.html`
- `fast/media/content-visibility-video-insert-crash.html`
- `fast/media/update-media-query-css-parser.html`
- `fast/media/HTMLMediaElement-construction-in-detached-document.html`
- `fast/media/mq-width-absolute-01.html`
- `fast/media/move-video-to-new-document-crash.html`
- `fast/media/media-element-move-to-new-document-crash.html`
- `fast/media/readystate-update-in-detached-context.html`
- `fast/media/color-does-not-include-alpha.html`
- `fast/media/mq-invalid-media-type.html`
- `fast/media/mq-scan-01.html`
- `fast/media/mq-relative-constraints-04.html`
- `fast/media/mq-color-gamut-api.html`
- `fast/media/mq-simple-query-03.html`
- `fast/media/mq-unknown-ident-values.html`
- `fast/media/mq-max-pixel-ratio.html`
- `fast/media/media-descriptor-syntax-02.html`
- `fast/media/mq-color-index-02.html`
- `fast/media/media-query-listener-gc.html`
- `fast/media/mq-grid-01.html`
- `fast/media/mq-relative-constraints-09.html`
- `fast/media/mq-transform-02.html`
- `fast/media/mq-invalid-syntax-04.html`
- `fast/media/mq-compound-query-01.html`
- `fast/media/mq-orientation.html`
- `fast/media/mq-valueless.html`
- `fast/media/viewport-media-query.html`
- `fast/media/media-query-overflow-value.html`
- `fast/media/mq-invalid-media-feature-03.html`
- `fast/media/mq-simple-neg-query-05.html`
- `fast/media/mq-grid-02.html`
- `fast/media/mq-width-absolute-02.html`
- `fast/media/media-query-list-dom-events.html`
- `fast/media/mq-js-media-forward-syntax.html`
- `fast/media/mq-js-stylesheet-media-03.html`
- `fast/media/empty-media-rule.html`
- `fast/media/media-query-list-missing-arguments.html`
- `fast/media/mq-resolution.html`
- `fast/media/media-query-list-listener.html`
- `fast/media/resolution-change-on-page-zoom.html`
- `fast/media/mq-js-media-except-03.html`
- `fast/media/mq-invalid-media-feature-01.html`
- `fast/media/media-query-list-01.html`
- `fast/media/mq-display-mode.html`
- `fast/media/lifetime.html`
- `fast/media/mq-width-absolute-04.html`
- `fast/media/mq-with-screen-size-in-physical-pixels-quirk.html`
- `fast/media/mq-simple-query-05.html`
- `fast/media/mq-compound-query-04.html`
- `fast/media/print-restores-previous-mediatype.html`
- `fast/media/media-descriptor-syntax-03.html`
- `fast/media/mq-relative-constraints-05.html`
- `fast/media/media-type-syntax-02.html`
- `fast/media/media-feature-monochrome.html`
- `fast/media/mq-pixel-ratio-print.html`
- `fast/media/mq-invalid-media-feature-02.html`
- `fast/media/mq-compound-query-05.html`
- `fast/media/mq-hover.html`
- `fast/media/mq-relative-constraints-02.html`
- `fast/media/mq-resolution-dpi-dpcm-warning.html`
- `fast/media/mq-js-stylesheet-media-04.html`
- `fast/media/media-descriptor-syntax-06.html`
- `fast/media/mq-aspect-ratio.html`
- `fast/media/mq-scan-02.html`
- `fast/media/mq-width-on-zoom.html`
- `fast/media/mq-invalid-syntax-01.html`
- `fast/media/media-query-and.html`
- `fast/media/media-query-list-syntax.html`
- `fast/media/mq-relative-constraints-03.html`
- `fast/media/media-query-list-callback.html`
- `fast/media/monochrome.html`
- `fast/media/mq-js-media-except-02.html`
- `fast/media/media-query-list-detached-document.html`
- `fast/media/mq-invalid-syntax-05.html`
- `fast/media/mq-display-mode-fullscreen.html`
- `fast/media/mq-simple-neg-query-03.html`
- `fast/media/mq-js-stylesheet-media-02.html`
- `fast/media/mq-simple-neg-query-01.html`

</details>

### Regressions: Passed

276 tests ran as expected, 3 didn't: 3 of them also fail without the feature.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

280 tests: 273 passed, 1 skipped, 3 expected failures, 3 known failures.

#### Didn't pass or didn't run

- `fast/media/media-svg-crash.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS - SVG image with media type does not crash.</pre>

  </details>
- `inspector-protocol/emulation/set-date-media-query-instant.js`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Tests Emulation.setDateMediaQueryInstant.
  Before: (date &gt;= &quot;2030-01-01T00:00Z&quot;) false
  Emulated: (date &gt;= &quot;2030-01-01T00:00Z&quot;) true
  Emulated: (date = &quot;2031-06-15T12:00:30Z&quot;) true
  Emulated: (date &gt; &quot;2031-06-15T12:00:30Z&quot;) false
  Later: (date = &quot;2031-06-15T12:00:30Z&quot;) true
  Frame: (date = &quot;2031-06-15T12:00:30Z&quot;) true
  Date.now() before 2030: true
  Invalid 2031-06-15: -32602
  Invalid 2031-06-15T12:00: -32602
  Invalid nope: -32602
  Still emulated: (date = &quot;2031-06-15T12:00:30Z&quot;) true
  Removed: (date &gt;= &quot;2030-01-01T00:00Z&quot;) false
  Removed: (date = &quot;2031-06-15T12:00:30Z&quot;) false
  2027-02-06T12:00Z: calendar(chinese, (month: M01) and (day = 1)) true</pre>

  </details>
- `inspector-protocol/emulation/astronomy-holiday-media-queries.js`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Tests moon-phase, season and holiday() on chosen dates and time zones.
  2027-02-06 in Asia/Shanghai:
    holiday(lunar-new-year): true
    holiday(mid-autumn-festival): false
  2027-02-07 in Asia/Shanghai:
    holiday(lunar-new-year): false
    holiday(mid-autumn-festival): false
  2030-02-02 in Asia/Shanghai:
    holiday(lunar-new-year): false
    holiday(mid-autumn-festival): false
  2030-02-03 in Asia/Shanghai:
    holiday(lunar-new-year): true
    holiday(mid-autumn-festival): false
  2026-09-25 in Asia/Shanghai:
    holiday(lunar-new-year): false</pre>

  </details>
- `external/wpt/css/mediaqueries/mq-non-matching-lazy-load.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Ensure browser renders the page without waiting for non matching @import style
    assert_less_than: expected a number less than 1000 but got 1038.8999999761581
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/mediaqueries/at-custom-media-basic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000757C02111358 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/media/mq-color-gamut-picture.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot set properties of null (setting &#39;innerHTML&#39;)</pre>

  </details>
- `external/wpt/css/mediaqueries/viewport-script-dynamic.html`: **skipped**. Chromium's NeverFixTests skips it: Tests that require support for `<meta name="viewport">` (`crbug.com/1343368 external/wpt/css/mediaqueries/viewport-script-dynamic.html [ Skip ]`)

<details markdown="1"><summary>273 passed</summary>

- `external/wpt/css/mediaqueries/mq-calc-001.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/inverted-colors.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-002.html`
- `external/wpt/css/mediaqueries/prefers-reduced-transparency.html`
- `external/wpt/css/mediaqueries/mq-calc-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-001.html`
- `external/wpt/css/mediaqueries/mq-gamut-002.html`
- `external/wpt/css/mediaqueries/relative-units-004.html`
- `external/wpt/css/mediaqueries/mq-negative-range-002.html`
- `external/wpt/css/mediaqueries/overflow-media-features.html`
- `external/wpt/css/mediaqueries/dynamic-range.html`
- `external/wpt/css/mediaqueries/preferences-reducedData.tentative.https.html`
- `external/wpt/css/mediaqueries/relative-units-003.html`
- `external/wpt/css/mediaqueries/relative-units-001.html`
- `external/wpt/css/mediaqueries/relative-units-005.html`
- `external/wpt/css/mediaqueries/mq-calc-resolution.html`
- `external/wpt/css/mediaqueries/mq-calc-006.html`
- `external/wpt/css/mediaqueries/duplicate-media-stylesheet-crash.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-005.html`
- `external/wpt/css/mediaqueries/mq-calc-004.html`
- `external/wpt/css/mediaqueries/mq-gamut-003.html`
- `external/wpt/css/mediaqueries/mq-calc-003.html`
- `external/wpt/css/mediaqueries/display-state.tentative.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-006.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image.html`
- `external/wpt/css/mediaqueries/aspect-ratio-calc-negative.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-001.html`
- `external/wpt/css/mediaqueries/update-media-feature.html`
- `external/wpt/css/mediaqueries/aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/mq-range-001.html`
- `external/wpt/css/mediaqueries/mq-gamut-001.html`
- `external/wpt/css/mediaqueries/match-media-parsing.html`
- `external/wpt/css/mediaqueries/mq-deprecated-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-serialization.html`
- `external/wpt/css/mediaqueries/preferences-contrast.tentative.https.html`
- `external/wpt/css/mediaqueries/navigation-controls.tentative.html`
- `external/wpt/css/mediaqueries/mq-negative-range-001.html`
- `external/wpt/css/mediaqueries/prefers-contrast.html`
- `external/wpt/css/mediaqueries/aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/aspect-ratio-001.html`
- `external/wpt/css/mediaqueries/display-mode.tentative.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-as-image.html`
- `external/wpt/css/mediaqueries/prefers-bold-text.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-003.html`
- `external/wpt/css/mediaqueries/negation-001.html`
- `external/wpt/css/mediaqueries/prefers-reduced-motion.html`
- `external/wpt/css/mediaqueries/aspect-ratio-005.html`
- `external/wpt/css/mediaqueries/mq-dynamic-empty-children.html`
- `external/wpt/css/mediaqueries/min-width-tables-001.html`
- `external/wpt/css/mediaqueries/resizable.tentative.html`
- `external/wpt/css/mediaqueries/at-custom-media-parsing.html`
- `external/wpt/css/mediaqueries/display-mode.html`
- `external/wpt/css/mediaqueries/mq-gamut-005.html`
- `external/wpt/css/mediaqueries/negation-002.html`
- `external/wpt/css/mediaqueries/mq-case-insensitive-001.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/forced-colors.html`
- `external/wpt/css/mediaqueries/mq-calc-002.html`
- `external/wpt/css/mediaqueries/preferences-reducedMotion.tentative.https.html`
- `external/wpt/css/mediaqueries/min-width-001.xht`
- `external/wpt/css/mediaqueries/at-custom-media-cssom.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-002.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-002.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-005.html`
- `external/wpt/css/mediaqueries/aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/mq-calc-008.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-004.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-003.html`
- `external/wpt/css/mediaqueries/scripting.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-dark.html`
- `external/wpt/css/mediaqueries/style-media-attribute-change-in-iframe.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-light.html`
- `external/wpt/css/mediaqueries/scripting-print-noscript.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-006.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/preferences-reducedTransparency.tentative.https.html`
- `external/wpt/css/mediaqueries/preferences-colorScheme.tentative.https.html`
- `external/wpt/css/mediaqueries/test_media_queries.html`
- `external/wpt/css/mediaqueries/scripting-print-script.html`
- `external/wpt/css/mediaqueries/relative-units-002.html`
- `external/wpt/css/mediaqueries/media-query-matches-in-iframe.html`
- `external/wpt/css/mediaqueries/mq-gamut-004.html`
- `external/wpt/css/mediaqueries/mq-calc-007.html`
- `external/wpt/css/mediaqueries/nested-media-queries.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-004.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal.html`
- `external/wpt/css/mediaqueries/mq-unknown-feature-custom-property.html`
- `external/wpt/css/mediaqueries/mq-escaped-serialization.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme.html`
- `external/wpt/css/mediaqueries/prefers-reduced-data.html`
- `fast/media/mq-js-update-media.html`
- `fast/media/update-media-query-css-parser.html`
- `fast/media/mq-scan-01.html`
- `fast/media/mq-relative-constraints-07.html`
- `fast/media/mq-simple-neg-query-02.html`
- `fast/media/empty-media-rule.html`
- `fast/media/media-query-list-listener-ordering.html`
- `fast/media/mq-scan-02.html`
- `fast/media/content-visibility-video-insert-crash.html`
- `fast/media/mq-invalid-syntax-03.html`
- `fast/media/mq-js-stylesheet-media-04.html`
- `fast/media/mq-simple-neg-query-03.html`
- `fast/media/mq-js-media-except-03.html`
- `fast/media/mq-relative-constraints-09.html`
- `fast/media/mq-invalid-media-feature-02.html`
- `fast/media/media-descriptor-syntax-06.html`
- `fast/media/mq-simple-query-03.html`
- `fast/media/media-descriptor-syntax-02.html`
- `fast/media/import-media-01.html`
- `fast/media/media-descriptor-syntax-03.html`
- `fast/media/mq-unknown-ident-values.html`
- `fast/media/mq-js-media-forward-syntax.html`
- `fast/media/mq-transform-02.html`
- `fast/media/mq-simple-neg-query-01.html`
- `fast/media/media-query-listener-gc.html`
- `fast/media/mq-orientation.html`
- `fast/media/mq-color-index-01.html`
- `fast/media/mq-resolution-pagezoom.html`
- `fast/media/media-query-list-missing-arguments.html`
- `fast/media/media-query-overflow-value.html`
- `fast/media/mq-compound-query-05.html`
- `fast/media/media-feature-monochrome.html`
- `fast/media/mq-compound-query-01.html`
- `fast/media/mq-display-mode.html`
- `fast/media/mq-hover.html`
- `fast/media/mq-color-gamut-api.html`
- `fast/media/mq-min-constraint.html`
- `fast/media/mq-display-mode-fullscreen.html`
- `fast/media/mq-simple-neg-query-04.html`
- `fast/media/mq-simple-query-01.html`
- `fast/media/invalid-lengths.html`
- `fast/media/mq-relative-constraints-08.html`
- `fast/media/media-element-move-to-new-document-crash.html`
- `fast/media/mq-invalid-syntax-05.html`
- `fast/media/mq-grid-01.html`
- `fast/media/print-restores-previous-mediatype.html`
- `fast/media/readystate-update-in-detached-context.html`
- `fast/media/mq-viewport-units.html`
- `fast/media/mq-invalid-media-feature-01.html`
- `fast/media/mq-pixel-ratio.html`
- `fast/media/mq-simple-neg-query-05.html`
- `fast/media/move-video-to-new-document-crash.html`
- `fast/media/implicit-media-all.html`
- `fast/media/viewport-media-query-synchronous.html`
- `fast/media/mq-invalid-media-feature-03.html`
- `fast/media/mq-width-absolute-02.html`
- `fast/media/mq-min-pixel-ratio.html`
- `fast/media/mq-max-pixel-ratio.html`
- `fast/media/media-query-list-detached-document.html`
- `fast/media/media-descriptor-syntax-04.html`
- `fast/media/mq-width-absolute-04.html`
- `fast/media/media-query-list-listener.html`
- `fast/media/mq-valueless.html`
- `fast/media/mq-relative-constraints-04.html`
- `fast/media/mq-invalid-media-feature-04.html`
- `fast/media/lifetime.html`
- `fast/media/mq-simple-query-05.html`
- `fast/media/monochrome.html`
- `fast/media/mq-pixel-ratio-print.html`
- `fast/media/mq-grid-02.html`
- `fast/media/media-descriptor-syntax-01.html`
- `fast/media/mq-relative-constraints-03.html`
- `fast/media/mq-width-pagezoom.html`
- `fast/media/HTMLMediaElement-construction-in-detached-document.html`
- `fast/media/mq-simple-query-04.html`
- `fast/media/media-query-invalid-value.html`
- `fast/media/media-query-list-01.html`
- `fast/media/mq-width-absolute-01.html`
- `fast/media/mq-color-index-02.html`
- `fast/media/mq-relative-constraints-02.html`
- `fast/media/mq-invalid-syntax-02.html`
- `fast/media/mq-width-on-zoom.html`
- `fast/media/mq-relative-constraints-06.html`
- `fast/media/media-type-syntax-02.html`
- `fast/media/mq-size-include-scrollbars.html`
- `fast/media/mq-width-absolute-03.html`
- `fast/media/mq-js-media-except-02.html`
- `fast/media/color-does-not-include-alpha.html`
- `fast/media/mq-relative-constraints-05.html`
- `fast/media/mq-compound-query-02.html`
- `fast/media/media-query-list-syntax.html`
- `fast/media/mq-compound-query-04.html`
- `fast/media/media-query-list-callback.html`
- `fast/media/mq-parsing.html`
- `fast/media/mq-resolution.html`
- `fast/media/media-query-list-dom-events.html`
- `fast/media/mq-js-stylesheet-media-03.html`
- `fast/media/media-type-syntax-01.html`
- `fast/media/resolution-change-on-page-zoom.html`
- `fast/media/media-descriptor-syntax-05.html`
- `fast/media/mq-aspect-ratio.html`
- `fast/media/mq-js-media-except-01.html`
- `fast/media/mq-simple-query-02.html`
- `fast/media/matchmedium-query-api.html`
- `fast/media/mq-append-delete.html`
- `fast/media/mq-invalid-syntax-01.html`
- `fast/media/mq-aspect-ratio-overflow.html`
- `fast/media/mq-invalid-media-type.html`
- `fast/media/viewport-media-query.html`
- `fast/media/mq-js-stylesheet-media-01.html`
- `fast/media/mq-pointer.html`
- `fast/media/mq-with-screen-size-in-physical-pixels-quirk.html`
- `fast/media/mq-js-stylesheet-media-02.html`
- `fast/media/mq-invalid-syntax-04.html`
- `fast/media/mq-resolution-dpi-dpcm-warning.html`
- `fast/media/mq-relative-constraints-10.html`
- `fast/media/media-query-and.html`
- `fast/media/mq-compound-query-03.html`
- `inspector-protocol/emulation/idle_detection/idle-emulation-tests.js`
- `inspector-protocol/emulation/set-small-viewport-height-difference-override.js`
- `inspector-protocol/emulation/set-device-metrics-override-scrollbar-type.js`
- `inspector-protocol/emulation/device-emulation-multiclient.js`
- `inspector-protocol/emulation/set-device-metrics-override-viewport-meta.js`
- `inspector-protocol/emulation/device-emulation-dw-2x.js`
- `inspector-protocol/emulation/device-emulation-text-size-adjust-two-pages.js`
- `inspector-protocol/emulation/device-emulation-dw.js`
- `inspector-protocol/emulation/device-emulation-small.js`
- `inspector-protocol/emulation/device-metrics-override-cleared-on-disconnect.js`
- `inspector-protocol/emulation/set-safe-area-insets-override.js`
- `inspector-protocol/emulation/set-automation-override.js`
- `inspector-protocol/emulation/device-emulation-none-2x.js`
- `inspector-protocol/emulation/set-device-metrics-override-text-layout-mode.js`
- `inspector-protocol/emulation/set-device-metrics-override-and-visible-size-bounds.js`
- `inspector-protocol/emulation/device-emulation-save-data.js`
- `inspector-protocol/emulation/device-emulation-no-size.js`
- `inspector-protocol/emulation/set-initial-virtual-time.js`
- `inspector-protocol/emulation/capture-screenshot-and-auto-dark-mode.js`
- `inspector-protocol/emulation/system-media-queries-developer-tools.js`
- `inspector-protocol/emulation/capture-screenshot-and-touch-emulation.js`
- `inspector-protocol/emulation/device-emulation-980-only-viewport.js`
- `inspector-protocol/emulation/device-emulation-text-size-adjust.js`
- `inspector-protocol/emulation/set-timezone-override.js`
- `inspector-protocol/emulation/device-emulation-cpu-throttling-multiple.js`
- `inspector-protocol/emulation/device-emulation-980.js`
- `inspector-protocol/emulation/set-navigator-platform.js`
- `inspector-protocol/emulation/device-emulation-insets.js`
- `inspector-protocol/emulation/device-emulation-small-dw.js`
- `inspector-protocol/emulation/device-scale-not-persistant.js`
- `inspector-protocol/emulation/set-scrollbars-hidden.js`
- `inspector-protocol/emulation/screen-orientation-lock-emulation-event-opt-in.js`
- `inspector-protocol/emulation/set-css-media-feature-override.js`
- `inspector-protocol/emulation/device-emulation-desktop.js`
- `inspector-protocol/emulation/set-invalid-timezone-override.js`
- `inspector-protocol/emulation/performance-return-real-time.js`
- `inspector-protocol/emulation/device-emulation-cpu-performance.js`
- `inspector-protocol/emulation/set-small-viewport-height-difference-override-negative.js`
- `inspector-protocol/emulation/restore-emulated-media-on-disconnect.js`
- `inspector-protocol/emulation/device-emulation-hardware-concurrency.js`
- `inspector-protocol/emulation/set-device-metrics-override-invalid-scale.js`
- `inspector-protocol/emulation/device-emulation-viewport-segments.js`
- `inspector-protocol/emulation/device-emulation-320.js`
- `inspector-protocol/emulation/capture-screenshot-and-text-size-adjust.js`
- `inspector-protocol/emulation/device-emulation-none.js`
- `inspector-protocol/emulation/device-emulation-device-posture.js`
- `inspector-protocol/emulation/device-override-intersection-observer.js`
- `inspector-protocol/emulation/emulation-device-override.js`
- `inspector-protocol/emulation/device-emulation-320-only-viewport.js`
- `inspector-protocol/emulation/device-emulation-320-2x.js`
- `inspector-protocol/emulation/device-emulation-initial-scale.js`
- `inspector-protocol/emulation/device-emulation-partial.js`
- `inspector-protocol/emulation/set-document-cookie-disabled.js`
- `inspector-protocol/emulation/set-vision-deficiency.js`
- `inspector-protocol/emulation/device-emulation-controls.js`
- `inspector-protocol/emulation/set-force-dark-mode.js`
- `inspector-protocol/emulation/set-emulated-os-text-scale.js`
- `inspector-protocol/emulation/set-geolocation-override.js`
- `inspector-protocol/emulation/touch-emulation.js`
- `inspector-protocol/emulation/device-emulation-restore.js`
- `inspector-protocol/emulation/device-emulation-980-2x.js`

</details>

### Security review: Passed

- Parses author idents in C++ through the CSS tokenizer only:
  - holiday() takes one or two ident tokens, lowercased with ToAsciiLower and compared with a fixed table of std::string_view entries.
  - the region must be exactly two ASCII letters.
  - the entry index stored in the node comes from that lookup and is read with std::array::at().
- moon-phase and season accept only their keyword IDs.
- The ephemeris is double arithmetic on the current instant, with fixed-size std::array tables.
- The time zone ID is read from ICU and looked up by binary search in a sorted constant list.
- No new IPC, no script during style, nothing cross-origin: the current time zone and date are already exposed to the page's script, and in a reduced clock context (a sandboxed frame without script) these features see only UTC and the northern hemisphere, through the date patch's reduced clock.
- The thread-local pointer that lets holiday() find its media values points at a STACK_ALLOCATED scope that MediaQueryEvaluator::Eval opens and closes around the evaluation, restoring the previous one.
- Independent review: ok.
- Every fixed table is reached through bounds-checked std::array access, and the parser only produces registry indices.
- The holiday() node reads its media values from a stack-scoped, thread-local scope and evaluates to unknown, never dereferencing null, outside a media-query evaluation.
- In a frame without script, moon-phase, season and holiday() use UTC and the northern hemisphere through the date patch's reduced clock context, including in the preload scanner's cached media values, so they reveal no time zone or hemisphere that the page's script couldn't already read.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/astronomy-holiday-media-queries`.

This check is still running, or hasn't run yet for this version of the patch.

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Pending**

The patch writer's review against Chromium's security guidelines.

This check is still running, or hasn't run yet for this version of the patch.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `holiday-function.html`: Loads the shared helper from support/media-queries.js (copied from the proposal repo's support/ folder into the test folder) instead of ../../support/media-queries.js.
  - Why: Harness path: the proposal repo keeps the helper two folders up, which doesn't exist under wpt_internal.
- `parsing.html`: Loads the shared helper from support/media-queries.js (copied from the proposal repo's support/ folder into the test folder) instead of ../../support/media-queries.js.
  - Why: Harness path: the proposal repo keeps the helper two folders up, which doesn't exist under wpt_internal.
- `reduced-clock.html`: Loads the shared helper from support/media-queries.js (copied from the proposal repo's support/ folder into the test folder) instead of ../../support/media-queries.js.
  - Why: Harness path: the proposal repo keeps the helper two folders up, which doesn't exist under wpt_internal.
- `inspector-protocol/emulation/astronomy-holiday-media-queries-expected.txt`: The stored output ends with a blank line, as Chromium's own stored results for these tests do.
  - Why: The test runner prints one, so the test failed though every line matched.
- `edge-cases.html`: The patch's own test: `(season) and not holiday(christmas)` is now `(season) and (not holiday(christmas))`.
  - Why: Without the parentheses the query isn't valid, so the test passed only on Christmas Day.
  - Spec: Media Queries: `<media-and>` takes a `<media-in-parens>`, and a `<media-not>` needs parentheses to be one.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
