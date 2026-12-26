# CSS Hit Area patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 288/288 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/hit-area/hit-area-input.html. 16 of the patch's 17 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/hit-area`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

17 tests: 15 passed, 1 skipped, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/hit-area/hit-area-input.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] the area is a drop target
    assert_in_array: an element with an extended area is a larger drop target (#unchanged, Drops) value &quot;dragenter a&quot; not in array [&quot;dragstart source&quot;, &quot;dragenter stage&quot;]
  [FAIL] a drag that starts in the area drags the element
    assert_array_equals: a press in the area starts dragging the element (#hit-testing, drag events) lengths differ, expected array [&quot;dragstart a&quot;] length 1, got [] length 0
  [FAIL] the offset and position of an event left of and above the box
    assert_array_equals: offsets are from the padding edge of the box, so they can be negative or larger than it (#unchanged, CSSOM View) lengths differ, expected array [&quot;pointerdown -25 -20&quot;, &quot;mousedown -25 -20&quot;, &quot;click -25 -20&quot;] length 3, got [] length 0
  [FAIL] the offset and position of an event right of and below it
    assert_array_equals: offsets are from the padding edge of the box, so they can be negative or larger than it (#unchanged, CSSOM View) lengths differ, expected array [&quot;pointerdown 45 50&quot;, &quot;mousedown 45 50&quot;, &quot;click 45 50&quot;] length 3, got [] length 0
  [FAIL] dragging over an ancestor’s text in the area selects it
    assert_array_equals: beside the text the element is hit, and over the text its ancestor (#hit-testing, step 2) lengths differ, expected array [&quot;mousedown a&quot;, &quot;mousedown p&quot;] length 2, got [] length 0</pre>

  </details>
- `hit-area/tests/hit-area-touch.html`: **skipped**. 3 subtests couldn't run in Chrome here (precondition failed); not counted.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  a tap in the area goes to the element
  this subtest needs a test runner that sends touches
  PRECONDITION_FAILED  touch-action: none applies in the area
  this subtest needs a test runner that sends touches
  PRECONDITION_FAILED  touch-action of an ancestor counts in the area too
  this subtest needs a test runner that sends touches</pre>

  </details>

<details markdown="1"><summary>15 passed</summary>

- `hit-area/tests/hit-area-ancestors.html` (35/35 subtests)
- `hit-area/tests/hit-area-animation.html` (13/13 subtests)
- `hit-area/tests/hit-area-arbitration.html` (7/7 subtests)
- `hit-area/tests/hit-area-area.html` (46/46 subtests)
- `hit-area/tests/hit-area-clipping.html` (29/29 subtests)
- `hit-area/tests/hit-area-events.html` (4/4 subtests)
- `hit-area/tests/hit-area-fragments.html` (4/4 subtests)
- `hit-area/tests/hit-area-input.html` (22/22 subtests)
- `hit-area/tests/hit-area-nearest.html` (15/15 subtests)
- `hit-area/tests/hit-area-paint.html` (1/1 subtests)
- `hit-area/tests/hit-area-parsing.html` (25/25 subtests)
- `hit-area/tests/hit-area-size.html` (7/7 subtests)
- `hit-area/tests/hit-area-transforms.html` (14/14 subtests)
- `hit-area/tests/hit-area-unchanged.html` (6/6 subtests)
- `hit-area/tests/hit-area-values.html` (60/60 subtests)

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

- No new IPC, nothing cross-origin, no script during style, layout or hit testing (a style change only sets the frame root's hover-dirty flag).
- Parsing is bounded: at most two at-least lengths and four outset() lengths, with ConsumeLength and a RestoringBlockGuard; no indexing of raw buffers (std::array only).
- Computed lengths are clamped to [0, LayoutUnit::Max()] (NaN to 0), and the geometry is in floats, so infinite calc() values can't overflow.
- The per-view set holds Members (no dangling pointers); objects are removed in LayoutObject::WillBeDestroyed(), and the hit-test step also skips any object that is no longer its element's layout object.
- An extended area only takes hits from the element's own flat-tree ancestors in its own document: a result inside a child frame, a replaced element (iframe, img) and a scrollbar keep their hits, and the area is clipped by the frame's viewport and the frames around it, so a page can't take clicks from a frame or a frame from its parent.
- Independent review: ok.
- The set of elements with an extended area is a garbage-collected, traced set, emptied when layout objects are destroyed.
- The step only runs when ordinary hit testing has already found a target in the same document, and it can only pass the hit to that target's descendants, clipped by every ancestor and frame clip.
- One thing to know: an iframe given a hit-area lets a same-process child frame receive wheel events, with their coordinates, from just outside its box; only the embedding page can opt into this.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
