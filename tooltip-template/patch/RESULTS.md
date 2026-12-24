# Tooltip templates patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 0 tests ran as expected, 3 didn't: New failures: wpt_internal/tooltip-template/tooltip-template-parsing.html, wpt_internal/tooltip-template/tooltip-template-white-space.html, wpt_internal/tooltip-template/edge-cases.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tooltip-template`.

Ran 2026-12-18 05:43 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

4 tests: 1 skipped, 3 failed.

### Didn't pass or didn't run

- `wpt_internal/tooltip-template/tooltip-template-parsing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] tooltip-template on ::tooltip
    assert_equals: on ::tooltip expected &quot;#bubble&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-white-space.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with a template, the box is normal
    assert_equals: expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] white-space isn&#39;t a tooltip property, so an author&#39;s value doesn&#39;t apply to the box
    assert_equals: with a template expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] removing the template makes the box pre-line again
    assert_equals: with the template expected &quot;normal&quot; but got &quot;pre-line&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inherit takes the originating element&#39;s value
    assert_equals: computed value expected &quot;#tip&quot; but got &quot;none&quot;
  [FAIL] an escaped id finds the template
    assert_equals: expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] adding the template later
    assert_equals: after it is added expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] changing the value
    assert_equals: with a template expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a rule in a shadow tree finds a template in the same shadow tree
    assert_equals: expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a slot with a name isn&#39;t a tooltip slot
    assert_equals: after an unnamed slot is added expected &quot;normal&quot; but got &quot;pre-line&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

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

- Parsing uses the CSS tokenizer's hash token (no manual string handling).
- The style adjuster does a getElementById lookup and an `IsA<HTMLTemplateElement>` check; no script runs during style.
- Template insertion/removal only marks style dirty.
- No IPC, no cross-origin access; the lookup stays in the element's own tree scope.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
