# Try Copying truncated text in Chromium

This folder holds a Chromium patch that implements [Copying truncated text](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`truncated-text-copy.patch`](truncated-text-copy.patch) · <a href="truncated-text-copy.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=truncated-text-copy), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2027-01-01: it applied, built, and passed 75 of 75 tests |
| Runtime flag | `TruncatedTextCopy` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 75/75 proposal tests; web_tests: All 11 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 314 tests ran as expected (310 passed, 4 didn't), 10 didn't: 5 of them also fail without the feature. Unsteady: external/wpt/clipboard-apis/async-svg-read-write.tentative.https.html, external/wpt/clipboard-apis/async-html-script-removal.https.html, external/wpt/clipboard-apis/async-write-blobs-read-blobs.https.html, external/wpt/clipboard-apis/async-write-html-read-html.https.html. New failures: external/wpt/clipboard-apis/async-navigator-clipboard-basics.https.html, external/wpt/clipboard-apis/async-navigator-clipboard-write-domstring.https.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 305 tests ran as expected (301 passed, 4 didn't), 8 didn't: 5 of them also fail without the feature. Unsteady: external/wpt/clipboard-apis/async-svg-read-write.tentative.https.html, external/wpt/clipboard-apis/async-write-image-read-image.https.html. New failures: external/wpt/clipboard-apis/async-navigator-clipboard-write-domstring.https.html, external/wpt/clipboard-apis/async-navigator-clipboard-basics.https.html | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the proposal's extended copy as a Blink editing command, `CopyWithHiddenText`, and makes an ellipsis one position for selection, behind the `TruncatedTextCopy` runtime feature, which CSSAdditions implies.

**Selecting at an ellipsis**

- A point on a `text-overflow` or `line-clamp` ellipsis now resolves to its truncation point, instead of a position in the hidden text under it.
- So a drag that starts or ends on the ellipsis, a click on it, and `caretPositionFromPoint()` stop where the visible text stops.
- A double click on it puts a caret there instead of selecting the word it cuts.

**What the command copies**

- It is enabled when the selection reaches the truncation point of a line that ends in an ellipsis.
- It copies the selection plus each such ellipsis's hidden run, which starts at its first hidden character.
- For `text-overflow` the run goes to the end of the content laid out on that line, across the end of any inline element, stopping before a forced break. For `line-clamp` it goes to the end of the box it applies to.
- When the selection has no visible text (a caret on the truncation point, or a selection that starts there), it also takes the visible part of the word the ellipsis cuts through, unless whitespace touches the ellipsis.

**How it works**

- The truncation points come from the inline layout: the visible part of the text the ellipsis cuts, found beside the hidden item for its whole text, mapped to the DOM.
- The command fires one ordinary `copy` event, which a page can cancel to set the clipboard itself.
- It then serializes the extended range the way a selection is serialized for the clipboard, so `user-select: none` and `display: none` content stays out.

**Where it is available**

- It is supported only from the browser (menu or key binding), not from the DOM, so `document.execCommand()` and `queryCommandSupported()` don't see it.
- Plain copy is unchanged.
- In content_shell it runs with `testRunner.execCommand('CopyWithHiddenText')`.

### Not implemented yet

- No browser UI.
  - The context menu item ("Copy with hidden text", shown only when the selection includes an ellipsis, optionally with a character count), the touch toolbar entry and any shortcut need chrome/app strings and command ids and a ContextMenuParams flag through content/, which this sparse checkout doesn't have.
  - The command exists for the browser to call, by name, through the existing ExecuteEditCommand path.
- Which selections offer the command: a selection that ends exactly where the visible text ends, also one made by script, still counts as including the ellipsis, though the spec asks for a gesture that ends on it. The ellipsis is highlighted only for a gesture, as the spec says.
- The highlight after a gesture works for the mouse, not for touch handles or for a double click on the ellipsis alone, and not for a drag that starts on an ellipsis whose truncation point is between two elements.
- The arrow keys don't step over the text hidden on a line that shows text on both sides of it (mixed directions), or inside a hidden inline block; they go through it one character at a time. In editable text they always do.
- Autoscroll during a drag near the box's edge can still show hidden text.
- Only the first fragment of a block-fragmented inline formatting context (multicol, printing) is searched for ellipses.
- The attached word uses Blink's word boundaries, so punctuation right before the ellipsis (for example a hyphen) can count as the word.
- The MappedEditingCommands histogram enum isn't updated for the new command id (141). The previous command, PasteFromImageUrl, isn't in it either.
- The double click's mapping from the hit-tested point into the block isn't tested under transforms.
- A line in a line-clamp box is always treated as clamped, even if the ellipsis on it comes from text-overflow, so a copy from it goes on to the end of the box.
- The tests run only with Blink's CSSLineClamp feature on; there is no virtual suite with it off.
- Not a gap, but a difference that the spec asks for: a selection that runs past an ellipsis includes and highlights it, so seven of Chromium's own tests (`editing/selection/*text-overflow-ellipsis*`), which expect it unhighlighted, fail with the feature on. They pass with it off.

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
git checkout -b incubator/truncated-text-copy 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/truncated-text-copy.patch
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
- `third_party/blink/renderer/core/editing/build.gni`
- `third_party/blink/renderer/core/editing/commands/clipboard_commands.cc`
- `third_party/blink/renderer/core/editing/commands/clipboard_commands.h`
- `third_party/blink/renderer/core/editing/commands/editing_command_type.h`
- `third_party/blink/renderer/core/editing/commands/editor_command.cc`
- `third_party/blink/renderer/core/editing/commands/editor_command_names.h`
- `third_party/blink/renderer/core/editing/dom_selection.cc`
- `third_party/blink/renderer/core/editing/frame_selection.cc`
- `third_party/blink/renderer/core/editing/frame_selection.h`
- `third_party/blink/renderer/core/editing/layout_selection.cc`
- `third_party/blink/renderer/core/editing/layout_selection.h`
- `third_party/blink/renderer/core/editing/selection_controller.cc`
- `third_party/blink/renderer/core/editing/selection_modifier.cc`
- `third_party/blink/renderer/core/editing/truncated_text.cc`
- `third_party/blink/renderer/core/editing/truncated_text.h`
- `third_party/blink/renderer/core/layout/inline/inline_cursor.cc`
- `third_party/blink/renderer/core/layout/inline/inline_cursor.h`
- `third_party/blink/renderer/core/layout/layout_text.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/README.md`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/support/highlight-after-gesture.js`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/support/mixed-direction.js`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/support/reference-model.js`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-accessibility.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-by-script.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-ref.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-when-undrawn.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture-ref.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-highlight-ref.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-highlight.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-hit-testing.tentative.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-manual.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-mixed-direction-hit-testing.tentative.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-mixed-direction.https.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.https.html`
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
out/Default/chrome --enable-blink-features=TruncatedTextCopy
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=TruncatedTextCopy node tools/run-tests.mjs truncated-text-copy
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/truncated-text-copy/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=TruncatedTextCopy wpt_internal/truncated-text-copy
```

## Changes since the last patch

A test takes the end of a clamped box's text for the end of the box.

- Only the Shift+Right test in a clamped box changed. The patch's code is the same.

**Before that**

The arrow keys step over an ellipsis, and a drag that ends on it highlights it.

- Extending or moving the selection by characters or words goes over an ellipsis and the text it hides in one press (new `editing/truncated_text.cc`, used by `SelectionModifier`), also in a clamped box.
- `FrameSelection` keeps the spec's marker flag for each end of the selection. A mouse press or drag on an ellipsis sets it; moving that end, a selection made by script, or the ellipsis not being drawn anymore clears it. An end with the flag highlights the ellipsis.
- Four new subtests in `edge-cases.html`: stepping by characters and words, a clamped box with an earlier ellipsis, editable text, and mixed directions.

**Before that**

Brought up to the rewritten tests (40 subtests in 8 automated files, `REQUIREMENTS.md`).

**What changed**

- New: the ellipsis is one position for selection.
- `InlineCursor::PositionForPointInInlineBox()` returns the truncation point for a point on an ellipsis, so drags, clicks and `caretPositionFromPoint()` no longer land in the hidden text (the drag, hit-testing and plain-copy subtests); `SelectionController` puts a caret at the truncation point on a double click on the ellipsis instead of selecting the word under it.

**Tests**

- Resynced the tests byte for byte: `truncated-text-copy-selection-api.html` is now `truncated-text-copy-selection-api.https.html`, and the accessibility, highlight reftests, hit-testing, selecting, support/ (`helpers.js`, `highlight-after-gesture.js`, `reference-model.js`), `README.md`, `REQUIREMENTS.md` and `baseline-passes.json` files are new.
- `edge-cases.html` adds a point on the ellipsis (also with the page scrolled) and a double click on it.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "truncated-text-copy patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Copying truncated text](https://github.com/arronei/CSS-Additions/tree/main/truncated-text-copy) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
