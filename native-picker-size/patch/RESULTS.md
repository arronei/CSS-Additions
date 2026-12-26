# Native picker size patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 43/43 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 5 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/native-picker-size`.

Ran 2026-12-26 10:42 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

3 tests: 3 passed.

<details markdown="1"><summary>3 passed</summary>

- `native-picker-size/tests/picker-native-computed.html` (16/16 subtests)
- `native-picker-size/tests/picker-native-parsing.html` (20/20 subtests)
- `native-picker-size/tests/picker-native-rendering.html` (7/7 subtests)

</details>

## Memory safety

**Passed**: No memory errors and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 303 of 307 tests ran as expected; 4 didn't, and all of those also fail with every proposal feature off.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-26 14:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

4 tests: 4 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.

## Regressions

**Passed**: 459 tests ran as expected, 5 didn't: they do the same with every proposal feature off.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-26 10:42 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

5 tests: 5 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-drag-option.optional.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-picker-hover-after-picking.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-click-option-overlap.optional.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-pick-option-dirtiness.html`: **known failure** (FAIL). Also fails with every proposal feature off in this build, so no proposal caused it.
- `external/wpt/html/semantics/forms/the-select-element/customizable-select/select-base-appearance-ordering.html`: **known failure** (PASS). Passes unexpectedly, also with every proposal feature off, so no proposal caused it.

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
