# Try CSS Position Obstacles in Chromium

This folder holds a Chromium patch that implements [CSS Position Obstacles](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`obstacles.patch`](obstacles.patch) · <a href="obstacles.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=obstacles), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 163 of 163 tests |
| Runtime flag | `PositionAvoid` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 163/163 proposal tests; web_tests: All 12 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 580 tests ran as expected (568 passed, 12 didn't), 1 didn't: | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 568 tests ran as expected (556 passed, 12 didn't), 1 didn't: | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `position-avoid` property, which keeps an absolutely positioned box from covering named anchor elements.

**Syntax**

- The grammar is `none | <dashed-ident>#`.
- It isn't inherited, animates discretely, and isn't accepted in `@position-try`. A change lays the box out.

**What is an obstacle**

- It applies to an absolutely positioned box with a position options list.
- Every acceptable anchor element with one of the names is an obstacle, not only the one `anchor()` would use, and each element counts once.
- It uses the anchor map's existing checks for tree, `anchor-scope`, layout order, the top layer, containing blocks and skipped contents.
- The box itself, its ancestors (so also the element that generates a pseudo-element), and elements whose `visibility` isn't `visible` are left out.

**The obstacle's area**

- It is the rectangle `anchor()` uses, with the same scroll compensation, cut by the clips between it and the box's containing block.
- Those clips are overflow clips per axis at the padding edge (paint containment included, scroll containers by their scroll offset), `clip`, and the bounding box of a `clip-path` shape. They are carried up the fragment tree with the anchor references.

**Choosing a position**

- An option whose margin box overlaps an obstacle in an area larger than zero fails, like one that overflows. Testing stops at the first collision.
- A last successful option that now collides makes the box try again from the first.
- If every option fails and some don't overflow, the one with the smallest total collision is used, after `position-try-order`, with the earlier one on a tie.
- If every option overflows, obstacles are ignored.

**Updates**

- A position that doesn't collide narrows its scroll range, so scrolling the box onto an obstacle lays it out again.
- Changes of `visibility` or `clip-path` around anchors cause layout, so boxes move in the same frame.

### Not implemented yet

- Clips are rectangles: an overflow clip at the padding edge (with `overflow-clip-margin` and scrollbars as Blink's `ClippingRect()` has them, without rounded corners), `clip`, and the bounding box of a basic shape or geometry box in `clip-path`, not the shape itself. A `clip-path: url()` (an SVG `<clipPath>`) is ignored, and an obstacle's own `clip-path` doesn't cut it (REQUIREMENTS.md, Ambiguity 8).
- The clips are collected while the anchor map is built, from each clipping box's `LayoutBox` (its size from this layout, and the scroll offset of a scroll container at layout time). An obstacle in a scroll container that isn't the default anchor's is placed as Chrome's `anchor()` places it (not scroll-compensated) and is clipped at the scroll offset of that layout; scrolling that container doesn't lay the box out again (Ambiguities 2 and 16; nothing is tested there).
- After a scroll, the box is laid out again when scrolling would bring it onto an obstacle that doesn't scroll with its default anchor (the obstacle narrows the scroll range of the position it has). When every option collides and the smallest was taken, the range covers overflow only, so an option freed by scrolling is found at the relayout at scroll end.
- Inside a block fragmentation context (multicol, printing) obstacles are ignored, and so they are when DevTools forces a position option. Fragments of one obstacle are clipped by the union of their clips, or not at all if one of them isn't clipped.
- A change of `visibility` or `clip-path` on an element that is or contains an anchor lays it out again (that is how boxes that avoid it are placed again in the same frame). A `clip-path` animation on such an element therefore lays out every frame while the feature is on.
- A box hidden by `position-visibility` is still an obstacle (Ambiguity 9), and a change of `position-avoid` itself doesn't forget the last successful option (Ambiguity 5).
- The open questions (hiding instead, sliding, limits) have no code.
- Not verified by a build: written by reading the code.
- Clips from a scroller are taken at the last layout's scroll offset; scrolling without a relayout doesn't update how much of an obstacle is visible.
- Obstacles inside a content-visibility-locked subtree don't register display locks the way anchor() does, so their area can be stale.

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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/obstacles 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/obstacles.patch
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
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/layout/anchor_evaluator_impl.cc`
- `third_party/blink/renderer/core/layout/anchor_evaluator_impl.h`
- `third_party/blink/renderer/core/layout/anchor_map.cc`
- `third_party/blink/renderer/core/layout/anchor_map.h`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/layout/out_of_flow_layout_part.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/obstacles/README.md`
- `third_party/blink/web_tests/wpt_internal/obstacles/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/obstacles/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/obstacles/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-area.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-changes.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-choice.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-computed.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-conditions.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-fallback.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-manual.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-names.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-obstacles.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-parsing.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-stability.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/position-avoid-top-layer.html`
- `third_party/blink/web_tests/wpt_internal/obstacles/support/helpers.js`
- `tools/metrics/histograms/enums.xml`
- `tools/metrics/histograms/metadata/blink/enums.xml`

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
out/Default/chrome --enable-blink-features=PositionAvoid
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/obstacles/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=PositionAvoid node tools/run-tests.mjs obstacles
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/obstacles/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=PositionAvoid wpt_internal/obstacles
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "obstacles patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [CSS Position Obstacles](https://github.com/arronei/CSS-Additions/tree/main/obstacles) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
