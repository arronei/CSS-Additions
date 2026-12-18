# Copying truncated text patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 0 tests ran as expected, 1 didn't: New failures: wpt_internal/truncated-text-copy/edge-cases.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/truncated-text-copy`.

Ran 2026-12-18 01:24 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

2 tests: 1 skipped, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/truncated-text-copy/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named 'The command follows layout changes' specified 1 'cleanup' function, and 1 returned a non-undefined value.
  [FAIL] A selection through the ellipsis copies the hidden text too
    assert_less_than: some text is hidden expected a number less than 47 but got 47
  [FAIL] Only the ellipsis: the attached word and the hidden text
    assert_true: enabled on the ellipsis expected true got false
  [NOTRUN] A selection of the whole block copies the same text either way
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/truncated-text-copy/index-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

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

**Passed**: No new IPC, no new web-exposed API: the command isn't supported from the DOM, so only the browser (or testRunner) can run it, on the user's request. It copies only text that is already in the document and that a select-all of the same block would copy. Serialization reuses the clipboard's own skip-unselectable behavior (user-select: none, display: none). It dispatches the existing copy event, so script runs only where plain copy already runs it. After that it re-runs layout and recomputes the range from scratch, so nothing held across the event can dangle. The range is computed from layout (InlineCursor, OffsetMapping) after UpdateStyleAndLayout, with null checks on every mapped position and parent. Positions are compared only after null checks. Text control selections are excluded.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `index.html`: Copied as index-manual.html. It is a manual test page with no testharness and no reference, so as index.html run_web_tests would run it as a text-dump test with no baseline. The -manual suffix makes WPT and run_web_tests skip it, as for other wpt_internal manual tests. Its content is unchanged.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
