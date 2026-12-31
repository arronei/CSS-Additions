# Try The `::tooltip` pseudo-element in Chromium

**The proposal was archived on December 31, 2026**, so this patch is no longer built, tested or updated. What this page says is the last state that was recorded. [Why it was archived](../)

This folder holds a Chromium patch that implements [The `::tooltip` pseudo-element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.

| | |
| --- | --- |
| Patch | [`tooltip-pseudo.patch`](tooltip-pseudo.patch) · <a href="tooltip-pseudo.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=tooltip-pseudo), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | Verified 2026-12-31: it applied, built, and passed 200 of 200 tests |
| Runtime flag | `TooltipPseudo` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 200/200 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 27 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on: the patch's own 27 web tests passed, with leak detection. The proposal's tests and Chromium's related tests haven't run under AddressSanitizer with this version yet. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `::tooltip` pseudo-element, which styles the tooltip of an element's `title`, behind the `TooltipPseudo` runtime feature.

**The displayed tooltip** (`core/dom/tooltip_controller.h`)

- With the feature on, the engine draws the tooltip of a `title` attribute, or of an SVG `title` element, with the style of `::tooltip`. The browser's own tooltip isn't shown.
- The box exists only while the tooltip is displayed. It is a pseudo-element in the top layer, above everything else there, with the text in a user agent shadow tree.
- `interest-delay-start` and `interest-delay-end` on the element set the delays: 500 ms before and 300 ms after by default.
- The box is 20px below the pointer, or centered below an element focused with the keyboard. It moves to stay inside the viewport of its frame, and is at most 800px wide.
- The tooltip stays while the pointer is over it. The Esc key or a press on it dismisses it, and the page doesn't get the press.
- A change of the title changes the displayed text, and an element that is no longer rendered loses its tooltip.
- Script can't see it: no events, no `getAnimations()`, no hit tests, and no change to `getComputedStyle()`. It isn't in the accessibility tree and isn't printed.
- Displaying it starts no fetch. An image that isn't loaded by then isn't drawn.

**Selector**

- `::tooltip` parses, also after `::part()`, and not before or after other pseudo-elements, combinators or pseudo-classes.
- The new pseudo-element is mapped in the DevTools protocol.

**Which properties apply**

- Author and user declarations are limited to the core tooltip properties, by a new `ValidPropertyFilter` (`kTooltip`) and `CSSProperty` flag (`kValidForTooltip`). The flag is computed in `css_properties.py` from a list plus every `font-*` longhand and any `tooltip-*` property.
- `max-inline-size` is a tooltip property. `max-width` or `max-height` is one only when it is the property `max-inline-size` maps to in the tooltip's own writing mode (checked in `StyleCascade`).
- The user agent origin isn't limited. A user agent sheet (`tooltip.css`, loaded on first use) sets the defaults and the fixed values: `display`, `white-space`, `text-align`, `text-indent` and `visibility`.

**Computed style**

- `getComputedStyle(element, '::tooltip')` returns the style the tooltip would have, inheriting from the originating element. Its transform is serialized as a matrix though it has no box.

**Images and fonts**

- When a rendered element with tooltip text is styled, its tooltip's style is resolved for the renderer. The images a `::tooltip` rule names are fetched, and the fonts the title needs start loading, then, never when a tooltip is displayed.

**System colors**

- The patch adds the `TooltipText` and `TooltipBackground` system colors, which fall back to `ButtonText` and `ButtonFace` and follow `color-scheme`.

### Not implemented yet

- The text takes the direction of the element, not a direction worked out from the title's own text (`dir=auto`).
- While the pointer is over a tooltip, the `:hover` state of what is under it still updates.
- A percentage in `max-inline-size` is resolved against the viewport when the style is computed.
- There is no long-press trigger for touch screens beyond what the browser already does for titles.
- The extended set of tooltip properties (clip-path, filter, backdrop-filter, mix-blend-mode, border-image, outline, text-decoration, fill, stroke, animation, color-scheme) isn't allowed; the spec lets a user agent omit all of it.
- The early fetch resolves the ::tooltip style for every rendered element with tooltip text on each of its style recalcs, even when no author rule for ::tooltip exists (a cost for pages with many titles).
- Forced colors haven't been checked on a displayed tooltip.
- A tooltip's transform with percentages resolves them against an empty box in getComputedStyle().
- The new CSSProperty flag is bit 43. The flags field was only 42 bits wide, which dropped the earlier bit 50 and with it every author and user declaration on ::tooltip; the patch widens the field to 44 bits (property IDs need 10 of the 12 left), in a hunk identical to image-placeholder-attribute's. DOM.pdl gains a `tooltip` PseudoType (DevTools frontend not updated).
- -webkit- surrogate longhands (for example -webkit-writing-mode) aren't tooltip properties.
- getComputedStyle(element, '::tooltip') resolves the style on every call instead of caching it on the originating element (nothing restyles the element when only ::tooltip rules change).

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
git checkout -b incubator/tooltip-pseudo dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/tooltip-pseudo.patch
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
- `third_party/blink/public/BUILD.gn`
- `third_party/blink/public/blink_resources.grd`
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/build/scripts/core/css/css_properties.py`
- `third_party/blink/renderer/build/scripts/core/css/properties/templates/css_properties.h.tmpl`
- `third_party/blink/renderer/core/animation/css/css_animations.cc`
- `third_party/blink/renderer/core/animation/document_animations.cc`
- `third_party/blink/renderer/core/css/css_default_style_sheets.cc`
- `third_party/blink/renderer/core/css/css_default_style_sheets.h`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_parser_fast_paths.cc`
- `third_party/blink/renderer/core/css/properties/computed_style_utils.cc`
- `third_party/blink/renderer/core/css/properties/css_parsing_utils.cc`
- `third_party/blink/renderer/core/css/properties/css_property.h`
- `third_party/blink/renderer/core/css/properties/longhands/variable.h`
- `third_party/blink/renderer/core/css/resolver/cascade_expansion.cc`
- `third_party/blink/renderer/core/css/resolver/element_style_resources.cc`
- `third_party/blink/renderer/core/css/resolver/element_style_resources.h`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_cascade.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver_state.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver_state.h`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/css/selector_filter.cc`
- `third_party/blink/renderer/core/css/style_color.cc`
- `third_party/blink/renderer/core/css/tooltip.css`
- `third_party/blink/renderer/core/css/valid_property_filter.h`
- `third_party/blink/renderer/core/dom/build.gni`
- `third_party/blink/renderer/core/dom/container_node.h`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/dom/layout_tree_builder.cc`
- `third_party/blink/renderer/core/dom/pseudo_element.cc`
- `third_party/blink/renderer/core/dom/pseudo_element_data.h`
- `third_party/blink/renderer/core/dom/tooltip_controller.cc`
- `third_party/blink/renderer/core/dom/tooltip_controller.h`
- `third_party/blink/renderer/core/input/event_handler.cc`
- `third_party/blink/renderer/core/input/keyboard_event_manager.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/layout_theme.cc`
- `third_party/blink/renderer/core/layout/out_of_flow_layout_part.cc`
- `third_party/blink/renderer/core/page/chrome_client.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/core/svg/svg_title_element.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object_cache_impl.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/README.md`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-ancestor-title-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-ancestor-title.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-box-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-box.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-element-removed.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-escape.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-hoverable-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-hoverable.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-iframe-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-iframe.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-image.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-keyboard-focus-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-keyboard-focus.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-line-feed-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-line-feed.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-max-inline-size-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-max-inline-size.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-none-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-not-exposed.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-pointer-leaves.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-press.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-svg-title-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-svg-title.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-title-changes-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-title-changes.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-title-removed.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-top-layer-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-top-layer.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-window-edge-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/displayed-window-edge.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/support/displayed.css`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/support/displayed.js`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/support/tip.svg`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-accessibility.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-cascade.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-computed-style.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-images.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-manual.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-no-box.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-parsing.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-properties.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-pseudo/tooltip-system-colors.html`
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

The engine draws the tooltip itself.

**What changed**

- A displayed `::tooltip` has a box, in the top layer, with its delays, placement, limits, dismissing and hovering.
- SVG titles count as tooltips, and a title that is added or changed loads what its tooltip needs.
- Animation and transition events of a tooltip aren't dispatched, and `getAnimations()` doesn't return its animations. The spec now says the second part too.

**Tests**

- New `displayed-*` pages move the pointer or the focus and compare the picture: the box, line feeds, images, an SVG title, the window's edges, the top layer, a frame, the keyboard, hovering, and each way it goes away. Two pages check that the page doesn't get a press on the tooltip and can't tell that one is displayed.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "tooltip-pseudo patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `::tooltip` pseudo-element](https://github.com/arronei/CSS-Additions/tree/main/tooltip-pseudo) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
