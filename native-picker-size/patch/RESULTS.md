# Native picker size patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

43/43 proposal tests; web_tests: 4 tests ran as expected, 1 didn't: New failures: wpt_internal/native-picker-size/popup-width.html

Ran 2026-12-25 00:49 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 0.5 minutes.

9 tests: 7 passed, 1 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/native-picker-size/popup-width.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with no rule of the page, a long option makes the picker wider than the select
    assert_greater_than: auto is the natural width, wider than the select for a long option expected a number greater than 200 but got 200
  [FAIL] with no rule of the page, a long list leaves room for its scroll bar
    assert_equals: auto is the natural width plus the scroll bar, so no option wraps expected 27 but got 84
  [FAIL] max-inline-size is a cap
    assert_equals: max-inline-size: 300px caps the natural width of a long option expected 300 but got 100
  [FAIL] the physical max-width is a cap too
    assert_equals: max-width is the picker&#39;s max-inline-size in a horizontal writing mode expected 120 but got 100
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/native-picker-size/picker-native-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>7 passed</summary>

- `native-picker-size/tests/picker-native-computed.html` (16/16 subtests)
- `native-picker-size/tests/picker-native-parsing.html` (20/20 subtests)
- `native-picker-size/tests/picker-native-rendering.html` (7/7 subtests)
- `wpt_internal/native-picker-size/edge-cases.html`
- `wpt_internal/native-picker-size/picker-native-computed.html`
- `wpt_internal/native-picker-size/picker-native-rendering.html`
- `wpt_internal/native-picker-size/picker-native-parsing.html`

</details>

### Memory safety: Not passed

282 tests ran as expected (262 passed, 20 didn't), 23 didn't: 21 of them also fail without the feature. New failures: wpt_internal/native-picker-size/popup-width.html Rechecked 2026-12-25: 15 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Ran 2026-12-25 00:49 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 7.8 minutes.

306 tests: 262 passed, 1 skipped, 1 unexpected pass, 20 expected failures, 6 known failures, 16 failed.

#### Didn't pass or didn't run

- `fast/forms/select-popup/popup-menu-appearance-empty.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC025A57D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-many.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022C2A90 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-resize-after-open.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS internals.pagePopupWindow.innerWidth is 100
  FAIL Popup wasn&#39;t resized.
  PASS successfullyParsed is true
  TEST COMPLETE
  o1
  o2</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-hover.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022D06D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-mouse-operations.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  FAIL picker.selectElement_.selectedOptions[0].label should be option20. Was option1.
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;0&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS internals.pagePopupWindow is not null
  PASS picker.selectElement_.value is &quot;0&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS clickEventCounter is 0
  PASS mouseupEventCounter is 0
  PASS internals.pagePopupWindow is null</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-hover.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022CC848 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-transform.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022CFEF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-single-option.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022D63E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-scrollbar-button-scrolls.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Scrollbar clicks in a popup must scroll
    assert_greater_than: expected a number greater than 0 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select-popup/popup-menu-move-after-open.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022D0380 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022D6BE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-rtl-default.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022CFAE0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-zoom.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022C6A78 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-tall.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC0210CAB0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/native-picker-size/popup-width.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with no rule of the page, a long option makes the picker wider than the select
    assert_greater_than: auto is the natural width, wider than the select for a long option expected a number greater than 200 but got 200
  [FAIL] with no rule of the page, a long list leaves room for its scroll bar
    assert_equals: auto is the natural width plus the scroll bar, so no option wraps expected 27 but got 84
  [FAIL] max-inline-size is a cap
    assert_equals: max-inline-size: 300px caps the natural width of a long option expected 300 but got 100
  [FAIL] the physical max-width is a cap too
    assert_equals: max-width is the picker&#39;s max-inline-size in a horizontal writing mode expected 120 but got 100
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-long.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022C9468 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Picking an option that is already selected sets its dirtiness.
    assert_equals: expected &quot;two&quot; but got &quot;one&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-texttransform.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402114090 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-zoom110.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC025AA6E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the select and dragging to an option selects the option and closes the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the invoker button and dragging to an option should choose that option and close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] mouse: Releasing the pointer on an option positioned on top of the invoker button should not close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210D9C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-initial-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02112BB8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-coarse.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) ReferenceError: setPopupOpenCallback is not defined</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-value-dynamic-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210CA20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-first-child-button-change-after-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103E78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-selection.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210C3D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-target-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402114570 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-descendant-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210CAF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402110110 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402114318 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-position.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] popup menu position
    promise_test: Unhandled rejection with value: object &quot;TypeError: internals.pagePopupWindow.global.picker._fixWindowSize is not a function&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402113CE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402107F30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-image.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021039C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-hover-while-dragging.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option matches :hover while the pointer is dragged over it with the button held.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] Dragging out of the picker does not leave an element matching :hover.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-text-and-icon-clipping.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022F0140 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-not-first.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4022F39D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402104048 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021109A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-display.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402114140 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `wpt_internal/native-picker-size/picker-native-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>262 passed</summary>

- `wpt_internal/native-picker-size/picker-native-computed.html`
- `wpt_internal/native-picker-size/edge-cases.html`
- `wpt_internal/native-picker-size/picker-native-parsing.html`
- `wpt_internal/native-picker-size/picker-native-rendering.html`
- `external/wpt/css/css-forms/parsing/picker-icon-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/checkmark-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/picker-select-pseudo-element.html`
- `external/wpt/css/css-forms/input-number-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/radio-checkmark-animation-002.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation-002.html`
- `external/wpt/css/css-forms/input-checkbox-base-appearance-rendering.html`
- `external/wpt/css/css-forms/radio-checkmark-animation.html`
- `external/wpt/css/css-forms/datetime-stacking-context.html`
- `external/wpt/css/css-forms/select-combobox-print.html`
- `external/wpt/css/css-forms/meter-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-text-base-appearance-rendering.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation.html`
- `external/wpt/css/css-forms/input-color-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-no-resizer.html`
- `external/wpt/css/css-forms/input-button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-text-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/textarea-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-file-base-appearance-computed.html`
- `external/wpt/css/css-forms/appearance-base-basic.html`
- `external/wpt/css/css-forms/button-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/appearance-base-cursor.html`
- `external/wpt/css/css-forms/input-search-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/progress-base-appearance-rendering.tentative.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-sizing-in-flex.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-interactive-element-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-animations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-arrow-keys.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-option-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-custom-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events-2.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/border-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-mousemove-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-popover-open-invalid.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-display.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-focus-visible-with-mouse.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-and-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-invalid-nesting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-ask-for-reset-base-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-button-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-picker-select-border.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-rl.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-behaviors.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-reactions.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-text.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-mixing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-text-only.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-focus-change-for-hidden-options.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-display-block.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-list-box-pick.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/placeholder-label-option-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-dark-mode.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-highlight-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-computed-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-open-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-font-inheriting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/base-appearance-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-option-with-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-attribute-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-picker-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-selectedness-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-none.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-form-ancestor-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-tabindex-focus.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mouse-behavior.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-light-dismiss-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-overflow.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-keydown.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-open-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-iterate-before-beginning.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-writing-modes.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-ordering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-options-id.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-keydown-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-hover-styles.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-second-child-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-animation-reopens.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-font-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-clone-timing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/all-revert-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list-wrapped-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-box-type.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-popover-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-initial-focus-display-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-move-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-default-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-subtree-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-explicit-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-images.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-color-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-anchor-regression.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mousedown-slot-mutation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-first-letter-first-line.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-value-selectedOption.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-synthetic-events.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-highlight.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-label-in-shadow-tree.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-span.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-hr-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-active-pseudo.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-hover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-adoption-agency.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-user-modify.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-add-multiple-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-picker-light-dismiss.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-vertical-writing-mode-navigation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup-detailed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-in-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-insertion-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-tabindex-order.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-input-parsing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-multiple-new-content.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-and-base-select.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-cloned-option-is-not-an-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-arrow-scroll.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-select-other-elements.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/button-in-popover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-dialog-mode-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-inside-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/uses-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-type-to-search.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-switching-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/closed-listbox-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-arrow-keys-picker-closed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-does-not-clone-omitted-subtrees.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-grid-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/focus-ring-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-queued-update.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-starting-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-movebefore.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-clipping.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pagedown-pageup-alternative.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-toggle-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-hover-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-omits-scripts-frames-and-plugins.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-lr.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-backdrop.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontentelement-attr.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selected-option-parser-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-active.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-timing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-single-base-appearance-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-wrong-picker-argument.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-icon-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-accessibility-minimum-target-size.html`
- `fast/forms/select-popup/popup-menu-nested-option.html`
- `fast/forms/select-popup/popup-menu-closed-dsf-change.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-display-none.html`
- `fast/forms/select-popup/popup-menu-font-face.html`
- `fast/forms/select-popup/popup-menu-crash-on-close.html`
- `fast/forms/select-popup/popup-menu-appearance-minimum-font.html`
- `fast/forms/select-popup/popup-menu-non-latin-update-from-element.html`
- `fast/forms/select-popup/keyboard-selection-should-not-dispatch-mouseup.html`
- `fast/forms/select-popup/popup-menu-ax.html`
- `fast/forms/select-popup/popup-menu-update-from-element.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-display-none.html`
- `fast/forms/select-popup/popup-menu-div-in-optgroup.html`
- `fast/forms/select-popup/popup-menu-accessibility-minimum-target-size.html`
- `fast/forms/select-popup/popup-menu-crash-on-select.html`
- `fast/forms/select-popup/popup-menu-open-partially-visible.html`
- `fast/forms/select-popup/popup-menu-appearance-rtl.html`
- `fast/forms/select-popup/popup-menu-touch-operations.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar.html`
- `fast/forms/select-popup/popup-menu-appearance-fractional-width.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-styled.html`
- `fast/forms/select-popup/popup-menu-appearance-text-align.html`
- `fast/forms/select-popup/popup-menu-nested-style.html`
- `fast/forms/select-popup/touch-disabled-option.html`
- `fast/forms/select-popup/popup-appearance-dark-mode-transparent.html`
- `fast/forms/select-popup/popup-menu-different-font-indentation.html`
- `fast/forms/select-popup/popup-menu-event-order.html`
- `fast/forms/select-popup/popup-menu-multiline-title.html`
- `fast/forms/select-popup/popup-menu-size.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom090.html`
- `fast/forms/select-popup/popup-menu-crash-on-style-update.html`
- `fast/forms/select-popup/popup-menu-appearance-zero-font-size.html`
- `fast/forms/select-popup/popup-menu-appearance-size-changed.html`
- `fast/forms/select-popup/popup-menu-key-operations.html`
- `fast/forms/select-popup/popup-menu-crash-on-cancel.html`

</details>

### Regressions: Not passed

278 tests ran as expected (258 passed, 20 didn't), 22 didn't: 21 of them also fail without the feature. Rechecked 2026-12-25: 15 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Ran 2026-12-25 00:49 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 3.7 minutes.

300 tests: 258 passed, 1 unexpected pass, 20 expected failures, 6 known failures, 15 failed.

#### Didn't pass or didn't run

- `fast/forms/select-popup/popup-menu-appearance-transform.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B4402450750 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-resize-after-open.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS internals.pagePopupWindow.innerWidth is 100
  FAIL Popup wasn&#39;t resized.
  PASS successfullyParsed is true
  TEST COMPLETE
  o1
  o2</pre>

  </details>
- `fast/forms/select-popup/popup-menu-mouse-operations.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  FAIL picker.selectElement_.selectedOptions[0].label should be option20. Was option1.
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;0&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS internals.pagePopupWindow is not null
  PASS picker.selectElement_.value is &quot;0&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS clickEventCounter is 0
  PASS mouseupEventCounter is 0
  PASS internals.pagePopupWindow is null</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000015B40266FCA0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-tall.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B4402111B90 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-hover.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B440210FCE8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-zoom.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B440210D698 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-hover.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B4402110308 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-empty.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B440210C130 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-single-option.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B440210C4D0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-many.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B4402442A30 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-rtl-default.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B440244BF08 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-move-after-open.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B4402452538 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-scrollbar-button-scrolls.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Scrollbar clicks in a popup must scroll
    assert_greater_than: expected a number greater than 0 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-long.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B44024493F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-texttransform.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000015B402107960 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-zoom110.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000015B40210E550 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the invoker button and dragging to an option should choose that option and close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] mouse: Releasing the pointer on an option positioned on top of the invoker button should not close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Picking an option that is already selected sets its dirtiness.
    assert_equals: expected &quot;two&quot; but got &quot;one&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the select and dragging to an option selects the option and closes the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-text-and-icon-clipping.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001D94022C4020 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-initial-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004A402112770 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CEC0210E1A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-target-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CEC02111DC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CEC02111308 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-first-child-button-change-after-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CEC0210C120 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CEC021035B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-selection.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CEC02103D40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-descendant-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000CEC02104950 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-coarse.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) ReferenceError: setPopupOpenCallback is not defined</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001D94022C35B0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-position.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] popup menu position
    promise_test: Unhandled rejection with value: object &quot;TypeError: internals.pagePopupWindow.global.picker._fixWindowSize is not a function&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001D94022C93F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001D94022C8170 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-hover-while-dragging.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option matches :hover while the pointer is dragged over it with the button held.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] Dragging out of the picker does not leave an element matching :hover.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-not-first.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001D94022CE170 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001D94022CBD38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-image.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001D94022C3978 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-display.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001D94022C7D28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-value-dynamic-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000004A4021128B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).

<details markdown="1"><summary>258 passed</summary>

- `external/wpt/css/css-forms/checkbox-checkmark-animation.html`
- `external/wpt/css/css-forms/button-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/parsing/picker-icon-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/picker-select-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/checkmark-pseudo-element.html`
- `external/wpt/css/css-forms/appearance-base-basic.html`
- `external/wpt/css/css-forms/select-combobox-print.html`
- `external/wpt/css/css-forms/textarea-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-color-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-checkbox-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-no-resizer.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation-002.html`
- `external/wpt/css/css-forms/appearance-base-cursor.html`
- `external/wpt/css/css-forms/progress-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-number-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/meter-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/radio-checkmark-animation.html`
- `external/wpt/css/css-forms/input-file-base-appearance-computed.html`
- `external/wpt/css/css-forms/input-text-base-appearance-rendering.html`
- `external/wpt/css/css-forms/datetime-stacking-context.html`
- `external/wpt/css/css-forms/input-text-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/input-button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/radio-checkmark-animation-002.html`
- `external/wpt/css/css-forms/input-search-base-appearance-rendering.tentative.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-vertical-writing-mode-navigation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-overflow.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-wrong-picker-argument.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-open-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-cloned-option-is-not-an-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-starting-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-options-id.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-light-dismiss-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-tabindex-focus.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-images.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-picker-light-dismiss.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/button-in-popover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-font-inheriting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-arrow-keys-picker-closed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-backdrop.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-anchor-regression.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-type-to-search.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-picker-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-open-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-custom-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-clipping.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-rl.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-second-child-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-in-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-computed-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-button-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-focus-visible-with-mouse.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-ask-for-reset-base-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-picker-select-border.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-synthetic-events.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-hr-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-tabindex-order.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-initial-focus-display-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-font-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-switching-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-list-box-pick.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-color-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-icon-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-highlight.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-behaviors.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-form-ancestor-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-active-pseudo.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mouse-behavior.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-and-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-arrow-scroll.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-clone-timing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-animation-reopens.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-iterate-before-beginning.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-focus-change-for-hidden-options.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-dialog-mode-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-grid-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-option-with-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-none.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selected-option-parser-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-mousemove-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-input-parsing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-highlight-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-insertion-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-value-selectedOption.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-explicit-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-hover-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-inside-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-text-only.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-first-letter-first-line.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-popover-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pagedown-pageup-alternative.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-hover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/uses-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-queued-update.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-interactive-element-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/all-revert-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-attribute-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-toggle-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-writing-modes.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-hover-styles.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-user-modify.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-sizing-in-flex.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-box-type.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-animations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-span.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-invalid-nesting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-mixing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-move-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-keydown-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-default-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-popover-open-invalid.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-movebefore.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mousedown-slot-mutation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/border-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-multiple-new-content.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-label-in-shadow-tree.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-and-base-select.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-subtree-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/base-appearance-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-single-base-appearance-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/focus-ring-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-select-other-elements.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-option-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-display.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events-2.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list-wrapped-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-display-block.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/placeholder-label-option-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-ordering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-text.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-add-multiple-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontentelement-attr.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/closed-listbox-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-lr.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-selectedness-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-does-not-clone-omitted-subtrees.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-reactions.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-timing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-arrow-keys.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-accessibility-minimum-target-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-keydown.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-adoption-agency.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-omits-scripts-frames-and-plugins.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-active.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-dark-mode.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup-detailed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-runs-once.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom090.html`
- `fast/forms/select-popup/popup-menu-crash-on-cancel.html`
- `fast/forms/select-popup/popup-menu-closed-dsf-change.html`
- `fast/forms/select-popup/popup-menu-key-operations.html`
- `fast/forms/select-popup/popup-menu-crash-on-select.html`
- `fast/forms/select-popup/popup-menu-nested-option.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-display-none.html`
- `fast/forms/select-popup/popup-menu-open-partially-visible.html`
- `fast/forms/select-popup/popup-menu-different-font-indentation.html`
- `fast/forms/select-popup/popup-menu-update-from-element.html`
- `fast/forms/select-popup/popup-menu-appearance-rtl.html`
- `fast/forms/select-popup/popup-menu-appearance-fractional-width.html`
- `fast/forms/select-popup/popup-menu-accessibility-minimum-target-size.html`
- `fast/forms/select-popup/popup-menu-crash-on-style-update.html`
- `fast/forms/select-popup/popup-menu-touch-operations.html`
- `fast/forms/select-popup/popup-menu-non-latin-update-from-element.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar.html`
- `fast/forms/select-popup/popup-menu-font-face.html`
- `fast/forms/select-popup/popup-menu-nested-style.html`
- `fast/forms/select-popup/popup-menu-div-in-optgroup.html`
- `fast/forms/select-popup/popup-menu-event-order.html`
- `fast/forms/select-popup/popup-menu-appearance-zero-font-size.html`
- `fast/forms/select-popup/popup-menu-ax.html`
- `fast/forms/select-popup/keyboard-selection-should-not-dispatch-mouseup.html`
- `fast/forms/select-popup/popup-menu-appearance-minimum-font.html`
- `fast/forms/select-popup/popup-menu-appearance-styled.html`
- `fast/forms/select-popup/popup-menu-multiline-title.html`
- `fast/forms/select-popup/popup-menu-appearance-text-align.html`
- `fast/forms/select-popup/touch-disabled-option.html`
- `fast/forms/select-popup/popup-menu-appearance-size-changed.html`
- `fast/forms/select-popup/popup-menu-crash-on-close.html`
- `fast/forms/select-popup/popup-appearance-dark-mode-transparent.html`
- `fast/forms/select-popup/popup-menu-size.html`

</details>

### Security review: Passed

- No new IPC, no cross-origin data, no new parsing of untrusted bytes in C++: the selector parser takes one more fixed identifier through the existing token stream.
- The new UA shadow element is owned by the shadow tree like the select's other UA elements, and InternalPopupMenu only reads it while writing the popup document (no stored raw pointers).
- Style is resolved synchronously in WriteDocument, which already runs with a clean layout tree; no script runs during it.
- The resolved sizes are doubles clamped to at least 0 and written as numbers into the popup's own script, and list_picker.js clamps the window to the available screen area (adjustWindowRect), so a page can't make the picker cover more than a long option already can.
- The popup page is the existing trusted chooser page.

Ran 2026-12-25 00:49 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: web_tests (the proposal's tests and the patch's own): All 3 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/native-picker-size`.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

4 tests: 3 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/native-picker-size/picker-native-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>3 passed</summary>

- `wpt_internal/native-picker-size/picker-native-parsing.html`
- `wpt_internal/native-picker-size/edge-cases.html`
- `wpt_internal/native-picker-size/picker-native-computed.html`

</details>

## Memory safety

**Not passed**: 276 tests ran as expected (256 passed, 20 didn't), 21 didn't: 20 of them also fail without the feature. Rechecked 2026-12-25: 15 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 8.6 minutes.

298 tests: 256 passed, 1 skipped, 1 unexpected pass, 20 expected failures, 5 known failures, 15 failed.

### Didn't pass or didn't run

- `fast/forms/select-popup/popup-menu-scrollbar-button-scrolls.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Scrollbar clicks in a popup must scroll
    assert_greater_than: expected a number greater than 0 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-long.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402109350 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-empty.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210EFD8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-mouse-operations.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  FAIL picker.selectElement_.selectedOptions[0].label should be option20. Was option1.
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;0&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS internals.pagePopupWindow is not null
  PASS picker.selectElement_.value is &quot;0&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS clickEventCounter is 0
  PASS mouseupEventCounter is 0
  PASS internals.pagePopupWindow is null</pre>

  </details>
- `fast/forms/select-popup/popup-menu-move-after-open.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210C2E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-hover.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021192F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-rtl-default.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402108E50 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-hover.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112860 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-transform.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021059D0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210C178 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-zoom.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402113C50 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-resize-after-open.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS internals.pagePopupWindow.innerWidth is 100
  FAIL Popup wasn&#39;t resized.
  PASS successfullyParsed is true
  TEST COMPLETE
  o1
  o2</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-tall.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40258C5E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-single-option.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402105A60 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-many.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402382960 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-zoom110.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112228 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-texttransform.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402585C50 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Picking an option that is already selected sets its dirtiness.
    assert_equals: expected &quot;two&quot; but got &quot;one&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the invoker button and dragging to an option should choose that option and close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] mouse: Releasing the pointer on an option positioned on top of the invoker button should not close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-target-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02107790 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-coarse.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) ReferenceError: setPopupOpenCallback is not defined</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02113510 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-first-child-button-change-after-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02103DD0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210FC88 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-position.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] popup menu position
    promise_test: Unhandled rejection with value: object &quot;TypeError: internals.pagePopupWindow.global.picker._fixWindowSize is not a function&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02110368 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210D320 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-descendant-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC022B4520 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021036D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-text-and-icon-clipping.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC022C3FC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC022C3550 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-display.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC022C7BD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-not-first.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC022C3DB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC022AD9A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-hover-while-dragging.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option matches :hover while the pointer is dragged over it with the button held.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] Dragging out of the picker does not leave an element matching :hover.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-selection.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC022C3CE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-timing.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A picker whose select stops having base appearance closes when the rendering is updated, not when style is computed.
    assert_true: Computing style should not close the picker. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-initial-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402107358 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-value-dynamic-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402112730 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `wpt_internal/native-picker-size/picker-native-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>256 passed</summary>

- `wpt_internal/native-picker-size/picker-native-computed.html`
- `wpt_internal/native-picker-size/picker-native-parsing.html`
- `wpt_internal/native-picker-size/edge-cases.html`
- `external/wpt/css/css-forms/parsing/picker-icon-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/checkmark-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/picker-select-pseudo-element.html`
- `external/wpt/css/css-forms/appearance-base-cursor.html`
- `external/wpt/css/css-forms/input-text-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/meter-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/textarea-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation.html`
- `external/wpt/css/css-forms/appearance-base-basic.html`
- `external/wpt/css/css-forms/select-combobox-print.html`
- `external/wpt/css/css-forms/input-color-base-appearance-rendering.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation-002.html`
- `external/wpt/css/css-forms/datetime-stacking-context.html`
- `external/wpt/css/css-forms/radio-checkmark-animation.html`
- `external/wpt/css/css-forms/radio-checkmark-animation-002.html`
- `external/wpt/css/css-forms/input-no-resizer.html`
- `external/wpt/css/css-forms/input-file-base-appearance-computed.html`
- `external/wpt/css/css-forms/progress-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-text-base-appearance-rendering.html`
- `external/wpt/css/css-forms/button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-number-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-search-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-checkbox-base-appearance-rendering.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/uses-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-span.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-movebefore.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-option-with-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-lr.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-light-dismiss-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-dialog-mode-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-images.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-label-in-shadow-tree.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-text-only.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-and-base-select.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/all-revert-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-keydown-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selected-option-parser-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mousedown-slot-mutation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/button-in-popover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-queued-update.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-active.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-subtree-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/placeholder-label-option-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-list-box-pick.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-interactive-element-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-user-modify.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-ask-for-reset-base-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-single-base-appearance-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-display-block.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-mixing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-tabindex-focus.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup-detailed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-default-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-in-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-tabindex-order.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-multiple-new-content.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-wrong-picker-argument.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-open-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/border-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-attribute-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-input-parsing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-first-letter-first-line.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-and-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-does-not-clone-omitted-subtrees.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-sizing-in-flex.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-box-type.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-inside-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-button-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-font-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/base-appearance-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-reactions.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-icon-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-accessibility-minimum-target-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-hover-styles.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-switching-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-picker-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-keydown.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-focus-visible-with-mouse.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-options-id.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-ordering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-selectedness-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-focus-change-for-hidden-options.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-select-other-elements.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-insertion-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-add-multiple-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-second-child-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-arrow-keys.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-picker-light-dismiss.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-omits-scripts-frames-and-plugins.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-option-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-toggle-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-explicit-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-backdrop.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-rl.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-highlight.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-mousemove-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-vertical-writing-mode-navigation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-overflow.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-anchor-regression.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-popover-open-invalid.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events-2.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-clipping.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/closed-listbox-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-grid-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-animation-reopens.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-highlight-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-initial-focus-display-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-arrow-scroll.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-open-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-popover-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-behaviors.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-cloned-option-is-not-an-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-move-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-type-to-search.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-starting-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-picker-select-border.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mouse-behavior.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-value-selectedOption.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/focus-ring-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-synthetic-events.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-form-ancestor-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-active-pseudo.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-animations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-font-inheriting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-iterate-before-beginning.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-text.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-hr-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-invalid-nesting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-none.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-writing-modes.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-dark-mode.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-hover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-display.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-computed-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-custom-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list-wrapped-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-color-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontentelement-attr.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-adoption-agency.html`
- `fast/forms/select-popup/popup-menu-appearance-styled.html`
- `fast/forms/select-popup/popup-menu-appearance-fractional-width.html`
- `fast/forms/select-popup/popup-menu-ax.html`
- `fast/forms/select-popup/popup-menu-event-order.html`
- `fast/forms/select-popup/popup-appearance-dark-mode-transparent.html`
- `fast/forms/select-popup/popup-menu-div-in-optgroup.html`
- `fast/forms/select-popup/popup-menu-size.html`
- `fast/forms/select-popup/touch-disabled-option.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-display-none.html`
- `fast/forms/select-popup/popup-menu-update-from-element.html`
- `fast/forms/select-popup/popup-menu-multiline-title.html`
- `fast/forms/select-popup/popup-menu-font-face.html`
- `fast/forms/select-popup/keyboard-selection-should-not-dispatch-mouseup.html`
- `fast/forms/select-popup/popup-menu-crash-on-select.html`
- `fast/forms/select-popup/popup-menu-appearance-minimum-font.html`
- `fast/forms/select-popup/popup-menu-appearance-text-align.html`
- `fast/forms/select-popup/popup-menu-different-font-indentation.html`
- `fast/forms/select-popup/popup-menu-crash-on-close.html`
- `fast/forms/select-popup/popup-menu-accessibility-minimum-target-size.html`
- `fast/forms/select-popup/popup-menu-nested-option.html`
- `fast/forms/select-popup/popup-menu-appearance-rtl.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-display-none.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar.html`
- `fast/forms/select-popup/popup-menu-crash-on-cancel.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom090.html`
- `fast/forms/select-popup/popup-menu-appearance-zero-font-size.html`
- `fast/forms/select-popup/popup-menu-crash-on-style-update.html`
- `fast/forms/select-popup/popup-menu-non-latin-update-from-element.html`
- `fast/forms/select-popup/popup-menu-appearance-size-changed.html`
- `fast/forms/select-popup/popup-menu-key-operations.html`
- `fast/forms/select-popup/popup-menu-touch-operations.html`
- `fast/forms/select-popup/popup-menu-open-partially-visible.html`
- `fast/forms/select-popup/popup-menu-closed-dsf-change.html`
- `fast/forms/select-popup/popup-menu-nested-style.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-display-none.html`

</details>

## Regressions

**Not passed**: 273 tests ran as expected (253 passed, 20 didn't), 21 didn't: 20 of them also fail without the feature. Rechecked 2026-12-25: 15 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 10.8 minutes.

294 tests: 253 passed, 1 unexpected pass, 20 expected failures, 5 known failures, 15 failed.

### Didn't pass or didn't run

- `fast/forms/select-popup/popup-menu-resize-after-open.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  PASS internals.pagePopupWindow.innerWidth is 100
  FAIL Popup wasn&#39;t resized.
  PASS successfullyParsed is true
  TEST COMPLETE
  o1
  o2</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-single-option.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C021059E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-many.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C02202900 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-zoom.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C02210130 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-move-after-open.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C02216610 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-long.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C022092D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-scrollbar-button-scrolls.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Scrollbar clicks in a popup must scroll
    assert_greater_than: expected a number greater than 0 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-transform.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C0220FD90 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-empty.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C0220D8C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-mouse-operations.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  FAIL picker.selectElement_.selectedOptions[0].label should be option20. Was option1.
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;0&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS picker.selectElement_.value is &quot;1&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS internals.pagePopupWindow is not null
  PASS picker.selectElement_.value is &quot;0&quot;
  PASS menuElement.value is &quot;bar&quot;
  PASS clickEventCounter is 0
  PASS mouseupEventCounter is 0
  PASS internals.pagePopupWindow is null</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C0220C260 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-tall.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C02206358 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-hover.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061740210B6E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-hover.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006174021171B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-rtl-default.html`: **failed** (FAIL FAIL FAIL FAIL). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C0210A9D8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-zoom110.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000061740210EF68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Picking an option that is already selected sets its dirtiness.
    assert_equals: expected &quot;two&quot; but got &quot;one&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Clicking the invoker button and dragging to an option should choose that option and close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] mouse: Releasing the pointer on an option positioned on top of the invoker button should not close the picker.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-texttransform.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000575C02205BD8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/forms/select-popup/popup-menu-appearance-coarse.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) ReferenceError: setPopupOpenCallback is not defined</pre>

  </details>
- `fast/forms/select-popup/popup-menu-position.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] popup menu position
    promise_test: Unhandled rejection with value: object &quot;TypeError: internals.pagePopupWindow.global.picker._fixWindowSize is not a function&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000748C02103690 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000748C02115E08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-initial-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000041D402110418 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-hover-while-dragging.optional.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] An option matches :hover while the pointer is dragged over it with the button held.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] Dragging out of the picker does not leave an element matching :hover.
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance-timing.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A picker whose select stops having base appearance closes when the rendering is updated, not when style is computed.
    assert_true: Computing style should not close the picker. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-optgroup-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000601402103508 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000060140210AE18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-text-and-icon-clipping.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006014021084F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-first-child-button-change-after-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000748C0230D9B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-display.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000060140210B230 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006014021103D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-auto-button-descendant-mutation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000748C02110420 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000748C02103508 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/standalone-option-no-shadow-tree-after-select.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000748C02107AA8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-target-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000748C02108498 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-not-first.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000748C0210C5C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-selection.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000060140210CB28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-forms/meter-base-appearance-custom-style-value-dynamic-rendering.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000041D402112838 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).

<details markdown="1"><summary>253 passed</summary>

- `external/wpt/css/css-forms/parsing/picker-icon-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/checkmark-pseudo-element.html`
- `external/wpt/css/css-forms/parsing/picker-select-pseudo-element.html`
- `external/wpt/css/css-forms/textarea-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-checkbox-base-appearance-rendering.html`
- `external/wpt/css/css-forms/meter-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/radio-checkmark-animation-002.html`
- `external/wpt/css/css-forms/select-combobox-print.html`
- `external/wpt/css/css-forms/appearance-base-basic.html`
- `external/wpt/css/css-forms/input-color-base-appearance-rendering.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation.html`
- `external/wpt/css/css-forms/input-file-base-appearance-computed.html`
- `external/wpt/css/css-forms/input-no-resizer.html`
- `external/wpt/css/css-forms/progress-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/checkbox-checkmark-animation-002.html`
- `external/wpt/css/css-forms/input-search-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-number-base-appearance-rendering.tentative.html`
- `external/wpt/css/css-forms/input-text-base-appearance-rendering.html`
- `external/wpt/css/css-forms/input-text-base-appearance-computed-style.html`
- `external/wpt/css/css-forms/button-base-appearance-rendering.html`
- `external/wpt/css/css-forms/radio-checkmark-animation.html`
- `external/wpt/css/css-forms/appearance-base-cursor.html`
- `external/wpt/css/css-forms/datetime-stacking-context.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-text-only.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-in-option-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/border-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-add-multiple-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-light-dismiss-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-starting-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-vertical-writing-mode-navigation.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-and-base-select.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-writing-modes.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-iterate-before-beginning.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-accessibility-minimum-target-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-active-pseudo.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-queued-update.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-label-in-shadow-tree.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-explicit-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-value-selectedOption.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-custom-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-box-type.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-popover-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-bottom-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-open-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-animations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-highlight.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-ask-for-reset-base-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-type-to-search.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-icon-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-mousemove-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-picker-light-dismiss.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-removed.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-highlight-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-color.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-grid-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-animation-002.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-multiple-keydown-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-selectedness-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-anchor-regression.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-behavior.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-input-parsing.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-keydown.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list-wrapped-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-rl.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-reactions.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-display.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-subtree-mutations.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-exit-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-before-after.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-button-behaviors.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-active.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-popover-open-invalid.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/switch-picker-appearance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-arrow-scroll.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-span.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-invalid-nesting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-attribute-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-custom-element-registry.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-multiple-new-content.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/button-in-popover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-select-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/base-appearance-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-base-toggle-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/focus-ring-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-cloned-option-is-not-an-option.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-second-child-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-wrong-picker-argument.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-writing-mode-vertical-lr.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-sizing-in-flex.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-text.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-restore.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-removal-script-runs-once.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-option-with-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-button-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-single-base-appearance-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-tabindex-focus.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-computed-style.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/uses-label-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-picker-select-border.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-tabindex-order.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-content-none.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-font-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-size.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-switching-invalidation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-default-button.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-option-insertion.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-legend-label-mutation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-first-letter-first-line.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-disabled-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/appearance-base-select-other-elements.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-list.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-inside-top-layer.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selected-option-parser-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-adoption-agency.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-parsing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mouse-behavior.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-disabled-optgroup-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-images.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-left-scroller.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-list-box-pick.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-button-after-option.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-font-inheriting.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-icon-open-state.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-options-id.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-initial-focus-display-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-fallback-top-right.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-movebefore.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/picker-icon-and-slotted.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/placeholder-label-option-wrapper.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-listitems-hr-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/checkmark-animation.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-parser-script-csp-strict-dynamic.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-mixing.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-nested.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-does-not-clone-omitted-subtrees.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/closed-listbox-rendering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-dark-mode.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-user-modify.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-interactive-element-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/nested-options.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-events-2.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-only-picker-opt-in.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-keyboard-focus-change-for-hidden-options.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-option-hover-styles.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-animation-reopens.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-hover.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-size-change.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-clipping.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-omits-scripts-frames-and-plugins.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-color-inheritance.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontent-insertion-removal.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-option-optgroup-client-rects.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-display-block.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-home-end-pagedown-pageup-detailed.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-focus-visible-with-mouse.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/selectedcontentelement-attr.tentative.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-appearance-optgroup-legend-and-label.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-synthetic-events.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-pseudo-backdrop.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/option-form-ancestor-select.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-optgroup-arrow-keys.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/all-revert-crash.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-ordering.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pseudo-open-move-remove.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-overflow.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-dialog-mode-focus.optional.html`
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-mousedown-slot-mutation.optional.html`
- `fast/forms/select-popup/popup-menu-touch-operations.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-display-none.html`
- `fast/forms/select-popup/popup-menu-different-font-indentation.html`
- `fast/forms/select-popup/popup-menu-appearance-minimum-font.html`
- `fast/forms/select-popup/popup-menu-appearance-zero-font-size.html`
- `fast/forms/select-popup/popup-menu-crash-on-select.html`
- `fast/forms/select-popup/popup-menu-appearance-fractional-width.html`
- `fast/forms/select-popup/popup-menu-closed-dsf-change.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-display-none.html`
- `fast/forms/select-popup/popup-menu-nested-style.html`
- `fast/forms/select-popup/popup-menu-update-from-element.html`
- `fast/forms/select-popup/touch-disabled-option.html`
- `fast/forms/select-popup/popup-menu-size.html`
- `fast/forms/select-popup/popup-appearance-dark-mode-transparent.html`
- `fast/forms/select-popup/popup-menu-crash-on-close.html`
- `fast/forms/select-popup/popup-menu-appearance-size-changed.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-display-none.html`
- `fast/forms/select-popup/keyboard-selection-should-not-dispatch-mouseup.html`
- `fast/forms/select-popup/popup-menu-non-latin-update-from-element.html`
- `fast/forms/select-popup/popup-menu-multiline-title.html`
- `fast/forms/select-popup/popup-menu-div-in-optgroup.html`
- `fast/forms/select-popup/popup-menu-font-face.html`
- `fast/forms/select-popup/popup-menu-appearance-styled.html`
- `fast/forms/select-popup/popup-menu-crash-on-cancel.html`
- `fast/forms/select-popup/popup-menu-appearance-rtl.html`
- `fast/forms/select-popup/popup-menu-appearance-custom-scrollbar.html`
- `fast/forms/select-popup/popup-menu-ax.html`
- `fast/forms/select-popup/popup-menu-crash-on-style-update.html`
- `fast/forms/select-popup/popup-menu-appearance-zoom090.html`
- `fast/forms/select-popup/popup-menu-accessibility-minimum-target-size.html`
- `fast/forms/select-popup/popup-menu-nested-option.html`
- `fast/forms/select-popup/popup-menu-appearance-text-align.html`
- `fast/forms/select-popup/popup-menu-open-partially-visible.html`
- `fast/forms/select-popup/popup-menu-event-order.html`
- `fast/forms/select-popup/popup-menu-key-operations.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, no cross-origin data, no new parsing of untrusted bytes in C++: the selector parser takes one more fixed identifier through the existing token stream.
- The new UA shadow element is owned by the shadow tree like the select's other UA elements, and InternalPopupMenu only reads it while writing the popup document (no stored raw pointers).
- Style is resolved synchronously in WriteDocument, which already runs with a clean layout tree; no script runs during it.
- The resolved sizes are doubles clamped to at least 0 and written as numbers into the popup's own script, and list_picker.js clamps the window to the available screen area (adjustWindowRect), so a page can't make the picker cover more than a long option already can.
- The popup page is the existing trusted chooser page.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
