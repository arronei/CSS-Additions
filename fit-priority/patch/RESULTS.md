# CSS Fit Priority patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 213/213 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches and all their features on. 2 more subtests need flex items with visibility: collapse to collapse, which Chromium doesn't do, so they couldn't run and aren't counted. web_tests: 14 tests ran as expected, 1 couldn't be checked here (precondition failed).

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/fit-priority`.

Ran 2026-12-26 20:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

29 tests: 27 passed, 2 skipped.

### Didn't pass or didn't run

- `fit-priority/tests/fit-priority-collapse.html`: **skipped**. Couldn't run here: every subtest's precondition failed.
- `wpt_internal/fit-priority/fit-priority-collapse.html`: **skipped**. Couldn't be checked here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>27 passed</summary>

- `fit-priority/tests/fit-priority-algorithm.html` (33/33 subtests)
- `fit-priority/tests/fit-priority-changes.html` (22/22 subtests)
- `fit-priority/tests/fit-priority-computed.html` (17/17 subtests)
- `fit-priority/tests/fit-priority-fit.html` (10/10 subtests)
- `fit-priority/tests/fit-priority-focus.html` (13/13 subtests)
- `fit-priority/tests/fit-priority-hidden-boxes.html` (10/10 subtests)
- `fit-priority/tests/fit-priority-hidden-items.html` (4/4 subtests)
- `fit-priority/tests/fit-priority-intrinsic.html` (20/20 subtests)
- `fit-priority/tests/fit-priority-order.html` (13/13 subtests)
- `fit-priority/tests/fit-priority-paint.html` (1/1 subtests)
- `fit-priority/tests/fit-priority-parsing.html` (27/27 subtests)
- `fit-priority/tests/fit-priority-query.html` (20/20 subtests)
- `fit-priority/tests/fit-priority-sizes.html` (23/23 subtests)
- `wpt_internal/fit-priority/edge-cases.html`
- `wpt_internal/fit-priority/fit-priority-algorithm.html`
- `wpt_internal/fit-priority/fit-priority-changes.html`
- `wpt_internal/fit-priority/fit-priority-computed.html`
- `wpt_internal/fit-priority/fit-priority-fit.html`
- `wpt_internal/fit-priority/fit-priority-focus.html`
- `wpt_internal/fit-priority/fit-priority-hidden-boxes.html`
- `wpt_internal/fit-priority/fit-priority-hidden-items.html`
- `wpt_internal/fit-priority/fit-priority-intrinsic.html`
- `wpt_internal/fit-priority/fit-priority-order.html`
- `wpt_internal/fit-priority/fit-priority-paint.html`
- `wpt_internal/fit-priority/fit-priority-parsing.html`
- `wpt_internal/fit-priority/fit-priority-query.html`
- `wpt_internal/fit-priority/fit-priority-sizes.html`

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

Config: [known failures on this PC](https://github.com/arronei/web-platform-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
