# Try The `::fallback` pseudo-element in Chromium

This folder holds a Chromium patch that implements [The `::fallback` pseudo-element](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`image-fallback.patch`](image-fallback.patch) · <a href="image-fallback.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=image-fallback), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 82 of 82 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `ImageFallback` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 82/82 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: All 13 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 377 tests ran as expected, 2 didn't: 1 of them also fails without the feature. New failures: external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `:broken` pseudo-class and the `::fallback` pseudo-element for images that fail to load, behind the `ImageFallback` runtime feature, which CSSAdditions implies.

**`:broken`**

- Chromium had no `:broken`, so the patch adds it under the same feature.
- It matches an `img` whose current request is broken: Blink shows its fallback content or collapses it, which includes an `img` with no source.
- It also matches an image button showing fallback.
- It invalidates sibling and `:has()` selectors when that changes.

**`::fallback`**

- It is a UA-shadow pseudo-element, built the way `::file-selector-button` is. It selects the container Blink already builds in the UA shadow tree of an `img` or image button showing fallback, which lies between the element's `::before` and `::after`.
- It inherits from the originating element, takes author style, and works with `getComputedStyle(img, '::fallback')`.

**Styling `::fallback`**

- It is an inline box by default.
- `display: none` and `contents` compute to `inline`, `position: absolute` or `fixed` to `static`, and `float` to `none`.
- `content: none` removes the box, and any other `content` replaces the browser's icon and alt text.

**The element showing fallback**

- It is no longer replaced, and keeps its `width`, `height` and `aspect-ratio`.
- A sized inline one behaves as `inline-block` (a block container laid out as an atomic inline) while its computed `display` stays `inline`.
- An unsized inline one is an inline box that wraps with the line. The box is rebuilt when that changes.
- The UA's border and replaced-like sizing of the alt text container are dropped with the feature on.
- `overflow` is `clip` from the UA style sheet: `img` already had it, and image buttons get it under `:broken`.

### Not implemented yet

- `content` on ::fallback other than `normal` and `none` replaces the default rendering but draws nothing in its place: strings, `attr(alt)`, counters and `url()` followed by text aren't drawn (a lone `url()` makes the box that image, as `content` does on any element).
  - Drawing them needs ::fallback to generate its content like ::before does, not the existing shadow element; and `attr()` there would read the shadow element's attributes, not the img's.
  - So content.html and replaces-default.html subtests that need the text drawn fail.
- An image button showing fallback gets no ::before or ::after (Chromium generates none for input), so the spec's order for it isn't implemented.
- Accessibility is unchanged and wasn't verified: the alt attribute stays the accessible name; author `content` isn't drawn, so the exposed-as-presentation rule isn't exercised.
- `:broken` also matches an img with no `src`, and an img whose `content: url()` image failed, because both are Blink's broken state. The spec leaves that open.
- An img with `overflow-clip-margin: content-box` (Blink's UA value for img) clips ::fallback content at the content box, so padding clips too (Ambiguity 8 in the tests).
- Images turned off by the user aren't handled specially: Chromium holds those requests back, so the element isn't showing fallback.
- DevTools can't force :broken from the Styles pane, and the protocol gains a `fallback` PseudoType, which the DevTools frontend doesn't know.
- Unverified: that a LayoutInline for an unsized fallback img (as Blink used before it switched to a block flow) has no remaining assumption elsewhere that the img's box is a block, and that the reattach rule in ComputedStyle::NeedsReattachLayoutTree catches every change between sized and unsized.
- `width`, `height` and `sizes=auto` on an unsized img showing fallback measure its text, not the broken image icon, which is a float. With no alternative text they are 0.
- A broken image that has alternative text and a size keeps that size, as the spec says; Chromium shrinks it to its text.
  - Because broken images look different with this patch, 13 screenshot tests and `width-on-broken-data-src.html` in Chromium's `images/` folder give new results with the feature on.
  - They pass with it off.
  - So do `fast/media/media-svg-crash.html`, `editing/selection/select-missing-image.html` and `editing/pasteboard/drag-image-to-contenteditable-in-iframe.html`, whose differences haven't been looked at closely yet.
- When only the `display` of a failed image changes, between inline and another value, the broken-image icon keeps its old placement until the image's style changes in another way.
- When a page gives `::fallback` its own block (`display: inline-block`, for example), a click in it can put the caret on the wrong side of the image.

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
git checkout -b incubator/image-fallback dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/image-fallback.patch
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
- `third_party/blink/public/devtools_protocol/domains/DOM.pdl`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_cascade.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/html/forms/image_input_type.cc`
- `third_party/blink/renderer/core/html/html_image_element.cc`
- `third_party/blink/renderer/core/html/html_image_element.h`
- `third_party/blink/renderer/core/html/html_image_fallback_helper.cc`
- `third_party/blink/renderer/core/html/html_image_fallback_helper.h`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/html/shadow/shadow_element_names.json5`
- `third_party/blink/renderer/core/html/shadow/shadow_element_utils.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/inline/inline_cursor.cc`
- `third_party/blink/renderer/core/layout/layout_replaced.cc`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/image-fallback/README.md`
- `third_party/blink/web_tests/wpt_internal/image-fallback/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-accessibility.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-alt-empty-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-alt-empty.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-box-model.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-box.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-content.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-generation.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-manual.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-order-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-order.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-out-of-scope-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-out-of-scope.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-parsing.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-properties.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-replaces-default-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-replaces-default.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-sized-clip-ref.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/fallback-sized-clip.html`
- `third_party/blink/web_tests/wpt_internal/image-fallback/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/image-fallback/support/photo.svg`
- `third_party/blink/web_tests/wpt_internal/image-fallback/support/reftest-wait.js`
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
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/image-fallback/polyfill): compare your build against it in another browser.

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

Synced to the proposal's rewritten spec and tests (12 test files with 5 reftests, support/, README).

**What changed**

- New in the code:
  - `::fallback` for image buttons, and `:broken` for them.
  - display: none and contents on `::fallback` compute to inline instead of hiding it.
  - Content other than normal hides the icon and alt text.
  - A failed img keeps its size (inline-block behavior with a computed display of inline) or is an inline box when unsized, instead of Blink's replaced-like alt text container with its silver border.
  - overflow: clip for image buttons showing fallback.

**Tests**

- `edge-cases.html`: the image button subtest now expects `:broken` and `::fallback` (the spec added image buttons in #when), and new subtests cover display: none/contents, switching between sized and unsized, and changing content.

**Since then**

- An unsized img that shows its fallback has a `width` and `height` for script again, and a size for `sizes=auto`: that of its inline content. They were 0, which failed Chromium's own current-pixel-density test.

**Since the last test run**

- `width` and `height` of a failed image with no size are 0 when it shows no text, as before. The height was that of an empty line, which failed Chromium's own `current-pixel-density/basic.html`.
- The broken-image icon of an inline image with no size stays in its place in the line. It floated to the edge of the containing block, away from the image.
- The icon follows changes of the `alt` attribute.
- In an editable area the caret goes before or after such an image, no longer into its icon or alt text, so text can be typed and an image dropped next to it.
- Not compiled or run yet.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "image-fallback patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `::fallback` pseudo-element](https://github.com/arronei/CSS-Additions/tree/main/image-fallback) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
