# Anchoring to the pointer: tests

Conformance tests for the [Anchoring to the pointer spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [position-anchor-pointer-anchor-box.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-anchor-box.html) | The pointer anchor box has no size: anchor() resolves every side to the point, anchor-size() uses its fallback, and a named anchor() still refers to its element. match-parent uses the parent's point, and changing position-anchor to pointer records the point then. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [position-anchor-pointer-no-interaction.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-no-interaction.html) | A box that isn't pointer-initiated has no pointer anchor point, so pointer behaves as auto: the box uses its implicit anchor element, or has no default anchor box. Nothing in this test sends pointer input. |
| [position-anchor-pointer-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-parsing.html) | position-anchor accepts the keyword pointer, which computes to itself and isn't an anchor name. |
| [position-anchor-pointer-popover.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-popover.html) | A popover opened with the pointer is anchored to where the pointer was when it opened, and stays there. Opening it again records a new point. Opened from the keyboard, it uses its implicit anchor element. Events that script dispatches don't move the point. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [position-anchor-pointer-triggering-interaction.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-triggering-interaction.html) | The point comes from the triggering interaction: a popover shown a moment after a click, when the pointer has drifted, is anchored where the click was. A popover shown by a key press isn't pointer-initiated, though the mouse still rests over the page. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [position-anchor-pointer-scroll.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-scroll.html) | The point is fixed in the box's containing block: a popover stays in place in the window when the page scrolls, and an absolutely positioned box in scrolled content scrolls with it. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
