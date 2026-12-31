# Try Tooltip templates in Chromium

**The proposal was archived on December 31, 2026**, so this patch is no longer built, tested or updated. What this page says is the last state that was recorded. [Why it was archived](../)

This folder holds a Chromium patch that implements [Tooltip templates](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.

| | |
| --- | --- |
| Patch | [`tooltip-template.patch`](tooltip-template.patch) · <a href="tooltip-template.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=tooltip-template), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | Verified 2026-12-31: it applied, built, and passed 108 of 108 tests |
| Runtime flag | `TooltipTemplate` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 108/108 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 20 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on: the patch's own 20 web tests passed, with leak detection. The proposal's tests and Chromium's related tests haven't run under AddressSanitizer with this version yet. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `tooltip-template` property, which points a tooltip at an HTML `<template>`, behind the `TooltipTemplate` runtime feature.

**Syntax and values**

- The grammar is `none | <id-selector>`. The initial value is `none`, it isn't inherited, computes as specified, and animates discretely.
- It parses only an id hash token, and serializes with a leading `#` through a new id-selector mode on `CSSCustomIdentValue`.
- The computed value is a tree-scoped reference (a `ScopedCSSName`, as `anchor-name`'s is): it keeps the tree of the declaration, also as it is inherited.

**Finding the template**

- The property has an effect when it names, in that tree, an HTML `<template>` (the first element with the id) whose tree has a tooltip slot.
- The tooltip box is then resolved again with its tooltip tree, and gets `white-space: normal` instead of `pre-line`.

**The tooltip tree** (`core/css/tooltip_tree.h`)

- It is a copy of the template's contents in a closed shadow root that is never connected, so the page can't reach it. One tree serves every element that uses the template, and it is made again when the template changes.
- Elements and attributes the spec leaves out are never made. Nothing in the tree runs, takes focus or gets events.
- The style sheets in the template apply to the tree only, under the page's content security policy, with `@import` ignored.
- `:host` rules style the tooltip box, limited to the properties `::tooltip` takes. The page's `::tooltip` rules win over them, except over `!important`.

**The displayed tooltip**

- Each displayed tooltip gets a copy of the tree, with the tooltip text in the slot. The tooltip-pseudo patch draws the box.
- A change to the template doesn't change a displayed tooltip. A change to the title changes the text in its slot.
- The copy uses the images and style sheets that are loaded already. An image that failed isn't tried again.
- The page's rules don't reach the tree, not even with `::part()`, and a container query in the tree can't look out of it.
- Overflow that would scroll is hidden.
- If a style in the tree hides the slot while the tooltip is displayed, the plain tooltip takes its place.

**Fetching**

- The images and fonts of the tree are fetched when an element that uses the template and has tooltip text is rendered, and again when the template changes. Making the tree, or asking for a style, fetches nothing.

**The tooltip slot**

- It is the first slot with no name or an empty one whose ancestors are all tooltip tree elements.
- Those are the HTML, SVG and filter elements of the spec's list, matched by namespace and name. A `source` counts only as a child of `picture`, and a `use` only with a fragment reference.
- A slot inside any other element is removed with it.
- If the slot or an element around it has `display: none`, or a `visibility` other than `visible`, the template isn't used.

**Working with the tooltip-pseudo patch**

- `::tooltip` and the tooltip-property filter come from that patch. This one finds the `::tooltip` PseudoId by name at run time, so it builds alone.
- `getComputedStyle()` sees template changes because tooltip-pseudo resolves `::tooltip` on every call. When the template has no tree yet, the tree is made after the style is resolved, and the style is then resolved again.

### Not implemented yet

- Needs the tooltip-pseudo patch: without it there is no `::tooltip`, and only the property's parsing works. Apply both to try it, and turn on both features (`--enable-blink-features=TooltipPseudo,TooltipTemplate`, or CSSAdditions).
- An image that only a displayed tree asks for, in a container query for example, or in `::marker`, `::first-line` or `::first-letter`, isn't drawn, because displaying a tooltip must not start a fetch. A web font that only a displayed tree asks for is still fetched then.
- `@mixin` isn't supported in the tree, and `@font-face` rules have no effect.
- In a displayed tree, an `@scope` rule with no prelude is scoped to the tooltip box, not to the parent of its `style` element.
- Selectors such as `img[src]` don't match in the tree until its images are fetched.
- The tree's styles are computed again each time the style of an element that uses it is, which can be slow with a large template on many elements.
- A use element counts as a tooltip tree element when its href starts with '#'; whether the fragment names an element in the same tree isn't checked.
- A slot inside a listed element that renders none of its children (put there with the DOM) still counts (spec Ambiguity 13).
- Typed OM reifies the value as an unsupported/keyword value, not as an id selector.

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
git checkout -b incubator/tooltip-template dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/tooltip-template.patch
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
- `third_party/blink/public/mojom/use_counter/metrics/css_property_id.mojom`
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/container_query_evaluator.cc`
- `third_party/blink/renderer/core/css/css_custom_ident_value.cc`
- `third_party/blink/renderer/core/css/css_custom_ident_value.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/element_rule_collector.cc`
- `third_party/blink/renderer/core/css/element_rule_collector.h`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.h`
- `third_party/blink/renderer/core/css/style_request.h`
- `third_party/blink/renderer/core/css/tooltip_tree.cc`
- `third_party/blink/renderer/core/css/tooltip_tree.h`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/html/html_image_element.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/fast/css/getComputedStyle/computed-style-listing-expected.txt`
- `third_party/blink/web_tests/fast/css/getComputedStyle/computed-style-without-renderer-listing-expected.txt`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/README.md`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-encapsulation-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-encapsulation.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-host-rules-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-host-rules.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-images-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-images.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-line-feed-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-line-feed.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-no-fetch.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-no-slot-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-no-slot.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-overflow-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-overflow.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-slot-hidden-later-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-slot-hidden-later.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-template-changes-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-template-changes.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-title-changes-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-title-changes.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-tree-ref.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/displayed-tree.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/support/displayed.css`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/support/displayed.js`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/support/hide-slot.css`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/support/noop.js`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/support/tip.svg`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-accessibility.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-host.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-inert.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-manual.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-parsing.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-resolving.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-resources.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-slot.html`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/tooltip-template-white-space.html`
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
out/Default/chrome --enable-blink-features=TooltipTemplate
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=TooltipTemplate node tools/run-tests.mjs tooltip-template
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/tooltip-template/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=TooltipTemplate wpt_internal/tooltip-template
```

## Changes since the last patch

A displayed tooltip has the content of its template.

**What changed**

- The tooltip-pseudo patch now draws `::tooltip`, and this patch puts a copy of the tooltip tree in the box.
- SVG titles count as tooltip text.

**Tests**

- New `displayed-*` pages compare pictures of a displayed tooltip: the tree, `:host` rules, line feeds, images, encapsulation, overflow, a change to the template or the title while it is displayed, a slot that is hidden later, and a template with no slot. One page checks that displaying a tooltip starts no fetch.
- They need the tooltip-pseudo patch in the build.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "tooltip-template patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Tooltip templates](https://github.com/arronei/CSS-Additions/tree/main/tooltip-template) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
