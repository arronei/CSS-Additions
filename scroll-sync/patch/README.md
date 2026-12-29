# Try Scroll synchronization in Chromium

This folder holds a Chromium patch that implements [Scroll synchronization](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`scroll-sync.patch`](scroll-sync.patch) · <a href="scroll-sync.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=scroll-sync), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Built; passed 239 of 244 tests.** See the Checks table and the results page. |
| Runtime flag | `ScrollSync` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): 4 tests ran as expected, 2 didn't: New failures: wpt_internal/scroll-sync/scroll-sync-group-position.html, wpt_internal/scroll-sync/scroll-sync-computed.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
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
- The wheel works the same way over a member that is at its end or holds an offset: `MouseWheelEventManager` gives the event, if no listener canceled it, to `CSSScrollSync::HandleWheelEvent`, which finds the first box in the scroll chain that can scroll or whose group can move. Members with less to scroll than their group are registered as blocking wheel event targets, so the compositor asks first.
- For other compositor scrolls it is what the box moved.
- Group positions and proportions use the rounded offset that script reads.

**Joining a group**

- This runs once per rendering update, after the last style and layout update and resize observations and before paint, in `LocalFrameView::UpdateLifecyclePhasesInternal`.
- When an element joins a group on an axis (its name, scope or box changed), or its maximum scroll offset changes, the group is lined up with the leader of the members that didn't join.
- That leader is the most recently scrolled one, passing over members with nothing to scroll, or the first in tree order.
- A held box first goes to its held offset or new end.

**Snapping and anchoring**

- `ScrollableArea::PerformSnapping` doesn't snap a box on an axis on which it holds an offset or, after layout, on which it follows.
- Scroll anchoring doesn't run in a pane synced on its block axis.

### Not implemented yet

- Wheel: a turn of the wheel that starts over a member that is at its end or holds an offset moves the group on the main thread, instantly rather than smoothly.
  - A single gesture that starts inside the member's own range and passes its end stops there until the next gesture, because the compositor is already scrolling and doesn't tell the main thread the distance past the end.
  - Touch panning and flings have the same limit: they move the group only by what the box moved, and the ancestor scrolls.
  - Moving the group on the compositor thread isn't implemented, so members can lag a frame during a fling.
- While a member has less to scroll than its group, the wheel over it waits for the main thread, as it does with a wheel event listener that isn't passive. Other members and pages scroll as before.
- Arrow and page keys handled for a member at its end or holding an offset move the group instantly, not as a smooth animation step by step. The viewport's key scrolls go through RootFrameViewport and aren't handled that way.
- The joining, layout-change, snapping and scroll-anchoring rules, and each scroll of a member, collect every scroll container of the frame (no group index).
- A scrollbar thumb drag counts as a scroll to a position only when Blink sees the thumb as pressed; compositor-thread thumb drags may count as scrolls by a distance.
- Pinch zoom: the viewport group uses the layout viewport's offset, which is what the spec asks, but this wasn't checked.
- Typed OM (attributeStyleMap) has no special handling for the tree-scoped 'all' of scroll-sync-scope beyond what anchor-scope gets.
- Chromium's list of CSS properties (webexposed/css-property-listing) is not updated.
- The make_computed_style_base.py ALIGNMENT_ORDER list gains '`Vector<CSSValueID>`' for the axis and mode fields.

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
git checkout -b incubator/scroll-sync 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/scroll-sync.patch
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
- `third_party/blink/renderer/core/input/mouse_wheel_event_manager.cc`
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

The wheel over a member that is stopped at its end now moves its group, and proportions follow the offset that script reads.

- `CSSScrollSync::HandleWheelEvent` handles the wheel on the main thread for members at their end or holding an offset, with nested scroll containers, `overscroll-behavior`, Shift and diagonal scrolls taken into account.
- Members with less to scroll than their group are registered as blocking wheel event targets, once per rendering update, and removed again when they no longer need it.
- The group position and scroll proportion come from the web-exposed offset, as the spec now says.
- A scroll of less than a pixel no longer counts as the end of the group.
- `edge-cases.html` has five new subtests: a canceled wheel event, a scroll container in a member, a member whose longer partner is gone, a member with nothing to scroll, and rounding.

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
