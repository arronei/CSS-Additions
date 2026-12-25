# Try Note presentations in Chromium

This folder holds a Chromium patch that implements [Note presentations](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`note-presentations.patch`](note-presentations.patch) · <a href="note-presentations.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=note-presentations), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. |
| Runtime flag | `NotePresentations` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 0/90 proposal tests; web_tests: 7 tests ran as expected, 4 didn't: New failures: wpt_internal/note-presentations/note-presentations-keyboard.html, wpt_internal/note-presentations/note-presentations-parsing.html, wpt_internal/note-presentations/note-presentations-popover-position.html, wpt_internal/note-presentations/edge-cases.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 360 tests ran as expected, 13 didn't: 9 of them also fail without the feature. New failures: wpt_internal/note-presentations/note-presentations-popover-position.html, wpt_internal/note-presentations/edge-cases.html, wpt_internal/note-presentations/note-presentations-keyboard.html, wpt_internal/note-presentations/note-presentations-parsing.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 353 tests ran as expected, 9 didn't: 9 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `float: sidenote` and `float: popover`, two more ways to present a note, behind the `NotePresentations` runtime feature (implied by the Enable CSS Additions switch).

**Depends on**

- **This patch depends on the note-element patch and applies only on top of it.**
- Its tests need the `NoteElement` feature too, so `driver_flags` turns both on in content_shell.

**Values**

- The values parse only as single keywords, and `@supports (float: sidenote)` matches.
- They compute to themselves on note elements, and to `none` on every other element and on pseudo-elements.
- Neither value makes a float box.

**Sidenotes**

- A sidenote is laid out as an absolutely positioned box at the inline-end edge of its containing block's content box, level with the top of the line box that has its call. Its static position is set in inline layout.
- That works in left-to-right, right-to-left and vertical text, inside inline boxes, list items, table cells and inline-blocks, whatever its `display`.
- Out-of-flow layout then moves it down past every earlier sidenote whose box it would overlap in both axes, whatever block or block formatting context that one is in. It doesn't move for sidenotes beside it or for ordinary floats.
- The user agent's `width: 12em` and `margin-inline-start: 1em` are applied in the style adjuster when the cascade left the initial values. So they follow the note's own font size, author values win, and `width: revert` gets 12em.

**Popover notes**

- While its computed `float` is `popover`, a note gets popover data of type `auto`, without a `popover` attribute. It has no box until it is shown.
- `showPopover()`, `hidePopover()` and `togglePopover()` work on it, and throw `NotSupportedError` on a note in any other presentation.
- It fires `beforetoggle` and `toggle`, matches `:popover-open`, and takes part in the auto popover stack, nesting, light dismiss and Escape like any auto popover.
- While shown it is in the top layer, anchored to its call, which is its implicit anchor element whoever shows it.
- A user agent rule (`note:popover-open`) sets `position-area: block-end span-inline-end`, `position-try-fallbacks: flip-block`, `margin: 0` and `max-inline-size: 30em`.

**Opening and closing**

- A click or Enter on the call toggles the note, and focus stays on the call. A click on the call of a shown note counts as inside the note for light dismiss, so it hides the note instead of reopening it.
- Enter or a click on a shown note's marker hides it and goes back to the call.
- A note that leaves the popover presentation while shown is hidden and stops being a popover. This happens in a task, since it is noticed during style recalc.
- Going to a fragment inside hidden popover notes shows them, outermost first.

**Marks and accessibility**

- Both presentations have the note element's `::footnote-call` and `::footnote-marker`, with the note mark and the `footnote` counter, numbered with the footnotes.
- Notes are exposed as `doc-footnote`, named "Footnote" and their mark (`aria-label` wins), and their calls as `doc-noteref`.

### Not implemented yet

- Depends on the note-element patch and applies only on top of it (`depends_on`); the tests need NoteElement as well as NotePresentations (`driver_flags`).
- The sidenote user agent styles are applied in the style adjuster, not by a style sheet rule: an author's explicit `width: auto` or `margin-inline-start: 0` on a sidenote is replaced by 12em and 1em, and `getComputedStyle()` reports `position: absolute` for a sidenote (it is laid out as an absolutely positioned box). Author `top`/`left`/`inset` on a sidenote move it away from its static position.
- Sidenotes avoid each other only when they have the same absolute-position containing block (the initial containing block unless an ancestor is positioned or transformed), and a sidenote inside block fragmentation (multicol, printing) is not moved for others. The overlap is checked in the containing block's writing mode.
- Find-in-page doesn't search hidden popover notes (they have no box) and so doesn't open them (#popover-presentation; manual test only). Printing doesn't turn popover notes into footnotes at the foot of the page, and footnotes are not placed in GCPM footnote areas (#paged-footnotes; print manual test).
- The call of a popover note isn't exposed as expanded or collapsed, and isn't linked to the note in the accessibility tree (#a11y; manual test).
- beforetoggle and toggle events have a null `source`, not the call, which is a pseudo-element (REQUIREMENTS.md, Ambiguities 5).
- A hidden popover note computes `display` to its own value, not `none`.
  - A popover note's popover data is created and removed during style recalc, so `showPopover()` right after script changes `float`, without a style update in between, sees the old presentation.
  - A `popover` attribute on a note keeps its own popover data and is not tested (Ambiguities 11); removing it from a popover note leaves the note without popover data until its style is recalculated.
- A note with `display: none` keeps the popover state it had.
- The 'For later' section (choosing a sidenote's side) has no code.
- Nothing here was compiled or run: everything was checked by reading. Unverified by reading alone: that changing only an earlier sidenote's height re-runs the out-of-flow layout of every later sidenote (it relies on the containing block's simplified layout re-collecting all out-of-flow descendants), that the call pseudo-element works as an implicit anchor for `position-area`, and that `::footnote-call` and `::footnote-marker` are restyled when a note changes between presentations.
- If a note's call is recreated while the note is open, anchoring falls back until the note is shown again.
- A note that hasn't been styled yet when a fragment is followed isn't shown.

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
git checkout -b incubator/note-presentations 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/note-presentations.patch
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
- `third_party/blink/renderer/core/css/css_identifier_value_mappings.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/html/build.gni`
- `third_party/blink/renderer/core/html/html_note_element.cc`
- `third_party/blink/renderer/core/html/html_note_element.h`
- `third_party/blink/renderer/core/html/note_presentations.cc`
- `third_party/blink/renderer/core/html/note_presentations.h`
- `third_party/blink/renderer/core/html/resources/html.css`
- `third_party/blink/renderer/core/layout/inline/inline_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/out_of_flow_layout_part.cc`
- `third_party/blink/renderer/core/layout/out_of_flow_layout_part.h`
- `third_party/blink/renderer/core/page/scrolling/element_fragment_anchor.cc`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/note-presentations/README.md`
- `third_party/blink/web_tests/wpt_internal/note-presentations/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/note-presentations/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/note-presentations/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-accessibility.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-calls.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-dynamic.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-fragment.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-keyboard.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-manual.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-parsing.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-popover-position.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-popover.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-print-manual.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-rendering.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/note-presentations-sidenote.html`
- `third_party/blink/web_tests/wpt_internal/note-presentations/support/fixture.js`
- `third_party/blink/web_tests/wpt_internal/note-presentations/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/note-presentations/support/manual.css`
- `third_party/blink/web_tests/wpt_internal/note-presentations/support/manual.js`
- `third_party/blink/web_tests/wpt_internal/note-presentations/support/media-frame.html`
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
out/Default/chrome --enable-blink-features=NotePresentations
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=NotePresentations node tools/run-tests.mjs note-presentations
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/note-presentations/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=NotePresentations wpt_internal/note-presentations
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "note-presentations patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Note presentations](https://github.com/arronei/CSS-Additions/tree/main/note-presentations) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
