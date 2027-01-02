# Try `visibility: visually-hidden` in Chromium

This folder holds a Chromium patch that implements [`visibility: visually-hidden`](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`visibility-visually-hidden.patch`](visibility-visually-hidden.patch) · <a href="visibility-visually-hidden.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=visibility-visually-hidden), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 81 of 81 tests |
| Runtime flag | `VisibilityVisuallyHidden` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 81/81 proposal tests; web_tests: 11 tests ran as expected, 1 didn't: | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 1662 tests ran as expected (1640 passed, 22 didn't), 13 didn't: 10 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 1583 tests ran as expected, 73 didn't: 68 of them also fail without the feature. Unsteady: external/wpt/css/css-position/parsing/top-valid.html, external/wpt/css/css-position/position-relative-table-thead-left.html, external/wpt/css/css-tables/animations/border-spacing-interpolation.html. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Passed: blink_perf.css -0.2% overall (slowest story ChangeStyleSingleNthChildSelector_html_1 13.6%); blink_perf.layout -0% overall (slowest story latin_ebook_resize_html_1 3.8%). Medians of 3 rounds on a shared PC; fails above 10%. | [Details](RESULTS.md#performance) |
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
- A visually hidden table cell that is itself a multicol container isn't laid out at its max-content size. Text directly inside a `display: contents` root is laid out in place.
- `break-before` and `break-after` on a visually hidden caption, row or row group can still break a page or column. Those inside it can't.
- `force-hidden` is another proposal's value and isn't in this patch, so the subtests that use it fail here.
- An animation of visibility that crosses into visually-hidden switches position with it at the same moment only because both are computed together; this wasn't checked against the Web Animations subtests.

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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/visibility-visually-hidden 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/visibility-visually-hidden.patch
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
- `third_party/blink/renderer/core/animation/css_visibility_interpolation_type.cc`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/editing/element_inner_text.cc`
- `third_party/blink/renderer/core/editing/iterators/text_iterator.cc`
- `third_party/blink/renderer/core/editing/iterators/text_iterator_text_node_handler.cc`
- `third_party/blink/renderer/core/layout/absolute_utils.cc`
- `third_party/blink/renderer/core/layout/block_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/box_fragment_builder.h`
- `third_party/blink/renderer/core/layout/inline/inline_box_state.h`
- `third_party/blink/renderer/core/layout/inline/line_breaker.cc`
- `third_party/blink/renderer/core/layout/inline/logical_line_builder.cc`
- `third_party/blink/renderer/core/layout/inline/ruby_utils.cc`
- `third_party/blink/renderer/core/layout/inline/ruby_utils.h`
- `third_party/blink/renderer/core/layout/scrollable_overflow_calculator.cc`
- `third_party/blink/renderer/core/layout/table/layout_table_cell.cc`
- `third_party/blink/renderer/core/layout/table/layout_table_column.cc`
- `third_party/blink/renderer/core/layout/table/layout_table_row.cc`
- `third_party/blink/renderer/core/layout/table/layout_table_row.h`
- `third_party/blink/renderer/core/layout/table/layout_table_section.cc`
- `third_party/blink/renderer/core/layout/table/table_borders.cc`
- `third_party/blink/renderer/core/layout/table/table_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/table/table_layout_algorithm_types.cc`
- `third_party/blink/renderer/core/layout/table/table_layout_algorithm_types.h`
- `third_party/blink/renderer/core/layout/table/table_layout_utils.cc`
- `third_party/blink/renderer/core/layout/table/table_layout_utils.h`
- `third_party/blink/renderer/core/layout/table/table_row_layout_algorithm.cc`
- `third_party/blink/renderer/core/layout/table/table_section_layout_algorithm.cc`
- `third_party/blink/renderer/core/style/computed_style.cc`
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

The contents of hidden table cells are at their max-content size, and `visibility` inherits as fast as before.

**What changed**

- The contents of a visually hidden table cell, or of a cell in a hidden row or row group, are laid out at their max-content size instead of the width of the column, from the start edge of the cell (`core/layout/block_layout_algorithm.cc`).
- `visibility` is an independent inherited property again, so changing it takes Chromium's fast path. Only a change to or from `visually-hidden` recalculates the descendants. This fixes four of Chromium's tests in `fast/css/invalidation` that the patch broke.
- Cells are laid out again when their row or row group becomes hidden or stops being hidden.

**Tests**

- `edge-cases.html` adds subtests for the contents of a hidden cell in both directions, cells whose row or row group changes, and inheritance after a change.

**Before that**

Hidden table parts take up no space any more.

**What changed**

- A visually hidden cell, row, row group, column or caption adds nothing to the size of its table, whatever its own size, padding, borders, margins or contents (`core/layout/table/`). A hidden row or row group has no border spacing around it either, and isn't the baseline of the table.
- With collapsed borders, hidden parts have no borders to share. A table's extra height never goes to hidden rows.
- A hidden caption has its max-content size. The contents of a hidden caption or cell can't cause a page or column break.
- A table part in a visually hidden `display: contents` element keeps its place in the table.

**Tests**

- `edge-cases.html` adds subtests for a table with every kind of hidden part, hidden rows in a table with a height and under a spanning cell, a row group with only hidden rows, collapsed borders, and the baseline.

**Before that**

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
