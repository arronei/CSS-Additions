# Relative stacking patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 147/147 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 11/11 of the patch's own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/z-index`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

10 tests: 10 passed.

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

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/z-index/edge-cases.html`: After the test takes away anchor-name and z-index, it now sets the values it had before (`--ref` and `stack(--ref, 1)`) instead of the empty string. No assertion changed.
  - Why: The empty string removes the inline declaration, so the reference had no name and the follower no level, and the box could not go back to where the test expects it. Approved on 2026-12-25.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
