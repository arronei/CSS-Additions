# Selection behavior patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 170/170 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 27 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/selection`.

Ran 2026-12-26 08:45 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

26 tests: 26 passed.

<details markdown="1"><summary>26 passed</summary>

- `selection/tests/selection-animation.html` (4/4 subtests)
- `selection/tests/selection-atomic-editing.html` (10/10 subtests)
- `selection/tests/selection-atomic-geometry.html` (15/15 subtests)
- `selection/tests/selection-atomic-keyboard.html` (3/3 subtests)
- `selection/tests/selection-atomic-pointer.html` (5/5 subtests)
- `selection/tests/selection-atomic-script.html` (5/5 subtests)
- `selection/tests/selection-atomic-typing.html` (5/5 subtests)
- `selection/tests/selection-atomic-words.html` (9/9 subtests)
- `selection/tests/selection-clipboard.https.html` (10/10 subtests)
- `selection/tests/selection-documents.html` (1/1 subtests)
- `selection/tests/selection-find.tentative.html` (3/3 subtests)
- `selection/tests/selection-highlight-atomic.html` (1/1 subtests)
- `selection/tests/selection-highlight-image.html` (1/1 subtests)
- `selection/tests/selection-highlight-skip-anchored.html` (1/1 subtests)
- `selection/tests/selection-highlight-skip.html` (1/1 subtests)
- `selection/tests/selection-holds-script.html` (19/19 subtests)
- `selection/tests/selection-parsing.html` (19/19 subtests)
- `selection/tests/selection-select-all.html` (3/3 subtests)
- `selection/tests/selection-shadow.html` (6/6 subtests)
- `selection/tests/selection-skip-editing.html` (7/7 subtests)
- `selection/tests/selection-skip-keyboard.html` (5/5 subtests)
- `selection/tests/selection-skip-pointer-ends.html` (13/13 subtests)
- `selection/tests/selection-skip-pointer.html` (4/4 subtests)
- `selection/tests/selection-skip-script.html` (7/7 subtests)
- `selection/tests/selection-unaffected.html` (6/6 subtests)
- `selection/tests/selection-user-select.html` (7/7 subtests)

</details>

## Memory safety

**Passed**: No memory errors and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 990 of 1000 tests ran as expected; 10 didn't, and all of those also fail with every proposal feature off.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

10 tests: 10 known failures.

### Didn't pass or didn't run

- `external/wpt/editing/other/insert-text-in-void-element.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/editing/other/paste-as-plaintext-data.tentative.https.html`: **known failure** (TIMEOUT). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre-line`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre-wrap`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/selection/contenteditable/modifying-selection-with-non-primary-mouse-button.tentative.html?middle`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/selection/contenteditable/modifying-selection-with-non-primary-mouse-button.tentative.html?secondary`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/selection/contenteditable/modifying-selection-with-primary-mouse-button.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/selection/selection-direction-on-double-click.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/selection/selection-direction-on-triple-click.tentative.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.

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

- One new keyword-only CSS property parsed by the generated keyword path.
- The new code walks flat-tree ancestors and ranges of nodes already in the document, during selection, paint commit and editing operations that already require clean style and layout (the two editing hooks update layout first); it never passes a shadow root to FlatTreeTraversal, holds no raw pointers past the call, and adds one traced `Member<Node>` (the press node, cleared on mouse release and checked for isConnected before use) to SelectionController.
- A recursive call in SetNonDirectionalSelectionIfNeeded is bounded by an AutoReset guard.
- Text is built with StringBuilder from PlainText of sub-ranges whose order is checked before each range is made; DOM positions are only made from nodes in the range's own tree scope.
- No script runs during style or layout, no IPC, nothing crosses frames or origins, and copied text can only lose content, never gain any.
- Editing changes only widen a deletion to whole units inside the same editing host, or move an insertion point to just outside a unit.
- Independent review: ok.
- Every change reads or edits content in the selection's own document; flat-tree walks never leave it, and DOM ranges are mapped back to the shadow host, so text in a closed shadow root isn't exposed.
- The only references kept between events are traced Oilpan members, and a page that marks very large elements atomic slows selection only on its own page.
- Fixed before publishing: toString() could run past a range ending inside a skipped node, a stale press node from an old document could be used, and internal editing deletes (indent, lists, paragraph moves) no longer widen to whole units, so they can't lose a unit's content.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
