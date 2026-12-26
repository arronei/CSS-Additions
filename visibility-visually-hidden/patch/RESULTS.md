# `visibility: visually-hidden` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 78/81 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 9 tests ran as expected, 1 couldn't be checked here (precondition failed), 2 didn't: New failures: wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/visibility-visually-hidden`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

14 tests: 10 passed, 1 skipped, 3 failed.

### Didn't pass or didn't run

- `visibility-visually-hidden/tests/visibility-visually-hidden-layout.html`: **failed** (28/31 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  visually hidden table parts keep their place in the table and take up no space
  assert_less_than: a structural root&#39;s contents take up no space, so the hidden header shouldn&#39;t widen its column (#layout) expected a number less than 40 but got 192.65625
  FAIL  a visually hidden header cell keeps its place in its row and column, and its padding and border add nothing
  assert_equals: a visually hidden caption takes up no space, so the first row should start right below the block before the table (#layout) expected 20 but got 60
  FAIL  visually hidden column groups, columns and row groups keep their display and take up no space
  assert_equals: a visually hidden header row group takes up no space, so the first body row should start at the top of the table (#layout) expected 20 but got 42</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] visually hidden elements keep their places in the tab order, in both directions
    assert_equals: Shift+Tab should go back to the previous visually hidden element (#visually-hidden-boxes) expected Element node &lt;button id=&quot;inner&quot; style=&quot;visibility: visible&quot;&gt;Inner&lt;/but... but got Element node &lt;button id=&quot;first&quot;&gt;First&lt;/button&gt;</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] visually hidden table parts keep their place in the table and take up no space
    assert_less_than: a structural root&#39;s contents take up no space, so the hidden header shouldn&#39;t widen its column (#layout) expected a number less than 40 but got 192
  [FAIL] a visually hidden header cell keeps its place in its row and column, and its padding and border add nothing
    assert_equals: a visually hidden caption takes up no space, so the first row should start right below the block before the table (#layout) expected 20 but got 60
  [FAIL] visually hidden column groups, columns and row groups keep their display and take up no space
    assert_equals: a visually hidden header row group takes up no space, so the first body row should start at the top of the table (#layout) expected 20 but got 42</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>10 passed</summary>

- `visibility-visually-hidden/tests/visibility-visually-hidden-accessibility.html` (7/8 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-copy.https.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-find-in-page.tentative.html` (2/2 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-interaction.html` (10/10 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-other-features.html` (13/13 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-author-rules.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-content.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-selection.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-parsing.html` (13/13 subtests)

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

- No new parsing beyond one keyword in the existing keyword table, gated on the runtime feature.
- No new allocations, pointers, IPC or cross-origin behavior.
- The style adjuster reads the parent's computed visibility and may set position to absolute and visibility to visually-hidden on the style being built, the same kinds of adjustment it already makes for the top layer.
- Paint and hit testing already skip any box whose visibility isn't visible.
- Focus, accessibility, innerText and the text iterator treat the new value like visible through one helper, ComputedStyle::IsVisibleOrVisuallyHidden().
- Scrollable overflow skips visually hidden boxes.
- No script runs during style or layout.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
