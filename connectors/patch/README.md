# Try CSS Connectors in Chromium

This folder holds a Chromium patch that implements [CSS Connectors](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`connectors.patch`](connectors.patch) · <a href="connectors.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=connectors), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 348 of 348 tests |
| Runtime flag | `CSSConnectors` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 348/348 proposal tests; web_tests: All 26 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: 461 tests ran as expected (440 passed, 21 didn't), 1 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 435 tests ran as expected (414 passed, 21 didn't), 1 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds `connector()`, a basic shape that is a line from one anchor element to another, behind the `CSSConnectors` runtime feature (implied by CSSAdditions).

**Syntax and values**

- It parses only in `border-shape` (alone, with an optional reference box), `offset-path` and `clip-path`.
- Sides can be automatic, physical, logical or center.
- Routes can be straight, elbow (with reach and rounded corners) or curve, and gaps are supported.
- The computed value has absolute lengths and leaves out defaults.
- Two `connector()` values with the same names, sides and route interpolate by their lengths.

**Finding the path**

- The path is found when an absolutely positioned box is laid out, and kept on the box.
- It uses the anchors in the containing block's anchor map that are acceptable for the box.
- A missing anchor gives an empty path.

**What each property does with it**

- `border-shape` strokes the path with the relevant border side's width, color and style (dashed and dotted too), as ink overflow. It paints no background and doesn't clip contents or shape shadows.
- `offset-path` moves the box along the path.
- `clip-path` fills it.

### Not implemented yet

- Open spec questions (review notes, Ambiguities 4, 6, 8, 9) are built on the current spec text: "the gaps leave nothing" is read as "the ends meet or have passed each other along the line", a curve with a reach and one without interpolate discretely, and the elbow reach is always explicit in the computed value (16px, dropped from serialization). Overlapping or touching boxes with two center ends, given or automatic, now give an empty path in every route, as settled on 2026-12-24.
- Scrolling: an anchor in a scroll container inside the containing block is placed where anchor() puts it, which counts the scroll offset only if the anchor scrolls with the box's default anchor (`position-anchor`). When that container is scrolled later, the line moves only at the next layout of the box, or with the box if it uses anchor() itself (Ambiguity 8).
- Block fragmentation: a box laid out inside a fragmentation context (columns, printing) gets an empty path.
- Running compositor transform animations of an anchor aren't followed between main-thread frames.
- A transform on the box itself (other than offset-path) moves the path with the box, though the spec puts the path on the page.
- border-shape: the box isn't hit by the pointer (its border-shape path is empty for hit testing, so the box and its contents aren't hit), outline and backdrop-filter bounds use the empty shape, and double, groove, ridge, inset and outset borders are stroked solid.
  - A border-radius overflow clip isn't rounded while a connector() border-shape is set.
  - On a replaced element the contents are clipped away.
- Names in a border-shape connector() that has a reference box (a CSSValuePair) and names in keyframes aren't populated with their style sheet's tree scope: they use the element's tree scope.
- A composited clip-path animation of a connector would clip everything for its duration, because the compositor path reads the empty shape.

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
git checkout -b incubator/connectors 9db35b6677e3782f366bd848bf5de8bfd7819d28
gclient sync
python3 path/to/apply-patches.py path/to/connectors.patch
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
- `third_party/blink/renderer/core/animation/basic_shape_interpolation_functions.cc`
- `third_party/blink/renderer/core/animation/css_basic_shape_interpolation_type.cc`
- `third_party/blink/renderer/core/animation/css_border_shape_interpolation_type.cc`
- `third_party/blink/renderer/core/css/basic_shape_functions.cc`
- `third_party/blink/renderer/core/css/css_function_value.cc`
- `third_party/blink/renderer/core/css/css_function_value.h`
- `third_party/blink/renderer/core/css/css_value.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/css_parsing_utils.cc`
- `third_party/blink/renderer/core/css/properties/css_parsing_utils.h`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.cc`
- `third_party/blink/renderer/core/layout/build.gni`
- `third_party/blink/renderer/core/layout/connector_path.cc`
- `third_party/blink/renderer/core/layout/connector_path.h`
- `third_party/blink/renderer/core/layout/layout_box.cc`
- `third_party/blink/renderer/core/layout/layout_box.h`
- `third_party/blink/renderer/core/layout/out_of_flow_layout_part.cc`
- `third_party/blink/renderer/core/layout/physical_box_fragment.cc`
- `third_party/blink/renderer/core/paint/border_shape_utils.cc`
- `third_party/blink/renderer/core/paint/border_shape_utils.h`
- `third_party/blink/renderer/core/paint/box_fragment_painter.cc`
- `third_party/blink/renderer/core/paint/box_painter_base.cc`
- `third_party/blink/renderer/core/paint/clip_path_clipper.cc`
- `third_party/blink/renderer/core/paint/paint_property_tree_builder.cc`
- `third_party/blink/renderer/core/style/basic_shapes.cc`
- `third_party/blink/renderer/core/style/basic_shapes.h`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/connectors/README.md`
- `third_party/blink/web_tests/wpt_internal/connectors/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/connectors/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-animation.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-background-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-background.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-border-shape-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-border-shape.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-changes.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-clip-path.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-computed.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-curve.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-elbow.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-ends.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-manual.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-names.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-offset.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-box-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-box.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-changes-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-changes.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-clip-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-clip.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-contents-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-contents.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-dashes-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-dashes.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-nothing-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-nothing.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-routes-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-routes.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-sides-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-sides.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-transform-ref.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-paint-transform.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-parsing.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-placement.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-routes.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-sides.html`
- `third_party/blink/web_tests/wpt_internal/connectors/connector-values.html`
- `third_party/blink/web_tests/wpt_internal/connectors/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/connectors/support/chart.js`
- `third_party/blink/web_tests/wpt_internal/connectors/support/helpers.js`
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
out/Default/chrome --enable-blink-features=CSSConnectors
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/connectors/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=CSSConnectors node tools/run-tests.mjs connectors
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/connectors/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=CSSConnectors wpt_internal/connectors
```

## Changes since the last patch

The patch now builds together with the pointer anchor patch, which adds a way to choose a box's default anchor.

- The default anchor of a connector's box comes from the function that the layout of positioned boxes already uses, instead of from a list of cases of its own. For a box that `anchor()` can already place, nothing changes.

**Earlier**

An anchor in a scroll container that is already scrolled is now where `anchor()` puts it for the same box. Before, the line went to its place without the scroll offset. A new check in `edge-cases.html` compares the two with three default anchors.

The spec now settles boxes that overlap: while the two anchor boxes overlap or touch and both ends are center, given or automatic, the path is empty in every route (before, only a line that would run backward was empty).

**What changed**

- A center end whose other end is inside its box still gives an empty path.

**Tests**

- The tests are re-synced from the proposal, with nine new subtests in `connector-sides.html`.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "connectors patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [CSS Connectors](https://github.com/arronei/CSS-Additions/tree/main/connectors) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
