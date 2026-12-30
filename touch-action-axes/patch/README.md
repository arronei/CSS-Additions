# Try `touch-action: pan-inline-axis` and `pan-block-axis` in Chromium

This folder holds a Chromium patch that implements [`touch-action: pan-inline-axis` and `pan-block-axis`](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`touch-action-axes.patch`](touch-action-axes.patch) · <a href="touch-action-axes.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=touch-action-axes), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2026-12-30: it applied, built, and passed 27 of 27 tests |
| Runtime flag | `TouchActionLogicalAxes` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 27/27 proposal tests; web_tests: All 3 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 406 tests ran as expected, 27 didn't: 23 of them also fail without the feature. Unsteady: external/wpt/pointerevents/pointerevent_boundary_events_on_image_map.html. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 403 tests ran as expected, 27 didn't: 23 of them also fail without the feature. Unsteady: external/wpt/pointerevents/pointerevent_boundary_events_on_image_map.html. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `pan-inline-axis` and `pan-block-axis` values of `touch-action`, behind the `TouchActionLogicalAxes` runtime feature (implied by the Enable CSS Additions switch).

**Parsing**

- Both keywords can be combined with each other and with `pinch-zoom`, in any order, and not with the directions of the screen.

**Computed value**

- They compute to `pan-x` or `pan-y`, by the element's own `writing-mode`. Hit testing, the compositor, and the browser process see only the values that they already know.

### Not implemented yet

- Where the engine changes the writing mode of a box after the cascade, such as ruby text and `text-combine-upright`, the axes are those of the computed value before the change.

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
git checkout -b incubator/touch-action-axes 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/touch-action-axes.patch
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
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/properties/longhands/longhands_custom.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.cc`
- `third_party/blink/renderer/core/css/resolver/style_builder_converter.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/touch-action-axes/README.md`
- `third_party/blink/web_tests/wpt_internal/touch-action-axes/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/touch-action-axes/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/touch-action-axes/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/touch-action-axes/touch-action-axes-computed.html`
- `third_party/blink/web_tests/wpt_internal/touch-action-axes/touch-action-axes-parsing.html`
- `third_party/blink/web_tests/wpt_internal/touch-action-axes/touch-action-axes-touch.html`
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
out/Default/chrome --enable-blink-features=TouchActionLogicalAxes
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/touch-action-axes/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=TouchActionLogicalAxes node tools/run-tests.mjs touch-action-axes
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/touch-action-axes/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=TouchActionLogicalAxes wpt_internal/touch-action-axes
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "touch-action-axes patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [`touch-action: pan-inline-axis` and `pan-block-axis`](https://github.com/arronei/CSS-Additions/tree/main/touch-action-axes) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
