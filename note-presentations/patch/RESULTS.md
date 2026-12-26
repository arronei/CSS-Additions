# Note presentations patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 90/90 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 11/11 of the patch's own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/note-presentations`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

10 tests: 10 passed.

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
