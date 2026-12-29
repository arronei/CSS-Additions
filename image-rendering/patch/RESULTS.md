# Exact filters for `image-rendering` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

195/199 proposal tests; web_tests: 69 tests ran as expected, 4 didn't: New failures: wpt_internal/image-rendering/image-rendering-after-transition.html, wpt_internal/image-rendering/image-rendering-border-image.html, wpt_internal/image-rendering/image-rendering-video.html, wpt_internal/image-rendering/image-rendering-canvas.html

Ran 2026-12-26 20:34 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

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
- `wpt_internal/image-rendering/image-rendering-after-transition.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002234021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-border-image.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002234021072A8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-video.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [22496:36252:1226/113424.597:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [22496:36252:1226/113424.597:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 000022340210AFF8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-canvas.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000223402112840 URL: about:blank?reset-web-test</pre>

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
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`

</details>

### Memory safety: Not passed

319 tests ran as expected, 20 didn't: 16 of them also fail without the feature. New failures: wpt_internal/image-rendering/image-rendering-video.html, wpt_internal/image-rendering/image-rendering-border-image.html, wpt_internal/image-rendering/image-rendering-canvas.html, wpt_internal/image-rendering/image-rendering-after-transition.html

Ran 2026-12-26 20:34 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

340 tests: 311 passed, 1 skipped, 8 expected failures, 16 known failures, 4 failed.

#### Didn't pass or didn't run

- `wpt_internal/image-rendering/image-rendering-video.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [30552:30908:1226/115544.558:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [30552:30908:1226/115544.559:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  There are 1 documents currently alive:
  - Document 00007EAC02116300 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-border-image.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02113350 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-canvas.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107398 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-after-transition.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02112A08 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021130B0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/imagemap-focus-ring-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210EAC8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-map-anchor-children.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02112840 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402106050 URL: about:blank?reset-web-test</pre>

  </details>
- `images/favicon-as-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021102D0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402109CD8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210AA28 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402116760 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-with-color-profile.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02107230 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02114EC8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/pixel-crack-image-background-webkit-transform-scale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021126D0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02110600 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210A7B8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02112E40 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02116718 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402110100 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402109178 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021123E0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210F2B8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210E9B8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210B058 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02103430 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021055B0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021101C0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>311 passed</summary>

- `wpt_internal/image-rendering/image-rendering-rotate.html`
- `wpt_internal/image-rendering/image-rendering-space-lab.html`
- `wpt_internal/image-rendering/image-rendering-full-precision.html`
- `wpt_internal/image-rendering/image-rendering-no-pixels.html`
- `wpt_internal/image-rendering/image-rendering-space-alpha.html`
- `wpt_internal/image-rendering/image-rendering-hint-auto-linear.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3.html`
- `wpt_internal/image-rendering/image-rendering-box-uneven.html`
- `wpt_internal/image-rendering/image-rendering-values.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-centers.html`
- `wpt_internal/image-rendering/image-rendering-skew.html`
- `wpt_internal/image-rendering/image-rendering-background-crop.html`
- `wpt_internal/image-rendering/image-rendering-alpha-clamp.html`
- `wpt_internal/image-rendering/image-rendering-cascade.html`
- `wpt_internal/image-rendering/image-rendering-space-no-blend.html`
- `wpt_internal/image-rendering/image-rendering-flip.html`
- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`
- `wpt_internal/image-rendering/image-rendering-transform-scale.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-contain.html`
- `wpt_internal/image-rendering/image-rendering-input-image.html`
- `wpt_internal/image-rendering/image-rendering-object.html`
- `wpt_internal/image-rendering/image-rendering-background-repeat.html`
- `wpt_internal/image-rendering/edge-cases.html`
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-background.html`
- `wpt_internal/image-rendering/image-rendering-mixed-scale.html`
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`
- `wpt_internal/image-rendering/image-rendering-unscaled.html`
- `wpt_internal/image-rendering/image-rendering-svg-image.html`
- `wpt_internal/image-rendering/image-rendering-object-view-box.html`
- `wpt_internal/image-rendering/image-rendering-perspective.html`
- `wpt_internal/image-rendering/image-rendering-space-a98-rgb.html`
- `wpt_internal/image-rendering/image-rendering-wide-gamut.html`
- `wpt_internal/image-rendering/image-rendering-mask-image.html`
- `wpt_internal/image-rendering/image-rendering-decode-size.html`
- `wpt_internal/image-rendering/image-rendering-rotate-shrink.html`
- `wpt_internal/image-rendering/image-rendering-content.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`
- `wpt_internal/image-rendering/image-rendering-inherited-from-parent.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-space-display-p3-linear.html`
- `wpt_internal/image-rendering/image-rendering-space-xyz.html`
- `wpt_internal/image-rendering/image-rendering-unaligned.html`
- `wpt_internal/image-rendering/image-rendering-clip.html`
- `wpt_internal/image-rendering/image-rendering-svg-raster.html`
- `wpt_internal/image-rendering/image-rendering-fractional-size.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-animated-image.html`
- `wpt_internal/image-rendering/image-rendering-inherited.html`
- `wpt_internal/image-rendering/image-rendering-list-style-image.html`
- `wpt_internal/image-rendering/image-rendering-space-oklab.html`
- `wpt_internal/image-rendering/image-rendering-video-poster.html`
- `wpt_internal/image-rendering/image-rendering-orientation.html`
- `wpt_internal/image-rendering/image-rendering-hint-smooth-linear.html`
- `wpt_internal/image-rendering/image-rendering-zoom.html`
- `wpt_internal/image-rendering/image-rendering-accessible-name.html`
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`
- `wpt_internal/image-rendering/image-rendering-dynamic.html`
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`
- `wpt_internal/image-rendering/image-rendering-space-prophoto-rgb.html`
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`
- `wpt_internal/image-rendering/image-rendering-space-rec2020.html`
- `wpt_internal/image-rendering/image-rendering-rotate-90.html`
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`
- `wpt_internal/image-rendering/image-rendering-rotate-middle.html`
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`
- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/image-rendering-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `images/image-document-remove-listener.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/directly-composited-image-orientation.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/image-invalid-data.html`
- `images/animated-images-use-counter-005.html`
- `images/jpeg-with-half_scan-2.html`
- `images/png-suite/test.html`
- `images/png-crbug423310049.html`
- `images/icon-0colors.html`
- `images/drag-image-2.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/color-profile-image-shape.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/webgl-teximage2d.html`
- `images/animated-images-use-counter-003.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/cross-fade-blending.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/2-comp.html`
- `images/color-profile-background-image-cover.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/imagemap-nested-area.html`
- `images/drag-svg-image.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/animated-images-use-counter-001.html`
- `images/object-image.html`
- `images/color-profile-border-image.html`
- `images/move-image-to-new-document.html`
- `images/border.html`
- `images/drag-image-transformed-child.html`
- `images/img-dimensions-styled.html`
- `images/pixelated-hidpi.html`
- `images/embed-image.html`
- `images/image-change-src.html`
- `images/motion-jpeg-single-frame.html`
- `images/cross-fade-sizing.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/cross-fade-tiled.html`
- `images/image-with-invalid-svg.html`
- `images/dont-crash-with-null-gif-frames.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/color-profile-image-canvas.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/animated-gif-fast-crash.html`
- `images/pixelated-composited.html`
- `images/paint-subrect.html`
- `images/sprite-no-bleed.html`
- `images/color-profile-iframe.html`
- `images/transparent-gif-paint-background.html`
- `images/animated-images-use-counter-004.html`
- `images/optimize-contrast-image.html`
- `images/color-profile-image-canvas-svg.html`
- `images/image-load-reset-on-new-base.html`
- `images/55.html`
- `images/color-profile-clip.html`
- `images/jpeg-with-half_scan.html`
- `images/drag-image.html`
- `images/color-profile-background-image-repeat.html`
- `images/png-inside-ico.html`
- `images/animated-gif-with-offsets.html`
- `images/182.html`
- `images/busted-oval-does-not-render.html`
- `images/image-map-zoom-alt-content.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/color-profile-animate-rotate.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/pdf-as-background.html`
- `images/icon-decoding.html`
- `images/image-zoom-to-500.html`
- `images/image-zoom-to-25.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/invalid-image-url-crash.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/gif-loop-count.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/cross-fade-background-size.html`
- `images/extra-image-in-image-document.html`
- `images/content-url-image-with-alt-text.html`
- `images/image-css3-content-data.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/paletted-png-with-color-profile.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/image-empty-src-no-display.html`
- `images/object-data-url-case-insensitivity.html`
- `images/pdf-as-tiled-background.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/color-profile-image-filter-all.html`
- `images/update-alt-text.html`
- `images/animated-background-image-crash.html`
- `images/size-failure.html`
- `images/text-content-crash.html`
- `images/cHRM_color_spin.html`
- `images/image-load-event-crash.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/paint-subrect-grid.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/image-load-event-in-fragment.html`
- `images/imagemap-scroll.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/width-on-broken-data-src.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/color-profile-border-fade.html`
- `images/image-empty-data.html`
- `images/large-size-image-crash.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/23-55.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/enable-images-then-detach-crash.html`
- `images/cross-fade-overflow-position.html`
- `images/png_per_row_alpha_decoding.html`
- `images/png-extra-row-crash.html`
- `images/image-document-write-assert.html`
- `images/server-side-imagemap.html`
- `images/color-profile-image-pseudo-content.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/load-img-with-empty-src.html`
- `images/huge-image-viewport-scale.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/color-profile-reflection.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/color-jpeg-with-color-profile.html`
- `images/cross-fade-broken-image.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/color-profile-image-object-fit.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/bad-png.html`
- `images/image-map-multiple.html`
- `images/color-profile-background-clip-text.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/cross-fade-svg-size-diff.html`
- `images/read-past-end-of-buffer.html`
- `images/mask-box-image-crash.html`
- `images/color-profile-border-image-source.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/image-hover-display-alt.html`
- `images/percent-height-image.html`
- `images/color-profile-drag-image.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/pixelated-border-image.html`
- `images/viewport-in-standalone-image-document.html`
- `images/color-profile-object.html`
- `images/pixelated-canvas.html`
- `images/2-dht.html`
- `images/crash-bad-cast.html`
- `images/cross-fade-invalidation.html`
- `images/pixelated-background-image.html`
- `images/zoomed-img-size.html`
- `images/webp-flip.html`
- `images/image-with-zero-size-svg.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/zoomed-offset-size.html`
- `images/image-page-injected-script-crash.html`
- `images/drag-pdf-as-image.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/destroyed-image-load-event.html`
- `images/color-profile-svg-foreign-object.html`
- `images/webp-color-profile-lossless.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/text-content-crash-2.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/image-map-zoom.html`
- `images/pixelated-image.html`
- `images/gif-short-app-extension-string.html`
- `images/cross-fade-svg-size.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/optimize-contrast-canvas.html`
- `images/cross-fade-svg-fragments.html`
- `images/cross-fade-simple.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/animated-images-use-counter-002.html`
- `images/12-55.html`
- `images/color-profile-animate.html`
- `images/imagemap-circle-focus-ring.html`
- `images/webp-animation.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/imagemap-focus-ring.html`
- `images/pixelated-svg-image.html`
- `images/drag-image-transformed-parent.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/zoomed-img-height-acid3.html`

</details>

### Regressions: Not passed

249 tests ran as expected, 17 didn't: 16 of them also fail without the feature. Unsteady: images/icon-0colors.html.

Ran 2026-12-26 20:34 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

266 tests: 240 passed, 9 expected failures, 16 known failures, 1 unsteady.

#### Didn't pass or didn't run

- `images/icon-0colors.html`: **unsteady** (FAIL PASS). Failed, then passed when run again (FAIL PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C0210AE50 URL: about:blank?reset-web-test</pre>

  </details>
- `images/missing-image-border-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006EEC02106F58 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-1px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C02111A38 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images-empty-alt.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C02106AE8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C02113478 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-16px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006EEC02109B20 URL: about:blank?reset-web-test</pre>

  </details>
- `images/png-with-color-profile.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C0210C858 URL: about:blank?reset-web-test</pre>

  </details>
- `images/imagemap-focus-ring-zoom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C02114148 URL: about:blank?reset-web-test</pre>

  </details>
- `images/favicon-as-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006EEC02110460 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-in-map.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006EEC02103528 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F1402113390 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-10px-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F1402111038 URL: about:blank?reset-web-test</pre>

  </details>
- `images/pixel-crack-image-background-webkit-transform-scale.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F1402109770 URL: about:blank?reset-web-test</pre>

  </details>
- `images/alt-text-wrapping.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F14021124E0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/image-map-anchor-children.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F1402112700 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-block-flow-images.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006EEC02117418 URL: about:blank?reset-web-test</pre>

  </details>
- `images/rendering-broken-0px-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C02109CB0 URL: about:blank?reset-web-test</pre>

  </details>
- `images/jpeg-with-color-profile.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006EEC02111F08 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-group.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C0210CAF8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg-fill-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C0210AD58 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-object-fit.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F140210AD18 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-mask-image-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F14021092B8 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-space.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F140210E498 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-background-image-cross-fade.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F1402112A48 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-svg.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007C6C02103710 URL: about:blank?reset-web-test</pre>

  </details>
- `images/color-profile-image-canvas-pattern.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005F14021075B0 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>240 passed</summary>

- `external/wpt/css/css-images/animation/object-position-interpolation.html`
- `external/wpt/css/css-images/animation/object-position-composition.html`
- `external/wpt/css/css-images/animation/image-no-interpolation.html`
- `external/wpt/css/css-images/animation/object-view-box-interpolation.html`
- `external/wpt/css/css-images/animation/image-slice-interpolation-math-functions-tentative.html`
- `external/wpt/css/css-images/parsing/gradient-position-computed.html`
- `external/wpt/css/css-images/parsing/object-position-invalid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-valid.html`
- `external/wpt/css/css-images/parsing/object-fit-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-computed.html`
- `external/wpt/css/css-images/parsing/image-function-computed.html`
- `external/wpt/css/css-images/parsing/object-position-computed.html`
- `external/wpt/css/css-images/parsing/image-rendering-valid.html`
- `external/wpt/css/css-images/parsing/conic-gradient-calc-angle-percentage-invalid.html`
- `external/wpt/css/css-images/parsing/image-resolution-valid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-computed.html`
- `external/wpt/css/css-images/parsing/object-fit-invalid.html`
- `external/wpt/css/css-images/parsing/image-function-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-invalid.html`
- `external/wpt/css/css-images/parsing/image-rendering-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-valid.html`
- `external/wpt/css/css-images/parsing/image-orientation-valid.html`
- `external/wpt/css/css-images/parsing/gradient-position-invalid.html`
- `external/wpt/css/css-images/parsing/object-fit-computed.html`
- `external/wpt/css/css-images/parsing/image-rendering-computed.html`
- `external/wpt/css/css-images/parsing/gradient-color-mix-variadic-computed.html`
- `external/wpt/css/css-images/parsing/image-resolution-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-interpolation-method-invalid.html`
- `external/wpt/css/css-images/parsing/object-position-valid.html`
- `external/wpt/css/css-images/parsing/image-function-invalid.html`
- `external/wpt/css/css-images/parsing/gradient-position-valid.html`
- `images/cHRM_color_spin.html`
- `images/color-profile-munsell-srgb-to-srgb.html`
- `images/yuv-decode-eligible/color-profile-image-profile-match.html`
- `images/yuv-decode-eligible/color-profile-image.html`
- `images/yuv-decode-eligible/jpeg-missing-eoi.html`
- `images/yuv-decode-eligible/color-profile-layer-filter.html`
- `images/yuv-decode-eligible/webp-color-profile-crash.html`
- `images/yuv-decode-eligible/webp-no-color-profile-lossy.html`
- `images/yuv-decode-eligible/webp-color-profile-lossy.html`
- `images/yuv-decode-eligible/color-profile-border-radius.html`
- `images/yuv-decode-eligible/color-profile-layer.html`
- `images/yuv-decode-eligible/color-profile-filter.html`
- `images/yuv-decode-eligible/webp-image-decoding.html`
- `images/image-page-injected-script-crash.html`
- `images/color-profile-background-image-cross-fade-png.html`
- `images/text-content-crash.html`
- `images/drag-pdf-as-image.html`
- `images/png-suite/test.html`
- `images/read-past-end-of-buffer.html`
- `images/color-profile-drag-image.html`
- `images/color-profile-background-image-cover.html`
- `images/gray-scale-jpeg-with-color-profile.html`
- `images/image-empty-data.html`
- `images/image-with-invalid-svg.html`
- `images/crash-bad-cast.html`
- `images/large-size-image-crash.html`
- `images/paint-subrect.html`
- `images/gif-loop-count.html`
- `images/cross-fade-svg-size.html`
- `images/png-color-profile-ignore-gamma.html`
- `images/imagemap-focus-ring-outline-color-explicitly-inherited-from-map.html`
- `images/imagemap-duplicate-outlines-crash.html`
- `images/imagemap-focus-ring-outline-color-not-inherited-from-map.html`
- `images/animated-background-image-crash.html`
- `images/onload-event-when-reloading-image-after-interrupted-broken-image-load.html`
- `images/image-empty-src-no-display.html`
- `images/color-profile-image-svg-resource-url.html`
- `images/style-access-during-imageChanged-crash.html`
- `images/cross-fade-blending.html`
- `images/imagemap-focus-ring-in-positioned-container.html`
- `images/color-profile-reflection.html`
- `images/link-body-content-imageDimensionChanged-crash.html`
- `images/pixelated-image.html`
- `images/animated-gif-with-offsets.html`
- `images/animated-gif-fast-crash.html`
- `images/color-profile-background-image-repeat.html`
- `images/image-map-zoom.html`
- `images/border.html`
- `images/zoomed-img-height-acid3.html`
- `images/color-profile-image-shape.html`
- `images/svg-image-load-reset-on-new-base.html`
- `images/extra-image-in-image-document.html`
- `images/55.html`
- `images/invalid-image-url-crash.html`
- `images/color-profile-image-canvas-svg.html`
- `images/imagemap-dynamic-area-updates.html`
- `images/jpeg-with-half_scan-2.html`
- `images/jpeg-yuv-progressive-image.html`
- `images/imagemap-focus-ring.html`
- `images/crash-img-child-when-fallback-content-added.html`
- `images/script-counter-imageDimensionChanged-crash.html`
- `images/drag-image-transformed-parent.html`
- `images/png_per_row_alpha_decoding.html`
- `images/cross-fade-svg-size-diff.html`
- `images/percent-height-image.html`
- `images/image-with-zero-size-svg.html`
- `images/update-alt-text.html`
- `images/color-profile-clip.html`
- `images/drag-image-2.html`
- `images/color-profile-border-fade.html`
- `images/drag-image-transformed-child.html`
- `images/png-crbug423310049.html`
- `images/crash-when-zoom-factor-changes.html`
- `images/imagemap-overflowing-circle-focus-ring.html`
- `images/color-profile-animate-rotate.html`
- `images/crash-when-fallback-content-deleted.html`
- `images/pixelated-background-image.html`
- `images/cross-fade-background-size.html`
- `images/zoomed-img-size.html`
- `images/object-data-url-case-insensitivity.html`
- `images/move-image-to-new-document.html`
- `images/imagemap-focus-ring-outline-color.html`
- `images/viewport-in-standalone-image-document.html`
- `images/2-dht.html`
- `images/content-url-broken-image-with-alt-text.html`
- `images/paint-subrect-grid.html`
- `images/image-zoom-to-25.html`
- `images/huge-image-viewport-scale.html`
- `images/rgb-png-with-cmyk-color-profile.html`
- `images/imagemap-polygon-focus-ring.html`
- `images/animated-images-use-counter-003.html`
- `images/imagemap-overflowing-polygon-focus-ring.html`
- `images/crossfade-client-not-removed-crash.html`
- `images/image-map-multiple.html`
- `images/onload-event-when-reloading-image-after-successful-image-load.html`
- `images/pixelated-canvas.html`
- `images/transparent-gif-paint-background.html`
- `images/optimize-contrast-canvas.html`
- `images/imagemap-circle-focus-ring.html`
- `images/onload-event-when-reloading-image-after-interrupted-null-src-load.html`
- `images/jpeg-with-non-interleaved-dc-channels-1.html`
- `images/webp-color-profile-lossless.html`
- `images/color-profile-munsell-adobe-to-srgb-webgl.html`
- `images/image-document-write-assert.html`
- `images/webgl-teximage2d.html`
- `images/color-profile-animate.html`
- `images/object-image.html`
- `images/png-missing-plte-before-trns-crash.html`
- `images/color-profile-image-filter-all.html`
- `images/sprite-no-bleed.html`
- `images/optimize-contrast-image.html`
- `images/gray-scale-png-with-color-profile.html`
- `images/natural-dimensions-correct-after-image-reset.html`
- `images/imagemap-focus-ring-with-scale-transform.html`
- `images/imagemap-focus-ring-zoom-style.html`
- `images/motion-jpeg-single-frame.html`
- `images/image-change-src.html`
- `images/image-click-scale-restore-zoomed-image.html`
- `images/cross-fade-simple.html`
- `images/color-profile-munsell-adobe-to-srgb.html`
- `images/destroyed-image-load-event.html`
- `images/jpeg-yuv-progressive-canvas.html`
- `images/color-profile-svg-foreign-object.html`
- `images/gif-short-app-extension-string.html`
- `images/cross-fade-invalidation.html`
- `images/pixelated-svg-image.html`
- `images/pixelated-border-image.html`
- `images/zoomed-offset-size.html`
- `images/jpeg-with-non-interleaved-dc-channels.html`
- `images/2-comp.html`
- `images/load-img-with-empty-src.html`
- `images/jpeg-yuv-image-decoding.html`
- `images/webp-color-profile-lossy-alpha.html`
- `images/png-inside-ico.html`
- `images/png-extra-row-crash.html`
- `images/pixelated-hidpi.html`
- `images/mask-box-image-crash.html`
- `images/webp-flip.html`
- `images/img-dimensions-styled.html`
- `images/color-profile-image-pseudo-content.html`
- `images/icon-decoding.html`
- `images/image-change-without-resize-shouldnt-layout.html`
- `images/cross-fade-tiled.html`
- `images/size-failure.html`
- `images/style-access-during-imageChanged-style-freeze.html`
- `images/text-content-crash-2.html`
- `images/webp-animation.html`
- `images/cmyk-jpeg-with-color-profile.html`
- `images/color-profile-object.html`
- `images/image-load-event-in-fragment.html`
- `images/content-url-image-with-alt-text-dynamic-2.html`
- `images/image-load-event-crash.html`
- `images/image-load-reset-on-new-base.html`
- `images/propagating-calc-to-fallback-placeholder.html`
- `images/image-invalid-data.html`
- `images/busted-oval-does-not-render.html`
- `images/rgb-jpeg-endian-pixels.html`
- `images/imagemap-focus-ring-with-paint-root-offset.html`
- `images/rgb-jpeg-with-adobe-marker-only.html`
- `images/content-url-image-with-alt-text.html`
- `images/animated-images-use-counter-002.html`
- `images/color-profile-background-clip-text.html`
- `images/color-profile-border-image-source.html`
- `images/paletted-png-with-color-profile.html`
- `images/embed-does-not-propagate-dimensions-to-object-ancestor.html`
- `images/ycbcr-with-cmyk-color-profile.html`
- `images/color-profile-image-canvas.html`
- `images/drag-image-descendant-iframe-composited.html`
- `images/color-jpeg-with-color-profile.html`
- `images/pixelated-composited.html`
- `images/server-side-imagemap.html`
- `images/imagemap-focus-ring-zoom-style-default-shape.html`
- `images/image-document-remove-listener.html`
- `images/directly-composited-image-orientation.html`
- `images/imagemap-scroll.html`
- `images/182.html`
- `images/cross-fade-sizing.html`
- `images/jpeg-with-half_scan.html`
- `images/image-map-zoom-alt-content.html`
- `images/bad-png.html`
- `images/cross-fade-overflow-position.html`
- `images/drag-image-descendant-painting-sibling.html`
- `images/image-css3-content-data.html`
- `images/drag-image.html`
- `images/content-url-image-with-alt-text-dynamic.html`
- `images/imagemap-focus-ring-zero-outline-width.html`
- `images/color-profile-iframe.html`
- `images/color-profile-border-image.html`
- `images/width-on-broken-data-src.html`
- `images/pdf-as-background.html`
- `images/animated-images-use-counter-005.html`
- `images/cross-fade-svg-fragments.html`
- `images/enable-images-then-detach-crash.html`
- `images/drag-svg-image.html`
- `images/image-hover-display-alt.html`
- `images/image-map-multiple-xhtml.xhtml`
- `images/animated-images-use-counter-004.html`
- `images/image-zoom-to-500.html`
- `images/fallback-when-image-loading-disabled.html`
- `images/multiple-inflight-error-event-crash.html`
- `images/23-55.html`
- `images/embed-image.html`
- `images/animated-images-use-counter-001.html`
- `images/percentage-height-image-with-auto-height-container-computes-as-percentage.html`
- `images/cross-fade-broken-image.html`
- `images/pdf-as-tiled-background.html`
- `images/12-55.html`
- `images/imagemap-nested-area.html`
- `images/dont-crash-with-null-gif-frames.html`

</details>

### Security review: Passed

- Exact resampling runs when cc rasterizes the image, on the renderer's raster worker threads, through a PaintImageGenerator that holds only immutable settings and a reference-counted copy of the source PaintImage: no Blink heap objects or main-thread state.
- Each image is limited to 64 million pixels of source or result, 256 MiB for the buffer between passes and 256 MiB for stored filter weights, and about a billion multiply-adds.
- These limits are checked in double precision before anything is allocated, and again against the decoded frame's size at raster time.
- An image over the limits is drawn with Skia's ordinary bilinear filter, the result keeps the source's cross-origin read-back taint, and images that don't use the new keywords take the unchanged path.
- Independent review: ok after it fixed uncounted filter-weight memory (an extreme stretch or shrink could exhaust memory on a raster thread), moved the limits into the platform function itself, and made a NaN extent safe.

Ran 2026-12-26 20:34 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 195/199 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 69 tests ran as expected, 4 didn't: New failures: wpt_internal/image-rendering/image-rendering-after-transition.html, wpt_internal/image-rendering/image-rendering-border-image.html, wpt_internal/image-rendering/image-rendering-canvas.html, wpt_internal/image-rendering/image-rendering-video.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-rendering`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

76 tests: 68 passed, 8 failed.

### Didn't pass or didn't run

- `image-rendering/tests/image-rendering-after-transition.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like image-rendering-box-shrink-ref.html
  64 pixels differ, by up to 168 (allowed: 0-1 in 0-64 pixels).</pre>

  </details>
- `image-rendering/tests/image-rendering-border-image.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like image-rendering-border-image-ref.html
  784 pixels differ, by up to 39 (allowed: 0-1 in 0-784 pixels).</pre>

  </details>
- `image-rendering/tests/image-rendering-canvas.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like image-rendering-box-shrink-ref.html
  64 pixels differ, by up to 168 (allowed: 0-1 in 0-64 pixels).</pre>

  </details>
- `image-rendering/tests/image-rendering-video.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like image-rendering-video-ref.html
  1105 pixels differ, by up to 198 (allowed: 0-2 in 0-1360 pixels).</pre>

  </details>
- `wpt_internal/image-rendering/image-rendering-after-transition.html`: **failed** (FAIL). Failed.
- `wpt_internal/image-rendering/image-rendering-border-image.html`: **failed** (FAIL). Failed.
- `wpt_internal/image-rendering/image-rendering-canvas.html`: **failed** (FAIL). Failed.
- `wpt_internal/image-rendering/image-rendering-video.html`: **failed** (FAIL). Failed.

<details markdown="1"><summary>68 passed</summary>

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

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Exact resampling runs when cc rasterizes the image, on the renderer's raster worker threads, through a PaintImageGenerator that holds only immutable settings and a reference-counted copy of the source PaintImage: no Blink heap objects or main-thread state.
- Each image is limited to 64 million pixels of source or result, 256 MiB for the buffer between passes and 256 MiB for stored filter weights, and about a billion multiply-adds.
- These limits are checked in double precision before anything is allocated, and again against the decoded frame's size at raster time.
- An image over the limits is drawn with Skia's ordinary bilinear filter, the result keeps the source's cross-origin read-back taint, and images that don't use the new keywords take the unchanged path.
- Independent review: ok after it fixed uncounted filter-weight memory (an extreme stretch or shrink could exhaust memory on a raster thread), moved the limits into the platform function itself, and made a NaN extent safe.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
