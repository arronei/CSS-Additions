# Copying truncated text patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): [1/1] wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html failed unexpectedly (asserts failed) New failures: wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/truncated-text-copy`.

Ran 2026-12-18 05:43 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

3 tests: 1 passed, 1 skipped, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] plain copy of a selection that ends at the ellipsis copies the visible text, with one copy event
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;readText&#39;)&quot;
  [FAIL] plain copy of a selection that covers the whole line still copies the hidden text
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;readText&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1 passed</summary>

- `wpt_internal/truncated-text-copy/edge-cases.html`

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

- No new IPC, no new web-exposed API: the command isn't supported from the DOM, so only the browser (or testRunner) can run it, on the user's request.
- It copies only text that is already in the document and that a select-all of the same block would copy.
- Serialization reuses the clipboard's own skip-unselectable behavior (user-select: none, display: none).
- It dispatches the existing copy event, so script runs only where plain copy already runs it.
- After that it re-runs layout and recomputes the range from scratch, so nothing held across the event can dangle.
- The range is computed from layout (InlineCursor, OffsetMapping) after UpdateStyleAndLayout, with null checks on every mapped position and parent.
- Positions are compared only after null checks.
- Text control selections are excluded.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
