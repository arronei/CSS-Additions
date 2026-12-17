# `outline-radius` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: web_tests (the proposal's tests and the patch's own): All 8 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/outline-radius`.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

8 tests: 8 passed.

<details><summary>8 passed</summary>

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

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107528 URL: about:blank?reset-web-test
  ```
  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02110CD8 URL: about:blank?reset-web-test
  ```
  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210CBC0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-image-border-radius.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02109000 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/scaled-border-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210E480 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/block-mask-overlay-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021121D8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-huge-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210AEF0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/block-mask-overlay-image-outset.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210EBF0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/bidi-009a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB402107808 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-split-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB402112D88 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-image-scaled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB402107248 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/rtl-border-05.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210B6C0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-canvas-all.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB402108E88 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/outline-alpha-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402108BB8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/outline-alpha-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103DE8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/bidi-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E94021127B0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-canvas.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107648 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-canvas-padding.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E940210EF08 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-canvas-with-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107268 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-with-composited-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E94021034A0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-percent.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB402103608 URL: about:blank?reset-web-test
  ```
  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210EC90 URL: about:blank?reset-web-test
  ```
  </details>
- `paint/invalidation/outline/inline-focus.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  {
    "layers": [
      {
        "name": "Scrolling background of LayoutView #document",
        "bounds": [800, 600],
        "contentsOpaque": true,
        "backgroundColor": "#FFFFFF",
        "invalidations": [
          [583, 0, 217, 235]
        ]
      }
    ]
  }
  ```
  </details>
- `fast/borders/border-radius-mask-video-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  [24828:2496:1216/235236.113:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:140] Failed to enum adapter by LUID
  [24828:2496:1216/235236.113:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:162] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007EB402114F20 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-image-outset-split-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B178 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-video-ratio.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021106E0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-video.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  [5372:34360:1216/235146.917:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:140] Failed to enum adapter by LUID
  [5372:34360:1216/235146.917:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:162] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007E9402112C20 URL: about:blank?reset-web-test
  ```
  </details>

<details><summary>273 passed</summary>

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

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C021120F8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/bidi-009a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00001694021077E0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/bidi-012.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000169402103AD0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/scaled-border-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 000016940210E178 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/block-mask-overlay-image-outset.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000169402111DB0 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/rtl-border-05.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000169402111988 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-split-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000169402103650 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-canvas-all.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000169402114370 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-with-composited-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02103458 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/block-mask-overlay-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000169402103448 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-canvas.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02111288 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-canvas-with-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 000021740210AB80 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-image-scaled.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02107080 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-canvas-padding.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02112328 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/outline-alpha-block.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C0210BAF8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-huge-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C02113B80 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/bidi-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C0210EDE8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/outline-alpha-inline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C0210EDE8 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-percent.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C021051C0 URL: about:blank?reset-web-test
  ```
  </details>
- `paint/invalidation/outline/layer-outline-horizontal.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 000012A402112298 URL: about:blank?reset-web-test
  ```
  </details>
- `paint/invalidation/outline/inline-outline-repaint.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 000012A4021076D0 URL: about:blank?reset-web-test
  ```
  </details>
- `paint/invalidation/outline/layer-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 000012A40210EB18 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-video-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  [23524:43252:1216/221644.858:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:140] Failed to enum adapter by LUID
  [23524:43252:1216/221644.858:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:162] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 0000169402109188 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-video-ratio.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 000016940210CD78 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-image-outset-split-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000169402111C48 URL: about:blank?reset-web-test
  ```
  </details>
- `fast/borders/border-radius-mask-video.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 00000C3C0210CA60 URL: about:blank?reset-web-test
  ```
  </details>
- `paint/invalidation/outline/inline-focus.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  {
    "layers": [
      {
        "name": "Scrolling background of LayoutView #document",
        "bounds": [800, 600],
        "contentsOpaque": true,
        "backgroundColor": "#FFFFFF",
        "invalidations": [
          [583, 0, 217, 235]
        ]
      }
    ]
  }
  ```
  </details>

<details><summary>265 passed</summary>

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

**Passed**: Parsing reuses ConsumeRadii (bounded to four values per list, non-negative lengths), and ApplyValue only reads lists the parser built, with CHECKs on their length. Painting computes float radii, constrains them with FloatRoundedRect::ConstrainRadii, and only grows them by non-negative outline outsets; gfx::Rect clamps an inner edge that a negative offset collapses to zero size. No new GC objects held across calls, no script during style or paint, no IPC, nothing cross-origin. The ink-overflow rect is unchanged, so the outline can't paint outside the area it already invalidates.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
