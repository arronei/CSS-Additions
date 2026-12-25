# Exact filters for `image-rendering` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

195/199 proposal tests; web_tests: 69 tests ran as expected, 4 didn't: New failures: wpt_internal/image-rendering/image-rendering-border-image.html, wpt_internal/image-rendering/image-rendering-canvas.html, wpt_internal/image-rendering/image-rendering-video.html, wpt_internal/image-rendering/image-rendering-after-transition.html

Ran 2026-12-25 03:02 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 2.3 minutes.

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
- `wpt_internal/image-rendering/image-rendering-border-image.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005E5402107228 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-canvas.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005E54021127F0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-video.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [21140:14552:1224/185302.744:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [21140:14552:1224/185302.744:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00005E5402112788 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-after-transition.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005E540210EB10 URL: about:blank?reset-web-test</pre>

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
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`

</details>

### Memory safety: Not passed

314 tests ran as expected (306 passed, 8 didn't), 25 didn't: 21 of them also fail without the feature. New failures: wpt_internal/image-rendering/image-rendering-canvas.html, wpt_internal/image-rendering/image-rendering-after-transition.html, wpt_internal/image-rendering/image-rendering-video.html, wpt_internal/image-rendering/image-rendering-border-image.html Rechecked 2026-12-25: 2 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Ran 2026-12-25 03:02 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 5.8 minutes.

340 tests: 306 passed, 1 skipped, 8 expected failures, 19 known failures, 6 failed.

#### Didn't pass or didn't run

- `external/wpt/css/css-images/parsing/image-rendering-valid.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-canvas.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02112A90 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-after-transition.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B058 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-video.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [12980:22592:1224/185425.459:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [12980:22592:1224/185425.459:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007E9C021167E0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-border-image.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02107318 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402114D30 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B0E0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210ACC0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02113CE0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02106B18 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02115350 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210E358 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210E4A0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/favicon-as-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02116150 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-map-anchor-children.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02103610 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-with-color-profile.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103418 URL: about:blank?reset-web-test</pre>

  </details>
- `images/imagemap-focus-ring-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107230 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-suite/test.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021090D8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402106038 URL: about:blank?reset-web-test</pre>

  </details>
- `images/55.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210FF80 URL: about:blank?reset-web-test</pre>

  </details>
- `images/width-on-broken-data-src.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS
  crbug.com/522673: Return the correct width for images with broken data: uri&#39;s.</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210E5B8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/pixel-crack-image-background-webkit-transform-scale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112950 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402109CE8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021036B0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402105588 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B000 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02112228 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402105510 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02113178 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210EB80 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210E830 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>306 passed</summary>

- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/color-profile-image-object-fit.html`
- `images/directly-composited-image-orientation.html`
- `images/zoomed-img-size.html`
- `images/pixelated-image.html`
- `images/webp-animation.html`
- `images/color-profile-image-filter-all.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/zoomed-img-height-acid3.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/imagemap-scroll.html`
- `images/2-dht.html`
- `images/cross-fade-sizing.html`
- `images/webp-color-profile-lossless.html`
- `images/image-change-src.html`
- `images/imagemap-nested-area.html`
- `images/embed-image.html`
- `images/image-document-remove-listener.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/paletted-png-with-color-profile.html`
- `images/12-55.html`
- `images/drag-image-2.html`
- `images/png_per_row_alpha_decoding.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/pixelated-border-image.html`
- `images/cross-fade-blending.html`
- `images/load-img-with-empty-src.html`
- `images/update-alt-text.html`
- `images/pixelated-canvas.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/pixelated-svg-image.html`
- `images/image-load-event-in-fragment.html`
- `images/img-dimensions-styled.html`
- `images/optimize-contrast-image.html`
- `images/pdf-as-tiled-background.html`
- `images/image-zoom-to-25.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/cross-fade-svg-fragments.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/color-profile-image-canvas-svg.html`
- `images/color-profile-border-fade.html`
- `images/color-profile-reflection.html`
- `images/drag-pdf-as-image.html`
- `images/animated-images-use-counter-001.html`
- `images/color-profile-animate-rotate.html`
- `images/server-side-imagemap.html`
- `images/border.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/paint-subrect.html`
- `images/image-load-reset-on-new-base.html`
- `images/cross-fade-svg-size.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/image-with-invalid-svg.html`
- `images/paint-subrect-grid.html`
- `images/color-profile-background-image-cover.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/gif-loop-count.html`
- `images/animated-images-use-counter-003.html`
- `images/object-image.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/color-profile-drag-image.html`
- `images/read-past-end-of-buffer.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/cross-fade-background-size.html`
- `images/color-profile-background-clip-text.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/extra-image-in-image-document.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/cHRM_color_spin.html`
- `images/text-content-crash-2.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/size-failure.html`
- `images/transparent-gif-paint-background.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/2-comp.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/color-profile-image-canvas.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/pixelated-hidpi.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/sprite-no-bleed.html`
- `images/crash-bad-cast.html`
- `images/cross-fade-invalidation.html`
- `images/drag-image-transformed-parent.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/color-profile-background-image-repeat.html`
- `images/animated-gif-fast-crash.html`
- `images/jpeg-with-half_scan-2.html`
- `images/gif-short-app-extension-string.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/color-profile-image-pseudo-content.html`
- `images/bad-png.html`
- `images/image-load-event-crash.html`
- `images/pixelated-background-image.html`
- `images/color-profile-border-image.html`
- `images/color-profile-object.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/color-jpeg-with-color-profile.html`
- `images/cross-fade-broken-image.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/image-page-injected-script-crash.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/drag-svg-image.html`
- `images/enable-images-then-detach-crash.html`
- `images/png-crbug423310049.html`
- `images/busted-oval-does-not-render.html`
- `images/webp-flip.html`
- `images/percent-height-image.html`
- `images/move-image-to-new-document.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/image-with-zero-size-svg.html`
- `images/optimize-contrast-canvas.html`
- `images/content-url-image-with-alt-text.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/animated-gif-with-offsets.html`
- `images/imagemap-circle-focus-ring.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/color-profile-iframe.html`
- `images/animated-images-use-counter-004.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/image-map-multiple.html`
- `images/color-profile-animate.html`
- `images/cross-fade-tiled.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/animated-background-image-crash.html`
- `images/icon-0colors.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/animated-images-use-counter-002.html`
- `images/image-document-write-assert.html`
- `images/color-profile-clip.html`
- `images/drag-image.html`
- `images/object-data-url-case-insensitivity.html`
- `images/image-map-zoom-alt-content.html`
- `images/mask-box-image-crash.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/drag-image-transformed-child.html`
- `images/color-profile-svg-foreign-object.html`
- `images/image-invalid-data.html`
- `images/color-profile-border-image-source.html`
- `images/text-content-crash.html`
- `images/motion-jpeg-single-frame.html`
- `images/cross-fade-overflow-position.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/imagemap-focus-ring.html`
- `images/pixelated-composited.html`
- `images/webgl-teximage2d.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/png-inside-ico.html`
- `images/viewport-in-standalone-image-document.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/cross-fade-svg-size-diff.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/image-empty-data.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/cross-fade-simple.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/icon-decoding.html`
- `images/zoomed-offset-size.html`
- `images/invalid-image-url-crash.html`
- `images/animated-images-use-counter-005.html`
- `images/png-extra-row-crash.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/huge-image-viewport-scale.html`
- `images/large-size-image-crash.html`
- `images/pdf-as-background.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/image-empty-src-no-display.html`
- `images/image-hover-display-alt.html`
- `images/color-profile-image-shape.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/23-55.html`
- `images/182.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/image-css3-content-data.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/image-map-zoom.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/jpeg-with-half_scan.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/destroyed-image-load-event.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/image-zoom-to-500.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`

</details>

### Regressions: Not passed

245 tests ran as expected (237 passed, 8 didn't), 21 didn't: 21 of them also fail without the feature. Rechecked 2026-12-25: 2 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Ran 2026-12-25 03:02 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 2.8 minutes.

266 tests: 237 passed, 8 expected failures, 19 known failures, 2 failed.

#### Didn't pass or didn't run

- `external/wpt/css/css-images/parsing/image-rendering-valid.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `images/image-map-anchor-children.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009140210C6B0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000091402108B00 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000091402112A70 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009140210C378 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C02109960 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C02103438 URL: about:blank?reset-web-test</pre>

  </details>
- `images/favicon-as-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C021106A8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-with-color-profile.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C02107020 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C0210AFE0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B740210EC98 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B7402116C68 URL: about:blank?reset-web-test</pre>

  </details>
- `images/width-on-broken-data-src.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS
  crbug.com/522673: Return the correct width for images with broken data: uri&#39;s.</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B7402105FF0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B7402109CD0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/55.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B740210C378 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-suite/test.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000135402109060 URL: about:blank?reset-web-test</pre>

  </details>
- `images/pixel-crack-image-background-webkit-transform-scale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B74021072B8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/imagemap-focus-ring-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B7402112B68 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B74021176D8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C0210AF50 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C021161E0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009140210D008 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000B740210D5C0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000091402113D28 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009140210EB48 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C0210AD58 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000297C02109820 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>237 passed</summary>

- `images/182.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/pdf-as-background.html`
- `images/color-profile-image-pseudo-content.html`
- `images/drag-image-transformed-child.html`
- `images/invalid-image-url-crash.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/drag-svg-image.html`
- `images/percent-height-image.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/drag-image.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/cross-fade-svg-fragments.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/color-profile-image-canvas.html`
- `images/image-invalid-data.html`
- `images/pixelated-svg-image.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/server-side-imagemap.html`
- `images/png-extra-row-crash.html`
- `images/content-url-image-with-alt-text.html`
- `images/update-alt-text.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/gif-loop-count.html`
- `images/image-with-invalid-svg.html`
- `images/color-profile-background-clip-text.html`
- `images/color-profile-animate.html`
- `images/large-size-image-crash.html`
- `images/cross-fade-background-size.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/color-profile-object.html`
- `images/imagemap-circle-focus-ring.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/paletted-png-with-color-profile.html`
- `images/12-55.html`
- `images/image-map-zoom-alt-content.html`
- `images/image-page-injected-script-crash.html`
- `images/text-content-crash-2.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/destroyed-image-load-event.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/2-dht.html`
- `images/color-profile-reflection.html`
- `images/color-profile-image-shape.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/read-past-end-of-buffer.html`
- `images/viewport-in-standalone-image-document.html`
- `images/gif-short-app-extension-string.html`
- `images/2-comp.html`
- `images/pixelated-canvas.html`
- `images/extra-image-in-image-document.html`
- `images/image-empty-data.html`
- `images/load-img-with-empty-src.html`
- `images/cross-fade-overflow-position.html`
- `images/color-profile-image-filter-all.html`
- `images/imagemap-nested-area.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/color-profile-background-image-cover.html`
- `images/animated-background-image-crash.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/image-map-multiple.html`
- `images/paint-subrect.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/color-profile-border-image-source.html`
- `images/animated-gif-with-offsets.html`
- `images/optimize-contrast-image.html`
- `images/image-load-event-crash.html`
- `images/drag-image-2.html`
- `images/huge-image-viewport-scale.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/webp-color-profile-lossless.html`
- `images/cross-fade-svg-size-diff.html`
- `images/enable-images-then-detach-crash.html`
- `images/cross-fade-tiled.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/crash-bad-cast.html`
- `images/move-image-to-new-document.html`
- `images/image-document-remove-listener.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/busted-oval-does-not-render.html`
- `images/object-data-url-case-insensitivity.html`
- `images/pixelated-image.html`
- `images/color-profile-svg-foreign-object.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/color-profile-image-object-fit.html`
- `images/imagemap-scroll.html`
- `images/sprite-no-bleed.html`
- `images/color-profile-image-canvas-svg.html`
- `images/animated-images-use-counter-003.html`
- `images/animated-gif-fast-crash.html`
- `images/cross-fade-svg-size.html`
- `images/image-load-event-in-fragment.html`
- `images/icon-0colors.html`
- `images/text-content-crash.html`
- `images/pixelated-background-image.html`
- `images/bad-png.html`
- `images/image-with-zero-size-svg.html`
- `images/color-profile-border-fade.html`
- `images/imagemap-focus-ring.html`
- `images/png_per_row_alpha_decoding.html`
- `images/drag-pdf-as-image.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/color-profile-drag-image.html`
- `images/animated-images-use-counter-004.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/mask-box-image-crash.html`
- `images/png-crbug423310049.html`
- `images/color-profile-iframe.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/color-profile-clip.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/cross-fade-invalidation.html`
- `images/image-change-src.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/image-zoom-to-25.html`
- `images/webgl-teximage2d.html`
- `images/zoomed-offset-size.html`
- `images/23-55.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/image-map-zoom.html`
- `images/image-css3-content-data.html`
- `images/animated-images-use-counter-005.html`
- `images/image-zoom-to-500.html`
- `images/motion-jpeg-single-frame.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/image-hover-display-alt.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/color-profile-border-image.html`
- `images/cross-fade-broken-image.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/pixelated-border-image.html`
- `images/size-failure.html`
- `images/pdf-as-tiled-background.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/cross-fade-simple.html`
- `images/icon-decoding.html`
- `images/border.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/color-profile-background-image-repeat.html`
- `images/transparent-gif-paint-background.html`
- `images/optimize-contrast-canvas.html`
- `images/object-image.html`
- `images/embed-image.html`
- `images/jpeg-with-half_scan.html`
- `images/color-profile-animate-rotate.html`
- `images/zoomed-img-height-acid3.html`
- `images/directly-composited-image-orientation.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/drag-image-transformed-parent.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/png-inside-ico.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/animated-images-use-counter-002.html`
- `images/img-dimensions-styled.html`
- `images/cross-fade-blending.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/jpeg-with-half_scan-2.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/color-jpeg-with-color-profile.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/pixelated-composited.html`
- `images/image-empty-src-no-display.html`
- `images/paint-subrect-grid.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/zoomed-img-size.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/cHRM_color_spin.html`
- `images/image-document-write-assert.html`
- `images/cross-fade-sizing.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/pixelated-hidpi.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/webp-animation.html`
- `images/image-load-reset-on-new-base.html`
- `images/webp-flip.html`
- `images/animated-images-use-counter-001.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`

</details>

### Security review: Passed

- Exact resampling runs when cc rasterizes the image, on the renderer's raster worker threads, through a PaintImageGenerator that holds only immutable settings and a reference-counted copy of the source PaintImage: no Blink heap objects or main-thread state.
- Each image is limited to 64 million pixels of source or result, 256 MiB for the buffer between passes and 256 MiB for stored filter weights, and about a billion multiply-adds.
- These limits are checked in double precision before anything is allocated, and again against the decoded frame's size at raster time.
- An image over the limits is drawn with Skia's ordinary bilinear filter, the result keeps the source's cross-origin read-back taint, and images that don't use the new keywords take the unchanged path.
- Independent review: ok after it fixed uncounted filter-weight memory (an extreme stretch or shrink could exhaust memory on a raster thread), moved the limits into the platform function itself, and made a NaN extent safe.

Ran 2026-12-25 03:02 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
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
