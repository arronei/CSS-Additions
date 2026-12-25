# Try CSS Fit Priority in Chromium

This folder holds a Chromium patch that implements [CSS Fit Priority](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`fit-priority.patch`](fit-priority.patch) · <a href="fit-priority.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=fit-priority), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. |
| Runtime flag | `FitPriority` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 208/190 proposal tests; web_tests: 10 tests ran as expected, 5 didn't: New failures: wpt_internal/fit-priority/fit-priority-query.html, wpt_internal/fit-priority/fit-priority-intrinsic.html, wpt_internal/fit-priority/fit-priority-collapse.html, wpt_internal/fit-priority/fit-priority-focus.html, wpt_internal/fit-priority/fit-priority-algorithm.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 427 tests ran as expected, 12 didn't: 7 of them also fail without the feature. New failures: wpt_internal/fit-priority/fit-priority-algorithm.html, wpt_internal/fit-priority/fit-priority-query.html, wpt_internal/fit-priority/fit-priority-collapse.html, wpt_internal/fit-priority/fit-priority-intrinsic.html, wpt_internal/fit-priority/fit-priority-focus.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 417 tests ran as expected, 7 didn't: 7 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `overflow-items: hide`, which makes a single-line flex container hide the items that don't fit, lowest `fit-priority` first.

**Which items hide**

- `always` items stay.
- `when-hidden` indicators show only while something is hidden.
- A focused item is kept.

**Layout and accessibility**

- Hidden items are laid out in a hidden-due-to-layout space, so they take no room or gap.
- They aren't painted, hit, focused, exposed to accessibility or given client rects.
- Row intrinsic sizes leave out what can be hidden.

**Container queries**

- `container-type: fit-state` and `@container fit-state(hidden-items …)` answer from a post-layout snapshot.

### Not implemented yet

- Fragmented flex containers (printing, multicol) hide nothing: the algorithm runs only without block fragmentation.
- A column container's min-content main size isn't changed (Ambiguity 6); only row intrinsic sizes leave items out. The test "the automatic minimum height of a column" is expected to fail.
- A popover or modal dialog in the top layer inside a hidden item can't be hit or focused, but may stay painted after the item is hidden, since pre-paint doesn't revisit the top layer.
- `container-type: inherit` (and `revert`) doesn't carry fit-state, which is kept in its own field because ContainerType's bits are full.
- `focus()` and Tab right after a change and before the next layout use the previous layout's hidden set.
- offsetWidth, innerText, checkVisibility(), find-in-page, IntersectionObserver and Range client rects of text in a hidden item aren't changed (Ambiguity 7); getClientRects() and getBoundingClientRect() of elements are.
- Accessibility is told of an item that is hidden or shown in a task posted after layout; when the container stops hiding (overflow-items: show, wrap), its items aren't told individually.
- A fit-state snapshot change restyles the container's whole subtree rather than only the elements that query it.
- `visibility: collapse` items aren't supported by Chrome, so the collapse subtests stay PRECONDITION_FAILED.
- An absolutely positioned row container gets a fixed inline size, so it counts as having a definite size: with room for its max-content size, percentage gaps that overflow it still hide items.
- A row whose width comes from its contents asks for its own max-content size during layout (cached, but not free).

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
git checkout -b incubator/fit-priority 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/fit-priority.patch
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
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/container_query_evaluator.cc`
- `third_party/blink/renderer/core/css/container_selector.cc`
- `third_party/blink/renderer/core/css/container_selector.h`
- `third_party/blink/renderer/core/css/css_identifier_value_mappings.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/media_feature_names.json5`
- `third_party/blink/renderer/core/css/media_query_evaluator.cc`
- `third_party/blink/renderer/core/css/media_query_exp.cc`
- `third_party/blink/renderer/core/css/parser/container_query_parser.cc`
- `third_party/blink/renderer/core/css/parser/media_query_parser.cc`
- `third_party/blink/renderer/core/css/properties/css_parsing_utils.cc`
- `third_party/blink/renderer/core/css/properties/longhands/fit_priority_longhands.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.h`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/layout/build.gni`
- `third_party/blink/renderer/core/layout/flex/fit_priority.cc`
- `third_party/blink/renderer/core/layout/flex/fit_priority.h`
- `third_party/blink/renderer/core/layout/flex/flex_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/flex/flex_layout_algorithm.h`
- `third_party/blink/renderer/core/paint/box_fragment_painter.cc`
- `third_party/blink/renderer/core/paint/pre_paint_tree_walk.cc`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/fit-priority/README.md`
- `third_party/blink/web_tests/wpt_internal/fit-priority/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/fit-priority/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/fit-priority/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-algorithm.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-changes.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-collapse.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-computed.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-fit.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-focus.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-hidden-boxes.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-hidden-items.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-intrinsic.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-manual.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-order.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-paint-ref.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-paint.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-parsing.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-query.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/fit-priority-sizes.html`
- `third_party/blink/web_tests/wpt_internal/fit-priority/support/helpers.js`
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
out/Default/chrome --enable-blink-features=FitPriority
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/fit-priority/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=FitPriority node tools/run-tests.mjs fit-priority
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/fit-priority/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=FitPriority wpt_internal/fit-priority
```

## Changes since the last patch

Items now hide in more cases where room is limited, and the tests are re-synced.

**What changed**

- Items are now hidden whenever the room is limited, also when the main size comes from the contents (float, inline-flex, fit-content, min-content, an unstretched item, max-width or max-height with an auto size) and is less than the max-content size; if it isn't less, only the indicators are hidden, even when percentage gaps overflow.
- A column whose height comes from max-height keeps that height when items are hidden.

**Tests**

- Tests re-synced from 61a2369 (10 new subtests in `fit-priority-intrinsic.html`).

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "fit-priority patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [CSS Fit Priority](https://github.com/arronei/CSS-Additions/tree/main/fit-priority) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
