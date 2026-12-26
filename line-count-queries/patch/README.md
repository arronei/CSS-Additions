# Try CSS Line Count Queries in Chromium

This folder holds a Chromium patch that implements [CSS Line Count Queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`line-count-queries.patch`](line-count-queries.patch) · <a href="line-count-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=line-count-queries), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | **Built; passed 223 of 225 tests on 2026-12-26.** See the Checks table and the results page. |
| Runtime flag | `LineCountQueries` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 223/225 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 9 tests ran as expected, 3 didn't: New failures: wpt_internal/line-count-queries/edge-cases.html, wpt_internal/line-count-queries/line-count-animations.html, wpt_internal/line-count-queries/line-count-changes.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `container-type: line-count` and the `line-count()` container query, so styles can depend on how many lines a container has, gated on `RuntimeEnabledFeatures::LineCountQueriesEnabled()`.

**Syntax**

- `container-type: line-count` gives style and inline-size containment and an independent formatting context. It combines with `size`, `inline-size` and `scroll-state`, and serializes last.
- `line-count()` has the integer range feature `lines`, with `min-lines` and `max-lines`, and is parsed like `scroll-state()`.
- A query is unknown for a container that isn't laid out as a block container, or before its lines are counted.

**How lines are counted**

- A line-count container goes through Blink's size-container machinery: its descendants are styled during its layout.
- In `BlockNode::Layout`, the count is first unset, so every line-count query on the container is unknown. Its contents are restyled with these base styles, in which no transition is started, and laid out.
- The line boxes are then counted and the count is set. The contents are restyled with the final styles (always, after a base restyle, so transitions are computed from the pre-frame style) and laid out again.

**What counts as a line**

- In-flow block-level block containers are counted too, anonymous ones and formatting-context roots included.
- Phantom, ruby-annotation and block-in-inline line boxes are excluded.
- Floats, out-of-flow boxes, atomic inlines, tables, flex and grid are skipped.

**Fragments and nesting**

- A container broken over columns or pages counts the lines of a layout without fragmentation, before its fragmented layout.
- Nested containers redo this in each layout of the outer one.
- A container with four or more line-count ancestors in the flat tree (by computed style alone) has no line count and skips both passes.

### Not implemented yet

- **Fragmented containers** are counted from one extra layout without fragmentation at the same inline size, not from the fragments themselves: it differs where fragmentation changes line breaking (pages of different widths, Ambiguity 17). Printing is untested.
- **Layouts without side effects** (`DisableLayoutSideEffectsScope`, e.g. some min/max measurements and text-fit measuring) don't count: they use whatever styles the contents have from the last layout.
- **Animations in the base styles that a query replaces** (Ambiguity 14) and **new CSS animations** started only in the base styles still apply at their start value during the base layout; only new *transitions* are suppressed there.
- **Cost**: every layout of a line-count container that has a matching query restyles its contents twice and lays them out twice.
  - The nesting limit (#nesting) is implemented: a container with four or more flat-tree ancestors whose computed container-type includes line-count does neither the base pass nor the counting, and its queries are unknown, which caps the work at 16 layouts.
  - A restyle of anything inside a line-count container that a `line-count()` query asks forces the container to lay out again, even when the change can't affect layout, and so does any change of an attribute or a node inside an element that isn't rendered.
  - No caching of the base count.
- **Multicol contents** inside the container are counted (Ambiguity 2); table cells and other `LayoutBlockFlow` boxes such as a block-level `textarea` or `fieldset` answer as block containers (Ambiguities 3, 8).
- **Final inline size that depends on the query** (Ambiguity 12): the scrollbar re-layout after the count doesn't count again.
- Not verified by a build: whether `-webkit-line-clamp`/`line-clamp` lines past the clamp point are always present as line items in Blink (the code counts all line items, hidden or not), and whether ruby annotation lines are always marked as ruby line boxes.
- No use counter, DevTools or inspector support for the new container type.
- An image without dimensions, or a web font, that loads inside content that a query hides doesn't make the container count again until something else does.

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
git fetch origin dc3b9634bb4664b52211370ae928274251ffc280
git checkout -b incubator/line-count-queries dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/line-count-queries.patch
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
- `third_party/blink/renderer/core/animation/css/css_animations.cc`
- `third_party/blink/renderer/core/css/container_query_evaluator.cc`
- `third_party/blink/renderer/core/css/container_query_evaluator.h`
- `third_party/blink/renderer/core/css/container_selector.cc`
- `third_party/blink/renderer/core/css/container_selector.h`
- `third_party/blink/renderer/core/css/css_identifier_value_mappings.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/invalidation/style_invalidator.cc`
- `third_party/blink/renderer/core/css/media_feature_names.json5`
- `third_party/blink/renderer/core/css/media_query_evaluator.cc`
- `third_party/blink/renderer/core/css/media_query_exp.cc`
- `third_party/blink/renderer/core/css/parser/container_query_parser.cc`
- `third_party/blink/renderer/core/css/parser/media_query_parser.cc`
- `third_party/blink/renderer/core/css/properties/css_parsing_utils.cc`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/css/style_engine.h`
- `third_party/blink/renderer/core/dom/container_node.cc`
- `third_party/blink/renderer/core/dom/element.cc`
- `third_party/blink/renderer/core/dom/node.cc`
- `third_party/blink/renderer/core/layout/block_node.cc`
- `third_party/blink/renderer/core/layout/build.gni`
- `third_party/blink/renderer/core/layout/line_count_query.cc`
- `third_party/blink/renderer/core/layout/line_count_query.h`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_constants.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/README.md`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-animations.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-base-queries.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-base.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-boxes.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-changes.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-containment.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-counting.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-fragments.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-lines.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-manual.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-parsing.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/line-count-query.html`
- `third_party/blink/web_tests/wpt_internal/line-count-queries/support/helpers.js`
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
out/Default/chrome --enable-blink-features=LineCountQueries
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/line-count-queries/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=LineCountQueries node tools/run-tests.mjs line-count-queries
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/line-count-queries/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=LineCountQueries wpt_internal/line-count-queries
```

## Changes since the last patch

First patch.

- Then: the nesting limit from the spec (#nesting): a container with four or more flat-tree ancestors whose computed container-type includes line-count has no base line count, so its queries are unknown and it does neither the base pass nor the counting; tests re-synced (225 subtests).

- Text, nodes, attributes and animations that change inside an element that a `line-count()` query hides (`display: none`) now make the container count its lines again: the element shows, and counts, in the base styles.
- A container whose `display` changes from a block container to another box, or back, restyles its contents, so its queries stop or start matching (they kept the old line count for `display: inline`).
- `edge-cases.html` has new subtests for attributes, nodes, classes of the container and style sheets that change what is inside a hidden element, and for `content-visibility: hidden`.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "line-count-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [CSS Line Count Queries](https://github.com/arronei/CSS-Additions/tree/main/line-count-queries) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
