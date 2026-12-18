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
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): 8 tests ran as expected, 3 didn't: New failures: wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html, wpt_internal/system-media-queries/edge-cases.html, wpt_internal/system-media-queries/regional-preferences/regional-preferences.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC and no new parsing of binary data. Media feature values are matched against fixed keyword lists. The iframe allow attribute is split with WTF::String (bounds-checked), and the Accept-Language tag goes to ICU's Locale::forLanguageTag, which accepts untrusted input. Cross-origin: window-focus in a frame that isn't allowed reads only that frame's own document.hasFocus(); the allow check reads only in-process frame owners and otherwise needs same-origin, so out-of-process cross-origin frames get the restricted value. form-factor uses the real ch-ua-form-factors policy. Focus and online changes call Document::MediaQueryAffectingValueChanged on active documents only; it marks style dirty and queues MediaQueryList change events asynchronously, so no script runs during style or layout. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the system media features from the system-media-queries umbrella: prefers-reduced-power (from the browser's battery saver setting), network (navigator.onLine, re-evaluated when online/offline fire), connection, window-focus (page focus and activation; document.hasFocus() in frames that aren't allowed window-focus-state; always active without script), screen-capture (protected: always the observable value none), keyboard (the platform default), virtual-keyboard, the five accessibility preferences (protected evaluation: always no-preference; prefers-bold-text only while Chromium's own PrefersBoldText is off), hour-cycle, measurement-system, temperature-unit and first-day-of-week (from ICU for Intl's default locale, or the first Accept-Language tag without script), platform (navigator.userAgentData.platform, else the User-Agent string) and form-factor (Sec-CH-UA-Form-Factors, or the coarse mobile/desktop form factor in frames not allowed ch-ua-form-factors). Each feature takes one keyword from its closed list; anything else is unknown. Values are stored as lowercase custom idents, so no CSS keywords are added. Gated on SystemMediaQueries, implied by CSSAdditions.

### Not implemented yet

- No painted style for protected media features (including the new `opacity`/`filter` on a stable paint group and the constant-work rule): rules under `(screen-capture: active)` or an accessibility preference never paint, and screen captures aren't detected, so `screen-capture-display-media.https.html` still fails its last assertion.
- No sharing choice or full evaluation for the accessibility preferences; they are always `no-preference`.
- No delayed change delivery (maximum delay, minimum interval) for prefers-reduced-power, connection, keyboard or the accessibility preferences.
- No reduced-exposure contexts and no user controls to turn features off.
- `connection` is always `unmetered`: the renderer doesn't know whether the OS reports the network as metered.
- `keyboard` is always the platform default (physical on desktop, none on Android and iOS); connected keyboards aren't detected.
- `virtual-keyboard` is always `hidden`; not wired to the on-screen keyboard.
- `form-factor` never reports `tv`; without UA client hint metadata it reports only the coarse form factor.
- `window-focus-state` isn't a real permissions policy feature (that needs services/network). The patch reads each local frame owner's `allow` attribute and otherwise applies a default 'self' allowlist; it ignores allowlist origins and treats out-of-process owners as having no `allow` attribute. `keyboard-state`, `virtual-keyboard-state` and `accessibility-preferences` aren't needed yet because their restricted values equal the values reported.
- Regional values are recomputed with ICU on each evaluation instead of being cached per document.
- Unverified by reading: ICU's `DateTimePatternGenerator::getDefaultHourCycle()` and `Calendar::getFirstDayOfWeek()` honoring the `hc`/`fw` keywords; the content_shell UA metadata having form factors (an empty list reports `other`, which the form-factor test would reject).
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

[`apply-patches.py`](../../tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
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
- `third_party/blink/renderer/core/frame/local_dom_window.cc`
- `third_party/blink/renderer/core/frame/settings.json5`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/network-change-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/network/network.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/platform/platform.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/power-saver/README.md`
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

Update: in documents without script the regional features now take the first tag of the same list navigator.languages uses, falling back to the platform's default language when there's no Accept-Language setting (content_shell has none), instead of `und-001`. The patch's edge-cases test no longer assumes a detached window's matchMedia() returns a list, and the display-media test's overlay lets test_driver's click through (harness fix, recorded in test_changes).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "system-media-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
