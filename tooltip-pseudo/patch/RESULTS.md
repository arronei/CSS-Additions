# The `::tooltip` pseudo-element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): [2/2] wpt_internal/tooltip-pseudo/tooltip-computed-style.html failed unexpectedly (asserts failed) New failures: wpt_internal/tooltip-pseudo/edge-cases.html, wpt_internal/tooltip-pseudo/tooltip-computed-style.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tooltip-pseudo`.

Ran 2026-12-18 05:42 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

4 tests: 1 passed, 1 skipped, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/tooltip-pseudo/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] specificity: an id selector before ::tooltip wins over a bare ::tooltip
    assert_equals: expected &quot;rgb(2, 2, 2)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] adding and removing a rule updates the computed style
    assert_equals: after adding the rule expected &quot;13px&quot; but got &quot;3.2px&quot;
  [FAIL] changing the title attribute re-evaluates the selector
    assert_equals: matches expected &quot;11px&quot; but got &quot;3.2px&quot;
  [FAIL] a nested element&#39;s tooltip doesn&#39;t inherit from an ancestor&#39;s tooltip
    assert_equals: outer tooltip expected &quot;rgb(3, 3, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] custom properties and var()
    assert_equals: custom property expected &quot;7px&quot; but got &quot;&quot;
  [FAIL] the font and border shorthands apply, margin doesn&#39;t
    assert_equals: font-size expected &quot;23px&quot; but got &quot;12.8px&quot;
  [FAIL] an originating element in a display: none subtree still has a tooltip style
    assert_equals: padding-top expected &quot;6px&quot; but got &quot;3.2px&quot;</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-computed-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 37 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] font-size applies to ::tooltip
    assert_equals: expected &quot;21px&quot; but got &quot;12.8px&quot;
  [FAIL] font-weight applies to ::tooltip
    assert_equals: expected &quot;700&quot; but got &quot;400&quot;
  [FAIL] font-style applies to ::tooltip
    assert_equals: expected &quot;italic&quot; but got &quot;normal&quot;
  [FAIL] font-family applies to ::tooltip
    assert_equals: expected &quot;monospace&quot; but got &quot;serif&quot;
  [FAIL] line-height applies to ::tooltip
    assert_equals: expected &quot;31px&quot; but got &quot;normal&quot;
  [FAIL] text-transform applies to ::tooltip
    assert_equals: expected &quot;uppercase&quot; but got &quot;none&quot;
  [FAIL] letter-spacing applies to ::tooltip</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1 passed</summary>

- `wpt_internal/tooltip-pseudo/tooltip-parsing.html`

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

- Style-engine only.
- Parsing goes through the existing selector and color parsers (no new string handling in C++).
- No new IPC, no script during style or layout, no cross-origin data: getComputedStyle exposes only the cascaded style, not tooltip size or position.
- The UA sheet is a static resource.
- The new PseudoId and ValidPropertyFilter values stay within their bitfields (6-bit StyleType, 4-bit filter).

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
