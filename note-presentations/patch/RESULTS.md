# Note presentations patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 90/90 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/note-presentations/note-presentations-keyboard.html. 10 of the patch's 11 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/note-presentations`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

11 tests: 10 passed, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/note-presentations/note-presentations-keyboard.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] the tab order goes through a popover note while it is shown, and past it while it is hidden
    assert_equals: a hidden note&#39;s marker and links are not rendered, so they aren&#39;t in the tab order (#popover-presentation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] showing and hiding a popover note leaves focus on its call
    assert_equals: &quot;focus is still on the call&quot; (#example-keyboard): the next Tab goes to what follows it expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] the marker of a popover note hides the note and goes back to the call
    assert_equals: it is the call that has focus: the next Tab goes to what follows it (#interaction; note element #focus-and-activation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] Escape inside a popover note hides it and goes back to the call
    assert_equals: precondition: focus is on the link in the shown note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s marker comes straight after its call in the tab order
    assert_equals: then what is in the note expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] Enter goes from a sidenote&#39;s call to its marker and back
    assert_equals: focus was on the marker: the next Tab goes into the note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;</pre>

  </details>

<details markdown="1"><summary>10 passed</summary>

- `note-presentations/tests/note-presentations-accessibility.html` (3/3 subtests)
- `note-presentations/tests/note-presentations-calls.html` (7/7 subtests)
- `note-presentations/tests/note-presentations-dynamic.html` (8/8 subtests)
- `note-presentations/tests/note-presentations-fragment.html` (2/2 subtests)
- `note-presentations/tests/note-presentations-keyboard.html` (9/9 subtests)
- `note-presentations/tests/note-presentations-parsing.html` (10/10 subtests)
- `note-presentations/tests/note-presentations-popover-position.html` (6/6 subtests)
- `note-presentations/tests/note-presentations-popover.html` (17/17 subtests)
- `note-presentations/tests/note-presentations-rendering.html` (4/4 subtests)
- `note-presentations/tests/note-presentations-sidenote.html` (24/24 subtests)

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

- No new parsing beyond two CSS keywords handled by the generated keyword tables.
- No IPC, no fetches, nothing cross-origin.
- Popover notes reuse HTMLElement's popover machinery (IsPopoverReady is checked before ShowPopoverInternal, HidePopoverInternal is safe with no exception state).
- Script never runs during style recalc or layout: hiding a note that leaves the popover presentation while shown is posted as a DOM-manipulation task holding a WeakPersistent to the note, and it re-checks the note's state after the hide events.
- Showing notes for a fragment runs where the existing code already dispatches beforematch, and the frame is checked for detachment right after.
- The call is used as the implicit anchor only through Element pointers owned by the note's rare data; the sidenote overlap list is a stack-scoped Vector of rects with no pointers.
- Events that script dispatches don't toggle a note (the activation path keeps the note element's isTrusted check).
- Independent review: ok.
- Popover notes run script only from trusted user activation, from fragment navigation (which checks afterwards that the frame is still there), or from a task bound with a weak reference.
- The style-recalc hook only creates or drops popover data, and doesn't run script or invalidate anything.
- The review fixed one null-pointer crash that script could cause, when a beforetoggle handler disposed of a note's marker during activation.
- The sidenote placement loop always ends, though in the worst case it can slow the page's own layout.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
