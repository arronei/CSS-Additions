# Scroll synchronization patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 4 tests ran as expected, 2 didn't: New failures: wpt_internal/scroll-sync/scroll-sync-group-position.html, wpt_internal/scroll-sync/scroll-sync-computed.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/scroll-sync`.

Ran 2026-12-18 05:41 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

6 tests: 4 passed, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/scroll-sync/scroll-sync-group-position.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] a wheel scroll on a member stopped at its end moves the group by that distance
    assert_array_equals: the short pane stops at its end expected property 0 to be 400 but got 415 (expected array [400, 800] got [415, 800])
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/scroll-sync/scroll-sync-computed.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] scroll-sync-name is not inherited
    assert_equals: expected "none" but got "--cols, --rows"
  [FAIL] scroll-sync-axis is not inherited
    assert_equals: expected "both" but got "x, block, y"
  [FAIL] scroll-sync-mode is not inherited
    assert_equals: expected "offset" but got "proportional, offset, proportional"
  [FAIL] scroll-sync-scope is not inherited
    assert_equals: expected "none" but got "--a, --b"
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>4 passed</summary>

- `wpt_internal/scroll-sync/scroll-sync-parsing.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport.html`
- `wpt_internal/scroll-sync/edge-cases.html`
- `wpt_internal/scroll-sync/scroll-sync-groups.html`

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

**Passed**: Parsing uses the existing css_parsing_utils consumers (idents, dashed idents, comma lists, ConsumeNameScope), no hand-written bounds-sensitive parsing. Computed and serialized lists index Vectors with modulo of a non-empty size, and the serializer bails out when list lengths differ. No IPC, nothing cross-origin: candidates are only the scrollable areas of the source's own frame. Candidates are copied into a HeapVector<Member<>> before any scroll and each is re-checked (layout box, synced element, computed style) before use. Scrolling a target enqueues scroll events but runs no script synchronously; a static AutoReset guard prevents recursion. Float math is clamped; no integer arithmetic on untrusted values.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `scroll-sync-computed.html`: The four 'is not inherited' tests get the #parent element with document.getElementById('parent') instead of the bare name `parent`. Harness bug: a bare `parent` in a window is window.parent (the window itself in a top-level document), not the element with id=parent, so parent.style was undefined and the tests threw before asserting anything.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
