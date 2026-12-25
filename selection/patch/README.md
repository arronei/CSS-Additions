# Try Selection behavior in Chromium

This folder holds a Chromium patch that implements [Selection behavior](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`selection.patch`](selection.patch) · <a href="selection.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=selection), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-18. |
| Runtime flag | `SelectionProperty` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 156/170 proposal tests; web_tests: 20 tests ran as expected, 7 didn't: New failures: wpt_internal/selection/selection-skip-keyboard.html, wpt_internal/selection/selection-skip-pointer-ends.html, wpt_internal/selection/edge-cases.html, wpt_internal/selection/selection-unaffected.html, wpt_internal/selection/selection-clipboard.https.html, wpt_internal/selection/selection-atomic-typing.html, wpt_internal/selection/selection-atomic-geometry.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 981 tests ran as expected (970 passed, 11 didn't), 18 didn't: 10 of them also fail without the feature. New failures: wpt_internal/selection/selection-skip-pointer-ends.html, wpt_internal/selection/selection-atomic-geometry.html, wpt_internal/selection/selection-clipboard.https.html, wpt_internal/selection/selection-skip-keyboard.html, wpt_internal/selection/edge-cases.html, wpt_internal/selection/selection-atomic-typing.html, wpt_internal/selection/selection-unaffected.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 961 tests ran as expected (950 passed, 11 didn't), 11 didn't: 10 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `selection` property (`individual | atomic | skip`), which makes elements select as a whole or be left out of a selection. It isn't inherited, and its initial value is `individual`.

**Atomic units**

- A unit is the outermost element with `selection: atomic` in the flat tree, other than an `input` or a `textarea`.
- The walk stops at an editing host, so only units in that host count, and an editing host is never a unit.
- A unit has no effect on a selection anchored in an editing host inside it.

**Skipped elements**

- A skipped element has `selection: skip` and doesn't contain the selection's anchor in the flat tree.
- It isn't an editing host or in one, which includes a `contenteditable=false` element in a host and a document in design mode.

**Selected text and highlight**

- This covers `Selection.toString()`, the text used for copy, cut and drag, and the highlight.
- They hold the whole of each unit that the range holds a rendered character or an image of.
- They leave out skipped elements as if they weren't rendered, with one space or a line break where one was.
- The range itself is unchanged.

**Mouse**

- A caret, a drag's anchor or a focus that lands in a unit, and a focus that lands in a skipped element, goes to the element's nearer edge. That depends on which half of its box the pointer is in, in the inline direction of the text around it.
- A drag or a triple-click doesn't anchor the selection in a skipped element the press wasn't in.
- A double-click selects a whole unit, and stops at the edges of units and skip elements. A triple-click in a skip element selects only what is in it.
- A press on skipped content inside a selection starts a new selection instead of dragging the old one.

**Keyboard and `modify()`**

- Moving or extending by character or word steps over a unit in one step, with a word boundary at each edge of a unit.
- Extending goes past a skipped element and takes the next character or word.
- Moving or extending by line puts an end that would be inside one at its nearer edge.
- Select All doesn't anchor the selection in a skipped element that the document starts with.

**Editing**

- In an editing host, deleting, Backspace, Delete, cutting, typing over and pasting over a selection remove the whole of each unit that the range holds part of.
- Text typed just before or after a unit goes outside it.

### Not implemented yet

- The HTML put on the clipboard and in a drag (`SelectedHtmlForClipboard` and the drag data) still serializes the whole range: skipped elements aren't left out of it and atomic units aren't widened. Plain text is right. The HTML assertions of selection-clipboard.https.html fail for this.
- Pasting beside a unit: only typed text (InsertTextCommand) is moved outside the unit; pasted content (ReplaceSelectionCommand) at a unit's edge can still go into it. Pasting over a selection does remove whole units (it deletes through DeleteSelectionCommand).
- Touch: long-press, tap and selection handles aren't adjusted (the mouse press, drag, double- and triple-click are). A word selected by a right-click (context menu) isn't adjusted either.
- The nearer edge uses the element's bounding box, not its first box, for an element on more than one line (the spec's open issue #issue-lines; the tests accept either edge).
- `toString()` walks the DOM tree: a range that lies inside a shadow tree within a unit in the light tree isn't widened to that unit (the flat-tree paint and copy paths are).
- In bidi text, when Blink's bidi adjustment of a drag moves an end, the adjusted end isn't checked again against units and skipped elements.
- Spelling and grammar suggestions can still offer to replace part of an atomic unit (#holds-ua asks that they don't). Sharing, translation and read-aloud use the selected text only where they go through FrameSelection::SelectedText.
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
git checkout -b incubator/selection 82d80ef58c5649e3c0adce480df0e1e476d55c7e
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
- `third_party/blink/renderer/core/editing/commands/delete_selection_command.cc`
- `third_party/blink/renderer/core/editing/commands/delete_selection_options.cc`
- `third_party/blink/renderer/core/editing/commands/delete_selection_options.h`
- `third_party/blink/renderer/core/editing/commands/insert_text_command.cc`
- `third_party/blink/renderer/core/editing/commands/replace_selection_command.cc`
- `third_party/blink/renderer/core/editing/commands/typing_command.cc`
- `third_party/blink/renderer/core/editing/dom_selection.cc`
- `third_party/blink/renderer/core/editing/editor.cc`
- `third_party/blink/renderer/core/editing/frame_selection.cc`
- `third_party/blink/renderer/core/editing/layout_selection.cc`
- `third_party/blink/renderer/core/editing/selection_controller.cc`
- `third_party/blink/renderer/core/editing/selection_controller.h`
- `third_party/blink/renderer/core/editing/selection_modifier.cc`
- `third_party/blink/renderer/core/editing/selection_property.cc`
- `third_party/blink/renderer/core/editing/selection_property.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/selection/README.md`
- `third_party/blink/web_tests/wpt_internal/selection/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/selection/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/selection/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-animation.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-editing.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-geometry.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-keyboard.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-pointer.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-script.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-typing.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-atomic-words.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-clipboard.https.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-copy-manual.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-documents.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-find.tentative.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-highlight-atomic-ref.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-highlight-atomic.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-highlight-image-ref.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-highlight-image.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-highlight-skip-anchored-ref.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-highlight-skip-anchored.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-highlight-skip-ref.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-highlight-skip.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-holds-script.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-parsing.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-select-all.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-shadow.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-skip-editing.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-skip-keyboard.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-skip-pointer-ends.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-skip-pointer.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-skip-script.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-unaffected.html`
- `third_party/blink/web_tests/wpt_internal/selection/selection-user-select.html`
- `third_party/blink/web_tests/wpt_internal/selection/support/reference-model.js`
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
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/selection/polyfill): compare your build against it in another browser.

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

Brought up to the reviewed spec and its rewritten tests (170 subtests).

**What changed**

- atomic now excludes only input and textarea (a button can be a unit).
- Every ancestor walk uses the flat tree and the atomic walk stops at an editing host, so units in a host count whatever the host's value and an editing host or input in a unit works as usual.
- skip is off anywhere inside an editing host (contenteditable=false and design mode included).
- The nearer edge follows the direction and writing mode of the text around the unit, also in right-to-left vertical text.
- New:
  - Extending past a skipped element takes the next character or word in the same step.
  - Word boundaries at unit edges for the keyboard and `modify()`.
  - Moving and extending by line to the nearer edge.
  - Whole-unit removal for delete, Backspace, Delete, cut, typing over and pasting over (in `DeleteSelectionCommand`).
  - Typed text at a unit's edge goes outside it (`InsertTextCommand`).
  - Double-click word boundaries and triple-click rules for skip.
  - A drag that starts just after a skipped element isn't anchored in it.
  - Select All isn't anchored in a leading skipped element.
  - Images count as part of a unit.
  - The whole unit is painted when script ends a selection inside it.
  - A skipped phrase leaves one space and a skipped block a paragraph break.
- Mouse adjustments now happen in one place, `SelectionController::SetNonDirectionalSelectionIfNeeded`, from the press node, pointer and click count recorded on the press.
- Every edit to a shared file is now a pure insertion (the earlier edits to `selection_controller.cc`, `layout_selection.cc` and `typing_command.cc` were rewritten; `typing_command.cc` is no longer touched).
- Only the user's own delete, cut, type-over and paste-over widen to whole units; deletes inside other editing commands don't, so indenting or listing through a unit loses nothing.
- Typing beside an empty unit keeps its line break.

**Tests**

- Tests resynced from the proposal; `edge-cases.html`'s last test now expects the step past a skipped element to take the next character, and it gains tests for typing beside a unit with no text next to it and `execCommand('delete')` over part of a unit.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "selection patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Selection behavior](https://github.com/arronei/CSS-Additions/tree/main/selection) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
