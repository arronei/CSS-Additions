# The `::fallback` pseudo-element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 82/82 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 13 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-fallback`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

12 tests: 12 passed.

<details markdown="1"><summary>12 passed</summary>

- `image-fallback/tests/fallback-accessibility.html` (6/6 subtests)
- `image-fallback/tests/fallback-alt-empty.html` (1/1 subtests)
- `image-fallback/tests/fallback-box-model.html` (14/14 subtests)
- `image-fallback/tests/fallback-box.html` (9/9 subtests)
- `image-fallback/tests/fallback-content.html` (8/8 subtests)
- `image-fallback/tests/fallback-generation.html` (14/14 subtests)
- `image-fallback/tests/fallback-order.html` (1/1 subtests)
- `image-fallback/tests/fallback-out-of-scope.html` (1/1 subtests)
- `image-fallback/tests/fallback-parsing.html` (19/19 subtests)
- `image-fallback/tests/fallback-properties.html` (7/7 subtests)
- `image-fallback/tests/fallback-replaces-default.html` (1/1 subtests)
- `image-fallback/tests/fallback-sized-clip.html` (1/1 subtests)

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Not passed**: 377 tests ran as expected, 2 didn't: 1 of them also fails without the feature. New failures: external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

2 tests: 1 known failure, 1 failed.

### Didn't pass or didn't run

- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] &lt;img srcset=&quot;/images/green-256x256.png 9e99999999999999999999999x&quot; data-expect=&quot;0&quot;&gt;
    assert_equals: height expected 0 but got 19</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations-lazy.html`: **known failure** (PASS). Passes unexpectedly, also with every proposal feature turned off in this build, so no proposal caused it.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- :broken reads the img's existing layout disposition, which the image loader already sets after the error, so it reveals nothing the error event doesn't (same for cross-origin no-cors images).
- PseudoStateChanged is called from SetLayoutDisposition, which already runs outside style recalc (it DCHECKs that).
- ::fallback reuses the existing UA-shadow pseudo-element matching (MatchesUAShadowElement) and the existing alt text shadow tree; no new GC objects or members, no new parsing of untrusted input beyond two selector names, no IPC, no script during style or layout.
- The style adjustment only clamps position, float and display.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
