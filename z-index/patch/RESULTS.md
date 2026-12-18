# Relative stacking patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 5 tests ran as expected, 2 didn't: New failures: wpt_internal/z-index/z-index-relative-computed.html, wpt_internal/z-index/edge-cases.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/z-index`.

Ran 2026-12-18 01:24 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

7 tests: 5 passed, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/z-index/z-index-relative-computed.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] z-index is not inherited
    Cannot set properties of undefined (setting 'zIndex')
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/z-index/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] inherit, initial and unset
    Cannot set properties of undefined (setting 'zIndex')
  [FAIL] the level follows changes to the reference
    assert_true: with no reference the box is auto, under the box at 5: six,follower,ref,row, expected true got false
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>5 passed</summary>

- `wpt_internal/z-index/z-index-relative-stack.html`
- `wpt_internal/z-index/z-index-relative-parsing.html`
- `wpt_internal/z-index/z-index-relative-anchor-top-layer.html`
- `wpt_internal/z-index/z-index-relative-applies.html`
- `wpt_internal/z-index/z-index-relative-extremes.html`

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

**Passed**: No new IPC, no new web-exposed API beyond CSS values. The resolver is stack-allocated, uses indexes into the z-order list and saturating integer math; recursion depth is bounded by the number of stacked children of one stacking context. References are only read through existing layout and paint layer pointers during the list rebuild.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/z-index/z-index-relative-computed.html`: parent.style.zIndex changed to document.getElementById('parent').style.zIndex (twice). Harness bug: the global `parent` is window.parent (a Window, which has no style), not the element with id parent, so the test threw before it checked anything.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
