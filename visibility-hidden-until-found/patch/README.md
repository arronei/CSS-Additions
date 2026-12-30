# Try `visibility: hidden-until-found` in Chromium

This folder holds a Chromium patch that implements [`visibility: hidden-until-found`](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`visibility-hidden-until-found.patch`](visibility-hidden-until-found.patch) · <a href="visibility-hidden-until-found.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=visibility-hidden-until-found), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`dc3b9634bb4664b52211370ae928274251ffc280`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280) |
| Status | Verified 2026-12-29: it applied, built, and passed 34 of 34 tests |
| Runtime flag | `VisibilityHiddenUntilFound` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 34/34 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 6 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Passed: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 34 of 34 proposal subtests and 6 of the patch's own web tests passed; leaks were looked for in the patch's own tests. Chromium's related tests haven't run under AddressSanitizer with this version yet. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `hidden-until-found` value of `visibility`, for closed content that find-in-page can open, behind the `VisibilityHiddenUntilFound` runtime feature (implied by the Enable CSS Additions switch).

**Depends on**

- **This patch depends on the visibility-visually-hidden patch: it applies only on top of it.** Both add a keyword to `visibility`.

**The hidden box**

- The root computes `content-visibility` to `hidden` and `position` to `absolute`, and is blockified, so nothing in it can show itself and it takes up no space.
- It adds no scrollable overflow.
- It isn't painted, hit, focused, or exposed to assistive technology, as with `visibility: hidden`.

**Find-in-page**

- Text in it is searched where HTML can open it: `hidden="until-found"` and closed `details` elements.

**Animations**

- The value animates like `hidden`: `visible` until the end.

### Not implemented yet

- The user agent style sheet still uses `content-visibility: hidden` for `hidden="until-found"` and `details`, as the spec says. A page sets the new value itself.
- `::before` and `::after` can be roots, but other pseudo-elements that aren't backed by an element, such as `::marker`, can't.
- The `content-visibility: hidden` use counter also counts this value.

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
git checkout -b incubator/visibility-hidden-until-found dc3b9634bb4664b52211370ae928274251ffc280
gclient sync
python3 path/to/apply-patches.py path/to/visibility-hidden-until-found.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other CSS Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable CSS Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `third_party/blink/renderer/core/animation/css_visibility_interpolation_type.cc`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/resolver/style_adjuster.cc`
- `third_party/blink/renderer/core/css/resolver/style_resolver.cc`
- `third_party/blink/renderer/core/display_lock/display_lock_context.cc`
- `third_party/blink/renderer/core/display_lock/display_lock_context.h`
- `third_party/blink/renderer/core/editing/finder/chunk_graph_utils.cc`
- `third_party/blink/renderer/core/editing/finder/find_buffer.cc`
- `third_party/blink/renderer/core/frame/frame_view.cc`
- `third_party/blink/renderer/core/html/forms/internal_popup_menu.cc`
- `third_party/blink/renderer/core/layout/scrollable_overflow_calculator.cc`
- `third_party/blink/renderer/core/style/computed_style.cc`
- `third_party/blink/renderer/core/style/computed_style.h`
- `third_party/blink/renderer/core/style/computed_style_extra_fields.json5`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/README.md`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-accessibility.html`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-find-in-page-manual.html`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-find-in-page.tentative.html`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-opening.html`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-paint-ref.html`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-paint.html`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-parsing.html`
- `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-root.html`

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
out/Default/chrome --enable-blink-features=VisibilityHiddenUntilFound
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/visibility-hidden-until-found/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=VisibilityHiddenUntilFound node tools/run-tests.mjs visibility-hidden-until-found
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/visibility-hidden-until-found/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=VisibilityHiddenUntilFound wpt_internal/visibility-hidden-until-found
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "visibility-hidden-until-found patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [`visibility: hidden-until-found`](https://github.com/arronei/CSS-Additions/tree/main/visibility-hidden-until-found) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
