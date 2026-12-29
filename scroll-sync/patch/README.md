# Try Scroll synchronization in Chromium

This folder holds a Chromium patch that implements [Scroll synchronization](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`scroll-sync.patch`](scroll-sync.patch) · <a href="scroll-sync.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=scroll-sync), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | **Latest run 2026-12-26 on Chromium 37b5b9c89f:** didn't pass works, memory; see the results page. |
| Runtime flag | `ScrollSync` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 239/244 proposal tests; web_tests: 22 tests ran as expected, 2 didn't: New failures: wpt_internal/scroll-sync/scroll-sync-held-user-input.html, wpt_internal/scroll-sync/scroll-sync-examples.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 565 tests ran as expected, 3 didn't: Unsteady: external/wpt/css/cssom-view/cssom-geometryutils-connected-callback.html. New failures: wpt_internal/scroll-sync/scroll-sync-examples.html, wpt_internal/scroll-sync/scroll-sync-held-user-input.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 544 tests ran as expected. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `scroll-sync` shorthand and its four longhands, which make scroll containers scroll together, gated on the `ScrollSync` runtime feature.

**Properties**

- `scroll-sync-name`: `none | <dashed-ident>#`, tree-scoped.
- `scroll-sync-axis`: `[block | inline | x | y | both]#`.
- `scroll-sync-mode`: `[offset | proportional]#`.
- `scroll-sync-scope`: `none | all | <dashed-ident>#`.
- The shorthand drops an item's default axis and mode when it serializes. All animate discretely.
- Axis and mode repeat to match the names, `x` and `y` resolve to a logical axis from the synced box's writing mode, and a later entry wins an axis.

**Scrolling a group**

- When a scroll container changes its scroll offset (the viewport, for the root element), `PaintLayerScrollableArea::UpdateScrollOffset` records it as the leader, whether or not it is in a group.
- Before the box's own scroll event is queued, every other member synced with it on a moved logical axis is scrolled, in shadow-including tree order. Members have the same tree-scoped name and the same sync scope, found the way `anchor-scope` is.
- That scroll is instant, unsnapped and programmatic. It goes by offset from the start edge in CSS pixels, or by proportion when both entries are `proportional`.
- A guard flag stops members from scrolling each other back.
- Clamping and scroll anchoring are layout scrolls: they neither move the group nor change the leader.

**Members with different lengths**

- Each synced box keeps a held offset per axis (`#held`), dropped only when its range reaches it or its group name, sync scope or box changes.
- A scroll by a distance moves the group position by that distance, limited to the group range.
- On the main thread (arrow and page keys, through `ScrollableArea::UserScroll`) that is the whole, unclamped distance. So keys on a member at its end move the group on, and chain to an ancestor only at the group's end.
- For compositor scrolls it is what the box moved.

**Joining a group**

- This runs once per rendering update, after the last style and layout update and resize observations and before paint, in `LocalFrameView::UpdateLifecyclePhasesInternal`.
- When an element joins a group on an axis (its name, scope or box changed), or its maximum scroll offset changes, the group is lined up with the leader of the members that didn't join.
- That leader is the most recently scrolled one, passing over members with nothing to scroll, or the first in tree order.
- A held box first goes to its held offset or new end.

**Snapping and anchoring**

- `ScrollableArea::PerformSnapping` doesn't snap a box on an axis on which it holds an offset or, after layout, on which it follows.
- Scroll anchoring doesn't run in a pane synced on its block axis.

### Not implemented yet

- Compositor-thread scrolls (wheel, touch, compositor-driven fling): the compositor doesn't tell the main thread the distance past the end of a box's range, and chains to the ancestor itself, so a wheel or touch scroll on a member at its end, or by more than a held member's own range, moves the group only by what the box moved, and the ancestor scrolls; the compositor also snaps a held box at the end of a gesture. Moving the group on the compositor thread (the same-frame guarantee for threaded scrolls) is not implemented either: targets can lag a frame during a fling.
- Arrow and page keys handled for a member at its end or holding an offset move the group instantly, not as a smooth animation step by step. The viewport's key scrolls go through RootFrameViewport and aren't handled that way.
- The joining, layout-change, snapping and scroll-anchoring rules, and each scroll of a member, collect every scroll container of the frame (no group index).
- A scrollbar thumb drag counts as a scroll to a position only when Blink sees the thumb as pressed; compositor-thread thumb drags may count as scrolls by a distance.
- Pinch zoom: the viewport group uses the layout viewport's offset, which is what the spec asks, but this wasn't checked.
- Typed OM (attributeStyleMap) has no special handling for the tree-scoped 'all' of scroll-sync-scope beyond what anchor-scope gets.
- webexposed css-property-listing expectations are not updated.
- The make_computed_style_base.py ALIGNMENT_ORDER list gains '`Vector<CSSValueID>`' for the axis and mode fields.
- Not verified by building: the hand-written C++ was checked by reading headers at the base revision; the joining step's extra lifecycle pass (scrolling after pre-paint and repeating the loop) and the discrete animation path weren't run.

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
git checkout -b incubator/scroll-sync 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/scroll-sync.patch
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
- `third_party/blink/renderer/build/scripts/core/style/make_computed_style_base.py`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/cssom/style_property_map.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/properties/shorthands/shorthands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.h`
- `third_party/blink/renderer/core/css/style_property_serializer.cc`
- `third_party/blink/renderer/core/frame/local_frame_view.cc`
- `third_party/blink/renderer/core/paint/paint_layer_scrollable_area.cc`
- `third_party/blink/renderer/core/scroll/build.gni`
- `third_party/blink/renderer/core/scroll/css_scroll_sync.cc`
- `third_party/blink/renderer/core/scroll/css_scroll_sync.h`
- `third_party/blink/renderer/core/scroll/scrollable_area.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/README.md`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-animation.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-axes.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-computed.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-example-minimap.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-examples.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-group-position.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-groups.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-held-user-input.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-held.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-joining.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-layout-changes.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-modes.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-one-document.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-parsing.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-scope.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-snap-and-anchor.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-synchronizing.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-triggers.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-user-scrolling-manual.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-viewport-body.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-viewport-joining.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-viewport-quirks.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-viewport-writing-mode.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/scroll-sync-viewport.html`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/support/fixture.js`
- `third_party/blink/web_tests/wpt_internal/scroll-sync/support/reference-model.js`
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
out/Default/chrome --enable-blink-features=ScrollSync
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ScrollSync node tools/run-tests.mjs scroll-sync
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/scroll-sync/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ScrollSync wpt_internal/scroll-sync
```

## Changes since the last patch

Brought up to the reviewed spec and tests (CSS-Additions ac5984b).

- Scrolls of synced boxes in no group are recorded for the leader.
- Clamping and anchoring no longer sync or change the leader.
- Leaders with nothing to scroll are passed over. 'Joined' now means the element's name, scope or box changed.
- The held offset is dropped only when the range reaches it or on such a change, or when the element stops being a member, and a held box goes to its held offset or new end when its range changes.
- A scroll by a distance is the group position plus the distance limited to the group range, with a new main-thread hook in `ScrollableArea::UserScroll` for the unclamped key distance and chaining only at the group's end.
- Targets are moved in shadow-including tree order, before the source's scroll event is queued.
- The joining step moved from every style and layout update to once per rendering update after resize observations and before paint.
- Snap checks are per axis, for held boxes too, in `ScrollableArea::PerformSnapping` (replacing the whole-box skip in `ExecutePendingSnapUpdates`).
- Discrete animation needs no code (the properties are valid in keyframes and have equality cases).
- Re-synced every test file, including the new ones, and extended `edge-cases.html`; the `test_changes` entry for `scroll-sync-computed.html` is gone, since the proposal's test now fixes it.

**After review**

- When the group correction moves a source box inside its own scroll (a held box sent back to its end), `ScrollableArea::ScrollOffsetChanged` now gives the scroll animator the corrected offset instead of the stale one, so the next animated scroll doesn't jump; and when the joining step scrolls and repeats the lifecycle loop, the post-layout snapshot steps run again, as after resize observations, so scroll timelines don't lag a frame.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "scroll-sync patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Scroll synchronization](https://github.com/arronei/CSS-Additions/tree/main/scroll-sync) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
