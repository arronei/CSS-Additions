# Try Anchoring to the pointer in Chromium

This folder holds a Chromium patch that implements [Anchoring to the pointer](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`pointer-anchor.patch`](pointer-anchor.patch) · <a href="pointer-anchor.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=pointer-anchor), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-18. |
| Runtime flag | `PointerAnchor` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 72/77 proposal tests; web_tests: 10 tests ran as expected, 1 didn't: New failures: wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 594 tests ran as expected (580 passed, 14 didn't), 1 didn't: New failures: wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 584 tests ran as expected (571 passed, 13 didn't). | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `pointer` keyword to `position-anchor`, which anchors a box to where the user pointed.

**What each document tracks**

- The last pointer position, from trusted mouse and pen input (`pointermove`, `pointerdown`, `pointerup`; touch doesn't set it). It becomes nothing when the mouse leaves the viewport or moves over a child frame, and is nothing while the pointer is locked.
- Whether that pointer is resting. A key event or a click from assistive technology makes it not, until the pointer has moved 8 CSS pixels or is pressed.
- The triggering interaction: the point of the most recent trusted `pointerdown` or `pointerup` from any pointer, or no point after a key event or an assistive-technology click.

**When a point is recorded**

- When an element begins generating boxes with `position-anchor: pointer`.
- When the value changes to `pointer` while it is displayed.
- When its `display` changes back while a transition of `display` to `none` is still running, as for a popover shown again during its exit transition.
- Style recalc records the triggering interaction's point while the frame has transient activation, and otherwise the last pointer position if the pointer is resting.

**Keeping the point in place**

- The first time layout positions the box, the point is mapped from the viewport into its containing block and kept. For a fixed box such as a popover, that is the viewport itself.
- So the box stays with its containing block when anything scrolls, and position fallbacks don't move it.
- A containing block whose transform can't be inverted gives no point. When the containing block changes to a different box, the point is recorded again.

**Anchor positioning**

- A zero-size pointer anchor box becomes the default anchor.
- `anchor()` without a name resolves to the point, and `anchor-size()` without a name uses its fallback.
- `position-area`, `anchor-center`, `position-try-fallbacks` and `position-visibility: anchor-valid` work with it, and named anchors are unchanged.
- With no recorded point, `pointer` behaves as `auto` (the implicit anchor element).

### Not implemented yet

- `position-anchor: match-parent` isn't supported by Chromium at this revision (it doesn't parse), so a box or a pseudo-element with `match-parent` doesn't use its parent's pointer anchor box. Two subtests of position-anchor-pointer-anchor-box.html fail for this: "position-anchor: match-parent on a pseudo-element uses its originating element's point" and "a box with position-anchor: match-parent doesn't record a point of its own"; the older "position-anchor: match-parent uses the parent's pointer anchor box" passes only through the static position (REQUIREMENTS.md, Ambiguity 8).
- The point is mapped into the containing block during the box's first layout, using the containing block's position from its last layout. A containing block created in the same frame (for example an absolutely positioned box with `pointer` inside a popover that opens at the same time) gets the wrong point.
- A change of containing block is noticed during layout, which records the point again there; if that changes whether the box has a point, parts of that layout that already looked for the default anchor element use the old answer until the next layout. A containing block whose layout object is rebuilt counts as a different box.
- The triggering interaction counts as current whenever the frame has transient activation; the spec also requires that activation to have begun at or after the interaction, which isn't checked (REQUIREMENTS.md, Ambiguity 2, says the tests follow the drift example instead). Interest invokers don't set it, and click/auxclick/contextmenu are covered only through the pointerdown/pointerup before them (a contextmenu from the keyboard is covered as a key event).
- HTML integration isn't separate: popovers and dialogs record the point through the style change that displays them, so hiding and showing a popover with no style update in between keeps the old point. HTML doesn't pass the event that caused a box to be shown, and showPopover()/showModal() take no `at` point.
- No DevTools support (the inspector shows no anchor for a box anchored to the pointer, and doesn't warn about an unspanned center track).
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
git fetch origin 82d80ef58c5649e3c0adce480df0e1e476d55c7e
git checkout -b incubator/pointer-anchor 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/pointer-anchor.patch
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
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/out_of_flow_data.cc`
- `third_party/blink/renderer/core/css/out_of_flow_data.h`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.cc`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/document.h`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/element.h`
- `third_party/blink/renderer/core/dom/events/event_dispatcher.cc`
- `third_party/blink/renderer/core/input/event_handler.cc`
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
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-expiry.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-frames.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-interest.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-manual.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-no-interaction.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-parsing.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-popover.html`
- `third_party/blink/web_tests/wpt_internal/pointer-anchor/position-anchor-pointer-record.html`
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

Brought up to the rewritten tests (77 subtests in 10 files, `REQUIREMENTS.md`).

**What changed**

- The last pointer position now becomes nothing when the mouse leaves the viewport or moves over a child frame (each frame keeps its own) and while the pointer is locked.
- A box whose display changes back while a transition of display to none still runs records a new point, which also covers a popover shown again during its exit transition.
- When a box's containing block changes to a different box, layout records the point again, from the current triggering interaction or resting pointer; a box that had no point gets the chance too, since its `OutOfFlowData` is now always created.
- A containing block whose transform can't be inverted gives no point.
- The choice of point moved into `Document::PointerAnchorInitiatingPoint()` so style and layout share it.

**Tests**

- Resynced the tests byte for byte, with the new expiry, frames, interest, record and manual files, `support/pointer.js`, `REQUIREMENTS.md` and `baseline-passes.json`; the proposal's `popover.html` now has the two fixes the patch's copy carried, so those `test_changes` are gone.
- `edge-cases.html` gets a long timeout and two tests: a box that had no point records one when its containing block changes, and a box whose containing block couldn't be mapped into keeps no point when the transform changes.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "pointer-anchor patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Anchoring to the pointer](https://github.com/arronei/CSS-Additions/tree/main/pointer-anchor) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
