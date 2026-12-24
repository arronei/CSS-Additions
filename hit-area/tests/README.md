# CSS Hit Area: tests

Conformance tests for the [CSS Hit Area spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs hit-area`, not from this site.
[Running the tests](../../tests/) says how. Select a test to read it.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is manual or
  untestable, the mutation check, and the spec's ambiguities.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: values that must stay invalid. If another one does, that
  subtest is broken: `node tools/run-tests.mjs --baseline hit-area`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 139 of the 291 subtests fail, as [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists.
  [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-expected-failures) labels each one a polyfill gap or a polyfill bug, or says that it can't run here. Only the first event of a touch, or at a new place, is probably a limit of script.

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Script checks who is hit at points around boxes, and hovering, dragging, and the cursor are checked by eye. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's Chrome, through the polyfill. It doesn't check a native implementation. |

| Test | What it checks |
| --- | --- |
| [hit-area-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-parsing.html) | The values the property accepts, how they serialize, and that it isn't inherited. |
| [hit-area-values.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-values.html) | More values, valid and not; the shortest serialization; computed values; CSS-wide keywords; and `@supports` conditions. |
| [hit-area-animation.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-animation.html) | Interpolation, values that are discrete, additive animations, and transitions. |
| [hit-area-size.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-size.html) | The size of the area for `at-least`, `outset()`, and both, rounded corners, and that layout doesn't change. |
| [hit-area-area.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-area.html) | The shape of the area: every form of the value, on each side; the border box, which isn't part of it; rounded and shaped corners; every kind of box; writing modes; and zoom. |
| [hit-area-fragments.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-fragments.html) | Boxes that are broken over lines and columns. |
| [hit-area-transforms.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-transforms.html) | Transforms on the element and its ancestors. |
| [hit-area-arbitration.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-arbitration.html) | Who gets the hit: siblings, two areas that meet, nested elements, clipping, text, and elements that can't be hit. |
| [hit-area-ancestors.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-ancestors.html) | Which elements give up hits (ancestors in the flat tree only, not their text) and which can take them. Shadow trees, popovers, and frames. |
| [hit-area-nearest.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-nearest.html) | The nearest of several elements, and the one painted later when two are equally near. |
| [hit-area-clipping.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-clipping.html) | What clips the area, `overflow`, `clip-path`, and the viewport, and what doesn't. |
| [hit-area-events.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-events.html) | Events, focus, and `:hover`. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or `run-tests.mjs`. |
| [hit-area-input.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-input.html) | More trusted input: enter and leave, double-clicks, context menus, the wheel, drag and drop, `:active`, offsets, and text selection. |
| [hit-area-touch.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-touch.html) | Touch events and `touch-action`. It needs a runner that sends touches, such as `./wpt run`; `run-tests.mjs` doesn't, so its subtests report PRECONDITION_FAILED there. |
| [hit-area-unchanged.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-unchanged.html) | No effect on layout, scrollable overflow, geometry in script, or stacking. |
| [hit-area-paint.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-paint.html) | A reftest: nothing is painted, and the focus ring and outlines follow the box. |
| [hit-area-manual.html](https://github.com/arronei/CSS-Additions/blob/main/hit-area/tests/hit-area-manual.html) | By hand: the cursor, page zoom, pinch zoom, touch, and the tap highlight. Each step's buttons are disabled if the element has no larger area. |

`support/helpers.js` has the helpers these share.
