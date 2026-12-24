# Native picker size: tests

Conformance tests for the [native picker size spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/test.html). These are in [web-platform-tests](https://web-platform-tests.org/) format,
so they run from a WPT server or this repository's runner: [Running the tests](../../tests/) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable. The native picker is drawn outside the page and the spec keeps its used size
  from scripts, so its width is checked by hand; everything up to the computed style, and the behavior around the
  picker that must not change, is automated.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards (malformed and near-miss forms of the selector stay invalid). Every other
  subtest fails without the feature, so a pass means the browser does what the spec says: each assertion that
  something doesn't apply, doesn't change, or isn't exposed first checks, in the same subtest, that a
  `::picker(select native)` rule reaches the element. If another subtest passes in a browser without the feature, that
  subtest is broken: `node tools/run-tests.mjs --baseline native-picker-size`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), every subtest but the guards fails, as
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists. Each is a **polyfill gap** (a deliberate non-goal: the
  polyfill stands in a base-select picker and doesn't emulate CSSOM; a script could wrap CSSOM, as the reference model
  in REQUIREMENTS.md shows): the browser's CSS parser drops `::picker(select native)`, and the polyfill doesn't wrap
  `getComputedStyle()`, `CSS.supports()`, `@supports`, or the style sheets, so they don't know it. REQUIREMENTS.md
  says more.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports `::picker(select native)`; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), and the widths are checks by eye, disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | The widths, on the polyfill's base appearance stand-in, in any browser that supports `appearance: base-select`. It doesn't check a native implementation. |

## Manual tests

Run these in any browser, from a WPT server or this repository's runner's server: open one and follow what the page
says. Each step has Pass and Fail buttons; a step whose script precondition fails (the selector doesn't parse, its rule
doesn't reach its `select`, or the `select` doesn't have a native picker) fails at once with its buttons disabled.

- [picker-native-manual.html](picker-native-manual.html): the native picker's width (`anchor-size()`, caps, floors,
  `min-inline-size: 0`, percentages, `box-sizing`, `em`, `max-content`, the physical `width` and `max-width`, a vertical
  `select`), the user agent's rule and limits (moved before it is narrowed), rules for `::picker(select)` and
  `::picker(select native)` staying apart, other properties not applying, options that don't fit (a long word with no
  break opportunity too), assistive technology, base appearance, and pickers that aren't drop-down lists. The first
  press of Pass or Fail is a step's answer; both buttons are then disabled and the step shows the choice.

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so. They share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/native-picker-size/tests/support/helpers.js).

| Test | What it checks |
| --- | --- |
| [picker-native-computed.html](https://github.com/arronei/CSS-Additions/blob/main/native-picker-size/tests/picker-native-computed.html) | ::picker(select native) is a different pseudo-element from ::picker(select): declarations for one don't apply to the other, whatever their specificity or importance. It matches exactly where ::picker(select) does, whatever the appearance, inherits from the select, resolves `em` against the font it inherits, maps the physical properties under its writing mode, and reports computed values, never the picker's used size. |
| [picker-native-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/native-picker-size/tests/picker-native-parsing.html) | ::picker() takes native after its form control identifiers, and only there, case-insensitively. native is not a form control identifier, and near misses stay invalid. `@supports selector(…)` is true, and a style rule keeps its sizing declarations, `anchor-size()` included. |
| [picker-native-rendering.html](https://github.com/arronei/CSS-Additions/blob/main/native-picker-size/tests/picker-native-rendering.html) | With testdriver.js: a rule for it changes neither the select nor the page; `appearance` on it doesn't give the picker base appearance; it doesn't size a picker with base appearance; its used size isn't exposed while the native picker is open; opening, closing, keys, and events are the same; option names and roles don't change; `anchor-name` on it makes no anchor, so `anchor-size()` can't read the picker's size. |
