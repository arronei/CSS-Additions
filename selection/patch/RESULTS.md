# Selection behavior patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 6 tests ran as expected, 1 didn't: New failures: wpt_internal/selection/edge-cases.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/selection`.

Ran 2026-12-18 01:22 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

8 tests: 6 passed, 1 skipped, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/selection/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named 'changing selection between individual and atomic' specified 2 'cleanup' functions, and 1 returned a non-undefined value.
  [NOTRUN] changing selection to skip and away from it
  [NOTRUN] removing a unit that a selection ends in
  [NOTRUN] a collapsed selection inside a unit holds nothing
  [NOTRUN] user-select: none with selection: skip is left out
  [NOTRUN] a unit inside a skipped element, and the range is unchanged
  [NOTRUN] a selection anchored in a skipped element holds the unit inside it
  [NOTRUN] extending by character moves over a skipped element in one step
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/selection/selection-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details><summary>6 passed</summary>

- `wpt_internal/selection/selection-skip-script.html`
- `wpt_internal/selection/selection-atomic-script.html`
- `wpt_internal/selection/selection-atomic-keyboard.html`
- `wpt_internal/selection/selection-atomic-pointer.html`
- `wpt_internal/selection/selection-skip-pointer.html`
- `wpt_internal/selection/selection-parsing.html`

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

**Passed**: One new keyword-only CSS property parsed by the generated keyword path. The new code walks ancestors and ranges of nodes already in the document, during selection, paint commit and editing operations that already require clean style and layout; it holds no pointers past the call and adds no GC members. Text is built with StringBuilder from PlainText of sub-ranges whose order is checked before each EphemeralRange is made. No script runs during style or layout, no IPC, nothing crosses frames or origins, and copied text can only lose content, never gain any.

The patch writer's review against Chromium's security guidelines.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
