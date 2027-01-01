# `visibility: visually-hidden` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 81/81 proposal tests; web_tests: All 11 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/visibility-visually-hidden`.

Ran 2027-01-01 05:36 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

25 tests: 22 passed, 3 skipped.

### Didn't pass or didn't run

- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>22 passed</summary>

- `visibility-visually-hidden/tests/visibility-visually-hidden-accessibility.html` (7/8 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-copy.https.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-find-in-page.tentative.html` (2/2 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-interaction.html` (10/10 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-layout.html` (31/31 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-other-features.html` (13/13 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-author-rules.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-content.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-selection.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-parsing.html` (13/13 subtests)
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-parsing.html`
- `wpt_internal/visibility-visually-hidden/edge-cases.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-copy.https.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-content.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-author-rules.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page.tentative.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-selection.html`

</details>

## Memory safety

**Passed**: 1598 tests ran as expected, 69 didn't: 67 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-29 16:42 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

1670 tests: 1576 passed, 3 skipped, 2 unexpected pass, 22 expected failures, 67 known failures.

### Didn't pass or didn't run

- `fast/table/039.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02103EE0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/form-with-table-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103D78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/027.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402104090 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/table-and-parts-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021088A0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/relative-position-stacking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112CB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-show-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402105230 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_position-table-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210C210 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/absolute-table-at-bottom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021134A0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/040.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402104798 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_border-table-quirks-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402108660 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/empty-cells.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402117DB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/insert-cell-before-form.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F9D0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/split-table-section-before-anonymous-block-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210C468 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_border-table-quirks.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402104958 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/016.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B798 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/split-table-section-before-anonymous-block-4.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021086D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-opacity-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02104A50 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/033.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210B130 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/colgroup-preceded-by-caption.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02103B00 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-show.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02109448 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/row-height-recalc.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B328 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/020.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B750 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-opacity.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021107A8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/prepend-in-anonymous-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103FB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/040-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4023A4798 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/cell-absolute-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40248B4B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/008.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40248B118 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/100-percent-cell-width.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40248B688 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/tbody-background-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402483830 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/generated-caption.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402487928 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_fixed-bg-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402490798 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/colgroup-spanning-groups-rules.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40248D750 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/table-display-types-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402488650 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-hide-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02108E40 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/025.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40248C670 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/split-table-section-before-anonymous-block-3.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/add-before-anonymous-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021137F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/floatingTablePaintBackground.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402113FD8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/click-near-anonymous-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103AA8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_border-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402112880 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/invisible-cell-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210D968 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/relative-position-containment.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021070B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/insert-before-anonymous-ancestors.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B420 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/038.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402113B58 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/rtl-cell-display-none-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40248CB10 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_position-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4023B3F58 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/dynamic-descendant-percentage-height.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4023A3A28 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/038-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02107418 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/stale-grid-crash.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210B4C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/invalidation/rule-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Removed style rules should not cause invalidation
    assert_equals: expected 1 but got 4
  Harness: the test ran to completion.</pre>

  </details>
- `fast/css/invalidation/nth-pseudo.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Prepending an element sibling causing :nth-child class invalidation.
    assert_equals: expected 2 but got 5
  [FAIL] Removing nth-sibling affecting targeted descendant with sibling invalidation.
    assert_equals: expected 2 but got 18
  [FAIL] Inserting nth-sibling affecting targeted descendant with sibling invalidation.
    assert_equals: expected 3 but got 19
  Harness: the test ran to completion.</pre>

  </details>
- `fast/css/invalidation/fieldset-disabled.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Use descendant invalidation set for :disabled fieldset.
    assert_equals: expected 3 but got 10
  Harness: the test ran to completion.</pre>

  </details>
- `fast/table/007.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B260 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/large-width.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402114020 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/unbreakable-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210FDE0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/rtl-border-collapsing-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02104948 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/004.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210B288 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/insert-row-before-form.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103AF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/border-collapsing-head-foot-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02118D88 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/edge-offsets.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02110F78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C0210B9F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/text-field-baseline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02104AC8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_border-table-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210F390 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/table-display-types.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02106400 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/tbody-background-image-repeat-x.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC021074F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/border-collapsing-head-foot.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02110F20 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/rtl-border-collapsing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02110948 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 3967 +/- 0.5 but got 4027
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 4267 +/- 0.5 but got 4327
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 4567 +/- 0.5 but got 4627
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_name_from_content.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] heading name from content with text-transform:full-size-kana
    assert_equals: &lt;h3 lang=&quot;ja&quot; data-expectedlabel=&quot;びょういんのかんじゃサービス&quot; data-testname=&quot;heading name from content with text-transform:full-size-kana&quot; class=&quot;ex&quot; style=&quot;text-transform:full-size-kana;&quot;&gt;びょういんのかんじゃサービス&lt;/h3&gt; expected &quot;びょういんのかんじゃサービス&quot; but got &quot;びよういんのかんじやサービス&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_content_visibility.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Label: HTML heading element under content-visibility auto condition
    assert_equals: &lt;h2 class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;heading&quot; data-testname=&quot;HTML heading element under content-visibility auto condition&quot;&gt;test heading&lt;/h2&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test heading&quot;
  [FAIL] Label: HTML button element under content-visibility auto condition
    assert_equals: &lt;button class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;button&quot; data-testname=&quot;HTML button element under content-visibility auto condition&quot;&gt;test button&lt;/button&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test button&quot;
  [FAIL] Label: HTML link element under content-visibility auto condition
    assert_equals: &lt;a class=&quot;ex ex-label-only ex-role-only&quot; href=&quot;#&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;link&quot; data-testname=&quot;HTML link element under content-visibility auto condition&quot;&gt;test link&lt;/a&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test link&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210FD40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103E60 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height-quirks.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A short line-height on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 60 but got 4
  [FAIL] A small font on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 40 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-contents-svg-tspan-text-fill.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210B068 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-inline-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402113FB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-003.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [1620:48252:1229/081740.405:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [1620:48252:1229/081740.974:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [1620:48252:1229/081741.447:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [1620:48252:1229/081741.537:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [1620:48252:1229/081750.191:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw</pre>

  </details>
- `fast/table/frame-and-rules.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4023A89F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-writing-modes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; left: 0&#39;
    assert_approx_equals: bottom edge expected 1567 +/- 0.5 but got 1627
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 1867 +/- 0.5 but got 1927
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 2167 +/- 0.5 but got 2227
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 6367 +/- 0.5 but got 6427
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 6667 +/- 0.5 but got 6727
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 6967 +/- 0.5 but got 7027
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-tables/visibility-collapse-colspan-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402103F80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/visibility-collapse-rowspan-005.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402103E60 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/table-model-fixup-2.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Replaced elements inside a table cannot be table-row and are considered inline -- img elements (top)
    assert_equals: expected 825.875 but got 857.875
  [FAIL] Replaced elements inside a table cannot be table-column and are considered inline -- img elements (top)
    assert_equals: expected 1592.875 but got 1624.875
  [FAIL] Replaced elements inside a table cannot be table-cell and are considered inline -- img elements (top)
    assert_equals: expected 2349.875 but got 2381.875
  [FAIL] Replaced elements outside a table cannot be table-row and are considered inline -- input=file elements
    assert_equals: expected 3888.875 but got 3910.875
  [FAIL] Replaced elements outside a table cannot be table-row and are considered inline -- img elements
    assert_equals: expected 4034.875 but got 4066.875
  [FAIL] Replaced elements outside a table cannot be table-row-group and are considered inline -- input=file elements
    assert_equals: expected 4448.875 but got 4470.875
  [FAIL] Replaced elements outside a table cannot be table-row-group and are considered inline -- img elements
    assert_equals: expected 4594.875 but got 4626.875</pre>

  </details>
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] #theTable 1
    assert_equals: \n&lt;table id=&quot;theTable&quot; style=&quot;height:100px&quot;&gt;\n  &lt;thead data-expected-height=&quot;50&quot;&gt;\n    &lt;tr&gt;\n      &lt;td&gt;&lt;div&gt;&lt;/div&gt;&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/thead&gt;\n  &lt;tbody data-expected-height=&quot;50&quot;&gt;\n    &lt;tr&gt;\n      &lt;td&gt;&lt;div&gt;&lt;/div&gt;&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt;\n&lt;/table&gt;\nheight expected 50 but got 10
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-tables/tentative/paint/overflow-hidden-table.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210F440 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/col-definite-max-size-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402115BD0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/col-definite-size-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210FA28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/col-definite-min-size-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021084C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/collapsed-border-background-inset.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402108430 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/composited-cell-collapsed-border.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02114458 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/composited-row-collapsed-border.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021131E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/invisibility/visibility-collapse-invalidation-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-position/out-of-flow-in-inline-content-intrinsic-size-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1576 passed</summary>

- `wpt_internal/visibility-visually-hidden/edge-cases.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-copy.https.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-author-rules.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-content.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-selection.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page.tentative.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-parsing.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`
- `external/wpt/accname/aria-owns.html`
- `external/wpt/accname/basic.html`
- `external/wpt/accname/name/shadowdom/basic.html`
- `external/wpt/accname/name/shadowdom/slot.html`
- `external/wpt/accname/name/comp_name_from_pseudo_content_marker.tentative.html`
- `external/wpt/accname/name/comp_name_from_heading.tentative.html`
- `external/wpt/accname/name/comp_tooltip.html`
- `external/wpt/accname/name/comp_label.html`
- `external/wpt/accname/name/comp_text_node.html`
- `external/wpt/accname/name/comp_host_language_label.tentative.html`
- `external/wpt/accname/name/comp_labelledby.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_multi_instance.html`
- `external/wpt/accname/name/comp_labeledby_non_standard.html`
- `external/wpt/accname/name/comp_tooltip.tentative.html`
- `external/wpt/accname/name/comp_embedded_control.html`
- `external/wpt/accname/name/comp_name_from_content_display_contents.html`
- `external/wpt/accname/name/comp_hidden_not_referenced.html`
- `external/wpt/accname/name/comp_host_language_label.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_invalidation.html`
- `external/wpt/accname/name/comp_labelledby_hidden_nodes.html`
- `external/wpt/css/css-display/order-dynamic.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-none.html`
- `external/wpt/css/css-display/display-table-cell-on-button.html`
- `external/wpt/css/css-display/display-contents-svg-anchor-child.html`
- `external/wpt/css/css-display/display-contents-alignment-002.html`
- `external/wpt/css/css-display/display-contents-flex-003.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-002.html`
- `external/wpt/css/css-display/display-contents-suppression-dynamic-001.html`
- `external/wpt/css/css-display/display-contents-button.html`
- `external/wpt/css/css-display/display-contents-blockify-dynamic.html`
- `external/wpt/css/css-display/display-contents-unusual-html-elements-none.html`
- `external/wpt/css/css-display/display-contents-svg-pseudo-crash.html`
- `external/wpt/css/css-display/display-with-float.html`
- `external/wpt/css/css-display/display-contents-tr-001.html`
- `external/wpt/css/css-display/display-flow-root-dynamic.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-inline.html`
- `external/wpt/css/css-display/display-inline-dynamic-001.html`
- `external/wpt/css/css-display/accessibility/display-contents-role-and-label.html`
- `external/wpt/css/css-display/accessibility/display-contents-widget-container-roles.html`
- `external/wpt/css/css-display/display-contents-slot-reassignment.html`
- `external/wpt/css/css-display/textarea-display.html`
- `external/wpt/css/css-display/display-list-item-height-after-dom-change.html`
- `external/wpt/css/css-display/animations/display-interpolation-none.html`
- `external/wpt/css/css-display/animations/display-interpolation.html`
- `external/wpt/css/css-display/display-contents-multicol-001.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-computed.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-computation.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-invalid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-inheritance.html`
- `external/wpt/css/css-display/display-contents-block-002.html`
- `external/wpt/css/css-display/empty-text-baseline-002.html`
- `external/wpt/css/css-display/display-contents-first-line-001.html`
- `external/wpt/css/css-display/display-contents-inline-001.html`
- `external/wpt/css/css-display/focus/display-contents-focus.html`
- `external/wpt/css/css-display/parsing/display-valid.html`
- `external/wpt/css/css-display/parsing/display-invalid.html`
- `external/wpt/css/css-display/parsing/display-computed.html`
- `external/wpt/css/css-display/parsing/tentative/display-valid.html`
- `external/wpt/css/css-display/parsing/tentative/display-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/display-contents-flex-001.html`
- `external/wpt/css/css-display/display-contents-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-text-only-content-properties.html`
- `external/wpt/css/css-display/table-display-on-fieldset.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-none.html`
- `external/wpt/css/css-display/display-math-on-non-mathml-elements.html`
- `external/wpt/css/css-display/display-contents-shadow-dom-1.html`
- `external/wpt/css/css-display/display-contents-focusable-001.html`
- `external/wpt/css/css-display/display-contents-inline-flex-001.html`
- `external/wpt/css/css-display/display-contents-root-background.html`
- `external/wpt/css/css-display/display-contents-first-letter-002.html`
- `external/wpt/css/css-display/empty-text-baseline-001.html`
- `external/wpt/css/css-display/display-contents-oof-001.html`
- `external/wpt/css/css-display/display-contents-svg-switch-child.html`
- `external/wpt/css/css-display/display-contents-first-line-002.html`
- `external/wpt/css/css-display/display-contents-sharing-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-block-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-001.html`
- `external/wpt/css/css-display/display-contents-line-height.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-text-inserted.html`
- `external/wpt/css/css-display/display-contents-before-after-003.html`
- `external/wpt/css/css-display/display-contents-before-oof-float-recalc-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-parent-style.html`
- `external/wpt/css/css-display/display-contents-before-after-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-display-changed.html`
- `external/wpt/css/css-display/display-contents-state-change-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-generated-content-fieldset-001.html`
- `external/wpt/css/css-display/display-contents-oof-002.html`
- `external/wpt/css/css-display/display-contents-computed-style.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-inline.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-removed.html`
- `external/wpt/css/css-display/display-first-line-001.html`
- `external/wpt/css/css-display/display-contents-table-003.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-none.html`
- `external/wpt/css/css-display/display-contents-dynamic-fieldset-legend-001.html`
- `external/wpt/css/css-display/display-contents-before-after-002.html`
- `external/wpt/css/css-display/display-contents-svg-elements.html`
- `external/wpt/css/css-display/display-initial.html`
- `external/wpt/css/css-display/display-contents-table-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-inline.html`
- `external/wpt/css/css-display/display-contents-td-001.html`
- `external/wpt/css/css-display/display-on-svg-text-content-element.html`
- `external/wpt/css/css-display/display-contents-text-inherit-002.html`
- `external/wpt/css/css-display/display-contents-table-002.html`
- `external/wpt/css/css-display/display-change-iframe.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-none.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-baseline-shift.html`
- `external/wpt/css/css-display/inheritance.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-pseudo-insertion-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-none.html`
- `external/wpt/css/css-display/display-contents-slot-attach-whitespace.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-none.html`
- `external/wpt/css/css-display/display-contents-replaced-content.html`
- `external/wpt/css/css-display/display-table-cell-dynamic-replaced.html`
- `external/wpt/css/css-display/display-contents-text-only-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-character-positions.html`
- `external/wpt/css/css-display/display-contents-fieldset.html`
- `external/wpt/css/css-display/display-contents-alignment-001.html`
- `external/wpt/css/css-display/display-contents-fieldset-002.html`
- `external/wpt/css/css-display/display-none-inline-img.html`
- `external/wpt/css/css-display/display-contents-list-001.html`
- `external/wpt/css/css-display/display-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-001-crash.html`
- `external/wpt/css/css-display/display-flow-root-list-item-001.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-001.html`
- `external/wpt/css/css-display/display-contents-whitespace-inside-inline.html`
- `external/wpt/css/css-display/display-contents-flex-002.html`
- `external/wpt/css/css-display/select-4-option-optgroup-display-none.html`
- `external/wpt/css/css-display/display-none-root-hit-test-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-inline.html`
- `external/wpt/css/css-display/display-flow-root-001.html`
- `external/wpt/css/css-display/display-flow-root-002.html`
- `external/wpt/css/css-display/display-contents-float-001.html`
- `external/wpt/css/css-display/display-change-object-iframe.html`
- `external/wpt/css/css-display/display-contents-details-001.html`
- `external/wpt/css/css-display/display-contents-details.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-none.html`
- `external/wpt/css/css-display/display-contents-pseudo-click-target.html`
- `external/wpt/css/css-display/display-with-float-dynamic.html`
- `external/wpt/css/css-display/display-contents-parsing-001.html`
- `external/wpt/css/css-display/display-inline-on-block-container.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-shadow-host-whitespace.html`
- `external/wpt/css/css-display/display-first-line-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-none.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-inline.html`
- `external/wpt/css/css-display/display-contents-text-inherit.html`
- `external/wpt/css/css-display/display-contents-fieldset-nested-legend.html`
- `external/wpt/css/css-position/position-absolute-dynamic-list-marker.html`
- `external/wpt/css/css-position/position-relative-011.html`
- `external/wpt/css/css-position/position-sticky-dynamic-ancestor-001.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-input.html`
- `external/wpt/css/css-position/position-relative-root-percentage-top.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-002.html`
- `external/wpt/css/css-position/position-relative-table-caption.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-002.html`
- `external/wpt/css/css-position/position-absolute-margin-auto-001.html`
- `external/wpt/css/css-position/position-relative-005.html`
- `external/wpt/css/css-position/position-relative-004.html`
- `external/wpt/css/css-position/position-absolute-dynamic-auto-overflow.html`
- `external/wpt/css/css-position/position-relative-table-tr-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-001.html`
- `external/wpt/css/css-position/animations/bottom-interpolation.html`
- `external/wpt/css/css-position/animations/top-composition.html`
- `external/wpt/css/css-position/animations/top-interpolation.html`
- `external/wpt/css/css-position/animations/position-interpolation.html`
- `external/wpt/css/css-position/animations/left-composition.html`
- `external/wpt/css/css-position/animations/right-interpolation.html`
- `external/wpt/css/css-position/animations/right-composition.html`
- `external/wpt/css/css-position/animations/left-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-composition.html`
- `external/wpt/css/css-position/sticky-dialog.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-002.html`
- `external/wpt/css/css-position/position-absolute-under-non-containing-stacking-context.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left-absolute-child.html`
- `external/wpt/css/css-position/position-relative-001.html`
- `external/wpt/css/css-position/position-fixed-video-controls-print.html`
- `external/wpt/css/css-position/position-relative-dynamic-percentage-inset-auto-height.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-006.html`
- `external/wpt/css/css-position/position-absolute-center-006.html`
- `external/wpt/css/css-position/position-relative-table-td-top.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-003.html`
- `external/wpt/css/css-position/crashtests/position-absolute-crash-014.html`
- `external/wpt/css/css-position/crashtests/content-visibility-abspos-continuations-crash.html`
- `external/wpt/css/css-position/crashtests/top-layer-dialog-crash.html`
- `external/wpt/css/css-position/crashtests/sticky-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-adopt-crash.html`
- `external/wpt/css/css-position/crashtests/dynamic-change-inset-svg-text-subtree.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-3.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-delete-continuations-001.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-remove-crash.html`
- `external/wpt/css/css-position/crashtests/dynamic-fixed-in-nested-absolutes-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-2.html`
- `external/wpt/css/css-position/crashtests/scroll-tree-parent-construction.html`
- `external/wpt/css/css-position/crashtests/nested-scroll-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-001.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-002.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-001.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-crash.html`
- `external/wpt/css/css-position/crashtests/abspos-move-removes-scrollbar.html`
- `external/wpt/css/css-position/crashtests/sticky-in-transform-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-002.html`
- `external/wpt/css/css-position/position-relative-008.html`
- `external/wpt/css/css-position/position-fixed-at-bottom-right-on-viewport.html`
- `external/wpt/css/css-position/position-absolute-replaced-with-display-table.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-003.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-001.html`
- `external/wpt/css/css-position/position-absolute-replaced-minmax.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-002.html`
- `external/wpt/css/css-position/position-fixed-scroll-overlap.html`
- `external/wpt/css/css-position/containing-block-change-button.html`
- `external/wpt/css/css-position/block-axis-constraint-changes-for-out-of-flow-box.html`
- `external/wpt/css/css-position/z-index-blend-will-change-overlapping-layers.html`
- `external/wpt/css/css-position/position-absolute-fit-content-auto-margin.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-004.html`
- `external/wpt/css/css-position/invalidate-opacity-negative-z-index.html`
- `external/wpt/css/css-position/position-static-001.html`
- `external/wpt/css/css-position/position-relative-015.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-012.html`
- `external/wpt/css/css-position/position-absolute-replaced-no-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-relative-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-004.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position.html`
- `external/wpt/css/css-position/position-absolute-root-element-dynamic-height.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-viewport.html`
- `external/wpt/css/css-position/backdrop-tree-abiding-slotted.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-004.html`
- `external/wpt/css/css-position/position-relative-table-thead-left.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-002.sub.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-002.html`
- `external/wpt/css/css-position/position-absolute-multicol-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-010.html`
- `external/wpt/css/css-position/nested-inline-abspos-child.html`
- `external/wpt/css/css-position/position-absolute-center-004.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-001.html`
- `external/wpt/css/css-position/position-relative-016.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/position-absolute-in-inline-006.html`
- `external/wpt/css/css-position/position-relative-012.html`
- `external/wpt/css/css-position/position-absolute-abspos-table-dynamic.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007b.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008b.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-inline.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-001.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-static-position-opposite-direction.html`
- `external/wpt/css/css-position/position-absolute-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-center-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-fit-content.html`
- `external/wpt/css/css-position/position-absolute-center-003.html`
- `external/wpt/css/css-position/position-relative-float-clearance-dynamic.html`
- `external/wpt/css/css-position/position-fixed-overflow-print.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-001.html`
- `external/wpt/css/css-position/position-change-after-display-change.html`
- `external/wpt/css/css-position/overlay/overlay-transition-dialog.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal-in-svg-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-property.html`
- `external/wpt/css/css-position/overlay/animation/overlay-interpolation.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal.html`
- `external/wpt/css/css-position/overlay/overlay-transition-out-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-user-agent-rules.html`
- `external/wpt/css/css-position/overlay/overlay-invalid.html`
- `external/wpt/css/css-position/overlay/overlay-valid.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop-entry.html`
- `external/wpt/css/css-position/overlay/overlay-transition-in-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-transition.html`
- `external/wpt/css/css-position/overlay/overlay-transition-finished.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop.html`
- `external/wpt/css/css-position/overlay/overlay-popover-backdrop-crash.html`
- `external/wpt/css/css-position/overlay/overlay-computed.html`
- `external/wpt/css/css-position/overlay/overlay-button-appearance.html`
- `external/wpt/css/css-position/overlay/backdrop-outside-top-layer.html`
- `external/wpt/css/css-position/position-relative-table-thead-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-004.html`
- `external/wpt/css/css-position/backdrop-inherit-computed.html`
- `external/wpt/css/css-position/parsing/right-computed.html`
- `external/wpt/css/css-position/parsing/left-invalid.html`
- `external/wpt/css/css-position/parsing/right-valid.html`
- `external/wpt/css/css-position/parsing/bottom-valid.html`
- `external/wpt/css/css-position/parsing/position-computed.html`
- `external/wpt/css/css-position/parsing/inset-invalid.html`
- `external/wpt/css/css-position/parsing/position-valid.html`
- `external/wpt/css/css-position/parsing/inset-computed.html`
- `external/wpt/css/css-position/parsing/right-invalid.html`
- `external/wpt/css/css-position/parsing/top-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-computed.html`
- `external/wpt/css/css-position/parsing/inset-valid.html`
- `external/wpt/css/css-position/parsing/z-index-valid.html`
- `external/wpt/css/css-position/parsing/position-invalid.html`
- `external/wpt/css/css-position/parsing/z-index-invalid.html`
- `external/wpt/css/css-position/parsing/top-valid.html`
- `external/wpt/css/css-position/parsing/z-index-computed.html`
- `external/wpt/css/css-position/parsing/top-computed.html`
- `external/wpt/css/css-position/parsing/left-valid.html`
- `external/wpt/css/css-position/parsing/left-computed.html`
- `external/wpt/css/css-position/parsing/z-index-positioned-computed.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-005.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-011.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-005.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-parent.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic-002.html`
- `external/wpt/css/css-position/position-relative-empty-inline.html`
- `external/wpt/css/css-position/position-absolute-fieldset.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-002.html`
- `external/wpt/css/css-position/position-relative-table-tr-left.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/position-change.html`
- `external/wpt/css/css-position/position-change-in-nested-containing-blocks.html`
- `external/wpt/css/css-position/position-relative-002.html`
- `external/wpt/css/css-position/position-absolute-fit-content.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-padding.html`
- `external/wpt/css/css-position/sticky/position-sticky-flexbox.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-and-right-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-007.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-rendering.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic-axis-change-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-nested.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-left.html`
- `external/wpt/css/css-position/sticky/sticky-after-input.html`
- `external/wpt/css/css-position/sticky/position-sticky-parsing.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-thead-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-used-values.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-offset-clamp-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-parts.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-execcommand-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-inflow-position.html`
- `external/wpt/css/css-position/sticky/position-sticky-float-clearance-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-reposition.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-clip-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-fractional-offset.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-001-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-with-clip-and-abspos.html`
- `external/wpt/css/css-position/sticky/position-sticky-details-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-subpixel-zoom.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-iframe.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-change-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrollIntoView.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-in-fixed-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-rtl.html`
- `external/wpt/css/css-position/sticky/position-sticky-root-scroller.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-top-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms-translate.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-basic.html`
- `external/wpt/css/css-position/sticky/position-sticky-input-box-gets-focused-after-scroll.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-hyperlink.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-pixel-rounding.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-hidden.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor.html`
- `external/wpt/css/css-position/sticky/position-sticky-get-bounding-client-rect.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top-2.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-child-multicolumn.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-005.html`
- `external/wpt/css/css-position/sticky/sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-column-reverse-flex.html`
- `external/wpt/css/css-position/sticky/position-sticky-on-minimum-scale.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-grid.html`
- `external/wpt/css/css-position/sticky/position-sticky-horizontal-rtl-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-overflow.html`
- `external/wpt/css/css-position/sticky/position-sticky-writing-modes.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tfoot-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-contained-by-display-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-thead-th.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-001.html`
- `external/wpt/css/css-position/inheritance.html`
- `external/wpt/css/css-position/position-absolute-in-inline-003.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-008.html`
- `external/wpt/css/css-position/position-relative-table-thead-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-011.html`
- `external/wpt/css/css-position/position-absolute-in-inline-crash.html`
- `external/wpt/css/css-position/position-absolute-center-007.html`
- `external/wpt/css/css-position/position-absolute-in-inline-012.html`
- `external/wpt/css/css-position/position-absolute-replaced-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-007.html`
- `external/wpt/css/css-position/position-relative-014.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-007.html`
- `external/wpt/css/css-position/position-relative-table-thead-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-formatting-context.html`
- `external/wpt/css/css-position/position-relative-table-tr-top.html`
- `external/wpt/css/css-position/position-fixed-root-element-grid.html`
- `external/wpt/css/css-position/position-fixed-root-element-flex.html`
- `external/wpt/css/css-position/box-insets-top-right-bottom-left.html`
- `external/wpt/css/css-position/position-absolute-padding-percentage.html`
- `external/wpt/css/css-position/position-absolute-percentage-height.html`
- `external/wpt/css/css-position/position-absolute-center-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-margin-top.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-zero.html`
- `external/wpt/css/css-position/fixed-z-index-blend.html`
- `external/wpt/css/css-position/position-absolute-large-negative-inset.html`
- `external/wpt/css/css-position/nested-inline-abspos-child-with-siblings.html`
- `external/wpt/css/css-position/replaced-object-backdrop.html`
- `external/wpt/css/css-position/position-absolute-with-negative-sized-imcb.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-009.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-flex.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-013.html`
- `external/wpt/css/css-position/backdrop-inherit-rendered.html`
- `external/wpt/css/css-position/position-relative-010.html`
- `external/wpt/css/css-position/position-relative-013.html`
- `external/wpt/css/css-position/position-relative-table-td-left.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007a.html`
- `external/wpt/css/css-position/position-absolute-in-inline-010.html`
- `external/wpt/css/css-position/position-absolute-in-inline-009.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-002.html`
- `external/wpt/css/css-position/position-relative-007.html`
- `external/wpt/css/css-position/position-absolute-table-001.html`
- `external/wpt/css/css-position/position-fixed-dynamic-containing-block.html`
- `external/wpt/css/css-position/absolute-pos-box-inside-fixed-pos-box-with-changing-height.html`
- `external/wpt/css/css-position/position-relative-table-tr-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-other.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-003.html`
- `external/wpt/css/css-position/nested-positions-crash.html`
- `external/wpt/css/css-position/position-change-after-width-change.html`
- `external/wpt/css/css-position/position-absolute-in-inline-005.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-006.html`
- `external/wpt/css/css-position/containing-block-change-scrollframe.html`
- `external/wpt/css/css-position/change-insets-inside-strict-containment-nested.html`
- `external/wpt/css/css-position/position-absolute-in-inline-dynamic.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-003.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-003.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-001.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed-z-order.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-table-cell.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008a.html`
- `external/wpt/css/css-position/position-relative-009.html`
- `external/wpt/css/css-position/position-absolute-root-element-flex.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-button.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-001.sub.html`
- `external/wpt/css/css-position/backdrop-ua-style.html`
- `external/wpt/css/css-position/position-fixed-dynamic-transformed-sibling.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-002.html`
- `external/wpt/css/css-tables/percent-width-ignored-002.tentative.html`
- `external/wpt/css/css-tables/collapsed-border-background-inset-spanning-and-missing-cells.html`
- `external/wpt/css/css-tables/absolute-tables-001.html`
- `external/wpt/css/css-tables/html-to-css-mapping-2.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-rowspan.html`
- `external/wpt/css/css-tables/percent-height-overflow-auto-in-restricted-block-size-cell.html`
- `external/wpt/css/css-tables/table-min-max-width-intrinsic-contribution-border-padding.html`
- `external/wpt/css/css-tables/collapsed-border-sideways-rl-rtl-overflow.html`
- `external/wpt/css/css-tables/table-cell-scroll-height.html`
- `external/wpt/css/css-tables/multicol-table-collapsed-border-crash.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-only.html`
- `external/wpt/css/css-tables/absolute-crash.html`
- `external/wpt/css/css-tables/visibility-hidden-row-001.html`
- `external/wpt/css/css-tables/absolute-tables-009.tentative.html`
- `external/wpt/css/css-tables/fixed-layout-1.html`
- `external/wpt/css/css-tables/border-spacing-included-in-sizes-001.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-table-001.html`
- `external/wpt/css/css-tables/absolute-tables-008.tentative.html`
- `external/wpt/css/css-tables/collapsed-scroll-overflow.html`
- `external/wpt/css/css-tables/visibility-collapse-col-005.html`
- `external/wpt/css/css-tables/colspan-002.html`
- `external/wpt/css/css-tables/absolute-tables-013.html`
- `external/wpt/css/css-tables/colspan-004.html`
- `external/wpt/css/css-tables/table-cell-width-0.html`
- `external/wpt/css/css-tables/border-conflict-resolution.html`
- `external/wpt/css/css-tables/absolute-tables-006.html`
- `external/wpt/css/css-tables/th-text-align.html`
- `external/wpt/css/css-tables/collapsed-border-large-rowgroup-002.html`
- `external/wpt/css/css-tables/table-cell-inline-size-box-sizing-quirks.html`
- `external/wpt/css/css-tables/col-offsetwidth-span-starting-inside-spanning-cell.html`
- `external/wpt/css/css-tables/html5-table-formatting-2.html`
- `external/wpt/css/css-tables/animations/border-spacing-interpolation.html`
- `external/wpt/css/css-tables/crashtests/empty_cells_crash.html`
- `external/wpt/css/css-tables/crashtests/row-size-distribution-rowspan-sorting.html`
- `external/wpt/css/css-tables/crashtests/large-border-crash.html`
- `external/wpt/css/css-tables/crashtests/textarea-intrinsic-size-crash.html`
- `external/wpt/css/css-tables/crashtests/expression_width_crash.html`
- `external/wpt/css/css-tables/crashtests/inline-splitting-crash.html`
- `external/wpt/css/css-tables/crashtests/legacy_ng_mix_crash.html`
- `external/wpt/css/css-tables/crashtests/table-content-size-blending-crash.html`
- `external/wpt/css/css-tables/crashtests/col_span_dynamic_crash.html`
- `external/wpt/css/css-tables/crashtests/rtl-replace-cells-with-colspan-crash.html`
- `external/wpt/css/css-tables/crashtests/border-collapse-dynamic-crash.html`
- `external/wpt/css/css-tables/crashtests/transition-table-row-group-crash.html`
- `external/wpt/css/css-tables/crashtests/large-col-widths.html`
- `external/wpt/css/css-tables/crashtests/dynamic_col_width_crash.html`
- `external/wpt/css/css-tables/crashtests/table-column-display-change-chrome-crash.html`
- `external/wpt/css/css-tables/crashtests/uninitialized_read_crash.html`
- `external/wpt/css/css-tables/crashtests/move-oof-inside-section-row-with-borders.html`
- `external/wpt/css/css-tables/crashtests/orthogonal-cell-borders.html`
- `external/wpt/css/css-tables/crashtests/dynamic-recompute-baseline.html`
- `external/wpt/css/css-tables/crashtests/extremely-large-section-percentages.html`
- `external/wpt/css/css-tables/crashtests/remove-table-column-group.html`
- `external/wpt/css/css-tables/crashtests/orthogonal-cell-crash.html`
- `external/wpt/css/css-tables/crashtests/dialog-table-crash.html`
- `external/wpt/css/css-tables/crashtests/empty-tbody-after-tall-section-crash.html`
- `external/wpt/css/css-tables/crashtests/atomic-item-crash.html`
- `external/wpt/css/css-tables/crashtests/vertical_percentage_crash.html`
- `external/wpt/css/css-tables/crashtests/cell-contents-with-negative-outer-size.html`
- `external/wpt/css/css-tables/crashtests/dynamic_table_layout_crash.html`
- `external/wpt/css/css-tables/crashtests/caption-repaint-crash.html`
- `external/wpt/css/css-tables/crashtests/empty_table_with_cols.html`
- `external/wpt/css/css-tables/crashtests/negative-section-distribution.html`
- `external/wpt/css/css-tables/crashtests/webkit-background-clip-on-row-crash.html`
- `external/wpt/css/css-tables/crashtests/caption-with-multicol-table-cell.html`
- `external/wpt/css/css-tables/crashtests/negative_caption_margin.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-006.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-003-border-separate.html`
- `external/wpt/css/css-tables/absolute-tables-height-001.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-002.html`
- `external/wpt/css/css-tables/collapsed-border-vertical-lr-rtl-overflow.html`
- `external/wpt/css/css-tables/anonymous-table-cell-margin-collapsing.html`
- `external/wpt/css/css-tables/subpixel-table-cell-height-001.html`
- `external/wpt/css/css-tables/table-has-box-sizing-border-box-001.html`
- `external/wpt/css/css-tables/table-as-item-cell-percentage-004.html`
- `external/wpt/css/css-tables/visibility-hidden-nested-001.html`
- `external/wpt/css/css-tables/no-overflow-with-table-cell-margins.html`
- `external/wpt/css/css-tables/absolute-tables-002.html`
- `external/wpt/css/css-tables/collapsed-border-vertical-rtl-overflow.html`
- `external/wpt/css/css-tables/percent-width-cell-dynamic.html`
- `external/wpt/css/css-tables/table-intrinsic-size-004.html`
- `external/wpt/css/css-tables/table-model-fixup.html`
- `external/wpt/css/css-tables/caption-writing-mode-002.html`
- `external/wpt/css/css-tables/table-opacity-caption.html`
- `external/wpt/css/css-tables/absolute-tables-015.html`
- `external/wpt/css/css-tables/row-fixed-height-percent-cell-001.html`
- `external/wpt/css/css-tables/visibility-collapse-colspan-002.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-inline-table-003.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-007.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-005.html`
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-003.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children.html`
- `external/wpt/css/css-tables/height-distribution/computing-row-measure-1.html`
- `external/wpt/css/css-tables/height-distribution/td-different-subpixel-padding-in-same-row.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-replaced-children-001.html`
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-002.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-002.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-003.html`
- `external/wpt/css/css-tables/height-distribution/td-different-subpixel-padding-in-same-row-vertical-rl.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-004.html`
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-005.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-006.html`
- `external/wpt/css/css-tables/height-distribution/computing-row-measure-0.html`
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-001.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-005.html`
- `external/wpt/css/css-tables/table-has-box-sizing-border-box-002.html`
- `external/wpt/css/css-tables/visibility-hidden-col-001.html`
- `external/wpt/css/css-tables/colspan-001.html`
- `external/wpt/css/css-tables/row-margin-border-padding.html`
- `external/wpt/css/css-tables/table-intrinsic-size-002.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-middle.html`
- `external/wpt/css/css-tables/colspan-003.html`
- `external/wpt/css/css-tables/paint/table-border-paint-caption-change.html`
- `external/wpt/css/css-tables/paint/row-background-paint-remove-last-cell.html`
- `external/wpt/css/css-tables/paint/col-paint-vrl-rtl.html`
- `external/wpt/css/css-tables/paint/col-change-span-bg-invalidation-001.html`
- `external/wpt/css/css-tables/paint/col-change-span-bg-invalidation-002.html`
- `external/wpt/css/css-tables/paint/col-paint-htb-rtl.html`
- `external/wpt/css/css-tables/calc-percent-plus-0px-fixed.html`
- `external/wpt/css/css-tables/display-contents-003.html`
- `external/wpt/css/css-tables/visibility-hidden-nested-002.html`
- `external/wpt/css/css-tables/box-shadow-001.html`
- `external/wpt/css/css-tables/collapsed-border-partial-invalidation-001.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group.html`
- `external/wpt/css/css-tables/parsing/caption-side-invalid.html`
- `external/wpt/css/css-tables/parsing/border-collapse-valid.html`
- `external/wpt/css/css-tables/parsing/border-spacing-invalid.html`
- `external/wpt/css/css-tables/parsing/table-layout-computed.html`
- `external/wpt/css/css-tables/parsing/caption-side-computed.html`
- `external/wpt/css/css-tables/parsing/empty-cells-valid.html`
- `external/wpt/css/css-tables/parsing/empty-cells-computed.html`
- `external/wpt/css/css-tables/parsing/table-layout-invalid.html`
- `external/wpt/css/css-tables/parsing/border-collapse-invalid.html`
- `external/wpt/css/css-tables/parsing/border-spacing-computed.html`
- `external/wpt/css/css-tables/parsing/empty-cells-invalid.html`
- `external/wpt/css/css-tables/parsing/border-collapse-computed.html`
- `external/wpt/css/css-tables/parsing/caption-side-valid.html`
- `external/wpt/css/css-tables/parsing/border-spacing-valid.html`
- `external/wpt/css/css-tables/parsing/table-layout-valid.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-002-border-separate.html`
- `external/wpt/css/css-tables/bounding-box-computation-1.html`
- `external/wpt/css/css-tables/col-width-zoomed-cell-001.html`
- `external/wpt/css/css-tables/rowspan-cell-border-after-color.html`
- `external/wpt/css/css-tables/tentative/td-box-sizing-003.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-006.html`
- `external/wpt/css/css-tables/tentative/section-no-tbody-percent-distribution.html`
- `external/wpt/css/css-tables/tentative/border-collapse-spanning-cells-003.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-005.html`
- `external/wpt/css/css-tables/tentative/section-no-tbody-fixed-distribution.html`
- `external/wpt/css/css-tables/tentative/paint/background-image-column.html`
- `external/wpt/css/css-tables/tentative/paint/background-image-row.html`
- `external/wpt/css/css-tables/tentative/paint/background-image-row-collapsed.html`
- `external/wpt/css/css-tables/tentative/paint/background-image-column-collapsed.html`
- `external/wpt/css/css-tables/tentative/paint/collapsed-border-large-cell.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-002.html`
- `external/wpt/css/css-tables/tentative/table-quirks.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-008.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-007.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-001.html`
- `external/wpt/css/css-tables/tentative/table-fixed-minmax.html`
- `external/wpt/css/css-tables/tentative/caption.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-009.html`
- `external/wpt/css/css-tables/tentative/table-height-redistribution.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-003.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-010.html`
- `external/wpt/css/css-tables/tentative/table-limited-quirks.html`
- `external/wpt/css/css-tables/tentative/border-collapse-spanning-cells-002.html`
- `external/wpt/css/css-tables/tentative/table-width-redistribution.html`
- `external/wpt/css/css-tables/tentative/border-collapse-spanning-cells-004.html`
- `external/wpt/css/css-tables/tentative/col-collapse-table-size.html`
- `external/wpt/css/css-tables/tentative/baseline-td.html`
- `external/wpt/css/css-tables/tentative/rowspan-height-redistribution.html`
- `external/wpt/css/css-tables/tentative/table-width-redistribution-fixed-padding.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-011.html`
- `external/wpt/css/css-tables/tentative/position-sticky-container.html`
- `external/wpt/css/css-tables/tentative/table-minmax.html`
- `external/wpt/css/css-tables/tentative/padding-percentage.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-012.html`
- `external/wpt/css/css-tables/tentative/colgroup-col.html`
- `external/wpt/css/css-tables/tentative/colspan-redistribution.html`
- `external/wpt/css/css-tables/tentative/td-box-sizing-002.html`
- `external/wpt/css/css-tables/tentative/border-collapse-spanning-cells-001.html`
- `external/wpt/css/css-tables/tentative/column-widths.html`
- `external/wpt/css/css-tables/tentative/td-box-sizing-001.html`
- `external/wpt/css/css-tables/tentative/tbody-height-redistribution.html`
- `external/wpt/css/css-tables/tentative/table-width-redistribution-fixed.html`
- `external/wpt/css/css-tables/tentative/baseline-table.html`
- `external/wpt/css/css-tables/tentative/element-sizing.html`
- `external/wpt/css/css-tables/tentative/table-rows-with-zero-columns.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-013.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-004.html`
- `external/wpt/css/css-tables/html-to-css-mapping-1.html`
- `external/wpt/css/css-tables/table_grid_size_col_colspan.html`
- `external/wpt/css/css-tables/max-height-table.html`
- `external/wpt/css/css-tables/visibility-collapse-colspan-crash.html`
- `external/wpt/css/css-tables/zero-rowspan-001.html`
- `external/wpt/css/css-tables/fixed-col-cell-width-zoom-001.html`
- `external/wpt/css/css-tables/min-height-table.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-no-cells.html`
- `external/wpt/css/css-tables/border-collapse-empty-cell.html`
- `external/wpt/css/css-tables/width-distribution/computing-column-measure-1.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-min-content-guess.html`
- `external/wpt/css/css-tables/width-distribution/computing-table-width-0.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-min-content-specified-guess.html`
- `external/wpt/css/css-tables/width-distribution/computing-column-measure-0.html`
- `external/wpt/css/css-tables/width-distribution/computing-column-measure-2.html`
- `external/wpt/css/css-tables/width-distribution/td-min-width-auto-layout.html`
- `external/wpt/css/css-tables/width-distribution/computing-table-width-1.html`
- `external/wpt/css/css-tables/width-distribution/td-with-subpixel-padding-vertical-rl.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-min-content-specified-guess.1.html`
- `external/wpt/css/css-tables/width-distribution/td-max-width-auto-layout.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-min-content-percent-guess.html`
- `external/wpt/css/css-tables/width-distribution/td-with-subpixel-padding.html`
- `external/wpt/css/css-tables/width-distribution/colspan-fixed-column-min-content.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-2.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-1.html`
- `external/wpt/css/css-tables/caption-orthogonal-margin-in-table-block-axis.html`
- `external/wpt/css/css-tables/subpixel-table-cell-width-001.html`
- `external/wpt/css/css-tables/table-cell-percent-height-row-groups-print.html`
- `external/wpt/css/css-tables/percentages-grandchildren-quirks-mode-001.html`
- `external/wpt/css/css-tables/visibility-collapse-col-003.html`
- `external/wpt/css/css-tables/iframe-display-table-content-insertion.html`
- `external/wpt/css/css-tables/out-of-order-elements-collapsed-border.html`
- `external/wpt/css/css-tables/subpixel-table-cell-width-002.html`
- `external/wpt/css/css-tables/colspan-fixed-col-zoom-001.html`
- `external/wpt/css/css-tables/absolute-tables-012.html`
- `external/wpt/css/css-tables/visibility-collapse-col-001.html`
- `external/wpt/css/css-tables/collapsed-border-partial-invalidation-002.html`
- `external/wpt/css/css-tables/collapsed-border-positioned-tr-td.html`
- `external/wpt/css/css-tables/border-collapse-dynamic-col-001.html`
- `external/wpt/css/css-tables/insert-after-col.html`
- `external/wpt/css/css-tables/empty-table-height.html`
- `external/wpt/css/css-tables/percent-height-replaced-in-percent-cell-002.html`
- `external/wpt/css/css-tables/subpixel-collapsed-borders-003.html`
- `external/wpt/css/css-tables/background-clip-001.html`
- `external/wpt/css/css-tables/table-cell-baseline-static-position.html`
- `external/wpt/css/css-tables/collapsed-border-fragmentation-001-print.html`
- `external/wpt/css/css-tables/table-position-sticky-computed.html`
- `external/wpt/css/css-tables/fixed-layout-calc-width-001.html`
- `external/wpt/css/css-tables/multicol-table-crash.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-001.html`
- `external/wpt/css/css-tables/baseline-vertical.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-table-002.html`
- `external/wpt/css/css-tables/collapsed-border-writing-mode-color.html`
- `external/wpt/css/css-tables/bounding-box-computation-3.html`
- `external/wpt/css/css-tables/html5-table-formatting-fixed-layout-1.html`
- `external/wpt/css/css-tables/dynamic-table-cell-block-size-vertical-rl.html`
- `external/wpt/css/css-tables/visibility-collapse-row-001.html`
- `external/wpt/css/css-tables/border-collapse-dynamic-section.html`
- `external/wpt/css/css-tables/percent-height-replaced-in-percent-cell-004.html`
- `external/wpt/css/css-tables/table-as-item-cell-percentage-003.html`
- `external/wpt/css/css-tables/baseline-empty-cell-001.html`
- `external/wpt/css/css-tables/table-height-distribution-with-border-spacing.html`
- `external/wpt/css/css-tables/rules-groups.html`
- `external/wpt/css/css-tables/table-header-after-filled-page-crash-print.html`
- `external/wpt/css/css-tables/visibility-collapse-rowcol-001.html`
- `external/wpt/css/css-tables/visibility-collapse-row-002-dynamic.html`
- `external/wpt/css/css-tables/row-group-margin-border-padding.html`
- `external/wpt/css/css-tables/border-collapse-rowspan-cell.html`
- `external/wpt/css/css-tables/table-cell-width-0-excess-width-distribution.html`
- `external/wpt/css/css-tables/table-cell-writing-mode-computed.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-last.html`
- `external/wpt/css/css-tables/visibility-collapse-col-002.html`
- `external/wpt/css/css-tables/caption-relative-positioning.html`
- `external/wpt/css/css-tables/whitespace-001.html`
- `external/wpt/css/css-tables/row-group-order.html`
- `external/wpt/css/css-tables/visibility-hidden-collapsed-borders.html`
- `external/wpt/css/css-tables/percent-height-table-cell-child.html`
- `external/wpt/css/css-tables/absolute-tables-003.html`
- `external/wpt/css/css-tables/percent-height-overflow-auto-in-unrestricted-block-size-cell.tentative.html`
- `external/wpt/css/css-tables/table-header-after-forced-break-crash-print.html`
- `external/wpt/css/css-tables/html5-table-formatting-3.html`
- `external/wpt/css/css-tables/border-collapse-double-border.html`
- `external/wpt/css/css-tables/visibility-collapse-non-rowcol-001.html`
- `external/wpt/css/css-tables/tfoot-crash-print.html`
- `external/wpt/css/css-tables/table-as-item-cell-percentage-002.html`
- `external/wpt/css/css-tables/internal-containing-block-001.html`
- `external/wpt/css/css-tables/dynamic-table-cell-height.html`
- `external/wpt/css/css-tables/fixed-table-layout-collapsed-border-rtl-002.html`
- `external/wpt/css/css-tables/collapsed-border-color-change-with-compositing.html`
- `external/wpt/css/css-tables/subpixel-collapsed-borders-002.html`
- `external/wpt/css/css-tables/row-fixed-height-percent-cell-002.html`
- `external/wpt/css/css-tables/table-colspan-percent-auto.html`
- `external/wpt/css/css-tables/percent-height-child-in-fractional-height-row.html`
- `external/wpt/css/css-tables/col-offsetwidth-spanning-cell.html`
- `external/wpt/css/css-tables/subpixel-table-width-001.html`
- `external/wpt/css/css-tables/visibility-collapse-colspan-004.html`
- `external/wpt/css/css-tables/toggle-row-display-property-001.html`
- `external/wpt/css/css-tables/percentages-grandchildren-quirks-mode-002.html`
- `external/wpt/css/css-tables/colspan-zero-crash.html`
- `external/wpt/css/css-tables/collapsed-border-paint-phase-001.html`
- `external/wpt/css/css-tables/table-cell-child-overflow-measure.html`
- `external/wpt/css/css-tables/absolute-tables-height-quirks-001.html`
- `external/wpt/css/css-tables/bounding-box-computation-2.html`
- `external/wpt/css/css-tables/border-collapse-dynamic-oof.html`
- `external/wpt/css/css-tables/abspos-container-change-dynamic-001.html`
- `external/wpt/css/css-tables/visibility-collapse-colspan-001.html`
- `external/wpt/css/css-tables/fixed-table-layout-collapsed-border-rtl-001.html`
- `external/wpt/css/css-tables/visibility-collapse-row-003-dynamic.html`
- `external/wpt/css/css-tables/absolute-tables-005.html`
- `external/wpt/css/css-tables/table-row-group-nested-anonymous-001.html`
- `external/wpt/css/css-tables/anonymous-table-ws-001.html`
- `external/wpt/css/css-tables/min-height-table-2.html`
- `external/wpt/css/css-tables/table-row-group-color-inheritance-001.html`
- `external/wpt/css/css-tables/absolute-tables-007.html`
- `external/wpt/css/css-tables/table-stretch-in-flex-and-grid.html`
- `external/wpt/css/css-tables/table-min-max-width-intrinsic-contribution.html`
- `external/wpt/css/css-tables/caption-cyclic-percentage.html`
- `external/wpt/css/css-tables/table-collapsed-row-or-column-crash.html`
- `external/wpt/css/css-tables/collapsed-border-partial-invalidation-003.html`
- `external/wpt/css/css-tables/table-continuation-border-model-crash-print.html`
- `external/wpt/css/css-tables/table-cell-percent-height-rowspan-fragmented-print.html`
- `external/wpt/css/css-tables/absolute-tables-004.html`
- `external/wpt/css/css-tables/caption-orthogonal-block-start-margin.html`
- `external/wpt/css/css-tables/column-track-merging.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-004.html`
- `external/wpt/css/css-tables/percent-height-replaced-in-percent-cell-003.html`
- `external/wpt/css/css-tables/absolute-tables-010.tentative.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-crash.html`
- `external/wpt/css/css-tables/table-cell-tiny-width-excess-width-distribution.html`
- `external/wpt/css/css-tables/table-as-item-cell-percentage-001.html`
- `external/wpt/css/css-tables/caption-writing-mode-001.html`
- `external/wpt/css/css-tables/visibility-collapse-row-004.html`
- `external/wpt/css/css-tables/collapsed-border-paint-phase-002.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-003.html`
- `external/wpt/css/css-tables/visibility-hidden-row-002.html`
- `external/wpt/css/css-tables/insert-after-colgroup.html`
- `external/wpt/css/css-tables/fractional-percent-width.html`
- `external/wpt/css/css-tables/zero-rowspan-002.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-tfoot.html`
- `external/wpt/css/css-tables/min-max-size-table-content-box.html`
- `external/wpt/css/css-tables/inheritance.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-inline-table-002.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-first.html`
- `external/wpt/css/css-tables/collapsed-border-large-rowgroup-001.html`
- `external/wpt/css/css-tables/remove-caption-from-anon-table.html`
- `external/wpt/css/css-tables/border-writing-mode-dynamic-001.html`
- `external/wpt/css/css-tables/display-contents-002.html`
- `external/wpt/css/css-tables/fixed-layout-excess-width-distribution-001.html`
- `external/wpt/css/css-tables/col_removal.html`
- `external/wpt/css/css-tables/table-intrinsic-size-003.html`
- `external/wpt/css/css-tables/table-height-distribution-proportional.html`
- `external/wpt/css/css-tables/calc-percent-plus-0px-auto.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-007.html`
- `external/wpt/css/css-tables/visibility-collapse-row-005.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-inline-table-001.html`
- `external/wpt/css/css-tables/table-cell-overflow-explicit-height-002.html`
- `external/wpt/css/css-tables/display-contents-001.html`
- `external/wpt/css/css-tables/absolute-tables-014.html`
- `external/wpt/css/css-tables/subpixel-collapsed-borders-001.html`
- `external/wpt/css/css-tables/html5-table-formatting-1.html`
- `external/wpt/css/css-tables/visibility-collapse-rowcol-002.html`
- `external/wpt/css/css-tables/visibility-collapse-border-spacing-001.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-001.html`
- `external/wpt/css/css-tables/visibility-collapse-colgroup-crash.html`
- `external/wpt/css/css-tables/percent-height-replaced-in-percent-cell.tentative.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-004-dynamic.html`
- `external/wpt/css/css-tables/visibility-collapse-row-group-002.html`
- `external/wpt/css/css-tables/table-cell-overflow-auto-scrolled.html`
- `external/wpt/css/css-tables/table-intrinsic-size-001.html`
- `external/wpt/css/css-tables/auto-layout-calc-width-001.html`
- `external/wpt/css/css-tables/percent-width-ignored-001.tentative.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-separate.html`
- `external/wpt/css/css-tables/percent-width-ignored-003.tentative.html`
- `external/wpt/css/css-tables/visibility-collapse-col-004-dynamic.html`
- `external/wpt/css/css-tables/html-display-table.html`
- `external/wpt/css/css-tables/absolute-tables-011.tentative.html`
- `external/wpt/css/css-tables/absolute-tables-016.html`
- `external/wpt/css/css-tables/dynamic-rowspan-change.html`
- `external/wpt/css/css-tables/visibility-collapse-row-group-001.html`
- `external/wpt/css/css-tables/caption-side-1.html`
- `external/wpt/css/css-tables/table-cell-overflow-auto.html`
- `external/wpt/css/css-tables/chrome-rowspan-bug.html`
- `external/wpt/css/css-tables/collapsed-border-fragmentation-002-print.html`
- `external/wpt/css/css-tables/visibility-collapse-border-spacing-002.html`
- `external/wpt/css/css-tables/remove-colgroup-from-anon-table.html`
- `external/wpt/css/css-tables/collapsed-border-remove-cell.html`
- `external/wpt/css/css-tables/table-caption-after-crash.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-thead.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-003.html`
- `external/wpt/css/css-tables/table-cell-overflow-explicit-height-001.html`
- `external/wpt/css/css-tables/fixed-layout-2.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-zero-size-svg.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-svg-never-rendered.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/editing/focus/focus-management/focus-blur.html`
- `external/wpt/html/editing/focus/focus-management/focusing-focused-noop.html`
- `external/wpt/html/editing/focus/focus-management/focus-on-all-elements.html`
- `external/wpt/html/editing/focus/focus-management/focusing-disconnected-noop.html`
- `external/wpt/html/editing/focus/focus-management/focused-area-removal.html`
- `external/wpt/html/editing/focus/focus-management/active-element.html`
- `external/wpt/html/editing/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-event.html`
- `fast/css/invalidation/webkit-autofill-pseudo.html`
- `fast/css/invalidation/explicit-inheritance-flag.html`
- `fast/css/invalidation/targeted-class-style-invalidation.html`
- `fast/css/invalidation/toggle-style-inside-shadow-root.html`
- `fast/css/invalidation/valid-invalid-pseudo.html`
- `fast/css/invalidation/font-feature-settings.html`
- `fast/css/invalidation/indeterminate-pseudo.html`
- `fast/css/invalidation/font-face-shape-together-crash.html`
- `fast/css/invalidation/checked-pseudo.html`
- `fast/css/invalidation/any-link-pseudo.html`
- `fast/css/invalidation/sibling-inserted-removed-shadow.html`
- `fast/css/invalidation/recalc-direct-adjacent-002.html`
- `fast/css/invalidation/empty-pseudo.html`
- `fast/css/invalidation/removed-hover-shadow-rule.html`
- `fast/css/invalidation/non-independent-inheritance-identical-computed-styles.html`
- `fast/css/invalidation/scrollbar-pseudo-classes.html`
- `fast/css/invalidation/inherit-through-insertion-point-v0.html`
- `fast/css/invalidation/no-invalidation-set-local-style.html`
- `fast/css/invalidation/fullscreen.html`
- `fast/css/invalidation/targeted-class-host-context.html`
- `fast/css/invalidation/independent-inheritance-fast-path-inherit-keyword.html`
- `fast/css/invalidation/slotted.html`
- `fast/css/invalidation/target-pseudo.html`
- `fast/css/invalidation/invalidation-set-with-adjacent-combinators.html`
- `fast/css/invalidation/explicit-inheritance-non-inherited-hover.html`
- `fast/css/invalidation/independent-inheritance-fast-path-multiple-properties.html`
- `fast/css/invalidation/invalidation-set-compound.html`
- `fast/css/invalidation/remove-multiple-siblings.html`
- `fast/css/invalidation/targeted-class-id.html`
- `fast/css/invalidation/sheet-ruleset-invalidation.html`
- `fast/css/invalidation/invalidation-set-not.html`
- `fast/css/invalidation/sub-selector-adjacent-cancellation.html`
- `fast/css/invalidation/read-only-write-pseudo.html`
- `fast/css/invalidation/independent-inheritance-fast-path.html`
- `fast/css/invalidation/reschedule-for-removed-sibling.html`
- `fast/css/invalidation/reschedule-on-document-crash.html`
- `fast/css/invalidation/sheet-loaded-before-invalidation.html`
- `fast/css/invalidation/in-range-pseudo.html`
- `fast/css/invalidation/targeted-attribute-scope.html`
- `fast/css/invalidation/detach-reattach-shadow.html`
- `fast/css/invalidation/empty-pseudo-sibling.html`
- `fast/css/invalidation/targeted-class-type-selectors.html`
- `fast/css/invalidation/targeted-class-whole-subtree.html`
- `fast/css/invalidation/dynamic-selector-list-pseudo.html`
- `fast/css/invalidation/subtree-with-sibling.html`
- `fast/css/invalidation/shadow-root-sibling-invalidation-crash-2.html`
- `fast/css/invalidation/clears-invalidation-whole-tree.html`
- `fast/css/invalidation/selection-pseudo.html`
- `fast/css/invalidation/webkit-any-link-pseudo.html`
- `fast/css/invalidation/shadow-add-sheet-host.html`
- `fast/css/invalidation/explicit-inheritance-propagation.html`
- `fast/css/invalidation/in-and-out-of-range-pseudo.html`
- `fast/css/invalidation/style-update-with-added-stylesheet.html`
- `fast/css/invalidation/sibling-mutation-assert.html`
- `fast/css/invalidation/link-pseudo.html`
- `fast/css/invalidation/reattach-with-sibling-invalidation.html`
- `fast/css/invalidation/visited-pseudo.html`
- `fast/css/invalidation/add-first-line-style.html`
- `fast/css/invalidation/disabled-pseudo.html`
- `fast/css/invalidation/shadow-root-sibling-invalidation-crash.html`
- `fast/css/invalidation/style-invalidation-before-attach.html`
- `fast/css/invalidation/attribute-change-affect-siblings.html`
- `fast/css/invalidation/class-sibling-universal.html`
- `fast/css/invalidation/recalc-direct-adjacent-001.html`
- `fast/css/invalidation/targeted-class-host-pseudo.html`
- `fast/css/invalidation/targeted-class-any-pseudo.html`
- `fast/css/invalidation/first-last-only-child.html`
- `fast/css/invalidation/required-optional-pseudo.html`
- `fast/css/invalidation/defined-pseudo.html`
- `fast/css/invalidation/autofill-pseudo.html`
- `fast/css/invalidation/full-page-media.html`
- `fast/css/invalidation/range-pseudo.html`
- `fast/css/invalidation/sibling-mutation-min-direct.html`
- `fast/css/invalidation/shadow-host-toggle.html`
- `fast/css/invalidation/namespaced-attribute.html`
- `fast/css/invalidation/content-attr-style-mutation.html`
- `fast/css/invalidation/content-attr.html`
- `fast/css/invalidation/font-face-load.html`
- `fast/css/invalidation/scrollbar-pseudo.html`
- `fast/css/invalidation/remove-first-line-style.html`
- `fast/css/invalidation/lang-pseudo.html`
- `fast/css/invalidation/targeted-class-custom-pseudo.html`
- `fast/css/invalidation/class-invalidation-after-adding-sheet.html`
- `fast/css/invalidation/input-search-incremental.html`
- `fast/css/invalidation/mixed-case-tag-selector.html`
- `fast/css/invalidation/universal-sibling-before.html`
- `fast/css/invalidation/shadow-add-sheet-slot.html`
- `fast/css/invalidation/enabled-pseudo.html`
- `fast/css/invalidation/targeted-id-style-invalidation.html`
- `fast/css/invalidation/targeted-attribute-style-invalidation.html`
- `fast/css/invalidation/compound.html`
- `fast/css/invalidation/independent-inheritance-fast-path-initial-keyword.html`
- `fast/css/invalidation/detach-reattach.html`
- `fast/css/invalidation/webkit-any.html`
- `fast/css/invalidation/sibling-inserted.html`
- `fast/css/invalidation/hover-first-letter-sibling.html`
- `fast/css/invalidation/content-attr-style-addition.html`
- `fast/css/invalidation/independent-inheritance-fast-path-slots.html`
- `fast/css/invalidation/lazy-reattach-object.html`
- `fast/css/invalidation/explicit-inheritance-non-inherited.html`
- `fast/css/invalidation/webkit-any-universal.html`
- `fast/css/invalidation/targeted-hover-invalidation.html`
- `fast/table/auto-100-percent-width.html`
- `fast/table/colspan-huge-number.html`
- `fast/table/fixed-granular-cols.html`
- `fast/table/table-column-group-generates-anonymous-table.html`
- `fast/table/split-effective-column-visibility-collapse-crash.html`
- `fast/table/last-cell-of-rowspan-overlapping-colspan-cell.html`
- `fast/table/009.html`
- `fast/table/table-split-positioned-object-crash.html`
- `fast/table/backgr_simple-table-cell.html`
- `fast/table/percent-height-content-in-fixed-height-border-box-sized-cell-with-collapsed-border-on-table.html`
- `fast/table/028-vertical.html`
- `fast/table/012.html`
- `fast/table/percent-widths-total-less-than-one.html`
- `fast/table/min-width-html-inline-table.html`
- `fast/table/add-cell-with-large-border.html`
- `fast/table/form-in-table-before-misnested-text-crash.xhtml`
- `fast/table/resize-table-using-col-height-vertical-writing-mode.html`
- `fast/table/backgr_position-table-row-group-collapsed-border.html`
- `fast/table/backgr_image-crash.html`
- `fast/table/rowspan-only-rows-height-distribution.html`
- `fast/table/canvas-column-in-column-group.html`
- `fast/table/table-row-before-after-content-around-block.html`
- `fast/table/percent-heights.html`
- `fast/table/010.html`
- `fast/table/003.html`
- `fast/table/backgr_simple-table-column-collapsed-border.html`
- `fast/table/border-collapsing/table-rtl-row-mixed-direction.html`
- `fast/table/border-collapsing/left-border-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/left-border-table-rtl-section-ltr.html`
- `fast/table/border-collapsing/001.html`
- `fast/table/border-collapsing/table-ltr-rows-mixed-direction.html`
- `fast/table/border-collapsing/top-border-vertical-rl-table-rtl-section-ltr.html`
- `fast/table/border-collapsing/bug14274.html`
- `fast/table/border-collapsing/collapsed-border-with-col-colgroup-span.html`
- `fast/table/border-collapsing/left-border-vertical-lr-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/equal-precedence-resolution.html`
- `fast/table/border-collapsing/001-vertical.html`
- `fast/table/border-collapsing/rtl-table-left-border-hidden.html`
- `fast/table/border-collapsing/002.html`
- `fast/table/border-collapsing/002-vertical.html`
- `fast/table/border-collapsing/left-border-vertical-lr-table-rtl-section-rtl.html`
- `fast/table/border-collapsing/first-cell-left-border-hidden-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/dynamic-border-width-change.html`
- `fast/table/border-collapsing/equal-precedence-resolution-vertical.html`
- `fast/table/border-collapsing/adjacent-row-groups.html`
- `fast/table/border-collapsing/top-border-vertical-rl-table-rtl-section-rtl.html`
- `fast/table/border-collapsing/bug236727.html`
- `fast/table/border-collapsing/top-border-vertical-rl-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/003-vertical.html`
- `fast/table/border-collapsing/left-border-table-rtl-section-rtl.html`
- `fast/table/border-collapsing/left-border-vertical-lr-table-rtl-section-ltr.html`
- `fast/table/border-collapsing/last-cell-left-border-hidden-table-ltr-section-rtl.html`
- `fast/table/cell-in-row-before-misnested-text-crash-css.html`
- `fast/table/table-anonymous-section-bug.html`
- `fast/table/quote-text-around-iframe.html`
- `fast/table/004.html`
- `fast/table/backgr_position-table-column.html`
- `fast/table/change-tbody-border-width.html`
- `fast/table/005.html`
- `fast/table/037.xml`
- `fast/table/table-row-split2.html`
- `fast/table/table-cell-split.html`
- `fast/table/large-shrink-wrapped-width.html`
- `fast/table/cell-pref-width-invalidation.html`
- `fast/table/section-in-table-before-misnested-text-crash.xhtml`
- `fast/table/table-section-split-with-after-content.html`
- `fast/table/table-row-focus-ring-paint.html`
- `fast/table/resize-table-binding-cell.html`
- `fast/table/giantCellspacing.html`
- `fast/table/backgr_simple-table-column.html`
- `fast/table/backgr_border-table-row.html`
- `fast/table/table-columns-blocks-calc-crash.html`
- `fast/table/table-cell-before-after-content-around-table-row.html`
- `fast/table/crash-splitColumn-3.html`
- `fast/table/table-cell-before-child-in-block.html`
- `fast/table/crash-empty-section-calcBorder.html`
- `fast/table/table-style-not-updated.html`
- `fast/table/cell-coalescing.html`
- `fast/table/023.html`
- `fast/table/colspanMinWidth.html`
- `fast/table/baseline-align-rowspan.html`
- `fast/table/form-with-non-table-display-inside-table-elements.html`
- `fast/table/table-rowspan-crash-with-huge-pedding-value.html`
- `fast/table/percent-height-border-box-content-in-cell-2.html`
- `fast/table/empty-table-percent-height.html`
- `fast/table/row-height-recalc-terminates.html`
- `fast/table/backgr_border-table-cell-collapsed-border.html`
- `fast/table/table-cell-after-child-in-block.html`
- `fast/table/fixed-table-layout/table-with-percent-width.html`
- `fast/table/fixed-table-layout/column-group-box-sizing-fixed-table-layout.html`
- `fast/table/fixed-table-layout/colgroup-removal-crash.html`
- `fast/table/fixed-table-layout/prepend-in-fixed-table.html`
- `fast/table/fixed-table-layout/column-box-sizing-fixed-table-layout.html`
- `fast/table/fixed-table-layout/column-in-column-group-box-sizing-fixed-table-layout.html`
- `fast/table/fixed-table-layout/fixed-layout-column-colspan-wrong-size.html`
- `fast/table/fixed-table-layout/cell-box-sizing-fixed-table-layout.html`
- `fast/table/fixed-table-layout/empty-table-should-take-no-space-fixed-layout.html`
- `fast/table/flexbox-collapsed-borders-crash.html`
- `fast/table/self-painting-row-box-shadow.html`
- `fast/table/crash-output-element-as-column-group.html`
- `fast/table/backgr_position-table-row.html`
- `fast/table/remove-cell-with-border-box.html`
- `fast/table/table-parts-not-ortho-writing-mode-root.html`
- `fast/table/bad-replaced-sizing-preferred-logical-widths.html`
- `fast/table/tbody-background-image-repeat-y.html`
- `fast/table/auto-fit-cell-page-zoom.html`
- `fast/table/table-caption-moved-crash.html`
- `fast/table/switch-table-layout-dynamic-cells.html`
- `fast/table/rowindex.html`
- `fast/table/032.html`
- `fast/table/change-row-border-width.html`
- `fast/table/overflowScroll-display-block.html`
- `fast/table/remove-anonymous-row.html`
- `fast/table/auto-with-percent-height.html`
- `fast/table/011.html`
- `fast/table/padding-height-and-override-height.html`
- `fast/table/crash-col-in-anonymous-table.html`
- `fast/table/th-text-align.html`
- `fast/table/scale-nested-percent-width-cols.html`
- `fast/table/convert-inline-anonoymous-wrapper-to-block.html`
- `fast/table/resize-table-width-using-multiple-col-span.html`
- `fast/table/table-size-integer-overflow.html`
- `fast/table/row-added-to-anonymous-table-cell.html`
- `fast/table/align-right-within-left-aligned-div.html`
- `fast/table/percent-height-overflow-scroll-content-in-cell.html`
- `fast/table/table-anonymous-row-bug.html`
- `fast/table/colgroup-relative.html`
- `fast/table/table-rowspan-table-height-and-row-precent-height-too-large.html`
- `fast/table/table-split2.html`
- `fast/table/fixed-table-with-small-percent-width.html`
- `fast/table/colspan-with-all-percent-cells.html`
- `fast/table/row-box-shadow.html`
- `fast/table/table-width-exceeding-max-width.html`
- `fast/table/multiple-captions-crash.xhtml`
- `fast/table/html-table-width-max-width-constrained.html`
- `fast/table/table-rowspan-wrong-height-with-only-spanning-cells.html`
- `fast/table/crash-bad-child-table-continuation.html`
- `fast/table/026.html`
- `fast/table/percent-height-replaced-content-in-cell.html`
- `fast/table/resize-table-cell.html`
- `fast/table/backgr_simple-table-cell-collapsed-border.html`
- `fast/table/multiple-captions-crash5.html`
- `fast/table/backgr_on_table_row.html`
- `fast/table/table-parts-in-inline.html`
- `fast/table/backgr_simple-table.html`
- `fast/table/layout-section-when-table-height-changes-3.html`
- `fast/table/td-bordercolor-attribute.html`
- `fast/table/overflowScroll.html`
- `fast/table/029.html`
- `fast/table/rules-attr-dynchange1.html`
- `fast/table/tbody-background-image-no-repeat.html`
- `fast/table/rowspan-paint-order.html`
- `fast/table/backgr_position-table-row-collapsed-border.html`
- `fast/table/table-section-split2.html`
- `fast/table/section-with-opaque-background.html`
- `fast/table/td-display-nowrap.html`
- `fast/table/percent-height-content-in-fixed-height-cell-with-height-from-row.html`
- `fast/table/hittest-tablecell-bottom-edge.html`
- `fast/table/multiple-captions-crash2.xhtml`
- `fast/table/section-box-shadow.html`
- `fast/table/006.html`
- `fast/table/035-vertical.html`
- `fast/table/nested-tables-with-div-offset.html`
- `fast/table/017.html`
- `fast/table/css-table-max-height.html`
- `fast/table/percent-height-content-in-fixed-height-cell-and-fixed-height-from-row.html`
- `fast/table/height-percent-test-vertical.html`
- `fast/table/resize-table-row.html`
- `fast/table/multiple-captions-crash3.html`
- `fast/table/table-rowspan-height-less-than-one-percent.html`
- `fast/table/caption-orthogonal-writing-mode-sizing.html`
- `fast/table/percent-height-content-in-fixed-height-border-box-sized-cell-with-padding.html`
- `fast/table/caption-min-greater-than-max-crash.html`
- `fast/table/whitespace-in-table-cells-when-div-appended.html`
- `fast/table/empty-table-should-take-no-space.html`
- `fast/table/cell-change-baseline-then-border.html`
- `fast/table/table-row-compositing-repaint-crash.html`
- `fast/table/hittest-tablecell-right-edge.html`
- `fast/table/table-cell-colspan-exceeds-total-cols-crash.html`
- `fast/table/percent-height-content-in-fixed-height-content-box-sized-cell.html`
- `fast/table/section-in-table-before-misnested-text-crash-css.html`
- `fast/table/fixed-table-layout-toggle-colwidth.html`
- `fast/table/035.html`
- `fast/table/table-in-table-percent-width.html`
- `fast/table/table-cell-before-after-content-around-table.html`
- `fast/table/giantRowspan.html`
- `fast/table/backgr_border-table-row-collapsed-border.html`
- `fast/table/correct-baseline-after-style-change.html`
- `fast/table/column-in-inline.html`
- `fast/table/mozilla-bug10296-vertical-align-2.html`
- `fast/table/table-row-before-child-in-table.html`
- `fast/table/quirks-mode-ignore-display-inline-table.html`
- `fast/table/cell-intrinsic-height.html`
- `fast/table/table-rowspan-crash-with-huge-rowspan-cells-2.html`
- `fast/table/display-table-caption-crash.html`
- `fast/table/table-rowspan-cell-override-logical-content-height-reset-issue.html`
- `fast/table/percent-widths-stretch.html`
- `fast/table/anonymous-table-no-baseline-align.html`
- `fast/table/table-captions-child-visible-crash.html`
- `fast/table/backgr_simple-table-column-group-collapsed-border.html`
- `fast/table/backgr_border-table-column-group-collapsed-border.html`
- `fast/table/split-anonymous-crash.html`
- `fast/table/remove-anonymous-cell.html`
- `fast/table/multiple-captions-crash4.html`
- `fast/table/table-in-table-percent-width-collapsing-border.html`
- `fast/table/relayout-out-of-flow-with-border-spacing.html`
- `fast/table/crash-beforeBorder-dirty-section.html`
- `fast/table/table-insert-before-non-anonymous-block.html`
- `fast/table/dynamic-caption-add-remove-before-child.xhtml`
- `fast/table/colspan-with-empty-cells-needing-extra-width.html`
- `fast/table/percent-height-overflow-auto-content-in-cell.html`
- `fast/table/table-with-border-radius.html`
- `fast/table/013.html`
- `fast/table/table-cell-change-last-row-with-needsCellRecalc-section.html`
- `fast/table/fixed-table-non-cell-in-row.html`
- `fast/table/table-section-split.html`
- `fast/table/spanOverlapRepaint.html`
- `fast/table/table-cell-after-child-in-table.html`
- `fast/table/wide-column.html`
- `fast/table/backgr_position-table-cell-collapsed-border.html`
- `fast/table/table-display-types-strict.html`
- `fast/table/change-cell-border-width.html`
- `fast/table/014.html`
- `fast/table/fixed-table-with-percent-width-inside-fixed-width-table.html`
- `fast/table/table-after-child-in-table.html`
- `fast/table/crash-splitColumn.html`
- `fast/table/switch-table-layout-multiple-section.html`
- `fast/table/table-before-child-in-table.html`
- `fast/table/backgr_border-table-column-group.html`
- `fast/table/caption-encloses-overhanging-float.html`
- `fast/table/034.html`
- `fast/table/rowspan-paint-order-vertical.html`
- `fast/table/floating-th.html`
- `fast/table/caption-between-column-group-and-column.html`
- `fast/table/caption-in-inline.html`
- `fast/table/display-as-inline.html`
- `fast/table/zero-colspan-crash.html`
- `fast/table/border-recalc.html`
- `fast/table/027-vertical.html`
- `fast/table/growCellForImageQuirk-vertical.html`
- `fast/table/min-max-width-preferred-size.html`
- `fast/table/percent-height-content-in-fixed-height-cell.html`
- `fast/table/table-cell-negative-start-margin-align-center.html`
- `fast/table/table-before-child-style-update.html`
- `fast/table/percent-widths-stretch-vertical.html`
- `fast/table/table-cell-should-clip-overflow-crash.html`
- `fast/table/dynamic-caption-add-before-child.xhtml`
- `fast/table/multiple-percent-height-rows.html`
- `fast/table/intrinsic-padding-when-cell-child-doesnt-layout.html`
- `fast/table/backgr_border-table-row-group-collapsed-border.html`
- `fast/table/backgr_position-table-row-group.html`
- `fast/table/containment-crash.html`
- `fast/table/inline-table-added-to-continuation.html`
- `fast/table/backgr_layers-hide.html`
- `fast/table/change-table-border-width.html`
- `fast/table/fixed-table-layout-width-change.html`
- `fast/table/colspanMinWidth-vertical.html`
- `fast/table/row-in-tbody-before-misnested-text-crash-css.html`
- `fast/table/internal-center-ua-only.html`
- `fast/table/change-tbody-border-width-crash.html`
- `fast/table/crash-table-cell-change-height.html`
- `fast/table/margins-perpendicular-containing-block.html`
- `fast/table/empty-auto-column-zero-divide.html`
- `fast/table/large-col-span-crash.html`
- `fast/table/nobr.html`
- `fast/table/incomplete-table-in-fragment-2.html`
- `fast/table/empty-row-crash.html`
- `fast/table/table-in-table-percent-width-quirks-mode.html`
- `fast/table/table-different-overflow-values-2.html`
- `fast/table/no-divide-by-0-with-tiny-heights.html`
- `fast/table/auto-table-columns-dont-scale.html`
- `fast/table/rules-attr-dynchange2.html`
- `fast/table/table-row-before-child-style-update.html`
- `fast/table/tbody-background-image-fills-tbody.html`
- `fast/table/table-rtl-section-rtl.html`
- `fast/table/css-table-width.html`
- `fast/table/td-width-fifty-percent-regression.html`
- `fast/table/crash-anonymous-table-layout.html`
- `fast/table/columngroup-inside-columngroup.html`
- `fast/table/before-child-non-table-section-add-table-crash.html`
- `fast/table/percent-height-border-box-content-in-cell.html`
- `fast/table/percent-height-content-in-fixed-height-border-box-sized-cell-with-collapsed-border.html`
- `fast/table/table-create-tbody-multiple-tbody.html`
- `fast/table/percent-height-content-in-percent-height-cell-with-height-from-row.html`
- `fast/table/backgr_simple-table-column-group.html`
- `fast/table/table-row-after-child-in-table.html`
- `fast/table/calculated-width-on-col-within-colgroup.html`
- `fast/table/vertical-align-baseline-readjust.html`
- `fast/table/growCellForImageQuirk.html`
- `fast/table/crash-splitColumn-2.html`
- `fast/table/table-rowspan-row-height-less-than-content-height.html`
- `fast/table/021.html`
- `fast/table/integer-overflow-crash.html`
- `fast/table/inline-table-margin-baseline.html`
- `fast/table/row-height-recalc2.html`
- `fast/table/anonymous-table-section-removed.html`
- `fast/table/fixed-widths-exceed-available.html`
- `fast/table/caption-position.html`
- `fast/table/backgr_border-table-column-collapsed-border.html`
- `fast/table/overallocating-auto-cells.html`
- `fast/table/inline-table-in-inline-block-last-baseline-align.html`
- `fast/table/nested-percent-height-table.html`
- `fast/table/table-row-before-child-in-block.html`
- `fast/table/001.html`
- `fast/table/fixed-table-layout-large-colspan-crash.html`
- `fast/table/crash-section-logical-height-changed-needsCellRecalc.html`
- `fast/table/resize-table-width-using-col-colgroup-span.html`
- `fast/table/018.html`
- `fast/table/table-split-percent-height.html`
- `fast/table/row-in-tbody-before-misnested-text-crash.xhtml`
- `fast/table/tableInsideCaption.html`
- `fast/table/crash-clearSelection-collapsed-borders.html`
- `fast/table/fixed-with-auto-with-colspan.html`
- `fast/table/div-as-col-span.html`
- `fast/table/cell-height-min-intrinsic.html`
- `fast/table/overflowHidden.html`
- `fast/table/fixed-nested.html`
- `fast/table/append-cells2.html`
- `fast/table/030.html`
- `fast/table/caption-margin-direction.html`
- `fast/table/resize-table-width-using-col-width.html`
- `fast/table/backgr_border-table-cell.html`
- `fast/table/form-in-tbody-before-misnested-text-crash.xhtml`
- `fast/table/css-table-max-width.html`
- `fast/table/cellindex.html`
- `fast/table/table-rowspan-crash-with-huge-rowspan-cells.html`
- `fast/table/split-anonymous-boxes-around-table-repaint-crash.html`
- `fast/table/backgr_simple-table-row-group.html`
- `fast/table/row-in-inline-block.html`
- `fast/table/computeLogicalWidth-table-needsSectionRecalc.html`
- `fast/table/append-cells.html`
- `fast/table/015.html`
- `fast/table/percent-height-overflow-visible-content-in-cell.html`
- `fast/table/backgr_border-table-row-group.html`
- `fast/table/percent-height-replaced-like.html`
- `fast/table/table-cell-before-child-in-table.html`
- `fast/table/table-cell-before-after-content-around-table-block.html`
- `fast/table/backgr_position-table-column-group-collapsed-border.html`
- `fast/table/change-row-border-width-floating-container.html`
- `fast/table/table-row-style-not-updated-with-before-content.html`
- `fast/table/rowindex-comment-nodes.html`
- `fast/table/table-row-before-after-content-around-table.html`
- `fast/table/percent-widths-float.html`
- `fast/table/hittest-tablecell-with-borders-right-edge.html`
- `fast/table/multiple-captions-display.xhtml`
- `fast/table/recalc-section-first-body-crash-main.html`
- `fast/table/cell-width-auto.html`
- `fast/table/border-remove-border-attribute.html`
- `fast/table/table-row-style-not-updated.html`
- `fast/table/cell-added-to-anonymous-table-cell.html`
- `fast/table/table-in-table-percent-width-collapsing-border-quirks-mode.html`
- `fast/table/overallocating-width-with-table-cell-with-specified-width.html`
- `fast/table/tr-min-content-crash.html`
- `fast/table/028.html`
- `fast/table/table-row-before-after-content-around-table-cell.html`
- `fast/table/form-in-tbody-before-misnested-text-crash-css.html`
- `fast/table/replaced-percent-height.html`
- `fast/table/cellIndex-of-cell-with-different-parents.html`
- `fast/table/relative-position-offsets.html`
- `fast/table/wide-colspan.html`
- `fast/table/percent-height-content-in-fixed-height-border-box-sized-cell.html`
- `fast/table/auto-table-layout-colgroup-removal-crash.html`
- `fast/table/031.html`
- `fast/table/min-width-css-block-table.html`
- `fast/table/table-anonymous-cell-bug.html`
- `fast/table/backgr_position-table-column-group.html`
- `fast/table/table-row-change-height-with-needsCellRecalc-section.html`
- `fast/table/incomplete-table-in-fragment-hang.html`
- `fast/table/041.html`
- `fast/table/table-split-inside-table.html`
- `fast/table/backgr_position-table-column-collapsed-border.html`
- `fast/table/table-toggle-paragraph-padding.html`
- `fast/table/split-table-section-before-anonymous-block-crash.html`
- `fast/table/auto-with-percent-height-vertical.html`
- `fast/table/caption-relayout.html`
- `fast/table/form-in-row-before-misnested-text-crash.xhtml`
- `fast/table/resize-table-width-using-col-span.html`
- `fast/table/table-sections-border-spacing.html`
- `fast/table/table-cell-offset-width.html`
- `fast/table/form-in-table-before-misnested-text-crash-css.html`
- `fast/table/table-section-node-at-point-crash.html`
- `fast/table/table-create-tbody-existing-tbody.html`
- `fast/table/margins-flipped-text-direction.html`
- `fast/table/table-continuation-outline-paint-crash.html`
- `fast/table/min-width-css-inline-table.html`
- `fast/table/fixed-table-with-percent-inside-percent-table.html`
- `fast/table/percent-height-overflow-hidden-content-in-cell.html`
- `fast/table/border-changes.html`
- `fast/table/collapsed-border-overflow-hidden.html`
- `fast/table/cell-in-row-before-misnested-text-crash.xhtml`
- `fast/table/min-width-html-block-table.html`
- `fast/table/layout-section-when-table-height-changes-2.html`
- `fast/table/empty-cells-and-percentage-width-content.html`
- `fast/table/table-row-outline-paint.html`
- `fast/table/caption-between-column-and-column-group.html`
- `fast/table/table-rtl-section-ltr.html`
- `fast/table/caption-between-columns.html`
- `fast/table/024.html`
- `fast/table/vertical-align-baseline.html`
- `fast/table/background-gradient-border-collapsed.html`
- `fast/table/fixed-with-auto-with-colspan-vertical.html`
- `fast/table/inline-form-assert.html`
- `fast/table/cell-overflow-simplified-layout.html`
- `fast/table/change-col-border-width.html`
- `fast/table/whitespace-in-table-cells-when-div-appended-2.html`
- `fast/table/table-overflow-crash.html`
- `fast/table/percent-height-inside-anonymous-cell.html`
- `fast/table/table-colgroup-present-after-table-row.html`
- `fast/table/dynamic-cellpadding.html`
- `fast/table/036.html`
- `fast/table/table-column-generates-anonymous-table.html`
- `fast/table/switch-table-layout.html`
- `fast/table/fixed-table-with-percent-width-inside-auto-table.html`
- `fast/table/empty-cells-spread.html`
- `fast/table/percent-height-content-in-percent-height-cell-and-percent-height-table.html`
- `fast/table/table-row-style-not-updated-with-after-content.html`
- `fast/table/destroy-cell-with-selection-crash.html`
- `fast/table/containment.html`
- `fast/table/height-percent-test.html`
- `fast/table/css-table-width-with-border-padding.html`
- `fast/table/table-with-borderattr-set-to-null.html`
- `fast/table/remove-cell-with-large-border-width.html`
- `fast/table/table-rowspan-cell-with-empty-cell.html`
- `fast/table/incorrect-colgroup-span-values.html`
- `fast/table/022.html`
- `fast/table/table-create-tbody.html`
- `fast/table/convert-inline-to-table-cell.html`
- `fast/table/simple_paint.html`
- `fast/table/switch-table-layout-invalidated-section-pointer.html`
- `fast/table/fixed-table-with-percent-width-inside-div.html`
- `fast/table/background-gradient-from-row-currentcolor.html`
- `fast/table/percent-height-border-box-content-in-cell-3.html`
- `fast/table/table-with-borderattr-null.html`
- `fast/table/backgr_position-table-cell.html`
- `fast/table/backgr_simple-table-row.html`
- `fast/table/hittest-tablecell-with-borders-bottom-edge.html`
- `fast/table/mozilla-bug10296-vertical-align-1.html`
- `fast/table/split-table-no-section-update-crash.html`
- `fast/table/backgr_simple-table-row-collapsed-border.html`
- `fast/table/table-row-split.html`
- `fast/table/table-cell-change-height-with-needsCellRecalc-section.html`
- `fast/table/large-rowspan-crash.html`
- `fast/table/backgr_border-table-column.html`
- `fast/table/assert-autotablelayout-maxlogicalwidth.html`
- `fast/table/table-ltr-section-rtl.html`
- `fast/table/layout-section-when-table-height-changes.html`
- `fast/table/cell-percent-padding.html`
- `fast/table/table-row-after-child-in-block.html`
- `fast/table/table-split.html`
- `fast/table/crash-anonymous-table-computeLogicalWidth.html`
- `fast/table/table-caption-not-removed-crash.html`
- `fast/table/002.html`
- `fast/table/fixed-table-with-percent-width-inside-extra-large-div.html`
- `fast/table/early-table-layout.html`
- `fast/table/col-width-span-expand.html`
- `fast/table/table-switch-cell-position-bad-layout.html`
- `fast/table/table-anonymous-block-destroy-crash.html`
- `fast/table/table-with-content-width-exceeding-max-width.html`
- `fast/table/spans-min-greater-than-max-crash.html`
- `fast/table/table-different-overflow-values.html`
- `fast/table/unused-percent-heights.html`
- `fast/table/form-in-row-before-misnested-text-crash-css.html`
- `fast/table/border-radius-with-image.html`
- `fast/table/empty-cells-spread-2.html`
- `fast/table/backgr_simple-table-collapsed-border.html`
- `fast/table/table-rowspan-crash-only-percent-rows-with-less-than-100-percent.html`
- `fast/table/crash-empty-section-fixed-layout-calcArray.html`
- `fast/table/remove-td-display-none.html`
- `fast/table/quirks-mode-percent-height.html`
- `fast/table/backgr_simple-table-row-group-collapsed-border.html`

</details>

## Regressions

**Passed**: 1586 tests ran as expected (1565 passed, 21 didn't), 70 didn't: 68 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-30 18:48 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 8.3 minutes.

1656 tests: 1565 passed, 2 unexpected pass, 21 expected failures, 68 known failures.

### Didn't pass or didn't run

- `fast/table/relative-position-containment.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C402107218 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-opacity-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020C4A08 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-opacity.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020D3A98 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/dynamic-descendant-percentage-height.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020D3798 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/008.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020C7488 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/025.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020CEC58 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_border-table-quirks-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020C4910 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/large-width.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021D2B78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_position-table-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021CB108 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/empty-cells.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020C7D98 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/038-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021CAFD0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-hide-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021D1088 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/split-table-section-before-anonymous-block-3.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021C7B50 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/039.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021D0D80 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_layers-show-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021CC8F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/020.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021C71B0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/insert-before-anonymous-ancestors.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021C3670 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/click-near-anonymous-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C40210F3C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/100-percent-cell-width.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021075E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/add-before-anonymous-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021C38F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/rtl-cell-display-none-assert.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020C7870 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/prepend-in-anonymous-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020C7C70 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_position-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020CCB70 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/040-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE402104750 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/insert-row-before-form.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE402114280 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/generated-caption.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE402103AF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/absolute-table-at-bottom.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE40210BF10 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/tbody-background-image-repeat-x.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE40210EF18 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_border-table-quirks.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE402104910 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/edge-offsets.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE402104168 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/form-with-table-style.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000029840210BA68 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/row-height-recalc.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002984021077B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/invisible-cell-background.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000298402110980 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/unbreakable-images-quirk.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000298402110F78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/stale-grid-crash.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002984021130A8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/tbody-background-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000029840210F430 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/text-field-baseline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000298402104A80 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/split-table-section-before-anonymous-block-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000298402103638 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/016.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000029840210B2F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/colgroup-spanning-groups-rules.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000298402110AF8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/cell-absolute-child.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000029840210B7E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/040.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000754C020C4750 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_border-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021048C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/007.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE40210FFD8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/split-table-section-before-anonymous-block-4.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005CE402113C00 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/027.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C40210B960 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/invalidation/fieldset-disabled.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Use descendant invalidation set for :disabled fieldset.
    assert_equals: expected 3 but got 10
  Harness: the test ran to completion.</pre>

  </details>
- `fast/css/invalidation/range-pseudo.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Use descendant invalidation sets for :in-range and :out-of-range pseudo classes.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  PASS getComputedStyle(input).backgroundColor is red
  PASS getComputedStyle(descendant).backgroundColor is transparent
  FAIL internals.updateStyleAndReturnAffectedElementCount() should be 2. Was 4.
  PASS getComputedStyle(input).backgroundColor is green
  PASS getComputedStyle(descendant).backgroundColor is green
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `fast/table/table-and-parts-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C40210F7B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/invalidation/rule-change.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Removed style rules should not cause invalidation
    assert_equals: expected 1 but got 4
  Harness: the test ran to completion.</pre>

  </details>
- `fast/table/border-collapsing/border-collapsing-head-foot-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045DC02115F10 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/rtl-border-collapsing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045DC0210D340 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/004.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045DC0210A548 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/border-collapsing-head-foot.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045DC02115A80 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/rtl-border-collapsing-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045DC02104900 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045DC02103B00 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/colgroup-preceded-by-caption.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB40210B5B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/css/invalidation/nth-pseudo.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Prepending an element sibling causing :nth-child class invalidation.
    assert_equals: expected 2 but got 5
  [FAIL] Removing nth-sibling affecting targeted descendant with sibling invalidation.
    assert_equals: expected 2 but got 18
  [FAIL] Inserting nth-sibling affecting targeted descendant with sibling invalidation.
    assert_equals: expected 3 but got 19
  Harness: the test ran to completion.</pre>

  </details>
- `fast/table/backgr_layers-show.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB402110BF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/floatingTablePaintBackground.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB40210B388 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/insert-cell-before-form.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C402110B88 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/033.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB402113C28 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_fixed-bg-table.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB40210B278 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/backgr_border-table-collapsed-border.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB402110130 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/table-display-types-vertical.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB4021094D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/table-display-types.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB402104798 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/relative-position-stacking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB4021034D0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/038.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006DB402111F08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000171C021090D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000050CC0210B7D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 3967 +/- 0.5 but got 4027
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 4267 +/- 0.5 but got 4327
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 4567 +/- 0.5 but got 4627
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_content_visibility.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Label: HTML heading element under content-visibility auto condition
    assert_equals: &lt;h2 class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;heading&quot; data-testname=&quot;HTML heading element under content-visibility auto condition&quot;&gt;test heading&lt;/h2&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test heading&quot;
  [FAIL] Label: HTML button element under content-visibility auto condition
    assert_equals: &lt;button class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;button&quot; data-testname=&quot;HTML button element under content-visibility auto condition&quot;&gt;test button&lt;/button&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test button&quot;
  [FAIL] Label: HTML link element under content-visibility auto condition
    assert_equals: &lt;a class=&quot;ex ex-label-only ex-role-only&quot; href=&quot;#&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;link&quot; data-testname=&quot;HTML link element under content-visibility auto condition&quot;&gt;test link&lt;/a&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test link&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-contents-inline-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000050CC02113F50 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-svg-tspan-text-fill.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000050CC021143A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height-quirks.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A short line-height on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 60 but got 4
  [FAIL] A small font on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 40 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-writing-modes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; left: 0&#39;
    assert_approx_equals: bottom edge expected 1567 +/- 0.5 but got 1627
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 1867 +/- 0.5 but got 1927
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 2167 +/- 0.5 but got 2227
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 6367 +/- 0.5 but got 6427
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 6667 +/- 0.5 but got 6727
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 6967 +/- 0.5 but got 7027
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-tables/tentative/paint/overflow-hidden-table.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000394C02113D58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/visibility-collapse-colspan-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001F2C02103F38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/col-definite-size-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001F2C02108580 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/collapsed-border-background-inset.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001F2C02113458 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/visibility-collapse-rowspan-005.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001F2C02103E18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/col-definite-max-size-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001F2C02106698 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/table-model-fixup-2.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Replaced elements inside a table cannot be table-row and are considered inline -- img elements (top)
    assert_equals: expected 825.875 but got 857.875
  [FAIL] Replaced elements inside a table cannot be table-column and are considered inline -- img elements (top)
    assert_equals: expected 1592.875 but got 1624.875
  [FAIL] Replaced elements inside a table cannot be table-cell and are considered inline -- img elements (top)
    assert_equals: expected 2349.875 but got 2381.875
  [FAIL] Replaced elements outside a table cannot be table-row and are considered inline -- input=file elements
    assert_equals: expected 3888.875 but got 3910.875
  [FAIL] Replaced elements outside a table cannot be table-row and are considered inline -- img elements
    assert_equals: expected 4034.875 but got 4066.875
  [FAIL] Replaced elements outside a table cannot be table-row-group and are considered inline -- input=file elements
    assert_equals: expected 4448.875 but got 4470.875
  [FAIL] Replaced elements outside a table cannot be table-row-group and are considered inline -- img elements
    assert_equals: expected 4594.875 but got 4626.875</pre>

  </details>
- `external/wpt/css/css-tables/col-definite-min-size-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002FD402104718 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/frame-and-rules.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004C4021C8998 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/composited-row-collapsed-border.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045DC021131D0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/table/border-collapsing/composited-cell-collapsed-border.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000045DC0210E128 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] #theTable 1
    assert_equals: \n&lt;table id=&quot;theTable&quot; style=&quot;height:100px&quot;&gt;\n  &lt;thead data-expected-height=&quot;50&quot;&gt;\n    &lt;tr&gt;\n      &lt;td&gt;&lt;div&gt;&lt;/div&gt;&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/thead&gt;\n  &lt;tbody data-expected-height=&quot;50&quot;&gt;\n    &lt;tr&gt;\n      &lt;td&gt;&lt;div&gt;&lt;/div&gt;&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt;\n&lt;/table&gt;\nheight expected 50 but got 10
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_name_from_content.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] heading name from content with text-transform:full-size-kana
    assert_equals: &lt;h3 lang=&quot;ja&quot; data-expectedlabel=&quot;びょういんのかんじゃサービス&quot; data-testname=&quot;heading name from content with text-transform:full-size-kana&quot; class=&quot;ex&quot; style=&quot;text-transform:full-size-kana;&quot;&gt;びょういんのかんじゃサービス&lt;/h3&gt; expected &quot;びょういんのかんじゃサービス&quot; but got &quot;びよういんのかんじやサービス&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/out-of-flow-in-inline-content-intrinsic-size-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-display/invisibility/visibility-collapse-invalidation-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).

<details markdown="1"><summary>1565 passed</summary>

- `external/wpt/accname/aria-owns.html`
- `external/wpt/accname/name/comp_name_from_content_display_contents.html`
- `external/wpt/accname/name/shadowdom/slot.html`
- `external/wpt/accname/name/shadowdom/basic.html`
- `external/wpt/accname/name/comp_text_node.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_invalidation.html`
- `external/wpt/accname/name/comp_embedded_control.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_multi_instance.html`
- `external/wpt/accname/name/comp_host_language_label.html`
- `external/wpt/accname/name/comp_labelledby_hidden_nodes.html`
- `external/wpt/accname/name/comp_name_from_pseudo_content_marker.tentative.html`
- `external/wpt/accname/name/comp_hidden_not_referenced.html`
- `external/wpt/accname/name/comp_tooltip.html`
- `external/wpt/accname/name/comp_tooltip.tentative.html`
- `external/wpt/accname/name/comp_host_language_label.tentative.html`
- `external/wpt/accname/name/comp_labeledby_non_standard.html`
- `external/wpt/accname/name/comp_labelledby.html`
- `external/wpt/accname/name/comp_label.html`
- `external/wpt/accname/name/comp_name_from_heading.tentative.html`
- `external/wpt/accname/basic.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-inheritance.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-computed.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-invalid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-computation.html`
- `external/wpt/css/css-display/animations/display-interpolation.html`
- `external/wpt/css/css-display/animations/display-interpolation-none.html`
- `external/wpt/css/css-display/accessibility/display-contents-widget-container-roles.html`
- `external/wpt/css/css-display/accessibility/display-contents-role-and-label.html`
- `external/wpt/css/css-display/display-contents-inline-001.html`
- `external/wpt/css/css-display/focus/display-contents-focus.html`
- `external/wpt/css/css-display/display-contents-text-only-content-properties.html`
- `external/wpt/css/css-display/display-contents-text-inherit.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-inline.html`
- `external/wpt/css/css-display/display-math-on-non-mathml-elements.html`
- `external/wpt/css/css-display/display-contents-dynamic-fieldset-legend-001.html`
- `external/wpt/css/css-display/parsing/tentative/display-computed.html`
- `external/wpt/css/css-display/parsing/tentative/display-valid.html`
- `external/wpt/css/css-display/parsing/display-computed.html`
- `external/wpt/css/css-display/parsing/display-valid.html`
- `external/wpt/css/css-display/parsing/display-invalid.html`
- `external/wpt/css/css-display/display-contents-table-002.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/display-contents-block-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-001.html`
- `external/wpt/css/css-display/display-contents-before-oof-float-recalc-crash.html`
- `external/wpt/css/css-display/display-contents-before-after-001.html`
- `external/wpt/css/css-display/display-contents-suppression-dynamic-001.html`
- `external/wpt/css/css-display/display-on-svg-text-content-element.html`
- `external/wpt/css/css-display/display-flow-root-list-item-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-none.html`
- `external/wpt/css/css-display/display-table-cell-on-button.html`
- `external/wpt/css/css-display/order-dynamic.html`
- `external/wpt/css/css-display/display-contents-text-only-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-parent-style.html`
- `external/wpt/css/css-display/display-contents-replaced-content.html`
- `external/wpt/css/css-display/display-contents-oof-002.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-text-inserted.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-none.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-baseline-shift.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-inline.html`
- `external/wpt/css/css-display/display-contents-slot-attach-whitespace.html`
- `external/wpt/css/css-display/display-contents-svg-elements.html`
- `external/wpt/css/css-display/display-contents-blockify-dynamic.html`
- `external/wpt/css/css-display/display-contents-first-line-002.html`
- `external/wpt/css/css-display/display-initial.html`
- `external/wpt/css/css-display/display-contents-dynamic-generated-content-fieldset-001.html`
- `external/wpt/css/css-display/display-contents-alignment-002.html`
- `external/wpt/css/css-display/display-contents-multicol-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-inline.html`
- `external/wpt/css/css-display/display-contents-slot-reassignment.html`
- `external/wpt/css/css-display/inheritance.html`
- `external/wpt/css/css-display/display-contents-dynamic-pseudo-insertion-001.html`
- `external/wpt/css/css-display/display-contents-shadow-dom-1.html`
- `external/wpt/css/css-display/display-contents-block-001.html`
- `external/wpt/css/css-display/display-contents-focusable-001.html`
- `external/wpt/css/css-display/display-contents-table-001.html`
- `external/wpt/css/css-display/display-contents-svg-anchor-child.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-002.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-001.html`
- `external/wpt/css/css-display/display-contents-fieldset-002.html`
- `external/wpt/css/css-display/display-flow-root-002.html`
- `external/wpt/css/css-display/display-contents-details.html`
- `external/wpt/css/css-display/display-contents-before-after-002.html`
- `external/wpt/css/css-display/display-contents-first-line-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-inline.html`
- `external/wpt/css/css-display/empty-text-baseline-001.html`
- `external/wpt/css/css-display/display-contents-details-001.html`
- `external/wpt/css/css-display/display-contents-before-after-003.html`
- `external/wpt/css/css-display/display-none-root-hit-test-crash.html`
- `external/wpt/css/css-display/display-contents-svg-pseudo-crash.html`
- `external/wpt/css/css-display/display-with-float-dynamic.html`
- `external/wpt/css/css-display/display-contents-inline-flex-001.html`
- `external/wpt/css/css-display/display-contents-float-001.html`
- `external/wpt/css/css-display/display-contents-oof-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-none.html`
- `external/wpt/css/css-display/display-contents-button.html`
- `external/wpt/css/css-display/display-contents-parsing-001.html`
- `external/wpt/css/css-display/display-contents-first-letter-002.html`
- `external/wpt/css/css-display/display-flow-root-dynamic.html`
- `external/wpt/css/css-display/empty-text-baseline-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-none.html`
- `external/wpt/css/css-display/display-contents-unusual-html-elements-none.html`
- `external/wpt/css/css-display/display-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-fieldset.html`
- `external/wpt/css/css-display/display-contents-root-background.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-sharing-001.html`
- `external/wpt/css/css-display/display-contents-whitespace-inside-inline.html`
- `external/wpt/css/css-display/select-4-option-optgroup-display-none.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-removed.html`
- `external/wpt/css/css-display/display-contents-state-change-001.html`
- `external/wpt/css/css-display/display-contents-pseudo-click-target.html`
- `external/wpt/css/css-display/display-contents-shadow-host-whitespace.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-table-003.html`
- `external/wpt/css/css-display/display-table-cell-dynamic-replaced.html`
- `external/wpt/css/css-display/display-contents-tr-001.html`
- `external/wpt/css/css-display/display-contents-svg-switch-child.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-none.html`
- `external/wpt/css/css-display/display-contents-text-inherit-002.html`
- `external/wpt/css/css-display/display-contents-flex-001.html`
- `external/wpt/css/css-display/display-contents-flex-002.html`
- `external/wpt/css/css-display/table-display-on-fieldset.html`
- `external/wpt/css/css-display/display-contents-001-crash.html`
- `external/wpt/css/css-display/display-contents-first-letter-001.html`
- `external/wpt/css/css-display/display-none-inline-img.html`
- `external/wpt/css/css-display/display-list-item-height-after-dom-change.html`
- `external/wpt/css/css-display/display-contents-flex-003.html`
- `external/wpt/css/css-display/display-contents-alignment-001.html`
- `external/wpt/css/css-display/display-change-object-iframe.html`
- `external/wpt/css/css-display/display-inline-on-block-container.html`
- `external/wpt/css/css-display/display-contents-computed-style.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-character-positions.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-inline.html`
- `external/wpt/css/css-display/display-contents-list-001.html`
- `external/wpt/css/css-display/display-contents-td-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-none.html`
- `external/wpt/css/css-display/textarea-display.html`
- `external/wpt/css/css-display/display-inline-dynamic-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-none.html`
- `external/wpt/css/css-display/display-flow-root-001.html`
- `external/wpt/css/css-display/display-contents-fieldset-nested-legend.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-display-changed.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-none.html`
- `external/wpt/css/css-display/display-first-line-002.html`
- `external/wpt/css/css-display/display-with-float.html`
- `external/wpt/css/css-display/display-change-iframe.html`
- `external/wpt/css/css-display/display-first-line-001.html`
- `external/wpt/css/css-display/display-contents-line-height.html`
- `external/wpt/css/css-position/parsing/right-invalid.html`
- `external/wpt/css/css-position/parsing/left-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-invalid.html`
- `external/wpt/css/css-position/parsing/position-computed.html`
- `external/wpt/css/css-position/parsing/right-valid.html`
- `external/wpt/css/css-position/parsing/top-computed.html`
- `external/wpt/css/css-position/parsing/top-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-computed.html`
- `external/wpt/css/css-position/parsing/z-index-valid.html`
- `external/wpt/css/css-position/parsing/inset-valid.html`
- `external/wpt/css/css-position/parsing/z-index-positioned-computed.html`
- `external/wpt/css/css-position/parsing/top-valid.html`
- `external/wpt/css/css-position/parsing/inset-computed.html`
- `external/wpt/css/css-position/parsing/position-invalid.html`
- `external/wpt/css/css-position/parsing/inset-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-valid.html`
- `external/wpt/css/css-position/parsing/z-index-computed.html`
- `external/wpt/css/css-position/parsing/left-computed.html`
- `external/wpt/css/css-position/parsing/z-index-invalid.html`
- `external/wpt/css/css-position/parsing/left-valid.html`
- `external/wpt/css/css-position/parsing/position-valid.html`
- `external/wpt/css/css-position/parsing/right-computed.html`
- `external/wpt/css/css-position/crashtests/position-absolute-crash-014.html`
- `external/wpt/css/css-position/crashtests/content-visibility-abspos-continuations-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-crash.html`
- `external/wpt/css/css-position/crashtests/scroll-tree-parent-construction.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-002.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-003.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-adopt-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-3.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change.html`
- `external/wpt/css/css-position/crashtests/abspos-move-removes-scrollbar.html`
- `external/wpt/css/css-position/crashtests/dynamic-fixed-in-nested-absolutes-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-001.html`
- `external/wpt/css/css-position/crashtests/sticky-in-transform-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/top-layer-dialog-crash.html`
- `external/wpt/css/css-position/crashtests/dynamic-change-inset-svg-text-subtree.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-002.html`
- `external/wpt/css/css-position/crashtests/sticky-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-2.html`
- `external/wpt/css/css-position/crashtests/nested-scroll-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-001.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-delete-continuations-001.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-remove-crash.html`
- `external/wpt/css/css-position/position-absolute-fit-content.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-parent.html`
- `external/wpt/css/css-position/overlay/animation/overlay-interpolation.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop-entry.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal-in-svg-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop.html`
- `external/wpt/css/css-position/overlay/overlay-user-agent-rules.html`
- `external/wpt/css/css-position/overlay/overlay-invalid.html`
- `external/wpt/css/css-position/overlay/overlay-transition-finished.html`
- `external/wpt/css/css-position/overlay/backdrop-outside-top-layer.html`
- `external/wpt/css/css-position/overlay/overlay-button-appearance.html`
- `external/wpt/css/css-position/overlay/overlay-transition-in-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-valid.html`
- `external/wpt/css/css-position/overlay/overlay-transition-dialog.html`
- `external/wpt/css/css-position/overlay/overlay-transition.html`
- `external/wpt/css/css-position/overlay/overlay-transition-out-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-popover-backdrop-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-property.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal.html`
- `external/wpt/css/css-position/overlay/overlay-computed.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/nested-positions-crash.html`
- `external/wpt/css/css-position/position-absolute-in-inline-004.html`
- `external/wpt/css/css-position/animations/right-composition.html`
- `external/wpt/css/css-position/animations/bottom-interpolation.html`
- `external/wpt/css/css-position/animations/position-interpolation.html`
- `external/wpt/css/css-position/animations/top-composition.html`
- `external/wpt/css/css-position/animations/top-interpolation.html`
- `external/wpt/css/css-position/animations/left-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-composition.html`
- `external/wpt/css/css-position/animations/right-interpolation.html`
- `external/wpt/css/css-position/animations/left-composition.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/sticky/position-sticky-in-fixed-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-iframe.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-pixel-rounding.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-with-clip-and-abspos.html`
- `external/wpt/css/css-position/sticky/position-sticky-input-box-gets-focused-after-scroll.html`
- `external/wpt/css/css-position/sticky/position-sticky-grid.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-clip-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling.html`
- `external/wpt/css/css-position/sticky/position-sticky-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-thead-th.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-parts.html`
- `external/wpt/css/css-position/sticky/position-sticky-rendering.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-float-clearance-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms-translate.html`
- `external/wpt/css/css-position/sticky/position-sticky-rtl.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tfoot-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-writing-modes.html`
- `external/wpt/css/css-position/sticky/position-sticky-on-minimum-scale.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-thead-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic-axis-change-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins.html`
- `external/wpt/css/css-position/sticky/position-sticky-details-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-horizontal-rtl-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-hidden.html`
- `external/wpt/css/css-position/sticky/position-sticky-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-get-bounding-client-rect.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-007.html`
- `external/wpt/css/css-position/sticky/position-sticky-hyperlink.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-inflow-position.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-and-right-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-offset-clamp-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-padding.html`
- `external/wpt/css/css-position/sticky/position-sticky-flexbox.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-reposition.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-basic.html`
- `external/wpt/css/css-position/sticky/sticky-after-input.html`
- `external/wpt/css/css-position/sticky/position-sticky-fractional-offset.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-001-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-subpixel-zoom.html`
- `external/wpt/css/css-position/sticky/position-sticky-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-root-scroller.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-top-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-nested.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-used-values.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-contained-by-display-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-child-multicolumn.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-parsing.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrollIntoView.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-003.html`
- `external/wpt/css/css-position/sticky/sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-overflow.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top-2.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-execcommand-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-change-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-column-reverse-flex.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-margin-top.html`
- `external/wpt/css/css-position/position-absolute-center-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-001.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-003.html`
- `external/wpt/css/css-position/position-absolute-replaced-no-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left.html`
- `external/wpt/css/css-position/position-relative-table-thead-top.html`
- `external/wpt/css/css-position/position-relative-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-004.html`
- `external/wpt/css/css-position/position-relative-003.html`
- `external/wpt/css/css-position/position-fixed-root-element-grid.html`
- `external/wpt/css/css-position/position-relative-table-tr-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-009.html`
- `external/wpt/css/css-position/position-fixed-root-element-flex.html`
- `external/wpt/css/css-position/position-fixed-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007a.html`
- `external/wpt/css/css-position/backdrop-tree-abiding-slotted.html`
- `external/wpt/css/css-position/position-absolute-center-002.html`
- `external/wpt/css/css-position/position-absolute-root-element-flex.html`
- `external/wpt/css/css-position/position-absolute-dynamic-margin-auto-001.html`
- `external/wpt/css/css-position/position-relative-016.html`
- `external/wpt/css/css-position/position-absolute-abspos-table-dynamic.html`
- `external/wpt/css/css-position/position-absolute-percentage-height.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-005.html`
- `external/wpt/css/css-position/position-relative-empty-inline.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-002.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-001.html`
- `external/wpt/css/css-position/replaced-object-backdrop.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-other.html`
- `external/wpt/css/css-position/position-relative-table-caption.html`
- `external/wpt/css/css-position/position-change-in-nested-containing-blocks.html`
- `external/wpt/css/css-position/block-axis-constraint-changes-for-out-of-flow-box.html`
- `external/wpt/css/css-position/nested-inline-abspos-child.html`
- `external/wpt/css/css-position/position-relative-013.html`
- `external/wpt/css/css-position/position-sticky-dynamic-ancestor-001.html`
- `external/wpt/css/css-position/position-change-after-display-change.html`
- `external/wpt/css/css-position/position-relative-010.html`
- `external/wpt/css/css-position/position-absolute-dynamic-list-marker.html`
- `external/wpt/css/css-position/position-absolute-dynamic-auto-overflow.html`
- `external/wpt/css/css-position/position-relative-004.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-002.html`
- `external/wpt/css/css-position/position-relative-table-tr-top.html`
- `external/wpt/css/css-position/position-relative-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-003.html`
- `external/wpt/css/css-position/position-absolute-in-inline-crash.html`
- `external/wpt/css/css-position/position-fixed-overflow-print.html`
- `external/wpt/css/css-position/position-relative-007.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left.html`
- `external/wpt/css/css-position/position-absolute-multicol-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-010.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-002.html`
- `external/wpt/css/css-position/position-absolute-replaced-minmax.html`
- `external/wpt/css/css-position/containing-block-change-scrollframe.html`
- `external/wpt/css/css-position/position-absolute-in-inline-012.html`
- `external/wpt/css/css-position/position-absolute-dynamic-formatting-context.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-005.html`
- `external/wpt/css/css-position/position-relative-005.html`
- `external/wpt/css/css-position/position-absolute-padding-percentage.html`
- `external/wpt/css/css-position/position-relative-015.html`
- `external/wpt/css/css-position/position-relative-table-td-left.html`
- `external/wpt/css/css-position/nested-inline-abspos-child-with-siblings.html`
- `external/wpt/css/css-position/position-fixed-dynamic-transformed-sibling.html`
- `external/wpt/css/css-position/position-absolute-under-non-containing-stacking-context.html`
- `external/wpt/css/css-position/position-absolute-in-inline-005.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-011.html`
- `external/wpt/css/css-position/position-absolute-in-inline-dynamic.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top-absolute-child.html`
- `external/wpt/css/css-position/backdrop-inherit-computed.html`
- `external/wpt/css/css-position/position-absolute-center-001.html`
- `external/wpt/css/css-position/position-absolute-table-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-008.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007b.html`
- `external/wpt/css/css-position/position-change-after-width-change.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-table-cell.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-003.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-010.html`
- `external/wpt/css/css-position/position-absolute-root-element-dynamic-height.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008b.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-012.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-input.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-with-negative-sized-imcb.html`
- `external/wpt/css/css-position/position-absolute-large-negative-inset.html`
- `external/wpt/css/css-position/position-relative-014.html`
- `external/wpt/css/css-position/position-fixed-video-controls-print.html`
- `external/wpt/css/css-position/position-absolute-fieldset.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-001.html`
- `external/wpt/css/css-position/position-relative-root-percentage-top.html`
- `external/wpt/css/css-position/position-relative-table-tr-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic-002.html`
- `external/wpt/css/css-position/position-relative-table-thead-left-absolute-child.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-002.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed-z-order.html`
- `external/wpt/css/css-position/position-absolute-root-element-grid.html`
- `external/wpt/css/css-position/position-static-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-flex.html`
- `external/wpt/css/css-position/sticky-dialog.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed.html`
- `external/wpt/css/css-position/position-absolute-fit-content-auto-margin.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-002.html`
- `external/wpt/css/css-position/backdrop-inherit-rendered.html`
- `external/wpt/css/css-position/box-insets-top-right-bottom-left.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-004.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-dynamic-percentage-inset-auto-height.html`
- `external/wpt/css/css-position/absolute-pos-box-inside-fixed-pos-box-with-changing-height.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-001.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-011.html`
- `external/wpt/css/css-position/position-relative-table-tr-left.html`
- `external/wpt/css/css-position/backdrop-ua-style.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-viewport.html`
- `external/wpt/css/css-position/position-absolute-in-inline-006.html`
- `external/wpt/css/css-position/position-relative-table-td-top.html`
- `external/wpt/css/css-position/position-absolute-center-007.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-zero.html`
- `external/wpt/css/css-position/position-absolute-center-004.html`
- `external/wpt/css/css-position/position-relative-002.html`
- `external/wpt/css/css-position/position-absolute-center-003.html`
- `external/wpt/css/css-position/position-absolute-in-inline-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-inline.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic.html`
- `external/wpt/css/css-position/fixed-z-index-blend.html`
- `external/wpt/css/css-position/position-fixed-at-bottom-right-on-viewport.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-002.html`
- `external/wpt/css/css-position/position-absolute-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-replaced-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-relative-table-thead-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-007.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-001.sub.html`
- `external/wpt/css/css-position/position-relative-float-clearance-dynamic.html`
- `external/wpt/css/css-position/position-relative-008.html`
- `external/wpt/css/css-position/position-absolute-in-inline-002.html`
- `external/wpt/css/css-position/position-relative-011.html`
- `external/wpt/css/css-position/position-change.html`
- `external/wpt/css/css-position/change-insets-inside-strict-containment-nested.html`
- `external/wpt/css/css-position/position-relative-009.html`
- `external/wpt/css/css-position/inheritance.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-013.html`
- `external/wpt/css/css-position/position-absolute-replaced-with-display-table.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-static-position-opposite-direction.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-009.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-007.html`
- `external/wpt/css/css-position/invalidate-opacity-negative-z-index.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008a.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top.html`
- `external/wpt/css/css-position/position-relative-012.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-003.html`
- `external/wpt/css/css-position/position-fixed-scroll-overlap.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-fit-content.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-001.html`
- `external/wpt/css/css-position/position-relative-table-thead-left.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-002.sub.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-button.html`
- `external/wpt/css/css-position/containing-block-change-button.html`
- `external/wpt/css/css-position/z-index-blend-will-change-overlapping-layers.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-004.html`
- `external/wpt/css/css-tables/animations/border-spacing-interpolation.html`
- `external/wpt/css/css-tables/tentative/column-widths.html`
- `external/wpt/css/css-tables/tentative/paint/background-image-column-collapsed.html`
- `external/wpt/css/css-tables/tentative/paint/background-image-column.html`
- `external/wpt/css/css-tables/tentative/paint/collapsed-border-large-cell.html`
- `external/wpt/css/css-tables/tentative/paint/background-image-row-collapsed.html`
- `external/wpt/css/css-tables/tentative/paint/background-image-row.html`
- `external/wpt/css/css-tables/tentative/padding-percentage.html`
- `external/wpt/css/css-tables/tentative/table-height-redistribution.html`
- `external/wpt/css/css-tables/tentative/section-no-tbody-fixed-distribution.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-006.html`
- `external/wpt/css/css-tables/tentative/border-collapse-spanning-cells-002.html`
- `external/wpt/css/css-tables/tentative/table-rows-with-zero-columns.html`
- `external/wpt/css/css-tables/tentative/table-quirks.html`
- `external/wpt/css/css-tables/tentative/border-collapse-spanning-cells-001.html`
- `external/wpt/css/css-tables/tentative/td-box-sizing-002.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-005.html`
- `external/wpt/css/css-tables/tentative/caption.html`
- `external/wpt/css/css-tables/tentative/border-collapse-spanning-cells-003.html`
- `external/wpt/css/css-tables/tentative/table-minmax.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-011.html`
- `external/wpt/css/css-tables/tentative/baseline-td.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-003.html`
- `external/wpt/css/css-tables/tentative/tbody-height-redistribution.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-010.html`
- `external/wpt/css/css-tables/tentative/position-sticky-container.html`
- `external/wpt/css/css-tables/tentative/colspan-redistribution.html`
- `external/wpt/css/css-tables/tentative/td-box-sizing-003.html`
- `external/wpt/css/css-tables/tentative/rowspan-height-redistribution.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-008.html`
- `external/wpt/css/css-tables/tentative/td-box-sizing-001.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-012.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-013.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-009.html`
- `external/wpt/css/css-tables/tentative/element-sizing.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-001.html`
- `external/wpt/css/css-tables/tentative/border-collapse-spanning-cells-004.html`
- `external/wpt/css/css-tables/tentative/table-width-redistribution-fixed.html`
- `external/wpt/css/css-tables/tentative/table-fixed-minmax.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-004.html`
- `external/wpt/css/css-tables/tentative/colgroup-col.html`
- `external/wpt/css/css-tables/tentative/table-limited-quirks.html`
- `external/wpt/css/css-tables/tentative/baseline-table.html`
- `external/wpt/css/css-tables/tentative/col-collapse-table-size.html`
- `external/wpt/css/css-tables/tentative/section-no-tbody-percent-distribution.html`
- `external/wpt/css/css-tables/tentative/table-width-redistribution-fixed-padding.html`
- `external/wpt/css/css-tables/tentative/table-width-redistribution.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-007.html`
- `external/wpt/css/css-tables/tentative/collapsed-borders-painting-order-002.html`
- `external/wpt/css/css-tables/paint/col-paint-htb-rtl.html`
- `external/wpt/css/css-tables/paint/table-border-paint-caption-change.html`
- `external/wpt/css/css-tables/paint/col-change-span-bg-invalidation-001.html`
- `external/wpt/css/css-tables/paint/col-paint-vrl-rtl.html`
- `external/wpt/css/css-tables/paint/col-change-span-bg-invalidation-002.html`
- `external/wpt/css/css-tables/paint/row-background-paint-remove-last-cell.html`
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-005.html`
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-003.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-005.html`
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-001.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-003.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-007.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-002.html`
- `external/wpt/css/css-tables/height-distribution/extra-height-given-to-all-row-groups-002.html`
- `external/wpt/css/css-tables/height-distribution/td-different-subpixel-padding-in-same-row-vertical-rl.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-replaced-children-001.html`
- `external/wpt/css/css-tables/height-distribution/td-different-subpixel-padding-in-same-row.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-004.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children-006.html`
- `external/wpt/css/css-tables/height-distribution/percentage-sizing-of-table-cell-children.html`
- `external/wpt/css/css-tables/height-distribution/computing-row-measure-0.html`
- `external/wpt/css/css-tables/height-distribution/computing-row-measure-1.html`
- `external/wpt/css/css-tables/width-distribution/td-min-width-auto-layout.html`
- `external/wpt/css/css-tables/width-distribution/computing-table-width-0.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-min-content-percent-guess.html`
- `external/wpt/css/css-tables/width-distribution/td-max-width-auto-layout.html`
- `external/wpt/css/css-tables/width-distribution/computing-table-width-1.html`
- `external/wpt/css/css-tables/width-distribution/computing-column-measure-2.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-min-content-guess.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-1.html`
- `external/wpt/css/css-tables/width-distribution/td-with-subpixel-padding.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-min-content-specified-guess.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-min-content-specified-guess.1.html`
- `external/wpt/css/css-tables/width-distribution/computing-column-measure-1.html`
- `external/wpt/css/css-tables/width-distribution/td-with-subpixel-padding-vertical-rl.html`
- `external/wpt/css/css-tables/width-distribution/colspan-fixed-column-min-content.html`
- `external/wpt/css/css-tables/width-distribution/distribution-algo-2.html`
- `external/wpt/css/css-tables/width-distribution/computing-column-measure-0.html`
- `external/wpt/css/css-tables/table-opacity-caption.html`
- `external/wpt/css/css-tables/crashtests/empty_table_with_cols.html`
- `external/wpt/css/css-tables/crashtests/extremely-large-section-percentages.html`
- `external/wpt/css/css-tables/crashtests/remove-table-column-group.html`
- `external/wpt/css/css-tables/crashtests/textarea-intrinsic-size-crash.html`
- `external/wpt/css/css-tables/crashtests/orthogonal-cell-crash.html`
- `external/wpt/css/css-tables/crashtests/large-col-widths.html`
- `external/wpt/css/css-tables/crashtests/orthogonal-cell-borders.html`
- `external/wpt/css/css-tables/crashtests/dialog-table-crash.html`
- `external/wpt/css/css-tables/crashtests/dynamic-recompute-baseline.html`
- `external/wpt/css/css-tables/crashtests/border-collapse-dynamic-crash.html`
- `external/wpt/css/css-tables/crashtests/row-size-distribution-rowspan-sorting.html`
- `external/wpt/css/css-tables/crashtests/uninitialized_read_crash.html`
- `external/wpt/css/css-tables/crashtests/webkit-background-clip-on-row-crash.html`
- `external/wpt/css/css-tables/crashtests/atomic-item-crash.html`
- `external/wpt/css/css-tables/crashtests/negative-section-distribution.html`
- `external/wpt/css/css-tables/crashtests/caption-with-multicol-table-cell.html`
- `external/wpt/css/css-tables/crashtests/dynamic_col_width_crash.html`
- `external/wpt/css/css-tables/crashtests/dynamic_table_layout_crash.html`
- `external/wpt/css/css-tables/crashtests/empty-tbody-after-tall-section-crash.html`
- `external/wpt/css/css-tables/crashtests/empty_cells_crash.html`
- `external/wpt/css/css-tables/crashtests/inline-splitting-crash.html`
- `external/wpt/css/css-tables/crashtests/negative_caption_margin.html`
- `external/wpt/css/css-tables/crashtests/col_span_dynamic_crash.html`
- `external/wpt/css/css-tables/crashtests/large-border-crash.html`
- `external/wpt/css/css-tables/crashtests/vertical_percentage_crash.html`
- `external/wpt/css/css-tables/crashtests/table-content-size-blending-crash.html`
- `external/wpt/css/css-tables/crashtests/rtl-replace-cells-with-colspan-crash.html`
- `external/wpt/css/css-tables/crashtests/cell-contents-with-negative-outer-size.html`
- `external/wpt/css/css-tables/crashtests/table-column-display-change-chrome-crash.html`
- `external/wpt/css/css-tables/crashtests/move-oof-inside-section-row-with-borders.html`
- `external/wpt/css/css-tables/crashtests/transition-table-row-group-crash.html`
- `external/wpt/css/css-tables/crashtests/legacy_ng_mix_crash.html`
- `external/wpt/css/css-tables/crashtests/caption-repaint-crash.html`
- `external/wpt/css/css-tables/crashtests/expression_width_crash.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-004.html`
- `external/wpt/css/css-tables/table-caption-after-crash.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-001.html`
- `external/wpt/css/css-tables/parsing/caption-side-invalid.html`
- `external/wpt/css/css-tables/parsing/empty-cells-computed.html`
- `external/wpt/css/css-tables/parsing/border-collapse-computed.html`
- `external/wpt/css/css-tables/parsing/caption-side-computed.html`
- `external/wpt/css/css-tables/parsing/empty-cells-valid.html`
- `external/wpt/css/css-tables/parsing/table-layout-valid.html`
- `external/wpt/css/css-tables/parsing/table-layout-invalid.html`
- `external/wpt/css/css-tables/parsing/border-spacing-valid.html`
- `external/wpt/css/css-tables/parsing/border-spacing-invalid.html`
- `external/wpt/css/css-tables/parsing/border-collapse-valid.html`
- `external/wpt/css/css-tables/parsing/border-collapse-invalid.html`
- `external/wpt/css/css-tables/parsing/border-spacing-computed.html`
- `external/wpt/css/css-tables/parsing/table-layout-computed.html`
- `external/wpt/css/css-tables/parsing/caption-side-valid.html`
- `external/wpt/css/css-tables/parsing/empty-cells-invalid.html`
- `external/wpt/css/css-tables/caption-writing-mode-001.html`
- `external/wpt/css/css-tables/table-min-max-width-intrinsic-contribution.html`
- `external/wpt/css/css-tables/colspan-fixed-col-zoom-001.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-002.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-first.html`
- `external/wpt/css/css-tables/fixed-layout-2.html`
- `external/wpt/css/css-tables/percent-width-ignored-001.tentative.html`
- `external/wpt/css/css-tables/subpixel-table-cell-height-001.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-005.html`
- `external/wpt/css/css-tables/percent-width-ignored-002.tentative.html`
- `external/wpt/css/css-tables/border-collapse-dynamic-oof.html`
- `external/wpt/css/css-tables/rules-groups.html`
- `external/wpt/css/css-tables/tfoot-crash-print.html`
- `external/wpt/css/css-tables/table-height-distribution-proportional.html`
- `external/wpt/css/css-tables/fixed-layout-calc-width-001.html`
- `external/wpt/css/css-tables/table-has-box-sizing-border-box-002.html`
- `external/wpt/css/css-tables/collapsed-border-writing-mode-color.html`
- `external/wpt/css/css-tables/no-overflow-with-table-cell-margins.html`
- `external/wpt/css/css-tables/iframe-display-table-content-insertion.html`
- `external/wpt/css/css-tables/table-header-after-filled-page-crash-print.html`
- `external/wpt/css/css-tables/percent-width-ignored-003.tentative.html`
- `external/wpt/css/css-tables/toggle-row-display-property-001.html`
- `external/wpt/css/css-tables/table-collapsed-row-or-column-crash.html`
- `external/wpt/css/css-tables/collapsed-border-fragmentation-002-print.html`
- `external/wpt/css/css-tables/percent-height-replaced-in-percent-cell-002.html`
- `external/wpt/css/css-tables/fixed-table-layout-collapsed-border-rtl-001.html`
- `external/wpt/css/css-tables/table-cell-width-0.html`
- `external/wpt/css/css-tables/table-has-box-sizing-border-box-001.html`
- `external/wpt/css/css-tables/border-collapse-rowspan-cell.html`
- `external/wpt/css/css-tables/caption-orthogonal-block-start-margin.html`
- `external/wpt/css/css-tables/collapsed-scroll-overflow.html`
- `external/wpt/css/css-tables/table-row-group-color-inheritance-001.html`
- `external/wpt/css/css-tables/zero-rowspan-001.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-rowspan.html`
- `external/wpt/css/css-tables/visibility-hidden-col-001.html`
- `external/wpt/css/css-tables/baseline-empty-cell-001.html`
- `external/wpt/css/css-tables/row-group-order.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-007.html`
- `external/wpt/css/css-tables/auto-layout-calc-width-001.html`
- `external/wpt/css/css-tables/collapsed-border-large-rowgroup-002.html`
- `external/wpt/css/css-tables/table-model-fixup.html`
- `external/wpt/css/css-tables/visibility-collapse-row-002-dynamic.html`
- `external/wpt/css/css-tables/absolute-crash.html`
- `external/wpt/css/css-tables/absolute-tables-002.html`
- `external/wpt/css/css-tables/empty-table-height.html`
- `external/wpt/css/css-tables/collapsed-border-background-inset-spanning-and-missing-cells.html`
- `external/wpt/css/css-tables/col-offsetwidth-spanning-cell.html`
- `external/wpt/css/css-tables/fixed-col-cell-width-zoom-001.html`
- `external/wpt/css/css-tables/col-width-zoomed-cell-001.html`
- `external/wpt/css/css-tables/collapsed-border-vertical-rtl-overflow.html`
- `external/wpt/css/css-tables/display-contents-002.html`
- `external/wpt/css/css-tables/colspan-001.html`
- `external/wpt/css/css-tables/absolute-tables-011.tentative.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-002-border-separate.html`
- `external/wpt/css/css-tables/visibility-collapse-col-001.html`
- `external/wpt/css/css-tables/rowspan-cell-border-after-color.html`
- `external/wpt/css/css-tables/visibility-collapse-colspan-004.html`
- `external/wpt/css/css-tables/whitespace-001.html`
- `external/wpt/css/css-tables/bounding-box-computation-2.html`
- `external/wpt/css/css-tables/table-as-item-cell-percentage-001.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-003.html`
- `external/wpt/css/css-tables/visibility-collapse-row-group-001.html`
- `external/wpt/css/css-tables/table-cell-overflow-auto.html`
- `external/wpt/css/css-tables/table-intrinsic-size-003.html`
- `external/wpt/css/css-tables/visibility-hidden-row-001.html`
- `external/wpt/css/css-tables/subpixel-table-cell-width-002.html`
- `external/wpt/css/css-tables/remove-caption-from-anon-table.html`
- `external/wpt/css/css-tables/visibility-collapse-row-003-dynamic.html`
- `external/wpt/css/css-tables/fractional-percent-width.html`
- `external/wpt/css/css-tables/percent-height-table-cell-child.html`
- `external/wpt/css/css-tables/chrome-rowspan-bug.html`
- `external/wpt/css/css-tables/box-shadow-001.html`
- `external/wpt/css/css-tables/anonymous-table-ws-001.html`
- `external/wpt/css/css-tables/dynamic-table-cell-height.html`
- `external/wpt/css/css-tables/visibility-collapse-colspan-crash.html`
- `external/wpt/css/css-tables/visibility-hidden-nested-001.html`
- `external/wpt/css/css-tables/inheritance.html`
- `external/wpt/css/css-tables/percent-height-replaced-in-percent-cell-004.html`
- `external/wpt/css/css-tables/border-collapse-empty-cell.html`
- `external/wpt/css/css-tables/absolute-tables-009.tentative.html`
- `external/wpt/css/css-tables/absolute-tables-015.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-table-001.html`
- `external/wpt/css/css-tables/absolute-tables-height-quirks-001.html`
- `external/wpt/css/css-tables/table-cell-scroll-height.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-no-cells.html`
- `external/wpt/css/css-tables/fixed-layout-1.html`
- `external/wpt/css/css-tables/table-height-distribution-with-border-spacing.html`
- `external/wpt/css/css-tables/col_removal.html`
- `external/wpt/css/css-tables/calc-percent-plus-0px-fixed.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-last.html`
- `external/wpt/css/css-tables/table-position-sticky-computed.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-inline-table-002.html`
- `external/wpt/css/css-tables/visibility-collapse-col-005.html`
- `external/wpt/css/css-tables/absolute-tables-007.html`
- `external/wpt/css/css-tables/dynamic-rowspan-change.html`
- `external/wpt/css/css-tables/insert-after-col.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-inline-table-001.html`
- `external/wpt/css/css-tables/caption-side-1.html`
- `external/wpt/css/css-tables/bounding-box-computation-3.html`
- `external/wpt/css/css-tables/absolute-tables-012.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-003-border-separate.html`
- `external/wpt/css/css-tables/caption-writing-mode-002.html`
- `external/wpt/css/css-tables/fixed-table-layout-collapsed-border-rtl-002.html`
- `external/wpt/css/css-tables/collapsed-border-partial-invalidation-002.html`
- `external/wpt/css/css-tables/calc-percent-plus-0px-auto.html`
- `external/wpt/css/css-tables/table-cell-percent-height-row-groups-print.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-tfoot.html`
- `external/wpt/css/css-tables/row-group-margin-border-padding.html`
- `external/wpt/css/css-tables/table-stretch-in-flex-and-grid.html`
- `external/wpt/css/css-tables/baseline-vertical.html`
- `external/wpt/css/css-tables/html5-table-formatting-fixed-layout-1.html`
- `external/wpt/css/css-tables/table-intrinsic-size-001.html`
- `external/wpt/css/css-tables/visibility-collapse-border-spacing-002.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-006.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-only.html`
- `external/wpt/css/css-tables/fixed-layout-excess-width-distribution-001.html`
- `external/wpt/css/css-tables/table-intrinsic-size-002.html`
- `external/wpt/css/css-tables/percent-height-child-in-fractional-height-row.html`
- `external/wpt/css/css-tables/table_grid_size_col_colspan.html`
- `external/wpt/css/css-tables/subpixel-collapsed-borders-002.html`
- `external/wpt/css/css-tables/border-collapse-dynamic-col-001.html`
- `external/wpt/css/css-tables/remove-colgroup-from-anon-table.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-table-002.html`
- `external/wpt/css/css-tables/table-as-item-cell-percentage-004.html`
- `external/wpt/css/css-tables/percentages-grandchildren-quirks-mode-001.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-middle.html`
- `external/wpt/css/css-tables/table-colspan-percent-auto.html`
- `external/wpt/css/css-tables/collapsed-border-paint-phase-002.html`
- `external/wpt/css/css-tables/subpixel-table-width-001.html`
- `external/wpt/css/css-tables/border-spacing-included-in-sizes-001.html`
- `external/wpt/css/css-tables/visibility-collapse-colspan-002.html`
- `external/wpt/css/css-tables/visibility-collapse-col-003.html`
- `external/wpt/css/css-tables/collapsed-border-remove-cell.html`
- `external/wpt/css/css-tables/caption-cyclic-percentage.html`
- `external/wpt/css/css-tables/collapsed-border-partial-invalidation-003.html`
- `external/wpt/css/css-tables/subpixel-collapsed-borders-001.html`
- `external/wpt/css/css-tables/percent-height-replaced-in-percent-cell.tentative.html`
- `external/wpt/css/css-tables/collapsed-border-sideways-rl-rtl-overflow.html`
- `external/wpt/css/css-tables/html-display-table.html`
- `external/wpt/css/css-tables/collapsed-border-positioned-tr-td.html`
- `external/wpt/css/css-tables/border-collapse-dynamic-section.html`
- `external/wpt/css/css-tables/display-contents-001.html`
- `external/wpt/css/css-tables/min-height-table-2.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-crash.html`
- `external/wpt/css/css-tables/caption-relative-positioning.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-thead.html`
- `external/wpt/css/css-tables/absolute-tables-005.html`
- `external/wpt/css/css-tables/visibility-hidden-nested-002.html`
- `external/wpt/css/css-tables/absolute-tables-014.html`
- `external/wpt/css/css-tables/absolute-tables-004.html`
- `external/wpt/css/css-tables/table-cell-inline-size-box-sizing-quirks.html`
- `external/wpt/css/css-tables/html-to-css-mapping-2.html`
- `external/wpt/css/css-tables/absolute-tables-001.html`
- `external/wpt/css/css-tables/absolute-tables-013.html`
- `external/wpt/css/css-tables/collapsed-border-fragmentation-001-print.html`
- `external/wpt/css/css-tables/table-continuation-border-model-crash-print.html`
- `external/wpt/css/css-tables/multicol-table-collapsed-border-crash.html`
- `external/wpt/css/css-tables/table-cell-overflow-explicit-height-002.html`
- `external/wpt/css/css-tables/table-intrinsic-size-004.html`
- `external/wpt/css/css-tables/visibility-collapse-colspan-001.html`
- `external/wpt/css/css-tables/row-fixed-height-percent-cell-002.html`
- `external/wpt/css/css-tables/absolute-tables-016.html`
- `external/wpt/css/css-tables/display-contents-003.html`
- `external/wpt/css/css-tables/subpixel-collapsed-borders-003.html`
- `external/wpt/css/css-tables/multicol-table-crash.html`
- `external/wpt/css/css-tables/table-cell-tiny-width-excess-width-distribution.html`
- `external/wpt/css/css-tables/table-as-item-cell-percentage-003.html`
- `external/wpt/css/css-tables/visibility-collapse-border-spacing-001.html`
- `external/wpt/css/css-tables/colspan-003.html`
- `external/wpt/css/css-tables/table-cell-percent-height-rowspan-fragmented-print.html`
- `external/wpt/css/css-tables/th-text-align.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group-separate.html`
- `external/wpt/css/css-tables/percent-height-overflow-auto-in-unrestricted-block-size-cell.tentative.html`
- `external/wpt/css/css-tables/max-height-table.html`
- `external/wpt/css/css-tables/colspan-004.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-001.html`
- `external/wpt/css/css-tables/percent-width-cell-dynamic.html`
- `external/wpt/css/css-tables/min-max-size-table-content-box.html`
- `external/wpt/css/css-tables/visibility-collapse-non-rowcol-001.html`
- `external/wpt/css/css-tables/visibility-collapse-col-004-dynamic.html`
- `external/wpt/css/css-tables/collapsed-border-paint-phase-001.html`
- `external/wpt/css/css-tables/visibility-collapse-col-002.html`
- `external/wpt/css/css-tables/visibility-collapse-row-004.html`
- `external/wpt/css/css-tables/internal-containing-block-001.html`
- `external/wpt/css/css-tables/absolute-tables-006.html`
- `external/wpt/css/css-tables/table-cell-baseline-static-position.html`
- `external/wpt/css/css-tables/table-min-max-width-intrinsic-contribution-border-padding.html`
- `external/wpt/css/css-tables/html5-table-formatting-2.html`
- `external/wpt/css/css-tables/column-track-merging.html`
- `external/wpt/css/css-tables/percent-height-replaced-in-percent-cell-003.html`
- `external/wpt/css/css-tables/visibility-hidden-collapsed-borders.html`
- `external/wpt/css/css-tables/border-writing-mode-dynamic-001.html`
- `external/wpt/css/css-tables/out-of-order-elements-collapsed-border.html`
- `external/wpt/css/css-tables/dynamic-table-cell-block-size-vertical-rl.html`
- `external/wpt/css/css-tables/visibility-collapse-rowcol-001.html`
- `external/wpt/css/css-tables/percent-height-overflow-auto-in-restricted-block-size-cell.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-004-dynamic.html`
- `external/wpt/css/css-tables/table-cell-overflow-explicit-height-001.html`
- `external/wpt/css/css-tables/table-cell-overflow-auto-scrolled.html`
- `external/wpt/css/css-tables/table-cell-child-overflow-measure.html`
- `external/wpt/css/css-tables/colspan-zero-crash.html`
- `external/wpt/css/css-tables/table-cell-writing-mode-computed.html`
- `external/wpt/css/css-tables/border-collapse-double-border.html`
- `external/wpt/css/css-tables/bounding-box-computation-1.html`
- `external/wpt/css/css-tables/insert-after-colgroup.html`
- `external/wpt/css/css-tables/background-clip-001.html`
- `external/wpt/css/css-tables/html5-table-formatting-3.html`
- `external/wpt/css/css-tables/table-row-group-nested-anonymous-001.html`
- `external/wpt/css/css-tables/border-conflict-resolution.html`
- `external/wpt/css/css-tables/table-header-after-forced-break-crash-print.html`
- `external/wpt/css/css-tables/fixup-dynamic-anonymous-inline-table-003.html`
- `external/wpt/css/css-tables/colspan-002.html`
- `external/wpt/css/css-tables/absolute-tables-height-001.html`
- `external/wpt/css/css-tables/table-as-item-cell-percentage-002.html`
- `external/wpt/css/css-tables/visibility-collapse-rowspan-003.html`
- `external/wpt/css/css-tables/collapsed-border-vertical-lr-rtl-overflow.html`
- `external/wpt/css/css-tables/percentages-grandchildren-quirks-mode-002.html`
- `external/wpt/css/css-tables/zero-rowspan-002.html`
- `external/wpt/css/css-tables/caption-orthogonal-margin-in-table-block-axis.html`
- `external/wpt/css/css-tables/visibility-collapse-rowcol-002.html`
- `external/wpt/css/css-tables/visibility-collapse-row-group-002.html`
- `external/wpt/css/css-tables/visibility-hidden-row-002.html`
- `external/wpt/css/css-tables/collapsed-border-remove-row-group.html`
- `external/wpt/css/css-tables/absolute-tables-010.tentative.html`
- `external/wpt/css/css-tables/collapsed-border-partial-invalidation-001.html`
- `external/wpt/css/css-tables/collapsed-border-large-rowgroup-001.html`
- `external/wpt/css/css-tables/collapsed-border-color-change-with-compositing.html`
- `external/wpt/css/css-tables/visibility-collapse-row-001.html`
- `external/wpt/css/css-tables/collapsed-border-overflow-002.html`
- `external/wpt/css/css-tables/subpixel-table-cell-width-001.html`
- `external/wpt/css/css-tables/anonymous-table-cell-margin-collapsing.html`
- `external/wpt/css/css-tables/row-margin-border-padding.html`
- `external/wpt/css/css-tables/html-to-css-mapping-1.html`
- `external/wpt/css/css-tables/html5-table-formatting-1.html`
- `external/wpt/css/css-tables/absolute-tables-003.html`
- `external/wpt/css/css-tables/col-offsetwidth-span-starting-inside-spanning-cell.html`
- `external/wpt/css/css-tables/row-fixed-height-percent-cell-001.html`
- `external/wpt/css/css-tables/min-height-table.html`
- `external/wpt/css/css-tables/visibility-collapse-row-005.html`
- `external/wpt/css/css-tables/table-cell-width-0-excess-width-distribution.html`
- `external/wpt/css/css-tables/visibility-collapse-colgroup-crash.html`
- `external/wpt/css/css-tables/abspos-container-change-dynamic-001.html`
- `external/wpt/css/css-tables/absolute-tables-008.tentative.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-svg-never-rendered.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-zero-size-svg.html`
- `external/wpt/html/editing/focus/focus-management/focus-on-all-elements.html`
- `external/wpt/html/editing/focus/focus-management/active-element.html`
- `external/wpt/html/editing/focus/focus-management/focus-blur.html`
- `external/wpt/html/editing/focus/focus-management/focusing-focused-noop.html`
- `external/wpt/html/editing/focus/focus-management/focused-area-removal.html`
- `external/wpt/html/editing/focus/focus-management/focusing-disconnected-noop.html`
- `external/wpt/html/editing/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-event.html`
- `fast/css/invalidation/hover-first-letter-sibling.html`
- `fast/css/invalidation/enabled-pseudo.html`
- `fast/css/invalidation/non-independent-inheritance-identical-computed-styles.html`
- `fast/css/invalidation/any-link-pseudo.html`
- `fast/css/invalidation/invalidation-set-not.html`
- `fast/css/invalidation/targeted-class-host-context.html`
- `fast/css/invalidation/explicit-inheritance-flag.html`
- `fast/css/invalidation/sibling-inserted.html`
- `fast/css/invalidation/webkit-any-universal.html`
- `fast/css/invalidation/detach-reattach.html`
- `fast/css/invalidation/sibling-mutation-assert.html`
- `fast/css/invalidation/class-invalidation-after-adding-sheet.html`
- `fast/css/invalidation/empty-pseudo-sibling.html`
- `fast/css/invalidation/sibling-inserted-removed-shadow.html`
- `fast/css/invalidation/font-feature-settings.html`
- `fast/css/invalidation/sheet-loaded-before-invalidation.html`
- `fast/css/invalidation/visited-pseudo.html`
- `fast/css/invalidation/webkit-autofill-pseudo.html`
- `fast/css/invalidation/lazy-reattach-object.html`
- `fast/css/invalidation/subtree-with-sibling.html`
- `fast/css/invalidation/autofill-pseudo.html`
- `fast/css/invalidation/sub-selector-adjacent-cancellation.html`
- `fast/css/invalidation/add-first-line-style.html`
- `fast/css/invalidation/independent-inheritance-fast-path.html`
- `fast/css/invalidation/link-pseudo.html`
- `fast/css/invalidation/shadow-root-sibling-invalidation-crash.html`
- `fast/css/invalidation/inherit-through-insertion-point-v0.html`
- `fast/css/invalidation/read-only-write-pseudo.html`
- `fast/css/invalidation/targeted-class-any-pseudo.html`
- `fast/css/invalidation/style-invalidation-before-attach.html`
- `fast/css/invalidation/invalidation-set-compound.html`
- `fast/css/invalidation/dynamic-selector-list-pseudo.html`
- `fast/css/invalidation/shadow-host-toggle.html`
- `fast/css/invalidation/shadow-add-sheet-host.html`
- `fast/css/invalidation/recalc-direct-adjacent-001.html`
- `fast/css/invalidation/in-and-out-of-range-pseudo.html`
- `fast/css/invalidation/targeted-class-id.html`
- `fast/css/invalidation/content-attr-style-mutation.html`
- `fast/css/invalidation/attribute-change-affect-siblings.html`
- `fast/css/invalidation/clears-invalidation-whole-tree.html`
- `fast/css/invalidation/lang-pseudo.html`
- `fast/css/invalidation/explicit-inheritance-non-inherited-hover.html`
- `fast/css/invalidation/defined-pseudo.html`
- `fast/css/invalidation/independent-inheritance-fast-path-multiple-properties.html`
- `fast/css/invalidation/toggle-style-inside-shadow-root.html`
- `fast/css/invalidation/scrollbar-pseudo-classes.html`
- `fast/css/invalidation/sheet-ruleset-invalidation.html`
- `fast/css/invalidation/reschedule-for-removed-sibling.html`
- `fast/css/invalidation/detach-reattach-shadow.html`
- `fast/css/invalidation/explicit-inheritance-non-inherited.html`
- `fast/css/invalidation/targeted-class-style-invalidation.html`
- `fast/css/invalidation/fullscreen.html`
- `fast/css/invalidation/universal-sibling-before.html`
- `fast/css/invalidation/invalidation-set-with-adjacent-combinators.html`
- `fast/css/invalidation/slotted.html`
- `fast/css/invalidation/recalc-direct-adjacent-002.html`
- `fast/css/invalidation/mixed-case-tag-selector.html`
- `fast/css/invalidation/namespaced-attribute.html`
- `fast/css/invalidation/reschedule-on-document-crash.html`
- `fast/css/invalidation/content-attr.html`
- `fast/css/invalidation/empty-pseudo.html`
- `fast/css/invalidation/removed-hover-shadow-rule.html`
- `fast/css/invalidation/targeted-class-whole-subtree.html`
- `fast/css/invalidation/webkit-any-link-pseudo.html`
- `fast/css/invalidation/font-face-load.html`
- `fast/css/invalidation/targeted-hover-invalidation.html`
- `fast/css/invalidation/independent-inheritance-fast-path-slots.html`
- `fast/css/invalidation/remove-multiple-siblings.html`
- `fast/css/invalidation/class-sibling-universal.html`
- `fast/css/invalidation/targeted-class-host-pseudo.html`
- `fast/css/invalidation/reattach-with-sibling-invalidation.html`
- `fast/css/invalidation/compound.html`
- `fast/css/invalidation/remove-first-line-style.html`
- `fast/css/invalidation/explicit-inheritance-propagation.html`
- `fast/css/invalidation/disabled-pseudo.html`
- `fast/css/invalidation/first-last-only-child.html`
- `fast/css/invalidation/content-attr-style-addition.html`
- `fast/css/invalidation/checked-pseudo.html`
- `fast/css/invalidation/webkit-any.html`
- `fast/css/invalidation/style-update-with-added-stylesheet.html`
- `fast/css/invalidation/in-range-pseudo.html`
- `fast/css/invalidation/scrollbar-pseudo.html`
- `fast/css/invalidation/valid-invalid-pseudo.html`
- `fast/css/invalidation/targeted-attribute-style-invalidation.html`
- `fast/css/invalidation/targeted-class-custom-pseudo.html`
- `fast/css/invalidation/targeted-id-style-invalidation.html`
- `fast/css/invalidation/targeted-class-type-selectors.html`
- `fast/css/invalidation/selection-pseudo.html`
- `fast/css/invalidation/sibling-mutation-min-direct.html`
- `fast/css/invalidation/required-optional-pseudo.html`
- `fast/css/invalidation/font-face-shape-together-crash.html`
- `fast/css/invalidation/independent-inheritance-fast-path-initial-keyword.html`
- `fast/css/invalidation/target-pseudo.html`
- `fast/css/invalidation/full-page-media.html`
- `fast/css/invalidation/indeterminate-pseudo.html`
- `fast/css/invalidation/no-invalidation-set-local-style.html`
- `fast/css/invalidation/input-search-incremental.html`
- `fast/css/invalidation/targeted-attribute-scope.html`
- `fast/css/invalidation/shadow-root-sibling-invalidation-crash-2.html`
- `fast/css/invalidation/shadow-add-sheet-slot.html`
- `fast/css/invalidation/independent-inheritance-fast-path-inherit-keyword.html`
- `fast/table/border-collapsing/last-cell-left-border-hidden-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/adjacent-row-groups.html`
- `fast/table/border-collapsing/collapsed-border-with-col-colgroup-span.html`
- `fast/table/border-collapsing/001.html`
- `fast/table/border-collapsing/left-border-table-rtl-section-rtl.html`
- `fast/table/border-collapsing/002.html`
- `fast/table/border-collapsing/table-rtl-row-mixed-direction.html`
- `fast/table/border-collapsing/003-vertical.html`
- `fast/table/border-collapsing/top-border-vertical-rl-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/left-border-table-rtl-section-ltr.html`
- `fast/table/border-collapsing/top-border-vertical-rl-table-rtl-section-rtl.html`
- `fast/table/border-collapsing/bug236727.html`
- `fast/table/border-collapsing/bug14274.html`
- `fast/table/border-collapsing/left-border-vertical-lr-table-rtl-section-rtl.html`
- `fast/table/border-collapsing/002-vertical.html`
- `fast/table/border-collapsing/first-cell-left-border-hidden-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/001-vertical.html`
- `fast/table/border-collapsing/left-border-vertical-lr-table-rtl-section-ltr.html`
- `fast/table/border-collapsing/table-ltr-rows-mixed-direction.html`
- `fast/table/border-collapsing/left-border-vertical-lr-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/left-border-table-ltr-section-rtl.html`
- `fast/table/border-collapsing/rtl-table-left-border-hidden.html`
- `fast/table/border-collapsing/dynamic-border-width-change.html`
- `fast/table/border-collapsing/equal-precedence-resolution.html`
- `fast/table/border-collapsing/top-border-vertical-rl-table-rtl-section-ltr.html`
- `fast/table/border-collapsing/equal-precedence-resolution-vertical.html`
- `fast/table/backgr_simple-table-row-group.html`
- `fast/table/fixed-table-layout/prepend-in-fixed-table.html`
- `fast/table/fixed-table-layout/fixed-layout-column-colspan-wrong-size.html`
- `fast/table/fixed-table-layout/empty-table-should-take-no-space-fixed-layout.html`
- `fast/table/fixed-table-layout/colgroup-removal-crash.html`
- `fast/table/fixed-table-layout/column-box-sizing-fixed-table-layout.html`
- `fast/table/fixed-table-layout/column-in-column-group-box-sizing-fixed-table-layout.html`
- `fast/table/fixed-table-layout/table-with-percent-width.html`
- `fast/table/fixed-table-layout/column-group-box-sizing-fixed-table-layout.html`
- `fast/table/fixed-table-layout/cell-box-sizing-fixed-table-layout.html`
- `fast/table/rules-attr-dynchange1.html`
- `fast/table/percent-widths-float.html`
- `fast/table/table-row-before-after-content-around-table-cell.html`
- `fast/table/table-after-child-in-table.html`
- `fast/table/crash-anonymous-table-layout.html`
- `fast/table/nested-tables-with-div-offset.html`
- `fast/table/percent-height-overflow-visible-content-in-cell.html`
- `fast/table/table-rowspan-crash-with-huge-rowspan-cells-2.html`
- `fast/table/form-in-table-before-misnested-text-crash-css.html`
- `fast/table/006.html`
- `fast/table/caption-between-column-group-and-column.html`
- `fast/table/empty-row-crash.html`
- `fast/table/backgr_simple-table-row.html`
- `fast/table/giantCellspacing.html`
- `fast/table/010.html`
- `fast/table/section-in-table-before-misnested-text-crash.xhtml`
- `fast/table/tbody-background-image-repeat-y.html`
- `fast/table/029.html`
- `fast/table/table-width-exceeding-max-width.html`
- `fast/table/037.xml`
- `fast/table/caption-between-columns.html`
- `fast/table/section-box-shadow.html`
- `fast/table/table-row-before-child-in-table.html`
- `fast/table/005.html`
- `fast/table/017.html`
- `fast/table/table-cell-change-height-with-needsCellRecalc-section.html`
- `fast/table/switch-table-layout.html`
- `fast/table/relayout-out-of-flow-with-border-spacing.html`
- `fast/table/empty-table-should-take-no-space.html`
- `fast/table/td-width-fifty-percent-regression.html`
- `fast/table/overflowScroll-display-block.html`
- `fast/table/auto-with-percent-height.html`
- `fast/table/table-section-split.html`
- `fast/table/nested-percent-height-table.html`
- `fast/table/inline-form-assert.html`
- `fast/table/backgr_simple-table-row-collapsed-border.html`
- `fast/table/calculated-width-on-col-within-colgroup.html`
- `fast/table/overflowScroll.html`
- `fast/table/layout-section-when-table-height-changes-3.html`
- `fast/table/resize-table-width-using-col-width.html`
- `fast/table/backgr_border-table-row-group.html`
- `fast/table/crash-section-logical-height-changed-needsCellRecalc.html`
- `fast/table/auto-table-columns-dont-scale.html`
- `fast/table/table-in-table-percent-width-quirks-mode.html`
- `fast/table/percent-height-content-in-fixed-height-border-box-sized-cell-with-collapsed-border-on-table.html`
- `fast/table/remove-anonymous-cell.html`
- `fast/table/percent-height-border-box-content-in-cell-3.html`
- `fast/table/border-radius-with-image.html`
- `fast/table/form-in-tbody-before-misnested-text-crash-css.html`
- `fast/table/change-table-border-width.html`
- `fast/table/backgr_border-table-cell-collapsed-border.html`
- `fast/table/min-width-html-block-table.html`
- `fast/table/table-cell-colspan-exceeds-total-cols-crash.html`
- `fast/table/cell-percent-padding.html`
- `fast/table/mozilla-bug10296-vertical-align-1.html`
- `fast/table/tableInsideCaption.html`
- `fast/table/table-rtl-section-ltr.html`
- `fast/table/caption-margin-direction.html`
- `fast/table/fixed-table-layout-toggle-colwidth.html`
- `fast/table/simple_paint.html`
- `fast/table/multiple-captions-crash.xhtml`
- `fast/table/table-anonymous-cell-bug.html`
- `fast/table/change-tbody-border-width-crash.html`
- `fast/table/table-in-table-percent-width-collapsing-border-quirks-mode.html`
- `fast/table/overallocating-width-with-table-cell-with-specified-width.html`
- `fast/table/containment-crash.html`
- `fast/table/034.html`
- `fast/table/auto-fit-cell-page-zoom.html`
- `fast/table/no-divide-by-0-with-tiny-heights.html`
- `fast/table/014.html`
- `fast/table/td-display-nowrap.html`
- `fast/table/table-row-style-not-updated-with-after-content.html`
- `fast/table/change-row-border-width-floating-container.html`
- `fast/table/backgr_position-table-column-group.html`
- `fast/table/overallocating-auto-cells.html`
- `fast/table/css-table-max-width.html`
- `fast/table/percent-height-content-in-fixed-height-border-box-sized-cell-with-collapsed-border.html`
- `fast/table/table-toggle-paragraph-padding.html`
- `fast/table/backgr_layers-hide.html`
- `fast/table/append-cells2.html`
- `fast/table/caption-orthogonal-writing-mode-sizing.html`
- `fast/table/fixed-widths-exceed-available.html`
- `fast/table/resize-table-using-col-height-vertical-writing-mode.html`
- `fast/table/multiple-captions-display.xhtml`
- `fast/table/css-table-width-with-border-padding.html`
- `fast/table/multiple-captions-crash5.html`
- `fast/table/multiple-captions-crash2.xhtml`
- `fast/table/integer-overflow-crash.html`
- `fast/table/024.html`
- `fast/table/hittest-tablecell-with-borders-bottom-edge.html`
- `fast/table/mozilla-bug10296-vertical-align-2.html`
- `fast/table/fixed-table-with-percent-inside-percent-table.html`
- `fast/table/table-row-style-not-updated.html`
- `fast/table/convert-inline-anonoymous-wrapper-to-block.html`
- `fast/table/incorrect-colgroup-span-values.html`
- `fast/table/crash-beforeBorder-dirty-section.html`
- `fast/table/nobr.html`
- `fast/table/caption-relayout.html`
- `fast/table/table-cell-change-last-row-with-needsCellRecalc-section.html`
- `fast/table/cell-coalescing.html`
- `fast/table/table-cell-after-child-in-block.html`
- `fast/table/incomplete-table-in-fragment-hang.html`
- `fast/table/backgr_position-table-row-group-collapsed-border.html`
- `fast/table/resize-table-cell.html`
- `fast/table/columngroup-inside-columngroup.html`
- `fast/table/unused-percent-heights.html`
- `fast/table/percent-height-content-in-percent-height-cell-with-height-from-row.html`
- `fast/table/table-cell-before-after-content-around-table.html`
- `fast/table/large-col-span-crash.html`
- `fast/table/form-with-non-table-display-inside-table-elements.html`
- `fast/table/table-cell-before-child-in-table.html`
- `fast/table/empty-cells-and-percentage-width-content.html`
- `fast/table/height-percent-test.html`
- `fast/table/backgr_border-table-column.html`
- `fast/table/table-with-borderattr-set-to-null.html`
- `fast/table/dynamic-cellpadding.html`
- `fast/table/crash-table-cell-change-height.html`
- `fast/table/table-column-generates-anonymous-table.html`
- `fast/table/table-rtl-section-rtl.html`
- `fast/table/table-section-node-at-point-crash.html`
- `fast/table/layout-section-when-table-height-changes.html`
- `fast/table/spans-min-greater-than-max-crash.html`
- `fast/table/col-width-span-expand.html`
- `fast/table/table-row-outline-paint.html`
- `fast/table/caption-position.html`
- `fast/table/border-remove-border-attribute.html`
- `fast/table/rowspan-paint-order.html`
- `fast/table/large-shrink-wrapped-width.html`
- `fast/table/section-with-opaque-background.html`
- `fast/table/table-create-tbody.html`
- `fast/table/026.html`
- `fast/table/fixed-table-with-percent-width-inside-div.html`
- `fast/table/whitespace-in-table-cells-when-div-appended-2.html`
- `fast/table/fixed-with-auto-with-colspan-vertical.html`
- `fast/table/margins-perpendicular-containing-block.html`
- `fast/table/caption-between-column-and-column-group.html`
- `fast/table/011.html`
- `fast/table/empty-table-percent-height.html`
- `fast/table/baseline-align-rowspan.html`
- `fast/table/intrinsic-padding-when-cell-child-doesnt-layout.html`
- `fast/table/flexbox-collapsed-borders-crash.html`
- `fast/table/table-row-change-height-with-needsCellRecalc-section.html`
- `fast/table/split-anonymous-boxes-around-table-repaint-crash.html`
- `fast/table/row-height-recalc-terminates.html`
- `fast/table/backgr_on_table_row.html`
- `fast/table/percent-height-content-in-fixed-height-cell-with-height-from-row.html`
- `fast/table/table-different-overflow-values-2.html`
- `fast/table/table-create-tbody-existing-tbody.html`
- `fast/table/cell-added-to-anonymous-table-cell.html`
- `fast/table/table-split-inside-table.html`
- `fast/table/min-width-html-inline-table.html`
- `fast/table/table-rowspan-cell-with-empty-cell.html`
- `fast/table/remove-td-display-none.html`
- `fast/table/growCellForImageQuirk-vertical.html`
- `fast/table/table-cell-negative-start-margin-align-center.html`
- `fast/table/table-row-before-child-style-update.html`
- `fast/table/tbody-background-image-fills-tbody.html`
- `fast/table/rowindex.html`
- `fast/table/early-table-layout.html`
- `fast/table/backgr_image-crash.html`
- `fast/table/computeLogicalWidth-table-needsSectionRecalc.html`
- `fast/table/backgr_border-table-row.html`
- `fast/table/containment.html`
- `fast/table/div-as-col-span.html`
- `fast/table/table-row-split.html`
- `fast/table/backgr_simple-table-collapsed-border.html`
- `fast/table/crash-col-in-anonymous-table.html`
- `fast/table/crash-output-element-as-column-group.html`
- `fast/table/002.html`
- `fast/table/backgr_simple-table-column-group-collapsed-border.html`
- `fast/table/backgr_simple-table-row-group-collapsed-border.html`
- `fast/table/table-rowspan-crash-with-huge-rowspan-cells.html`
- `fast/table/percent-widths-total-less-than-one.html`
- `fast/table/table-row-focus-ring-paint.html`
- `fast/table/table-rowspan-crash-only-percent-rows-with-less-than-100-percent.html`
- `fast/table/cellindex.html`
- `fast/table/large-rowspan-crash.html`
- `fast/table/rowindex-comment-nodes.html`
- `fast/table/anonymous-table-section-removed.html`
- `fast/table/table-different-overflow-values.html`
- `fast/table/resize-table-width-using-multiple-col-span.html`
- `fast/table/backgr_border-table-column-group-collapsed-border.html`
- `fast/table/add-cell-with-large-border.html`
- `fast/table/row-added-to-anonymous-table-cell.html`
- `fast/table/table-row-style-not-updated-with-before-content.html`
- `fast/table/td-bordercolor-attribute.html`
- `fast/table/table-parts-not-ortho-writing-mode-root.html`
- `fast/table/fixed-table-layout-width-change.html`
- `fast/table/display-table-caption-crash.html`
- `fast/table/colspanMinWidth.html`
- `fast/table/table-with-borderattr-null.html`
- `fast/table/replaced-percent-height.html`
- `fast/table/auto-table-layout-colgroup-removal-crash.html`
- `fast/table/percent-height-overflow-hidden-content-in-cell.html`
- `fast/table/colspanMinWidth-vertical.html`
- `fast/table/convert-inline-to-table-cell.html`
- `fast/table/rowspan-only-rows-height-distribution.html`
- `fast/table/table-anonymous-row-bug.html`
- `fast/table/percent-heights.html`
- `fast/table/table-section-split2.html`
- `fast/table/035-vertical.html`
- `fast/table/crash-splitColumn-3.html`
- `fast/table/table-rowspan-wrong-height-with-only-spanning-cells.html`
- `fast/table/form-in-table-before-misnested-text-crash.xhtml`
- `fast/table/split-table-no-section-update-crash.html`
- `fast/table/collapsed-border-overflow-hidden.html`
- `fast/table/004.html`
- `fast/table/change-col-border-width.html`
- `fast/table/table-row-before-after-content-around-table.html`
- `fast/table/cellIndex-of-cell-with-different-parents.html`
- `fast/table/backgr_position-table-column-collapsed-border.html`
- `fast/table/fixed-table-with-percent-width-inside-fixed-width-table.html`
- `fast/table/change-cell-border-width.html`
- `fast/table/041.html`
- `fast/table/table-split-percent-height.html`
- `fast/table/zero-colspan-crash.html`
- `fast/table/inline-table-added-to-continuation.html`
- `fast/table/backgr_position-table-cell.html`
- `fast/table/031.html`
- `fast/table/remove-cell-with-large-border-width.html`
- `fast/table/inline-table-in-inline-block-last-baseline-align.html`
- `fast/table/inline-table-margin-baseline.html`
- `fast/table/quote-text-around-iframe.html`
- `fast/table/overflowHidden.html`
- `fast/table/empty-cells-spread-2.html`
- `fast/table/table-size-integer-overflow.html`
- `fast/table/margins-flipped-text-direction.html`
- `fast/table/035.html`
- `fast/table/caption-min-greater-than-max-crash.html`
- `fast/table/table-anonymous-section-bug.html`
- `fast/table/colspan-huge-number.html`
- `fast/table/backgr_border-table-row-collapsed-border.html`
- `fast/table/floating-th.html`
- `fast/table/percent-height-border-box-content-in-cell.html`
- `fast/table/align-right-within-left-aligned-div.html`
- `fast/table/tbody-background-image-no-repeat.html`
- `fast/table/crash-empty-section-calcBorder.html`
- `fast/table/append-cells.html`
- `fast/table/crash-splitColumn.html`
- `fast/table/form-in-row-before-misnested-text-crash.xhtml`
- `fast/table/fixed-table-with-percent-width-inside-extra-large-div.html`
- `fast/table/split-effective-column-visibility-collapse-crash.html`
- `fast/table/fixed-with-auto-with-colspan.html`
- `fast/table/table-switch-cell-position-bad-layout.html`
- `fast/table/background-gradient-from-row-currentcolor.html`
- `fast/table/backgr_border-table-row-group-collapsed-border.html`
- `fast/table/resize-table-width-using-col-span.html`
- `fast/table/table-column-group-generates-anonymous-table.html`
- `fast/table/table-split.html`
- `fast/table/backgr_simple-table-cell.html`
- `fast/table/028.html`
- `fast/table/table-sections-border-spacing.html`
- `fast/table/form-in-row-before-misnested-text-crash-css.html`
- `fast/table/018.html`
- `fast/table/table-row-after-child-in-table.html`
- `fast/table/switch-table-layout-dynamic-cells.html`
- `fast/table/cell-overflow-simplified-layout.html`
- `fast/table/table-cell-should-clip-overflow-crash.html`
- `fast/table/whitespace-in-table-cells-when-div-appended.html`
- `fast/table/wide-colspan.html`
- `fast/table/html-table-width-max-width-constrained.html`
- `fast/table/fixed-table-layout-large-colspan-crash.html`
- `fast/table/percent-height-replaced-like.html`
- `fast/table/giantRowspan.html`
- `fast/table/table-cell-before-child-in-block.html`
- `fast/table/028-vertical.html`
- `fast/table/destroy-cell-with-selection-crash.html`
- `fast/table/table-cell-offset-width.html`
- `fast/table/empty-auto-column-zero-divide.html`
- `fast/table/section-in-table-before-misnested-text-crash-css.html`
- `fast/table/table-row-compositing-repaint-crash.html`
- `fast/table/recalc-section-first-body-crash-main.html`
- `fast/table/min-max-width-preferred-size.html`
- `fast/table/022.html`
- `fast/table/percent-height-content-in-fixed-height-border-box-sized-cell-with-padding.html`
- `fast/table/cell-change-baseline-then-border.html`
- `fast/table/table-rowspan-table-height-and-row-precent-height-too-large.html`
- `fast/table/last-cell-of-rowspan-overlapping-colspan-cell.html`
- `fast/table/table-caption-moved-crash.html`
- `fast/table/row-height-recalc2.html`
- `fast/table/table-split-positioned-object-crash.html`
- `fast/table/percent-widths-stretch-vertical.html`
- `fast/table/border-changes.html`
- `fast/table/012.html`
- `fast/table/table-with-border-radius.html`
- `fast/table/anonymous-table-no-baseline-align.html`
- `fast/table/015.html`
- `fast/table/percent-height-content-in-fixed-height-content-box-sized-cell.html`
- `fast/table/table-rowspan-row-height-less-than-content-height.html`
- `fast/table/fixed-table-non-cell-in-row.html`
- `fast/table/table-insert-before-non-anonymous-block.html`
- `fast/table/backgr_simple-table-cell-collapsed-border.html`
- `fast/table/table-row-before-child-in-block.html`
- `fast/table/table-parts-in-inline.html`
- `fast/table/cell-in-row-before-misnested-text-crash.xhtml`
- `fast/table/background-gradient-border-collapsed.html`
- `fast/table/table-caption-not-removed-crash.html`
- `fast/table/tr-min-content-crash.html`
- `fast/table/rules-attr-dynchange2.html`
- `fast/table/column-in-inline.html`
- `fast/table/036.html`
- `fast/table/resize-table-width-using-col-colgroup-span.html`
- `fast/table/backgr_position-table-row-collapsed-border.html`
- `fast/table/crash-splitColumn-2.html`
- `fast/table/backgr_simple-table.html`
- `fast/table/vertical-align-baseline.html`
- `fast/table/spanOverlapRepaint.html`
- `fast/table/multiple-captions-crash4.html`
- `fast/table/quirks-mode-ignore-display-inline-table.html`
- `fast/table/cell-height-min-intrinsic.html`
- `fast/table/incomplete-table-in-fragment-2.html`
- `fast/table/table-in-table-percent-width-collapsing-border.html`
- `fast/table/table-row-split2.html`
- `fast/table/backgr_simple-table-column-group.html`
- `fast/table/row-in-inline-block.html`
- `fast/table/backgr_position-table-column-group-collapsed-border.html`
- `fast/table/change-tbody-border-width.html`
- `fast/table/fixed-table-with-small-percent-width.html`
- `fast/table/resize-table-row.html`
- `fast/table/row-box-shadow.html`
- `fast/table/percent-height-overflow-scroll-content-in-cell.html`
- `fast/table/css-table-max-height.html`
- `fast/table/split-table-section-before-anonymous-block-crash.html`
- `fast/table/hittest-tablecell-right-edge.html`
- `fast/table/table-overflow-crash.html`
- `fast/table/table-before-child-in-table.html`
- `fast/table/scale-nested-percent-width-cols.html`
- `fast/table/empty-cells-spread.html`
- `fast/table/percent-height-content-in-fixed-height-cell.html`
- `fast/table/table-create-tbody-multiple-tbody.html`
- `fast/table/caption-encloses-overhanging-float.html`
- `fast/table/multiple-captions-crash3.html`
- `fast/table/032.html`
- `fast/table/027-vertical.html`
- `fast/table/percent-height-border-box-content-in-cell-2.html`
- `fast/table/colspan-with-all-percent-cells.html`
- `fast/table/percent-height-content-in-fixed-height-border-box-sized-cell.html`
- `fast/table/row-in-tbody-before-misnested-text-crash-css.html`
- `fast/table/self-painting-row-box-shadow.html`
- `fast/table/multiple-percent-height-rows.html`
- `fast/table/correct-baseline-after-style-change.html`
- `fast/table/table-cell-before-after-content-around-table-block.html`
- `fast/table/table-cell-after-child-in-table.html`
- `fast/table/wide-column.html`
- `fast/table/table-split2.html`
- `fast/table/split-anonymous-crash.html`
- `fast/table/cell-intrinsic-height.html`
- `fast/table/assert-autotablelayout-maxlogicalwidth.html`
- `fast/table/min-width-css-block-table.html`
- `fast/table/backgr_position-table-row.html`
- `fast/table/backgr_border-table-column-collapsed-border.html`
- `fast/table/layout-section-when-table-height-changes-2.html`
- `fast/table/switch-table-layout-multiple-section.html`
- `fast/table/border-recalc.html`
- `fast/table/table-columns-blocks-calc-crash.html`
- `fast/table/table-row-before-after-content-around-block.html`
- `fast/table/table-anonymous-block-destroy-crash.html`
- `fast/table/th-text-align.html`
- `fast/table/quirks-mode-percent-height.html`
- `fast/table/height-percent-test-vertical.html`
- `fast/table/fixed-granular-cols.html`
- `fast/table/table-captions-child-visible-crash.html`
- `fast/table/vertical-align-baseline-readjust.html`
- `fast/table/backgr_position-table-row-group.html`
- `fast/table/auto-100-percent-width.html`
- `fast/table/dynamic-caption-add-remove-before-child.xhtml`
- `fast/table/caption-in-inline.html`
- `fast/table/fixed-table-with-percent-width-inside-auto-table.html`
- `fast/table/dynamic-caption-add-before-child.xhtml`
- `fast/table/crash-clearSelection-collapsed-borders.html`
- `fast/table/change-row-border-width.html`
- `fast/table/table-in-table-percent-width.html`
- `fast/table/before-child-non-table-section-add-table-crash.html`
- `fast/table/form-in-tbody-before-misnested-text-crash.xhtml`
- `fast/table/table-cell-split.html`
- `fast/table/table-rowspan-crash-with-huge-pedding-value.html`
- `fast/table/fixed-nested.html`
- `fast/table/crash-empty-section-fixed-layout-calcArray.html`
- `fast/table/remove-cell-with-border-box.html`
- `fast/table/table-rowspan-cell-override-logical-content-height-reset-issue.html`
- `fast/table/colspan-with-empty-cells-needing-extra-width.html`
- `fast/table/009.html`
- `fast/table/003.html`
- `fast/table/table-colgroup-present-after-table-row.html`
- `fast/table/table-section-split-with-after-content.html`
- `fast/table/table-before-child-style-update.html`
- `fast/table/canvas-column-in-column-group.html`
- `fast/table/css-table-width.html`
- `fast/table/hittest-tablecell-bottom-edge.html`
- `fast/table/percent-height-content-in-fixed-height-cell-and-fixed-height-from-row.html`
- `fast/table/030.html`
- `fast/table/percent-height-content-in-percent-height-cell-and-percent-height-table.html`
- `fast/table/growCellForImageQuirk.html`
- `fast/table/table-style-not-updated.html`
- `fast/table/backgr_border-table-cell.html`
- `fast/table/colgroup-relative.html`
- `fast/table/table-rowspan-height-less-than-one-percent.html`
- `fast/table/rowspan-paint-order-vertical.html`
- `fast/table/backgr_position-table-column.html`
- `fast/table/display-as-inline.html`
- `fast/table/switch-table-layout-invalidated-section-pointer.html`
- `fast/table/bad-replaced-sizing-preferred-logical-widths.html`
- `fast/table/001.html`
- `fast/table/crash-bad-child-table-continuation.html`
- `fast/table/table-ltr-section-rtl.html`
- `fast/table/percent-widths-stretch.html`
- `fast/table/023.html`
- `fast/table/backgr_simple-table-column.html`
- `fast/table/table-with-content-width-exceeding-max-width.html`
- `fast/table/padding-height-and-override-height.html`
- `fast/table/cell-pref-width-invalidation.html`
- `fast/table/auto-with-percent-height-vertical.html`
- `fast/table/min-width-css-inline-table.html`
- `fast/table/hittest-tablecell-with-borders-right-edge.html`
- `fast/table/resize-table-binding-cell.html`
- `fast/table/row-in-tbody-before-misnested-text-crash.xhtml`
- `fast/table/percent-height-overflow-auto-content-in-cell.html`
- `fast/table/internal-center-ua-only.html`
- `fast/table/table-row-after-child-in-block.html`
- `fast/table/relative-position-offsets.html`
- `fast/table/crash-anonymous-table-computeLogicalWidth.html`
- `fast/table/percent-height-replaced-content-in-cell.html`
- `fast/table/backgr_position-table-cell-collapsed-border.html`
- `fast/table/013.html`
- `fast/table/table-cell-before-after-content-around-table-row.html`
- `fast/table/percent-height-inside-anonymous-cell.html`
- `fast/table/021.html`
- `fast/table/table-display-types-strict.html`
- `fast/table/backgr_border-table-column-group.html`
- `fast/table/backgr_simple-table-column-collapsed-border.html`
- `fast/table/remove-anonymous-row.html`
- `fast/table/cell-in-row-before-misnested-text-crash-css.html`
- `fast/table/table-continuation-outline-paint-crash.html`
- `fast/table/cell-width-auto.html`

</details>

## Performance

**Passed**: blink_perf.css -0.2% overall (slowest story ChangeStyleSingleNthChildSelector_html_1 13.6%); blink_perf.layout -0% overall (slowest story latin_ebook_resize_html_1 3.8%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

Ran 2026-12-31 14:54 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 192.4 minutes.

Corrected afterwards: One of its side measurements is 0 ms in nearly every sample, and one stray reading made it look many times slower. Such measurements now count by the time they add.

286 stories: 284 passed, 2 slower.

### Didn't pass or didn't run

- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::updateStyle)`: **slower** (13.6%). More than 10% slower with the feature on.
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::recalcStyle)`: **slower** (13.6%). More than 10% slower with the feature on.

<details markdown="1"><summary>284 passed</summary>

- `blink_perf.css/AtScopeAncestor_html_1 (AtScopeAncestor)` (-0.5%)
- `blink_perf.css/AtScopeInsertion_html_1 (AtScopeInsertion)` (-0.3%)
- `blink_perf.css/AtScope_html_1 (AtScope)` (0.3%)
- `blink_perf.css/AttributeDescendantSelector_html_1 (AttributeDescendantSelector)` (0.1%)
- `blink_perf.css/BigContainerQuery_html_1 (BigContainerQuery)` (0.2%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (ChangeStyleChildClassSelector)` (-1.4%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::recalcStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (ChangeStyleChildElementSelectors)` (-0.4%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::updateStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::recalcStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleCSSVariableRecalc_html_1 (ChangeStyleCSSVariableRecalc)` (-0.1%)
- `blink_perf.css/ChangeStyleCustomPropertyDeclaration_html_1 (ChangeStyleCustomPropertyDeclaration)` (0%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (ChangeStyleElementSelector)` (0%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::updateStyle)` (0.3%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (ChangeStyleGrandChildElementSelector)` (0.5%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::updateStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::recalcStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (ChangeStyleMultipleClassSelector)` (-0.4%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::updateStyle)` (0.8%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::recalcStyle)` (0.8%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector)` (-0.6%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::updateStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::recalcStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (ChangeStyleNestedPseudoSelector)` (3.3%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::updateStyle)` (1.1%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::recalcStyle)` (0.8%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::rebuildLayoutTree)` (-1.5%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (ChangeStyleNewRuleInExistingStylesheet)` (-0.4%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (Document::updateStyle)` (-5%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (ChangeStylePairOfNthChildSelector)` (-1.4%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::updateStyle)` (-3%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::recalcStyle)` (-3.5%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (ChangeStylePartialAttributeMatchingSelector)` (-0.5%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (ChangeStyleQualifiedDataAttributeSelector)` (-1.3%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0.6%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-0.6%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleQualifiedDataAttributeWithValueSelector)` (-0.8%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (-0.1%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (-0.1%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (ChangeStyleShallowTree)` (-0.3%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::updateStyle)` (0%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::recalcStyle)` (-0.6%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (ChangeStyleSingleClassSelector)` (-2.6%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::updateStyle)` (-1%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::recalcStyle)` (-1%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (ChangeStyleSingleNthChildSelector)` (3.2%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (ChangeStyleSinglePseudoSelector)` (-1.4%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::updateStyle)` (-2.4%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::recalcStyle)` (-1.8%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::rebuildLayoutTree)` (-5%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (ChangeStyleUniversalSelector)` (0.9%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::updateStyle)` (0.9%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::recalcStyle)` (0.9%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (ChangeStyleUnqualifiedDataAttributeSelector)` (0.9%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0.1%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleUnqualifiedDataAttributeWithValueSelector)` (1.7%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (0.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (0.7%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (ChangeStyleUnrelatedAttributeSelector)` (-0.4%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::updateStyle)` (1.4%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::recalcStyle)` (1.6%)
- `blink_perf.css/ClassDescendantSelector_html_1 (ClassDescendantSelector)` (-0.2%)
- `blink_perf.css/ClassInvalidation_html_1 (ClassInvalidation)` (-0.2%)
- `blink_perf.css/CSSCountersCreate_html_1 (CSSCountersCreate)` (0.3%)
- `blink_perf.css/CSSCountersReversedCreate1_html_1 (CSSCountersReversedCreate1)` (-0.1%)
- `blink_perf.css/CSSCountersReversedCreate2_html_1 (CSSCountersReversedCreate2)` (0.2%)
- `blink_perf.css/CSSCountersReversedCreate3_html_1 (CSSCountersReversedCreate3)` (-0.1%)
- `blink_perf.css/CSSLogicalDirection_html_1 (CSSLogicalDirection)` (-0.2%)
- `blink_perf.css/CSSPropertySetterGetterMethods_html_1 (CSSPropertySetterGetterMethods)` (0.5%)
- `blink_perf.css/CSSPropertySetterGetter_html_1 (CSSPropertySetterGetter)` (0%)
- `blink_perf.css/CSSPropertyUpdateValue_html_1 (CSSPropertyUpdateValue)` (-0.2%)
- `blink_perf.css/CSSQuotesCreate_html_1 (CSSQuotesCreate)` (-0.1%)
- `blink_perf.css/CustomPropertiesCascade_html_1 (CustomPropertiesCascade)` (0.3%)
- `blink_perf.css/CustomPropertiesDependency_html_1 (CustomPropertiesDependency)` (0%)
- `blink_perf.css/CustomPropertiesIdenticalSets_html_1 (CustomPropertiesIdenticalSets)` (-0%)
- `blink_perf.css/CustomPropertiesLargeRootSet_html_1 (CustomPropertiesLargeRootSet)` (-0%)
- `blink_perf.css/CustomPropertiesNonRootInheritance_html_1 (CustomPropertiesNonRootInheritance)` (0.9%)
- `blink_perf.css/CustomPropertiesPendingSubstitution_html_1 (CustomPropertiesPendingSubstitution)` (-0.1%)
- `blink_perf.css/CustomPropertiesRootInheritance_html_1 (CustomPropertiesRootInheritance)` (0.2%)
- `blink_perf.css/CustomPropertiesVarAlias_html_1 (CustomPropertiesVarAlias)` (-0.3%)
- `blink_perf.css/ExplicitInheritance_html_1 (ExplicitInheritance)` (-0%)
- `blink_perf.css/FocusUpdate_html_1 (FocusUpdate)` (0%)
- `blink_perf.css/HasDescendantInAncestorPositionInvalidation_html_1 (HasDescendantInAncestorPositionInvalidation)` (-0.1%)
- `blink_perf.css/HasDescendantInvalidationAllSubjects_html_1 (HasDescendantInvalidationAllSubjects)` (-0.3%)
- `blink_perf.css/HasDescendantInvalidationMultipleSubjects_html_1 (HasDescendantInvalidationMultipleSubjects)` (0.2%)
- `blink_perf.css/HasDescendantInvalidationWith1NonMatchingHasRule_html_1 (HasDescendantInvalidationWith1NonMatchingHasRule)` (0.3%)
- `blink_perf.css/HasDescendantInvalidationWithMultipleNonMatchingHasRules_html_1 (HasDescendantInvalidationWithMultipleNonMatchingHasRules)` (0.5%)
- `blink_perf.css/HasDescendantInvalidationWithoutNonMatchingHasRule_html_1 (HasDescendantInvalidationWithoutNonMatchingHasRule)` (-0.2%)
- `blink_perf.css/HasDescendantInvalidation_html_1 (HasDescendantInvalidation)` (0.2%)
- `blink_perf.css/HasInvalidationFiltering_html_1 (HasInvalidationFiltering)` (-0.1%)
- `blink_perf.css/HasSiblingDescendantInvalidationAllSubjects_html_1 (HasSiblingDescendantInvalidationAllSubjects)` (0.1%)
- `blink_perf.css/HasSiblingDescendantInvalidation_html_1 (HasSiblingDescendantInvalidation)` (0.3%)
- `blink_perf.css/HasSiblingInvalidationAllSubjects_html_1 (HasSiblingInvalidationAllSubjects)` (-0.3%)
- `blink_perf.css/HasSiblingInvalidation_html_1 (HasSiblingInvalidation)` (0.2%)
- `blink_perf.css/HighlightInheritanceRecalc_html_1 (HighlightInheritanceRecalc)` (-0.4%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (HighlightInheritanceSelected)` (-0.1%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::updateStyle)` (-0.6%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::recalcStyle)` (-0.6%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (LocalFrameView::RunPaintLifecyclePhase)` (0.8%)
- `blink_perf.css/ImplicitAtScopeInsertion_html_1 (ImplicitAtScopeInsertion)` (0.2%)
- `blink_perf.css/ImplicitAtScopeMatching_html_1 (ImplicitAtScopeMatching)` (-0.5%)
- `blink_perf.css/ImplicitAtScope_html_1 (ImplicitAtScope)` (-19.3%)
- `blink_perf.css/ImplicitScopeShared_html_1 (ImplicitScopeShared)` (0.6%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (LoadBootstrapBlog)` (-0.2%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-7.9%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::updateStyle)` (-11.6%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::recalcStyle)` (-13%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::rebuildLayoutTree)` (5.7%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (LoadMaterializeStarterPage)` (0.5%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (CSSParserImpl::parseStyleSheet.parse)` (0.2%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::updateStyle)` (-0.8%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::recalcStyle)` (-1%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (LoadSemanticPageExample)` (-0.6%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.9%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::updateStyle)` (-0.1%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::recalcStyle)` (-0.4%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::rebuildLayoutTree)` (0%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (MixinInvalidationManyShadows)` (0%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetCollection::updateMixins)` (-0.2%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (-0.5%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-0.7%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (Document::recalcStyle)` (6.2%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (MixinInvalidationOneShadow)` (0.3%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetCollection::updateMixins)` (0.6%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (3.2%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (1%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (Document::recalcStyle)` (1%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (MixinUnrelatedStyleChange)` (-1.3%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (StyleSheetCollection::updateMixins)` (1.7%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (Document::recalcStyle)` (0.004 ms with it off, 0.042 ms on)
- `blink_perf.css/ModifySelectorText_html_1 (ModifySelectorText)` (0.1%)
- `blink_perf.css/NamedContainerLookup_html_1 (NamedContainerLookup)` (0.8%)
- `blink_perf.css/NestingIdentInvalidValue_html_1 (NestingIdentInvalidValue)` (1.3%)
- `blink_perf.css/NestingIdentKnownProperty_html_1 (NestingIdentKnownProperty)` (-0%)
- `blink_perf.css/NestingIdentLeadingBraces_html_1 (NestingIdentLeadingBraces)` (1.1%)
- `blink_perf.css/NestingIdentNonProperty_html_1 (NestingIdentNonProperty)` (-0.3%)
- `blink_perf.css/PseudoClassSelectors_html_1 (PseudoClassSelectors)` (-0.1%)
- `blink_perf.css/ScrollbarPseudoSelector_html_1 (ScrollbarPseudoSelector)` (1.1%)
- `blink_perf.css/SelectorCountScaling_html_1 (SelectorCountScaling)` (0%)
- `blink_perf.layout/abspos_html_1 (abspos)` (0.2%)
- `blink_perf.layout/add_remove_inline_floats_html_1 (add-remove-inline-floats)` (0.1%)
- `blink_perf.layout/anchor_large_html_1 (anchor-large)` (0.4%)
- `blink_perf.layout/anchor_scope_html_1 (anchor-scope)` (0.4%)
- `blink_perf.layout/animate_abspos_deep_html_1 (animate-abspos-deep)` (-1.4%)
- `blink_perf.layout/ArabicLineLayout_html_1 (ArabicLineLayout)` (-0.3%)
- `blink_perf.layout/attach_inlines_2_html_1 (attach-inlines-2)` (-0.4%)
- `blink_perf.layout/attach_inlines_html_1 (attach-inlines)` (0.2%)
- `blink_perf.layout/auto_grid_lots_of_data_html_1 (auto-grid-lots-of-data)` (-0%)
- `blink_perf.layout/auto_grid_lots_of_spanning_data_html_1 (auto-grid-lots-of-spanning-data)` (0.6%)
- `blink_perf.layout/chapter_reflow_html_1 (chapter-reflow)` (-0.1%)
- `blink_perf.layout/chapter_reflow_once_html_1 (chapter-reflow-once)` (0.8%)
- `blink_perf.layout/chapter_reflow_once_random_html_1 (chapter-reflow-once-random)` (0.4%)
- `blink_perf.layout/chapter_reflow_pre_html_1 (chapter-reflow-pre)` (0.4%)
- `blink_perf.layout/chapter_reflow_thrice_html_1 (chapter-reflow-thrice)` (0.2%)
- `blink_perf.layout/chapter_reflow_twice_html_1 (chapter-reflow-twice)` (-0.2%)
- `blink_perf.layout/character_fallback_html_1 (character_fallback)` (-0.8%)
- `blink_perf.layout/CJK_article_html_1 (CJK-article)` (1.4%)
- `blink_perf.layout/contain_content_style_change_html_1 (contain-content-style-change)` (-0.4%)
- `blink_perf.layout/css_contain_change_text_different_subtree_root_html_1 (css-contain-change-text-different-subtree-root)` (-0.5%)
- `blink_perf.layout/css_contain_change_text_html_1 (css-contain-change-text)` (-0.6%)
- `blink_perf.layout/css_contain_change_text_without_subtree_root_html_1 (css-contain-change-text-without-subtree-root)` (-0.9%)
- `blink_perf.layout/culled_inline_bounding_rects_html_1 (culled-inline-bounding-rects)` (-0.2%)
- `blink_perf.layout/culled_inline_hittest_html_1 (culled-inline-hittest)` (-2%)
- `blink_perf.layout/culled_inline_hittest_long_line_html_1 (culled-inline-hittest-long-line)` (0%)
- `blink_perf.layout/deeply_nested_grid_html_1 (deeply-nested-grid)` (-0.3%)
- `blink_perf.layout/editing_append_html_1 (editing_append)` (-0.5%)
- `blink_perf.layout/editing_append_single_line_html_1 (editing_append_single_line)` (-0.2%)
- `blink_perf.layout/editing_delete_html_1 (editing_delete)` (-0.3%)
- `blink_perf.layout/editing_insert_html_1 (editing_insert)` (0.4%)
- `blink_perf.layout/editing_prepend_html_1 (editing_prepend)` (0.9%)
- `blink_perf.layout/fit_content_change_available_size_blocks_html_1 (fit-content-change-available-size-blocks)` (0.3%)
- `blink_perf.layout/fit_content_change_available_size_text_html_1 (fit-content-change-available-size-text)` (0.6%)
- `blink_perf.layout/fixed_grid_lots_of_data_html_1 (fixed-grid-lots-of-data)` (-0.2%)
- `blink_perf.layout/fixed_grid_lots_of_stretched_data_html_1 (fixed-grid-lots-of-stretched-data)` (-0.2%)
- `blink_perf.layout/flexbox_column_nowrap_html_1 (flexbox-column-nowrap)` (0.4%)
- `blink_perf.layout/flexbox_column_wrap_html_1 (flexbox-column-wrap)` (-0%)
- `blink_perf.layout/flexbox_deeply_nested_column_flow_html_1 (flexbox-deeply-nested-column-flow)` (-0.5%)
- `blink_perf.layout/flexbox_deeply_nested_with_ortho_flow_html_1 (flexbox-deeply-nested-with-ortho-flow)` (0%)
- `blink_perf.layout/flexbox_hittest_html_1 (flexbox-hittest)` (-0%)
- `blink_perf.layout/flexbox_input_html_1 (flexbox-input)` (1.2%)
- `blink_perf.layout/flexbox_lots_of_data_html_1 (flexbox-lots-of-data)` (0.2%)
- `blink_perf.layout/flexbox_nested_rows_and_columns_auto_overflow_html_1 (flexbox-nested-rows-and-columns-auto-overflow)` (0.1%)
- `blink_perf.layout/flexbox_row_nowrap_html_1 (flexbox-row-nowrap)` (0.3%)
- `blink_perf.layout/flexbox_row_stretch_height_definite_html_1 (flexbox-row-stretch-height-definite)` (0.1%)
- `blink_perf.layout/flexbox_row_stretch_height_indefinite_html_1 (flexbox-row-stretch-height-indefinite)` (0.2%)
- `blink_perf.layout/flexbox_row_wrap_html_1 (flexbox-row-wrap)` (0%)
- `blink_perf.layout/flexbox_with_list_item_html_1 (flexbox_with_list_item)` (0.4%)
- `blink_perf.layout/flexbox_with_stretch_layout_html_1 (flexbox-with-stretch-layout)` (1.2%)
- `blink_perf.layout/floats_100_100_html_1 (floats_100_100)` (1.3%)
- `blink_perf.layout/floats_100_100_nested_html_1 (floats_100_100_nested)` (0.6%)
- `blink_perf.layout/floats_10_1000_html_1 (floats_10_1000)` (-0.2%)
- `blink_perf.layout/floats_20_100_html_1 (floats_20_100)` (-0.1%)
- `blink_perf.layout/floats_20_100_nested_html_1 (floats_20_100_nested)` (-0.9%)
- `blink_perf.layout/floats_2_100_html_1 (floats_2_100)` (-0.7%)
- `blink_perf.layout/floats_2_100_nested_html_1 (floats_2_100_nested)` (-0.7%)
- `blink_perf.layout/floats_50_100_html_1 (floats_50_100)` (-0.1%)
- `blink_perf.layout/floats_50_100_nested_html_1 (floats_50_100_nested)` (-0.2%)
- `blink_perf.layout/floats_show_hide_html_1 (floats_show_hide)` (-0.5%)
- `blink_perf.layout/gap_decorations_fixed_grid_lots_of_data_html_1 (gap-decorations-fixed-grid-lots-of-data)` (-0.4%)
- `blink_perf.layout/gap_decorations_flexbox_lots_of_data_html_1 (gap-decorations-flexbox-lots-of-data)` (-0.7%)
- `blink_perf.layout/gap_decorations_grid_lanes_auto_placement_html_1 (gap-decorations-grid-lanes-auto-placement)` (1.2%)
- `blink_perf.layout/gap_decorations_grid_lanes_dense_packing_html_1 (gap-decorations-grid-lanes-dense-packing)` (-0.2%)
- `blink_perf.layout/gap_decorations_grid_lanes_spanning_items_html_1 (gap-decorations-grid-lanes-spanning-items)` (2.1%)
- `blink_perf.layout/gap_decorations_multicol_lots_of_columns_html_1 (gap-decorations-multicol-lots-of-columns)` (-0.1%)
- `blink_perf.layout/grid_lanes_auto_placement_html_1 (grid-lanes-auto-placement)` (0.5%)
- `blink_perf.layout/grid_lanes_dense_packing_html_1 (grid-lanes-dense-packing)` (0.1%)
- `blink_perf.layout/grid_lanes_fill_reverse_stacking_axis_alignment_html_1 (grid-lanes-fill-reverse-stacking-axis-alignment)` (0.1%)
- `blink_perf.layout/grid_lanes_intrinsic_track_sizing_html_1 (grid-lanes-intrinsic-track-sizing)` (-0.1%)
- `blink_perf.layout/grid_lanes_spanning_items_html_1 (grid-lanes-spanning-items)` (0.3%)
- `blink_perf.layout/grid_lanes_stacking_axis_alignment_alternating_lane_openings_html_1 (grid-lanes-stacking-axis-alignment-alternating-lane-openings)` (0.5%)
- `blink_perf.layout/grid_lanes_track_reverse_html_1 (grid-lanes-track-reverse)` (-3%)
- `blink_perf.layout/grid_lanes_with_block_constraints_dependence_html_1 (grid-lanes-with-block-constraints-dependence)` (-0.9%)
- `blink_perf.layout/grid_nested_baseline_html_1 (grid-nested-baseline)` (0.3%)
- `blink_perf.layout/grid_subgridded_to_grid_lanes_html_1 (grid-subgridded-to-grid-lanes)` (0%)
- `blink_perf.layout/grid_with_block_constraints_dependence_html_1 (grid-with-block-constraints-dependence)` (-0.3%)
- `blink_perf.layout/hindi_line_layout_html_1 (hindi-line-layout)` (-0.3%)
- `blink_perf.layout/hittest_block_children_html_1 (hittest-block-children)` (-0.7%)
- `blink_perf.layout/hittest_nested_inline_blocks_listbased_html_1 (hittest-nested-inline-blocks-listbased)` (0.2%)
- `blink_perf.layout/japanese_kokoro_insert_html_1 (japanese-kokoro-insert)` (-0.6%)
- `blink_perf.layout/large_grid_html_1 (large-grid)` (0.3%)
- `blink_perf.layout/large_spanning_grid_item_html_1 (large-spanning-grid-item)` (-0.2%)
- `blink_perf.layout/large_table_with_collapsed_borders_and_colspans_html_1 (large-table-with-collapsed-borders-and-colspans)` (-0.1%)
- `blink_perf.layout/large_table_with_collapsed_borders_and_colspans_wider_than_table_html_1 (large-table-with-collapsed-borders-and-colspans-wider-than-table)` (-1.1%)
- `blink_perf.layout/large_table_with_collapsed_borders_and_no_colspans_html_1 (large-table-with-collapsed-borders-and-no-colspans)` (0%)
- `blink_perf.layout/latin_ebook_french_html_1 (latin-ebook-french)` (0.4%)
- `blink_perf.layout/latin_ebook_html_1 (latin-ebook)` (-0.2%)
- `blink_perf.layout/latin_ebook_resize_html_1 (latin-ebook-resize)` (3.8%)
- `blink_perf.layout/layers_overlap_2d_html_1 (layers_overlap_2d)` (0.2%)
- `blink_perf.layout/layers_overlap_3d_html_1 (layers_overlap_3d)` (0.7%)
- `blink_perf.layout/layer_overhead_html_1 (layer-overhead)` (0.1%)
- `blink_perf.layout/line_layout_fit_content_break_word_html_1 (line-layout-fit-content-break-word)` (-0.6%)
- `blink_perf.layout/line_layout_html_1 (line-layout)` (-0.6%)
- `blink_perf.layout/line_layout_line_height_html_1 (line-layout-line-height)` (-0.5%)
- `blink_perf.layout/line_layout_repeat_append_html_1 (line-layout-repeat-append)` (-0.5%)
- `blink_perf.layout/line_layout_repeat_append_select_html_1 (line-layout-repeat-append-select)` (-1%)
- `blink_perf.layout/long_line_nowrap_collapse_html_1 (long-line-nowrap-collapse)` (-0.8%)
- `blink_perf.layout/long_line_nowrap_html_1 (long-line-nowrap)` (-0.6%)
- `blink_perf.layout/long_line_nowrap_spans_collapse_html_1 (long-line-nowrap-spans-collapse)` (0.3%)
- `blink_perf.layout/many_block_children_auto_inline_size_html_1 (many-block-children-auto-inline-size)` (-0.2%)
- `blink_perf.layout/many_block_children_fixed_inline_size_html_1 (many-block-children-fixed-inline-size)` (-0.1%)
- `blink_perf.layout/many_block_children_rebuild_box_tree_html_1 (many-block-children-rebuild-box-tree)` (0.1%)
- `blink_perf.layout/multicol_balance_forced_breaks_html_1 (multicol_balance-forced-breaks)` (-0.1%)
- `blink_perf.layout/multicol_balance_list_items_with_tall_marker_html_1 (multicol_balance-list-items-with-tall-marker)` (0.4%)
- `blink_perf.layout/multicol_balance_tables_with_break_inside_avoidance_html_1 (multicol_balance-tables-with-break-inside-avoidance)` (-0.6%)
- `blink_perf.layout/multicol_balance_tall_break_avoid_block_html_1 (multicol_balance-tall-break-avoid-block)` (0.4%)
- `blink_perf.layout/multicol_balance_tall_break_avoid_flex_html_1 (multicol_balance-tall-break-avoid-flex)` (-0%)
- `blink_perf.layout/multicol_balance_tall_unbreakable_with_short_sibling_html_1 (multicol_balance-tall-unbreakable-with-short-sibling)` (-0.5%)
- `blink_perf.layout/multicol_deeply_nested_tables_2_html_1 (multicol_deeply-nested-tables-2)` (-0.4%)
- `blink_perf.layout/multicol_deeply_nested_tables_html_1 (multicol_deeply-nested-tables)` (-2.3%)
- `blink_perf.layout/multicol_fixed_height_with_spanner_and_nested_tables_html_1 (multicol_fixed-height-with-spanner-and-nested-tables)` (0%)
- `blink_perf.layout/multicol_large_inline_formatting_context_html_1 (multicol_large-inline-formatting-context)` (-0.2%)
- `blink_perf.layout/multicol_lots_of_small_nested_unbreakable_blocks_autofill_html_1 (multicol_lots-of-small-nested-unbreakable-blocks-autofill)` (0.1%)
- `blink_perf.layout/multicol_lots_of_small_unbreakable_blocks_autofill_html_1 (multicol_lots-of-small-unbreakable-blocks-autofill)` (-0.1%)
- `blink_perf.layout/multicol_lots_of_small_unbreakable_blocks_balanced_html_1 (multicol_lots-of-small-unbreakable-blocks-balanced)` (0.6%)
- `blink_perf.layout/multicol_lots_of_text_autofill_html_1 (multicol_lots-of-text-autofill)` (0.3%)
- `blink_perf.layout/multicol_lots_of_text_balanced_html_1 (multicol_lots-of-text-balanced)` (0.4%)
- `blink_perf.layout/multicol_lots_of_text_balanced_orphans_widows_html_1 (multicol_lots-of-text-balanced-orphans-widows)` (0.1%)
- `blink_perf.layout/multicol_nested_forced_breaks_html_1 (multicol_nested-forced-breaks)` (0%)
- `blink_perf.layout/multicol_tall_content_short_columns_html_1 (multicol_tall-content-short-columns)` (-1.2%)
- `blink_perf.layout/multicol_tall_content_short_columns_realistic_html_1 (multicol_tall-content-short-columns-realistic)` (-0.2%)
- `blink_perf.layout/nested_blocks_with_percent_height_and_max_height_html_1 (nested-blocks-with-percent-height-and-max-height)` (-0.2%)
- `blink_perf.layout/nested_grid_html_1 (nested-grid)` (-0.2%)
- `blink_perf.layout/nested_grid_lots_of_tracks_html_1 (nested-grid-lots-of-tracks)` (0%)
- `blink_perf.layout/nested_percent_height_tables_html_1 (nested-percent-height-tables)` (-0.3%)
- `blink_perf.layout/nested_subgrid_html_1 (nested-subgrid)` (0.1%)
- `blink_perf.layout/nested_tables_with_overflow_auto_html_1 (nested-tables-with-overflow-auto)` (0.3%)
- `blink_perf.layout/relpos_inline_hittest_html_1 (relpos-inline-hittest)` (0.2%)
- `blink_perf.layout/ruby_html_1 (ruby)` (0.2%)
- `blink_perf.layout/Shapes_MultipleShapes_html_1 (Shapes_MultipleShapes)` (-0.3%)
- `blink_perf.layout/SimpleTextPathLineLayout_html_1 (SimpleTextPathLineLayout)` (-0.9%)
- `blink_perf.layout/subtree_detaching_html_1 (subtree-detaching)` (-0.1%)
- `blink_perf.layout/subtree_layout_scrollable_area_html_1 (subtree-layout-scrollable-area)` (0.4%)
- `blink_perf.layout/text_wrap_balance_html_1 (text-wrap-balance)` (0.3%)
- `blink_perf.layout/vertical_japanese_kokoro_insert_html_1 (vertical-japanese-kokoro-insert)` (0.4%)
- `blink_perf.layout/word_break_break_all_html_1 (word-break-break-all)` (-0%)
- `blink_perf.layout/word_break_break_word_html_1 (word-break-break-word)` (0.9%)
- `blink_perf.layout/word_wrap_break_word_html_1 (word-wrap-break-word)` (0%)

</details>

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

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
