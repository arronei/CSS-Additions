# Try Selection behavior in Chromium

This folder holds a Chromium patch that implements [Selection behavior](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`selection.patch`](selection.patch) · <a href="selection.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=selection), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-18: it applied, built, and passed 7 of 7 tests |
| Runtime flag | `SelectionProperty` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: web_tests (the proposal's tests and the patch's own): All 7 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: One new keyword-only CSS property parsed by the generated keyword path. The new code walks ancestors and ranges of nodes already in the document, during selection, paint commit and editing operations that already require clean style and layout; it holds no pointers past the call and adds no GC members. Text is built with StringBuilder from PlainText of sub-ranges whose order is checked before each EphemeralRange is made. No script runs during style or layout, no IPC, nothing crosses frames or origins, and copied text can only lose content, never gain any. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `selection` property (`individual | atomic | skip`, not inherited, initial `individual`). An atomic unit is the outermost element with `selection: atomic` (editing hosts and form controls excepted). A skipped element has `selection: skip`, doesn't contain the selection's anchor node, and isn't editable. Selection.toString(), the selected text used for copy and drag (FrameSelection::SelectedText and SelectedTextForClipboard), and the selection highlight leave out skipped elements; toString() and the selected text also hold the whole of any atomic unit the range holds part of, while the range itself is unchanged. With a pointer, a click or drag end inside an atomic unit, or a drag focus inside a skipped element, goes to the element's nearer edge by which half of its box the pointer is in; a double-click in a unit selects the unit, and a double-clicked word stops at a unit's edge. Moving or extending by character or word steps over an atomic unit (and, when extending, over a skipped element) in one step, so Backspace after a unit in an editing host deletes the whole unit. A press on skipped content inside a selection starts a new selection instead of dragging the old one.

### Not implemented yet

- The HTML put on the clipboard (`SelectedHtmlForClipboard`) still serializes the whole range: skipped elements aren't left out of it and atomic units aren't widened. Plain text is right.
- The highlight leaves out skipped elements, but a selection that script ends inside an atomic unit is painted only up to where the range ends, not over the whole unit.
- Skipped elements and atomic units inside shadow trees aren't found when building `toString()` (the DOM-tree walk doesn't enter shadow roots); the copied text uses the flat tree and does.
- The nearer edge uses the element's bounding box, not its first box, for an element that wraps onto more than one line.
- Extending into a skipped element at its very start stops at its edge first, then steps over it on the next key press.
- A drag that continues after a double-click doesn't treat a unit as one word. Triple-click, Select All and find-in-page are unchanged (as the spec asks for find).
- Forward Delete just before a unit isn't special-cased beyond the general one-step move; it hasn't been checked.
- Sharing, translation and read-aloud use the selected text only where they go through FrameSelection::SelectedText.
- Spelling and grammar suggestions can still offer to replace part of an atomic unit (#holds-ua asks that they don't). A find-in-page match that becomes the selection follows the property only through toString() and the copied text, like any other range.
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
git checkout -b incubator/selection 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/selection.patch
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
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/editing/build.gni`
- `third_party/blink/renderer/core/editing/commands/typing_command.cc`
- `third_party/blink/renderer/core/editing/dom_selection.cc`
- `third_party/blink/renderer/core/editing/frame_selection.cc`
- `third_party/blink/renderer/core/editing/layout_selection.cc`
- `third_party/blink/renderer/core/editing/selection_controller.cc`
- `third_party/blink/renderer/core/editing/selection_modifier.cc`
- `third_party/blink/renderer/core/editing/selection_property.cc`
- `third_party/blink/renderer/core/editing/selection_property.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/selection/README.md`
- `third_party/blink/web_tests/wpt_internal/selection/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-keyboard.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-pointer.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-script.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-copy-manual.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-parsing.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-skip-pointer.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-skip-script.html`
- `third_party/blink/web_tests/wpt_internal/selection/support/selection.js`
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
out/Default/chrome --enable-blink-features=SelectionProperty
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=SelectionProperty node tools/run-tests.mjs selection
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/selection/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=SelectionProperty wpt_internal/selection
```

## Changes since the last patch

Fixed a harness error in edge-cases.html: two cleanup functions returned removeProperty()'s value, which stopped the file after its first test. The spec's new sections (toString() compatibility, selections the user agent makes, and selection in editable content) need no code change beyond what the patch already does; the spelling-suggestion rule is a new gap. The proposal's tests are unchanged.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "selection patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
