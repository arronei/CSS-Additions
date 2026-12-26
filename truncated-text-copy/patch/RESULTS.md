# Copying truncated text patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 70/75 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html, wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html. 9 of the patch's 11 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/truncated-text-copy`.

Ran 2026-12-26 00:02 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

12 tests: 8 passed, 4 failed.

### Didn't pass or didn't run

- `truncated-text-copy/tests/truncated-text-copy-highlight-gesture.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like truncated-text-copy-highlight-gesture-ref.html
  203 pixels differ, by up to 255 (allowed: 0-255 in 0-40 pixels).</pre>

  </details>
- `truncated-text-copy/tests/truncated-text-copy-selecting.https.html`: **failed** (19/23 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  Shift+Right steps over the ellipsis in one key press, and never stops inside the hidden run
  assert_false: after Shift+Right 3 time(s), the focus should never be inside the hidden run (19–47): the arrow keys step over the marker in one key press (#selecting); got offset 20 expected false got true
  FAIL  Shift+Left from the end of a truncated line steps back over the ellipsis in one key press, and never stops inside the hidden run
  assert_false: after Shift+Left 1 time(s) from the end of the line, the focus should never be inside the hidden run: the arrow keys step over the marker in one key press (#selecting); got &quot;gal.pd|f&quot; expected false got true
  FAIL  in a block with several truncated lines, Shift+Right steps over each line&#39;s ellipsis and never lands past the end of that line&#39;s hidden run
  assert_false: after Shift+Right 3 time(s), the focus should never be inside the first line&#39;s hidden run (#selecting); got &quot;v2/ord|ers?id&quot; expected false got true
  FAIL  Shift+Right steps over the ellipsis of a clamped box in one key press, and never stops in the hidden lines
  assert_false: after Shift+Right 3 time(s), the focus should never be inside the clamp&#39;s hidden run, on a hidden line or the rest of the last line shown: one press steps over the marker (#selecting, #line-clamp); got &quot;efghij|klmnop&quot; expected false got true</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] Shift+Right steps over the ellipsis in one key press, and never stops inside the hidden run
    assert_false: after Shift+Right 3 time(s), the focus should never be inside the hidden run (19–47): the arrow keys step over the marker in one key press (#selecting); got offset 20 expected false got true
  [FAIL] Shift+Left from the end of a truncated line steps back over the ellipsis in one key press, and never stops inside the hidden run
    assert_false: after Shift+Left 1 time(s) from the end of the line, the focus should never be inside the hidden run: the arrow keys step over the marker in one key press (#selecting); got &quot;gal.pd|f&quot; expected false got true
  [FAIL] in a block with several truncated lines, Shift+Right steps over each line&#39;s ellipsis and never lands past the end of that line&#39;s hidden run
    assert_false: after Shift+Right 3 time(s), the focus should never be inside the first line&#39;s hidden run (#selecting); got &quot;v2/ord|ers?id&quot; expected false got true
  [FAIL] Shift+Right steps over the ellipsis of a clamped box in one key press, and never stops in the hidden lines
    assert_false: after Shift+Right 3 time(s), the focus should never be inside the clamp&#39;s hidden run, on a hidden line or the rest of the last line shown: one press steps over the marker (#selecting, #line-clamp); got &quot;efghij|klmnop&quot; expected false got true</pre>

  </details>

<details markdown="1"><summary>8 passed</summary>

- `truncated-text-copy/tests/truncated-text-copy-accessibility.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight-cleared-by-script.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight-cleared-when-undrawn.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-hit-testing.tentative.html` (2/2 subtests)
- `truncated-text-copy/tests/truncated-text-copy-mixed-direction-hit-testing.tentative.html` (12/12 subtests)
- `truncated-text-copy/tests/truncated-text-copy-mixed-direction.https.html` (23/23 subtests)
- `truncated-text-copy/tests/truncated-text-copy-selection-api.https.html` (10/10 subtests)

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
