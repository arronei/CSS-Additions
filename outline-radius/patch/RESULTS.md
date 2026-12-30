# `outline-radius` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 107/107 proposal tests; web_tests: All 29 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/outline-radius`.

Ran 2026-12-30 06:50 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

58 tests: 57 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/outline-radius/outline-radius-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>57 passed</summary>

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
- `wpt_internal/outline-radius/outline-radius-scale-thick.html`
- `wpt_internal/outline-radius/outline-radius-replaced-elements.html`
- `wpt_internal/outline-radius/outline-radius-auto.html`
- `wpt_internal/outline-radius/outline-radius-not-border.html`
- `wpt_internal/outline-radius/outline-radius-overlap.html`
- `wpt_internal/outline-radius/outline-radius-animation.html`
- `wpt_internal/outline-radius/outline-radius-offset.html`
- `wpt_internal/outline-radius/outline-radius-parsing.html`
- `wpt_internal/outline-radius/outline-radius-fragments-columns.html`
- `wpt_internal/outline-radius/outline-radius-outer-small.html`
- `wpt_internal/outline-radius/outline-radius-corner-shape.html`
- `wpt_internal/outline-radius/outline-radius-ink-overflow.html`
- `wpt_internal/outline-radius/outline-radius-box-unchanged.html`
- `wpt_internal/outline-radius/outline-radius-unchanged.html`
- `wpt_internal/outline-radius/outline-radius-painting-order.html`
- `wpt_internal/outline-radius/outline-radius-replaced.html`
- `wpt_internal/outline-radius/outline-radius-style-none.html`
- `wpt_internal/outline-radius/outline-radius-styles.html`
- `wpt_internal/outline-radius/outline-radius-zero.html`
- `wpt_internal/outline-radius/outline-radius-percent-ellipse.html`
- `wpt_internal/outline-radius/outline-radius-negative-offset.html`
- `wpt_internal/outline-radius/outline-radius-scale.html`
- `wpt_internal/outline-radius/edge-cases.html`
- `wpt_internal/outline-radius/outline-radius-auto-cases.html`
- `wpt_internal/outline-radius/outline-radius-computed.html`
- `wpt_internal/outline-radius/outline-radius-fragments.html`
- `wpt_internal/outline-radius/outline-radius-percent.html`
- `wpt_internal/outline-radius/outline-radius-explicit.html`
- `wpt_internal/outline-radius/outline-radius-corners.html`

</details>

## Memory safety

**Passed**: 299 tests ran as expected, 22 didn't: 22 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-29 16:42 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

322 tests: 294 passed, 1 skipped, 5 expected failures, 22 known failures.

### Didn't pass or didn't run

- `fast/borders/outline-alpha-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402113528 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B328 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210ED38 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-with-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021038C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/scaled-border-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402103478 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402108AA8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-split-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402108300 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402107580 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-scaled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F040210AE40 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-all.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402108858 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-border-radius.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402107938 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-huge-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402107498 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107928 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F040210ECF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210ADB0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image-outset.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103550 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02113D08 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-009a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210FB28 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/rtl-border-05.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103F70 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-with-composited-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021070B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-padding.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B178 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-percent.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402107148 URL: about:blank?reset-web-test</pre>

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
- `fast/borders/border-radius-mask-video.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02114630 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [29596:32124:1229/075423.541:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [29596:32124:1229/075423.541:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007F04021092D0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-outset-split-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007F0402110938 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-ratio.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210F4B8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/outline-radius/outline-radius-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>294 passed</summary>

- `wpt_internal/outline-radius/outline-radius-fragments.html`
- `wpt_internal/outline-radius/outline-radius-offset.html`
- `wpt_internal/outline-radius/outline-radius-overlap.html`
- `wpt_internal/outline-radius/outline-radius-corner-shape.html`
- `wpt_internal/outline-radius/outline-radius-computed.html`
- `wpt_internal/outline-radius/outline-radius-replaced-elements.html`
- `wpt_internal/outline-radius/outline-radius-auto-cases.html`
- `wpt_internal/outline-radius/outline-radius-unchanged.html`
- `wpt_internal/outline-radius/outline-radius-animation.html`
- `wpt_internal/outline-radius/outline-radius-parsing.html`
- `wpt_internal/outline-radius/outline-radius-fragments-columns.html`
- `wpt_internal/outline-radius/outline-radius-scale.html`
- `wpt_internal/outline-radius/outline-radius-auto.html`
- `wpt_internal/outline-radius/outline-radius-ink-overflow.html`
- `wpt_internal/outline-radius/outline-radius-styles.html`
- `wpt_internal/outline-radius/outline-radius-explicit.html`
- `wpt_internal/outline-radius/outline-radius-zero.html`
- `wpt_internal/outline-radius/outline-radius-corners.html`
- `wpt_internal/outline-radius/outline-radius-box-unchanged.html`
- `wpt_internal/outline-radius/outline-radius-negative-offset.html`
- `wpt_internal/outline-radius/outline-radius-percent-ellipse.html`
- `wpt_internal/outline-radius/outline-radius-replaced.html`
- `wpt_internal/outline-radius/outline-radius-style-none.html`
- `wpt_internal/outline-radius/outline-radius-percent.html`
- `wpt_internal/outline-radius/outline-radius-outer-small.html`
- `wpt_internal/outline-radius/edge-cases.html`
- `wpt_internal/outline-radius/outline-radius-painting-order.html`
- `wpt_internal/outline-radius/outline-radius-scale-thick.html`
- `wpt_internal/outline-radius/outline-radius-not-border.html`
- `external/wpt/css/css-backgrounds/parsing/background-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-computed.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-computed.sub.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-valid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand-serialization.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-valid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-invalid.html`
- `fast/borders/borderRadiusDotted06.html`
- `fast/borders/border-radius-background-constrained.html`
- `fast/borders/border-radius-inset-outset.html`
- `fast/borders/border-radius-inline-flow.html`
- `fast/borders/borderRadiusDotted03.html`
- `fast/borders/borderRadiusDouble02.html`
- `fast/borders/border-image-slice-constrained.html`
- `fast/borders/borderRadiusSolid03.html`
- `fast/borders/border-radius-with-box-shadow.html`
- `fast/borders/cornerShapeDotted01.html`
- `fast/borders/cornerShapeColorJoin08.html`
- `fast/borders/borderShapeDashedPolygon.html`
- `fast/borders/cornerShapeOutlineDotted03.html`
- `fast/borders/border-image-width-negative.html`
- `fast/borders/border-radius-with-box-shadow-01.html`
- `fast/borders/fieldsetBorderRadius.html`
- `fast/borders/border-image-inherits-with-border.html`
- `fast/borders/border-image-omit-right-slice.html`
- `fast/borders/borderRadiusDouble08.html`
- `fast/borders/border-image-source.html`
- `fast/borders/border-box-overflow-crash.html`
- `fast/borders/cornerShapeDouble.html`
- `fast/borders/border-radius-circle.html`
- `fast/borders/dashed-1px-with-border-radius.html`
- `fast/borders/cornerShapeColorJoin03.html`
- `fast/borders/border-image-fill-inline-no-border.html`
- `fast/borders/rtl-border-01.html`
- `fast/borders/border-radii-computed-style-zero-value.html`
- `fast/borders/border-image-scrambled.html`
- `fast/borders/border-image-slice-parsing-support.html`
- `fast/borders/border-image-slices.html`
- `fast/borders/border-radius-mask-canvas-with-shadow.html`
- `fast/borders/borderRadiusDashed01.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius001.html`
- `fast/borders/border-image-longhand.html`
- `fast/borders/borderRadiusDouble07.html`
- `fast/borders/border-radius-wide-border-02.html`
- `fast/borders/cornerShapeRadiiOverlap001.html`
- `fast/borders/border-radius-iframe.html`
- `fast/borders/borderRadiusDouble05.html`
- `fast/borders/borderRadiusGroove01.html`
- `fast/borders/cornerShapeRadiiOverlap003.html`
- `fast/borders/border-image-outset-split-inline.html`
- `fast/borders/border-image-repeat-space-both.html`
- `fast/borders/border-image-repeat.html`
- `fast/borders/border-image-01.html`
- `fast/borders/cornerShapeOutlineSolidBevel.html`
- `fast/borders/borderRadiusDouble03.html`
- `fast/borders/cornerShapeOutlineDashedBevel.html`
- `fast/borders/inline-mask-overlay-image.html`
- `fast/borders/cornerShapeDashed01.html`
- `fast/borders/borderRadiusDotted01.html`
- `fast/borders/border-radius-valid-border-clipping.html`
- `fast/borders/border-radius-with-empty-inner-border.html`
- `fast/borders/borderRadiusMultiColors01.html`
- `fast/borders/borderRadiusGroove02.html`
- `fast/borders/cornerShapeColorJoin01.html`
- `fast/borders/border-image-slice-omission.html`
- `fast/borders/cornerShapeOutlineGreaterThanRadius.html`
- `fast/borders/cornerShapeOutlineNegative.html`
- `fast/borders/borderRadiusDashed06.html`
- `fast/borders/borderRadiusDouble04.html`
- `fast/borders/empty-border-radius.html`
- `fast/borders/cornerShapeConcaveOutlineOffset.html`
- `fast/borders/borderRadiusInset01.html`
- `fast/borders/short-border-plus-large-rounded-radii-bleed.html`
- `fast/borders/border-radius-mask-video-crash.html`
- `fast/borders/borderShapeDottedShape.html`
- `fast/borders/border-width-below-1.html`
- `fast/borders/border-inner-bleed.html`
- `fast/borders/webkit-border-radius.html`
- `fast/borders/border-antialiasing.html`
- `fast/borders/transparent-currentcolor-crash.html`
- `fast/borders/border-radius-with-layer.html`
- `fast/borders/border-image-side-reduction.html`
- `fast/borders/border-image-rotate-transform.html`
- `fast/borders/borderRadiusSolid01.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius002.html`
- `fast/borders/thin-dotted-borders.html`
- `fast/borders/border-radius-child.html`
- `fast/borders/border-image-scaled-gradient.html`
- `fast/borders/border-radius-wide-border-03.html`
- `fast/borders/corner-webexposed.html`
- `fast/borders/border-shadow-large-radius.html`
- `fast/borders/border-image-massive-scale.html`
- `fast/borders/borderRadiusArcs01.html`
- `fast/borders/rtl-border-03.html`
- `fast/borders/borderRadiusDashed02.html`
- `fast/borders/cornerShapeColorJoin07.html`
- `fast/borders/table-borders.html`
- `fast/borders/border-color-visited.html`
- `fast/borders/0px-borders-no-line-height.html`
- `fast/borders/border-radius-constraints-double.html`
- `fast/borders/border-image-fill-no-border.html`
- `fast/borders/cornerShapeOutlineDouble.html`
- `fast/borders/border-radius-mask-canvas-border.html`
- `fast/borders/cornerShapeOutlineDotted.html`
- `fast/borders/borderRadiusDotted04.html`
- `fast/borders/border-radius-position.html`
- `fast/borders/border-image-reset-by-border-shorthand.html`
- `fast/borders/cornerShapeColorJoin06.html`
- `fast/borders/cornerShapeRidge.html`
- `fast/borders/cornerShapeOutlineAuto.html`
- `fast/borders/border-image-repeat-round.html`
- `fast/borders/cornerShapeRadiiOverlap004.html`
- `fast/borders/outline-negative-start.html`
- `fast/borders/cornerShapeRadiiOverlap002.html`
- `fast/borders/border-radius-complex-inner-double.html`
- `fast/borders/overflow-hidden-border-radius-force-backing-store.html`
- `fast/borders/borderRadiusSlope.html`
- `fast/borders/inline-mask-overlay-image-outset-vertical-rl.html`
- `fast/borders/rtl-border-02.html`
- `fast/borders/different-color-borders.html`
- `fast/borders/border-image-repeat-space-non-multiple.html`
- `fast/borders/border-image-parsing-support.html`
- `fast/borders/borderRadiusDashed05.html`
- `fast/borders/border-image-width-numbers-computed-style.html`
- `fast/borders/border-radius-wide-border-01.html`
- `fast/borders/border-nearly-zero-alpha-crash.html`
- `fast/borders/cornerShapeColorJoin04.html`
- `fast/borders/border-radius-different-width-001-double.html`
- `fast/borders/cornerShapeOutlineGroove.html`
- `fast/borders/double-1px-border-assert.html`
- `fast/borders/borderRadiusDouble01.html`
- `fast/borders/borderRadiusRidge01.html`
- `fast/borders/cornerShapeOutlineSolid.html`
- `fast/borders/borderRadiusDashed03.html`
- `fast/borders/cornerShapeSingleRadius.html`
- `fast/borders/only-one-border-with-width.html`
- `fast/borders/cornerShapeConcaveShadowOffset.html`
- `fast/borders/mixed-border-styles.html`
- `fast/borders/border-radius-constraints.html`
- `fast/borders/borderRadiusInvalidColor.html`
- `fast/borders/cornerShapeColorJoin09.html`
- `fast/borders/cornerShapeOutlineAuto-offset.html`
- `fast/borders/cornerShapeTriangle.html`
- `fast/borders/cornerShapeGroove.html`
- `fast/borders/borderRadiusDashed04.html`
- `fast/borders/border-radius-parsing.html`
- `fast/borders/cornerShapeOutlineOffset.html`
- `fast/borders/border-image-should-not-display.html`
- `fast/borders/border-image-scale-transform.html`
- `fast/borders/border-radius-wide-border-04.html`
- `fast/borders/borderRadiusOutset01.html`
- `fast/borders/border-radius-complex-inner.html`
- `fast/borders/cornerShapeHyperellipseSmallRadius.html`
- `fast/borders/borderRadiusDotted05.html`
- `fast/borders/border-radius-groove-03.html`
- `fast/borders/border-image-width-rounding.html`
- `fast/borders/border-mixed-alpha.html`
- `fast/borders/borderRadiusSolid04.html`
- `fast/borders/outline-rounded-border.html`
- `fast/borders/border-large-radius-opposite-wide-edge.html`
- `fast/borders/border-radius-wide-border-05.html`
- `fast/borders/negative-border-width.html`
- `fast/borders/borderRadiusAllStylesAllCorners.html`
- `fast/borders/cornerShapeOutlineRidge.html`
- `fast/borders/borderRadiusDouble09.html`
- `fast/borders/border-image-repeat-space-horiz.html`
- `fast/borders/border-image-slice-rounding.html`
- `fast/borders/cornerShapeOutlineDotted02.html`
- `fast/borders/dotted-border-ajoining-thick.html`
- `fast/borders/border-image-outset-in-shorthand.html`
- `fast/borders/border-radius-different-width-001.html`
- `fast/borders/cornerShapeColorJoin05.html`
- `fast/borders/cornerShapeOutlineSolidPartial.html`
- `fast/borders/border-left-right-same-bottom-different-color.html`
- `fast/borders/border-radius-groove-01.html`
- `fast/borders/border-image-trumps-radius.html`
- `fast/borders/border-radius-wide-border-06.html`
- `fast/borders/borderRadiusSolid02.html`
- `fast/borders/borderShapeDoublePolygon.html`
- `fast/borders/cornerShapeTriangle002.html`
- `fast/borders/border-image-svg-zoomed.html`
- `fast/borders/cornerShapeColorJoin02.html`
- `fast/borders/border-image-width-numbers.html`
- `fast/borders/inline-mask-overlay-image-outset.html`
- `fast/borders/border-styles-split.html`
- `fast/borders/border-width-percent.html`
- `fast/borders/extreme-outline-offset-crash.html`
- `fast/borders/border-image-outset.html`
- `fast/borders/borderRadiusDouble06.html`
- `fast/borders/border-radius-groove-02.html`
- `fast/borders/borderRadiusMultiColors02.html`
- `fast/borders/cornerShapeConcaveShadowSpread.html`
- `fast/borders/mixed-border-styles-radius.html`
- `fast/borders/border-mixed-alpha2.html`
- `fast/borders/rtl-border-04.html`
- `fast/borders/mixed-border-styles-radius2.html`
- `fast/borders/0px-borders.html`
- `fast/borders/borderRadiusDotted02.html`
- `paint/invalidation/outline/focus-ring-on-continuation-move.html`
- `paint/invalidation/outline/outline-change-invalidation.html`
- `paint/invalidation/outline/outline-current-color.html`
- `paint/invalidation/outline/focus-layers.html`
- `paint/invalidation/outline/outline-change-repaint.html`
- `paint/invalidation/outline/layer-child-outline.html`
- `paint/invalidation/outline/outline-become-not-affected-by-descendant.html`
- `paint/invalidation/outline/focus-enable-continuations.html`
- `paint/invalidation/outline/focus-ring.html`
- `paint/invalidation/outline/inline-outline-repaint-2.html`
- `paint/invalidation/outline/outline-change-offset.html`
- `paint/invalidation/outline/outline-containing-image-in-non-standard-mode.html`
- `paint/invalidation/outline/continuation-after-outline.html`
- `paint/invalidation/outline/outline-repaint-glitch.html`
- `paint/invalidation/outline/focus-continuations.html`
- `paint/invalidation/outline/outline-change-vertical-rl.html`
- `paint/invalidation/outline/outline-inset.html`
- `paint/invalidation/outline/outline-add-repaint.html`
- `paint/invalidation/outline/outline-change-continuations.html`
- `paint/invalidation/outline/outline-shrinking.html`
- `paint/invalidation/outline/outline-continuations.html`
- `paint/invalidation/outline/focus-ring-on-inline-continuation-move.html`
- `paint/invalidation/outline/focus-ring-for-anchor1.html`
- `paint/invalidation/outline/outline-become-affected-by-descendant.html`
- `paint/invalidation/outline/focus-ring-continuation-move-crash.html`
- `paint/invalidation/outline/focus-ring-on-child-move.html`
- `paint/invalidation/outline/border-radius-with-outline.html`
- `paint/invalidation/outline/focus-ring-for-anchor.html`
- `paint/invalidation/outline/outline-child-repaint.html`
- `paint/invalidation/outline/border-outline-0.html`
- `paint/invalidation/outline/outline-auto-descendant-transform.html`
- `paint/invalidation/outline/outline-not-affected-by-descendant.html`
- `paint/roundedrects/input-with-rounded-rect-and-shadow.html`
- `paint/roundedrects/circle-with-shadow.html`
- `paint/roundedrects/degenerate-radius-assert.html`
- `paint/roundedrects/composited-overflow-and-border-radius-clip.html`

</details>

## Regressions

**Not passed**: 269 tests ran as expected, 23 didn't: 22 of them also fail without the feature. Unsteady: fast/borders/table-borders.html.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-29 16:42 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

292 tests: 264 passed, 5 expected failures, 22 known failures, 1 unsteady.

### Didn't pass or didn't run

- `fast/borders/table-borders.html`: **unsteady** (TIMEOUT PASS). Failed, then passed when run again. It didn't fail again: 0 of 300 runs with the feature on, 0 of 300 with it off, 0 of 300 in plain Chromium. It counts until the next full run passes. Checked December 30, 2026.
- `fast/borders/border-radius-with-composited-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000653402105198 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006AC4021078C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-split-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000804021134B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-with-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000080402112B70 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-huge-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000080402103868 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000080402105780 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-all.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F8C02107650 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-border-radius.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F8C021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-scaled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F8C02112458 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image-outset.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F8C0210F4E8 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006AC40210B0B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-009a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F8C02103E60 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/rtl-border-05.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065340210B440 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065340210FB90 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-percent.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065340210EDB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/bidi-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065340210B148 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/outline-alpha-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000065340210EFF8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas-padding.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000653402112598 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/block-mask-overlay-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000653402106EE0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/scaled-border-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000653402108BB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-canvas.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F8C02109090 URL: about:blank?reset-web-test</pre>

  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006AC4021075F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [18100:49376:1229/073001.817:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [18100:49376:1229/073001.817:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00002F8C02110CB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-ratio.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [49140:48292:1229/072925.436:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [49140:48292:1229/072925.437:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 0000653402110590 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-radius-mask-video-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F8C0210D038 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/borders/border-image-outset-split-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000653402110E10 URL: about:blank?reset-web-test</pre>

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

<details markdown="1"><summary>264 passed</summary>

- `external/wpt/css/css-backgrounds/parsing/background-position-x-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand-serialization.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-attachment-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-y-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-shorthand.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-position-x-computed.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-computed.sub.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-repeat-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-size-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-color-valid.html`
- `external/wpt/css/css-backgrounds/parsing/background-clip-computed.html`
- `external/wpt/css/css-backgrounds/parsing/background-image-invalid.html`
- `external/wpt/css/css-backgrounds/parsing/background-origin-computed.html`
- `external/wpt/css/css-backgrounds/parsing/box-shadow-valid.html`
- `fast/borders/outline-negative-start.html`
- `fast/borders/borderRadiusDashed02.html`
- `fast/borders/empty-border-radius.html`
- `fast/borders/border-image-massive-scale.html`
- `fast/borders/cornerShapeConcaveOutlineOffset.html`
- `fast/borders/fieldsetBorderRadius.html`
- `fast/borders/borderRadiusInvalidColor.html`
- `fast/borders/border-width-percent.html`
- `fast/borders/borderRadiusArcs01.html`
- `fast/borders/border-image-repeat-space-horiz.html`
- `fast/borders/border-radius-groove-01.html`
- `fast/borders/dashed-1px-with-border-radius.html`
- `fast/borders/cornerShapeColorJoin05.html`
- `fast/borders/cornerShapeColorJoin01.html`
- `fast/borders/borderRadiusSolid02.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius001.html`
- `fast/borders/border-image-scaled-gradient.html`
- `fast/borders/borderShapeDottedShape.html`
- `fast/borders/border-image-repeat-round.html`
- `fast/borders/borderRadiusDouble03.html`
- `fast/borders/borderRadiusDouble09.html`
- `fast/borders/webkit-border-radius.html`
- `fast/borders/border-radius-valid-border-clipping.html`
- `fast/borders/border-image-trumps-radius.html`
- `fast/borders/border-radius-wide-border-05.html`
- `fast/borders/cornerShapeOutlineSolid.html`
- `fast/borders/borderRadiusOutset01.html`
- `fast/borders/extreme-outline-offset-crash.html`
- `fast/borders/border-image-rotate-transform.html`
- `fast/borders/cornerShapeDouble.html`
- `fast/borders/corner-webexposed.html`
- `fast/borders/cornerShapeOutlineAuto.html`
- `fast/borders/mixed-border-styles-radius2.html`
- `fast/borders/border-radius-circle.html`
- `fast/borders/cornerShapeOutlineGroove.html`
- `fast/borders/different-color-borders.html`
- `fast/borders/rtl-border-01.html`
- `fast/borders/border-image-reset-by-border-shorthand.html`
- `fast/borders/borderRadiusSolid03.html`
- `fast/borders/borderRadiusDouble04.html`
- `fast/borders/border-radius-with-layer.html`
- `fast/borders/borderRadiusDouble07.html`
- `fast/borders/border-image-repeat-space-both.html`
- `fast/borders/cornerShapeOutlineAuto-offset.html`
- `fast/borders/border-image-scrambled.html`
- `fast/borders/border-radius-groove-02.html`
- `fast/borders/border-image-slice-omission.html`
- `fast/borders/border-image-width-negative.html`
- `fast/borders/border-radius-parsing.html`
- `fast/borders/cornerShapeOutlineNegative.html`
- `fast/borders/cornerShapeOutlineGreaterThanRadius.html`
- `fast/borders/border-radius-constraints.html`
- `fast/borders/border-image-fill-inline-no-border.html`
- `fast/borders/border-image-outset.html`
- `fast/borders/transparent-currentcolor-crash.html`
- `fast/borders/borderRadiusDashed04.html`
- `fast/borders/border-mixed-alpha.html`
- `fast/borders/border-radius-child.html`
- `fast/borders/inline-mask-overlay-image-outset-vertical-rl.html`
- `fast/borders/borderRadiusSolid04.html`
- `fast/borders/border-image-repeat-space-non-multiple.html`
- `fast/borders/rtl-border-03.html`
- `fast/borders/borderRadiusDotted03.html`
- `fast/borders/cornerShapeRadiiOverlap001.html`
- `fast/borders/borderRadiusMultiColors02.html`
- `fast/borders/mixed-border-styles-radius.html`
- `fast/borders/cornerShapeOutlineDotted03.html`
- `fast/borders/border-antialiasing.html`
- `fast/borders/border-image-repeat.html`
- `fast/borders/borderRadiusDashed03.html`
- `fast/borders/inline-mask-overlay-image-outset.html`
- `fast/borders/borderRadiusMultiColors01.html`
- `fast/borders/outline-rounded-border.html`
- `fast/borders/cornerShapeColorJoin09.html`
- `fast/borders/border-image-width-numbers-computed-style.html`
- `fast/borders/cornerShapeColorJoin03.html`
- `fast/borders/cornerShapeTriangle.html`
- `fast/borders/borderShapeDashedPolygon.html`
- `fast/borders/border-mixed-alpha2.html`
- `fast/borders/0px-borders-no-line-height.html`
- `fast/borders/border-radius-inline-flow.html`
- `fast/borders/border-nearly-zero-alpha-crash.html`
- `fast/borders/cornerShapeDotted01.html`
- `fast/borders/borderRadiusSlope.html`
- `fast/borders/borderRadiusSolid01.html`
- `fast/borders/borderRadiusDouble05.html`
- `fast/borders/borderRadiusDashed01.html`
- `fast/borders/border-radius-inset-outset.html`
- `fast/borders/cornerShapeRadiiOverlap004.html`
- `fast/borders/negative-border-width.html`
- `fast/borders/cornerShapeBorderGreaterThanRadius002.html`
- `fast/borders/short-border-plus-large-rounded-radii-bleed.html`
- `fast/borders/thin-dotted-borders.html`
- `fast/borders/cornerShapeOutlineSolidPartial.html`
- `fast/borders/border-radius-mask-video-crash.html`
- `fast/borders/border-inner-bleed.html`
- `fast/borders/borderRadiusDashed06.html`
- `fast/borders/border-image-outset-in-shorthand.html`
- `fast/borders/border-styles-split.html`
- `fast/borders/border-large-radius-opposite-wide-edge.html`
- `fast/borders/overflow-hidden-border-radius-force-backing-store.html`
- `fast/borders/borderRadiusDotted06.html`
- `fast/borders/border-radius-wide-border-06.html`
- `fast/borders/border-left-right-same-bottom-different-color.html`
- `fast/borders/cornerShapeRidge.html`
- `fast/borders/border-image-scale-transform.html`
- `fast/borders/border-radius-wide-border-01.html`
- `fast/borders/border-radius-wide-border-04.html`
- `fast/borders/border-radius-mask-canvas-with-shadow.html`
- `fast/borders/border-image-longhand.html`
- `fast/borders/border-radius-iframe.html`
- `fast/borders/cornerShapeRadiiOverlap003.html`
- `fast/borders/border-image-omit-right-slice.html`
- `fast/borders/border-image-should-not-display.html`
- `fast/borders/only-one-border-with-width.html`
- `fast/borders/border-image-01.html`
- `fast/borders/border-radius-different-width-001-double.html`
- `fast/borders/border-image-width-rounding.html`
- `fast/borders/border-radius-different-width-001.html`
- `fast/borders/border-radius-with-empty-inner-border.html`
- `fast/borders/borderRadiusDotted05.html`
- `fast/borders/cornerShapeOutlineDashedBevel.html`
- `fast/borders/borderRadiusGroove01.html`
- `fast/borders/cornerShapeOutlineOffset.html`
- `fast/borders/borderRadiusDotted04.html`
- `fast/borders/border-shadow-large-radius.html`
- `fast/borders/cornerShapeOutlineDouble.html`
- `fast/borders/border-image-fill-no-border.html`
- `fast/borders/cornerShapeConcaveShadowSpread.html`
- `fast/borders/cornerShapeColorJoin08.html`
- `fast/borders/border-radius-complex-inner.html`
- `fast/borders/borderRadiusGroove02.html`
- `fast/borders/borderShapeDoublePolygon.html`
- `fast/borders/border-radii-computed-style-zero-value.html`
- `fast/borders/borderRadiusDouble02.html`
- `fast/borders/border-image-outset-split-inline.html`
- `fast/borders/border-image-width-numbers.html`
- `fast/borders/borderRadiusDotted02.html`
- `fast/borders/border-radius-wide-border-02.html`
- `fast/borders/border-radius-position.html`
- `fast/borders/border-radius-background-constrained.html`
- `fast/borders/border-image-svg-zoomed.html`
- `fast/borders/cornerShapeColorJoin07.html`
- `fast/borders/rtl-border-04.html`
- `fast/borders/cornerShapeColorJoin04.html`
- `fast/borders/border-radius-wide-border-03.html`
- `fast/borders/border-radius-mask-canvas-border.html`
- `fast/borders/cornerShapeColorJoin02.html`
- `fast/borders/cornerShapeRadiiOverlap002.html`
- `fast/borders/borderRadiusDouble06.html`
- `fast/borders/borderRadiusDashed05.html`
- `fast/borders/border-color-visited.html`
- `fast/borders/border-box-overflow-crash.html`
- `fast/borders/cornerShapeConcaveShadowOffset.html`
- `fast/borders/cornerShapeGroove.html`
- `fast/borders/border-radius-groove-03.html`
- `fast/borders/rtl-border-02.html`
- `fast/borders/border-image-slice-rounding.html`
- `fast/borders/cornerShapeOutlineSolidBevel.html`
- `fast/borders/cornerShapeDashed01.html`
- `fast/borders/cornerShapeSingleRadius.html`
- `fast/borders/border-radius-with-box-shadow-01.html`
- `fast/borders/borderRadiusDouble08.html`
- `fast/borders/border-image-source.html`
- `fast/borders/borderRadiusAllStylesAllCorners.html`
- `fast/borders/cornerShapeOutlineDotted02.html`
- `fast/borders/border-image-parsing-support.html`
- `fast/borders/border-image-slice-constrained.html`
- `fast/borders/0px-borders.html`
- `fast/borders/border-image-side-reduction.html`
- `fast/borders/border-width-below-1.html`
- `fast/borders/inline-mask-overlay-image.html`
- `fast/borders/cornerShapeOutlineDotted.html`
- `fast/borders/double-1px-border-assert.html`
- `fast/borders/border-radius-complex-inner-double.html`
- `fast/borders/borderRadiusDouble01.html`
- `fast/borders/cornerShapeHyperellipseSmallRadius.html`
- `fast/borders/border-radius-with-box-shadow.html`
- `fast/borders/cornerShapeColorJoin06.html`
- `fast/borders/borderRadiusInset01.html`
- `fast/borders/borderRadiusRidge01.html`
- `fast/borders/border-radius-constraints-double.html`
- `fast/borders/border-image-inherits-with-border.html`
- `fast/borders/border-image-slice-parsing-support.html`
- `fast/borders/cornerShapeTriangle002.html`
- `fast/borders/mixed-border-styles.html`
- `fast/borders/borderRadiusDotted01.html`
- `fast/borders/border-image-slices.html`
- `fast/borders/dotted-border-ajoining-thick.html`
- `fast/borders/cornerShapeOutlineRidge.html`
- `paint/invalidation/outline/outline-inset.html`
- `paint/invalidation/outline/focus-ring-on-inline-continuation-move.html`
- `paint/invalidation/outline/continuation-after-outline.html`
- `paint/invalidation/outline/layer-child-outline.html`
- `paint/invalidation/outline/border-outline-0.html`
- `paint/invalidation/outline/focus-ring-on-child-move.html`
- `paint/invalidation/outline/outline-current-color.html`
- `paint/invalidation/outline/focus-ring-for-anchor1.html`
- `paint/invalidation/outline/outline-change-vertical-rl.html`
- `paint/invalidation/outline/outline-change-offset.html`
- `paint/invalidation/outline/focus-ring-for-anchor.html`
- `paint/invalidation/outline/focus-ring-on-continuation-move.html`
- `paint/invalidation/outline/outline-shrinking.html`
- `paint/invalidation/outline/focus-ring.html`
- `paint/invalidation/outline/focus-ring-continuation-move-crash.html`
- `paint/invalidation/outline/outline-continuations.html`
- `paint/invalidation/outline/outline-become-affected-by-descendant.html`
- `paint/invalidation/outline/outline-auto-descendant-transform.html`
- `paint/invalidation/outline/outline-repaint-glitch.html`
- `paint/invalidation/outline/outline-change-repaint.html`
- `paint/invalidation/outline/inline-outline-repaint-2.html`
- `paint/invalidation/outline/outline-containing-image-in-non-standard-mode.html`
- `paint/invalidation/outline/outline-child-repaint.html`
- `paint/invalidation/outline/border-radius-with-outline.html`
- `paint/invalidation/outline/outline-change-invalidation.html`
- `paint/invalidation/outline/outline-change-continuations.html`
- `paint/invalidation/outline/focus-layers.html`
- `paint/invalidation/outline/outline-not-affected-by-descendant.html`
- `paint/invalidation/outline/focus-continuations.html`
- `paint/invalidation/outline/outline-add-repaint.html`
- `paint/invalidation/outline/outline-become-not-affected-by-descendant.html`
- `paint/invalidation/outline/focus-enable-continuations.html`
- `paint/roundedrects/circle-with-shadow.html`
- `paint/roundedrects/composited-overflow-and-border-radius-clip.html`
- `paint/roundedrects/input-with-rounded-rect-and-shadow.html`
- `paint/roundedrects/degenerate-radius-assert.html`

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

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
