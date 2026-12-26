# Relative stacking patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 147/147 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/z-index/edge-cases.html. 10 of the patch's 11 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/z-index`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

11 tests: 10 passed, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/z-index/edge-cases.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] the level follows changes to the reference
    assert_true: over its reference again: six,ref,follower,row, expected true got false
  [FAIL] removing and reinserting the reference
    assert_true: the reference is back: six,ref,follower,row, expected true got false</pre>

  </details>

<details markdown="1"><summary>10 passed</summary>

- `z-index/tests/z-index-relative-anchor-top-layer.html` (8/8 subtests)
- `z-index/tests/z-index-relative-animation.html` (7/7 subtests)
- `z-index/tests/z-index-relative-applies.html` (16/16 subtests)
- `z-index/tests/z-index-relative-computed.html` (13/13 subtests)
- `z-index/tests/z-index-relative-extremes.html` (18/18 subtests)
- `z-index/tests/z-index-relative-interaction.html` (2/2 subtests)
- `z-index/tests/z-index-relative-paint-clamp.html` (1/1 subtests)
- `z-index/tests/z-index-relative-paint.html` (1/1 subtests)
- `z-index/tests/z-index-relative-parsing.html` (49/49 subtests)
- `z-index/tests/z-index-relative-stack.html` (32/32 subtests)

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

- No new IPC, no new web-exposed API beyond CSS values.
- The resolver is stack-allocated, uses indexes into the z-order list and saturating integer math; recursion depth is bounded by the number of stacked children of one stacking context.
- References are only read through existing layout and paint layer pointers during the list rebuild.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
