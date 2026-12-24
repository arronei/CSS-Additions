# Try System media queries in Chromium

This folder holds a Chromium patch that implements [System media queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`system-media-queries.patch`](system-media-queries.patch) · <a href="system-media-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=system-media-queries), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `SystemMediaQueries` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): 10 tests ran as expected, 1 didn't: New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC and no new parsing of binary data. Media feature values are matched against fixed keyword lists. The iframe allow attribute is split with WTF::String (bounds-checked), and the Accept-Language tag goes to ICU's Locale::forLanguageTag, which accepts untrusted input. Cross-origin: window-focus in a frame that isn't allowed reads only that frame's own document.hasFocus(); the allow check reads only in-process frame owners and otherwise needs same-origin, so out-of-process cross-origin frames get the restricted value. form-factor uses the real ch-ua-form-factors policy. Focus and online changes call Document::MediaQueryAffectingValueChanged on active documents only; it marks style dirty and queues MediaQueryList change events asynchronously, so no script runs during style or layout. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the system media features from the system-media-queries umbrella: prefers-reduced-power (the OS battery saver on Android, or Chrome's Energy Saver, which follows the OS power saver mode by default), network (always equal to navigator.onLine, updated before the online or offline event fires), connection (metered while Save-Data is on and the browser is online), window-focus (page focus and activation; document.hasFocus() in frames that aren't allowed window-focus-state; always active without script), screen-capture (protected: always the observable value none), keyboard (the platform default), virtual-keyboard, the five accessibility preferences (protected evaluation: always no-preference; prefers-bold-text only while Chromium's own PrefersBoldText is off), hour-cycle, measurement-system, temperature-unit and first-day-of-week (from ICU for Intl's default locale, or the first Accept-Language tag without script), platform (navigator.userAgentData.platform, fixed when the document is created; unknown names such as FreeBSD are other) and form-factor (Sec-CH-UA-Form-Factors fixed at document creation, or the coarse value in insecure documents and in frames not allowed ch-ua-form-factors). prefers-reduced-power and connection reach the page through one shared delayed-delivery helper: a random delay of up to a minute, at most one change per 10 minutes after the first, and nothing while the page is hidden. Each feature takes one keyword from its closed list; anything else is unknown. Values are stored as lowercase custom idents, so no CSS keywords are added. Gated on SystemMediaQueries, implied by CSSAdditions.

### Not implemented yet

- No painted style for protected media features (including the new `opacity`/`filter` on a stable paint group and the constant-work rule): rules under `(screen-capture: active)` or an accessibility preference never paint, and screen captures aren't detected, so `screen-capture-display-media.https.html` still fails its last assertion.
- No sharing choice or full evaluation for the accessibility preferences; they are always `no-preference`.
- Delayed change delivery (one shared helper, `SystemMediaQueryDelivery`) covers prefers-reduced-power and connection only; keyboard and the accessibility preferences don't use it yet. A delivery restyles the document in the task that fires `visibilitychange`, but `MediaQueryList` change events fire at the next rendering update, as for any media change. Documents without a frame, and the preload scanner, use the actual value.
- User control is a switch only: `--enable-blink-features=SystemMediaQueriesHideConnection`, `SystemMediaQueriesHideFormFactor`, `SystemMediaQueriesHideReducedPower` and `SystemMediaQueriesAlwaysReducePower` (read at startup). No settings page and no per-site choice. No other reduced-exposure contexts (private windows, IP protection, script turned off for privacy): Blink doesn't know about them.
- `connection` is `metered` only when Save-Data is on, which Chrome sets from Android's Data Saver (an OS mode that asks apps to use less data); on desktop it is always `unmetered`. The OS's metered reports (Android's NOT_METERED capability, Apple's expensive and constrained paths, Windows' connection cost) reach the network service as `net::NetworkChangeNotifier::ConnectionCost`, but nothing passes them on to renderers (that needs content/ and services/ mojo changes, outside this checkout), and its fallback for an unknown cost guesses from the connection type, which the spec forbids. No browser setting marks the current network as metered.
- prefers-reduced-power sees the OS power-saving mode only through the browser: on Android the OS battery saver (`WebPreferences::battery_saver_enabled`), on desktop Chrome's Energy Saver, which follows the OS power saver mode by default (`kBatterySaverModeFollowsSystemPowerSaver`) but not after the user turns Energy Saver off. The renderer has no direct OS signal (`device.mojom.PowerMonitorClient` carries no power-saver state). content_shell has neither, so automated tests only see `no-preference`.
- `form-factor` reports `tv` only on Android TV (`base::android::device_info::is_tv()`); other television platforms aren't recognized.
- `keyboard` is always the platform default (physical on desktop, none on Android and iOS); connected keyboards aren't detected.
- `virtual-keyboard` is always `hidden`; not wired to the on-screen keyboard.
- `window-focus-state` isn't a real permissions policy feature (that needs services/network). The patch reads each local frame owner's `allow` attribute and otherwise applies a default 'self' allowlist; it ignores allowlist origins and treats out-of-process owners as having no `allow` attribute. `keyboard-state`, `virtual-keyboard-state` and `accessibility-preferences` aren't needed yet because their restricted values equal the values reported.
- Regional values are recomputed with ICU on each evaluation instead of being cached per document.
- Not shown by the automated tests: on a desktop machine the coarse form factor equals the full one (content_shell's hint is `["Desktop"]`), so the frame, Permissions-Policy header and insecure-context rules of form-factor pass whether or not they are applied; and no test changes the network, the power mode or the platform, so delayed delivery, the network timing and the platform's fixing at creation are checked only by the manual pages.
- Unverified by reading: ICU's `DateTimePatternGenerator::getDefaultHourCycle()` and `Calendar::getFirstDayOfWeek()` honoring the `hc`/`fw` keywords.
- Manual tests (privacy-protections, *-manual.html) are copied but not run.

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/system-media-queries 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/system-media-queries.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other CSS Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable CSS Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/core/css/DEPS`
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/media_feature_names.json5`
- `third_party/blink/renderer/core/css/media_query_evaluator.cc`
- `third_party/blink/renderer/core/css/media_query_exp.cc`
- `third_party/blink/renderer/core/css/parser/media_query_parser.cc`
- `third_party/blink/renderer/core/css/system_media_query.cc`
- `third_party/blink/renderer/core/css/system_media_query.h`
- `third_party/blink/renderer/core/css/system_media_query_delivery.cc`
- `third_party/blink/renderer/core/css/system_media_query_delivery.h`
- `third_party/blink/renderer/core/frame/local_dom_window.cc`
- `third_party/blink/renderer/core/frame/settings.json5`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/core/workers/worker_backing_thread.cc`
- `third_party/blink/renderer/platform/network/network_state_notifier.cc`
- `third_party/blink/renderer/platform/network/network_state_notifier.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html.sub.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/support/report.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/connection-change-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/network-change-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/network-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/network-frames.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/network-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/network.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/platform-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/platform-frames.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/platform-insecure-context.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/platform-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/platform.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/support/report.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/prefers-reduced-power-battery-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/support/marker.css`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/delayed-delivery.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/evaluate-frame.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/media-queries.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus.html`
- `tools/metrics/histograms/enums.xml`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable CSS Additions**, set it to Enabled, and restart. That one switch turns on every CSS Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=SystemMediaQueries
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](../polyfill/): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=SystemMediaQueries node tools/run-tests.mjs system-media-queries
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/system-media-queries/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=SystemMediaQueries wpt_internal/system-media-queries
```

## Changes since the last patch

Update for the new platform, form-factor, network and power-saver specs and tests, and the delayed change delivery rules. platform and form-factor are now fixed when the document is created (LocalDOMWindow::InstallNewDocument) instead of re-reading the UA metadata on each query; platform maps navigator.userAgentData.platform only, so "FreeBSD" and "Unknown" are `other` and the User-Agent string fallback is gone. form-factor: an insecure document has the coarse form factor; the coarse form factor is also `mobile` with a "Mobile" token in the User-Agent string; an empty hint is `other`, or `tv` alone on a television; Android TV adds `tv`; a parent's Permissions-Policy header that lists the frame's origin delegates ch-ua-form-factors without an `allow` attribute. network now changes with navigator.onLine: NetworkStateNotifier calls a new main-thread hook as soon as the online state changes, instead of waiting for the window's online/offline task. connection is `metered` while Save-Data (Android's Data Saver) is on and the browser is online, through delayed change delivery. prefers-reduced-power also follows Chrome's Energy Saver (which follows the OS power saver mode), through delayed change delivery. New shared helper SystemMediaQueryDelivery (system_media_query_delivery.{h,cc}): per-document delivered values, a random delay up to the maximum, the minimum interval (not for the first change, and a rerun after it gets a random delay), no delivery while hidden, delivery in the task that fires visibilitychange, and delivering cancels a pending delivery. User controls as switches: runtime features SystemMediaQueriesHideConnection, SystemMediaQueriesHideFormFactor, SystemMediaQueriesHideReducedPower and SystemMediaQueriesAlwaysReducePower (which also applies in reduced exposure). Tests: platform, form-factor, network and power-saver resynced from the proposal, with the shared support files (media-queries.js, delayed-delivery.js, evaluate-frame.html); edge-cases.html covers the user controls and fixing at creation.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "system-media-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
