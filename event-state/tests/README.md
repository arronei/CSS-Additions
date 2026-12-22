# CSS Event State: tests

Conformance tests for the [CSS Event State spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs event-state`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [event-state-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-state-parsing.html) | The values each property accepts, how they serialize, and that neither is inherited. Names that don't start with `data-`, events and keys that aren't in the lists, and lists with one invalid item aren't accepted. |
| [event-fire-actions.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-actions.html) | `set`, `clear`, and `toggle`, the default attribute and named ones, the order of items, the case of names on HTML and SVG elements, `display: none`, and pseudo-elements. |
| [event-fire-events.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-events.html) | Which events match, trusted or not, and what `keydown()` ignores: modifiers other than Shift, repeats, and composition. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or `run-tests.mjs`. |
| [event-fire-descendants.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-descendants.html) | Events from descendants count, each kind of control keeps its clicks and keys, only the nearest element toggles an attribute, and shadow trees. |
| [event-fire-processing.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-processing.html) | The changes are collected before the listeners and made after them, before activation behavior. `preventDefault()` stops them and `stopPropagation()` doesn't. A change of style alone never changes the attribute. |

`support/helpers.js` has the helpers these share. [baseline-passes.json](baseline-passes.json) lists the subtests that
pass in a browser without the feature: the values that must stay invalid.
