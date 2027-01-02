# Exact filters for `image-rendering` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 199/199 proposal tests; web_tests: All 75 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-rendering`.

Ran 2027-01-01 23:16 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.4 minutes.

148 tests: 147 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/image-rendering/image-rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>147 passed</summary>

- `image-rendering/tests/image-rendering-accessible-name.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-after-transition.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-alpha-clamp.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-animated-image.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-background-crop.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-background-repeat.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-background.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-bicubic-enlarge.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-bicubic-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-bilinear-enlarge.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-bilinear-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-border-image.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-box-enlarge.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-box-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-box-uneven.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-canvas.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-cascade.html` (13/13 subtests)
- `image-rendering/tests/image-rendering-clip.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-content.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-decode-size.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-dynamic.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-filters-parsing.html` (51/51 subtests)
- `image-rendering/tests/image-rendering-flip.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-fractional-size.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-full-precision.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-hint-auto-linear.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-hint-smooth-linear.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-inherited-from-parent.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-inherited.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-input-image.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-lanczos-enlarge.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-lanczos-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-list-style-image.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-mask-image.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-mixed-scale.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-nearest-neighbor-centers.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-nearest-neighbor-enlarge.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-nearest-neighbor-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-no-pixels.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-object-fit-contain.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-object-fit-cover.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-object-view-box.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-object.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-orientation.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-perspective.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-premultiplied.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-rotate-90.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-rotate-middle.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-rotate-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-rotate.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-skew.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-a98-rgb.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-alpha.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-display-p3-linear.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-display-p3.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-lab.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-no-blend.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-oklab.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-prophoto-rgb.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-rec2020.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-space-xyz.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-srgb-linear.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-svg-image.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-svg-raster.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-transform-scale.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-unaligned.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-unscaled.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-values.html` (66/66 subtests)
- `image-rendering/tests/image-rendering-video-poster.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-video.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-wide-gamut.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-zoom.html` (1/1 subtests)
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-canvas.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/transform-changed.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `wpt_internal/image-rendering/image-rendering-border-image.html`
- `wpt_internal/image-rendering/canvas-drawn-again.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-after-transition.html`
- `wpt_internal/image-rendering/image-rendering-video.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`

</details>

## Memory safety

**Passed**: 330 tests ran as expected (320 passed, 10 didn't), 11 didn't: 11 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:16 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 3.3 minutes.

342 tests: 320 passed, 1 skipped, 10 expected failures, 11 known failures.

### Didn't pass or didn't run

- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef40212d700 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed402130bc8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef40212e838 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef402137400 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c02134eb0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c0212e5e8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c0212ac98 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed40212d8d0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c02125ff8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c02137788 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c0212a568 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c0212d938 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c02123758 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-foreign-object.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c02127878 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed40212aeb8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-shape.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef40212aca0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef4021237e8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef4021236c8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef4021328c0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef40212d4f8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e9c02127100 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>320 passed</summary>

- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-after-transition.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/canvas-drawn-again.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-border-image.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/transform-changed.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-video.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-canvas.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/image-map-multiple.html`
- `images/png-suite/test.html`
- `images/destroyed-image-load-event.html`
- `images/paint-subrect.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/drag-image.html`
- `images/animated-images-use-counter-002.html`
- `images/zoomed-img-height-acid3.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/cross-fade-invalidation.html`
- `images/pixel-crack-image-background-webkit-transform-scale.html`
- `images/pixelated-hidpi.html`
- `images/color-profile-animate-rotate.html`
- `images/image-with-invalid-svg.html`
- `images/webp-color-profile-lossless.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/server-side-imagemap.html`
- `images/image-zoom-to-500.html`
- `images/color-profile-background-image-cover.html`
- `images/pixelated-composited.html`
- `images/pixelated-canvas.html`
- `images/image-css3-content-data.html`
- `images/color-profile-image-object-fit.html`
- `images/optimize-contrast-image.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/motion-jpeg-single-frame.html`
- `images/cross-fade-sizing.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/zoomed-img-size.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/image-load-event-crash.html`
- `images/imagemap-circle-focus-ring.html`
- `images/pdf-as-tiled-background.html`
- `images/cHRM_color_spin.html`
- `images/cross-fade-broken-image.html`
- `images/image-document-remove-listener.html`
- `images/color-profile-animate.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/12-55.html`
- `images/extra-image-in-image-document.html`
- `images/move-image-to-new-document.html`
- `images/enable-images-then-detach-crash.html`
- `images/cross-fade-svg-fragments.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/paint-subrect-grid.html`
- `images/image-change-src.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/image-invalid-data.html`
- `images/cross-fade-simple.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/cross-fade-background-size.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/image-with-zero-size-svg.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/image-empty-src-no-display.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/icon-decoding.html`
- `images/directly-composited-image-orientation.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/drag-image-2.html`
- `images/animated-background-image-crash.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/image-page-injected-script-crash.html`
- `images/color-profile-background-image-repeat.html`
- `images/animated-images-use-counter-004.html`
- `images/width-on-broken-data-src.html`
- `images/pixelated-border-image.html`
- `images/image-map-zoom.html`
- `images/optimize-contrast-canvas.html`
- `images/cross-fade-tiled.html`
- `images/cross-fade-svg-size-diff.html`
- `images/border.html`
- `images/text-content-crash.html`
- `images/png-extra-row-crash.html`
- `images/color-profile-clip.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/bad-png.html`
- `images/color-profile-border-image-source.html`
- `images/cross-fade-overflow-position.html`
- `images/image-load-reset-on-new-base.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/pixelated-svg-image.html`
- `images/color-profile-image-canvas-svg.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/png-with-color-profile.html`
- `images/animated-gif-with-offsets.html`
- `images/jpeg-with-half_scan.html`
- `images/23-55.html`
- `images/huge-image-viewport-scale.html`
- `images/webp-flip.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/drag-pdf-as-image.html`
- `images/animated-gif-fast-crash.html`
- `images/img-dimensions-styled.html`
- `images/cross-fade-svg-size.html`
- `images/icon-0colors.html`
- `images/size-failure.html`
- `images/image-map-anchor-children.html`
- `images/color-profile-image-filter-all.html`
- `images/image-map-zoom-alt-content.html`
- `images/pixelated-image.html`
- `images/animated-images-use-counter-001.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/favicon-as-image.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/cross-fade-blending.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/color-profile-iframe.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/color-profile-border-fade.html`
- `images/webgl-teximage2d.html`
- `images/pixelated-background-image.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/color-profile-drag-image.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/image-document-write-assert.html`
- `images/color-jpeg-with-color-profile.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/color-profile-reflection.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/gif-loop-count.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/busted-oval-does-not-render.html`
- `images/percent-height-image.html`
- `images/image-load-event-in-fragment.html`
- `images/png-crbug423310049.html`
- `images/gif-short-app-extension-string.html`
- `images/color-profile-border-image.html`
- `images/2-dht.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/object-data-url-case-insensitivity.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/image-empty-data.html`
- `images/viewport-in-standalone-image-document.html`
- `images/drag-svg-image.html`
- `images/mask-box-image-crash.html`
- `images/animated-images-use-counter-005.html`
- `images/load-img-with-empty-src.html`
- `images/55.html`
- `images/large-size-image-crash.html`
- `images/color-profile-object.html`
- `images/content-url-image-with-alt-text.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/drag-image-transformed-parent.html`
- `images/crash-bad-cast.html`
- `images/jpeg-with-half_scan-2.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/imagemap-nested-area.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/2-comp.html`
- `images/webp-animation.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/sprite-no-bleed.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/transparent-gif-paint-background.html`
- `images/image-zoom-to-25.html`
- `images/embed-image.html`
- `images/paletted-png-with-color-profile.html`
- `images/color-profile-background-clip-text.html`
- `images/pdf-as-background.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/imagemap-scroll.html`
- `images/imagemap-focus-ring.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/image-hover-display-alt.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/update-alt-text.html`
- `images/animated-images-use-counter-003.html`
- `images/read-past-end-of-buffer.html`
- `images/text-content-crash-2.html`
- `images/182.html`
- `images/color-profile-image-canvas.html`
- `images/invalid-image-url-crash.html`
- `images/zoomed-offset-size.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/drag-image-transformed-child.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/imagemap-focus-ring-zoom.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/object-image.html`
- `images/png_per_row_alpha_decoding.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/png-inside-ico.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/color-profile-image-pseudo-content.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/image-rendering-valid.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`

</details>

## Regressions

**Passed**: 255 tests ran as expected (246 passed, 9 didn't), 11 didn't: 11 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:16 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.3 minutes.

266 tests: 246 passed, 9 expected failures, 11 known failures.

### Didn't pass or didn't run

- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x121c02113d28 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x28e402103450 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c02111a68 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c021070d0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c02106008 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c02106008 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x28e402109c20 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c02116b48 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x28e402111b20 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x121c02106f48 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x121c0210d770 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c0210cbd0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c02112d50 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x121c02103680 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x121c02112228 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c0210ac10 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x121c0210af50 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c021144b8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-shape.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c0210adc0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x87c021037a0 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>246 passed</summary>

- `images/image-map-anchor-children.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/pixelated-border-image.html`
- `images/image-load-event-in-fragment.html`
- `images/png-suite/test.html`
- `images/load-img-with-empty-src.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/gray-scale-png-with-color-profile.html`
- `images/imagemap-nested-area.html`
- `images/color-profile-clip.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/destroyed-image-load-event.html`
- `images/imagemap-focus-ring.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/zoomed-img-size.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/image-map-zoom.html`
- `images/animated-gif-fast-crash.html`
- `images/server-side-imagemap.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/image-change-src.html`
- `images/size-failure.html`
- `images/color-profile-svg-foreign-object.html`
- `images/pixelated-background-image.html`
- `images/imagemap-circle-focus-ring.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/image-zoom-to-25.html`
- `images/directly-composited-image-orientation.html`
- `images/image-load-event-crash.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/animated-images-use-counter-003.html`
- `images/favicon-as-image.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/img-dimensions-styled.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/gif-short-app-extension-string.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/webp-animation.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/motion-jpeg-single-frame.html`
- `images/jpeg-with-half_scan.html`
- `images/image-with-zero-size-svg.html`
- `images/drag-image.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/image-map-multiple.html`
- `images/enable-images-then-detach-crash.html`
- `images/image-document-write-assert.html`
- `images/color-profile-background-image-repeat.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/animated-images-use-counter-005.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/color-profile-animate-rotate.html`
- `images/cross-fade-sizing.html`
- `images/border.html`
- `images/paletted-png-with-color-profile.html`
- `images/width-on-broken-data-src.html`
- `images/read-past-end-of-buffer.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/cross-fade-overflow-position.html`
- `images/text-content-crash-2.html`
- `images/busted-oval-does-not-render.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/color-profile-image-pseudo-content.html`
- `images/viewport-in-standalone-image-document.html`
- `images/image-page-injected-script-crash.html`
- `images/cross-fade-svg-size-diff.html`
- `images/animated-images-use-counter-002.html`
- `images/cross-fade-svg-fragments.html`
- `images/drag-image-transformed-parent.html`
- `images/optimize-contrast-canvas.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/image-load-reset-on-new-base.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/drag-pdf-as-image.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/cross-fade-background-size.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/webp-flip.html`
- `images/invalid-image-url-crash.html`
- `images/pixelated-svg-image.html`
- `images/extra-image-in-image-document.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/color-profile-image-object-fit.html`
- `images/image-empty-src-no-display.html`
- `images/pixelated-hidpi.html`
- `images/animated-gif-with-offsets.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/drag-svg-image.html`
- `images/image-with-invalid-svg.html`
- `images/color-profile-drag-image.html`
- `images/optimize-contrast-image.html`
- `images/icon-0colors.html`
- `images/color-profile-background-image-cover.html`
- `images/mask-box-image-crash.html`
- `images/embed-image.html`
- `images/image-invalid-data.html`
- `images/png-crbug423310049.html`
- `images/content-url-image-with-alt-text.html`
- `images/animated-images-use-counter-001.html`
- `images/paint-subrect-grid.html`
- `images/cross-fade-tiled.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/color-profile-animate.html`
- `images/pixel-crack-image-background-webkit-transform-scale.html`
- `images/color-jpeg-with-color-profile.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/12-55.html`
- `images/2-comp.html`
- `images/object-image.html`
- `images/pdf-as-tiled-background.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/2-dht.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/icon-decoding.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/image-document-remove-listener.html`
- `images/png_per_row_alpha_decoding.html`
- `images/image-zoom-to-500.html`
- `images/huge-image-viewport-scale.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/color-profile-border-image.html`
- `images/color-profile-image-canvas-svg.html`
- `images/percent-height-image.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/55.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/image-empty-data.html`
- `images/png-extra-row-crash.html`
- `images/cHRM_color_spin.html`
- `images/animated-images-use-counter-004.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/color-profile-reflection.html`
- `images/cross-fade-broken-image.html`
- `images/jpeg-with-half_scan-2.html`
- `images/imagemap-focus-ring-zoom.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/text-content-crash.html`
- `images/image-map-zoom-alt-content.html`
- `images/large-size-image-crash.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/paint-subrect.html`
- `images/move-image-to-new-document.html`
- `images/image-hover-display-alt.html`
- `images/png-with-color-profile.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/crash-bad-cast.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/pixelated-canvas.html`
- `images/image-css3-content-data.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/png-inside-ico.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/color-profile-border-fade.html`
- `images/object-data-url-case-insensitivity.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/pdf-as-background.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/imagemap-scroll.html`
- `images/color-profile-border-image-source.html`
- `images/pixelated-image.html`
- `images/color-profile-image-filter-all.html`
- `images/transparent-gif-paint-background.html`
- `images/zoomed-offset-size.html`
- `images/sprite-no-bleed.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/23-55.html`
- `images/webgl-teximage2d.html`
- `images/animated-background-image-crash.html`
- `images/cross-fade-svg-size.html`
- `images/webp-color-profile-lossless.html`
- `images/cross-fade-blending.html`
- `images/cross-fade-invalidation.html`
- `images/bad-png.html`
- `images/color-profile-iframe.html`
- `images/zoomed-img-height-acid3.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/gif-loop-count.html`
- `images/update-alt-text.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/pixelated-composited.html`
- `images/182.html`
- `images/color-profile-object.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/drag-image-2.html`
- `images/color-profile-background-clip-text.html`
- `images/color-profile-image-canvas.html`
- `images/cross-fade-simple.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/drag-image-transformed-child.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Exact resampling runs when cc rasterizes the image, on the renderer's raster worker threads, through a PaintImageGenerator that holds only immutable settings and a reference-counted copy of the source PaintImage: no Blink heap objects or main-thread state.
- Each image is limited to 64 million pixels of source or result, 256 MiB for the buffer between passes and 256 MiB for stored filter weights, and about a billion multiply-adds.
- These limits are checked in double precision before anything is allocated, and again against the decoded frame's size at raster time.
- An image over the limits is drawn with Skia's ordinary bilinear filter, the result keeps the source's cross-origin read-back taint, and images that don't use the new keywords take the unchanged path.
- Independent review: ok after it fixed uncounted filter-weight memory (an extreme stretch or shrink could exhaust memory on a raster thread), moved the limits into the platform function itself, and made a NaN extent safe.
- Update (canvas, video, border images): no new IPC or script entry points.
- A tainted canvas or video still isn't drawn into recordings that a page can read, and the resampled image keeps the read-back restriction.
- A slice is checked to be inside the image before its pixels are read.
- The review found two compile errors, a missing repaint and a null pointer after the GPU is lost, all fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
