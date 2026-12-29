# Copying truncated text patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 74/75 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. web_tests: 10 tests ran as expected. 1 didn't, on the subtest that also fails in the proposal's tests: Shift+Right over the ellipsis of a clamped box.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/truncated-text-copy`.

Ran 2026-12-29 15:50 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

21 tests: 19 passed, 2 failed.

### Didn't pass or didn't run

- `truncated-text-copy/tests/truncated-text-copy-selecting.https.html`: **failed** (22/23 subtests). After three key presses the caret is at the very end of the text, where the spec wants it. The test takes that place for hidden text.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] Shift+Right steps over the ellipsis of a clamped box in one key press, and never stops in the hidden lines
    assert_false: after Shift+Right 3 time(s), the focus should never be inside the clamp&#39;s hidden run, on a hidden line or the rest of the last line shown: one press steps over the marker (#selecting, #line-clamp); got &quot;uvwxyz|&quot; expected false got true</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html`: **failed** (FAIL). After three key presses the caret is at the very end of the text, where the spec wants it. The test takes that place for hidden text.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] Shift+Right steps over the ellipsis of a clamped box in one key press, and never stops in the hidden lines
    assert_false: after Shift+Right 3 time(s), the focus should never be inside the clamp&#39;s hidden run, on a hidden line or the rest of the last line shown: one press steps over the marker (#selecting, #line-clamp); got &quot;uvwxyz|&quot; expected false got true</pre>

  </details>

<details markdown="1"><summary>19 passed</summary>

- `truncated-text-copy/tests/truncated-text-copy-accessibility.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight-cleared-by-script.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight-cleared-when-undrawn.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight-gesture.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-hit-testing.tentative.html` (2/2 subtests)
- `truncated-text-copy/tests/truncated-text-copy-mixed-direction-hit-testing.tentative.html` (12/12 subtests)
- `truncated-text-copy/tests/truncated-text-copy-mixed-direction.https.html` (23/23 subtests)
- `truncated-text-copy/tests/truncated-text-copy-selection-api.https.html` (10/10 subtests)
- `wpt_internal/truncated-text-copy/edge-cases.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-accessibility.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-by-script.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-when-undrawn.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-hit-testing.tentative.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-mixed-direction-hit-testing.tentative.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-mixed-direction.https.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.https.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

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
- Update (arrow keys and highlight): no new IPC, parsing or script entry points.
- The marker flags are two booleans beside the selection, checked against the current layout before painting.
- The review found two compile errors and a way to skip visible text, all fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
