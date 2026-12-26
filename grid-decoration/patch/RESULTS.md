# CSS Grid Decoration patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 343/356 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/grid-decoration/grid-decoration-animation.html, wpt_internal/grid-decoration/grid-decoration-clip.html, wpt_internal/grid-decoration/grid-decoration-fragmentation-moved.html, wpt_internal/grid-decoration/grid-decoration-fragmentation.html, wpt_internal/grid-decoration/grid-decoration-hosts.html, wpt_internal/grid-decoration/grid-decoration-lanes.html, wpt_internal/grid-decoration/grid-decoration-properties.html. 32 of the patch's 39 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/grid-decoration`.

Ran 2026-12-26 02:36 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

45 tests: 31 passed, 14 failed.

### Didn't pass or didn't run

- `grid-decoration/tests/grid-decoration-animation.html`: **failed** (0/6 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an animation on ::grid-row(2)
  assert_equals: an animation in the middle (#box) expected &quot;rgb(100, 50, 25)&quot; but got &quot;rgb(1, 1, 1)&quot;
  FAIL  an animation on ::grid-column(1)
  assert_equals: an animation in the middle (#box) expected &quot;rgb(100, 50, 25)&quot; but got &quot;rgb(1, 1, 1)&quot;
  FAIL  an animation on ::grid-cell(2 / 2)
  assert_equals: an animation in the middle (#box) expected &quot;rgb(100, 50, 25)&quot; but got &quot;rgb(1, 1, 1)&quot;
  FAIL  an animation on ::grid-area(a)
  assert_equals: an animation in the middle (#box) expected &quot;rgb(100, 50, 25)&quot; but got &quot;rgb(1, 1, 1)&quot;
  FAIL  an animation of inset and opacity
  assert_equals: opacity is animated (#box) expected &quot;0.5&quot; but got &quot;1&quot;
  FAIL  a transition, when another rule starts to match
  assert_between_inclusive: the red part is in the middle of the transition (#box) expected a number greater than or equal to 100 and less than or equal to 120 but got 200</pre>

  </details>
- `grid-decoration/tests/grid-decoration-clip.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like grid-decoration-clip-ref.html
  25052 pixels differ, by up to 255 (allowed: 0-2 in 0-10 pixels).</pre>

  </details>
- `grid-decoration/tests/grid-decoration-fragmentation-moved.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like grid-decoration-fragmentation-moved-ref.html
  13312 pixels differ, by up to 255 (allowed: 0-0 in 0-0 pixels).</pre>

  </details>
- `grid-decoration/tests/grid-decoration-fragmentation.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like grid-decoration-fragmentation-ref.html
  36212 pixels differ, by up to 255 (allowed: 0-0 in 0-0 pixels).</pre>

  </details>
- `grid-decoration/tests/grid-decoration-hosts.html`: **failed** (20/22 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  display: grid-lanes with columns: only the columns have decorations
  assert_array_equals: the columns match, and rows, cells, and areas don’t (#other-grids) lengths differ, expected array [&quot;::grid-column(1)&quot;] length 1, got [] length 0
  FAIL  display: grid-lanes with rows: only the rows have decorations
  assert_array_equals: the rows match, and columns, cells, and areas don’t (#other-grids) lengths differ, expected array [&quot;::grid-row(1)&quot;] length 1, got [] length 0</pre>

  </details>
- `grid-decoration/tests/grid-decoration-lanes.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like grid-decoration-lanes-ref.html
  22300 pixels differ, by up to 192 (allowed: 0-0 in 0-0 pixels).</pre>

  </details>
- `grid-decoration/tests/grid-decoration-properties.html`: **failed** (0/1 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like grid-decoration-properties-ref.html
  17290 pixels differ, by up to 254 (allowed: 0-0 in 0-0 pixels).</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-animation.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] an animation on ::grid-row(2)
    assert_equals: an animation in the middle (#box) expected &quot;rgb(100, 50, 25)&quot; but got &quot;rgb(1, 1, 1)&quot;
  [FAIL] an animation on ::grid-column(1)
    assert_equals: an animation in the middle (#box) expected &quot;rgb(100, 50, 25)&quot; but got &quot;rgb(1, 1, 1)&quot;
  [FAIL] an animation on ::grid-cell(2 / 2)
    assert_equals: an animation in the middle (#box) expected &quot;rgb(100, 50, 25)&quot; but got &quot;rgb(1, 1, 1)&quot;
  [FAIL] an animation on ::grid-area(a)
    assert_equals: an animation in the middle (#box) expected &quot;rgb(100, 50, 25)&quot; but got &quot;rgb(1, 1, 1)&quot;
  [FAIL] an animation of inset and opacity
    assert_equals: opacity is animated (#box) expected &quot;0.5&quot; but got &quot;1&quot;
  [FAIL] a transition, when another rule starts to match
    assert_between_inclusive: the red part is in the middle of the transition (#box) expected a number greater than or equal to 100 and less than or equal to 120 but got 200</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-clip.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/grid-decoration/grid-decoration-fragmentation-moved.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/grid-decoration/grid-decoration-fragmentation.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/grid-decoration/grid-decoration-hosts.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] display: grid-lanes with columns: only the columns have decorations
    assert_array_equals: the columns match, and rows, cells, and areas don’t (#other-grids) lengths differ, expected array [&quot;::grid-column(1)&quot;] length 1, got [] length 0
  [FAIL] display: grid-lanes with rows: only the rows have decorations
    assert_array_equals: the rows match, and columns, cells, and areas don’t (#other-grids) lengths differ, expected array [&quot;::grid-row(1)&quot;] length 1, got [] length 0</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-lanes.html`: **failed** (FAIL). The picture didn't match its reference.
- `wpt_internal/grid-decoration/grid-decoration-properties.html`: **failed** (FAIL). The picture didn't match its reference.

<details markdown="1"><summary>31 passed</summary>

- `grid-decoration/tests/grid-decoration-alignment.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-area-boxes.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-areas.html` (16/16 subtests)
- `grid-decoration/tests/grid-decoration-boxes.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-cascade.html` (18/18 subtests)
- `grid-decoration/tests/grid-decoration-changes.html` (10/10 subtests)
- `grid-decoration/tests/grid-decoration-collapsed.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-cssom.html` (28/28 subtests)
- `grid-decoration/tests/grid-decoration-display.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-gap-rules.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-ignored-properties.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-inset.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-layout.html` (4/4 subtests)
- `grid-decoration/tests/grid-decoration-matching.html` (6/6 subtests)
- `grid-decoration/tests/grid-decoration-numbers.html` (59/59 subtests)
- `grid-decoration/tests/grid-decoration-once.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-paint-around.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-paint-atomic.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-paint-contents.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-paint-groups.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-paint-order.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-paint-tracks.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-parsing.html` (51/51 subtests)
- `grid-decoration/tests/grid-decoration-repaint.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-scroll.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-subgrid.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-subpixel.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-syntax.html` (95/95 subtests)
- `grid-decoration/tests/grid-decoration-tracks.html` (1/1 subtests)
- `grid-decoration/tests/grid-decoration-unaffected.html` (15/15 subtests)
- `grid-decoration/tests/grid-decoration-writing-modes.html` (1/1 subtests)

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

- Renderer only, with no IPC or new script entry points.
- Selector arguments are parsed from tokens into a short ASCII encoding and decoded with bounds-checked splitting and strict integer parsing, and all track, cell and area indexes are range-checked.
- Independent review: ok after a redesign.
- Decoration styles are now resolved after layout, during pre-paint and getComputedStyle(), into a weak-keyed side table that paint only reads; no images are loaded and no animations started.
- Work per grid is capped at 1000 tracks per axis, 10000 cells and 1000 areas.
- The patch also widens ComputedStyle's StyleType field to 7 bits, because the stacked patches together add more PseudoIds than 6 bits hold.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
