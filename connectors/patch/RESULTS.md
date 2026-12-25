# CSS Connectors patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

347/348 proposal tests; web_tests: 24 tests ran as expected, 2 didn't: New failures: wpt_internal/connectors/connector-placement.html, wpt_internal/connectors/connector-changes.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

52 tests: 48 passed, 1 skipped, 3 failed.

#### Didn't pass or didn't run

- `connectors/tests/connector-placement.html`: **failed** (19/20 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an anchor in another scroll container that is already scrolled
  assert_true: Γ&#199;&#163;it follows scrolling Γ&#199;&#170; in the same way, and to the same extent, as a box positioned with anchor()Γ&#199;&#165; (#ends): the start: expected (98, 86), got (98, 126) expected true got false</pre>

  </details>
- `wpt_internal/connectors/connector-placement.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an anchor in another scroll container that is already scrolled
    assert_true: “it follows scrolling … in the same way, and to the same extent, as a box positioned with anchor()” (#ends): the start: expected (98, 68), got (98, 108) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/connectors/connector-changes.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the stroke is ink overflow and doesn&#39;t change layout
    assert_equals: the box is as large as its borders, whatever its path (#layout) expected &quot;120 by 120&quot; but got &quot;0 by 0&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/connectors/connector-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>48 passed</summary>

- `connectors/tests/connector-animation.html` (15/15 subtests)
- `connectors/tests/connector-background.html` (1/1 subtests)
- `connectors/tests/connector-border-shape.html` (1/1 subtests)
- `connectors/tests/connector-changes.html` (18/18 subtests)
- `connectors/tests/connector-clip-path.html` (9/9 subtests)
- `connectors/tests/connector-computed.html` (18/18 subtests)
- `connectors/tests/connector-curve.html` (16/16 subtests)
- `connectors/tests/connector-elbow.html` (36/36 subtests)
- `connectors/tests/connector-ends.html` (12/12 subtests)
- `connectors/tests/connector-names.html` (28/28 subtests)
- `connectors/tests/connector-offset.html` (12/12 subtests)
- `connectors/tests/connector-paint-box.html` (1/1 subtests)
- `connectors/tests/connector-paint-changes.html` (1/1 subtests)
- `connectors/tests/connector-paint-clip.html` (1/1 subtests)
- `connectors/tests/connector-paint-contents.html` (1/1 subtests)
- `connectors/tests/connector-paint-dashes.html` (1/1 subtests)
- `connectors/tests/connector-paint-nothing.html` (1/1 subtests)
- `connectors/tests/connector-paint-routes.html` (1/1 subtests)
- `connectors/tests/connector-paint-sides.html` (1/1 subtests)
- `connectors/tests/connector-paint-transform.html` (1/1 subtests)
- `connectors/tests/connector-parsing.html` (46/46 subtests)
- `connectors/tests/connector-routes.html` (10/10 subtests)
- `connectors/tests/connector-sides.html` (47/47 subtests)
- `connectors/tests/connector-values.html` (50/50 subtests)
- `wpt_internal/connectors/connector-computed.html`
- `wpt_internal/connectors/connector-sides.html`
- `wpt_internal/connectors/connector-paint-box.html`
- `wpt_internal/connectors/connector-ends.html`
- `wpt_internal/connectors/connector-paint-changes.html`
- `wpt_internal/connectors/edge-cases.html`
- `wpt_internal/connectors/connector-paint-clip.html`
- `wpt_internal/connectors/connector-offset.html`
- `wpt_internal/connectors/connector-paint-contents.html`
- `wpt_internal/connectors/connector-border-shape.html`
- `wpt_internal/connectors/connector-elbow.html`
- `wpt_internal/connectors/connector-parsing.html`
- `wpt_internal/connectors/connector-paint-transform.html`
- `wpt_internal/connectors/connector-routes.html`
- `wpt_internal/connectors/connector-curve.html`
- `wpt_internal/connectors/connector-paint-routes.html`
- `wpt_internal/connectors/connector-values.html`
- `wpt_internal/connectors/connector-background.html`
- `wpt_internal/connectors/connector-clip-path.html`
- `wpt_internal/connectors/connector-paint-sides.html`
- `wpt_internal/connectors/connector-paint-dashes.html`
- `wpt_internal/connectors/connector-paint-nothing.html`
- `wpt_internal/connectors/connector-animation.html`
- `wpt_internal/connectors/connector-names.html`

</details>

### Memory safety: Not passed

459 tests ran as expected, 3 didn't: 1 of them also fail without the feature. New failures: wpt_internal/connectors/connector-placement.html, wpt_internal/connectors/connector-changes.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

546 tests: 438 passed, 84 skipped, 21 expected failures, 1 known failure, 2 failed.

#### Didn't pass or didn't run

- `wpt_internal/connectors/connector-changes.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the stroke is ink overflow and doesn&#39;t change layout
    assert_equals: the box is as large as its borders, whatever its path (#layout) expected &quot;120 by 120&quot; but got &quot;0 by 0&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/connectors/connector-placement.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an anchor in another scroll container that is already scrolled
    assert_true: “it follows scrolling … in the same way, and to the same extent, as a box positioned with anchor()” (#ends): the start: expected (98, 68), got (98, 108) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-borders/border-shape/border-shape-backdrop-filter.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02103620 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-1a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B0E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-fractional-position-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02112FE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-1d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210EF48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-element-userSpaceOnUse-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107438 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-inset-round-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021072D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-2a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210EBA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-radii-001.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B130 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-fractional-position-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021133D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-fractional-position-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02112D60 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-1b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210F2F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-1c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-element-userSpaceOnUse-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021039C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-ray-out-of-flow-move-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021073A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-ray-022.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210EB58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-shape-circle-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B058 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-url-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210CEA8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-url-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112B68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-shape-ellipse-007.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021073A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-url-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B448 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double-path.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02112850 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-fractional-position-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B448 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-fragmented-inline.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-non-keyframe-timing-function.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-inset-50-percent.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition-allow-discrete-shape.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-svg-finish-offscreen-gc-crash.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-001.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-font-size.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-revert.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-set-effect.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-incompatible-shapes1.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-offset-position-not-stuck.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-polygon.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-none-backdrop-filter-subpixel-offset.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-retarget.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-none.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-inherit.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-neutral-keyframe.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-overflow.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-ensure-keyframe-update.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-fixed-position-rounding-error.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/two-clip-path-animation-diff-length4.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-circle-0-percent.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-fragmented.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `wpt_internal/connectors/connector-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-filter.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-zero-duration.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-svg-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-custom-property.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-three-keyframes2.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-polygon-mixed-change.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-neutral-keyframe-svg-smil.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-ellipse-mixed-change.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition-custom-timing-function.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-cancel.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition-allow-discrete.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-path.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-set-duration-animation-finish.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-svg.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-forward-fill-positive-delay.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-neutral-keyframe-update.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-arc-interpolation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-transition-with-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-mixed-calc.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-with-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/two-clip-path-animation-diff-length3.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-three-keyframes1.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-003.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-linear-easing.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition-crash.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-004.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-hittest.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/two-clip-path-animation-diff-length1.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-custom-timing-function.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-xywh-interpolation-001.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-font-size-inherited.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-no-inherit-clip-after-remove.html?skip-repaint`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-view-transition-mixed-change.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-initial.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-rect-interpolation-001.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-no-inherit-clip-after-remove.html?force-repaint`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-path-interpolation-with-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-custom-timing-function-reverse.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-set-currenttime-negative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-fixed-position.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-path-interpolation-002.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-inset-rounded-100-percent.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-set-currenttime-forward-finish.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-font-size-mixed-change.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-forward-fill.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-path-interpolation-001.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-incompatible-shapes2.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-mixed-interpolation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-unset.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-interpolation-discrete.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-ellipse.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-revert-layer.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-start-time.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-geometry-box-delay.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-002.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-reference-delay.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/two-clip-path-animation-diff-length2.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>438 passed</summary>

- `external/wpt/css/css-masking/clip-path/clip-path-polygon-002.html`
- `external/wpt/css/css-masking/clip-path/crashtests/clip-path-shape-arc-animation-crash.html`
- `external/wpt/css/css-masking/clip-path/clip-path-descendant-text-mutated-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-marginBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-element-userSpaceOnUse-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-box-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-010.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-text-clip-no-inherit-after-remove.html?force-repaint`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-rotated-shape.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-fixed-nested.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-external-svg-element.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-014.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-011.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1e.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-box-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-with-zoom-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inset-round-percent.html`
- `external/wpt/css/css-masking/clip-path/clip-path-change.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-child-transform-origin-fill-box.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-change.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-winding.html`
- `external/wpt/css/css-masking/clip-path/reference-mutated.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-farthest-corner.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rect-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-child-transform-origin-hittest.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-viewBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-blending-offset.html`
- `external/wpt/css/css-masking/clip-path/clip-path-columns-shape-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-009.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-text-css.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-004.html`
- `external/wpt/css/css-masking/clip-path/reference-local-url-with-base-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-008.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-view-box-scaled-shape.html`
- `external/wpt/css/css-masking/clip-path/clip-path-restyle-crash.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-010.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-011.html`
- `external/wpt/css/css-masking/clip-path/svg-clip-path-ellipse-offset.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-010.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-hline-vline-keywords.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rotated-will-change-transform.html`
- `external/wpt/css/css-masking/clip-path/clip-path-with-transform-and-zoom.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-use-child-transform-origin.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-009.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-008.html`
- `external/wpt/css/css-masking/clip-path/svg-clip-path-circle-offset.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-with-zoom-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-008.html`
- `external/wpt/css/css-masking/clip-path/clip-path-fillBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-xywh-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-foreignobject-non-zero-xy.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-union-trailing-moveto.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-fillBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-marginBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-mix-blend-mode-1.html`
- `external/wpt/css/css-masking/clip-path/clip-path-filter-radius-clips.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-transform-mutated-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-view-box-rotated-shape.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-closest-corner.html`
- `external/wpt/css/css-masking/clip-path/interpolation.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-box-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-round-zero-size.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-dynamic-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-iframe-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-scaled-shape.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-text-child-hittest.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-scaled-video.html`
- `external/wpt/css/css-masking/clip-path/clip-path-strokeBox-1b.html`
- `external/wpt/css/css-masking/clip-path/svg-clip-path-fixed-values.html`
- `external/wpt/css/css-masking/clip-path/clip-path-transform-mutated-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rect-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-002-units.html`
- `external/wpt/css/css-masking/clip-path/clip-path-marginBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-with-transform-and-zoom-hittest.html`
- `external/wpt/css/css-masking/clip-path/clip-path-foreignobject-non-zero-xy.html`
- `external/wpt/css/css-masking/clip-path/clip-path-viewBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-text-backdrop-filter.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1e.html`
- `external/wpt/css/css-masking/clip-path/clip-path-nested-clippath-zoom.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-restore.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-nesting-crash.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-box-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-fixed-scroll.html`
- `external/wpt/css/css-masking/clip-path/clip-path-on-fixed-position-scroll.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-xywh-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-013.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-dynamic-resource-crash.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-008.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-dynamic-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-element-userSpaceOnUse-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-empty-while-loading.tentative.html`
- `external/wpt/css/css-masking/clip-path/clip-path-columns-shape-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-change-from-empty.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-closest-farthest-corner.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-strokeBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-xywh-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-text-font-loading.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-009.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-with-zoom-hittest-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-geometryBox-2.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-child-transform-origin.html`
- `external/wpt/css/css-masking/clip-path/clip-path-filter-order.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-will-change.html`
- `external/wpt/css/css-masking/clip-path/clip-path-scroll.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-rotated-container.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-viewBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-invalidate.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-009.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-text-stroke-mutated.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-012.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-svg-foreignobject-zoomed.html`
- `external/wpt/css/css-masking/clip-path/clip-path-localRef-1.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-with-zoom-hittest-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-data-uri-svg-element.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-010.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-008.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-strokeBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-003.html`
- `external/wpt/css/css-masking/clip-path/reference-nonexisting-existing-local.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-external.html`
- `external/wpt/css/css-masking/clip-path/clip-path-viewBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-marginBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-text-clip-no-inherit-after-remove.html?skip-repaint`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rect-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-stacking-context-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1e.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rect-003.html`
- `external/wpt/css/motion/parsing/offset-distance-computed.html`
- `external/wpt/css/motion/parsing/offset-path-shape-parsing.html`
- `external/wpt/css/motion/parsing/offset-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-anchor-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-position-computed.html`
- `external/wpt/css/motion/parsing/offset-anchor-computed.html`
- `external/wpt/css/motion/parsing/offset-position-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-distance-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-rotate-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-path-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-rotate-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-path-computed.html`
- `external/wpt/css/motion/parsing/offset-path-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-distance-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-path-shape-computed.html`
- `external/wpt/css/motion/parsing/offset-position-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-rotate-computed.html`
- `external/wpt/css/motion/parsing/offset-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-anchor-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-shorthand.html`
- `external/wpt/css/motion/offset-path-ray-006.html`
- `external/wpt/css/motion/animation/reftests/offset-distance-interpolation-001.html`
- `external/wpt/css/motion/animation/reftests/offset-path-path-interpolation-001.html`
- `external/wpt/css/motion/animation/reftests/offset-path-with-transforms-001.html`
- `external/wpt/css/motion/animation/reftests/offset-rotate-interpolation-001.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-006.html`
- `external/wpt/css/motion/animation/offset-distance-composition.html`
- `external/wpt/css/motion/animation/offset-position-interpolation.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-008.html`
- `external/wpt/css/motion/animation/offset-path-coord-box-interpolation.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-001.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-005.html`
- `external/wpt/css/motion/animation/offset-anchor-interpolation.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-007.html`
- `external/wpt/css/motion/animation/offset-rotate-interpolation.html`
- `external/wpt/css/motion/animation/offset-anchor-composition.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-002.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-003.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-009.html`
- `external/wpt/css/motion/animation/offset-interpolation.html`
- `external/wpt/css/motion/animation/offset-path-composition.html`
- `external/wpt/css/motion/animation/ray-angle-interpolation-math-functions.html`
- `external/wpt/css/motion/animation/offset-distance-interpolation.html`
- `external/wpt/css/motion/animation/offset-rotate-interpolation-math-functions.html`
- `external/wpt/css/motion/animation/offset-position-composition.html`
- `external/wpt/css/motion/animation/offset-rotate-composition.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-004.html`
- `external/wpt/css/motion/offset-distance-005.html`
- `external/wpt/css/motion/inheritance.html`
- `external/wpt/css/motion/offset-path-ray-contain-005.html`
- `external/wpt/css/motion/offset-path-coord-box-002.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-003.html`
- `external/wpt/css/motion/offset-distance-001.html`
- `external/wpt/css/motion/offset-path-url-change.html`
- `external/wpt/css/motion/offset-path-ray-011.html`
- `external/wpt/css/motion/offset-path-ray-sides-fourth-quadrant.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-004.html`
- `external/wpt/css/motion/offset-path-ray-012.html`
- `external/wpt/css/motion/offset-rotate-003.html`
- `external/wpt/css/motion/offset-distance-007.html`
- `external/wpt/css/motion/offset-path-url-006.html`
- `external/wpt/css/motion/offset-path-shape-rect-003.html`
- `external/wpt/css/motion/offset-path-shape-polygon-002.html`
- `external/wpt/css/motion/offset-path-huge-angle-deg-001-crash.html`
- `external/wpt/css/motion/offset-path-ray-line-clamp-002.html`
- `external/wpt/css/motion/offset-path-ray-line-clamp-001.html`
- `external/wpt/css/motion/offset-path-ray-005.html`
- `external/wpt/css/motion/offset-path-shape-circle-007.html`
- `external/wpt/css/motion/offset-path-ray-015.html`
- `external/wpt/css/motion/offset-path-bounding-client-rect.html`
- `external/wpt/css/motion/offset-distance-002.html`
- `external/wpt/css/motion/offset-path-coord-box-001.html`
- `external/wpt/css/motion/offset-path-ray-016.html`
- `external/wpt/css/motion/offset-path-ray-004.html`
- `external/wpt/css/motion/offset-path-coord-box-004.html`
- `external/wpt/css/motion/offset-path-shape-xywh-003.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-001.html`
- `external/wpt/css/motion/offset-path-url-002.html`
- `external/wpt/css/motion/offset-path-ray-013.html`
- `external/wpt/css/motion/offset-path-url-007.html`
- `external/wpt/css/motion/offset-path-ray-021.html`
- `external/wpt/css/motion/offset-path-ray-008.html`
- `external/wpt/css/motion/offset-path-ray-contain-001.html`
- `external/wpt/css/motion/offset-rotate-004.html`
- `external/wpt/css/motion/offset-path-shape-shape-003.html`
- `external/wpt/css/motion/offset-path-ray-contain-002.html`
- `external/wpt/css/motion/offset-path-shape-xywh-001.html`
- `external/wpt/css/motion/offset-path-shape-polygon-001.html`
- `external/wpt/css/motion/offset-path-ray-003.html`
- `external/wpt/css/motion/offset-path-ray-out-of-flow-resize-001.html`
- `external/wpt/css/motion/offset-distance-008.html`
- `external/wpt/css/motion/offset-path-shape-circle-002.html`
- `external/wpt/css/motion/offset-path-ray-014.html`
- `external/wpt/css/motion/offset-path-url-011.html`
- `external/wpt/css/motion/offset-distance-003.html`
- `external/wpt/css/motion/offset-path-ray-007.html`
- `external/wpt/css/motion/offset-rotate-002.html`
- `external/wpt/css/motion/offset-path-shape-xywh-002.html`
- `external/wpt/css/motion/offset-path-ray-017.html`
- `external/wpt/css/motion/change-offset-path.html`
- `external/wpt/css/motion/offset-path-url-003.html`
- `external/wpt/css/motion/offset-path-url-012.html`
- `external/wpt/css/motion/offset-path-shape-shape-001.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-006.html`
- `external/wpt/css/motion/offset-path-shape-shape-002.html`
- `external/wpt/css/motion/offset-path-string-001.html`
- `external/wpt/css/motion/offset-anchor-transform-box-fill-box-003.html`
- `external/wpt/css/motion/offset-path-ray-out-of-flow-resize-002.html`
- `external/wpt/css/motion/offset-path-string-002.html`
- `external/wpt/css/motion/offset-path-ray-009.html`
- `external/wpt/css/motion/offset-path-shape-inset-001.html`
- `external/wpt/css/motion/offset-path-ray-002.html`
- `external/wpt/css/motion/offset-path-ray-018.html`
- `external/wpt/css/motion/offset-path-ray-coord-box-offset-position-normal-002.html`
- `external/wpt/css/motion/offset-path-url-001.html`
- `external/wpt/css/motion/offset-distance-006.html`
- `external/wpt/css/motion/offset-anchor-transform-box-fill-box-002.html`
- `external/wpt/css/motion/offset-path-shape-circle-003.html`
- `external/wpt/css/motion/offset-path-ray-contain-003.html`
- `external/wpt/css/motion/offset-distance-009.html`
- `external/wpt/css/motion/offset-path-ray-010.html`
- `external/wpt/css/motion/offset-path-ray-020.html`
- `external/wpt/css/motion/offset-distance-004.html`
- `external/wpt/css/motion/offset-path-ray-001.html`
- `external/wpt/css/motion/offset-path-ray-coord-box-offset-position-normal-001.html`
- `external/wpt/css/motion/offset-path-url-004.html`
- `external/wpt/css/motion/offset-path-shape-circle-006.html`
- `external/wpt/css/motion/offset-rotate-001.html`
- `external/wpt/css/motion/offset-path-shape-circle-004.html`
- `external/wpt/css/motion/offset-path-url-crash.html`
- `external/wpt/css/motion/offset-path-ray-019.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-002.html`
- `external/wpt/css/motion/offset-path-shape-inset-002.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-005.html`
- `external/wpt/css/motion/change-offset-path-ray-coord-box.html`
- `external/wpt/css/motion/offset-path-ray-contain-004.html`
- `external/wpt/css/motion/offset-path-shape-circle-005.html`
- `external/wpt/css/motion/offset-path-huge-angle-grad-001-crash.html`
- `external/wpt/css/motion/offset-path-huge-angle-turn-001-crash.html`
- `external/wpt/css/motion/offset-path-shape-rect-002.html`
- `external/wpt/css/motion/offset-supports-calc.html`
- `external/wpt/css/motion/offset-path-url-005.html`
- `external/wpt/css/motion/offset-path-coord-box-corner-shape.html`
- `external/wpt/css/motion/offset-path-coord-box-003.html`
- `external/wpt/css/motion/offset-path-shape-circle-001.html`
- `external/wpt/css/motion/offset-path-shape-polygon-003.html`
- `external/wpt/css/motion/offset-path-ray-out-of-flow-resize-003.html`
- `external/wpt/css/motion/offset-rotate-005.html`
- `external/wpt/css/motion/offset-path-string-003.html`
- `external/wpt/css/motion/offset-anchor-transform-box-fill-box-001.html`
- `external/wpt/css/motion/offset-path-shape-rect-001.html`
- `external/wpt/css/css-borders/border-shape/crashtests/border-shape-shape-arc-animation-crash.html`
- `external/wpt/css/css-borders/border-shape/border-shape-two-shapes-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-replaced-img.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-composited-descendant.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-clip.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-ridge.html`
- `external/wpt/css/css-borders/border-shape/border-shape-double-shape-default.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box-siblings.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-replaced-iframe.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-with-border.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-inset-blur.html`
- `external/wpt/css/css-borders/border-shape/border-shape-collapsed-shape-clips-background.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-groove.html`
- `external/wpt/css/css-borders/border-shape/border-shape-replaced-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double-shape-with-thin-rounded-inset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-overflow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-filter-drop-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-geometry-box.html`
- `external/wpt/css/css-borders/border-shape/border-shape-inner-outer.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hover-overflow-clip-children.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-with-border-double-ellipse.html`
- `external/wpt/css/css-borders/border-shape/border-shape-combined-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-circle.html`
- `external/wpt/css/css-borders/border-shape/border-shape-bounding-client-rect.html`
- `external/wpt/css/css-borders/border-shape/border-shape-stroke-invalidation.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double-shape.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-outset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-replaced-canvas.html`
- `external/wpt/css/css-borders/border-shape/border-shape-ignore-radius.html`
- `external/wpt/css/css-borders/border-shape/border-shape-animation.html`
- `external/wpt/css/css-borders/border-shape/border-shape-stacking-context-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-protrusion.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-hidden-child-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-invalidation.html`
- `external/wpt/css/css-borders/border-shape/border-shape-ellipse-extent-keywords.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-repeat.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-clip-margin-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-inset-shadow-blur.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-blur.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-dashed.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-transparent.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-extent-keywords.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-offset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-inset-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-clips-background.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-clip-margin-hit-test-ref-boxes.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box-scroller.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-overflow-clip-children.html`
- `external/wpt/css/css-borders/border-shape/border-shape-dynamic-color.html`
- `external/wpt/css/css-borders/border-shape/border-shape-scrollable-overflow-viewport.html`
- `external/wpt/css/css-borders/border-shape/border-shape-inset-shadow-negative-spread.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-hit-test-overflow-clip.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-solid-background.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-semitransparent.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-auto.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-origin-border-box.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-extents.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-auto-with-border.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-hit-test-siblings.html`
- `external/wpt/css/css-borders/border-shape/border-shape-stroke-from-border.html`
- `external/wpt/css/css-borders/border-shape/border-shape-ignore-radius-computed.html`
- `external/wpt/css/css-borders/border-shape/border-shape-ellipse-corner-keywords.tentative.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-replaced-self.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-child-clip.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double-path-opaque-border.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-half-border-box-default.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-origin.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-inset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-absolute-coords-shape.tentative.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shape-arc-miter-limit.html`
- `external/wpt/css/css-borders/border-shape/border-shape-border-style.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box-polygon.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-with-thin-rounded-inset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-with-border-ellipse.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-hit-test-overflow-clip-margin.html`
- `external/wpt/css/css-borders/border-shape/border-shape-scrollable-overflow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-ellipse.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-negative-spread.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-dotted.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-auto-forms.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box-writing-mode.html`
- `external/wpt/css/css-borders/border-shape/border-shape-polygon-miter-limit.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline.html`
- `wpt_internal/connectors/connector-names.html`
- `wpt_internal/connectors/connector-paint-dashes.html`
- `wpt_internal/connectors/connector-parsing.html`
- `wpt_internal/connectors/connector-paint-transform.html`
- `wpt_internal/connectors/connector-offset.html`
- `wpt_internal/connectors/connector-paint-sides.html`
- `wpt_internal/connectors/edge-cases.html`
- `wpt_internal/connectors/connector-border-shape.html`
- `wpt_internal/connectors/connector-clip-path.html`
- `wpt_internal/connectors/connector-paint-changes.html`
- `wpt_internal/connectors/connector-paint-routes.html`
- `wpt_internal/connectors/connector-ends.html`
- `wpt_internal/connectors/connector-routes.html`
- `wpt_internal/connectors/connector-animation.html`
- `wpt_internal/connectors/connector-computed.html`
- `wpt_internal/connectors/connector-elbow.html`
- `wpt_internal/connectors/connector-paint-clip.html`
- `wpt_internal/connectors/connector-sides.html`
- `wpt_internal/connectors/connector-curve.html`
- `wpt_internal/connectors/connector-paint-contents.html`
- `wpt_internal/connectors/connector-paint-nothing.html`
- `wpt_internal/connectors/connector-paint-box.html`
- `wpt_internal/connectors/connector-background.html`
- `wpt_internal/connectors/connector-values.html`

</details>

### Regressions: Passed

435 tests ran as expected, 1 didn't: 1 of them also fail without the feature.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

519 tests: 414 passed, 83 skipped, 21 expected failures, 1 known failure.

#### Didn't pass or didn't run

- `external/wpt/css/css-borders/border-shape/border-shape-backdrop-filter.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000357C021071E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-fractional-position-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000407C02113450 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-1d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000407C0210AE78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-element-userSpaceOnUse-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000407C0210B2F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-1b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000407C021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-fractional-position-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000407C02103D70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-1a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000407C02107390 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-fractional-position-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000797402107A50 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-fractional-position-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000797402103DB8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-1c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000797402107108 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-inset-round-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000797402107030 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double-path.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000357C0210AD58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-2a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000079740210C978 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-element-userSpaceOnUse-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007974021075D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-url-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000035A40210ED98 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-ray-out-of-flow-move-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000035A402103740 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-shape-circle-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000035A402112760 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-ray-022.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000035A4021073D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-url-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000035A4021129E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-url-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000035A4021038F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/motion/offset-path-shape-ellipse-007.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006E4C021052D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/clip-path-halfBorderBox-radii-001.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000797402112718 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-start-time.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-three-keyframes1.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-inset-50-percent.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-reference-delay.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-004.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-set-currenttime-negative.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-svg.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-no-inherit-clip-after-remove.html?force-repaint`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-incompatible-shapes1.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-polygon-mixed-change.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-no-inherit-clip-after-remove.html?skip-repaint`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-fixed-position.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-hittest.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-ellipse.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition-allow-discrete.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-transition-with-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-001.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-path-interpolation-with-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-arc-interpolation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-set-effect.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-non-keyframe-timing-function.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-cancel.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-neutral-keyframe-update.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-font-size-inherited.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-font-size.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-interpolation-discrete.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-path-interpolation-001.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition-crash.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/two-clip-path-animation-diff-length2.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-003.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-custom-property.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-font-size-mixed-change.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-view-transition-mixed-change.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-ensure-keyframe-update.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-svg-finish-offscreen-gc-crash.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-fragmented-inline.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-custom-timing-function-reverse.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-mixed-interpolation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-offset-position-not-stuck.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-inherit.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-unset.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-three-keyframes2.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-custom-timing-function.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-set-duration-animation-finish.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-rect-interpolation-001.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-incompatible-shapes2.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/two-clip-path-animation-diff-length4.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition-allow-discrete-shape.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-zero-duration.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-forward-fill-positive-delay.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-path-interpolation-002.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-inset-rounded-100-percent.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-fragmented.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-linear-easing.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-svg-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-xywh-interpolation-001.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-none-backdrop-filter-subpixel-offset.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-retarget.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-revert.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-circle-0-percent.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-transition-custom-timing-function.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-filter.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-set-currenttime-forward-finish.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/two-clip-path-animation-diff-length1.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-mixed-calc.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-revert-layer.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-forward-fill.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-initial.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-path.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/two-clip-path-animation-diff-length3.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-neutral-keyframe-svg-smil.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-polygon.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-geometry-box-delay.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-ellipse-mixed-change.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-002.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-overflow.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-shape-interpolation-with-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-fixed-position-rounding-error.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-none.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-neutral-keyframe.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/css/css-masking/clip-path/animations/clip-path-animation-zoom.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>414 passed</summary>

- `external/wpt/css/css-masking/clip-path/crashtests/clip-path-shape-arc-animation-crash.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-009.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rect-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-text-clip-no-inherit-after-remove.html?skip-repaint`
- `external/wpt/css/css-masking/clip-path/clip-path-blending-offset.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-fixed-nested.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-empty-while-loading.tentative.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-localRef-1.html`
- `external/wpt/css/css-masking/clip-path/clip-path-fixed-scroll.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-nesting-crash.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-dynamic-resource-crash.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-rotated-shape.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-010.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-foreignobject-non-zero-xy.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-008.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-rotated-container.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1e.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-text-clip-no-inherit-after-remove.html?force-repaint`
- `external/wpt/css/css-masking/clip-path/clip-path-round-zero-size.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-009.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-xywh-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-text-css.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-text-child-hittest.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-dynamic-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-on-fixed-position-scroll.html`
- `external/wpt/css/css-masking/clip-path/clip-path-union-trailing-moveto.html`
- `external/wpt/css/css-masking/clip-path/clip-path-marginBox-1c.html`
- `external/wpt/css/css-masking/clip-path/svg-clip-path-circle-offset.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-002-units.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-will-change.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-change-from-empty.html`
- `external/wpt/css/css-masking/clip-path/clip-path-nested-clippath-zoom.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-transform-mutated-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-element-userSpaceOnUse-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-008.html`
- `external/wpt/css/css-masking/clip-path/clip-path-xywh-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-box-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-stacking-context-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-scaled-video.html`
- `external/wpt/css/css-masking/clip-path/clip-path-descendant-text-mutated-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-strokeBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-011.html`
- `external/wpt/css/css-masking/clip-path/clip-path-change.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-008.html`
- `external/wpt/css/css-masking/clip-path/reference-mutated.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-008.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1e.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-child-transform-origin-fill-box.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-strokeBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-filter-order.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-view-box-rotated-shape.html`
- `external/wpt/css/css-masking/clip-path/clip-path-filter-radius-clips.html`
- `external/wpt/css/css-masking/clip-path/svg-clip-path-fixed-values.html`
- `external/wpt/css/css-masking/clip-path/clip-path-viewBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-restore.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-fillBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-viewBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-box-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-003.html`
- `external/wpt/css/css-masking/clip-path/svg-clip-path-ellipse-offset.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-012.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1e.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-010.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-014.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-scaled-shape.html`
- `external/wpt/css/css-masking/clip-path/clip-path-strokeBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-element-userSpaceOnUse-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rect-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-010.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-use-child-transform-origin.html`
- `external/wpt/css/css-masking/clip-path/reference-nonexisting-existing-local.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-geometryBox-2.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-text-backdrop-filter.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-data-uri-svg-element.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-007.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-viewBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-xywh-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rotated-will-change-transform.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-with-zoom-hittest-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-foreignobject-non-zero-xy.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-text-stroke-mutated.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-hline-vline-keywords.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-iframe-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-child-transform-origin-hittest.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-columns-shape-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-child-transform-origin.html`
- `external/wpt/css/css-masking/clip-path/clip-path-mix-blend-mode-1.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1c.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rect-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-restyle-crash.html`
- `external/wpt/css/css-masking/clip-path/clip-path-transform-mutated-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-winding.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-005.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-with-zoom-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-svg-foreignobject-zoomed.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-009.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-external-svg-element.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-closest-corner.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-011.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-fillBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element-dynamic-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inset-round-percent.html`
- `external/wpt/css/css-masking/clip-path/clip-path-marginBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-columns-shape-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-with-zoom-hittest-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-002.html`
- `external/wpt/css/css-masking/clip-path/reference-local-url-with-base-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-svg-view-box-scaled-shape.html`
- `external/wpt/css/css-masking/clip-path/clip-path-inline-006.html`
- `external/wpt/css/css-masking/clip-path/clip-path-with-transform-and-zoom.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-008.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-box-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-with-transform-and-zoom-hittest.html`
- `external/wpt/css/css-masking/clip-path/clip-path-paddingBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-text-font-loading.html`
- `external/wpt/css/css-masking/clip-path/clip-path-path-with-zoom-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-borderBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-circle-farthest-corner.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-external.html`
- `external/wpt/css/css-masking/clip-path/clip-path-url-reference-change.html`
- `external/wpt/css/css-masking/clip-path/clip-path-document-element.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-closest-farthest-corner.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-004.html`
- `external/wpt/css/css-masking/clip-path/clip-path-reference-box-002.html`
- `external/wpt/css/css-masking/clip-path/clip-path-rect-001.html`
- `external/wpt/css/css-masking/clip-path/clip-path-marginBox-1d.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-010.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-svg-invalidate.html`
- `external/wpt/css/css-masking/clip-path/clip-path-contentBox-1b.html`
- `external/wpt/css/css-masking/clip-path/interpolation.html`
- `external/wpt/css/css-masking/clip-path/clip-path-shape-003.html`
- `external/wpt/css/css-masking/clip-path/clip-path-marginBox-1b.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-013.html`
- `external/wpt/css/css-masking/clip-path/clip-path-polygon-009.html`
- `external/wpt/css/css-masking/clip-path/clip-path-viewBox-1a.html`
- `external/wpt/css/css-masking/clip-path/clip-path-scroll.html`
- `external/wpt/css/css-masking/clip-path/clip-path-ellipse-007.html`
- `external/wpt/css/motion/animation/offset-distance-interpolation.html`
- `external/wpt/css/motion/animation/reftests/offset-distance-interpolation-001.html`
- `external/wpt/css/motion/animation/reftests/offset-rotate-interpolation-001.html`
- `external/wpt/css/motion/animation/reftests/offset-path-with-transforms-001.html`
- `external/wpt/css/motion/animation/reftests/offset-path-path-interpolation-001.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-006.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-003.html`
- `external/wpt/css/motion/animation/offset-distance-composition.html`
- `external/wpt/css/motion/animation/offset-path-composition.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-004.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-002.html`
- `external/wpt/css/motion/animation/offset-position-interpolation.html`
- `external/wpt/css/motion/animation/offset-rotate-composition.html`
- `external/wpt/css/motion/animation/offset-rotate-interpolation-math-functions.html`
- `external/wpt/css/motion/animation/ray-angle-interpolation-math-functions.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-007.html`
- `external/wpt/css/motion/animation/offset-anchor-interpolation.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-005.html`
- `external/wpt/css/motion/animation/offset-anchor-composition.html`
- `external/wpt/css/motion/animation/offset-position-composition.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-009.html`
- `external/wpt/css/motion/animation/offset-rotate-interpolation.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-001.html`
- `external/wpt/css/motion/animation/offset-path-interpolation-008.html`
- `external/wpt/css/motion/animation/offset-path-coord-box-interpolation.html`
- `external/wpt/css/motion/animation/offset-interpolation.html`
- `external/wpt/css/motion/parsing/offset-anchor-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-anchor-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-position-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-path-shape-computed.html`
- `external/wpt/css/motion/parsing/offset-position-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-rotate-computed.html`
- `external/wpt/css/motion/parsing/offset-shorthand.html`
- `external/wpt/css/motion/parsing/offset-anchor-computed.html`
- `external/wpt/css/motion/parsing/offset-distance-computed.html`
- `external/wpt/css/motion/parsing/offset-path-computed.html`
- `external/wpt/css/motion/parsing/offset-rotate-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-path-parsing-valid.html`
- `external/wpt/css/motion/parsing/offset-distance-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-path-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-path-shape-parsing.html`
- `external/wpt/css/motion/parsing/offset-position-computed.html`
- `external/wpt/css/motion/parsing/offset-rotate-parsing-invalid.html`
- `external/wpt/css/motion/parsing/offset-distance-parsing-valid.html`
- `external/wpt/css/motion/offset-path-shape-circle-007.html`
- `external/wpt/css/motion/offset-path-coord-box-002.html`
- `external/wpt/css/motion/offset-distance-005.html`
- `external/wpt/css/motion/offset-path-ray-014.html`
- `external/wpt/css/motion/offset-path-shape-inset-002.html`
- `external/wpt/css/motion/offset-path-ray-coord-box-offset-position-normal-001.html`
- `external/wpt/css/motion/offset-path-huge-angle-grad-001-crash.html`
- `external/wpt/css/motion/offset-path-coord-box-004.html`
- `external/wpt/css/motion/offset-path-ray-001.html`
- `external/wpt/css/motion/offset-rotate-003.html`
- `external/wpt/css/motion/offset-path-url-002.html`
- `external/wpt/css/motion/offset-path-shape-rect-003.html`
- `external/wpt/css/motion/offset-path-ray-015.html`
- `external/wpt/css/motion/offset-path-coord-box-001.html`
- `external/wpt/css/motion/offset-path-url-crash.html`
- `external/wpt/css/motion/offset-distance-003.html`
- `external/wpt/css/motion/offset-distance-004.html`
- `external/wpt/css/motion/offset-path-ray-008.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-001.html`
- `external/wpt/css/motion/offset-path-shape-circle-005.html`
- `external/wpt/css/motion/offset-rotate-001.html`
- `external/wpt/css/motion/offset-path-url-012.html`
- `external/wpt/css/motion/offset-path-ray-011.html`
- `external/wpt/css/motion/offset-rotate-002.html`
- `external/wpt/css/motion/offset-path-ray-007.html`
- `external/wpt/css/motion/offset-distance-008.html`
- `external/wpt/css/motion/offset-rotate-004.html`
- `external/wpt/css/motion/offset-path-bounding-client-rect.html`
- `external/wpt/css/motion/offset-path-string-002.html`
- `external/wpt/css/motion/offset-path-ray-out-of-flow-resize-001.html`
- `external/wpt/css/motion/offset-distance-006.html`
- `external/wpt/css/motion/offset-path-ray-contain-004.html`
- `external/wpt/css/motion/offset-rotate-005.html`
- `external/wpt/css/motion/offset-path-url-005.html`
- `external/wpt/css/motion/offset-path-ray-contain-005.html`
- `external/wpt/css/motion/offset-path-shape-polygon-001.html`
- `external/wpt/css/motion/offset-path-ray-sides-fourth-quadrant.html`
- `external/wpt/css/motion/offset-path-url-011.html`
- `external/wpt/css/motion/offset-path-shape-shape-003.html`
- `external/wpt/css/motion/offset-path-ray-003.html`
- `external/wpt/css/motion/offset-path-huge-angle-deg-001-crash.html`
- `external/wpt/css/motion/offset-distance-001.html`
- `external/wpt/css/motion/offset-path-coord-box-corner-shape.html`
- `external/wpt/css/motion/offset-path-ray-017.html`
- `external/wpt/css/motion/change-offset-path-ray-coord-box.html`
- `external/wpt/css/motion/offset-path-shape-inset-001.html`
- `external/wpt/css/motion/offset-path-shape-shape-001.html`
- `external/wpt/css/motion/offset-path-shape-circle-001.html`
- `external/wpt/css/motion/offset-path-ray-004.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-002.html`
- `external/wpt/css/motion/offset-path-ray-002.html`
- `external/wpt/css/motion/offset-path-ray-021.html`
- `external/wpt/css/motion/offset-path-ray-contain-001.html`
- `external/wpt/css/motion/offset-path-coord-box-003.html`
- `external/wpt/css/motion/offset-anchor-transform-box-fill-box-003.html`
- `external/wpt/css/motion/offset-path-ray-contain-003.html`
- `external/wpt/css/motion/offset-path-ray-006.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-003.html`
- `external/wpt/css/motion/change-offset-path.html`
- `external/wpt/css/motion/offset-supports-calc.html`
- `external/wpt/css/motion/offset-path-ray-009.html`
- `external/wpt/css/motion/offset-path-ray-012.html`
- `external/wpt/css/motion/offset-path-ray-010.html`
- `external/wpt/css/motion/offset-path-ray-out-of-flow-resize-002.html`
- `external/wpt/css/motion/offset-path-shape-circle-002.html`
- `external/wpt/css/motion/offset-path-url-001.html`
- `external/wpt/css/motion/offset-path-ray-018.html`
- `external/wpt/css/motion/offset-distance-009.html`
- `external/wpt/css/motion/offset-path-ray-line-clamp-002.html`
- `external/wpt/css/motion/offset-path-shape-circle-006.html`
- `external/wpt/css/motion/offset-path-shape-xywh-002.html`
- `external/wpt/css/motion/offset-path-string-001.html`
- `external/wpt/css/motion/offset-path-url-006.html`
- `external/wpt/css/motion/offset-path-shape-shape-002.html`
- `external/wpt/css/motion/offset-anchor-transform-box-fill-box-002.html`
- `external/wpt/css/motion/offset-path-ray-out-of-flow-resize-003.html`
- `external/wpt/css/motion/offset-path-shape-rect-002.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-005.html`
- `external/wpt/css/motion/inheritance.html`
- `external/wpt/css/motion/offset-path-ray-contain-002.html`
- `external/wpt/css/motion/offset-path-shape-xywh-003.html`
- `external/wpt/css/motion/offset-path-ray-coord-box-offset-position-normal-002.html`
- `external/wpt/css/motion/offset-anchor-transform-box-fill-box-001.html`
- `external/wpt/css/motion/offset-path-ray-013.html`
- `external/wpt/css/motion/offset-path-url-007.html`
- `external/wpt/css/motion/offset-path-ray-019.html`
- `external/wpt/css/motion/offset-path-shape-circle-004.html`
- `external/wpt/css/motion/offset-path-shape-rect-001.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-004.html`
- `external/wpt/css/motion/offset-path-ray-005.html`
- `external/wpt/css/motion/offset-path-string-003.html`
- `external/wpt/css/motion/offset-path-shape-circle-003.html`
- `external/wpt/css/motion/offset-path-shape-xywh-001.html`
- `external/wpt/css/motion/offset-distance-007.html`
- `external/wpt/css/motion/offset-distance-002.html`
- `external/wpt/css/motion/offset-path-ray-020.html`
- `external/wpt/css/motion/offset-path-huge-angle-turn-001-crash.html`
- `external/wpt/css/motion/offset-path-shape-polygon-002.html`
- `external/wpt/css/motion/offset-path-shape-polygon-003.html`
- `external/wpt/css/motion/offset-path-ray-016.html`
- `external/wpt/css/motion/offset-path-url-004.html`
- `external/wpt/css/motion/offset-path-url-003.html`
- `external/wpt/css/motion/offset-path-shape-ellipse-006.html`
- `external/wpt/css/motion/offset-path-ray-line-clamp-001.html`
- `external/wpt/css/motion/offset-path-url-change.html`
- `external/wpt/css/css-borders/border-shape/border-shape-ignore-radius-computed.html`
- `external/wpt/css/css-borders/border-shape/crashtests/border-shape-shape-arc-animation-crash.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-blur.html`
- `external/wpt/css/css-borders/border-shape/border-shape-ellipse-corner-keywords.tentative.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-outset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-hit-test-overflow-clip.html`
- `external/wpt/css/css-borders/border-shape/border-shape-stroke-invalidation.html`
- `external/wpt/css/css-borders/border-shape/border-shape-scrollable-overflow-viewport.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-clip-margin-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-border-style.html`
- `external/wpt/css/css-borders/border-shape/border-shape-inset-shadow-blur.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box-writing-mode.html`
- `external/wpt/css/css-borders/border-shape/border-shape-ignore-radius.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-extent-keywords.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-auto.html`
- `external/wpt/css/css-borders/border-shape/border-shape-replaced-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-dashed.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-circle.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-with-border-double-ellipse.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-overflow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-double-shape-default.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-child-clip.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double-shape.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-with-border.html`
- `external/wpt/css/css-borders/border-shape/border-shape-polygon-miter-limit.html`
- `external/wpt/css/css-borders/border-shape/border-shape-collapsed-shape-clips-background.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-semitransparent.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-composited-descendant.html`
- `external/wpt/css/css-borders/border-shape/border-shape-filter-drop-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-clip.html`
- `external/wpt/css/css-borders/border-shape/border-shape-ellipse-extent-keywords.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double-path-opaque-border.html`
- `external/wpt/css/css-borders/border-shape/border-shape-clips-background.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-transparent.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-replaced-iframe.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-hidden-child-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-hit-test-siblings.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-replaced-canvas.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-origin-border-box.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-clip-margin-hit-test-ref-boxes.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box-polygon.html`
- `external/wpt/css/css-borders/border-shape/border-shape-geometry-box.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-inset-blur.html`
- `external/wpt/css/css-borders/border-shape/border-shape-stacking-context-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-replaced-self.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-replaced-img.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-hit-test-overflow-clip-margin.html`
- `external/wpt/css/css-borders/border-shape/border-shape-scrollable-overflow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box-siblings.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double-shape-with-thin-rounded-inset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-with-border-ellipse.html`
- `external/wpt/css/css-borders/border-shape/border-shape-circle-hit-test.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-outside-border-box-scroller.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hover-overflow-clip-children.html`
- `external/wpt/css/css-borders/border-shape/border-shape-half-border-box-default.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-with-thin-rounded-inset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-negative-spread.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-origin.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-overflow-clip-children.html`
- `external/wpt/css/css-borders/border-shape/border-shape-hit-test-protrusion.html`
- `external/wpt/css/css-borders/border-shape/border-shape-inset-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-double.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow-ellipse.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-dotted.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-auto-forms.html`
- `external/wpt/css/css-borders/border-shape/border-shape-inset-shadow-negative-spread.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-inset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-bounding-client-rect.html`
- `external/wpt/css/css-borders/border-shape/border-shape-animation.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-auto-with-border.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-extents.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-dynamic-color.html`
- `external/wpt/css/css-borders/border-shape/border-shape-stroke-from-border.html`
- `external/wpt/css/css-borders/border-shape/border-shape-inner-outer.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-invalidation.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-ridge.html`
- `external/wpt/css/css-borders/border-shape/border-shape-combined-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-two-shapes-shadow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow-solid-background.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-groove.html`
- `external/wpt/css/css-borders/border-shape/border-shape-shape-arc-miter-limit.html`
- `external/wpt/css/css-borders/border-shape/border-shape-background-repeat.html`
- `external/wpt/css/css-borders/border-shape/border-shape-overflow.html`
- `external/wpt/css/css-borders/border-shape/border-shape-outline-offset.html`
- `external/wpt/css/css-borders/border-shape/border-shape-absolute-coords-shape.tentative.html`

</details>

### Security review: Passed

- The parser uses the existing token-stream helpers (dashed idents, identifiers, non-negative lengths) inside a RestoringBlockGuard, with no index arithmetic on untrusted input.
- The paths are GC objects (Member in LayoutBoxRareData, traced), holding only geometry; nothing keeps raw pointers to layout objects or elements.
- Geometry is float math on layout rects, clamped lengths and fixed-size std::array storage; division only by non-zero vector components or lengths.
- No script runs during style or layout, no new IPC, nothing cross-origin: the path only depends on where two elements of the same document are, which anchor positioning and script can already find out, and names stay tree-scoped through the existing anchor lookup.
- Independent review: ok after fixes (two compile errors, a style copy made during paint, and an unbounded float-to-int conversion now saturating).
- connector() only reads layout geometry the anchor-positioning code already exposes, through the same AnchorMap and anchor-scope rules as anchor(), so it reveals nothing new across tree scopes or origins.
- All new GC references are traced.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/connectors`.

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

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
