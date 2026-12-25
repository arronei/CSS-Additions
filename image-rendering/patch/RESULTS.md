# Exact filters for `image-rendering` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

195/199 proposal tests; web_tests: 69 tests ran as expected, 4 didn't: New failures: wpt_internal/image-rendering/image-rendering-video.html, wpt_internal/image-rendering/image-rendering-after-transition.html, wpt_internal/image-rendering/image-rendering-canvas.html, wpt_internal/image-rendering/image-rendering-border-image.html

Ran 2026-12-25 18:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

146 tests: 137 passed, 1 skipped, 8 failed.

#### Didn't pass or didn't run

- `image-rendering/tests/image-rendering-after-transition.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like image-rendering-box-shrink-ref.html
  64 pixels differ, by up to 168 (allowed: 0-1 in 0-64 pixels).</pre>

  </details>
- `image-rendering/tests/image-rendering-border-image.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like image-rendering-border-image-ref.html
  783 pixels differ, by up to 41 (allowed: 0-1 in 0-784 pixels).</pre>

  </details>
- `image-rendering/tests/image-rendering-canvas.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like image-rendering-box-shrink-ref.html
  64 pixels differ, by up to 168 (allowed: 0-1 in 0-64 pixels).</pre>

  </details>
- `image-rendering/tests/image-rendering-video.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like image-rendering-video-ref.html
  1110 pixels differ, by up to 198 (allowed: 0-2 in 0-1360 pixels).</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-video.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [38048:39864:1225/093257.817:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [38048:39864:1225/093257.817:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 0000338C0210AFC0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-after-transition.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000338C0210AF50 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-canvas.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000338C02107540 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-border-image.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000338C0210F5C0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>137 passed</summary>

- `image-rendering/tests/image-rendering-accessible-name.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-alpha-clamp.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-animated-image.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-background-crop.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-background-repeat.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-background.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-bicubic-enlarge.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-bicubic-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-bilinear-enlarge.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-bilinear-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-box-enlarge.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-box-shrink.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-box-uneven.html` (1/1 subtests)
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
- `image-rendering/tests/image-rendering-wide-gamut.html` (1/1 subtests)
- `image-rendering/tests/image-rendering-zoom.html` (1/1 subtests)
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`

</details>

### Memory safety: Not passed

314 tests ran as expected, 25 didn't: 19 of them also fail without the feature. New failures: wpt_internal/image-rendering/image-rendering-canvas.html, wpt_internal/image-rendering/image-rendering-video.html, wpt_internal/image-rendering/image-rendering-border-image.html, wpt_internal/image-rendering/image-rendering-after-transition.html, external/wpt/css/css-images/parsing/image-rendering-valid.html, external/wpt/css/css-images/parsing/image-rendering-computed.html

Ran 2026-12-25 18:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

340 tests: 306 passed, 1 skipped, 8 expected failures, 19 known failures, 6 failed.

#### Didn't pass or didn't run

- `wpt_internal/image-rendering/image-rendering-canvas.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-video.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [24768:24628:1225/095725.160:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [24768:24628:1225/095725.160:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007EDC0210B0B0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-border-image.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02103740 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-after-transition.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210B058 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-images/parsing/image-rendering-valid.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02109BE8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210A9B0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210AFD8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-map-anchor-children.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210E788 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-with-color-profile.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210AB78 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021099C0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/imagemap-focus-ring-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021036A0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021069F8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/55.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02115D58 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210CE58 URL: about:blank?reset-web-test</pre>

  </details>
- `images/pixel-crack-image-background-webkit-transform-scale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210AFD8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/favicon-as-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02108F70 URL: about:blank?reset-web-test</pre>

  </details>
- `images/width-on-broken-data-src.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS
  crbug.com/522673: Return the correct width for images with broken data: uri&#39;s.</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021153F0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02109DF8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210D660 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402106038 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-suite/test.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021090D8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02106FA0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02109300 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210EA60 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021074B8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02114708 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210F6F8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210AAA8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210CF50 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>306 passed</summary>

- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `images/2-dht.html`
- `images/percent-height-image.html`
- `images/animated-images-use-counter-003.html`
- `images/image-map-multiple.html`
- `images/mask-box-image-crash.html`
- `images/color-profile-object.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/drag-image.html`
- `images/image-map-zoom-alt-content.html`
- `images/color-profile-background-clip-text.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/color-profile-background-image-repeat.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/color-profile-background-image-cover.html`
- `images/pixelated-canvas.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/gif-short-app-extension-string.html`
- `images/cross-fade-invalidation.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/huge-image-viewport-scale.html`
- `images/server-side-imagemap.html`
- `images/imagemap-nested-area.html`
- `images/paint-subrect.html`
- `images/image-load-event-crash.html`
- `images/png_per_row_alpha_decoding.html`
- `images/directly-composited-image-orientation.html`
- `images/zoomed-offset-size.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/bad-png.html`
- `images/jpeg-with-half_scan.html`
- `images/pixelated-background-image.html`
- `images/cross-fade-broken-image.html`
- `images/invalid-image-url-crash.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/animated-background-image-crash.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/paint-subrect-grid.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/color-profile-border-image.html`
- `images/image-change-src.html`
- `images/color-profile-drag-image.html`
- `images/border.html`
- `images/viewport-in-standalone-image-document.html`
- `images/image-load-event-in-fragment.html`
- `images/cross-fade-svg-size-diff.html`
- `images/crash-bad-cast.html`
- `images/destroyed-image-load-event.html`
- `images/cross-fade-simple.html`
- `images/cross-fade-background-size.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/pdf-as-background.html`
- `images/color-profile-image-shape.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/drag-pdf-as-image.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/pixelated-composited.html`
- `images/object-data-url-case-insensitivity.html`
- `images/animated-gif-fast-crash.html`
- `images/extra-image-in-image-document.html`
- `images/animated-images-use-counter-005.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/icon-decoding.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/color-profile-animate-rotate.html`
- `images/image-empty-data.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/object-image.html`
- `images/cross-fade-blending.html`
- `images/color-profile-animate.html`
- `images/image-zoom-to-25.html`
- `images/imagemap-focus-ring.html`
- `images/color-profile-iframe.html`
- `images/drag-image-transformed-child.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/12-55.html`
- `images/image-document-write-assert.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/text-content-crash.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/png-extra-row-crash.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/text-content-crash-2.html`
- `images/pixelated-hidpi.html`
- `images/cross-fade-sizing.html`
- `images/large-size-image-crash.html`
- `images/cross-fade-svg-fragments.html`
- `images/pixelated-svg-image.html`
- `images/drag-image-2.html`
- `images/icon-0colors.html`
- `images/size-failure.html`
- `images/drag-image-transformed-parent.html`
- `images/paletted-png-with-color-profile.html`
- `images/image-css3-content-data.html`
- `images/zoomed-img-size.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/23-55.html`
- `images/busted-oval-does-not-render.html`
- `images/image-hover-display-alt.html`
- `images/update-alt-text.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/drag-svg-image.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/webp-animation.html`
- `images/image-zoom-to-500.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/image-map-zoom.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/animated-images-use-counter-001.html`
- `images/pixelated-border-image.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/optimize-contrast-image.html`
- `images/sprite-no-bleed.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/2-comp.html`
- `images/pixelated-image.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/color-profile-svg-foreign-object.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/load-img-with-empty-src.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/webp-color-profile-lossless.html`
- `images/zoomed-img-height-acid3.html`
- `images/imagemap-scroll.html`
- `images/color-profile-image-pseudo-content.html`
- `images/content-url-image-with-alt-text.html`
- `images/animated-images-use-counter-002.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/move-image-to-new-document.html`
- `images/pdf-as-tiled-background.html`
- `images/read-past-end-of-buffer.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/optimize-contrast-canvas.html`
- `images/cross-fade-overflow-position.html`
- `images/182.html`
- `images/color-profile-border-image-source.html`
- `images/image-load-reset-on-new-base.html`
- `images/color-profile-reflection.html`
- `images/jpeg-with-half_scan-2.html`
- `images/enable-images-then-detach-crash.html`
- `images/color-profile-image-object-fit.html`
- `images/transparent-gif-paint-background.html`
- `images/image-invalid-data.html`
- `images/color-jpeg-with-color-profile.html`
- `images/png-inside-ico.html`
- `images/img-dimensions-styled.html`
- `images/cross-fade-svg-size.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/png-crbug423310049.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/cHRM_color_spin.html`
- `images/animated-images-use-counter-004.html`
- `images/color-profile-image-filter-all.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/color-profile-clip.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/cross-fade-tiled.html`
- `images/color-profile-image-canvas.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/animated-gif-with-offsets.html`
- `images/image-empty-src-no-display.html`
- `images/color-profile-image-canvas-svg.html`
- `images/motion-jpeg-single-frame.html`
- `images/image-with-zero-size-svg.html`
- `images/image-with-invalid-svg.html`
- `images/imagemap-circle-focus-ring.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/color-profile-border-fade.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/image-page-injected-script-crash.html`
- `images/webp-flip.html`
- `images/image-document-remove-listener.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/gif-loop-count.html`
- `images/embed-image.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/webgl-teximage2d.html`

</details>

### Regressions: Not passed

245 tests ran as expected, 21 didn't: 19 of them also fail without the feature. New failures: external/wpt/css/css-images/parsing/image-rendering-valid.html, external/wpt/css/css-images/parsing/image-rendering-computed.html

Ran 2026-12-25 18:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

266 tests: 237 passed, 8 expected failures, 19 known failures, 2 failed.

#### Didn't pass or didn't run

- `external/wpt/css/css-images/parsing/image-rendering-valid.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D1402105FF0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D1402103510 URL: about:blank?reset-web-test</pre>

  </details>
- `images/55.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D1402117558 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D1402114D00 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D1402106920 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D1402113BB8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/pixel-crack-image-background-webkit-transform-scale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC02107380 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC0210D5F0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-map-anchor-children.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC021035C8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/favicon-as-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC02114170 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-with-color-profile.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC021126F8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D1402112288 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC02105FF0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC0210D790 URL: about:blank?reset-web-test</pre>

  </details>
- `images/imagemap-focus-ring-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067CC02113FB8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067CC02110AB8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067CC0210A4E0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-suite/test.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002F4C02109060 URL: about:blank?reset-web-test</pre>

  </details>
- `images/width-on-broken-data-src.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS
  crbug.com/522673: Return the correct width for images with broken data: uri&#39;s.</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D140210E868 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC0210CB18 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC02103788 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067CC02108E18 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067CC0210D368 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000067CC02105368 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005D140210E8F0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000042FC0210AD00 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>237 passed</summary>

- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `images/zoomed-img-size.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/cross-fade-tiled.html`
- `images/icon-decoding.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/img-dimensions-styled.html`
- `images/color-profile-iframe.html`
- `images/sprite-no-bleed.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/image-map-zoom.html`
- `images/drag-image.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/border.html`
- `images/gif-short-app-extension-string.html`
- `images/2-comp.html`
- `images/drag-svg-image.html`
- `images/jpeg-with-half_scan-2.html`
- `images/12-55.html`
- `images/color-profile-background-image-repeat.html`
- `images/webp-animation.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/cross-fade-broken-image.html`
- `images/image-zoom-to-25.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/zoomed-offset-size.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/text-content-crash-2.html`
- `images/color-profile-image-object-fit.html`
- `images/pixelated-svg-image.html`
- `images/color-profile-clip.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/color-profile-image-canvas.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/image-with-zero-size-svg.html`
- `images/cross-fade-overflow-position.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/cross-fade-invalidation.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/busted-oval-does-not-render.html`
- `images/webp-color-profile-lossless.html`
- `images/move-image-to-new-document.html`
- `images/imagemap-scroll.html`
- `images/optimize-contrast-canvas.html`
- `images/animated-images-use-counter-003.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/182.html`
- `images/large-size-image-crash.html`
- `images/drag-image-2.html`
- `images/pixelated-composited.html`
- `images/destroyed-image-load-event.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/drag-pdf-as-image.html`
- `images/color-profile-reflection.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/drag-image-transformed-parent.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/image-css3-content-data.html`
- `images/image-change-src.html`
- `images/imagemap-nested-area.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/embed-image.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/zoomed-img-height-acid3.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/png_per_row_alpha_decoding.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/cross-fade-svg-fragments.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/image-document-write-assert.html`
- `images/cross-fade-simple.html`
- `images/paletted-png-with-color-profile.html`
- `images/animated-background-image-crash.html`
- `images/animated-images-use-counter-001.html`
- `images/extra-image-in-image-document.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/paint-subrect.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/imagemap-circle-focus-ring.html`
- `images/color-profile-image-canvas-svg.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/color-profile-drag-image.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/pixelated-hidpi.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/object-data-url-case-insensitivity.html`
- `images/cross-fade-background-size.html`
- `images/image-map-multiple.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/cross-fade-svg-size-diff.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/image-empty-src-no-display.html`
- `images/gif-loop-count.html`
- `images/percent-height-image.html`
- `images/text-content-crash.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/color-profile-background-clip-text.html`
- `images/color-profile-border-image-source.html`
- `images/load-img-with-empty-src.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/image-load-event-in-fragment.html`
- `images/viewport-in-standalone-image-document.html`
- `images/pixelated-image.html`
- `images/color-profile-object.html`
- `images/size-failure.html`
- `images/image-zoom-to-500.html`
- `images/png-inside-ico.html`
- `images/color-profile-svg-foreign-object.html`
- `images/pdf-as-tiled-background.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/color-jpeg-with-color-profile.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/image-map-zoom-alt-content.html`
- `images/read-past-end-of-buffer.html`
- `images/image-document-remove-listener.html`
- `images/image-load-event-crash.html`
- `images/cHRM_color_spin.html`
- `images/imagemap-focus-ring.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/content-url-image-with-alt-text.html`
- `images/png-crbug423310049.html`
- `images/image-empty-data.html`
- `images/animated-gif-with-offsets.html`
- `images/animated-images-use-counter-004.html`
- `images/png-extra-row-crash.html`
- `images/2-dht.html`
- `images/server-side-imagemap.html`
- `images/mask-box-image-crash.html`
- `images/color-profile-image-shape.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/image-hover-display-alt.html`
- `images/animated-images-use-counter-005.html`
- `images/color-profile-background-image-cover.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/optimize-contrast-image.html`
- `images/directly-composited-image-orientation.html`
- `images/update-alt-text.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/transparent-gif-paint-background.html`
- `images/webp-flip.html`
- `images/webgl-teximage2d.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/cross-fade-svg-size.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/cross-fade-blending.html`
- `images/crash-bad-cast.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/23-55.html`
- `images/image-with-invalid-svg.html`
- `images/image-invalid-data.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/enable-images-then-detach-crash.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/paint-subrect-grid.html`
- `images/image-load-reset-on-new-base.html`
- `images/invalid-image-url-crash.html`
- `images/color-profile-image-filter-all.html`
- `images/pdf-as-background.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/color-profile-image-pseudo-content.html`
- `images/motion-jpeg-single-frame.html`
- `images/color-profile-animate.html`
- `images/bad-png.html`
- `images/image-page-injected-script-crash.html`
- `images/color-profile-border-fade.html`
- `images/huge-image-viewport-scale.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/cross-fade-sizing.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/drag-image-transformed-child.html`
- `images/animated-gif-fast-crash.html`
- `images/pixelated-border-image.html`
- `images/icon-0colors.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/pixelated-canvas.html`
- `images/animated-images-use-counter-002.html`
- `images/color-profile-animate-rotate.html`
- `images/object-image.html`
- `images/color-profile-border-image.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/pixelated-background-image.html`
- `images/jpeg-with-half_scan.html`
- `images/imagemap-dynamic-area-updates.html`

</details>

### Security review: Passed

- Exact resampling runs when cc rasterizes the image, on the renderer's raster worker threads, through a PaintImageGenerator that holds only immutable settings and a reference-counted copy of the source PaintImage: no Blink heap objects or main-thread state.
- Each image is limited to 64 million pixels of source or result, 256 MiB for the buffer between passes and 256 MiB for stored filter weights, and about a billion multiply-adds.
- These limits are checked in double precision before anything is allocated, and again against the decoded frame's size at raster time.
- An image over the limits is drawn with Skia's ordinary bilinear filter, the result keeps the source's cross-origin read-back taint, and images that don't use the new keywords take the unchanged path.
- Independent review: ok after it fixed uncounted filter-weight memory (an extreme stretch or shrink could exhaust memory on a raster thread), moved the limits into the platform function itself, and made a NaN extent safe.

Ran 2026-12-25 18:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: web_tests (the proposal's tests and the patch's own): All 17 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-rendering`.

Ran 2026-12-18 05:40 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

17 tests: 17 passed.

<details markdown="1"><summary>17 passed</summary>

- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`

</details>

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

**Passed**

The patch writer's review against Chromium's security guidelines.

- Parsing is token-based through the existing CSSParserTokenStream helpers (ConsumeIdent, Peek().Id()), with no string indexing, so there is no new bounds or overflow risk.
- The new ComputedStyle field is a plain CSSValueID enum, not a pointer or GC object.
- ApplyValue only accepts the 3-item list that ParseSingleValue builds (DCHECKed).
- No script runs during style or layout, no IPC, nothing cross-origin: the paint change only picks a Skia sampling level that already exists (nearest or bilinear), so no new pixel data is exposed.
- The exact resampler reads the decoded frame into a bitmap it allocates, caps source and result at 4096x4096 pixels, computes every index from those sizes with 64-bit products checked against the cap, and indexes only bounds-checked WTF::Vector and std::array; it runs no script and exposes no pixels (the result is only drawn).

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
