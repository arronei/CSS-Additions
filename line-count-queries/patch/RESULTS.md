# CSS Line Count Queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 223/225 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 9 tests ran as expected, 3 didn't: New failures: wpt_internal/line-count-queries/edge-cases.html, wpt_internal/line-count-queries/line-count-animations.html, wpt_internal/line-count-queries/line-count-changes.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/line-count-queries`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

14 tests: 9 passed, 5 failed.

### Didn't pass or didn't run

- `line-count-queries/tests/line-count-animations.html`: **failed** (6/7 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an animation that script starts affects the count
  assert_equals: at 0ms of 1000ms: an animation that script starts runs in the base styles, and affects the count (#base) expected 2 but got 3</pre>

  </details>
- `line-count-queries/tests/line-count-changes.html`: **failed** (7/8 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  text that the query’s rule hides is still counted, and comes back
  assert_equals: &quot;aaaa aaaaaa aaaaaaa&quot;: the text is counted although the query’s own rule hides it (#base) expected 3 but got 2</pre>

  </details>
- `wpt_internal/line-count-queries/edge-cases.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Harness Error. harness_status.status = 1 , harness_status.message = ResizeObserver loop completed with undelivered notifications.
  [FAIL] a container whose display changes between block containers and other boxes
    assert_equals: display: inline expected (string) &quot;none&quot; but got (number) 2</pre>

  </details>
- `wpt_internal/line-count-queries/line-count-animations.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] an animation that script starts affects the count
    assert_equals: at 0ms of 1000ms: an animation that script starts runs in the base styles, and affects the count (#base) expected 2 but got 3</pre>

  </details>
- `wpt_internal/line-count-queries/line-count-changes.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] text that the query’s rule hides is still counted, and comes back
    assert_equals: &quot;aaaa aaaaaa aaaaaaa&quot;: the text is counted although the query’s own rule hides it (#base) expected 3 but got 2</pre>

  </details>

<details markdown="1"><summary>9 passed</summary>

- `line-count-queries/tests/line-count-base-queries.html` (40/40 subtests)
- `line-count-queries/tests/line-count-base.html` (7/7 subtests)
- `line-count-queries/tests/line-count-boxes.html` (45/45 subtests)
- `line-count-queries/tests/line-count-containment.html` (10/10 subtests)
- `line-count-queries/tests/line-count-counting.html` (22/22 subtests)
- `line-count-queries/tests/line-count-fragments.html` (3/3 subtests)
- `line-count-queries/tests/line-count-lines.html` (34/34 subtests)
- `line-count-queries/tests/line-count-parsing.html` (18/18 subtests)
- `line-count-queries/tests/line-count-query.html` (31/31 subtests)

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

- No new IPC, nothing cross-origin, no script runs during style or layout (transition events are queued as usual), and the count is a wtf_size_t clamped to int for comparison.
- Unsure: the patch restyles and rebuilds the layout tree of a container's subtree *after* that subtree was laid out, inside the same BlockNode::Layout() call, then lays it out again.
- Size-container recalc does this only *before* the container's layout.
- LayoutObjects are garbage-collected, so fragments of the discarded base layout can't dangle, but code that walks the container's stored (base) fragments while children are destroyed in that restyle (FragmentItems::LayoutObjectWillBeDestroyed, inline dirtying) has not run in this order before.
- The container is marked NeedsLayout first so marking stops at it.
- Line counting recurses once per nested block, as layout itself does.
- Needs an ASan run of the tests, especially line-count-base-queries.html, line-count-changes.html and edge-cases.html.
- Independent review: ok.
- Restyling a line-count container's contents after its first layout is memory-safe: the restyle runs through the same interleaved container-query path size containers use, the container is marked dirty and its first result discarded before the second layout, and every LayoutObject and fragment is garbage-collected, so nothing up the stack can be left holding freed memory.
- The review fixed one compile error (a missing include).
- The remaining risk is availability, not memory safety: nested line-count containers multiply layout work (about 2^depth) and a page can hang its own renderer.
- The spec's nesting limit is now implemented: a container with four or more line-count container ancestors does no base pass or count, which caps the work at 16 layouts and closes that availability risk.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/line-count-queries/edge-cases.html`: 'a container removed during the frame that counted its lines' disconnects its ResizeObserver before it removes the container. No assertion changed.
  - Why: Removing an observed element resizes it, which by the standard is a 'ResizeObserver loop' error that fails the file.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
