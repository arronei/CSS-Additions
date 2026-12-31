# Try CSS Grid Decoration in Chromium

This folder holds a Chromium patch that implements [CSS Grid Decoration](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`grid-decoration.patch`](grid-decoration.patch) · <a href="grid-decoration.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=grid-decoration), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2026-12-31: it applied, built, and passed 358 of 358 tests |
| Runtime flag | `GridDecoration` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 358/358 proposal tests; web_tests: All 41 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 5418 tests ran as expected, 3 didn't: 1 of them also fail without the feature. Unsteady: external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 5373 tests ran as expected, 7 didn't: 1 of them also fail without the feature. Unsteady: external/wpt/css/css-pseudo/marker-text-combine-upright-dynamic.html, external/wpt/css/css-break/grid/grid-lanes/row-fragmented-baselines-001.html, external/wpt/css/css-break/oof-in-self-collapsing-block-001.html, external/wpt/css/css-break/fieldset-009.html. New failures: external/wpt/css/css-pseudo/text-selection.html | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `::grid-row()`, `::grid-column()`, `::grid-cell()` and `::grid-area()` pseudo-elements, behind the `GridDecoration` runtime feature (implied by CSSAdditions).

**Selectors**

- Rows and columns take `<an+b>` with an optional `from-end`, and cells take a pair of them. The patch has its own a+b parser, so that `::grid-cell()` can split on the slash.
- Areas take a custom-ident other than a CSS-wide keyword, `default`, `auto` or `span`.
- Selectors serialize in canonical a+b form.

**Which decorations exist**

- Decorations exist only after grid placement.
- Rows and columns are those of the implicit grid that aren't collapsed, and cells are theirs.
- Areas come from `grid-template-areas` (or a subgrid's parent), or from `name-start`/`name-end` lines in both axes, placed as `grid-area: name` would place an item.

**Style**

- All four are one internal pseudo-element, with no layout object. A decoration gets a `PseudoElement` only when its style has animations or transitions.
- When the grid container is styled, matching rules record which kinds of decoration it may have in a new 4-bit ComputedStyle field.
- A decoration's style is resolved with a key that names its row and column numbers (counted from line 1 and from the end) or its area. It inherits from the container and is cached on the container's style.
- `getComputedStyle(grid, '::grid-row(3)')` and the like update layout and return the style of the decoration that the integer, integer pair or name identifies, or nothing.

**Animations**

- Animations, transitions and `@starting-style` run on decorations, from the rendering update in which the decoration first exists.
- A track keeps its animations when tracks after it are added or removed.
- Animation and transition events are sent to the grid container, with a `pseudoElement` such as `::grid-row(2)`.

**Painting**

- The grid container's painter draws decorations after its background and border and before gap decorations, as one cached display item. In a scroll container they are painted in the scrolling contents.
- The order is columns, rows, cells, areas (by first row, then column). Each is an isolated group with `opacity` and `mix-blend-mode`. A blended one makes the stacking context that the grid is in an isolated group, as a blended element does.
- They use `inset` (`auto` is 0, percentages are of the rectangle), `box-shadow`, the background properties (with images and gradients), `border`, `border-image`, `border-radius`, `corner-shape` and `outline`.
- They are clipped by `overflow: clip` as well as by a scroll container.
- In a grid broken across columns or pages, each decoration is broken with the tracks it covers, and `box-decoration-break` says how.
- A `display: grid-lanes` container has decorations for the rows or columns it has. A row or column decoration is as long as the content box.
- The grid repaints when its style changes or it is laid out again.

### Not implemented yet

- `border-shape` and `outline-style: auto` aren't painted, and `background-clip: text` clips everything away, because a decoration has no text.
- `element.animate()` with a `pseudoElement` such as `::grid-row(2)` has no effect.
- The animations of a track before line 1 start again when the number of tracks after it changes.
- In a broken grid lanes container, rows aren't moved to where the breaks put them.
- Decorations aren't added to the grid's ink overflow, so one that reaches outside a grid that is itself outside the viewport may be culled.
- A blended decoration (`mix-blend-mode`) isn't blended with contents of the same stacking context that are below the grid and composited on their own.
- Subgrid geometry is unverified: a subgrid's track collection is used as LayoutGrid hands it out.
- Only the first 1000 tracks in each axis and the first 10000 cells and 1000 areas are decorated, because each decoration resolves its own style.
- Decoration styles that use viewport or container units the grid's own style doesn't use aren't refreshed until the grid restyles.
- The property allow-list isn't enforced: properties that don't apply are cascaded and just not painted. z-index, padding and the like have no effect.
- Two areas whose first cell is the same are painted in the order of their names; the spec doesn't order them.
- Decorations aren't hit tested and aren't in the accessibility tree, as the spec says, and aren't shown in DevTools.
- `display: grid-lanes` is behind Chromium's own `CSSGridLanesLayout` feature, so the tests run with it on (`driver_flags`).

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
git fetch origin 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
git checkout -b incubator/grid-decoration 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/grid-decoration.patch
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
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/css_computed_style_declaration.cc`
- `third_party/blink/renderer/core/css/css_selector.cc`
- `third_party/blink/renderer/core/css/css_selector.h`
- `third_party/blink/renderer/core/css/css_test_helpers.cc`
- `third_party/blink/renderer/core/css/element_rule_collector.cc`
- `third_party/blink/renderer/core/css/grid_decoration.cc`
- `third_party/blink/renderer/core/css/grid_decoration.h`
- `third_party/blink/renderer/core/css/invalidation/rule_invalidation_data_visitor.cc`
- `third_party/blink/renderer/core/css/parser/css_selector_parser.cc`
- `third_party/blink/renderer/core/css/resolver/match_result.h`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/selector_checker.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/pseudo_element.cc`
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/layout/layout_object.cc`
- `third_party/blink/renderer/core/paint/box_background_paint_context.cc`
- `third_party/blink/renderer/core/paint/box_background_paint_context.h`
- `third_party/blink/renderer/core/paint/box_fragment_painter.cc`
- `third_party/blink/renderer/core/paint/box_paint_invalidator.cc`
- `third_party/blink/renderer/core/paint/box_painter.cc`
- `third_party/blink/renderer/core/paint/build.gni`
- `third_party/blink/renderer/core/paint/grid_decoration_painter.cc`
- `third_party/blink/renderer/core/paint/grid_decoration_painter.h`
- `third_party/blink/renderer/core/paint/object_paint_invalidator.cc`
- `third_party/blink/renderer/core/paint/paint_layer.cc`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/platform/graphics/paint/display_item.cc`
- `third_party/blink/renderer/platform/graphics/paint/display_item.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/README.md`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-alignment-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-alignment.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-animation.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-area-boxes-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-area-boxes.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-areas.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-boxes-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-boxes.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-cascade.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-changes.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-clip-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-clip.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-collapsed-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-collapsed.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-cssom.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-display-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-display.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-fragmentation-corners-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-fragmentation-corners.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-fragmentation-moved-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-fragmentation-moved.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-fragmentation-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-fragmentation.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-gap-rules-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-gap-rules.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-hosts.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-ignored-properties-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-ignored-properties.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-inset-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-inset.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-isolation-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-isolation.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-lanes-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-lanes.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-layout.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-manual.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-matching.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-numbers.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-once-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-once.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-around-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-around.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-atomic-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-atomic.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-contents-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-contents.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-groups-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-groups.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-order-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-order.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-tracks-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-paint-tracks.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-parsing.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-properties-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-properties.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-repaint-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-repaint.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-scroll-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-scroll.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-subgrid-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-subgrid.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-subpixel-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-subpixel.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-syntax.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-tracks-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-tracks.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-unaffected.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-writing-modes-ref.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/grid-decoration-writing-modes.html`
- `third_party/blink/web_tests/wpt_internal/grid-decoration/support/helpers.js`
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
out/Default/chrome --enable-blink-features=GridDecoration
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/grid-decoration/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=GridDecoration node tools/run-tests.mjs grid-decoration
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/grid-decoration/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=GridDecoration wpt_internal/grid-decoration
```

## Changes since the last patch

**New**

- Background images, gradients and `border-image` are painted, and load.
- Animations, transitions and `@starting-style` run on decorations.
- Grids broken across columns or pages have decorations, with `box-decoration-break`.
- `display: grid-lanes` containers have decorations.

**Fixed**

- `overflow: clip` clips decorations.
- `mix-blend-mode` no longer blends a decoration with what is behind the grid's stacking context.
- The background and border of a decoration that is broken across columns or pages are drawn like those of an element.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "grid-decoration patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [CSS Grid Decoration](https://github.com/arronei/CSS-Additions/tree/main/grid-decoration) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
