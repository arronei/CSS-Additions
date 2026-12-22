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

Adds top-most, bottom-most and stack([<dashed-ident> | anchor] [, <integer>]?) to z-index. Parsing, computed values (the keyword or function as specified), inherit/initial and equality are done. The used levels are worked out when Blink builds a stacking context's z-order lists: top-most and bottom-most from the other boxes in the context, stack() from the peer of the element named by anchor-name (or the default anchor element), with cycles, missing names and references outside the context or in the top layer as auto.

### Not implemented yet

- A relative value that resolves to auto (a cycle, no reference) still makes a stacking context, as an integer would; only its paint level is 0.
- The name lookup walks the layout tree for each stack(--name) box on every list rebuild, compares the name and the tree scope of the element (not of the style sheet) exactly, and ignores anchor-scope and content-visibility (a reference whose contents are skipped still counts). Names in shadow trees only match names in the same tree scope.
- stack(anchor) only works for absolutely or fixed positioned boxes, through the existing default-anchor lookup, which uses the layout's anchor maps.
- Changing anchor-name on an element without its own paint layer, or a layout change that changes the default anchor, doesn't rebuild the z-order lists, so the order can be stale until something else does.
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
- `third_party/blink/renderer/core/animation/number_property_functions.cc`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/paint/paint_layer_stacking_node.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/z-index/README.md`
- `third_party/blink/web_tests/wpt_internal/z-index/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-anchor-top-layer.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-applies.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-computed.html`
- `third_party/blink/web_tests/wpt_internal/z-index/z-index-relative-extremes.html`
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

Update to the current spec: top-most and bottom-most are found from the ordinary boxes only (a stack() box that depends on an extreme isn't counted, so stack(--top, 1) is above the top-most box, as the spec now asks); with no ordinary box both are at 0; within one level, bottom-most paints first and top-most last, so top-most stays on top when its level was clamped; and stack(--name) finds the last element with the name anywhere in tree order, not only before the box. Tests resynced (z-index-relative-extremes.html); the computed and edge-case tests no longer use the global `parent`, which is window.parent, and an edge-case test restores the reference's z-index to 5 instead of removing it. New edge tests for a later reference and for a context with only extremes.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "z-index patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
