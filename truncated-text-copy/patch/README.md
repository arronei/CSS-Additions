# Try Copying truncated text in Chromium

This folder holds a Chromium patch that implements [Copying truncated text](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`truncated-text-copy.patch`](truncated-text-copy.patch) · <a href="truncated-text-copy.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=truncated-text-copy), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `TruncatedTextCopy` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): [1/1] wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html failed unexpectedly (asserts failed) New failures: wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: No new IPC, no new web-exposed API: the command isn't supported from the DOM, so only the browser (or testRunner) can run it, on the user's request. It copies only text that is already in the document and that a select-all of the same block would copy. Serialization reuses the clipboard's own skip-unselectable behavior (user-select: none, display: none). It dispatches the existing copy event, so script runs only where plain copy already runs it. After that it re-runs layout and recomputes the range from scratch, so nothing held across the event can dangle. The range is computed from layout (InlineCursor, OffsetMapping) after UpdateStyleAndLayout, with null checks on every mapped position and parent. Positions are compared only after null checks. Text control selections are excluded. | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the proposal's extended copy as a Blink editing command, CopyWithHiddenText, behind the TruncatedTextCopy runtime feature, which CSSAdditions implies. The command is enabled when the selection reaches the truncation point of a line that ends in an ellipsis, from text-overflow or line-clamp. It then copies the selection plus each such ellipsis's hidden run: from its first hidden character to the end of the content laid out on that line for text-overflow (across the end of any inline element, stopping before a forced break), or to the end of the box that line-clamp applies to. When the selection has no visible text (a caret on the truncation point, or a selection that starts there), it also takes the visible part of the word the ellipsis cuts through, unless whitespace touches the ellipsis. The truncation points come from the inline layout: the end of the visible text items on each line with an ellipsis item, mapped to the DOM with OffsetMapping. The command fires one ordinary copy event, which a page can cancel to set the clipboard itself. It then serializes the extended range the way a selection is serialized for the clipboard, so user-select: none and display: none content stays out. It is supported only from the browser (menu or key binding), not from the DOM, so document.execCommand() and queryCommandSupported() don't see it. Plain Copy is unchanged. In content_shell it runs with testRunner.execCommand('CopyWithHiddenText').

### Not implemented yet

- No browser UI. The context menu item ("Copy with hidden text", shown only when the selection includes an ellipsis, optionally with a character count), the touch toolbar entry and any shortcut need chrome/app strings and command ids and a ContextMenuParams flag through content/, which this sparse checkout doesn't have. The command exists for the browser to call, by name, through the existing ExecuteEditCommand path.
- The ellipsis isn't a selectable unit yet, and there is no marker flag on selection endpoints. It isn't highlighted with ::selection, hit testing and arrow keys are unchanged, and a DOM range can't tell the end of the visible text from the ellipsis. So a selection that ends exactly where the visible text ends counts as including the ellipsis, and "only the ellipsis" is a caret on the truncation point, or a selection that starts there.
- Only end markers exist in Blink, so start and middle markers aren't handled. In an RTL line the hidden run is still taken at the logical end.
- Only the first fragment of a block-fragmented inline formatting context (multicol, printing) is searched for ellipses.
- The attached word uses Blink's word boundaries, so punctuation right before the ellipsis (for example a hyphen) can count as the word.
- The MappedEditingCommands histogram enum isn't updated for the new command id (141). The previous command, PasteFromImageUrl, isn't in it either.
- Not built or run: everything was checked by reading only. The edge-cases test relies on testRunner.execCommand, testRunner.isCommandEnabled, document.execCommand('paste') being allowed in content_shell, and on character rects from Range.getBoundingClientRect() to find the truncation point.
- A line in a line-clamp box is always treated as clamped, even if the ellipsis on it comes from text-overflow; the clamp container is found by walking up the layout tree to the first box with line-clamp, and an anonymous one falls back to the end of the line.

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
git checkout -b incubator/truncated-text-copy 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/truncated-text-copy.patch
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
- `third_party/blink/renderer/core/editing/commands/clipboard_commands.cc`
- `third_party/blink/renderer/core/editing/commands/clipboard_commands.h`
- `third_party/blink/renderer/core/editing/commands/editing_command_type.h`
- `third_party/blink/renderer/core/editing/commands/editor_command.cc`
- `third_party/blink/renderer/core/editing/commands/editor_command_names.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-manual.html`
- `third_party/blink/web_tests/wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html`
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

Update to the current spec: a hidden run now ends at the end of the content on the marker's line (text-overflow) or at the end of the line-clamp box, instead of at the end of the truncation parent. edge-cases.html finds the truncation point from character rects (moving the selection to the line boundary goes past the ellipsis, which is why two tests failed), fixes a cleanup that returned a value (the harness error), expects the link test to copy to the end of the line, and adds a white-space: pre test. Tests resynced: index.html is now the proposal's truncated-text-copy-manual.html, and truncated-text-copy-selection-api.html is added.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "truncated-text-copy patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
