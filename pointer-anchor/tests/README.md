# Anchoring to the pointer: tests

Conformance tests for the [Anchoring to the pointer spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested, manual, or untestable, the changes to existing subtests that need the owner's approval, the polyfill's
  expected failures, the mutation check, and ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature. They
  are deliberate no-regression guards: the anchor name `--pointer` stays valid, and near misses such as
  `pointer --row`, `pointer()`, and `anchor-name: pointer` stay invalid. Every other subtest fails without the feature,
  so a pass means the browser does what the spec says: each assertion that a box has no point, isn't hidden, or doesn't
  move first checks, in the same subtest, that the box is anchored where only `position-anchor: pointer` puts it. If
  another subtest passes in a browser without the feature, that subtest is broken: `node tools/run-tests.mjs
  --baseline pointer-anchor`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 33 of the 77 subtests pass. The 44 others are in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json), each labelled in REQUIREMENTS.md as a
  **polyfill gap** (the point is recorded in a microtask after `beforetoggle` or a DOM change, so a box measured in the
  same task as `showPopover()` has no point yet; a change of containing block, a `display` transition shown again, and
  a box shown by `:hover` aren't noticed; `anchor-size()` resolves to 0; `match-parent` isn't rewritten), a **limit of
  script** (the value isn't in CSSOM, so `el.style`, `getComputedStyle()`, `CSS.supports()`, and style rules don't know
  it; the anchor is an element; a frame doesn't load the polyfill), or a **polyfill bug**
  (a transformed containing block puts the point in the wrong place, and one whose transform can't be inverted still
  gets a point).
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports `position-anchor: pointer`; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), checks that need a click or a key press wait for it (a context menu, a scrolling map, a card shown a second after a click, a `:hover` tip, a chart with an arrow and an axis from the pointer, dialogs, and a size from `anchor-size()`; a keyboard check counts only once its pointer check has passed), and touch, a pen, a mouse outside the window, a screen reader, and an interest invoker are checked by eye, disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | A context menu, a scrolling map, and a chart, in any browser, with the polyfill. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server or this repository's runner, not from this site. [Running the tests](../../#tests) says how.
Select a test to read it. Each assertion message in the subtests added with REQUIREMENTS.md says what the spec expects
and which section says so. They share
[support/pointer.js](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/support/pointer.js), whose
`rest_at()` makes the document forget the pointer (a key press, Shift, then a wait until the window has no transient
activation) before it rests the mouse at a point. It relies on Shift giving no transient activation, as in Chromium:
then the wait is only for what is left of an earlier click's activation (up to about 5 seconds), not a full one each
time. Some tests take a while, and triggering-interaction.html, scroll.html, and expiry.html have a long timeout. The
runner sends the mouse button that an action names (`pointerDown({ button })`), so right-clicks and middle clicks are
tested too.

| Test | What it checks |
| --- | --- |
| [position-anchor-pointer-anchor-box.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-anchor-box.html) | The pointer anchor box has no size: anchor() resolves every side, physical, logical, or a percentage, to the point, anchor-size() uses its fallback or is invalid without one, anchor-center and position-area (span-all, a center track) work around the point, fallbacks flip around it, and a named anchor() still refers to its element. It isn't an element, isn't hit tested, isn't `--pointer`, ignores anchor-scope, and leaves the focus order alone; position-visibility doesn't hide a box that has a point. match-parent (also on a pseudo-element) uses the parent's point and records none of its own, and changing position-anchor to pointer records the point then. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or the runner. |
| [position-anchor-pointer-no-interaction.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-no-interaction.html) | A box that isn't pointer-initiated has no pointer anchor point, so pointer behaves as auto: the box uses its implicit anchor element (also for anchor-size()), or has no default anchor box, and position-visibility: anchor-valid hides it only then. Nothing in this test sends pointer input. |
| [position-anchor-pointer-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-parsing.html) | position-anchor accepts the keyword pointer, which computes to itself, isn't inherited, and isn't an anchor name; CSS.supports(), @supports, and style rules know it. |
| [position-anchor-pointer-popover.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-popover.html) | A popover or a modal or non-modal dialog opened with the pointer is anchored to where the pointer was when it opened, and stays there. Opening it again, also during its exit transition, records a new point. Opened from the keyboard, it uses its implicit anchor element. Events that script dispatches don't move the point. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or the runner. |
| [position-anchor-pointer-triggering-interaction.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-triggering-interaction.html) | The point comes from the triggering interaction: a popover shown a moment after a click, when the pointer has drifted, is anchored where the click was, a box shown during pointerdown or pointerup where that event was, and one shown while dragging where the button was pressed. A right-click (during its contextmenu and after it) and a middle-button click (its auxclick) are triggering interactions at their point. A key press, or a click from the keyboard, gives no point, and stops the mouse resting until it moves again, which untrusted events don't do. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or the runner. |
| [position-anchor-pointer-scroll.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-scroll.html) | The point is fixed in the box's containing block, mapped through scroll offsets when it is recorded: a popover or a position: fixed box stays in place in the window when the page scrolls, an absolutely positioned box in scrolled content or in the page scrolls with it, also when the page was scrolled when it was recorded, and a box stays put when only something under the point scrolls. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or the runner. |
| [position-anchor-pointer-record.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-record.html) | When the point is recorded and removed: again when the containing block changes or a box is shown again during a display transition, not for a position fallback; kept while the box is displayed and removed when it isn't, or when it is recorded again with no pointer; mapped through a transformed containing block, and none for one whose transform can't be inverted; a containing block's border and padding don't move the box from the point; scrolling doesn't record it again. A box that a :hover rule shows is anchored where the pointer entered. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or the runner. |
| [position-anchor-pointer-expiry.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-expiry.html) | A click stays current for as long as its transient activation lasts, and stops being current when it ends; then the box uses where the pointer rests, which pressing the mouse leaves it doing. While the pointer is locked there is no last pointer position. Waits for activation to expire, so it has a long timeout. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or the runner. |
| [position-anchor-pointer-frames.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-frames.html) | Each document gets the position of a pointer over its own viewport only: a pointer over a child frame gives the parent no point, and the frame its own. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or the runner. |
| [position-anchor-pointer-interest.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-interest.html) | A card shown by an interest invoker is anchored where the pointer rests, or to the invoker from the keyboard. Skipped as optional where `interestfor` isn't supported. Sends trusted input with `testdriver.js`, so run it with `./wpt run` or the runner. |

## Manual tests

Some requirements need input the runner can't send. This page is in WPT's manual test format: open it in the browser
and press Pass or Fail for each step. The runner skips it. Each step first checks by script that the browser supports
`position-anchor: pointer` and that the step's boxes compute to it; where they don't, the step fails at once and its
buttons are disabled.

| Test | What it checks |
| --- | --- |
| [position-anchor-pointer-manual.html](https://github.com/arronei/CSS-Additions/blob/main/pointer-anchor/tests/position-anchor-pointer-manual.html) | A context menu opened by a right-click is at the click, and from the keyboard (Menu key or Shift+F10) at its list item; a tap gives a point, and a box shown well after a tap uses its implicit anchor element; a pen resting over the page gives a point; a mouse outside the window gives none; a screen reader's click gives none. |
