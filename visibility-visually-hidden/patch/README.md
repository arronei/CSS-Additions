# Try `visibility: visually-hidden` in Chromium

This folder holds a Chromium patch that implements [`visibility: visually-hidden`](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`visibility-visually-hidden.patch`](visibility-visually-hidden.patch) · <a href="visibility-visually-hidden.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=visibility-visually-hidden), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`82d80ef58c5649e3c0adce480df0e1e476d55c7e`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e) |
| Status | **Latest run 2026-12-25 on Chromium 82d80ef58c:** didn't pass works, memory; see the results page. Last verified 2026-12-17. |
| Runtime flag | `VisibilityVisuallyHidden` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 71/82 proposal tests; web_tests: 7 tests ran as expected, 5 didn't: New failures: wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html, wpt_internal/visibility-visually-hidden/edge-cases.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 627 tests ran as expected (617 passed, 10 didn't), 7 didn't: New failures: wpt_internal/visibility-visually-hidden/edge-cases.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 620 tests ran as expected (611 passed, 9 didn't), 2 didn't: | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `visually-hidden` value to `visibility`, which hides a box from sight but keeps it for assistive technology.

**What stays and what goes**

- A visually hidden box is not painted and can't be hit, and find-in-page doesn't match it.
- It stays focusable and in the tab order, stays in the accessibility tree with its role and name, and stays in `innerText`, selection and copy.

**Layout of a root**

- A root is a visually hidden box whose parent isn't visually hidden.
- Its `position: static`, `relative` or `sticky` computes to `absolute`, so it takes up no space, sits at its static position at its natural size, and is blockified.
- With an auto inline size and auto inline insets, it is as wide as its max-content size.
- Visually hidden boxes add no scrollable overflow.

**Structural roots**

- A structural root (a table part, ruby text, a caption or `display: contents`) keeps its `position` and `display`.
- The children of a `display: contents` root are laid out as roots.

**Descendants**

- Inside a root, a descendant's `visibility: visible` stays visually hidden, while `hidden` and `collapse` still hide it from everyone.
- A visible descendant is drawn as visually hidden but keeps the computed value `visible`, so roots are found by the computed values the spec names. This uses an inherited `VisibilityComputedVisible` flag, set by `StyleAdjuster` and cleared by an explicit `visibility` value.

### Not implemented yet

- The user agent's own focus indicator for a focused, :focus-visible visually hidden box (#focus-indicator, a should) isn't drawn: focus on it shows nothing.
- A structural root's contents aren't moved into an anonymous absolutely positioned block, and its padding, border and minimum size still count, so a visually hidden table cell, row or caption still takes space in its table (the layout.html subtests that measure that fail). Text directly inside a display: contents root is laid out in place.
- `visibility` is no longer an independent inherited property (needed to tell an explicit value from an inherited one), so changing it on an element recalculates its descendants' styles instead of taking the fast path.
- `force-hidden` is another proposal's value and isn't in this patch, so the subtest that uses it can't run here (PRECONDITION_FAILED).
- An animation of visibility that crosses into visually-hidden switches position with it at the same moment only because both are computed together; this wasn't checked against the Web Animations subtests.
- Not built or run: everything was checked by reading only.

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
git checkout -b incubator/visibility-visually-hidden 82d80ef58c5649e3c0adce480df0e1e476d55c7e
gclient sync
python3 path/to/apply-patches.py path/to/visibility-visually-hidden.patch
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
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/editing/element_inner_text.cc`
- `third_party/blink/renderer/core/editing/iterators/text_iterator.cc`
- `third_party/blink/renderer/core/editing/iterators/text_iterator_text_node_handler.cc`
- `third_party/blink/renderer/core/layout/absolute_utils.cc`
- `third_party/blink/renderer/core/layout/scrollable_overflow_calculator.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/modules/accessibility/ax_node_object.cc`
- `third_party/blink/renderer/modules/accessibility/ax_object.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/README.md`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-assistive-technology-manual.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-copy.https.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page-manual.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page.tentative.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-author-rules.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-content-ref.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-content.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-ref.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-selection-ref.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-selection.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint.html`
- `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/visibility-visually-hidden-parsing.html`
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
out/Default/chrome --enable-blink-features=VisibilityVisuallyHidden
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/visibility-visually-hidden/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=VisibilityVisuallyHidden node tools/run-tests.mjs visibility-visually-hidden
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/visibility-visually-hidden/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=VisibilityVisuallyHidden wpt_internal/visibility-visually-hidden
```

## Changes since the last patch

Synced to the proposal's rewritten spec and tests (new other-features, find-in-page, copy, paint-content, paint-selection, paint-author-rules and manual tests, `support/helpers.js`, README).

**What changed**

- Fixed the computed value of a visible descendant of a root (it was reported as visually-hidden; now visible, with the box still hidden), and with it which elements are roots.
- New per the spec: the max-content inline size of a root with auto size and insets (`absolute_utils.cc`), structural roots keeping their position and display, and display: contents roots making their children roots.

**Tests**

- `edge-cases.html` adds subtests for a visible descendant changed dynamically, the max-content size and when it doesn't apply, and structural and display: contents roots.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "visibility-visually-hidden patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [`visibility: visually-hidden`](https://github.com/arronei/CSS-Additions/tree/main/visibility-visually-hidden) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
