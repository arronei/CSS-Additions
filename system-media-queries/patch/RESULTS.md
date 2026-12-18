# System media queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 8 tests ran as expected, 3 didn't: New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html, wpt_internal/system-media-queries/edge-cases.html, wpt_internal/system-media-queries/regional-preferences/regional-preferences.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/system-media-queries`.

Ran 2026-12-18 01:23 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

17 tests: 8 passed, 6 skipped, 3 failed.

### Didn't pass or didn't run

- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
    promise_test: Unhandled rejection with value: object "Error: element click intercepted error"
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/system-media-queries/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  [FAIL] removing a frame with pending system media queries is harmless
    promise_test: Unhandled rejection with value: object "TypeError: Cannot read properties of null (reading 'matches')"
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  ```text
  Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] in a document without script, the features follow the first Accept-Language tag
    assert_true: (measurement-system: ussystem) for en-US expected true got false
  Harness: the test ran to completion.
  ```
  </details>
- `wpt_internal/system-media-queries/window-focus/window-focus-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/network-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details><summary>8 passed</summary>

- `wpt_internal/system-media-queries/window-focus/window-focus.html`
- `wpt_internal/system-media-queries/keyboard/keyboard.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `wpt_internal/system-media-queries/network/network.html`
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `wpt_internal/system-media-queries/platform/platform.https.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`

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

**Passed**: No new IPC and no new parsing of binary data. Media feature values are matched against fixed keyword lists. The iframe allow attribute is split with WTF::String (bounds-checked), and the Accept-Language tag goes to ICU's Locale::forLanguageTag, which accepts untrusted input. Cross-origin: window-focus in a frame that isn't allowed reads only that frame's own document.hasFocus(); the allow check reads only in-process frame owners and otherwise needs same-origin, so out-of-process cross-origin frames get the restricted value. form-factor uses the real ch-ua-form-factors policy. Focus and online changes call Document::MediaQueryAffectingValueChanged on active documents only; it marks style dirty and queues MediaQueryList change events asynchronously, so no script runs during style or layout.

The patch writer's review against Chromium's security guidelines.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform.https.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/. Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`: Added pointer-events: none to #overlay. Harness bug: the fixed overlay covers the button that test_driver.bless() adds and clicks, so the click fails with 'element click intercepted' before the test starts. pointer-events doesn't affect any of the test's assertions (color, width, events, captured pixels).

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
