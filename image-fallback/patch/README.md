# Try The `::fallback` pseudo-element in Chromium

This folder holds a Chromium patch that implements [The `::fallback` pseudo-element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`image-fallback.patch`](image-fallback.patch) · <a href="image-fallback.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=image-fallback), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-17: it applied, built, and passed 2 of 2 tests |
| Runtime flag | `ImageFallback` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: web_tests (the proposal's tests and the patch's own): All 2 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 365 tests ran as expected (357 passed, 8 didn't), 11 didn't: 11 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 362 tests ran as expected (356 passed, 6 didn't), 12 didn't: 11 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: :broken reads the img's existing layout disposition, which the image loader already sets after the error, so it reveals nothing the error event doesn't (same for cross-origin no-cors images). PseudoStateChanged is called from SetLayoutDisposition, which already runs outside style recalc (it DCHECKs that). ::fallback reuses the existing UA-shadow pseudo-element matching (MatchesUAShadowElement) and the existing alt text shadow tree; no new GC objects or members, no new parsing of untrusted input beyond two selector names, no IPC, no script during style or layout. The style adjustment only clamps position, float and display. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the :broken pseudo-class and the ::fallback pseudo-element, behind the ImageFallback runtime feature, which CSSAdditions implies. Chromium had no :broken, so the patch adds it under the same feature: it matches an img whose current request is broken, meaning Blink shows its fallback content or collapses it, and it invalidates sibling and :has() selectors when that changes. ::fallback is a UA-shadow pseudo-element, built the way ::file-selector-button is. It selects the container that Blink already builds in a broken img's UA shadow tree for the broken-image icon and the alt text. So it inherits from the img, takes author style (color, font, background, border, padding and so on), and works with getComputedStyle(img, '::fallback'). It accepts only user-action pseudo-classes after it. position: absolute or fixed computes to static and float to none, so the box stays inside the image, and content: none hides it. It also has a DevTools pseudo type, `fallback`.

### Not implemented yet

- `content` doesn't replace the default rendering yet. Strings, `attr(alt)`, counters and `url()` followed by text are ignored, so the icon and alt text still draw. A lone `url()` replaces the box with that image, as `content` does on any element. Doing this properly needs ::fallback to be a real generated box, like ::marker, not the existing shadow element.
- The spec's layout model isn't implemented: a broken img doesn't become a flow-root whose only content is the ::fallback box. Blink's existing fallback layout is unchanged. `display` on ::fallback isn't ignored, and `overflow` doesn't default to `clip`.
- Accessibility is unchanged and wasn't verified: the alt attribute stays the accessible name, but author `content` can't be shown yet, so the exposed-as-presentation rule isn't exercised.
- `:broken` also matches an img with no `src`, and an img whose `content: url()` image failed, because both are Blink's broken state. The spec leaves the no-`src` case open.
- `<input type=image>` uses the same fallback tree but gets no ::fallback and never matches :broken, as the spec covers only img.
- DevTools can't force :broken from the Styles pane, and the protocol gains a `fallback` PseudoType, which the DevTools frontend doesn't know.
- In web tests the feature is on, because its status is experimental. Inspector-protocol tests that list pseudo types could show `fallback` as new.
- Not built or run: everything was checked by reading only.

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
git checkout -b incubator/image-fallback 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/image-fallback.patch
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
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/html/html_image_element.cc`
- `third_party/blink/renderer/core/html/html_image_element.h`
- `third_party/blink/renderer/core/html/html_image_fallback_helper.cc`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/image-fallback/README.md`
- `third_party/blink/web_tests/wpt_internal/image-fallback/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-parsing.html`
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
out/Default/chrome --enable-blink-features=ImageFallback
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ImageFallback node tools/run-tests.mjs image-fallback
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/image-fallback/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ImageFallback wpt_internal/image-fallback
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "image-fallback patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
