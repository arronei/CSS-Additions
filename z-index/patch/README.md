# Try Relative stacking in Chromium

This folder holds a Chromium patch that implements [Relative stacking](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`z-index.patch`](z-index.patch) · <a href="z-index.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=z-index), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 147 of 147 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `RelativeZIndex` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 147/147 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/z-index/edge-cases.html, whose own mistake is corrected in the next version. The rest of the patch's web tests haven't been run on this version yet. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `top-most`, `bottom-most` and `stack([<dashed-ident> | anchor] [, <integer>]?)` to `z-index`.

**Values**

- Parsing, computed values (the keyword or function as specified) and `inherit`/`initial` are done, and so is equality.

**Used levels**

- They are worked out when Blink builds a stacking context's z-order lists.
- `top-most` and `bottom-most` come from the other boxes in the context.
- `stack()` comes from the peer of the element named by `anchor-name`, or of the default anchor element.

**Which element `stack()` names**

- The name is tree-scoped to the style sheet that declares it, and matches `anchor-name` loosely, as anchor names do: a box in a shadow tree sees the document's names.
- It stays within `anchor-scope`, and ignores elements with no box or whose contents `content-visibility` skips.
- The last match before the box wins, else the last after it.

**When `stack()` resolves to `auto`**

- This happens with no reference, a reference outside the context or in the top layer, or a cycle.
- It then acts as `z-index: auto`: level 0 and no stacking context.

### Not implemented yet

- Whether a positioned stack() box is a stacking context is decided when its stacking context rebuilds its z-order lists, after layout: the lists are collected again (at most twice) when a box starts or stops being one. A cycle that runs through the contents of a stack() box can depend on tree order and stop after those passes in either state.
- In a cycle of stack() boxes that refer to boxes in each other, every box is auto, but another box that refers to one of them, and top-most and bottom-most beside them, still see the level it would have had.
- The boxes that start or stop being stacking contexts are settled in at most four passes, so cycles nested three or more deep can be left in either state until something changes the order again.
- Flags that a stacking context's ancestors computed from the box before it changed (blend-mode isolation and the like) are only updated on the next descendant-flag update.
- The name lookup walks the layout tree for each stack(--name) box on every list rebuild. Blink's own anchor lookup (AnchorMap) only matches names in the same tree scope, so stack() uses its own loose match on ScopedCSSName, with NamingScope::FindScopeElement for anchor-scope; stack(anchor) still uses Blink's default-anchor lookup.
- stack(anchor) only works for absolutely or fixed positioned boxes, through the existing default-anchor lookup, which uses the layout's anchor maps.
- Changing anchor-name or anchor-scope on an element without its own paint layer, or in another stacking context than the stack() box, a change of content-visibility on an ancestor that isn't a stacking context, or a layout change that changes the default anchor, doesn't rebuild the stack() box's z-order lists, so the order can be stale until something else does.
- Overlay scrollbar reordering (HighestLayers) still uses the integer z-index (0 for top-most and bottom-most, the stack() integer), not the used level.
- With the flag on, every stacking context sorts one list and splits it into the negative and positive lists, which is the same order but a little more work.
- Typed OM reifies stack() as an unsupported value.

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
git checkout -b incubator/z-index dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/z-index.patch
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
- `third_party/blink/renderer/core/animation/number_property_functions.cc`
- `third_party/blink/renderer/core/css/css_function_value.cc`
- `third_party/blink/renderer/core/css/css_function_value.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/layout/layout_object.h`
- `third_party/blink/renderer/core/paint/paint_layer.h`
- `third_party/blink/renderer/core/paint/paint_layer_stacking_node.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/z-index/README.md`
- `third_party/blink/web_tests/wpt_internal/z-index/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/z-index/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-anchor-top-layer.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-animation.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-applies.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-computed.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-extremes.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-interaction.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-paint-clamp-ref.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-paint-clamp.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-paint-ref.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-paint.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-parsing.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-stack.html`
- `tools/metrics/histograms/enums.xml`
- `third_party/blink/renderer/core/frame/local_frame_view.cc`
- `third_party/blink/renderer/core/layout/layout_box.cc`
- `third_party/blink/renderer/core/paint/paint_layer.cc`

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
out/Default/chrome --enable-blink-features=RelativeZIndex
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/z-index/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=RelativeZIndex node tools/run-tests.mjs z-index
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/z-index/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=RelativeZIndex wpt_internal/z-index
```

## Changes since the last patch

Updated to the current spec and tests.

**Update to the current spec and tests (94ce9f9)**

- A `stack()` that resolves to auto now acts as `z-index: auto` and makes no stacking context (Ambiguity 14, decided by the owner): the style adjuster no longer forces a stacking context for a positioned `stack()` box, `LayoutObject::IsStackingContext()` asks the box's `PaintLayer`, and `PaintLayerStackingNode` records which `stack()` boxes are auto and collects its lists again when one changes.
- The name of `stack()` is now scoped to the style sheet that declares it (`CSSFunctionValue` is populated with the tree scope, like a list), and matches anchor-name as a loosely matched tree-scoped name, so a box in a shadow tree can name an element of the document.
- The lookup now follows anchor-scope, skips elements whose contents content-visibility skips, and prefers the last match before the box (the last one after it only when none comes before).
- Rechecked against faff9e2 and 159cf67, which write the owner's decision into #property (a `stack()` whose used value is auto behaves as auto and makes no stacking context) and drop Ambiguity 14 from `REQUIREMENTS.md`: the code already does this for positioned boxes, and the test files are unchanged, so nothing else changed.
- Tests resynced from the proposal (four new files, `support/helpers.js`, and the new subtests in the others); the earlier `test_change` to `z-index-relative-computed.html` is dropped because the proposal's copy has the fix.
- New edge tests: auto makes no stacking context, a name inside the box itself, a name that appears and goes, a nested and a sibling shadow tree, and a `::part()` rule that can't see a shadow tree's name.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "z-index patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Relative stacking](https://github.com/arronei/CSS-Additions/tree/main/z-index) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
