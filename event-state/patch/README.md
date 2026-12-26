# Try CSS Event State in Chromium

This folder holds a Chromium patch that implements [CSS Event State](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`event-state.patch`](event-state.patch) · <a href="event-state.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=event-state), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2026-12-26: it applied, built, and passed 264 of 264 tests |
| Runtime flag | `CSSEventState` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 264/264 proposal tests; web_tests: All 13 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 517 tests ran as expected, 44 didn't: 39 of them also fail without the feature. Unsteady: external/wpt/pointerevents/pointerevent_pointerId_scope.html, external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 505 tests ran as expected, 43 didn't: 39 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `event-attribute` and `event-fire` properties, which let CSS toggle `data-` attributes on events, behind `CSSEventState` (implied by CSSAdditions).

**Syntax and values**

- Both parse to the spec's grammar. Names must start with lowercase `data-` and have no whitespace, NUL, `/`, `=` or `>`.
- Events are `click`, `dblclick`, `change`, `focusin`, `focusout`, `pointerenter`, `pointerleave`, and `keydown()` with the eleven listed keys.
- Actions, events and keys are ASCII case-insensitive and serialize in lowercase. One invalid item invalidates the declaration.
- Both properties are not inherited, are reset by `all`, and can't be animated or transitioned.

**When changes are collected**

- `EventDispatcher::Dispatch` collects the changes once the path is built and before any listener runs, window capture listeners included.
- It walks the path from the target outward and reads each element's computed style as `getComputedStyle()` would, including elements with no box.
- Untrusted events count.

**What it skips**

- Elements after a control, for `click`, `dblclick` and any `keydown` whose key isn't exactly "Escape". Controls are `a` and `area` with `href`, `button`, `select`, `textarea`, `label`, `input` other than hidden, the `summary` that opens its `details`, `audio` and `video` with controls, and an editing host.
- Elements other than the target and the hosts of its shadow trees, for events that don't bubble.
- Elements that aren't connected or whose document isn't fully active.
- Toggles of a name that an element nearer the target already toggles.

**Applying the changes**

- Changes apply after the last listener and before activation behavior, unless the event's canceled flag is set.
- They apply to connected elements only, and look only at attributes with no namespace. Names are ASCII-lowercased on HTML elements in HTML documents.
- They are ordinary DOM changes: mutation observers, custom element reactions, selectors and transitions see them.

### Not implemented yet

- The spec's optional skip is per document, and set when event-fire is parsed for that document, when a style with it is computed there, or when an event's path holds a style attribute with it. One case is left: a style sheet that writes the property's name with a CSS escape, when an event comes before any style with event-fire was computed in this document. That event changes nothing.
- Collecting is skipped where script is forbidden or the document lifecycle doesn't allow DOM changes (during style, layout or paint). No event of the listed types is expected there, but if one were, it would change nothing.
- Developer tools don't show which rule changed an attribute, and don't warn about click on an element that can't get focus (the spec's "should").
- Typed OM reifies only the keyword none; other values are CSSUnsupportedStyleValue.
- Use counters are only the automatic per-property CSS counters (CSSSampleId 1057 and 1058, picked to avoid the numbers other Project Incubator patches use).
- For touch, pointerenter and pointerleave fire only where something already makes the browser send pointer events for the touch: a pointer or touch event listener, or a touch-action region. event-attribute alone doesn't ask for them.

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
git checkout -b incubator/event-state 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/event-state.patch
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
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/css_event_state.cc`
- `third_party/blink/renderer/core/css/css_event_state.h`
- `third_party/blink/renderer/core/css/css_properties.json5`
- `third_party/blink/renderer/core/css/css_property_equality.cc`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/dom/events/event_dispatcher.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/event-state/README.md`
- `third_party/blink/web_tests/wpt_internal/event-state/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/event-state/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/event-state/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-actions.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-descendants.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-dispatch.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-documents.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-escaped-names.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-events.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-input.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-limits.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-manual.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-path.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-processing.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-fire-values.html`
- `third_party/blink/web_tests/wpt_internal/event-state/event-state-parsing.html`
- `third_party/blink/web_tests/wpt_internal/event-state/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/event-state/support/manual.js`
- `tools/metrics/histograms/enums.xml`
- `tools/metrics/histograms/metadata/blink/enums.xml`
- `third_party/blink/renderer/core/css/parser/css_parser_impl.cc`
- `third_party/blink/renderer/core/css/style_sheet_contents.cc`
- `third_party/blink/renderer/core/css/style_sheet_contents.h`
- `third_party/blink/renderer/core/input/pointer_event_manager.cc`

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
out/Default/chrome --enable-blink-features=CSSEventState
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](https://github.com/arronei/CSS-Additions/tree/main/event-state/polyfill): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=CSSEventState node tools/run-tests.mjs event-state
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/event-state/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=CSSEventState wpt_internal/event-state
```

## Changes since the last patch

First patch.

- Added the spec's optional skip: a sticky per-document mark (a Document supplement) set when an event-fire value other than none is parsed with the document as context (style sheets, style attributes, CSSOM), when a style with one is computed in it, or when an event's path holds a style attribute with one.
- Events in an unmarked document don't update style or change anything.

**Spec update (`:visited` rules and browser-made elements)**

- Checked that Chromium's trusted pointerenter and pointerleave aren't composed, so a host toggles once (the patch only looks at elements in the event's path).
- That the cascade already drops both properties from `:visited`-only matches (neither has a visited counterpart).
- That an element skipped because it's in a user-agent shadow tree, such as `::details-content`, doesn't take a toggle from an element further out.
- Only comments changed in the code.
- Tests re-synced.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "event-state patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [CSS Event State](https://github.com/arronei/CSS-Additions/tree/main/event-state) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
