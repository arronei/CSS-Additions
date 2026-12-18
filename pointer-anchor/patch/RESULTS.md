# Anchoring to the pointer patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 4 tests ran as expected, 2 didn't: New failures: wpt_internal/pointer-anchor/position-anchor-pointer-popover.html, wpt_internal/pointer-anchor/edge-cases.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/pointer-anchor`.

Ran 2026-12-18 01:21 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.6 minutes.

6 tests: 4 passed, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/pointer-anchor/position-anchor-pointer-popover.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named 'a popover opened by a click is anchored where the click was, and stays there' specified 2 'cleanup' functions, and 1 returned a non-thenable value.
  [NOTRUN] showing the popover again records a new point
  [NOTRUN] a popover opened from the keyboard uses its implicit anchor element
  [NOTRUN] events that script dispatches don't change the last pointer position
  [NOTRUN] a popover that script shows after pointer input is pointer-initiated
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/pointer-anchor/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named 'changing position-anchor to and from pointer while the box is displayed' specified 2 'cleanup' functions, and 1 returned a non-thenable value.
  [NOTRUN] removing a box while it is displayed removes its point, and showing it again records a new one
  [NOTRUN] keyboard input after pointer input makes the box not pointer-initiated
  [NOTRUN] nested popovers both record the point
  [NOTRUN] position-area: bottom span-all centers the box under the point
  [NOTRUN] position fallbacks use the pointer anchor box and keep the point
  Harness: the test ran to completion.
  ```
  </details>

<details><summary>4 passed</summary>

- `wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-scroll.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-no-interaction.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-parsing.html`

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

**Passed**: No new parsing of untrusted input beyond one keyword in an existing property parser. The pointer position comes only from trusted pointer events fired at the same document (client coordinates the page already receives), so nothing crosses a frame or origin boundary. New state is plain values (std::optional<gfx::PointF>, PhysicalOffset) on Document and OutOfFlowData; the containing block is held as a WeakMember and only compared, never dereferenced. Mapping into the containing block reads geometry during layout (AbsoluteToLocalPoint, scroll offsets) but runs no script and changes no layout tree. No IPC, no integer arithmetic beyond LayoutUnit conversions, which saturate.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `position-anchor-pointer-popover.html`: The cleanup `() => menu.style.removeProperty('padding-left')` now has braces, so it returns undefined. Harness bug: removeProperty() returns the old value, and testharness.js reports a harness error when a promise_test cleanup returns a non-thenable value, which left the rest of the file NOTRUN.
- `position-anchor-pointer-popover.html`: Moved the tests 'events that script dispatches don't change the last pointer position' and 'a popover that script shows after pointer input is pointer-initiated' before the tests that click and press Enter. No assertion changed. Both expect the last pointer position, which the spec uses only when there is no current triggering interaction. Run after the earlier tests' clicks and Enter, those are still current (transient activation lasts several seconds), so the spec gives the click's point or no point. Spec: Otherwise, if the document has a current triggering interaction, the box is pointer-initiated if its point isn't nothing, and that point is the initiating point. (#input) The triggering interaction is current while the event that set it is being dispatched, and afterwards for as long as the window has transient activation that began at or after the interaction's time.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
