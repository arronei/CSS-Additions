# Try CSS Grid Decoration in Chromium

This folder holds a Chromium patch that implements [CSS Grid Decoration](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`grid-decoration.patch`](grid-decoration.patch) · <a href="grid-decoration.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=grid-decoration), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass memory; see the results page. |
| Runtime flag | `GridDecoration` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Pending: Couldn't run: no test results | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 384 tests ran as expected, 35 didn't: New failures: wpt_internal/grid-decoration/grid-decoration-paint-tracks.html, wpt_internal/grid-decoration/grid-decoration-animation.html, wpt_internal/grid-decoration/grid-decoration-repaint.html, wpt_internal/grid-decoration/grid-decoration-boxes.html, wpt_internal/grid-decoration/grid-decoration-subgrid.html, wpt_internal/grid-decoration/grid-decoration-syntax.html, wpt_internal/grid-decoration/grid-decoration-ignored-properties.html, wpt_internal/grid-decoration/grid-decoration-areas.html, wpt_internal/grid-decoration/grid-decoration-clip.html, wpt_internal/grid-decoration/grid-decoration-gap-rules.html, wpt_internal/grid-decoration/grid-decoration-lanes.html, wpt_internal/grid-decoration/grid-decoration-layout.html, wpt_internal/grid-decoration/grid-decoration-subpixel.html, wpt_internal/grid-decoration/grid-decoration-hosts.html, wpt_internal/grid-decoration/grid-decoration-once.html, wpt_internal/grid-decoration/grid-decoration-inset.html, wpt_internal/grid-decoration/grid-decoration-unaffected.html, wpt_internal/grid-decoration/grid-decoration-collapsed.html, wpt_internal/grid-decoration/grid-decoration-properties.html, wpt_internal/grid-decoration/grid-decoration-scroll.html, wpt_internal/grid-decoration/grid-decoration-tracks.html, wpt_internal/grid-decoration/grid-decoration-paint-groups.html, wpt_internal/grid-decoration/grid-decoration-area-boxes.html, wpt_internal/grid-decoration/grid-decoration-matching.html, wpt_internal/grid-decoration/grid-decoration-fragmentation-moved.html, wpt_internal/grid-decoration/grid-decoration-fragmentation.html, wpt_internal/grid-decoration/grid-decoration-cascade.html, wpt_internal/grid-decoration/grid-decoration-alignment.html, wpt_internal/grid-decoration/edge-cases.html, wpt_internal/grid-decoration/grid-decoration-writing-modes.html, wpt_internal/grid-decoration/grid-decoration-paint-order.html, wpt_internal/grid-decoration/grid-decoration-display.html, wpt_internal/grid-decoration/grid-decoration-paint-around.html, wpt_internal/grid-decoration/grid-decoration-paint-atomic.html, wpt_internal/grid-decoration/grid-decoration-cssom.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 380 tests ran as expected. | [Details](RESULTS.md#regressions) |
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

- All four are one internal pseudo-element, with no `PseudoElement` or layout object.
- When the grid container is styled, matching rules record which kinds of decoration it may have in a new 4-bit ComputedStyle field.
- A decoration's style is resolved with a key that names its row and column numbers (counted from line 1 and from the end) or its area. It inherits from the container and is cached on the container's style.
- `getComputedStyle(grid, '::grid-row(3)')` and the like update layout and return the style of the decoration that the integer, integer pair or name identifies, or nothing.

**Painting**

- The grid container's painter draws decorations after its background and border and before gap decorations, as one cached display item. In a scroll container they are painted in the scrolling contents.
- The order is columns, rows, cells, areas (by first row, then column). Each is an isolated group with `opacity` and `mix-blend-mode`.
- They use `inset` (`auto` is 0, percentages are of the rectangle), `box-shadow`, `background-color`, `border`, `border-radius`, `corner-shape` and `outline`.
- The grid repaints when its style changes or it is laid out again.

### Not implemented yet

- Background images and gradients (and so background-blend-mode, background-clip: text and multiple layers) aren't painted: only background-color is, clipped to the border or padding box as the bottom layer's background-clip says. Image painting works from a layout object's own box.
- border-image and border-shape aren't painted, and the decoration's images are never loaded (its style is resolved as for getComputedStyle). outline-style: auto isn't painted.
- Transitions and animations don't run on decorations (they have no element to run on).
- A grid broken across fragmentainers isn't decorated (box-decoration-break has nothing to act on).
- display: grid-lanes containers aren't decorated (they aren't LayoutGrid).
- Decorations aren't added to the grid's ink overflow, so one that reaches outside a grid that is itself outside the viewport may be culled.
- Subgrid geometry is unverified: a subgrid's track collection is used as LayoutGrid hands it out.
- Only the first 1000 tracks in each axis and the first 10000 cells and 1000 areas are decorated, because each decoration resolves its own style.
- Decoration styles that use viewport or container units the grid's own style doesn't use aren't refreshed until the grid restyles.
- The property allow-list isn't enforced: properties that don't apply are cascaded and just not painted. z-index, padding and the like have no effect.
- Two areas whose first cell is the same are painted in the order of their names; the spec doesn't order them.
- Decorations aren't hit tested and aren't in the accessibility tree, as the spec says, and aren't shown in DevTools.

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
git checkout -b incubator/grid-decoration 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/grid-decoration.patch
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
- `third_party/blink/renderer/core/inspector/inspector_dom_agent.cc`
- `third_party/blink/renderer/core/paint/box_fragment_painter.cc`
- `third_party/blink/renderer/core/paint/box_paint_invalidator.cc`
- `third_party/blink/renderer/core/paint/build.gni`
- `third_party/blink/renderer/core/paint/grid_decoration_painter.cc`
- `third_party/blink/renderer/core/paint/grid_decoration_painter.h`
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

First patch.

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
