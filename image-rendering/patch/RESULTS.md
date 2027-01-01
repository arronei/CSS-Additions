# Exact filters for `image-rendering` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 199/199 proposal tests; web_tests: All 75 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-rendering`.

Ran 2027-01-01 05:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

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
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/transform-changed.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-video.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/canvas-drawn-again.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-canvas.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/image-rendering-after-transition.html`
- `wpt_internal/image-rendering/image-rendering-border-image.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`

</details>

## Memory safety

**Passed**: 325 tests ran as expected, 16 didn't: 16 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-29 18:02 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

342 tests: 317 passed, 1 skipped, 8 expected failures, 16 known failures.

### Didn't pass or didn't run

- `images/imagemap-focus-ring-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210E718 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210A770 URL: about:blank?reset-web-test</pre>

  </details>
- `images/favicon-as-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02110738 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02117218 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02106F60 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02109A40 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103580 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02110DC8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02116120 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210DD30 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210DA70 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210E350 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210C7C8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-with-color-profile.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02113FB8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/pixel-crack-image-background-webkit-transform-scale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210C7D8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-map-anchor-children.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210ED70 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02114A48 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210EA88 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210E820 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210AEB8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02111D10 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02105538 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>317 passed</summary>

- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/transform-changed.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/canvas-drawn-again.html`
- `wpt_internal/image-rendering/image-rendering-video.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-border-image.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-after-transition.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-canvas.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `images/cross-fade-svg-size-diff.html`
- `images/color-profile-image-canvas.html`
- `images/crash-bad-cast.html`
- `images/jpeg-with-half_scan-2.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/png-suite/test.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/image-page-injected-script-crash.html`
- `images/color-profile-animate-rotate.html`
- `images/png_per_row_alpha_decoding.html`
- `images/transparent-gif-paint-background.html`
- `images/size-failure.html`
- `images/text-content-crash-2.html`
- `images/pixelated-image.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/image-invalid-data.html`
- `images/motion-jpeg-single-frame.html`
- `images/read-past-end-of-buffer.html`
- `images/jpeg-with-half_scan.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/paint-subrect-grid.html`
- `images/cross-fade-sizing.html`
- `images/image-empty-data.html`
- `images/optimize-contrast-canvas.html`
- `images/paletted-png-with-color-profile.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/color-profile-object.html`
- `images/webgl-teximage2d.html`
- `images/pixelated-canvas.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/percent-height-image.html`
- `images/color-profile-background-image-cover.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/pixelated-border-image.html`
- `images/webp-animation.html`
- `images/color-profile-clip.html`
- `images/pixelated-hidpi.html`
- `images/invalid-image-url-crash.html`
- `images/pixelated-svg-image.html`
- `images/color-profile-image-pseudo-content.html`
- `images/2-comp.html`
- `images/cross-fade-overflow-position.html`
- `images/drag-image.html`
- `images/busted-oval-does-not-render.html`
- `images/sprite-no-bleed.html`
- `images/color-profile-image-filter-all.html`
- `images/move-image-to-new-document.html`
- `images/cross-fade-invalidation.html`
- `images/viewport-in-standalone-image-document.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/2-dht.html`
- `images/color-profile-image-shape.html`
- `images/imagemap-scroll.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/zoomed-img-size.html`
- `images/cross-fade-background-size.html`
- `images/animated-images-use-counter-001.html`
- `images/image-empty-src-no-display.html`
- `images/img-dimensions-styled.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/server-side-imagemap.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/bad-png.html`
- `images/update-alt-text.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/image-zoom-to-500.html`
- `images/image-zoom-to-25.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/load-img-with-empty-src.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/image-load-reset-on-new-base.html`
- `images/directly-composited-image-orientation.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/drag-image-transformed-child.html`
- `images/animated-images-use-counter-004.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/cHRM_color_spin.html`
- `images/cross-fade-broken-image.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/png-crbug423310049.html`
- `images/destroyed-image-load-event.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/extra-image-in-image-document.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/color-profile-border-fade.html`
- `images/animated-gif-with-offsets.html`
- `images/zoomed-offset-size.html`
- `images/drag-pdf-as-image.html`
- `images/image-map-zoom-alt-content.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/pixelated-composited.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/imagemap-nested-area.html`
- `images/webp-color-profile-lossless.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/image-load-event-crash.html`
- `images/animated-images-use-counter-003.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/color-profile-iframe.html`
- `images/gif-loop-count.html`
- `images/cross-fade-simple.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/color-profile-image-canvas-svg.html`
- `images/drag-image-2.html`
- `images/large-size-image-crash.html`
- `images/mask-box-image-crash.html`
- `images/pdf-as-tiled-background.html`
- `images/color-jpeg-with-color-profile.html`
- `images/color-profile-border-image-source.html`
- `images/paint-subrect.html`
- `images/55.html`
- `images/imagemap-circle-focus-ring.html`
- `images/icon-decoding.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/color-profile-animate.html`
- `images/object-image.html`
- `images/enable-images-then-detach-crash.html`
- `images/image-css3-content-data.html`
- `images/huge-image-viewport-scale.html`
- `images/color-profile-background-image-repeat.html`
- `images/color-profile-drag-image.html`
- `images/animated-images-use-counter-005.html`
- `images/webp-flip.html`
- `images/width-on-broken-data-src.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/zoomed-img-height-acid3.html`
- `images/color-profile-image-object-fit.html`
- `images/imagemap-focus-ring.html`
- `images/color-profile-background-clip-text.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/color-profile-svg-foreign-object.html`
- `images/pdf-as-background.html`
- `images/animated-background-image-crash.html`
- `images/182.html`
- `images/image-load-event-in-fragment.html`
- `images/icon-0colors.html`
- `images/cross-fade-svg-fragments.html`
- `images/image-map-zoom.html`
- `images/image-document-write-assert.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/image-hover-display-alt.html`
- `images/animated-images-use-counter-002.html`
- `images/object-data-url-case-insensitivity.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/image-change-src.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/png-extra-row-crash.html`
- `images/content-url-image-with-alt-text.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/border.html`
- `images/cross-fade-tiled.html`
- `images/animated-gif-fast-crash.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/optimize-contrast-image.html`
- `images/12-55.html`
- `images/image-with-invalid-svg.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/gif-short-app-extension-string.html`
- `images/drag-image-transformed-parent.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/image-document-remove-listener.html`
- `images/image-with-zero-size-svg.html`
- `images/png-inside-ico.html`
- `images/image-map-multiple.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/color-profile-reflection.html`
- `images/drag-svg-image.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/embed-image.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/23-55.html`
- `images/pixelated-background-image.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/color-profile-border-image.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/cross-fade-svg-size.html`
- `images/text-content-crash.html`
- `images/cross-fade-blending.html`

</details>

## Regressions

**Passed**: 250 tests ran as expected, 16 didn't: 16 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-29 18:02 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

266 tests: 240 passed, 10 expected failures, 16 known failures.

### Didn't pass or didn't run

- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C02109D00 URL: about:blank?reset-web-test</pre>

  </details>
- `images/imagemap-focus-ring-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002FA402103670 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC021162A0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/favicon-as-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC021100F0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC02114F88 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC0210B4D8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-map-anchor-children.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002FA4021140A0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC021159E0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC021167E0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002FA40210A010 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C021121F8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C02109CF8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/pixel-crack-image-background-webkit-transform-scale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C0210A990 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-with-color-profile.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C0210A9D0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C02115868 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC02103528 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C021105C0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-foreign-object.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C0210B3E8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-object-fit.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC02113D60 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC021121F8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC0210BFB0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC02103680 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002FA40210AED0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002FA4021162F0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000437C0210AEA0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023BC02113768 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>240 passed</summary>

- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/image-rendering-valid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/webgl-teximage2d.html`
- `images/image-with-zero-size-svg.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/png-suite/test.html`
- `images/text-content-crash.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/cross-fade-tiled.html`
- `images/color-profile-animate.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/cross-fade-simple.html`
- `images/server-side-imagemap.html`
- `images/pixelated-canvas.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/object-data-url-case-insensitivity.html`
- `images/color-profile-reflection.html`
- `images/image-zoom-to-500.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/width-on-broken-data-src.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/image-load-reset-on-new-base.html`
- `images/23-55.html`
- `images/image-load-event-in-fragment.html`
- `images/pixelated-image.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/color-profile-border-image-source.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/drag-image.html`
- `images/imagemap-circle-focus-ring.html`
- `images/2-comp.html`
- `images/color-profile-image-shape.html`
- `images/image-change-src.html`
- `images/image-empty-src-no-display.html`
- `images/image-map-zoom.html`
- `images/drag-pdf-as-image.html`
- `images/image-map-zoom-alt-content.html`
- `images/image-empty-data.html`
- `images/color-profile-iframe.html`
- `images/webp-color-profile-lossless.html`
- `images/paint-subrect-grid.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/jpeg-with-half_scan.html`
- `images/color-profile-background-clip-text.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/transparent-gif-paint-background.html`
- `images/pixelated-border-image.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/color-profile-border-image.html`
- `images/gif-short-app-extension-string.html`
- `images/color-profile-image-canvas.html`
- `images/image-invalid-data.html`
- `images/text-content-crash-2.html`
- `images/color-profile-image-canvas-svg.html`
- `images/color-profile-drag-image.html`
- `images/color-profile-clip.html`
- `images/pixelated-background-image.html`
- `images/large-size-image-crash.html`
- `images/cross-fade-svg-size-diff.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/extra-image-in-image-document.html`
- `images/cross-fade-blending.html`
- `images/image-css3-content-data.html`
- `images/png-inside-ico.html`
- `images/animated-gif-fast-crash.html`
- `images/optimize-contrast-canvas.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/border.html`
- `images/image-document-remove-listener.html`
- `images/png-extra-row-crash.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/color-profile-background-image-repeat.html`
- `images/huge-image-viewport-scale.html`
- `images/image-page-injected-script-crash.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/zoomed-img-size.html`
- `images/embed-image.html`
- `images/cross-fade-sizing.html`
- `images/drag-image-2.html`
- `images/pixelated-svg-image.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/color-profile-animate-rotate.html`
- `images/drag-image-transformed-parent.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/load-img-with-empty-src.html`
- `images/animated-background-image-crash.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/optimize-contrast-image.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/motion-jpeg-single-frame.html`
- `images/cross-fade-invalidation.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/imagemap-focus-ring.html`
- `images/imagemap-nested-area.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/color-profile-image-filter-all.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/webp-flip.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/busted-oval-does-not-render.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/size-failure.html`
- `images/animated-images-use-counter-005.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/mask-box-image-crash.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/2-dht.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/drag-image-transformed-child.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/png-crbug423310049.html`
- `images/color-profile-border-fade.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/cross-fade-broken-image.html`
- `images/pdf-as-tiled-background.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/paletted-png-with-color-profile.html`
- `images/viewport-in-standalone-image-document.html`
- `images/gif-loop-count.html`
- `images/icon-0colors.html`
- `images/move-image-to-new-document.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/cross-fade-overflow-position.html`
- `images/content-url-image-with-alt-text.html`
- `images/sprite-no-bleed.html`
- `images/image-map-multiple.html`
- `images/image-load-event-crash.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/cHRM_color_spin.html`
- `images/zoomed-img-height-acid3.html`
- `images/color-jpeg-with-color-profile.html`
- `images/paint-subrect.html`
- `images/cross-fade-background-size.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/cross-fade-svg-fragments.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/pixelated-hidpi.html`
- `images/animated-gif-with-offsets.html`
- `images/animated-images-use-counter-001.html`
- `images/update-alt-text.html`
- `images/enable-images-then-detach-crash.html`
- `images/webp-animation.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/cross-fade-svg-size.html`
- `images/pixelated-composited.html`
- `images/percent-height-image.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/animated-images-use-counter-003.html`
- `images/destroyed-image-load-event.html`
- `images/animated-images-use-counter-004.html`
- `images/color-profile-background-image-cover.html`
- `images/12-55.html`
- `images/directly-composited-image-orientation.html`
- `images/read-past-end-of-buffer.html`
- `images/image-hover-display-alt.html`
- `images/zoomed-offset-size.html`
- `images/color-profile-image-pseudo-content.html`
- `images/image-with-invalid-svg.html`
- `images/55.html`
- `images/182.html`
- `images/object-image.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/bad-png.html`
- `images/crash-bad-cast.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/img-dimensions-styled.html`
- `images/pdf-as-background.html`
- `images/animated-images-use-counter-002.html`
- `images/jpeg-with-half_scan-2.html`
- `images/image-document-write-assert.html`
- `images/png_per_row_alpha_decoding.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/invalid-image-url-crash.html`
- `images/color-profile-object.html`
- `images/drag-svg-image.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/imagemap-scroll.html`
- `images/icon-decoding.html`
- `images/image-zoom-to-25.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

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
