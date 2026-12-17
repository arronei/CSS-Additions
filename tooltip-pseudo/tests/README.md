# The `::tooltip` pseudo-element: tests

Conformance tests for the [The `::tooltip` pseudo-element spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page
says what should happen.

- [tooltip-manual.html](tooltip-manual.html): ::tooltip: appearance and behavior.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [tooltip-computed-style.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-computed-style.html) | getComputedStyle(element, '::tooltip') returns the tooltip's style when none is displayed. It inherits from the originating element. Author declarations apply only for the tooltip properties, the extended set applies entirely or not at all, and the user agent's fixed values can't be changed. The user agent style has no transition, because the delay is `interest-delay-start` on the element. |
| [tooltip-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-parsing.html) | ::tooltip is a pseudo-element that can end a compound selector, including after ::part(). TooltipText and TooltipBackground are system colors. |
