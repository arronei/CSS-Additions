# Try Native picker size in Chromium

This folder holds a Chromium patch that implements [Native picker size](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`native-picker-size.patch`](native-picker-size.patch) · <a href="native-picker-size.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=native-picker-size), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Latest run 2026-12-25 on Chromium dc3b9634bb:** didn't pass works, memory, regressions; see the results page. Last verified 2026-12-17. |
| Runtime flag | `NativePickerSize` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 43/43 proposal tests; web_tests: 4 tests ran as expected, 1 didn't: New failures: wpt_internal/native-picker-size/popup-width.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 282 tests ran as expected, 23 didn't: 6 of them also fail without the feature. New failures: wpt_internal/native-picker-size/popup-width.html, fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-hover.html, fast/forms/select-popup/popup-menu-appearance.html, fast/forms/select-popup/popup-menu-appearance-rtl-default.html, fast/forms/select-popup/popup-menu-scrollbar-button-scrolls.html, fast/forms/select-popup/popup-menu-mouse-operations.html, fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-hover.html, fast/forms/select-popup/popup-menu-appearance-tall.html, fast/forms/select-popup/popup-menu-appearance-transform.html, fast/forms/select-popup/popup-menu-appearance-zoom.html, fast/forms/select-popup/popup-menu-appearance-single-option.html, fast/forms/select-popup/popup-menu-appearance-long.html, fast/forms/select-popup/popup-menu-move-after-open.html, fast/forms/select-popup/popup-menu-appearance-empty.html, fast/forms/select-popup/popup-menu-appearance-many.html, fast/forms/select-popup/popup-menu-resize-after-open.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 278 tests ran as expected, 22 didn't: 6 of them also fail without the feature. New failures: fast/forms/select-popup/popup-menu-appearance-rtl-default.html, fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-thumb-hover.html, fast/forms/select-popup/popup-menu-appearance-empty.html, fast/forms/select-popup/popup-menu-appearance-long.html, fast/forms/select-popup/popup-menu-appearance-many.html, fast/forms/select-popup/popup-menu-appearance-transform.html, fast/forms/select-popup/popup-menu-scrollbar-button-scrolls.html, fast/forms/select-popup/popup-menu-appearance.html, fast/forms/select-popup/popup-menu-appearance-custom-scrollbar-track-hover.html, fast/forms/select-popup/popup-menu-appearance-single-option.html, fast/forms/select-popup/popup-menu-resize-after-open.html, fast/forms/select-popup/popup-menu-appearance-zoom.html, fast/forms/select-popup/popup-menu-move-after-open.html, fast/forms/select-popup/popup-menu-appearance-tall.html, fast/forms/select-popup/popup-menu-mouse-operations.html | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `::picker(select native)`, a pseudo-element of its own for sizing the native drop-down list of a `<select>`.

**The pseudo-element**

- The parser accepts `native` only after `select`, and serializes it as `::picker(select native)`.
- It has its own UA shadow element (`pseudo="picker(select native)"`) in every drop-down select's shadow tree. So rules for `::picker(select)` and `::picker(select native)` never cross, it inherits from the select, and it matches whatever the appearance is.
- `getComputedStyle(select, '::picker(select native)')` reports its values.
- `html.css` gives it `display: none !important`, as it is never a box, and the spec's `min-inline-size: anchor-size(self-inline)`.

**Sizing the popup**

- This applies when the internal list picker opens: the page popup Chromium uses on Windows, Linux and ChromeOS.
- Blink then resolves the element's style again with an anchor evaluator that answers `anchor-size()` with the select's border box.
- It resolves `inline-size`, `min-inline-size` and `max-inline-size` (percentages against the viewport) and passes them to `list_picker.js`.
- The popup is sized with the maximum, then the minimum, then the browser's own minimum and the screen.
- Today's width is kept when the page writes no rule: `auto` is the natural width plus the scroll bar a long list needs.

**Fonts and wrapping**

- When `::picker(select native)` has a `font-size` of its own, a sizing value written in one font-relative length (such as `24em`) is scaled by the ratio of the select's font, which the picker draws in, to that `font-size`. This is the spec's font-relative rule.
- Options in a sized picker wrap, even inside a word.

### Not implemented yet

- Only the internal page-popup picker is sized. macOS and Android draw the select's list in browser/platform code (ExternalPopupMenu, the Cocoa menu, the Android dialog): the resolved sizes aren't sent over IPC there, so those pickers ignore the properties. That platform side is outside Blink.
- Sizes are read when the picker opens. If the select's size or the rules change while it is open, the picker keeps its width until it is reopened (`InternalPopupMenu::Update()` doesn't resend them).
- `min-content`, `fit-content`, `stretch` and `calc-size()` in the sizing properties are treated like `auto`. `max-content` and `auto` give the natural width.
- `anchor-size()` only answers the implicit anchor (the select); a named anchor falls back. Outside the popup, `getComputedStyle()` reports the UA rule's `min-inline-size` as its initial value, because `anchor-size()` is invalid on a box that isn't positioned.
- Percentages use the frame view's size (scrollbars included). Page zoom and device scale factor follow the select's own pixels, but pinch zoom and CSS transforms on the select aren't accounted for.
- The browser's minimum width is a fixed guess (4em of the select's font, at least 48px), not measured from the check mark and options.
- When an option can't wrap (a platform list), the spec's ellipsis and the full text in a tooltip aren't implemented; the internal picker always wraps.
- The font-relative scaling only recognizes a single font-relative length (`24em`, `3rem`); a math function of font-relative lengths only (`calc(2em * 3)`) isn't scaled, and a vertical select is never scaled (the cascaded values it reads map logical properties as if horizontal). The internal picker always draws in the select's font, so the ratio is 1 unless the page sets `font-size` on `::picker(select native)`.
- DevTools shows `::picker(select native)` as `::picker`.
- Not verified by a build or a run: written by reading the code. In particular unverified: that resolving the hidden element's style with a custom AnchorEvaluator outside style recalc has no side effects, that the listbox's natural width in the popup is its options' max-content width, and that `@supports blink-feature(NativePickerSize)` in html.css sees the feature when only CSSAdditions is on.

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
git fetch origin dc3b9634bb4664b52211370ae928274251ffc280
git checkout -b incubator/native-picker-size dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/native-picker-size.patch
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
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/pseudo_element.cc`
- `third_party/blink/renderer/core/html/forms/internal_popup_menu.cc`
- `third_party/blink/renderer/core/html/forms/resources/list_picker.css`
- `third_party/blink/renderer/core/html/forms/resources/list_picker.js`
- `third_party/blink/renderer/core/html/forms/select_type.cc`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/native-picker-size/README.md`
- `third_party/blink/web_tests/wpt_internal/native-picker-size/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/native-picker-size/picker-native-computed.html`
- `third_party/blink/web_tests/wpt_internal/native-picker-size/picker-native-manual.html`
- `third_party/blink/web_tests/wpt_internal/native-picker-size/picker-native-parsing.html`
- `third_party/blink/web_tests/wpt_internal/native-picker-size/picker-native-rendering.html`
- `third_party/blink/web_tests/wpt_internal/native-picker-size/popup-width.html`
- `third_party/blink/web_tests/wpt_internal/native-picker-size/support/helpers.js`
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
out/Default/chrome --enable-blink-features=NativePickerSize
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/native-picker-size/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=NativePickerSize node tools/run-tests.mjs native-picker-size
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/native-picker-size/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=NativePickerSize wpt_internal/native-picker-size
```

## Changes since the last patch

Synced to the proposal's rewritten tests (new `picker-native-rendering.html`, `support/helpers.js` and `README.md`; computed, parsing and manual updated).

- Implemented the spec's new font-relative rule: a sizing value in one font-relative unit is scaled by the picker's font over the computed font-size of `::picker(select native)` (read from the cascaded values).
- Fixed auto (and so the default width with no rule of the page) dropping the scroll bar of a long list, which made the picker narrower than today's.
- Added `popup-width.html`, which opens Chromium's internal picker and reads its width through `internals.pagePopupWindow`: `anchor-size()` match, caps and floors (logical and physical), min-inline-size: 0, percentages of the viewport, em (inherited, scaled and mixed), the screen limit and the browser's minimum.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "native-picker-size patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Native picker size](https://github.com/arronei/CSS-Additions/tree/main/native-picker-size) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
