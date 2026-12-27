# `outline-radius` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

107/107 proposal tests; web_tests: 28 tests ran as expected, 1 didn't: New failures: wpt_internal/outline-radius/edge-cases.html

Ran 2026-12-25 00:26 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 0.5 minutes.

58 tests: 56 passed, 1 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/outline-radius/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A length and a percentage interpolate to a calc()
    assert_equals: expected &quot;calc(5px + 10%)&quot; but got &quot;calc(10% + 5px)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/outline-radius/outline-radius-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>56 passed</summary>

- `outline-radius/tests/outline-radius-animation.html` (13/13 subtests)
- `outline-radius/tests/outline-radius-auto-cases.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-auto.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-box-unchanged.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-computed.html` (15/15 subtests)
- `outline-radius/tests/outline-radius-corner-shape.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-corners.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-explicit.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-fragments-columns.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-fragments.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-ink-overflow.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-negative-offset.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-not-border.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-offset.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-outer-small.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-overlap.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-painting-order.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-parsing.html` (48/48 subtests)
- `outline-radius/tests/outline-radius-percent-ellipse.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-percent.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-replaced-elements.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-replaced.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-scale-thick.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-scale.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-style-none.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-styles.html` (1/1 subtests)
- `outline-radius/tests/outline-radius-unchanged.html` (7/7 subtests)
- `outline-radius/tests/outline-radius-zero.html` (1/1 subtests)
- `wpt_internal/outline-radius/outline-radius-styles.html`
- `wpt_internal/outline-radius/outline-radius-corner-shape.html`
- `wpt_internal/outline-radius/outline-radius-not-border.html`
- `wpt_internal/outline-radius/outline-radius-replaced-elements.html`
- `wpt_internal/outline-radius/outline-radius-overlap.html`
- `wpt_internal/outline-radius/outline-radius-explicit.html`
- `wpt_internal/outline-radius/outline-radius-computed.html`
- `wpt_internal/outline-radius/outline-radius-replaced.html`
- `wpt_internal/outline-radius/outline-radius-animation.html`
- `wpt_internal/outline-radius/outline-radius-unchanged.html`
- `wpt_internal/outline-radius/outline-radius-scale.html`
- `wpt_internal/outline-radius/outline-radius-parsing.html`
- `wpt_internal/outline-radius/outline-radius-style-none.html`
- `wpt_internal/outline-radius/outline-radius-auto-cases.html`
- `wpt_internal/outline-radius/outline-radius-fragments-columns.html`
- `wpt_internal/outline-radius/outline-radius-negative-offset.html`
- `wpt_internal/outline-radius/outline-radius-percent.html`
- `wpt_internal/outline-radius/outline-radius-auto.html`
- `wpt_internal/outline-radius/outline-radius-zero.html`
- `wpt_internal/outline-radius/outline-radius-corners.html`
- `wpt_internal/outline-radius/outline-radius-ink-overflow.html`
- `wpt_internal/outline-radius/outline-radius-painting-order.html`
- `wpt_internal/outline-radius/outline-radius-fragments.html`
- `wpt_internal/outline-radius/outline-radius-percent-ellipse.html`
- `wpt_internal/outline-radius/outline-radius-outer-small.html`
- `wpt_internal/outline-radius/outline-radius-offset.html`
- `wpt_internal/outline-radius/outline-radius-scale-thick.html`
- `wpt_internal/outline-radius/outline-radius-box-unchanged.html`

</details>

### Memory safety: Not passed

298 tests ran as expected (293 passed, 5 didn't), 23 didn't: 22 of them also fail without the feature. New failures: wpt_internal/outline-radius/edge-cases.html

Ran 2026-12-25 00:26 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 5.7 minutes.

322 tests: 293 passed, 1 skipped, 5 expected failures, 22 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/outline-radius/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A length and a percentage interpolate to a calc()
    assert_equals: expected &quot;calc(5px + 10%)&quot; but got &quot;calc(10% + 5px)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/borders/bidi-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210F1D0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210EEF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/scaled-border-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021120E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02107A10 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021105F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/rtl-border-05.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02107B30 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-padding.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02112D40 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-huge-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210EF80 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021038A8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-with-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02113078 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103BF8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-all.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021055D8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02107860 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-border-radius.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84021036F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-percent.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402107120 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-scaled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210FC88 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84021130A0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-split-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210F568 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-009a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210F188 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210EC10 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image-outset.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210CE50 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-with-composited-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402107288 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84021056C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-outset-split-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210B740 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [24500:6336:1224/161843.158:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [24500:6336:1224/161843.159:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007E8402114538 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-ratio.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [10452:27112:1224/161953.729:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [10452:27112:1224/161953.729:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007E84021163E0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-focus.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;invalidations&quot;: [
          [583, 0, 217, 235]
        ]
      }
    ]
  }</pre>

  </details>
- `wpt_internal/outline-radius/outline-radius-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>293 passed</summary>

- `wpt_internal/outline-radius/outline-radius-scale-thick.html`
- `wpt_internal/outline-radius/outline-radius-percent-ellipse.html`
- `wpt_internal/outline-radius/outline-radius-outer-small.html`
- `wpt_internal/outline-radius/outline-radius-percent.html`
- `wpt_internal/outline-radius/outline-radius-box-unchanged.html`
- `wpt_internal/outline-radius/outline-radius-fragments-columns.html`
- `wpt_internal/outline-radius/outline-radius-style-none.html`
- `wpt_internal/outline-radius/outline-radius-zero.html`
- `wpt_internal/outline-radius/outline-radius-corners.html`
- `wpt_internal/outline-radius/outline-radius-corner-shape.html`
- `wpt_internal/outline-radius/outline-radius-auto.html`
- `wpt_internal/outline-radius/outline-radius-parsing.html`
- `wpt_internal/outline-radius/outline-radius-offset.html`
- `wpt_internal/outline-radius/outline-radius-explicit.html`
- `wpt_internal/outline-radius/outline-radius-ink-overflow.html`
- `wpt_internal/outline-radius/outline-radius-overlap.html`
- `wpt_internal/outline-radius/outline-radius-negative-offset.html`
- `wpt_internal/outline-radius/outline-radius-replaced.html`
- `wpt_internal/outline-radius/outline-radius-computed.html`
- `wpt_internal/outline-radius/outline-radius-animation.html`
- `wpt_internal/outline-radius/outline-radius-painting-order.html`
- `wpt_internal/outline-radius/outline-radius-not-border.html`
- `wpt_internal/outline-radius/outline-radius-styles.html`
- `wpt_internal/outline-radius/outline-radius-unchanged.html`
- `wpt_internal/outline-radius/outline-radius-auto-cases.html`
- `wpt_internal/outline-radius/outline-radius-fragments.html`
- `wpt_internal/outline-radius/outline-radius-scale.html`
- `wpt_internal/outline-radius/outline-radius-replaced-elements.html`
- `external/wpt/css/css-backgrounds/parsing/background-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand-serialization.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-computed.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-computed.sub.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-valid.html`
- `fast/borders/mixed-border-styles.html`
- `fast/borders/outline-rounded-border.html`
- `fast/borders/negative-border-width.html`
- `fast/borders/cornerShapeOutlineGroove.html`
- `fast/borders/cornerShapeColorJoin05.html`
- `fast/borders/border-radius-complex-inner.html`
- `fast/borders/only-one-border-with-width.html`
- `fast/borders/border-radius-different-width-001-double.html`
- `fast/borders/inline-mask-overlay-image-outset.html`
- `fast/borders/border-image-repeat-space-horiz.html`
- `fast/borders/fieldsetBorderRadius.html`
- `fast/borders/cornerShapeConcaveShadowSpread.html`
- `fast/borders/border-radius-wide-border-03.html`
- `fast/borders/borderRadiusDotted06.html`
- `fast/borders/border-image-slice-omission.html`
- `fast/borders/cornerShapeDotted01.html`
- `fast/borders/outline-negative-start.html`
- `fast/borders/cornerShapeDouble.html`
- `fast/borders/cornerShapeColorJoin07.html`
- `fast/borders/border-left-right-same-bottom-different-color.html`
- `fast/borders/borderRadiusSolid01.html`
- `fast/borders/cornerShapeOutlineSolidBevel.html`
- `fast/borders/border-radius-with-box-shadow.html`
- `fast/borders/border-image-width-numbers-computed-style.html`
- `fast/borders/borderRadiusDouble04.html`
- `fast/borders/borderRadiusDashed01.html`
- `fast/borders/cornerShapeRadiiOverlap002.html`
- `fast/borders/border-radii-computed-style-zero-value.html`
- `fast/borders/cornerShapeColorJoin08.html`
- `fast/borders/border-image-rotate-transform.html`
- `fast/borders/borderRadiusArcs01.html`
- `fast/borders/cornerShapeColorJoin01.html`
- `fast/borders/borderShapeDashedPolygon.html`
- `fast/borders/cornerShapeOutlineDotted03.html`
- `fast/borders/borderRadiusDashed06.html`
- `fast/borders/mixed-border-styles-radius.html`
- `fast/borders/borderRadiusMultiColors01.html`
- `fast/borders/border-radius-mask-canvas-border.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius001.html`
- `fast/borders/border-radius-mask-video-crash.html`
- `fast/borders/border-color-visited.html`
- `fast/borders/dotted-border-ajoining-thick.html`
- `fast/borders/rtl-border-01.html`
- `fast/borders/border-image-massive-scale.html`
- `fast/borders/borderRadiusDashed05.html`
- `fast/borders/border-shadow-large-radius.html`
- `fast/borders/border-image-repeat.html`
- `fast/borders/border-image-parsing-support.html`
- `fast/borders/borderRadiusDotted05.html`
- `fast/borders/border-image-should-not-display.html`
- `fast/borders/border-radius-iframe.html`
- `fast/borders/borderRadiusDotted01.html`
- `fast/borders/border-image-scaled-gradient.html`
- `fast/borders/rtl-border-02.html`
- `fast/borders/border-radius-wide-border-06.html`
- `fast/borders/border-image-width-negative.html`
- `fast/borders/border-radius-constraints-double.html`
- `fast/borders/border-image-inherits-with-border.html`
- `fast/borders/borderRadiusDouble01.html`
- `fast/borders/empty-border-radius.html`
- `fast/borders/border-large-radius-opposite-wide-edge.html`
- `fast/borders/table-borders.html`
- `fast/borders/border-radius-parsing.html`
- `fast/borders/borderRadiusDouble06.html`
- `fast/borders/border-width-percent.html`
- `fast/borders/borderShapeDottedShape.html`
- `fast/borders/borderRadiusDashed02.html`
- `fast/borders/cornerShapeOutlineSolid.html`
- `fast/borders/borderRadiusOutset01.html`
- `fast/borders/borderRadiusGroove01.html`
- `fast/borders/cornerShapeOutlineDouble.html`
- `fast/borders/border-styles-split.html`
- `fast/borders/border-radius-valid-border-clipping.html`
- `fast/borders/border-radius-with-box-shadow-01.html`
- `fast/borders/transparent-currentcolor-crash.html`
- `fast/borders/border-image-omit-right-slice.html`
- `fast/borders/cornerShapeOutlineDashedBevel.html`
- `fast/borders/double-1px-border-assert.html`
- `fast/borders/cornerShapeOutlineAuto.html`
- `fast/borders/border-radius-wide-border-01.html`
- `fast/borders/borderRadiusDashed04.html`
- `fast/borders/border-radius-wide-border-02.html`
- `fast/borders/borderRadiusDotted02.html`
- `fast/borders/borderRadiusDotted03.html`
- `fast/borders/border-image-source.html`
- `fast/borders/cornerShapeColorJoin09.html`
- `fast/borders/border-image-fill-inline-no-border.html`
- `fast/borders/border-antialiasing.html`
- `fast/borders/border-radius-position.html`
- `fast/borders/cornerShapeOutlineRidge.html`
- `fast/borders/cornerShapeColorJoin06.html`
- `fast/borders/border-image-scrambled.html`
- `fast/borders/borderRadiusDouble08.html`
- `fast/borders/border-image-outset-in-shorthand.html`
- `fast/borders/border-radius-circle.html`
- `fast/borders/borderRadiusInset01.html`
- `fast/borders/border-image-width-rounding.html`
- `fast/borders/borderRadiusDouble05.html`
- `fast/borders/border-image-side-reduction.html`
- `fast/borders/border-image-repeat-space-non-multiple.html`
- `fast/borders/overflow-hidden-border-radius-force-backing-store.html`
- `fast/borders/border-radius-with-layer.html`
- `fast/borders/border-image-reset-by-border-shorthand.html`
- `fast/borders/border-image-trumps-radius.html`
- `fast/borders/corner-webexposed.html`
- `fast/borders/0px-borders-no-line-height.html`
- `fast/borders/borderShapeDoublePolygon.html`
- `fast/borders/extreme-outline-offset-crash.html`
- `fast/borders/border-image-width-numbers.html`
- `fast/borders/border-radius-with-empty-inner-border.html`
- `fast/borders/border-image-repeat-space-both.html`
- `fast/borders/cornerShapeTriangle.html`
- `fast/borders/rtl-border-04.html`
- `fast/borders/cornerShapeSingleRadius.html`
- `fast/borders/border-image-slices.html`
- `fast/borders/border-radius-groove-01.html`
- `fast/borders/cornerShapeOutlineOffset.html`
- `fast/borders/cornerShapeOutlineNegative.html`
- `fast/borders/borderRadiusRidge01.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius002.html`
- `fast/borders/border-radius-constraints.html`
- `fast/borders/cornerShapeColorJoin04.html`
- `fast/borders/border-image-slice-parsing-support.html`
- `fast/borders/border-image-01.html`
- `fast/borders/border-radius-mask-canvas-with-shadow.html`
- `fast/borders/borderRadiusSolid04.html`
- `fast/borders/thin-dotted-borders.html`
- `fast/borders/borderRadiusDouble03.html`
- `fast/borders/cornerShapeDashed01.html`
- `fast/borders/borderRadiusDouble09.html`
- `fast/borders/border-image-svg-zoomed.html`
- `fast/borders/border-nearly-zero-alpha-crash.html`
- `fast/borders/border-image-repeat-round.html`
- `fast/borders/border-width-below-1.html`
- `fast/borders/cornerShapeOutlineGreaterThanRadius.html`
- `fast/borders/cornerShapeRadiiOverlap003.html`
- `fast/borders/border-image-slice-constrained.html`
- `fast/borders/border-radius-different-width-001.html`
- `fast/borders/cornerShapeOutlineSolidPartial.html`
- `fast/borders/cornerShapeOutlineAuto-offset.html`
- `fast/borders/border-inner-bleed.html`
- `fast/borders/rtl-border-03.html`
- `fast/borders/border-image-outset.html`
- `fast/borders/border-radius-groove-03.html`
- `fast/borders/borderRadiusSlope.html`
- `fast/borders/border-radius-complex-inner-double.html`
- `fast/borders/border-radius-inline-flow.html`
- `fast/borders/border-image-slice-rounding.html`
- `fast/borders/inline-mask-overlay-image-outset-vertical-rl.html`
- `fast/borders/border-mixed-alpha.html`
- `fast/borders/border-image-scale-transform.html`
- `fast/borders/mixed-border-styles-radius2.html`
- `fast/borders/cornerShapeColorJoin02.html`
- `fast/borders/border-box-overflow-crash.html`
- `fast/borders/cornerShapeGroove.html`
- `fast/borders/borderRadiusDouble02.html`
- `fast/borders/webkit-border-radius.html`
- `fast/borders/borderRadiusDotted04.html`
- `fast/borders/border-radius-groove-02.html`
- `fast/borders/borderRadiusAllStylesAllCorners.html`
- `fast/borders/border-radius-wide-border-05.html`
- `fast/borders/borderRadiusDashed03.html`
- `fast/borders/cornerShapeRadiiOverlap004.html`
- `fast/borders/border-radius-child.html`
- `fast/borders/borderRadiusGroove02.html`
- `fast/borders/cornerShapeOutlineDotted02.html`
- `fast/borders/different-color-borders.html`
- `fast/borders/inline-mask-overlay-image.html`
- `fast/borders/cornerShapeTriangle002.html`
- `fast/borders/cornerShapeColorJoin03.html`
- `fast/borders/border-image-fill-no-border.html`
- `fast/borders/cornerShapeRadiiOverlap001.html`
- `fast/borders/borderRadiusDouble07.html`
- `fast/borders/cornerShapeConcaveOutlineOffset.html`
- `fast/borders/cornerShapeRidge.html`
- `fast/borders/cornerShapeHyperellipseSmallRadius.html`
- `fast/borders/cornerShapeConcaveShadowOffset.html`
- `fast/borders/borderRadiusInvalidColor.html`
- `fast/borders/border-mixed-alpha2.html`
- `fast/borders/borderRadiusMultiColors02.html`
- `fast/borders/dashed-1px-with-border-radius.html`
- `fast/borders/cornerShapeOutlineDotted.html`
- `fast/borders/border-radius-inset-outset.html`
- `fast/borders/borderRadiusSolid03.html`
- `fast/borders/short-border-plus-large-rounded-radii-bleed.html`
- `fast/borders/border-radius-background-constrained.html`
- `fast/borders/borderRadiusSolid02.html`
- `fast/borders/border-image-longhand.html`
- `fast/borders/border-image-outset-split-inline.html`
- `fast/borders/border-radius-wide-border-04.html`
- `fast/borders/0px-borders.html`
- `paint/roundedrects/input-with-rounded-rect-and-shadow.html`
- `paint/roundedrects/composited-overflow-and-border-radius-clip.html`
- `paint/roundedrects/circle-with-shadow.html`
- `paint/roundedrects/degenerate-radius-assert.html`
- `paint/invalidation/outline/focus-ring-for-anchor.html`
- `paint/invalidation/outline/continuation-after-outline.html`
- `paint/invalidation/outline/outline-inset.html`
- `paint/invalidation/outline/outline-change-repaint.html`
- `paint/invalidation/outline/focus-ring-continuation-move-crash.html`
- `paint/invalidation/outline/layer-child-outline.html`
- `paint/invalidation/outline/border-radius-with-outline.html`
- `paint/invalidation/outline/outline-shrinking.html`
- `paint/invalidation/outline/focus-ring-on-inline-continuation-move.html`
- `paint/invalidation/outline/outline-add-repaint.html`
- `paint/invalidation/outline/focus-ring-for-anchor1.html`
- `paint/invalidation/outline/focus-ring.html`
- `paint/invalidation/outline/outline-containing-image-in-non-standard-mode.html`
- `paint/invalidation/outline/outline-change-continuations.html`
- `paint/invalidation/outline/outline-become-not-affected-by-descendant.html`
- `paint/invalidation/outline/border-outline-0.html`
- `paint/invalidation/outline/outline-auto-descendant-transform.html`
- `paint/invalidation/outline/outline-continuations.html`
- `paint/invalidation/outline/focus-continuations.html`
- `paint/invalidation/outline/outline-current-color.html`
- `paint/invalidation/outline/outline-not-affected-by-descendant.html`
- `paint/invalidation/outline/focus-ring-on-child-move.html`
- `paint/invalidation/outline/outline-child-repaint.html`
- `paint/invalidation/outline/outline-change-invalidation.html`
- `paint/invalidation/outline/focus-layers.html`
- `paint/invalidation/outline/outline-become-affected-by-descendant.html`
- `paint/invalidation/outline/outline-change-offset.html`
- `paint/invalidation/outline/focus-ring-on-continuation-move.html`
- `paint/invalidation/outline/inline-outline-repaint-2.html`
- `paint/invalidation/outline/outline-repaint-glitch.html`
- `paint/invalidation/outline/focus-enable-continuations.html`
- `paint/invalidation/outline/outline-change-vertical-rl.html`

</details>

### Regressions: Passed

270 tests ran as expected (265 passed, 5 didn't), 22 didn't: 22 of them also fail without the feature.

Ran 2026-12-25 00:26 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 2.6 minutes.

292 tests: 265 passed, 5 expected failures, 22 known failures.

#### Didn't pass or didn't run

- `fast/borders/border-radius-mask-canvas-padding.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E402103860 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000010E402107890 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000010E402103A10 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065DC021034F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065DC0210D718 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-percent.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065DC02103668 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065DC021115D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065DC021057E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-huge-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002A2C021104E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-border-radius.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002A2C021036B0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-all.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002A2C0210E978 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000010E402107650 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image-outset.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002A2C0210C7A0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/scaled-border-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E4021121E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-with-composited-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E40210ADE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-009a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E402103E48 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E40210ECA0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E40210BEB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-with-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E402107218 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-scaled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E40210FF68 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/rtl-border-05.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061E40210FA20 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-split-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002A2C02112240 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-focus.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;invalidations&quot;: [
          [583, 0, 217, 235]
        ]
      }
    ]
  }</pre>

  </details>
- `fast/borders/border-radius-mask-video-ratio.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [12688:34508:1224/162412.399:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [12688:34508:1224/162412.400:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00002A2C0210CB60 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [2064:47888:1224/162405.304:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [2064:47888:1224/162405.304:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 000061E402105708 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [34164:48384:1224/162422.795:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [34164:48384:1224/162422.796:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 000065DC02110878 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-outset-split-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002A2C0210F000 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>265 passed</summary>

- `fast/borders/border-image-fill-no-border.html`
- `fast/borders/border-radius-constraints.html`
- `fast/borders/borderRadiusSolid03.html`
- `fast/borders/cornerShapeColorJoin05.html`
- `fast/borders/webkit-border-radius.html`
- `fast/borders/border-radius-inline-flow.html`
- `fast/borders/border-image-svg-zoomed.html`
- `fast/borders/dashed-1px-with-border-radius.html`
- `fast/borders/borderRadiusArcs01.html`
- `fast/borders/cornerShapeOutlineDotted02.html`
- `fast/borders/border-radius-wide-border-06.html`
- `fast/borders/border-styles-split.html`
- `fast/borders/border-image-outset.html`
- `fast/borders/cornerShapeDashed01.html`
- `fast/borders/cornerShapeOutlineAuto-offset.html`
- `fast/borders/cornerShapeHyperellipseSmallRadius.html`
- `fast/borders/borderRadiusDouble07.html`
- `fast/borders/0px-borders-no-line-height.html`
- `fast/borders/border-radius-groove-02.html`
- `fast/borders/cornerShapeRadiiOverlap002.html`
- `fast/borders/inline-mask-overlay-image-outset.html`
- `fast/borders/borderRadiusDotted01.html`
- `fast/borders/border-radius-inset-outset.html`
- `fast/borders/borderRadiusSolid02.html`
- `fast/borders/borderRadiusInset01.html`
- `fast/borders/borderRadiusAllStylesAllCorners.html`
- `fast/borders/mixed-border-styles-radius2.html`
- `fast/borders/cornerShapeColorJoin04.html`
- `fast/borders/outline-negative-start.html`
- `fast/borders/border-antialiasing.html`
- `fast/borders/border-radius-wide-border-05.html`
- `fast/borders/only-one-border-with-width.html`
- `fast/borders/cornerShapeConcaveShadowSpread.html`
- `fast/borders/borderRadiusDashed05.html`
- `fast/borders/cornerShapeOutlineDotted03.html`
- `fast/borders/border-radius-with-layer.html`
- `fast/borders/cornerShapeConcaveOutlineOffset.html`
- `fast/borders/border-image-slice-constrained.html`
- `fast/borders/borderRadiusDouble03.html`
- `fast/borders/cornerShapeOutlineNegative.html`
- `fast/borders/border-large-radius-opposite-wide-edge.html`
- `fast/borders/cornerShapeOutlineGreaterThanRadius.html`
- `fast/borders/border-image-width-negative.html`
- `fast/borders/border-image-slice-omission.html`
- `fast/borders/cornerShapeOutlineDotted.html`
- `fast/borders/overflow-hidden-border-radius-force-backing-store.html`
- `fast/borders/border-shadow-large-radius.html`
- `fast/borders/border-radius-wide-border-04.html`
- `fast/borders/border-radii-computed-style-zero-value.html`
- `fast/borders/border-image-parsing-support.html`
- `fast/borders/border-radius-with-box-shadow.html`
- `fast/borders/borderRadiusGroove01.html`
- `fast/borders/fieldsetBorderRadius.html`
- `fast/borders/extreme-outline-offset-crash.html`
- `fast/borders/border-image-repeat-round.html`
- `fast/borders/borderRadiusDashed06.html`
- `fast/borders/cornerShapeOutlineDouble.html`
- `fast/borders/borderShapeDottedShape.html`
- `fast/borders/borderRadiusDouble02.html`
- `fast/borders/borderRadiusMultiColors02.html`
- `fast/borders/border-image-outset-split-inline.html`
- `fast/borders/thin-dotted-borders.html`
- `fast/borders/border-radius-position.html`
- `fast/borders/borderRadiusDashed01.html`
- `fast/borders/borderRadiusRidge01.html`
- `fast/borders/cornerShapeRadiiOverlap004.html`
- `fast/borders/cornerShapeOutlineOffset.html`
- `fast/borders/border-radius-wide-border-03.html`
- `fast/borders/border-image-scaled-gradient.html`
- `fast/borders/border-radius-background-constrained.html`
- `fast/borders/borderRadiusDotted06.html`
- `fast/borders/rtl-border-03.html`
- `fast/borders/borderShapeDoublePolygon.html`
- `fast/borders/borderRadiusDotted05.html`
- `fast/borders/border-color-visited.html`
- `fast/borders/rtl-border-04.html`
- `fast/borders/different-color-borders.html`
- `fast/borders/border-radius-wide-border-02.html`
- `fast/borders/border-image-reset-by-border-shorthand.html`
- `fast/borders/cornerShapeColorJoin06.html`
- `fast/borders/cornerShapeOutlineDashedBevel.html`
- `fast/borders/cornerShapeRadiiOverlap003.html`
- `fast/borders/cornerShapeColorJoin03.html`
- `fast/borders/cornerShapeDotted01.html`
- `fast/borders/border-image-01.html`
- `fast/borders/borderRadiusSlope.html`
- `fast/borders/border-image-omit-right-slice.html`
- `fast/borders/borderRadiusMultiColors01.html`
- `fast/borders/rtl-border-01.html`
- `fast/borders/cornerShapeConcaveShadowOffset.html`
- `fast/borders/border-image-rotate-transform.html`
- `fast/borders/borderRadiusDouble05.html`
- `fast/borders/border-width-below-1.html`
- `fast/borders/border-nearly-zero-alpha-crash.html`
- `fast/borders/border-left-right-same-bottom-different-color.html`
- `fast/borders/border-image-massive-scale.html`
- `fast/borders/border-radius-wide-border-01.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius001.html`
- `fast/borders/cornerShapeOutlineRidge.html`
- `fast/borders/corner-webexposed.html`
- `fast/borders/borderRadiusDouble09.html`
- `fast/borders/rtl-border-02.html`
- `fast/borders/borderShapeDashedPolygon.html`
- `fast/borders/cornerShapeSingleRadius.html`
- `fast/borders/cornerShapeTriangle.html`
- `fast/borders/border-radius-mask-canvas-border.html`
- `fast/borders/borderRadiusSolid04.html`
- `fast/borders/border-radius-groove-03.html`
- `fast/borders/borderRadiusOutset01.html`
- `fast/borders/borderRadiusDotted03.html`
- `fast/borders/borderRadiusGroove02.html`
- `fast/borders/double-1px-border-assert.html`
- `fast/borders/border-radius-with-box-shadow-01.html`
- `fast/borders/borderRadiusDouble04.html`
- `fast/borders/border-box-overflow-crash.html`
- `fast/borders/cornerShapeColorJoin07.html`
- `fast/borders/mixed-border-styles-radius.html`
- `fast/borders/negative-border-width.html`
- `fast/borders/cornerShapeColorJoin01.html`
- `fast/borders/cornerShapeColorJoin02.html`
- `fast/borders/border-image-trumps-radius.html`
- `fast/borders/border-radius-different-width-001.html`
- `fast/borders/border-image-side-reduction.html`
- `fast/borders/cornerShapeDouble.html`
- `fast/borders/border-mixed-alpha2.html`
- `fast/borders/border-image-slices.html`
- `fast/borders/cornerShapeTriangle002.html`
- `fast/borders/border-image-width-rounding.html`
- `fast/borders/cornerShapeOutlineGroove.html`
- `fast/borders/dotted-border-ajoining-thick.html`
- `fast/borders/border-radius-iframe.html`
- `fast/borders/border-image-repeat-space-non-multiple.html`
- `fast/borders/border-radius-circle.html`
- `fast/borders/border-image-repeat-space-both.html`
- `fast/borders/borderRadiusDashed03.html`
- `fast/borders/border-radius-complex-inner.html`
- `fast/borders/border-radius-groove-01.html`
- `fast/borders/cornerShapeOutlineAuto.html`
- `fast/borders/inline-mask-overlay-image.html`
- `fast/borders/border-image-longhand.html`
- `fast/borders/border-radius-with-empty-inner-border.html`
- `fast/borders/border-radius-mask-video-crash.html`
- `fast/borders/borderRadiusDouble06.html`
- `fast/borders/border-image-slice-parsing-support.html`
- `fast/borders/borderRadiusDouble08.html`
- `fast/borders/cornerShapeGroove.html`
- `fast/borders/mixed-border-styles.html`
- `fast/borders/border-radius-valid-border-clipping.html`
- `fast/borders/border-image-slice-rounding.html`
- `fast/borders/border-image-source.html`
- `fast/borders/borderRadiusDashed04.html`
- `fast/borders/cornerShapeRidge.html`
- `fast/borders/cornerShapeColorJoin09.html`
- `fast/borders/border-radius-child.html`
- `fast/borders/border-image-inherits-with-border.html`
- `fast/borders/border-radius-different-width-001-double.html`
- `fast/borders/borderRadiusDashed02.html`
- `fast/borders/cornerShapeRadiiOverlap001.html`
- `fast/borders/0px-borders.html`
- `fast/borders/border-inner-bleed.html`
- `fast/borders/border-image-should-not-display.html`
- `fast/borders/border-image-fill-inline-no-border.html`
- `fast/borders/borderRadiusDouble01.html`
- `fast/borders/outline-rounded-border.html`
- `fast/borders/border-image-width-numbers-computed-style.html`
- `fast/borders/border-image-scrambled.html`
- `fast/borders/cornerShapeOutlineSolidBevel.html`
- `fast/borders/border-image-outset-in-shorthand.html`
- `fast/borders/transparent-currentcolor-crash.html`
- `fast/borders/border-image-repeat-space-horiz.html`
- `fast/borders/border-image-scale-transform.html`
- `fast/borders/cornerShapeOutlineSolidPartial.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius002.html`
- `fast/borders/short-border-plus-large-rounded-radii-bleed.html`
- `fast/borders/border-image-width-numbers.html`
- `fast/borders/border-image-repeat.html`
- `fast/borders/borderRadiusInvalidColor.html`
- `fast/borders/borderRadiusSolid01.html`
- `fast/borders/border-radius-parsing.html`
- `fast/borders/table-borders.html`
- `fast/borders/cornerShapeOutlineSolid.html`
- `fast/borders/inline-mask-overlay-image-outset-vertical-rl.html`
- `fast/borders/border-mixed-alpha.html`
- `fast/borders/cornerShapeColorJoin08.html`
- `fast/borders/border-radius-mask-canvas-with-shadow.html`
- `fast/borders/border-width-percent.html`
- `fast/borders/empty-border-radius.html`
- `fast/borders/border-radius-complex-inner-double.html`
- `fast/borders/borderRadiusDotted02.html`
- `fast/borders/borderRadiusDotted04.html`
- `fast/borders/border-radius-constraints-double.html`
- `paint/roundedrects/circle-with-shadow.html`
- `paint/roundedrects/input-with-rounded-rect-and-shadow.html`
- `paint/roundedrects/composited-overflow-and-border-radius-clip.html`
- `paint/roundedrects/degenerate-radius-assert.html`
- `paint/invalidation/outline/outline-containing-image-in-non-standard-mode.html`
- `paint/invalidation/outline/outline-change-repaint.html`
- `paint/invalidation/outline/outline-current-color.html`
- `paint/invalidation/outline/outline-add-repaint.html`
- `paint/invalidation/outline/inline-outline-repaint-2.html`
- `paint/invalidation/outline/focus-ring-on-inline-continuation-move.html`
- `paint/invalidation/outline/outline-not-affected-by-descendant.html`
- `paint/invalidation/outline/focus-ring-on-child-move.html`
- `paint/invalidation/outline/outline-continuations.html`
- `paint/invalidation/outline/border-radius-with-outline.html`
- `paint/invalidation/outline/layer-child-outline.html`
- `paint/invalidation/outline/border-outline-0.html`
- `paint/invalidation/outline/outline-repaint-glitch.html`
- `paint/invalidation/outline/outline-change-continuations.html`
- `paint/invalidation/outline/focus-continuations.html`
- `paint/invalidation/outline/focus-layers.html`
- `paint/invalidation/outline/outline-child-repaint.html`
- `paint/invalidation/outline/focus-ring-continuation-move-crash.html`
- `paint/invalidation/outline/focus-enable-continuations.html`
- `paint/invalidation/outline/outline-inset.html`
- `paint/invalidation/outline/outline-shrinking.html`
- `paint/invalidation/outline/focus-ring.html`
- `paint/invalidation/outline/continuation-after-outline.html`
- `paint/invalidation/outline/focus-ring-for-anchor1.html`
- `paint/invalidation/outline/outline-change-vertical-rl.html`
- `paint/invalidation/outline/outline-change-invalidation.html`
- `paint/invalidation/outline/focus-ring-on-continuation-move.html`
- `paint/invalidation/outline/focus-ring-for-anchor.html`
- `paint/invalidation/outline/outline-become-not-affected-by-descendant.html`
- `paint/invalidation/outline/outline-auto-descendant-transform.html`
- `paint/invalidation/outline/outline-change-offset.html`
- `paint/invalidation/outline/outline-become-affected-by-descendant.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-computed.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand-serialization.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand.html`
- `external/wpt/css/css-backgrounds/parsing/background-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-computed.sub.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-invalid.html`

</details>

### Security review: Passed

- Parsing reuses ConsumeRadii (bounded to four values per list, non-negative lengths), and ApplyValue only reads lists the parser built, with CHECKs on their length.
- Painting computes float radii, constrains them with FloatRoundedRect::ConstrainRadii, and only grows them by non-negative outline outsets; gfx::Rect clamps an inner edge that a negative offset collapses to zero size.
- No new GC objects held across calls, no script during style or paint, no IPC, nothing cross-origin.
- The ink-overflow rect is unchanged, so the outline can't paint outside the area it already invalidates.

Ran 2026-12-25 00:26 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: web_tests (the proposal's tests and the patch's own): All 8 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/outline-radius`.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

8 tests: 8 passed.

<details markdown="1"><summary>8 passed</summary>

- `wpt_internal/outline-radius/outline-radius-replaced.html`
- `wpt_internal/outline-radius/outline-radius-explicit.html`
- `wpt_internal/outline-radius/edge-cases.html`
- `wpt_internal/outline-radius/outline-radius-zero.html`
- `wpt_internal/outline-radius/outline-radius-parsing.html`
- `wpt_internal/outline-radius/outline-radius-overlap.html`
- `wpt_internal/outline-radius/outline-radius-not-border.html`
- `wpt_internal/outline-radius/outline-radius-auto.html`

</details>

## Memory safety

**Passed**: 278 tests ran as expected (273 passed, 5 didn't), 22 didn't: 22 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 5.9 minutes.

300 tests: 273 passed, 5 expected failures, 22 known failures.

### Didn't pass or didn't run

- `fast/borders/bidi-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107528 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02110CD8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210CBC0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-border-radius.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02109000 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/scaled-border-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210E480 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021121D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-huge-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210AEF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image-outset.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210EBF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-009a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402107808 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-split-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402112D88 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-scaled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402107248 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/rtl-border-05.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210B6C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-all.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402108E88 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402108BB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103DE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021127B0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107648 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-padding.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210EF08 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-with-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107268 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-with-composited-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021034A0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-percent.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402103608 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210EC90 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-focus.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;invalidations&quot;: [
          [583, 0, 217, 235]
        ]
      }
    ]
  }</pre>

  </details>
- `fast/borders/border-radius-mask-video-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [24828:2496:1216/235236.113:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:140] Failed to enum adapter by LUID
  [24828:2496:1216/235236.113:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:162] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007EB402114F20 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-outset-split-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B178 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-ratio.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021106E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [5372:34360:1216/235146.917:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:140] Failed to enum adapter by LUID
  [5372:34360:1216/235146.917:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:162] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007E9402112C20 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>273 passed</summary>

- `wpt_internal/outline-radius/outline-radius-parsing.html`
- `wpt_internal/outline-radius/edge-cases.html`
- `wpt_internal/outline-radius/outline-radius-auto.html`
- `wpt_internal/outline-radius/outline-radius-zero.html`
- `wpt_internal/outline-radius/outline-radius-not-border.html`
- `wpt_internal/outline-radius/outline-radius-replaced.html`
- `wpt_internal/outline-radius/outline-radius-explicit.html`
- `wpt_internal/outline-radius/outline-radius-overlap.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-computed.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-computed.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand-serialization.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-valid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-computed.sub.html`
- `external/wpt/css/css-backgrounds/parsing/background-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-invalid.html`
- `fast/borders/border-image-outset-in-shorthand.html`
- `fast/borders/border-image-fill-no-border.html`
- `fast/borders/cornerShapeColorJoin01.html`
- `fast/borders/cornerShapeRadiiOverlap003.html`
- `fast/borders/border-radius-with-box-shadow.html`
- `fast/borders/borderRadiusDouble08.html`
- `fast/borders/border-image-longhand.html`
- `fast/borders/border-width-below-1.html`
- `fast/borders/border-radius-wide-border-01.html`
- `fast/borders/cornerShapeOutlineDashedBevel.html`
- `fast/borders/border-image-slice-constrained.html`
- `fast/borders/borderRadiusDotted02.html`
- `fast/borders/border-image-slice-omission.html`
- `fast/borders/border-image-reset-by-border-shorthand.html`
- `fast/borders/border-radius-circle.html`
- `fast/borders/fieldsetBorderRadius.html`
- `fast/borders/border-image-repeat-round.html`
- `fast/borders/rtl-border-02.html`
- `fast/borders/borderRadiusDashed06.html`
- `fast/borders/cornerShapeColorJoin07.html`
- `fast/borders/border-image-svg-zoomed.html`
- `fast/borders/border-radius-wide-border-05.html`
- `fast/borders/border-image-omit-right-slice.html`
- `fast/borders/border-radius-with-layer.html`
- `fast/borders/borderRadiusArcs01.html`
- `fast/borders/cornerShapeRadiiOverlap001.html`
- `fast/borders/outline-negative-start.html`
- `fast/borders/border-radius-background-constrained.html`
- `fast/borders/borderRadiusAllStylesAllCorners.html`
- `fast/borders/mixed-border-styles-radius.html`
- `fast/borders/borderRadiusGroove01.html`
- `fast/borders/cornerShapeOutlineDotted.html`
- `fast/borders/borderRadiusRidge01.html`
- `fast/borders/borderRadiusInvalidColor.html`
- `fast/borders/border-image-width-numbers-computed-style.html`
- `fast/borders/cornerShapeOutlineDouble.html`
- `fast/borders/border-radius-wide-border-02.html`
- `fast/borders/border-color-visited.html`
- `fast/borders/borderRadiusSolid03.html`
- `fast/borders/borderRadiusDouble07.html`
- `fast/borders/border-image-scrambled.html`
- `fast/borders/border-image-rotate-transform.html`
- `fast/borders/rtl-border-01.html`
- `fast/borders/cornerShapeColorJoin05.html`
- `fast/borders/border-image-scaled-gradient.html`
- `fast/borders/border-radius-child.html`
- `fast/borders/border-radius-inset-outset.html`
- `fast/borders/border-box-overflow-crash.html`
- `fast/borders/negative-border-width.html`
- `fast/borders/cornerShapeDashed01.html`
- `fast/borders/cornerShapeHyperellipseSmallRadius.html`
- `fast/borders/cornerShapeColorJoin03.html`
- `fast/borders/only-one-border-with-width.html`
- `fast/borders/borderRadiusDotted06.html`
- `fast/borders/border-image-slice-rounding.html`
- `fast/borders/border-radius-constraints.html`
- `fast/borders/borderRadiusDouble04.html`
- `fast/borders/border-image-width-negative.html`
- `fast/borders/cornerShapeColorJoin02.html`
- `fast/borders/0px-borders.html`
- `fast/borders/borderRadiusDouble01.html`
- `fast/borders/border-image-width-numbers.html`
- `fast/borders/inline-mask-overlay-image-outset-vertical-rl.html`
- `fast/borders/short-border-plus-large-rounded-radii-bleed.html`
- `fast/borders/border-image-repeat.html`
- `fast/borders/cornerShapeOutlineOffset.html`
- `fast/borders/cornerShapeDouble.html`
- `fast/borders/borderRadiusDashed01.html`
- `fast/borders/borderRadiusInset01.html`
- `fast/borders/cornerShapeOutlineGroove.html`
- `fast/borders/dotted-border-ajoining-thick.html`
- `fast/borders/border-radius-parsing.html`
- `fast/borders/thin-dotted-borders.html`
- `fast/borders/borderRadiusSolid04.html`
- `fast/borders/rtl-border-03.html`
- `fast/borders/cornerShapeDotted01.html`
- `fast/borders/borderRadiusDouble03.html`
- `fast/borders/borderRadiusMultiColors02.html`
- `fast/borders/border-nearly-zero-alpha-crash.html`
- `fast/borders/border-radius-wide-border-04.html`
- `fast/borders/border-radius-complex-inner-double.html`
- `fast/borders/border-radius-valid-border-clipping.html`
- `fast/borders/inline-mask-overlay-image.html`
- `fast/borders/empty-border-radius.html`
- `fast/borders/borderRadiusGroove02.html`
- `fast/borders/cornerShapeRidge.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius001.html`
- `fast/borders/border-radius-inline-flow.html`
- `fast/borders/borderShapeDashedPolygon.html`
- `fast/borders/cornerShapeOutlineNegative.html`
- `fast/borders/borderRadiusDouble06.html`
- `fast/borders/border-width-percent.html`
- `fast/borders/cornerShapeOutlineAuto-offset.html`
- `fast/borders/border-radius-wide-border-06.html`
- `fast/borders/mixed-border-styles.html`
- `fast/borders/border-image-repeat-space-both.html`
- `fast/borders/cornerShapeTriangle.html`
- `fast/borders/border-shadow-large-radius.html`
- `fast/borders/cornerShapeOutlineDotted03.html`
- `fast/borders/borderRadiusOutset01.html`
- `fast/borders/borderRadiusDashed05.html`
- `fast/borders/borderRadiusDashed03.html`
- `fast/borders/cornerShapeColorJoin08.html`
- `fast/borders/border-radius-wide-border-03.html`
- `fast/borders/borderRadiusDashed02.html`
- `fast/borders/border-image-inherits-with-border.html`
- `fast/borders/border-image-outset.html`
- `fast/borders/cornerShapeConcaveOutlineOffset.html`
- `fast/borders/border-radius-groove-02.html`
- `fast/borders/cornerShapeOutlineRidge.html`
- `fast/borders/inline-mask-overlay-image-outset.html`
- `fast/borders/cornerShapeOutlineSolidBevel.html`
- `fast/borders/borderShapeDottedShape.html`
- `fast/borders/borderRadiusDashed04.html`
- `fast/borders/cornerShapeOutlineDotted02.html`
- `fast/borders/double-1px-border-assert.html`
- `fast/borders/border-radius-groove-01.html`
- `fast/borders/border-image-slice-parsing-support.html`
- `fast/borders/border-radius-with-box-shadow-01.html`
- `fast/borders/transparent-currentcolor-crash.html`
- `fast/borders/border-antialiasing.html`
- `fast/borders/cornerShapeGroove.html`
- `fast/borders/cornerShapeTriangle002.html`
- `fast/borders/border-image-repeat-space-horiz.html`
- `fast/borders/border-radius-mask-canvas-with-shadow.html`
- `fast/borders/border-image-01.html`
- `fast/borders/border-image-should-not-display.html`
- `fast/borders/border-image-outset-split-inline.html`
- `fast/borders/cornerShapeConcaveShadowSpread.html`
- `fast/borders/border-image-source.html`
- `fast/borders/cornerShapeOutlineGreaterThanRadius.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius002.html`
- `fast/borders/border-image-parsing-support.html`
- `fast/borders/border-radius-mask-video-crash.html`
- `fast/borders/border-image-repeat-space-non-multiple.html`
- `fast/borders/cornerShapeColorJoin06.html`
- `fast/borders/border-radius-complex-inner.html`
- `fast/borders/table-borders.html`
- `fast/borders/borderRadiusMultiColors01.html`
- `fast/borders/border-radius-mask-canvas-border.html`
- `fast/borders/borderRadiusDotted05.html`
- `fast/borders/different-color-borders.html`
- `fast/borders/border-image-massive-scale.html`
- `fast/borders/border-radius-constraints-double.html`
- `fast/borders/borderRadiusDouble09.html`
- `fast/borders/border-radius-iframe.html`
- `fast/borders/border-image-fill-inline-no-border.html`
- `fast/borders/borderRadiusSlope.html`
- `fast/borders/cornerShapeSingleRadius.html`
- `fast/borders/border-radius-position.html`
- `fast/borders/rtl-border-04.html`
- `fast/borders/dashed-1px-with-border-radius.html`
- `fast/borders/cornerShapeOutlineSolid.html`
- `fast/borders/border-styles-split.html`
- `fast/borders/borderRadiusSolid01.html`
- `fast/borders/0px-borders-no-line-height.html`
- `fast/borders/borderRadiusDouble02.html`
- `fast/borders/border-radii-computed-style-zero-value.html`
- `fast/borders/border-left-right-same-bottom-different-color.html`
- `fast/borders/border-mixed-alpha.html`
- `fast/borders/border-large-radius-opposite-wide-edge.html`
- `fast/borders/border-image-scale-transform.html`
- `fast/borders/border-inner-bleed.html`
- `fast/borders/border-mixed-alpha2.html`
- `fast/borders/cornerShapeOutlineAuto.html`
- `fast/borders/cornerShapeRadiiOverlap004.html`
- `fast/borders/border-radius-with-empty-inner-border.html`
- `fast/borders/outline-rounded-border.html`
- `fast/borders/borderRadiusDotted01.html`
- `fast/borders/borderRadiusDotted03.html`
- `fast/borders/extreme-outline-offset-crash.html`
- `fast/borders/webkit-border-radius.html`
- `fast/borders/border-image-width-rounding.html`
- `fast/borders/cornerShapeOutlineSolidPartial.html`
- `fast/borders/borderRadiusDotted04.html`
- `fast/borders/cornerShapeConcaveShadowOffset.html`
- `fast/borders/borderRadiusSolid02.html`
- `fast/borders/border-image-side-reduction.html`
- `fast/borders/mixed-border-styles-radius2.html`
- `fast/borders/border-radius-groove-03.html`
- `fast/borders/cornerShapeColorJoin09.html`
- `fast/borders/cornerShapeColorJoin04.html`
- `fast/borders/border-radius-different-width-001-double.html`
- `fast/borders/corner-webexposed.html`
- `fast/borders/cornerShapeRadiiOverlap002.html`
- `fast/borders/border-image-trumps-radius.html`
- `fast/borders/border-radius-different-width-001.html`
- `fast/borders/overflow-hidden-border-radius-force-backing-store.html`
- `fast/borders/borderRadiusDouble05.html`
- `fast/borders/border-image-slices.html`
- `fast/borders/borderShapeDoublePolygon.html`
- `paint/invalidation/outline/focus-ring-on-inline-continuation-move.html`
- `paint/invalidation/outline/outline-current-color.html`
- `paint/invalidation/outline/outline-become-affected-by-descendant.html`
- `paint/invalidation/outline/outline-not-affected-by-descendant.html`
- `paint/invalidation/outline/border-outline-0.html`
- `paint/invalidation/outline/outline-containing-image-in-non-standard-mode.html`
- `paint/invalidation/outline/outline-shrinking.html`
- `paint/invalidation/outline/focus-ring-continuation-move-crash.html`
- `paint/invalidation/outline/outline-change-offset.html`
- `paint/invalidation/outline/outline-add-repaint.html`
- `paint/invalidation/outline/focus-layers.html`
- `paint/invalidation/outline/outline-change-vertical-rl.html`
- `paint/invalidation/outline/focus-enable-continuations.html`
- `paint/invalidation/outline/outline-continuations.html`
- `paint/invalidation/outline/focus-continuations.html`
- `paint/invalidation/outline/layer-child-outline.html`
- `paint/invalidation/outline/focus-ring-for-anchor.html`
- `paint/invalidation/outline/continuation-after-outline.html`
- `paint/invalidation/outline/inline-outline-repaint-2.html`
- `paint/invalidation/outline/focus-ring-on-child-move.html`
- `paint/invalidation/outline/outline-change-repaint.html`
- `paint/invalidation/outline/outline-change-invalidation.html`
- `paint/invalidation/outline/focus-ring.html`
- `paint/invalidation/outline/outline-become-not-affected-by-descendant.html`
- `paint/invalidation/outline/outline-child-repaint.html`
- `paint/invalidation/outline/outline-change-continuations.html`
- `paint/invalidation/outline/outline-auto-descendant-transform.html`
- `paint/invalidation/outline/outline-repaint-glitch.html`
- `paint/invalidation/outline/focus-ring-for-anchor1.html`
- `paint/invalidation/outline/border-radius-with-outline.html`
- `paint/invalidation/outline/outline-inset.html`
- `paint/invalidation/outline/focus-ring-on-continuation-move.html`
- `paint/roundedrects/composited-overflow-and-border-radius-clip.html`
- `paint/roundedrects/circle-with-shadow.html`
- `paint/roundedrects/input-with-rounded-rect-and-shadow.html`
- `paint/roundedrects/degenerate-radius-assert.html`

</details>

## Regressions

**Passed**: 270 tests ran as expected (265 passed, 5 didn't), 22 didn't: 22 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 4.6 minutes.

292 tests: 265 passed, 5 expected failures, 22 known failures.

### Didn't pass or didn't run

- `fast/borders/border-image-border-radius.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C021120F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-009a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001694021077E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000169402103AD0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/scaled-border-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000016940210E178 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image-outset.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000169402111DB0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/rtl-border-05.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000169402111988 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-split-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000169402103650 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-all.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000169402114370 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-with-composited-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02103458 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000169402103448 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02111288 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-with-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000021740210AB80 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-scaled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02107080 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-padding.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02112328 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C0210BAF8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-huge-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02113B80 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C0210EDE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C0210EDE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-percent.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C021051C0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000012A402112298 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000012A4021076D0 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000012A40210EB18 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [23524:43252:1216/221644.858:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:140] Failed to enum adapter by LUID
  [23524:43252:1216/221644.858:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:162] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 0000169402109188 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-ratio.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000016940210CD78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-outset-split-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000169402111C48 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000C3C0210CA60 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-focus.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  {
    &quot;layers&quot;: [
      {
        &quot;name&quot;: &quot;Scrolling background of LayoutView #document&quot;,
        &quot;bounds&quot;: [800, 600],
        &quot;contentsOpaque&quot;: true,
        &quot;backgroundColor&quot;: &quot;#FFFFFF&quot;,
        &quot;invalidations&quot;: [
          [583, 0, 217, 235]
        ]
      }
    ]
  }</pre>

  </details>

<details markdown="1"><summary>265 passed</summary>

- `paint/roundedrects/input-with-rounded-rect-and-shadow.html`
- `paint/roundedrects/circle-with-shadow.html`
- `paint/roundedrects/composited-overflow-and-border-radius-clip.html`
- `paint/roundedrects/degenerate-radius-assert.html`
- `paint/invalidation/outline/outline-shrinking.html`
- `paint/invalidation/outline/outline-child-repaint.html`
- `paint/invalidation/outline/inline-outline-repaint-2.html`
- `paint/invalidation/outline/outline-not-affected-by-descendant.html`
- `paint/invalidation/outline/focus-ring-for-anchor1.html`
- `paint/invalidation/outline/focus-ring-on-continuation-move.html`
- `paint/invalidation/outline/outline-continuations.html`
- `paint/invalidation/outline/focus-layers.html`
- `paint/invalidation/outline/outline-change-invalidation.html`
- `paint/invalidation/outline/focus-ring-on-inline-continuation-move.html`
- `paint/invalidation/outline/outline-current-color.html`
- `paint/invalidation/outline/focus-enable-continuations.html`
- `paint/invalidation/outline/outline-auto-descendant-transform.html`
- `paint/invalidation/outline/outline-containing-image-in-non-standard-mode.html`
- `paint/invalidation/outline/outline-change-continuations.html`
- `paint/invalidation/outline/outline-change-vertical-rl.html`
- `paint/invalidation/outline/outline-become-affected-by-descendant.html`
- `paint/invalidation/outline/outline-change-offset.html`
- `paint/invalidation/outline/outline-inset.html`
- `paint/invalidation/outline/focus-ring-continuation-move-crash.html`
- `paint/invalidation/outline/layer-child-outline.html`
- `paint/invalidation/outline/outline-add-repaint.html`
- `paint/invalidation/outline/outline-repaint-glitch.html`
- `paint/invalidation/outline/outline-become-not-affected-by-descendant.html`
- `paint/invalidation/outline/border-radius-with-outline.html`
- `paint/invalidation/outline/outline-change-repaint.html`
- `paint/invalidation/outline/border-outline-0.html`
- `paint/invalidation/outline/focus-ring-on-child-move.html`
- `paint/invalidation/outline/focus-continuations.html`
- `paint/invalidation/outline/continuation-after-outline.html`
- `paint/invalidation/outline/focus-ring.html`
- `paint/invalidation/outline/focus-ring-for-anchor.html`
- `fast/borders/borderRadiusDotted02.html`
- `fast/borders/extreme-outline-offset-crash.html`
- `fast/borders/border-radius-with-layer.html`
- `fast/borders/border-large-radius-opposite-wide-edge.html`
- `fast/borders/borderShapeDottedShape.html`
- `fast/borders/border-styles-split.html`
- `fast/borders/cornerShapeColorJoin04.html`
- `fast/borders/borderRadiusDashed05.html`
- `fast/borders/border-radius-constraints.html`
- `fast/borders/border-radius-constraints-double.html`
- `fast/borders/cornerShapeOutlineGreaterThanRadius.html`
- `fast/borders/border-nearly-zero-alpha-crash.html`
- `fast/borders/cornerShapeOutlineDotted02.html`
- `fast/borders/border-image-reset-by-border-shorthand.html`
- `fast/borders/borderRadiusDouble01.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius002.html`
- `fast/borders/border-image-repeat.html`
- `fast/borders/cornerShapeRadiiOverlap001.html`
- `fast/borders/border-radius-inline-flow.html`
- `fast/borders/borderRadiusSolid02.html`
- `fast/borders/borderRadiusSlope.html`
- `fast/borders/border-radius-different-width-001-double.html`
- `fast/borders/inline-mask-overlay-image-outset-vertical-rl.html`
- `fast/borders/borderRadiusInset01.html`
- `fast/borders/cornerShapeOutlineAuto.html`
- `fast/borders/borderRadiusRidge01.html`
- `fast/borders/borderRadiusArcs01.html`
- `fast/borders/borderRadiusDouble04.html`
- `fast/borders/rtl-border-03.html`
- `fast/borders/cornerShapeTriangle002.html`
- `fast/borders/border-image-01.html`
- `fast/borders/border-image-inherits-with-border.html`
- `fast/borders/cornerShapeDashed01.html`
- `fast/borders/borderRadiusDotted05.html`
- `fast/borders/border-radius-with-box-shadow.html`
- `fast/borders/borderRadiusDashed06.html`
- `fast/borders/cornerShapeColorJoin08.html`
- `fast/borders/border-radius-iframe.html`
- `fast/borders/cornerShapeOutlineDashedBevel.html`
- `fast/borders/cornerShapeHyperellipseSmallRadius.html`
- `fast/borders/0px-borders.html`
- `fast/borders/border-image-massive-scale.html`
- `fast/borders/borderRadiusGroove02.html`
- `fast/borders/border-radius-wide-border-04.html`
- `fast/borders/border-shadow-large-radius.html`
- `fast/borders/border-inner-bleed.html`
- `fast/borders/borderRadiusMultiColors02.html`
- `fast/borders/border-mixed-alpha.html`
- `fast/borders/borderRadiusDouble07.html`
- `fast/borders/border-radius-mask-canvas-with-shadow.html`
- `fast/borders/border-radius-wide-border-06.html`
- `fast/borders/border-left-right-same-bottom-different-color.html`
- `fast/borders/cornerShapeRidge.html`
- `fast/borders/empty-border-radius.html`
- `fast/borders/border-radius-wide-border-03.html`
- `fast/borders/cornerShapeOutlineSolidPartial.html`
- `fast/borders/outline-rounded-border.html`
- `fast/borders/border-image-fill-inline-no-border.html`
- `fast/borders/borderRadiusOutset01.html`
- `fast/borders/borderRadiusDashed04.html`
- `fast/borders/border-radius-parsing.html`
- `fast/borders/borderRadiusDashed03.html`
- `fast/borders/border-radius-mask-video-crash.html`
- `fast/borders/border-radius-different-width-001.html`
- `fast/borders/border-image-source.html`
- `fast/borders/borderRadiusDouble08.html`
- `fast/borders/cornerShapeOutlineSolid.html`
- `fast/borders/border-image-svg-zoomed.html`
- `fast/borders/cornerShapeConcaveShadowSpread.html`
- `fast/borders/borderRadiusMultiColors01.html`
- `fast/borders/border-image-outset-split-inline.html`
- `fast/borders/border-image-trumps-radius.html`
- `fast/borders/border-radius-wide-border-02.html`
- `fast/borders/border-image-side-reduction.html`
- `fast/borders/border-radius-inset-outset.html`
- `fast/borders/border-width-percent.html`
- `fast/borders/inline-mask-overlay-image.html`
- `fast/borders/cornerShapeOutlineDouble.html`
- `fast/borders/border-image-scale-transform.html`
- `fast/borders/cornerShapeColorJoin09.html`
- `fast/borders/border-image-width-rounding.html`
- `fast/borders/cornerShapeConcaveOutlineOffset.html`
- `fast/borders/cornerShapeOutlineDotted03.html`
- `fast/borders/cornerShapeDouble.html`
- `fast/borders/borderRadiusDotted06.html`
- `fast/borders/cornerShapeColorJoin07.html`
- `fast/borders/border-radius-complex-inner-double.html`
- `fast/borders/only-one-border-with-width.html`
- `fast/borders/overflow-hidden-border-radius-force-backing-store.html`
- `fast/borders/cornerShapeOutlineDotted.html`
- `fast/borders/mixed-border-styles-radius.html`
- `fast/borders/cornerShapeOutlineOffset.html`
- `fast/borders/cornerShapeOutlineRidge.html`
- `fast/borders/corner-webexposed.html`
- `fast/borders/transparent-currentcolor-crash.html`
- `fast/borders/borderRadiusDotted01.html`
- `fast/borders/mixed-border-styles-radius2.html`
- `fast/borders/border-image-omit-right-slice.html`
- `fast/borders/border-image-slice-parsing-support.html`
- `fast/borders/border-image-repeat-round.html`
- `fast/borders/borderRadiusDouble02.html`
- `fast/borders/thin-dotted-borders.html`
- `fast/borders/cornerShapeColorJoin05.html`
- `fast/borders/border-image-slice-omission.html`
- `fast/borders/border-radii-computed-style-zero-value.html`
- `fast/borders/double-1px-border-assert.html`
- `fast/borders/table-borders.html`
- `fast/borders/border-image-slices.html`
- `fast/borders/border-color-visited.html`
- `fast/borders/0px-borders-no-line-height.html`
- `fast/borders/border-antialiasing.html`
- `fast/borders/cornerShapeRadiiOverlap004.html`
- `fast/borders/border-box-overflow-crash.html`
- `fast/borders/cornerShapeSingleRadius.html`
- `fast/borders/fieldsetBorderRadius.html`
- `fast/borders/border-radius-with-empty-inner-border.html`
- `fast/borders/border-radius-groove-03.html`
- `fast/borders/border-image-repeat-space-both.html`
- `fast/borders/rtl-border-02.html`
- `fast/borders/border-image-repeat-space-horiz.html`
- `fast/borders/border-image-scrambled.html`
- `fast/borders/borderRadiusDashed02.html`
- `fast/borders/cornerShapeRadiiOverlap003.html`
- `fast/borders/border-radius-wide-border-05.html`
- `fast/borders/cornerShapeOutlineNegative.html`
- `fast/borders/different-color-borders.html`
- `fast/borders/cornerShapeGroove.html`
- `fast/borders/border-image-parsing-support.html`
- `fast/borders/cornerShapeOutlineAuto-offset.html`
- `fast/borders/short-border-plus-large-rounded-radii-bleed.html`
- `fast/borders/dotted-border-ajoining-thick.html`
- `fast/borders/border-radius-with-box-shadow-01.html`
- `fast/borders/cornerShapeRadiiOverlap002.html`
- `fast/borders/borderRadiusDouble06.html`
- `fast/borders/borderRadiusDotted03.html`
- `fast/borders/borderRadiusDotted04.html`
- `fast/borders/borderRadiusDouble03.html`
- `fast/borders/cornerShapeColorJoin01.html`
- `fast/borders/rtl-border-04.html`
- `fast/borders/border-radius-groove-02.html`
- `fast/borders/border-radius-mask-canvas-border.html`
- `fast/borders/border-mixed-alpha2.html`
- `fast/borders/negative-border-width.html`
- `fast/borders/dashed-1px-with-border-radius.html`
- `fast/borders/border-radius-child.html`
- `fast/borders/border-image-width-negative.html`
- `fast/borders/border-image-longhand.html`
- `fast/borders/borderRadiusDouble09.html`
- `fast/borders/borderRadiusGroove01.html`
- `fast/borders/mixed-border-styles.html`
- `fast/borders/borderRadiusDouble05.html`
- `fast/borders/border-radius-groove-01.html`
- `fast/borders/border-image-scaled-gradient.html`
- `fast/borders/borderRadiusSolid04.html`
- `fast/borders/border-radius-position.html`
- `fast/borders/border-image-slice-rounding.html`
- `fast/borders/borderRadiusSolid01.html`
- `fast/borders/inline-mask-overlay-image-outset.html`
- `fast/borders/border-radius-complex-inner.html`
- `fast/borders/borderRadiusSolid03.html`
- `fast/borders/cornerShapeColorJoin02.html`
- `fast/borders/border-image-outset-in-shorthand.html`
- `fast/borders/cornerShapeConcaveShadowOffset.html`
- `fast/borders/border-radius-circle.html`
- `fast/borders/webkit-border-radius.html`
- `fast/borders/border-image-rotate-transform.html`
- `fast/borders/outline-negative-start.html`
- `fast/borders/borderRadiusInvalidColor.html`
- `fast/borders/borderRadiusDashed01.html`
- `fast/borders/border-image-width-numbers.html`
- `fast/borders/rtl-border-01.html`
- `fast/borders/border-image-should-not-display.html`
- `fast/borders/borderRadiusAllStylesAllCorners.html`
- `fast/borders/border-image-width-numbers-computed-style.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius001.html`
- `fast/borders/cornerShapeOutlineGroove.html`
- `fast/borders/border-image-outset.html`
- `fast/borders/border-radius-valid-border-clipping.html`
- `fast/borders/border-image-slice-constrained.html`
- `fast/borders/cornerShapeColorJoin03.html`
- `fast/borders/cornerShapeColorJoin06.html`
- `fast/borders/border-radius-background-constrained.html`
- `fast/borders/border-image-fill-no-border.html`
- `fast/borders/border-image-repeat-space-non-multiple.html`
- `fast/borders/border-width-below-1.html`
- `fast/borders/borderShapeDashedPolygon.html`
- `fast/borders/cornerShapeTriangle.html`
- `fast/borders/cornerShapeDotted01.html`
- `fast/borders/cornerShapeOutlineSolidBevel.html`
- `fast/borders/border-radius-wide-border-01.html`
- `fast/borders/borderShapeDoublePolygon.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-computed.sub.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand-serialization.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-invalid.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Parsing reuses ConsumeRadii (bounded to four values per list, non-negative lengths), and ApplyValue only reads lists the parser built, with CHECKs on their length.
- Painting computes float radii, constrains them with FloatRoundedRect::ConstrainRadii, and only grows them by non-negative outline outsets; gfx::Rect clamps an inner edge that a negative offset collapses to zero size.
- No new GC objects held across calls, no script during style or paint, no IPC, nothing cross-origin.
- The ink-overflow rect is unchanged, so the outline can't paint outside the area it already invalidates.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `edge-cases.html`: "A length and a percentage interpolate to a calc()" now expects calc(10% + 5px) instead of calc(5px + 10%).
  - Why: CSS Values 4, "sort a calculation's children", puts a percentage before dimensions in a serialized calc(); upstream WPT expects the same order. Approved by the maintainer on 2026-12-25.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
