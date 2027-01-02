# Try System media queries in Chromium

This folder holds a Chromium patch that implements [System media queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`system-media-queries.patch`](system-media-queries.patch) · <a href="system-media-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=system-media-queries), with the changed files listed on the left |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 846 of 846 tests |
| Runtime flag | `SystemMediaQueries` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 846/846 proposal tests; web_tests: 62 tests ran as expected, 1 didn't: | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 2583 tests ran as expected, 115 didn't: 95 of them also fail without the feature. New failures: external/wpt/mediacapture-streams/MediaStreamTrack-transfer-to-shared-and-service-workers.https.html, external/wpt/intersection-observer/cross-origin-tall-iframe-rendering.sub.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 2521 tests ran as expected, 115 didn't: 95 of them also fail without the feature. Unsteady: external/wpt/intersection-observer/v2/content-visibility-changes.html, external/wpt/focus/focus-element-crash.html. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the system media features from the system-media-queries umbrella proposal, gated on `SystemMediaQueries`, implied by CSSAdditions.

**Common rules**

- Each feature takes one keyword from its closed list. Anything else is unknown.
- Values are stored as lowercase custom idents, so no CSS keywords are added.

**Power and network**

- `prefers-reduced-power` follows the OS battery saver on Android, or Chrome's Energy Saver, which follows the OS power saver mode by default.
- `network` always equals `navigator.onLine`, and is updated before the `online` or `offline` event fires.
- `connection` is `metered` while Save-Data is on and the browser is online.

**Window focus and screen capture**

- `window-focus` is the page's focus and activation, changed in every document of the page before the `focus` and `blur` events fire.
- It uses `document.hasFocus()` in documents that aren't allowed the `window-focus-state` permissions policy feature, whose default allowlist is `'self'` and which is fixed when the document is created. It is always `active` without script.
- `screen-capture` is protected: it always has the observable value `none`. While `getDisplayMedia()` or `chrome.tabCapture` captures the tab, its actual value is `active` in every document of the tab.

**Painted styles (protected evaluation)**

- The rules under a protected media feature are kept also when they don't match. For each element that they match, a second style is computed with the actual value, inherited from the parent's second style.
- Only the paint-only properties are taken from it: colors, outlines, shadows, text decorations, text fill and stroke, caret, `accent-color`, `scrollbar-color`, gradients in `background-image`, SVG paint, and `opacity` and `filter` on stable paint groups.
- Script, layout, hit testing, transitions, animations, events and performance entries only ever use the observable style.
- The second styles are computed, and their gradients and overflow prepared, whether or not a capture runs, so that a capture doesn't change how long the page takes.
- `opacity`, `filter` and `background-color` animations of an element that has a second style run on the main thread.

**Keyboards**

- `keyboard` is the platform default, with delayed change delivery: physical on desktop, and none on Android and iOS.
- It is also the platform default in documents that aren't allowed the new `keyboard-state` policy feature, or when the user turns it off.
- `virtual-keyboard` is `visible` when two things hold. The browser resizes the visual viewport for the on-screen keyboard, or the VirtualKeyboard API's overlay geometry is non-empty. And the focused element of the focused page is a text control or editable.
- In documents that aren't allowed the new `virtual-keyboard-state` policy feature, it is `visible` only while the keyboard types into the document itself. It has no delay and isn't under user control.

**Accessibility preferences**

- The five accessibility preferences are protected media features. They use protected evaluation, whose observable value is `no-preference`, unless the sharing choice is shared and the document has script and is allowed the new `accessibility-preferences` policy feature.
- Full evaluation then uses delayed change delivery of the actual value. For `prefers-bold-text` that is the setting behind Chromium's own `PrefersBoldText`, and for `prefers-reduced-caret-blink` a caret blink interval of zero.
- Stopping sharing or turning the features off applies at once. Starting to share applies at the next load.
- `prefers-bold-text` is protected also while Chromium's own `PrefersBoldText` is on.

**Regional preferences**

- These are `hour-cycle`, `measurement-system`, `temperature-unit` and `first-day-of-week`, fixed when the document is created.
- With script, they come from Intl's default locale, whose `hc` keyword is the only one applied, and otherwise from CLDR data for the locale itself.
- Without script, they come from the first Accept-Language tag without extensions, or the browser's default language when that preference is empty.

**Platform and form factor**

- `platform` is `navigator.userAgentData.platform`, fixed when the document is created. Unknown names such as FreeBSD are `other`.
- `form-factor` is `Sec-CH-UA-Form-Factors`, fixed at document creation, or the coarse value in insecure documents and in frames not allowed `ch-ua-form-factors`.

**Delayed delivery**

- `prefers-reduced-power`, `connection`, `keyboard` and the accessibility preferences reach documents through one shared helper. Its delivered value and timer belong to the page: the top-level traversable with all its frames, cross-origin ones included.
- The delay is random, up to the feature's maximum: 60 seconds, or 10 for `keyboard`. After the first change there is at most one per minimum interval: 10 minutes, or 1 for `keyboard`. Nothing is delivered while the page is hidden.
- A new frame takes the page's delivered value. A window opened by script starts with its opener's value and then has delays of its own.
- A user navigation or reload of the main frame takes the actual value, and a script navigation keeps the page's value. One that can't be told apart from a script's, such as any move through the session history, keeps it too.

**DevTools**

- A `prefers-bold-text` value chosen in DevTools (`Emulation.setEmulatedMedia`, also by programs that send that command) is used as in full evaluation, with no protection or delay. When it is no longer chosen, the page's delivered value becomes the actual value at once.
- It is the only protected or delayed feature of this patch that DevTools can choose.

**Permissions policy**

- `keyboard-state` (154), `virtual-keyboard-state` (155) and `accessibility-preferences` (156) are real permissions policy features, like `window-focus-state` (153).

### Not implemented yet

- A captured frame isn't held back until the page has its painted style (Screen Capture #timing), so the first frames of a capture can still show the page without it.
- Only captures of the tab are detected. A capture of its window or of the whole screen, by Chromium or another app, leaves `screen-capture` at `none`: Windows and macOS don't tell apps about it, and Android and iOS would need code of their own.
- The repaint at the start and end of a capture is an ordinary main-thread frame. A page could try to notice that one frame took longer.
- These keep the observable style: highlight pseudo-elements such as `::selection`, custom `::-webkit-scrollbar` parts, view transition pseudo-elements, elements inside a canvas, SVG paint with a `url()` into another document, `filter` on children of an SVG element, drag images, and the timing of `caret-animation`.
- Not used for the painted style: rules under `if(media())` or in a mixin or function under a protected feature, cascade layers that are declared only under a query that doesn't match, a `::first-line` that only such rules match (and its gradients), and the `media` attribute of a `<link>` to a CSS module.
- While a transition or animation runs, the painted value is the one without it, also for a property that no rule under a protected feature sets.
- A painted `filter` that moves pixels can change when an image far down the page starts to load.
- All capture tests need `--auto-accept-this-tab-capture --window-size=1200,1000` in Chrome. The checks set both.
- While a page is captured, Chromium itself can draw it at up to twice its resolution, if the capture asks for more pixels than the page has. That changes `devicePixelRatio` and fires resize events, so a page can notice such a capture. It does so without this patch too.
- Delayed change delivery is page-wide within one renderer process only.
  - A page whose frames are in several processes (site isolation) has one delivered value, timer and visibility state in each process: cross-origin out-of-process frames can get a change at another moment than the main frame, and a frame created in another process takes that process's value for the page (or the actual value if the process has no document of the page yet).
  - A script navigation that moves the main frame to another process creates a new page there, which starts from the actual value.
  - Sharing one value needs the browser (content/ and a mojo interface), outside this checkout.
- A window opened by script starts with its opener's delivered values only when the opener is in the same process; an opener in another process, and a window opened with `noopener`, start from the actual values.
- A delivery restyles the documents in the task that fires `visibilitychange`, but `MediaQueryList` change events fire at the next rendering update, as for any media change. The preload scanner uses the actual value.
- User control is a switch only: `--enable-blink-features=SystemMediaQueriesHideConnection`, `SystemMediaQueriesHideFormFactor`, `SystemMediaQueriesHideReducedPower`, `SystemMediaQueriesAlwaysReducePower`, `SystemMediaQueriesHideKeyboard`, `SystemMediaQueriesHideAccessibilityPreferences` and the sharing choice `SystemMediaQueriesShareAccessibilityPreferences` (one choice for all five accessibility preferences, private by default).
  - No settings page and no per-site choice.
  - No other reduced-exposure contexts (private windows, IP protection, script turned off for privacy): Blink doesn't know about them.
- The switches are read when a query is evaluated, so stopping sharing or turning a feature off applies to every later evaluation (`matchMedia()` at once), but nothing re-evaluates the style rules of open documents when a switch flips (internals.runtimeFlags has no hook); they follow at the next media query change or load. Starting to share applies to documents created afterwards, as the spec says.
- Accessibility preferences: only prefers-bold-text (the setting behind Chromium's own PrefersBoldText) and prefers-reduced-caret-blink (a zero caret blink interval in the renderer preferences) have a source.
  - The OS's Button Shapes, Differentiate Without Color and On/Off Labels settings don't reach the renderer (that needs a WebPreferences field filled in by the browser), so they are always no-preference.
  - A change of the caret blink interval reaches the delivery helper from `WebViewImpl::UpdateRendererPreferences()`; a change of the bold text setting is found when the media queries are re-evaluated.
- prefers-bold-text is protected also while Chromium's own PrefersBoldText is on (as the brief requires), so `wpt_internal/css/mediaqueries/prefers-bold-text-change.html` still fails while SystemMediaQueries is on (TestExpectations: `[ Failure Timeout ]`): it turns the real setting on with `internals.settings.setPrefersBoldText()`, which protected evaluation and the delay hide, not a DevTools override. The DevTools tests (`inspector-protocol/emulation/set-css-media-feature-override.js` and `restore-emulated-media-on-disconnect.js`) choose the value, which is used as in full evaluation (#developer-tools), so they pass again.
- DevTools can choose only prefers-bold-text among this patch's protected or delayed features: `MediaFeatureOverrides` ignores every other name, and the patch adds no emulation of its own, so there is nothing to bypass for the others. DevTools' offline network emulation goes through `NetworkStateNotifier` for the whole renderer process and changes the actual value of `connection` (unmetered while offline) like a real network change, with the delay; it isn't a chosen value of the feature.
- `keyboard` is always the platform default (physical on desktop, none on Android and iOS); Blink doesn't know whether a hardware keyboard is connected, so keyboard covers, folded laptops and assistive technology devices aren't detected, and its delayed delivery never has a change to deliver. That is also what the spec asks for on phones (#keyboard-rare) unless the user lets sites know, which there is no choice for.
- `virtual-keyboard` sees only the two signals that reach the outermost main frame's renderer: `VisualProperties::virtual_keyboard_resize_height_device_px` (Android's default resizes-visual mode) and the VirtualKeyboard API's overlay geometry (overlaysContent).
  - With `interactive-widget=resizes-content` the browser only makes the widget smaller, which Blink can't tell from another resize, so the value stays hidden.
  - A renderer process without the main frame gets neither signal, so its frames are always hidden, also while the keyboard types into them.
  - The value is updated when the visual properties or overlay geometry change and when the focus moves to another frame; a focus change between fields of one frame while the keyboard stays open changes it at the next resize.
- `connection` is `metered` only when Save-Data is on, which Chrome sets from Android's Data Saver (an OS mode that asks apps to use less data); on desktop it is always `unmetered`.
  - The OS's metered reports (Android's NOT_METERED capability, Apple's expensive and constrained paths, Windows' connection cost) reach the network service as `net::NetworkChangeNotifier::ConnectionCost`, but nothing passes them on to renderers (that needs content/ and services/ mojo changes, outside this checkout), and its fallback for an unknown cost guesses from the connection type, which the spec forbids.
  - No browser setting marks the current network as metered.
- prefers-reduced-power sees the OS power-saving mode only through the browser: on Android the OS battery saver (`WebPreferences::battery_saver_enabled`), on desktop Chrome's Energy Saver, which follows the OS power saver mode by default (`kBatterySaverModeFollowsSystemPowerSaver`) but not after the user turns Energy Saver off.
  - The renderer has no direct OS signal (`device.mojom.PowerMonitorClient` carries no power-saver state).
  - content_shell has neither, so automated tests only see `no-preference`.
- `form-factor` reports `tv` only on Android TV (`base::android::device_info::is_tv()`); other television platforms aren't recognized.
- The permissions policy features (`kWindowFocusState = 153`, `kKeyboardState = 154`, `kVirtualKeyboardState = 155`, `kAccessibilityPreferences = 156`, recognized only while SystemMediaQueries is on) and their `enums.xml` entries are fixed numbers: another stacked patch that adds a permissions policy feature would take the same numbers.
- window-focus changes in every document of a renderer process before that process fires the focus and blur events. A frame in another process hears about the page's focus from the browser (`RemoteFrame::SetPageFocus`), so it can change a task later than the events in the focused frame's process, as the tests allow.
- Chromium gives Intl no clock, unit or first day of the week from the OS, so hour-cycle follows the OS clock only where an `hc` keyword reaches ICU's default locale (DevTools' locale emulation, for example); `ms`, `mu` and `fw` are never applied, as the spec requires while Intl doesn't show them.
- The HTTP locale comes from the Accept-Language setting (or DevTools' override), the list navigator.languages uses, not from the header of an actual request. An SVG image's page has no such setting, so it takes the first ordinary page's.
- Not shown by the automated tests: on a desktop machine the coarse form factor equals the full one (content_shell's hint is `["Desktop"]`), so the frame, Permissions-Policy header and insecure-context rules of form-factor pass whether or not they are applied; keyboard's actual value and the platform default are both physical, and without an on-screen keyboard virtual-keyboard is hidden everywhere, so keyboard-frames.html can't tell whether the policies are applied (keyboard-policy.html and edge-cases.html read the policies); with every accessibility setting off, protected and full evaluation look the same; and no test changes the network, the power mode or the platform, so delayed delivery, the network timing and the platform's fixing at creation are checked only by the manual pages and edge-cases.html.
- Unverified by reading: that ICU's `DateTimePatternGenerator` takes timeData from the locale's own region for a locale that ICU has no data for (en-RU should give h23, the spec's "CLDR data for the regional locale itself"), and that `base::i18n::SetDefaultIcuLocale()` keeps an `hc` extension in ICU's default locale.
- regional-preferences-emulated-locale.html needs WebDriver BiDi locale emulation (`test_driver.bidi.emulation.set_locale_override`); without it its subtests end as PRECONDITION_FAILED, so the fixing at creation, the `hc` keyword and other regions are checked only there or by the manual page. window-focus-windows.html shows the timing only where opening a window takes the focus.
- Manual tests (`*-manual.html`, `*-manual.https.html`) are copied but not run.
- A new renderer process starts from the actual values (a re-created cross-site iframe, a cross-site script navigation, a noopener window), so the delay can be bypassed until the browser carries delivered state between processes.
- A geometrychange listener sees the previous virtual-keyboard value (same rendering update, as the spec allows).
- The regional preferences use the browser's default language when Chromium's Accept-Language preference is empty. A browser that really sends no such header should get `und-001`, but Blink can't tell the two apart.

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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/system-media-queries 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/system-media-queries.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other CSS Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable CSS Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `content/browser/media/capture/web_contents_frame_tracker.cc`
- `content/browser/web_contents/web_contents_impl.cc`
- `content/browser/web_contents/web_contents_impl.h`
- `services/network/public/cpp/permissions_policy/permissions_policy_features.json5`
- `services/network/public/mojom/permissions_policy/permissions_policy_feature.mojom`
- `third_party/blink/common/web_preferences/web_preferences_mojom_traits.cc`
- `third_party/blink/public/common/web_preferences/web_preferences.h`
- `third_party/blink/public/common/web_preferences/web_preferences_mojom_traits.h`
- `third_party/blink/public/devtools_protocol/domains/Page.pdl`
- `third_party/blink/public/mojom/webpreferences/web_preferences.mojom`
- `third_party/blink/public/web/web_settings.h`
- `third_party/blink/renderer/core/animation/compositor_animations.cc`
- `third_party/blink/renderer/core/animation/keyframe_effect.cc`
- `third_party/blink/renderer/core/css/DEPS`
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/cascade_layer.cc`
- `third_party/blink/renderer/core/css/cascade_layer.h`
- `third_party/blink/renderer/core/css/css_style_sheet.cc`
- `third_party/blink/renderer/core/css/css_style_sheet.h`
- `third_party/blink/renderer/core/css/element_rule_collector.cc`
- `third_party/blink/renderer/core/css/media_feature_names.json5`
- `third_party/blink/renderer/core/css/media_feature_overrides.cc`
- `third_party/blink/renderer/core/css/media_query_evaluator.cc`
- `third_party/blink/renderer/core/css/media_query_exp.cc`
- `third_party/blink/renderer/core/css/parser/media_query_parser.cc`
- `third_party/blink/renderer/core/css/protected_media_condition.h`
- `third_party/blink/renderer/core/css/resolver/match_result.cc`
- `third_party/blink/renderer/core/css/resolver/match_result.h`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.h`
- `third_party/blink/renderer/core/css/resolver/style_resolver_state.h`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/rule_set.h`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/css/style_engine.h`
- `third_party/blink/renderer/core/css/style_recalc_context.h`
- `third_party/blink/renderer/core/css/style_sheet_collection.cc`
- `third_party/blink/renderer/core/css/style_sheet_contents.cc`
- `third_party/blink/renderer/core/css/style_sheet_contents.h`
- `third_party/blink/renderer/core/css/system_media_query.cc`
- `third_party/blink/renderer/core/css/system_media_query.h`
- `third_party/blink/renderer/core/css/system_media_query_delivery.cc`
- `third_party/blink/renderer/core/css/system_media_query_delivery.h`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/editing/caret_display_item_client.cc`
- `third_party/blink/renderer/core/exported/web_settings_impl.cc`
- `third_party/blink/renderer/core/exported/web_settings_impl.h`
- `third_party/blink/renderer/core/exported/web_view_impl.cc`
- `third_party/blink/renderer/core/frame/local_dom_window.cc`
- `third_party/blink/renderer/core/frame/local_frame.cc`
- `third_party/blink/renderer/core/frame/local_frame_view.cc`
- `third_party/blink/renderer/core/frame/settings.json5`
- `third_party/blink/renderer/core/frame/visual_viewport.cc`
- `third_party/blink/renderer/core/frame/web_frame_widget_impl.cc`
- `third_party/blink/renderer/core/layout/ink_overflow.cc`
- `third_party/blink/renderer/core/layout/ink_overflow.h`
- `third_party/blink/renderer/core/layout/inline/physical_line_box_fragment.cc`
- `third_party/blink/renderer/core/layout/layout_box.cc`
- `third_party/blink/renderer/core/layout/layout_box_model_object.cc`
- `third_party/blink/renderer/core/layout/layout_inline.cc`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/layout/layout_object.h`
- `third_party/blink/renderer/core/layout/layout_object_hot.cc`
- `third_party/blink/renderer/core/layout/layout_object_inlines.h`
- `third_party/blink/renderer/core/layout/layout_view.cc`
- `third_party/blink/renderer/core/layout/physical_box_fragment.cc`
- `third_party/blink/renderer/core/layout/physical_box_fragment.h`
- `third_party/blink/renderer/core/layout/svg/layout_svg_resource_container.cc`
- `third_party/blink/renderer/core/layout/svg/layout_svg_resource_container.h`
- `third_party/blink/renderer/core/layout/svg/layout_svg_resource_masker.cc`
- `third_party/blink/renderer/core/layout/svg/layout_svg_resource_masker.h`
- `third_party/blink/renderer/core/layout/svg/layout_svg_resource_pattern.cc`
- `third_party/blink/renderer/core/layout/svg/layout_svg_resource_pattern.h`
- `third_party/blink/renderer/core/layout/svg/layout_svg_transformable_container.cc`
- `third_party/blink/renderer/core/layout/svg/svg_resources.cc`
- `third_party/blink/renderer/core/layout/table/table_borders.cc`
- `third_party/blink/renderer/core/layout/table/table_borders.h`
- `third_party/blink/renderer/core/page/focus_controller.cc`
- `third_party/blink/renderer/core/page/page.cc`
- `third_party/blink/renderer/core/paint/build.gni`
- `third_party/blink/renderer/core/paint/paint_layer.cc`
- `third_party/blink/renderer/core/paint/paint_layer_painter.cc`
- `third_party/blink/renderer/core/paint/paint_layer_scrollable_area.cc`
- `third_party/blink/renderer/core/paint/paint_property_tree_builder.cc`
- `third_party/blink/renderer/core/paint/painted_style_scope.cc`
- `third_party/blink/renderer/core/paint/painted_style_scope.h`
- `third_party/blink/renderer/core/paint/timing/paint_timing_utils.cc`
- `third_party/blink/renderer/core/scroll/scrollbar.cc`
- `third_party/blink/renderer/core/style/build.gni`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/core/style/painted_styles.cc`
- `third_party/blink/renderer/core/style/painted_styles.h`
- `third_party/blink/renderer/core/style/style_cached_data.h`
- `third_party/blink/renderer/core/svg/svg_resource.h`
- `third_party/blink/renderer/core/workers/worker_backing_thread.cc`
- `third_party/blink/renderer/modules/csspaint/nativepaint/background_color_paint_definition.cc`
- `third_party/blink/renderer/platform/network/network_state_notifier.cc`
- `third_party/blink/renderer/platform/network/network_state_notifier.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/TestExpectations`
- `third_party/blink/web_tests/inspector-protocol/emulation/system-media-queries-developer-tools-expected.txt`
- `third_party/blink/web_tests/inspector-protocol/emulation/system-media-queries-developer-tools.js`
- `third_party/blink/web_tests/virtual/remote-client-data-json-policy/webexposed/feature-policy-features-expected.txt`
- `third_party/blink/web_tests/webexposed/feature-policy-features-expected.txt`
- `third_party/blink/web_tests/wpt_internal/isolated-permissions-policy/permissions_policy.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-private-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected-paint-ref.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected-paint.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-sharing-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/support/embed.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/support/probe.svg`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/accessibility-preferences/support/sheet.css`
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
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-computer.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-frames.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-policy.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/keyboard.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/support/embed.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/keyboard/virtual-keyboard-manual.html`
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
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/painted-paint-servers.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/support/image.css`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/support/painted-import.css`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/support/painted-link.css`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/support/probe.svg`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/support/protected.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/privacy-protections/support/sheet.css`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/regional-preferences-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/regional-preferences/support/report.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-screenshot-ref.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-screenshot.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/support/marker.css`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/screen-capture/support/painted-frame.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/capture-manual.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/capture.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/codes-image.svg`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/delayed-delivery-window.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/delayed-delivery.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/evaluate-frame.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/support/media-queries.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/README.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/support/report-policy.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/support/report-policy.html.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/support/report.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-changes.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-frames.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-manual.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html.sub.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html.headers`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus-windows.html`
- `third_party/blink/web_tests/wpt_internal/system-media-queries/window-focus/window-focus.html`
- `tools/metrics/histograms/enums.xml`
- `tools/metrics/histograms/metadata/blink/enums.xml`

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

This patch covers several proposals, each with its own pages. Open a demo in your build with the flag on. The Demo link turns the polyfill off, so what you see comes from the patch, and the badge in the corner says whether your build implements the feature. The polyfill is for comparing your build with another browser.

| Proposal | Links |
| --- | --- |
| [Accessibility preference media queries](../accessibility-preferences/) | [Demo](../accessibility-preferences/polyfill/demo.html?polyfill=off) · [Native demo](../accessibility-preferences/demo/) · [Spec](../accessibility-preferences/spec/) · [Polyfill](../accessibility-preferences/polyfill/) · [Tests](../accessibility-preferences/tests/) |
| [Form factor media query](../form-factor/) | [Demo](../form-factor/polyfill/demo.html?polyfill=off) · [Native demo](../form-factor/demo/) · [Spec](../form-factor/spec/) · [Polyfill](../form-factor/polyfill/) · [Tests](../form-factor/tests/) |
| [Keyboard media queries](../keyboard/) | [Demo](../keyboard/polyfill/demo.html?polyfill=off) · [Native demo](../keyboard/demo/) · [Spec](../keyboard/spec/) · [Polyfill](../keyboard/polyfill/) · [Tests](../keyboard/tests/) |
| [Network media queries](../network/) | [Demo](../network/polyfill/demo.html?polyfill=off) · [Native demo](../network/demo/) · [Spec](../network/spec/) · [Polyfill](../network/polyfill/) · [Tests](../network/tests/) |
| [Platform media query](../platform/) | [Demo](../platform/polyfill/demo.html?polyfill=off) · [Native demo](../platform/demo/) · [Spec](../platform/spec/) · [Polyfill](../platform/polyfill/) · [Tests](../platform/tests/) |
| [Reduced power preference media query](../power-saver/) | [Demo](../power-saver/polyfill/demo.html?polyfill=off) · [Native demo](../power-saver/demo/) · [Spec](../power-saver/spec/) · [Polyfill](../power-saver/polyfill/) · [Tests](../power-saver/tests/) |
| [Privacy protections for media features](../privacy-protections/) | [Native demo](../privacy-protections/demo/) · [Spec](../privacy-protections/spec/) · [Polyfill](../privacy-protections/polyfill/) · [Tests](../privacy-protections/tests/) |
| [Regional preference media queries](../regional-preferences/) | [Demo](../regional-preferences/polyfill/demo.html?polyfill=off) · [Native demo](../regional-preferences/demo/) · [Spec](../regional-preferences/spec/) · [Polyfill](../regional-preferences/polyfill/) · [Tests](../regional-preferences/tests/) |
| [Screen capture media query](../screen-capture/) | [Demo](../screen-capture/polyfill/demo.html?polyfill=off) · [Native demo](../screen-capture/demo/) · [Spec](../screen-capture/spec/) · [Polyfill](../screen-capture/polyfill/) · [Tests](../screen-capture/tests/) |
| [Window focus media query](../window-focus/) | [Demo](../window-focus/polyfill/demo.html?polyfill=off) · [Native demo](../window-focus/demo/) · [Spec](../window-focus/spec/) · [Polyfill](../window-focus/polyfill/) · [Tests](../window-focus/tests/) |

## Run the tests

Run the proposals' tests, linked in the table above, against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=SystemMediaQueries node tools/run-tests.mjs system-media-queries
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/system-media-queries/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=SystemMediaQueries wpt_internal/system-media-queries
```

## Changes since the last patch

More of a page follows the painted style of protected media features.

**What changed**

- `scrollbar-color` under a protected feature now colors the scrollbars, also those of the viewport. They are painted after everything else, and used to keep the observable colors.
- `fill` and `stroke` with a `url()` into the same document now paint that gradient or pattern.
- Patterns, masks and filters that keep what they painted are painted again when the actual value changes.

**Tests**

- The capture tests ask Chromium's own test runner to draw new frames, also in documents that have a process of their own. Without that, captures there showed old pixels, or white.
- A new test covers SVG gradients, patterns, masks, markers and filters.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "system-media-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [System media queries](https://github.com/arronei/CSS-Additions/tree/main/system-media-queries) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
