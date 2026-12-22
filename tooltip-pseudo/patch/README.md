# Try The `::tooltip` pseudo-element in Chromium

This folder holds a Chromium patch that implements [The `::tooltip` pseudo-element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`tooltip-pseudo.patch`](tooltip-pseudo.patch) · <a href="tooltip-pseudo.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=tooltip-pseudo), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `TooltipPseudo` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): [2/2] wpt_internal/tooltip-pseudo/tooltip-computed-style.html failed unexpectedly (asserts failed) New failures: wpt_internal/tooltip-pseudo/edge-cases.html, wpt_internal/tooltip-pseudo/tooltip-computed-style.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: Style-engine only. Parsing goes through the existing selector and color parsers (no new string handling in C++). No new IPC, no script during style or layout, no cross-origin data: getComputedStyle exposes only the cascaded style, not tooltip size or position. The UA sheet is a static resource. The new PseudoId and ValidPropertyFilter values stay within their bitfields (6-bit StyleType, 4-bit filter). | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the ::tooltip pseudo-element behind the TooltipPseudo runtime feature: the selector parses (also after ::part(), and not before or after other pseudo-elements, combinators or pseudo-classes), author declarations on ::tooltip are limited to the core tooltip properties by a new ValidPropertyFilter (kTooltip) and CSSProperty flag (kValidForTooltip, computed in css_properties.py from a list plus every font-* longhand and any tooltip-* property), a user agent sheet (tooltip.css, loaded on first use) gives the fixed and default values (no transition: the delay is interest-delay-start on the element), max-inline-size is a tooltip property, and getComputedStyle(element, '::tooltip') returns the style the tooltip would have, inheriting from the originating element. It also adds the TooltipText and TooltipBackground system colors, which fall back to ButtonText and ButtonFace and follow color-scheme, and maps the new pseudo-element in the DevTools protocol.

### Not implemented yet

- No tooltip is drawn with the style (so the delay from `interest-delay-start`/`interest-delay-end` on the originating element, the user agent's maximum on `max-inline-size`, the early fetch of tooltip images and the no-hover rules have nothing to act on): Chromium's title tooltip is native browser UI, and nothing here passes the ::tooltip style to it. The behaviour in the spec's lifecycle, placement and bounds sections (creating the box only while shown, clipping to the tooltip area, iframe rules) isn't implemented.
- The extended set of tooltip properties (clip-path, filter, backdrop-filter, mix-blend-mode, border-image, outline, text-decoration, fill, stroke, animation, color-scheme) isn't allowed; the spec lets a user agent omit all of it.
- SVG `<title>` child tooltips aren't treated as originating elements (only matters once tooltips are drawn).
- Forced colors handling (forcing the box's colors and dropping its shadows) isn't implemented.
- Transition and animation events aren't suppressed for ::tooltip (none run today, as the pseudo-element has no element).
- Not checked by a compiler: the new CSSProperty flag uses bit 50 to stay clear of flags other patches may add; DOM.pdl gains a `tooltip` PseudoType (DevTools frontend not updated).
- -webkit- surrogate longhands (for example -webkit-writing-mode) aren't tooltip properties.
- `max-width`/`max-height` aren't tooltip properties even when they are the physical property `max-inline-size` maps to; only `max-inline-size` is.
- getComputedStyle(element, '::tooltip') resolves the style on every call instead of caching it on the originating element (nothing restyles the element when only ::tooltip rules change). Not confirmed by a build that this was the cause of author rules not showing up.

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
git checkout -b incubator/tooltip-pseudo 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/tooltip-pseudo.patch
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
- `third_party/blink/public/BUILD.gn`
- `third_party/blink/public/blink_resources.grd`
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/build/scripts/core/css/css_properties.py`
- `third_party/blink/renderer/build/scripts/core/css/properties/templates/css_properties.h.tmpl`
- `third_party/blink/renderer/core/css/css_default_style_sheets.cc`
- `third_party/blink/renderer/core/css/css_default_style_sheets.h`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_parser_fast_paths.cc`
- `third_party/blink/renderer/core/css/properties/css_parsing_utils.cc`
- `third_party/blink/renderer/core/css/properties/css_property.h`
- `third_party/blink/renderer/core/css/properties/longhands/variable.h`
- `third_party/blink/renderer/core/css/resolver/cascade_expansion.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/css/style_color.cc`
- `third_party/blink/renderer/core/css/tooltip.css`
- `third_party/blink/renderer/core/css/valid_property_filter.h`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/layout_theme.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-computed-style.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-manual.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-parsing.html`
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
out/Default/chrome --enable-blink-features=TooltipPseudo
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=TooltipPseudo node tools/run-tests.mjs tooltip-pseudo
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=TooltipPseudo wpt_internal/tooltip-pseudo
```

## Changes since the last patch

Update: author ::tooltip rules weren't reflected in getComputedStyle() (the tooltip style was cached on the originating element, which isn't restyled when only ::tooltip rules change, and the first call loaded the UA sheet mid-resolution). ::tooltip styles are now resolved on every call, with the UA sheet loaded first. Following the spec: the UA sheet no longer sets `transition: visibility 0s 2s` (the delay is now interest-delay-start on the originating element), and max-inline-size is a tooltip property. Tests resynced with the proposal.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "tooltip-pseudo patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
