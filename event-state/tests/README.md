# CSS Event State: tests

Conformance tests for the [CSS Event State spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  manual or untestable, the polyfill's expected failures, the mutation check, and ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature. They
  are deliberate no-regression guards: values outside the grammar, which must stay invalid. Every other subtest fails
  without the feature: each assertion that nothing changes, or that a value is invalid, comes with one in the same
  subtest that only a browser with the feature can pass. `node tools/run-tests.mjs --baseline event-state`, in a stock
  Chrome, fails if that stops being true.
- With the polyfill (`--polyfill`), 204 of the 264 subtests pass. The 60 others are in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json), each labelled in REQUIREMENTS.md as a **polyfill
  gap** (the properties aren't in CSSOM; a stopped event makes its changes late; style sheets in shadow trees, frames,
  and constructed style sheets aren't read; `all` and `@keyframes`) or a **polyfill bug** (escapes and comments in a
  value; a name with a colon; an editing host in another one; an event that doesn't bubble, for a shadow host). None is a
  **limit of script**.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the properties. Each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), some checks wait for you to click, press a key, or point, and a smooth change, a held key, an input method, a finger, and assistive technology are checked by eye, disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | Photos, messages, nested cards, and a sticker, in any browser, with the polyfill. It doesn't check a native implementation. |

## Automated tests

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs event-state`, not from this site.
[Running the tests](../../tests/) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [event-state-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-state-parsing.html) | The values each property accepts, how they serialize, and that neither is inherited. Names that don't start with `data-`, events and keys that aren't in the lists, and lists with one invalid item aren't accepted. |
| [event-fire-actions.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-actions.html) | `set`, `clear`, and `toggle`, the default attribute and named ones, the order of items, the case of names on HTML and SVG elements, `display: none`, and pseudo-elements. |
| [event-fire-events.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-events.html) | Which events match, trusted or not, and what `keydown()` ignores: modifiers other than Shift, repeats, and composition. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or `run-tests.mjs`. |
| [event-fire-descendants.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-descendants.html) | Events from descendants count, each kind of control keeps its clicks and keys, only the nearest element toggles an attribute, and shadow trees. |
| [event-fire-processing.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-processing.html) | The changes are collected before the listeners and made after them, before activation behavior. `preventDefault()` stops them and `stopPropagation()` doesn't. A change of style alone never changes the attribute. |
| [event-fire-values.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-values.html) | Names, events, and keys that the spec leaves out are invalid, also through `var()`, and attributes such as `sandbox` and `disabled` can't be reached. `@supports`, CSSOM, inheritance, `all`, animations, and transitions. |
| [event-fire-escaped-names.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-escaped-names.html) | Names with characters that need an escape in CSS. |
| [event-fire-path.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-path.html) | More controls and things that aren't controls, every key in a control, which toggle is the nearest, and shadow trees: `:host`, slots, a page's rules, and events that aren't composed or don't bubble. |
| [event-fire-dispatch.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-dispatch.html) | The path and styles from before the first listener are used, and the DOM after the last one. Canceled, stopped, repeated, and nested events. Mutation records, custom elements, namespaces, and how long the attribute stays. |
| [event-fire-input.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-input.html) | The user's input: a double-click, the right button, links, labels, form controls, Tab, the pointer, each key in the list, typing, shortcuts, and disabled and inert elements. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or `run-tests.mjs`. |
| [event-fire-limits.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-limits.html) | The edges of the limits: every type of `input` as a control, controls that keep their keys or aren't rendered, the case of key names, modifiers with every key, untrusted events of every type, events that are canceled in each way, elements that the browser made, and `:visited` rules. |
| [event-fire-documents.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-documents.html) | XML documents, a frame with script turned off, Content Security Policy, and events and elements in other documents. |

`support/helpers.js` has the helpers that these share.

## Manual tests

Some requirements need input the runner can't send. This page is in WPT's manual test format: open it in the browser and
press Pass or Fail for each step. The runner skips it. Each step first checks by script that the browser supports
`event-fire` and that the step's element computes to it; where it doesn't, the step fails at once and its buttons are
disabled.

| Test | What it checks |
| --- | --- |
| [event-fire-manual.html](https://github.com/arronei/CSS-Additions/blob/main/event-state/tests/event-fire-manual.html) | A held key counts once; Enter and Escape in an input method don't count; a finger enters and leaves; a tap; a pen that hovers; a click from assistive technology. |
