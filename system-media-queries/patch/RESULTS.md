# System media queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 10 tests ran as expected, 1 didn't: New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/system-media-queries`.

Ran 2026-12-18 05:42 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

17 tests: 10 passed, 6 skipped, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a capture paints the paint-only properties of rules under screen-capture: active, and nothing else changes
    assert_true: the capture shows the painted style, rgb(1, 0, 243) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/window-focus/window-focus-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/network-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>10 passed</summary>

- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `wpt_internal/system-media-queries/window-focus/window-focus.html`
- `wpt_internal/system-media-queries/keyboard/keyboard.html`
- `wpt_internal/system-media-queries/network/network.html`
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `wpt_internal/system-media-queries/edge-cases.html`
- `wpt_internal/system-media-queries/platform/platform.https.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`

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

- No new IPC and no new parsing of binary data.
- Media feature values are matched against fixed keyword lists.
- The iframe allow attribute is split with WTF::String (bounds-checked), and the Accept-Language tag goes to ICU's Locale::forLanguageTag, which accepts untrusted input.
- Cross-origin: window-focus in a frame that isn't allowed reads only that frame's own document.hasFocus(); the allow check reads only in-process frame owners and otherwise needs same-origin, so out-of-process cross-origin frames get the restricted value.
- form-factor uses the real ch-ua-form-factors policy.
- Focus and online changes call Document::MediaQueryAffectingValueChanged on active documents only; it marks style dirty and queues MediaQueryList change events asynchronously, so no script runs during style or layout.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform.https.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/support/report-policy.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `webexposed/feature-policy-features-expected.txt`: Added window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `virtual/remote-client-data-json-policy/webexposed/feature-policy-features-expected.txt`: Added window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `wpt_internal/isolated-permissions-policy/permissions_policy.https.html`: Added 'window-focus-state', 'keyboard-state', 'virtual-keyboard-state' and 'accessibility-preferences' to non_isolated_policies.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/support/helpers.js`: The frame URL '../../../support/evaluate-frame.html', which is resolved against the test page's location, changed to '../support/evaluate-frame.html', with the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/support/helpers.js`: The frame URL '../../../support/evaluate-frame.html', which is resolved against the test page's location, changed to '../support/evaluate-frame.html', with the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/REQUIREMENTS.md`: The link ../../../support/delayed-delivery.js changed to ../support/delayed-delivery.js, with the script copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`: Script src ../../../support/ and the frame URL '../../../support/evaluate-frame.html' changed to ../support/, with the helpers and the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
