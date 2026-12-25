# Try Tooltip templates in Chromium

This folder holds a Chromium patch that implements [Tooltip templates](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`tooltip-template.patch`](tooltip-template.patch) · <a href="tooltip-template.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=tooltip-template), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. |
| Runtime flag | `TooltipTemplate` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 41/108 proposal tests; web_tests: 0 tests ran as expected, 9 didn't: New failures: wpt_internal/tooltip-template/tooltip-template-resources.html, wpt_internal/tooltip-template/tooltip-template-white-space.html, wpt_internal/tooltip-template/tooltip-template-resolving.html, wpt_internal/tooltip-template/tooltip-template-host.html, wpt_internal/tooltip-template/edge-cases.html, wpt_internal/tooltip-template/tooltip-template-accessibility.html, wpt_internal/tooltip-template/tooltip-template-slot.html, wpt_internal/tooltip-template/tooltip-template-parsing.html, wpt_internal/tooltip-template/tooltip-template-inert.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 209 tests ran as expected, 11 didn't: 2 of them also fail without the feature. New failures: wpt_internal/tooltip-template/tooltip-template-host.html, wpt_internal/tooltip-template/tooltip-template-resolving.html, wpt_internal/tooltip-template/tooltip-template-slot.html, wpt_internal/tooltip-template/tooltip-template-white-space.html, wpt_internal/tooltip-template/edge-cases.html, wpt_internal/tooltip-template/tooltip-template-resources.html, wpt_internal/tooltip-template/tooltip-template-parsing.html, wpt_internal/tooltip-template/tooltip-template-accessibility.html, wpt_internal/tooltip-template/tooltip-template-inert.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 209 tests ran as expected, 2 didn't: 2 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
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
- The style adjuster then gives the tooltip box `white-space: normal` instead of `pre-line`. This is in the uncacheable adjustment, as it depends on the DOM.

**The tooltip slot**

- It is the first slot with no name or an empty one whose ancestors are all tooltip tree elements.
- Those are the HTML, SVG and filter elements of the spec's list, matched by namespace and name. A `source` counts only as a child of `picture`, and a `use` only with a fragment reference.
- A slot inside any other element is removed with it.

**Working with the tooltip-pseudo patch**

- `::tooltip` and the tooltip-property filter come from that patch. This one finds the `::tooltip` PseudoId by name at run time, so it builds alone.
- `getComputedStyle()` sees template changes because tooltip-pseudo resolves `::tooltip` on every call.

### Not implemented yet

- Needs the tooltip-pseudo patch for everything but parsing: without it there is no ::tooltip. Its tests also need the TooltipPseudo feature on, so run them with `--enable-blink-features=TooltipPseudo,TooltipTemplate` (or CSSAdditions).
- No tooltip tree is built or rendered (cloning the template, slotting the text, encapsulated styles, inertness): tooltips aren't drawn with ::tooltip styles at all yet. So everything the manual page and the native demo check is missing.
- A tooltip slot that the tree's own style hides (display: none or a visibility other than visible on it or an ancestor, from the tree's style sheets, style attributes, `hidden`, media queries or inherited custom properties) still counts: that needs the tree's computed style. slot.html's hiding subtests, and host.html's "apply only when the template is used", fail for this.
- `:host` rules in a template don't style the tooltip box (host.html).
- A template's resources (images, srcset, style-sheet images, fonts) aren't fetched when an element that uses it is rendered (resources.html), and nothing excludes link, @import or URL attributes, because nothing is fetched or built.
- inert.html and accessibility.html have preconditions that need a used template's image to be fetched or a template to be used; with no tree they can only pass where they check that nothing is exposed.
- A use element counts as a tooltip tree element when its href starts with '#'; whether the fragment names an element in the same tree isn't checked.
- A slot inside a listed element that renders none of its children (put there with the DOM) still counts (spec Ambiguity 13).
- Inserting, removing or renaming a template doesn't restyle anything: only getComputedStyle() sees the change (it resolves ::tooltip each time), and no tooltip is rendered yet. The earlier HTMLTemplateElement::InsertedInto/RemovedFrom restyle was dropped (it collided with json-templates' override, see known-mistakes).
- Typed OM reifies the value as an unsupported/keyword value, not as an id selector.
- Not checked by a compiler: the run-time PseudoId lookup through CSSSelectorParser::ParsePseudoType in StyleAdjuster, the generated ComputedStyle accessors for the ScopedCSSName field, and the std::to_array of QualifiedName pointers.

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
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/tooltip-template 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/tooltip-template.patch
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
- `third_party/blink/public/mojom/use_counter/metrics/css_property_id.mojom`
- `third_party/blink/renderer/core/css/css_custom_ident_value.cc`
- `third_party/blink/renderer/core/css/css_custom_ident_value.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/README.md`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/tooltip-template/edge-cases.html`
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

Update for the requirement-by-requirement tests (b0f5a38; the spec didn't change).

**What changed**

- The id is now looked up in the tree of the declaration, not the originating element's: tooltip-template is stored as a tree-scoped `ScopedCSSName` through `ConvertNoneOrCustomIdent`, which also keeps the tree through inherit and a `::part()` rule (TT-10 to TT-12); the custom converter is gone.
- The tooltip slot is now the first unnamed slot that isn't inside an element off the spec's allow-list, which removes it (TT-14, TT-16, TT-54, TT-55).
- The `HTMLTemplateElement` insert/remove restyle is removed: `getComputedStyle()` doesn't need it, and the `InsertedInto` override collided with json-templates.

**Tests**

- Tests resynced (six new files, support/, `REQUIREMENTS.md`); edge-cases adds slots after a removed element, in custom elements, under a removed grandparent, in SVG g vs SVG a, in use with a fragment or external href, in source inside and outside picture, and the declaration's tree through a style attribute and inherit.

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
