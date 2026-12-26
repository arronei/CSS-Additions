# CSS Fit Priority patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 212/213 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 13 tests ran as expected, 1 couldn't be checked here (precondition failed), 1 didn't: New failures: wpt_internal/fit-priority/fit-priority-intrinsic.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/fit-priority`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

16 tests: 12 passed, 2 skipped, 2 failed.

### Didn't pass or didn't run

- `fit-priority/tests/fit-priority-intrinsic.html`: **failed** (19/20 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the automatic minimum height of a column
  assert_equals: a column container in a 100px column shrinks to it: its min-content main size has only the always and indicator items (#intrinsic) expected 100 but got 120</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-intrinsic.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] the automatic minimum height of a column
    assert_equals: a column container in a 100px column shrinks to it: its min-content main size has only the always and indicator items (#intrinsic) expected 100 but got 120</pre>

  </details>
- `fit-priority/tests/fit-priority-collapse.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  a collapsed item takes no room and isn’t counted when everything fits
  flex items with visibility: collapse aren’t collapsed in this browser
  PRECONDITION_FAILED  a collapsed item isn’t counted beside a hidden one
  flex items with visibility: collapse aren’t collapsed in this browser</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-collapse.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>12 passed</summary>

- `fit-priority/tests/fit-priority-algorithm.html` (33/33 subtests)
- `fit-priority/tests/fit-priority-changes.html` (22/22 subtests)
- `fit-priority/tests/fit-priority-computed.html` (17/17 subtests)
- `fit-priority/tests/fit-priority-fit.html` (10/10 subtests)
- `fit-priority/tests/fit-priority-focus.html` (13/13 subtests)
- `fit-priority/tests/fit-priority-hidden-boxes.html` (10/10 subtests)
- `fit-priority/tests/fit-priority-hidden-items.html` (4/4 subtests)
- `fit-priority/tests/fit-priority-order.html` (13/13 subtests)
- `fit-priority/tests/fit-priority-paint.html` (1/1 subtests)
- `fit-priority/tests/fit-priority-parsing.html` (27/27 subtests)
- `fit-priority/tests/fit-priority-query.html` (20/20 subtests)
- `fit-priority/tests/fit-priority-sizes.html` (23/23 subtests)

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

- No new IPC, parsing of untrusted binary data, or raw memory.
- Snapshots hold `WeakMember<Element>` in a GC'd map; a posted accessibility task holds a `Persistent<Node>` only until it runs.
- Hidden items are still laid out (no fragment-less boxes), so the layout and pre-paint invariants hold.
- fit-state() exposes, to the page's own CSS, only how many of its own items don't fit, which the page can already measure; as with size queries, an autofill preview that changed an item's size could change the count, but form-control sizes don't depend on their previewed value.
- Hit-test, focus and AX checks walk ancestors only after an item was ever hidden in the process.
- Independent review: ok.
- Layout reruns the flex algorithm on copies of the items and never touches the DOM; its work is polynomial in the number of items and ends after at most one pass per item.
- The fit-state() snapshot holds its container and document only through weak references, is checked against the document it belongs to, and restyles at most once per frame, like scroll-state.
- Hidden items reuse line-clamp's hidden-due-to-layout paths for paint, hit testing, focus and accessibility, and these checks now run only in documents that use overflow-items: hide.
- Independent review of the 61a2369 room rule: ok after one fix (a column that keeps its max-height size now flexes its line in that size).
- The change only does layout arithmetic on values already computed in the same pass, plus one call to the cached intrinsic-size path.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
