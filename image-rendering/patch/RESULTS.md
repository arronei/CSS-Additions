# Exact filters for `image-rendering` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 2 tests ran as expected, 15 didn't: New failures: wpt_internal/image-rendering/image-rendering-srgb-linear.html, wpt_internal/image-rendering/image-rendering-box-shrink.html, wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html, wpt_internal/image-rendering/image-rendering-premultiplied.html, wpt_internal/image-rendering/image-rendering-background.html, wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html, wpt_internal/image-rendering/image-rendering-bicubic-shrink.html, wpt_internal/image-rendering/image-rendering-object-fit-cover.html, wpt_internal/image-rendering/image-rendering-box-enlarge.html, wpt_internal/image-rendering/edge-cases.html, wpt_internal/image-rendering/image-rendering-inherited.html, wpt_internal/image-rendering/image-rendering-bilinear-shrink.html, wpt_internal/image-rendering/image-rendering-lanczos-shrink.html, wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html, wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-rendering`.

Ran 2026-12-18 01:20 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.4 minutes.

17 tests: 2 passed, 15 failed.

### Didn't pass or didn't run

- `wpt_internal/image-rendering/image-rendering-srgb-linear.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C02105210 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-box-shrink.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C0210C850 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-bilinear-enlarge.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C02113E90 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-premultiplied.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C02107080 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-background.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C0210E6C0 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-lanczos-enlarge.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C021035F0 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-bicubic-shrink.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C0210AC30 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-object-fit-cover.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C02107080 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-box-enlarge.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C0210E678 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named 'Setting, changing and removing the value updates the computed value' specified 1 'cleanup' function, and 1 returned a non-undefined value.
  Found 0 FAIL, 0 TIMEOUT, 6 NOTRUN.
  [NOTRUN] An invalid value doesn't replace a valid one
  [NOTRUN] Nested elements inherit the keyword and the color space together
  [NOTRUN] initial, inherit and unset carry the color space
  [NOTRUN] Removing an element and inserting it again
  [NOTRUN] A style sheet rule, changed and removed
  [NOTRUN] CSS.supports
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-inherited.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C0210AF90 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-bilinear-shrink.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C021125D0 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-lanczos-shrink.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C02107080 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-enlarge.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C0210E678 URL: about:blank?reset-web-test
  ```
  </details>
- `wpt_internal/image-rendering/image-rendering-bicubic-enlarge.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Error output:
  There are 1 documents currently alive:
  - Document 0000772C021035F0 URL: about:blank?reset-web-test
  ```
  </details>

<details><summary>2 passed</summary>

- `wpt_internal/image-rendering/image-rendering-nearest-neighbor-shrink.html`
- `wpt_internal/image-rendering/image-rendering-filters-parsing.html`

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

**Passed**: Parsing is token-based through the existing CSSParserTokenStream helpers (ConsumeIdent, Peek().Id()), with no string indexing, so there is no new bounds or overflow risk. The new ComputedStyle field is a plain CSSValueID enum, not a pointer or GC object. ApplyValue only accepts the 3-item list that ParseSingleValue builds (DCHECKed). No script runs during style or layout, no IPC, nothing cross-origin: the paint change only picks a Skia sampling level that already exists (nearest or bilinear), so no new pixel data is exposed.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
