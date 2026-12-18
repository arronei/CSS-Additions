# Try Anchoring to the pointer in Chromium

This folder holds a Chromium patch that implements [Anchoring to the pointer](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`pointer-anchor.patch`](pointer-anchor.patch) · <a href="pointer-anchor.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=pointer-anchor), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `PointerAnchor` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): 4 tests ran as expected, 2 didn't: New failures: wpt_internal/pointer-anchor/position-anchor-pointer-popover.html, wpt_internal/pointer-anchor/edge-cases.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new parsing of untrusted input beyond one keyword in an existing property parser. The pointer position comes only from trusted pointer events fired at the same document (client coordinates the page already receives), so nothing crosses a frame or origin boundary. New state is plain values (std::optional<gfx::PointF>, PhysicalOffset) on Document and OutOfFlowData; the containing block is held as a WeakMember and only compared, never dereferenced. Mapping into the containing block reads geometry during layout (AbsoluteToLocalPoint, scroll offsets) but runs no script and changes no layout tree. No IPC, no integer arithmetic beyond LayoutUnit conversions, which saturate. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `pointer` keyword to `position-anchor`. Each document keeps a last pointer position from trusted mouse and pen input (pointermove, pointerdown, pointerup; touch doesn't set it), whether that pointer is resting (a key event or a click from assistive technology makes it not, until the pointer has moved 8 CSS pixels or is pressed), and a triggering interaction: the point of the most recent trusted pointerdown or pointerup from any pointer, or no point after a key event or an assistive-technology click. When an element begins generating boxes with `position-anchor: pointer`, or the value changes to `pointer` while it is displayed, style recalc records the triggering interaction's point while the frame has transient activation, and otherwise the last pointer position if the pointer is resting. The first time layout positions the box, the point is mapped from the viewport into its containing block (the viewport itself for a fixed box such as a popover) and kept, so the box stays with its containing block when anything scrolls and position fallbacks don't move it. Anchor positioning then uses a zero-size pointer anchor box as the default anchor: `anchor()` without a name resolves to the point, `anchor-size()` without a name uses its fallback, `position-area`, `anchor-center`, `position-try-fallbacks` and `position-visibility: anchor-valid` work with it, and named anchors are unchanged. With no recorded point, `pointer` behaves as `auto` (the implicit anchor element).

### Not implemented yet

- The point is mapped into the containing block during the box's first layout, using the containing block's position from its last layout. A containing block created in the same frame (for example an absolutely positioned box with `pointer` inside a popover that opens at the same time) gets the wrong point. Non-invertible transforms aren't detected.
- The last pointer position isn't cleared when the pointer leaves the viewport or moves over a child frame.
- The triggering interaction counts as current whenever the frame has transient activation; the spec also requires that activation to have begun at or after the interaction, which isn't checked. Interest invokers don't set it, and click/auxclick/contextmenu are covered only through the pointerdown/pointerup before them (a contextmenu from the keyboard is covered as a key event).
- The last pointer position isn't cleared while the pointer is locked.
- HTML integration isn't separate: popovers and dialogs record the point through the style change that displays them, so hiding and showing a popover with no style update in between, or showing it again during an exit transition (for any box, as the spec now requires), keeps the old point. HTML doesn't pass the event that caused a box to be shown, and showPopover()/showModal() take no `at` point.
- A box whose layout tree is rebuilt for another reason while it stays displayed keeps its point, as it should; but a change of containing block maps the originally recorded viewport point into the new containing block instead of recording the current pointer position.
- No DevTools support (the inspector shows no anchor for a box anchored to the pointer).
- Not verified by a build: written by reading the code.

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
git checkout -b incubator/pointer-anchor 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/pointer-anchor.patch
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
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/out_of_flow_data.cc`
- `third_party/blink/renderer/core/css/out_of_flow_data.h`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.cc`
- `third_party/blink/renderer/core/dom/document.h`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/dom/events/event_dispatcher.cc`
- `third_party/blink/renderer/core/input/keyboard_event_manager.cc`
- `third_party/blink/renderer/core/input/pointer_event_manager.cc`
- `third_party/blink/renderer/core/layout/anchor_evaluator_impl.cc`
- `third_party/blink/renderer/core/layout/anchor_evaluator_impl.h`
- `third_party/blink/renderer/core/layout/layout_box.cc`
- `third_party/blink/renderer/core/layout/layout_box_model_object.cc`
- `third_party/blink/renderer/core/layout/out_of_flow_layout_part.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/style_position_anchor.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/README.md`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-no-interaction.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-parsing.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-popover.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-scroll.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-triggering-interaction.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/support/pointer.js`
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
out/Default/chrome --enable-blink-features=PointerAnchor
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=PointerAnchor node tools/run-tests.mjs pointer-anchor
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/pointer-anchor/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=PointerAnchor wpt_internal/pointer-anchor
```

## Changes since the last patch

Follows the spec's new triggering interaction: a box shown while a click or key press is still current (transient activation) uses that action's point, or no point for a key press, instead of the last pointer position, so a popover shown after the pointer drifted opens where the click was. Only a mouse or a pen sets the last pointer position now (any pointer, not just the primary one), and after keyboard input the pointer counts as resting again only after it moves 8 CSS pixels or is pressed. Resynced the tests (new position-anchor-pointer-triggering-interaction.html). In the patch's copy of position-anchor-pointer-popover.html, fixed a cleanup function that returned a value (a harness error that stopped the file) and moved two tests that rely on the last pointer position before the tests that click and press keys (see test_changes). edge-cases.html gets the same cleanup fix, its keyboard test moves to the end and now checks that a click restores a point, and a new test checks a click's point after the pointer moves.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "pointer-anchor patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
