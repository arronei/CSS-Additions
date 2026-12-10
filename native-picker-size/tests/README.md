# Native picker size: tests

Conformance tests for the [native picker size spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page
says what should happen.

- [picker-native-manual.html](picker-native-manual.html): the native picker's width, the rules for `::picker(select)`
  and `::picker(select native)` staying apart, the browser's limits, options that don't fit, and base appearance.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [picker-native-computed.html](https://github.com/arronei/CSS-Additions/blob/main/native-picker-size/tests/picker-native-computed.html) | ::picker(select native) is a different pseudo-element from ::picker(select): declarations for one don't apply to the other. It inherits from the select, and it matches whatever the select's appearance is. |
| [picker-native-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/native-picker-size/tests/picker-native-parsing.html) | ::picker() takes native after its form control identifiers, and only there. native is not a form control identifier. |
