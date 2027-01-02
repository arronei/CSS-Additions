# Native picker size patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 43/43 proposal tests; web_tests: All 5 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/native-picker-size`.

Ran 2027-01-01 23:15 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.2 minutes.

9 tests: 8 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/native-picker-size/picker-native-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>8 passed</summary>

- `native-picker-size/tests/picker-native-computed.html` (16/16 subtests)
- `native-picker-size/tests/picker-native-parsing.html` (20/20 subtests)
- `native-picker-size/tests/picker-native-rendering.html` (7/7 subtests)
- `wpt_internal/native-picker-size/picker-native-rendering.html`
- `wpt_internal/native-picker-size/picker-native-parsing.html`
- `wpt_internal/native-picker-size/picker-native-computed.html`
- `wpt_internal/native-picker-size/popup-width.html`
- `wpt_internal/native-picker-size/edge-cases.html`

</details>

## Memory safety

**Passed**: 301 tests ran as expected (282 passed, 19 didn't), 6 didn't: 4 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:15 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 5.8 minutes.

308 tests: 282 passed, 1 skipped, 2 unexpected pass, 19 expected failures, 4 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Clicking the select and dragging to an option selects the option and closes the picker.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -  assert_false: Select should be closed after picking an option. expected false got true
  -[FAIL] Picking an option that is not selected sets its dirtiness.
  -  assert_false: Select should be closed after picking an option. expected false got true
  +  assert_equals: expected &quot;two&quot; but got &quot;one&quot;</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Clicking the invoker button and dragging to an option should choose that option and close the picker.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +[FAIL] mouse: Releasing the pointer on an option positioned on top of the invoker button should not close the picker.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Hover still applies after picking an option hides the picker.
  -  assert_false: Picking an option should close the picker. expected false got true</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef40212efd0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-image.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed402211720 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed402213328 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-selection.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed402208028 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed40220ba68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed402205b70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-descendant-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ed4021355b0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-text-and-icon-clipping.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef402128138 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-not-first.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef402130988 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-position.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] popup menu position
  +  promise_test: Unhandled rejection with value: object &quot;TypeError: internals.pagePopupWindow.global.picker._fixWindowSize is not a function&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef402127928 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-hover-while-dragging.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] An option matches :hover while the pointer is dragged over it with the button held.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +[FAIL] Dragging out of the picker does not leave an element matching :hover.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef402130d60 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef402128758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-target-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef402123da0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-display.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7ef402123c58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-value-dynamic-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7afc0212b158 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-initial-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7afc02130da8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-coarse.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) ReferenceError: setPopupOpenCallback is not defined</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-first-child-button-change-after-rendering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `wpt_internal/native-picker-size/picker-native-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>282 passed</summary>

- `wpt_internal/native-picker-size/picker-native-computed.html`
- `wpt_internal/native-picker-size/edge-cases.html`
- `wpt_internal/native-picker-size/popup-width.html`
- `wpt_internal/native-picker-size/picker-native-parsing.html`
- `wpt_internal/native-picker-size/picker-native-rendering.html`
- `accessibility/role-attribute.html`
- `accessibility/native-select-activedescendant.html`
- `external/wpt/css/css-forms/radio-checkmark-animation.html`
- `external/wpt/css/css-forms/parsing/checkmark-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/picker-icon-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/picker-select-pseudo-element.html`
- `external/wpt/css/css-forms/input-checkbox-base-appearance-rendering.html`
- `external/wpt/css/css-forms/select-combobox-print.html`
- `external/wpt/css/css-forms/input-color-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-number-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/datetime-stacking-context.html`
- `external/wpt/css/css-forms/appearance-base-basic.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation.html`
- `external/wpt/css/css-forms/input-no-resizer.html`
- `external/wpt/css/css-forms/meter-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-text-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/textarea-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/progress-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-search-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-text-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/appearance-base-cursor.html`
- `external/wpt/css/css-forms/button-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/radio-checkmark-animation-002.html`
- `external/wpt/css/css-forms/input-file-base-appearance-computed.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation-002.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-arrow-scroll.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-tabindex-focus.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/closed-listbox-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-active-pseudo.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-hr-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-button-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-rl.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-type-to-search.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-insertion-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-picker-select-border.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-first-letter-first-line.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/all-revert-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-dialog-mode-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-dark-mode.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pagedown-pageup-alternative.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-starting-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-behaviors.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-font-inheriting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-active.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-ordering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-sizing-in-flex.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-ask-for-reset-base-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-selectedness-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-color-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-label-in-shadow-tree.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-overflow.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-highlight.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/placeholder-label-option-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-vertical-writing-mode-navigation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-adoption-agency.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-popover-open-invalid.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-user-modify.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-display.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-grid-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-writing-modes.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-animation-reopens.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-arrow-keys-picker-closed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selected-option-parser-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-hover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-move-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-keydown.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-display-block.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-inside-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list-wrapped-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-lr.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-mousemove-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/button-in-popover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-box-type.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-custom-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-invalid-nesting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-input-parsing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-and-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-toggle-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-multiple-new-content.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-open-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-anchor-regression.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-focus-change-for-hidden-options.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-cloned-option-is-not-an-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-timing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-switching-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-attribute-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-explicit-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-picker-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-form-ancestor-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-omits-scripts-frames-and-plugins.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-reactions.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-text.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-images.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-iterate-before-beginning.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-open-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-tabindex-order.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-arrow-keys.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-highlight-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/border-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-default-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-picker-light-dismiss.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-light-dismiss-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-accessibility-minimum-target-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-animations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-popover-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-computed-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup-detailed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-add-multiple-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-wrong-picker-argument.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-initial-focus-display-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-keydown-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mousedown-slot-mutation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-clipping.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/base-appearance-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-second-child-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-clone-timing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-hover-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-and-base-select.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-option-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-subtree-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-single-base-appearance-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/focus-ring-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-queued-update.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-text-only.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-interactive-element-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-focus-visible-with-mouse.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-value-selectedOption.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-movebefore.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-select-other-elements.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-hover-styles.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events-2.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-synthetic-events.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-span.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/uses-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-in-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-mixing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-options-id.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-list-box-pick.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-option-with-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-none.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-icon-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-font-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-backdrop.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-does-not-clone-omitted-subtrees.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mouse-behavior.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontentelement-attr.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent.html`
- `fast/forms/select-popup/popup-menu-nested-option.html`
- `fast/forms/select-popup/touch-disabled-option.html`
- `fast/forms/select-popup/popup-menu-appearance-text-align.html`
- `fast/forms/select-popup/popup-menu-size.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom110.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom.html`
- `fast/forms/select-popup/popup-menu-resize-after-open.html`
- `fast/forms/select-popup/popup-menu-appearance-tall.html`
- `fast/forms/select-popup/popup-menu-div-in-optgroup.html`
- `fast/forms/select-popup/popup-menu-appearance-single-option.html`
- `fast/forms/select-popup/popup-menu-nested-style.html`
- `fast/forms/select-popup/popup-menu-crash-on-close.html`
- `fast/forms/select-popup/popup-menu-crash-on-style-update.html`
- `fast/forms/select-popup/popup-menu-different-font-indentation.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-hover.html`
- `fast/forms/select-popup/popup-appearance-dark-mode-transparent.html`
- `fast/forms/select-popup/popup-menu-appearance-fractional-width.html`
- `fast/forms/select-popup/popup-menu-appearance.html`
- `fast/forms/select-popup/popup-menu-appearance-rtl.html`
- `fast/forms/select-popup/popup-menu-appearance-zero-font-size.html`
- `fast/forms/select-popup/popup-menu-accessibility-minimum-target-size.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-display-none.html`
- `fast/forms/select-popup/popup-menu-non-latin-update-from-element.html`
- `fast/forms/select-popup/popup-menu-open-partially-visible.html`
- `fast/forms/select-popup/keyboard-selection-should-not-dispatch-mouseup.html`
- `fast/forms/select-popup/popup-menu-multiline-title.html`
- `fast/forms/select-popup/popup-menu-crash-on-cancel.html`
- `fast/forms/select-popup/popup-menu-appearance-size-changed.html`
- `fast/forms/select-popup/popup-menu-closed-dsf-change.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-hover.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-transform.html`
- `fast/forms/select-popup/popup-menu-event-order.html`
- `fast/forms/select-popup/popup-menu-appearance-many.html`
- `fast/forms/select-popup/popup-menu-appearance-styled.html`
- `fast/forms/select-popup/popup-menu-appearance-texttransform.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-rtl-default.html`
- `fast/forms/select-popup/popup-menu-appearance-minimum-font.html`
- `fast/forms/select-popup/popup-menu-move-after-open.html`
- `fast/forms/select-popup/popup-menu-mouse-operations.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom090.html`
- `fast/forms/select-popup/popup-menu-update-from-element.html`
- `fast/forms/select-popup/popup-menu-appearance-empty.html`
- `fast/forms/select-popup/popup-menu-ax.html`
- `fast/forms/select-popup/popup-menu-touch-operations.html`
- `fast/forms/select-popup/popup-menu-font-face.html`
- `fast/forms/select-popup/popup-menu-scrollbar-button-scrolls.html`
- `fast/forms/select-popup/popup-menu-appearance-long.html`
- `fast/forms/select-popup/popup-menu-key-operations.html`
- `fast/forms/select-popup/popup-menu-crash-on-select.html`

</details>

## Regressions

**Passed**: 296 tests ran as expected (277 passed, 19 didn't), 6 didn't: 4 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:15 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 2.1 minutes.

302 tests: 277 passed, 2 unexpected pass, 19 expected failures, 4 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Hover still applies after picking an option hides the picker.
  -  assert_false: Picking an option should close the picker. expected false got true</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -  assert_false: Select should be closed after picking an option. expected false got true
  -[FAIL] Picking an option that is not selected sets its dirtiness.
  -  assert_false: Select should be closed after picking an option. expected false got true
  +  assert_equals: expected &quot;two&quot; but got &quot;one&quot;</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Clicking the select and dragging to an option selects the option and closes the picker.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Clicking the invoker button and dragging to an option should choose that option and close the picker.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +[FAIL] mouse: Releasing the pointer on an option positioned on top of the invoker button should not close the picker.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select-popup/popup-menu-position.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] popup menu position
  +  promise_test: Unhandled rejection with value: object &quot;TypeError: internals.pagePopupWindow.global.picker._fixWindowSize is not a function&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-display.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x23dc02109aa0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-target-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x23dc0210a0c0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc02110718 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-not-first.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc02113780 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-descendant-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc02108b68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-hover-while-dragging.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] An option matches :hover while the pointer is dragged over it with the button held.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +[FAIL] Dragging out of the picker does not leave an element matching :hover.
  +  promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-text-and-icon-clipping.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x23dc021147b8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc0210b5c8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc02105b28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-selection.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc0210f1c8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc02107450 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-image.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc02103990 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc0210de30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-initial-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x24402107470 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-value-dynamic-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x24402110c98 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-coarse.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) ReferenceError: setPopupOpenCallback is not defined</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x13fc0210f148 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x23dc02be9e90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-first-child-button-change-after-rendering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).

<details markdown="1"><summary>277 passed</summary>

- `accessibility/role-attribute.html`
- `accessibility/native-select-activedescendant.html`
- `fast/forms/select-popup/popup-menu-scrollbar-button-scrolls.html`
- `fast/forms/select-popup/popup-menu-accessibility-minimum-target-size.html`
- `fast/forms/select-popup/popup-menu-appearance-many.html`
- `fast/forms/select-popup/popup-menu-different-font-indentation.html`
- `fast/forms/select-popup/popup-menu-update-from-element.html`
- `fast/forms/select-popup/popup-menu-appearance-fractional-width.html`
- `fast/forms/select-popup/popup-menu-nested-style.html`
- `fast/forms/select-popup/popup-menu-touch-operations.html`
- `fast/forms/select-popup/popup-menu-appearance-rtl.html`
- `fast/forms/select-popup/popup-menu-closed-dsf-change.html`
- `fast/forms/select-popup/popup-menu-non-latin-update-from-element.html`
- `fast/forms/select-popup/popup-menu-ax.html`
- `fast/forms/select-popup/popup-menu-appearance-transform.html`
- `fast/forms/select-popup/popup-menu-multiline-title.html`
- `fast/forms/select-popup/popup-menu-font-face.html`
- `fast/forms/select-popup/popup-menu-appearance.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom.html`
- `fast/forms/select-popup/popup-menu-crash-on-cancel.html`
- `fast/forms/select-popup/popup-menu-mouse-operations.html`
- `fast/forms/select-popup/popup-menu-crash-on-select.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom090.html`
- `fast/forms/select-popup/popup-appearance-dark-mode-transparent.html`
- `fast/forms/select-popup/popup-menu-resize-after-open.html`
- `fast/forms/select-popup/popup-menu-event-order.html`
- `fast/forms/select-popup/popup-menu-appearance-texttransform.html`
- `fast/forms/select-popup/popup-menu-appearance-text-align.html`
- `fast/forms/select-popup/popup-menu-appearance-size-changed.html`
- `fast/forms/select-popup/popup-menu-open-partially-visible.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom110.html`
- `fast/forms/select-popup/popup-menu-crash-on-close.html`
- `fast/forms/select-popup/popup-menu-appearance-rtl-default.html`
- `fast/forms/select-popup/popup-menu-nested-option.html`
- `fast/forms/select-popup/popup-menu-appearance-styled.html`
- `fast/forms/select-popup/touch-disabled-option.html`
- `fast/forms/select-popup/popup-menu-size.html`
- `fast/forms/select-popup/keyboard-selection-should-not-dispatch-mouseup.html`
- `fast/forms/select-popup/popup-menu-appearance-long.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-hover.html`
- `fast/forms/select-popup/popup-menu-appearance-empty.html`
- `fast/forms/select-popup/popup-menu-appearance-tall.html`
- `fast/forms/select-popup/popup-menu-appearance-single-option.html`
- `fast/forms/select-popup/popup-menu-appearance-minimum-font.html`
- `fast/forms/select-popup/popup-menu-appearance-zero-font-size.html`
- `fast/forms/select-popup/popup-menu-move-after-open.html`
- `fast/forms/select-popup/popup-menu-div-in-optgroup.html`
- `fast/forms/select-popup/popup-menu-crash-on-style-update.html`
- `fast/forms/select-popup/popup-menu-key-operations.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-hover.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/css-forms/parsing/checkmark-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/picker-select-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/picker-icon-pseudo-element.html`
- `external/wpt/css/css-forms/input-text-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/input-number-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation-002.html`
- `external/wpt/css/css-forms/input-text-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-color-base-appearance-rendering.html`
- `external/wpt/css/css-forms/progress-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/select-combobox-print.html`
- `external/wpt/css/css-forms/appearance-base-cursor.html`
- `external/wpt/css/css-forms/input-no-resizer.html`
- `external/wpt/css/css-forms/datetime-stacking-context.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation.html`
- `external/wpt/css/css-forms/button-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/textarea-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-search-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/radio-checkmark-animation-002.html`
- `external/wpt/css/css-forms/appearance-base-basic.html`
- `external/wpt/css/css-forms/input-file-base-appearance-computed.html`
- `external/wpt/css/css-forms/input-checkbox-base-appearance-rendering.html`
- `external/wpt/css/css-forms/meter-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/radio-checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/closed-listbox-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-tabindex-order.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-wrong-picker-argument.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-in-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-starting-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-span.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-rl.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-hover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-none.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-ask-for-reset-base-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-omits-scripts-frames-and-plugins.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-overflow.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-switching-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-interactive-element-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-picker-select-border.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-user-modify.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-default-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-option-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-single-base-appearance-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/all-revert-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-mixing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-queued-update.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-dialog-mode-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-lr.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-button-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-icon-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-adoption-agency.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-attribute-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-mousemove-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-value-selectedOption.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-and-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-popover-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-inside-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mousedown-slot-mutation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-ordering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-does-not-clone-omitted-subtrees.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-selectedness-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-images.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-open-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/placeholder-label-option-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontentelement-attr.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selected-option-parser-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-arrow-keys-picker-closed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-display-block.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-accessibility-minimum-target-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/focus-ring-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-type-to-search.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-clipping.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-invalid-nesting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-subtree-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-arrow-scroll.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-initial-focus-display-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-clone-timing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-light-dismiss-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-sizing-in-flex.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/button-in-popover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-tabindex-focus.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-timing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-writing-modes.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-input-parsing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-cloned-option-is-not-an-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-explicit-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-anchor-regression.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-focus-visible-with-mouse.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pagedown-pageup-alternative.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-hover-styles.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-text.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/base-appearance-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-arrow-keys.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-options-id.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mouse-behavior.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-focus-change-for-hidden-options.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-iterate-before-beginning.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-insertion-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list-wrapped-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-second-child-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-option-with-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-reactions.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-select-other-elements.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-vertical-writing-mode-navigation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/uses-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-custom-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-picker-light-dismiss.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-backdrop.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-animations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/border-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-hr-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-label-in-shadow-tree.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-highlight.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-picker-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events-2.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-keydown-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-list-box-pick.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-form-ancestor-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-open-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-popover-open-invalid.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-toggle-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-active.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-keydown.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-movebefore.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-move-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-add-multiple-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-highlight-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-box-type.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-grid-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-animation-reopens.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup-detailed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-computed-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-display.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-hover-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-behaviors.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-and-base-select.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-font-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-synthetic-events.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-dark-mode.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-color-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-multiple-new-content.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-active-pseudo.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-first-letter-first-line.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-font-inheriting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-text-only.html`

</details>

## Performance

**Passed**: blink_perf.css -0.1% overall (slowest story ChangeStyleElementSelector_html_1 7.2%); blink_perf.dom -0.1% overall (slowest story deep_tree_clonenode_html_1 3.5%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

Ran 2027-01-01 14:51 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), on Windows, in 122.6 minutes.

171 stories: 171 passed.

<details markdown="1"><summary>171 passed</summary>

- `blink_perf.css/AtScopeAncestor_html_1 (AtScopeAncestor)` (-0.2%)
- `blink_perf.css/AtScopeInsertion_html_1 (AtScopeInsertion)` (0.3%)
- `blink_perf.css/AtScope_html_1 (AtScope)` (-1.4%)
- `blink_perf.css/AttributeDescendantSelector_html_1 (AttributeDescendantSelector)` (-0.7%)
- `blink_perf.css/BigContainerQuery_html_1 (BigContainerQuery)` (-0.7%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (ChangeStyleChildClassSelector)` (0%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::updateStyle)` (-1%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::recalcStyle)` (-1.2%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (ChangeStyleChildElementSelectors)` (-0.4%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::updateStyle)` (0.5%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::recalcStyle)` (0.5%)
- `blink_perf.css/ChangeStyleCSSVariableRecalc_html_1 (ChangeStyleCSSVariableRecalc)` (-1.1%)
- `blink_perf.css/ChangeStyleCustomPropertyDeclaration_html_1 (ChangeStyleCustomPropertyDeclaration)` (-1%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (ChangeStyleElementSelector)` (0.8%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::updateStyle)` (7.2%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::recalcStyle)` (6.5%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (ChangeStyleGrandChildElementSelector)` (1.3%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::updateStyle)` (0.6%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::recalcStyle)` (0.6%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (ChangeStyleMultipleClassSelector)` (-0%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::updateStyle)` (-0.7%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::recalcStyle)` (-0.7%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector)` (0.6%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::updateStyle)` (-0.5%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::recalcStyle)` (-0.5%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (ChangeStyleNestedPseudoSelector)` (1.6%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::updateStyle)` (0.3%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::recalcStyle)` (1.5%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::rebuildLayoutTree)` (-7.1%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (ChangeStyleNewRuleInExistingStylesheet)` (0.1%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (Document::updateStyle)` (-2.9%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (ChangeStylePairOfNthChildSelector)` (3.1%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::updateStyle)` (1.7%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::recalcStyle)` (2.1%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (ChangeStylePartialAttributeMatchingSelector)` (-0%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::updateStyle)` (-11.2%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::recalcStyle)` (-10.7%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::rebuildLayoutTree)` (0.006 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (ChangeStyleQualifiedDataAttributeSelector)` (-0%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0.9%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-0.8%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::rebuildLayoutTree)` (0.006 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleQualifiedDataAttributeWithValueSelector)` (1.2%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::rebuildLayoutTree)` (0.006 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (ChangeStyleShallowTree)` (-0.4%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::updateStyle)` (0.6%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::recalcStyle)` (0.2%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (ChangeStyleSingleClassSelector)` (1.3%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::updateStyle)` (0.5%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::recalcStyle)` (0.4%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (ChangeStyleSingleNthChildSelector)` (0.8%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::updateStyle)` (0.6%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::recalcStyle)` (0.6%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (ChangeStyleSinglePseudoSelector)` (0.7%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::updateStyle)` (-1.6%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::recalcStyle)` (-0.9%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::rebuildLayoutTree)` (-9.1%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (ChangeStyleUniversalSelector)` (1.3%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::updateStyle)` (0.3%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (ChangeStyleUnqualifiedDataAttributeSelector)` (0.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-0.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleUnqualifiedDataAttributeWithValueSelector)` (-0.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (5.5%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (4.8%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.013 ms on)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (ChangeStyleUnrelatedAttributeSelector)` (0.4%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::updateStyle)` (-2.6%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::recalcStyle)` (-4.4%)
- `blink_perf.css/ClassDescendantSelector_html_1 (ClassDescendantSelector)` (0.1%)
- `blink_perf.css/ClassInvalidation_html_1 (ClassInvalidation)` (0.1%)
- `blink_perf.css/CSSCountersCreate_html_1 (CSSCountersCreate)` (-1.5%)
- `blink_perf.css/CSSCountersReversedCreate1_html_1 (CSSCountersReversedCreate1)` (-0.2%)
- `blink_perf.css/CSSCountersReversedCreate2_html_1 (CSSCountersReversedCreate2)` (-1%)
- `blink_perf.css/CSSCountersReversedCreate3_html_1 (CSSCountersReversedCreate3)` (-0.8%)
- `blink_perf.css/CSSLogicalDirection_html_1 (CSSLogicalDirection)` (-0.2%)
- `blink_perf.css/CSSPropertySetterGetterMethods_html_1 (CSSPropertySetterGetterMethods)` (-0.3%)
- `blink_perf.css/CSSPropertySetterGetter_html_1 (CSSPropertySetterGetter)` (-0.2%)
- `blink_perf.css/CSSPropertyUpdateValue_html_1 (CSSPropertyUpdateValue)` (-0.1%)
- `blink_perf.css/CSSQuotesCreate_html_1 (CSSQuotesCreate)` (0.6%)
- `blink_perf.css/CustomPropertiesCascade_html_1 (CustomPropertiesCascade)` (-0.3%)
- `blink_perf.css/CustomPropertiesDependency_html_1 (CustomPropertiesDependency)` (-0.5%)
- `blink_perf.css/CustomPropertiesIdenticalSets_html_1 (CustomPropertiesIdenticalSets)` (-1.4%)
- `blink_perf.css/CustomPropertiesLargeRootSet_html_1 (CustomPropertiesLargeRootSet)` (0.6%)
- `blink_perf.css/CustomPropertiesNonRootInheritance_html_1 (CustomPropertiesNonRootInheritance)` (1%)
- `blink_perf.css/CustomPropertiesPendingSubstitution_html_1 (CustomPropertiesPendingSubstitution)` (0.9%)
- `blink_perf.css/CustomPropertiesRootInheritance_html_1 (CustomPropertiesRootInheritance)` (-0.3%)
- `blink_perf.css/CustomPropertiesVarAlias_html_1 (CustomPropertiesVarAlias)` (-0.3%)
- `blink_perf.css/ExplicitInheritance_html_1 (ExplicitInheritance)` (-0.5%)
- `blink_perf.css/FocusUpdate_html_1 (FocusUpdate)` (-0.3%)
- `blink_perf.css/HasDescendantInAncestorPositionInvalidation_html_1 (HasDescendantInAncestorPositionInvalidation)` (0.5%)
- `blink_perf.css/HasDescendantInvalidationAllSubjects_html_1 (HasDescendantInvalidationAllSubjects)` (-0%)
- `blink_perf.css/HasDescendantInvalidationMultipleSubjects_html_1 (HasDescendantInvalidationMultipleSubjects)` (-0%)
- `blink_perf.css/HasDescendantInvalidationWith1NonMatchingHasRule_html_1 (HasDescendantInvalidationWith1NonMatchingHasRule)` (-0.7%)
- `blink_perf.css/HasDescendantInvalidationWithMultipleNonMatchingHasRules_html_1 (HasDescendantInvalidationWithMultipleNonMatchingHasRules)` (-0.4%)
- `blink_perf.css/HasDescendantInvalidationWithoutNonMatchingHasRule_html_1 (HasDescendantInvalidationWithoutNonMatchingHasRule)` (-0.9%)
- `blink_perf.css/HasDescendantInvalidation_html_1 (HasDescendantInvalidation)` (0.4%)
- `blink_perf.css/HasInvalidationFiltering_html_1 (HasInvalidationFiltering)` (-0.6%)
- `blink_perf.css/HasSiblingDescendantInvalidationAllSubjects_html_1 (HasSiblingDescendantInvalidationAllSubjects)` (-0.2%)
- `blink_perf.css/HasSiblingDescendantInvalidation_html_1 (HasSiblingDescendantInvalidation)` (-0.2%)
- `blink_perf.css/HasSiblingInvalidationAllSubjects_html_1 (HasSiblingInvalidationAllSubjects)` (-0.2%)
- `blink_perf.css/HasSiblingInvalidation_html_1 (HasSiblingInvalidation)` (-0.4%)
- `blink_perf.css/HighlightInheritanceRecalc_html_1 (HighlightInheritanceRecalc)` (-0.9%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (HighlightInheritanceSelected)` (0.2%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::updateStyle)` (1.4%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::recalcStyle)` (1.4%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (LocalFrameView::RunPaintLifecyclePhase)` (0.1%)
- `blink_perf.css/ImplicitAtScopeInsertion_html_1 (ImplicitAtScopeInsertion)` (0.6%)
- `blink_perf.css/ImplicitAtScopeMatching_html_1 (ImplicitAtScopeMatching)` (-16.6%)
- `blink_perf.css/ImplicitAtScope_html_1 (ImplicitAtScope)` (1.5%)
- `blink_perf.css/ImplicitScopeShared_html_1 (ImplicitScopeShared)` (-1.7%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (LoadBootstrapBlog)` (0.4%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (CSSParserImpl::parseStyleSheet.parse)` (6.5%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::updateStyle)` (2.3%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::recalcStyle)` (2.3%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::rebuildLayoutTree)` (5.1%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (LoadMaterializeStarterPage)` (-0%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.5%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::updateStyle)` (-0.1%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::recalcStyle)` (0.2%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (LoadSemanticPageExample)` (-0.2%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (CSSParserImpl::parseStyleSheet.parse)` (-0.7%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::updateStyle)` (3.1%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::recalcStyle)` (3.7%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::rebuildLayoutTree)` (0.5%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (MixinInvalidationManyShadows)` (-0.1%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetCollection::updateMixins)` (-0.5%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (-1.4%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-1.8%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (Document::recalcStyle)` (5.4%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (MixinInvalidationOneShadow)` (0.5%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetCollection::updateMixins)` (1.2%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (-0.2%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (0.9%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (Document::recalcStyle)` (1.9%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (MixinUnrelatedStyleChange)` (0.3%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (StyleSheetCollection::updateMixins)` (-0.9%)
- `blink_perf.css/ModifySelectorText_html_1 (ModifySelectorText)` (-0.1%)
- `blink_perf.css/NamedContainerLookup_html_1 (NamedContainerLookup)` (0%)
- `blink_perf.css/NestingIdentInvalidValue_html_1 (NestingIdentInvalidValue)` (0.4%)
- `blink_perf.css/NestingIdentKnownProperty_html_1 (NestingIdentKnownProperty)` (0%)
- `blink_perf.css/NestingIdentLeadingBraces_html_1 (NestingIdentLeadingBraces)` (-0.5%)
- `blink_perf.css/NestingIdentNonProperty_html_1 (NestingIdentNonProperty)` (0%)
- `blink_perf.css/PseudoClassSelectors_html_1 (PseudoClassSelectors)` (0.2%)
- `blink_perf.css/ScrollbarPseudoSelector_html_1 (ScrollbarPseudoSelector)` (1%)
- `blink_perf.css/SelectorCountScaling_html_1 (SelectorCountScaling)` (0.6%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (-0.2%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (0%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-0.5%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.2%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (3.5%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.2%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-0.3%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.1%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-1.8%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (-0.2%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-1%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.4%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (0%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (-0.5%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (0.1%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (-1%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (0.4%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.5%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, no cross-origin data, no new parsing of untrusted bytes in C++: the selector parser takes one more fixed identifier through the existing token stream.
- The new UA shadow element is owned by the shadow tree like the select's other UA elements, and InternalPopupMenu only reads it while writing the popup document (no stored raw pointers).
- Style is resolved synchronously in WriteDocument, which already runs with a clean layout tree; no script runs during it.
- The resolved sizes are doubles clamped to at least 0 and written as numbers into the popup's own script, and list_picker.js clamps the window to the available screen area (adjustWindowRect), so a page can't make the picker cover more than a long option already can.
- The popup page is the existing trusted chooser page.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
