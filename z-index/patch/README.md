# Try Relative stacking in Chromium

This folder holds a Chromium patch that implements [Relative stacking](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`z-index.patch`](z-index.patch) · <a href="z-index.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=z-index), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `RelativeZIndex` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): 6 tests ran as expected, 1 didn't: New failures: wpt_internal/z-index/edge-cases.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC, no new web-exposed API beyond CSS values. The resolver is stack-allocated, uses indexes into the z-order list and saturating integer math; recursion depth is bounded by the number of stacked children of one stacking context. References are only read through existing layout and paint layer pointers during the list rebuild. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds top-most, bottom-most and stack([<dashed-ident> | anchor] [, <integer>]?) to z-index. Parsing, computed values (the keyword or function as specified), inherit/initial and equality are done. The used levels are worked out when Blink builds a stacking context's z-order lists: top-most and bottom-most from the other boxes in the context, stack() from the peer of the element named by anchor-name (or the default anchor element). The name of stack() is tree-scoped to the style sheet that declares it and matches anchor-name loosely, as anchor names do (a box in a shadow tree sees the document's names), within anchor-scope, and ignores elements with no box or whose contents content-visibility skips; the last match before the box wins, else the last after it. A stack() that resolves to auto (no reference, a reference outside the context or in the top layer, a cycle) acts as z-index: auto: level 0 and no stacking context.

### Not implemented yet

- Whether a positioned stack() box is a stacking context is decided when its stacking context rebuilds its z-order lists, after layout: the lists are collected again (at most twice) when a box starts or stops being one. A cycle that runs through the contents of a stack() box can depend on tree order and stop after those passes in either state.
- A flex or grid item that isn't positioned and has a stack() that resolves to auto still makes a stacking context (at level 0): it would need a paint layer that only a positioned box is sure to have.
- Flags that a stacking context's ancestors computed from the box before it changed (blend-mode isolation and the like) are only updated on the next descendant-flag update.
- The name lookup walks the layout tree for each stack(--name) box on every list rebuild. Blink's own anchor lookup (AnchorMap) only matches names in the same tree scope, so stack() uses its own loose match on ScopedCSSName, with NamingScope::FindScopeElement for anchor-scope; stack(anchor) still uses Blink's default-anchor lookup.
- stack(anchor) only works for absolutely or fixed positioned boxes, through the existing default-anchor lookup, which uses the layout's anchor maps.
- Changing anchor-name or anchor-scope on an element without its own paint layer, or in another stacking context than the stack() box, a change of content-visibility on an ancestor that isn't a stacking context, or a layout change that changes the default anchor, doesn't rebuild the stack() box's z-order lists, so the order can be stale until something else does.
- Overlay scrollbar reordering (HighestLayers) still uses the integer z-index (0 for top-most and bottom-most, the stack() integer), not the used level.
- With the flag on, every stacking context sorts one list and splits it into the negative and positive lists, which is the same order but a little more work.
- Typed OM reifies stack() as an unsupported value.
- Not built: written without a compiler.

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
git checkout -b incubator/z-index 1e0e8cc03e61c0029281d3878fa1d25c2400d044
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
- [Polyfill](../polyfill/): compare your build against it in another browser.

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

Update to the current spec and tests (94ce9f9): a stack() that resolves to auto now acts as z-index: auto and makes no stacking context (Ambiguity 14, decided by the owner): the style adjuster no longer forces a stacking context for a positioned stack() box, LayoutObject::IsStackingContext() asks the box's PaintLayer, and PaintLayerStackingNode records which stack() boxes are auto and collects its lists again when one changes. The name of stack() is now scoped to the style sheet that declares it (CSSFunctionValue is populated with the tree scope, like a list), and matches anchor-name as a loosely matched tree-scoped name, so a box in a shadow tree can name an element of the document. The lookup now follows anchor-scope, skips elements whose contents content-visibility skips, and prefers the last match before the box (the last one after it only when none comes before). Tests resynced from the proposal (four new files, support/helpers.js, and the new subtests in the others); the earlier test_change to z-index-relative-computed.html is dropped because the proposal's copy has the fix. New edge tests: auto makes no stacking context, a name inside the box itself, a name that appears and goes, a nested and a sibling shadow tree, and a ::part() rule that can't see a shadow tree's name. Rechecked against faff9e2 and 159cf67, which write the owner's decision into #property (a stack() whose used value is auto behaves as auto and makes no stacking context) and drop Ambiguity 14 from REQUIREMENTS.md: the code already does this for positioned boxes, and the test files are unchanged, so nothing else changed. The flex or grid item gap below is the one place the patch still differs from that sentence.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "z-index patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
