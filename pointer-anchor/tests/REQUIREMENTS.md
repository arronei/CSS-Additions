# Anchoring to the pointer (`position-anchor: pointer`): requirements and tests

Every testable requirement in the [Anchoring to the pointer
spec](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/), section by section, with the subtests that check
it.

It covers the value and its definition, the pointer anchor box, `match-parent`, the last pointer position, the
triggering interaction, the record steps and when they run, scrolling and the containing block, and the accessibility,
interaction, privacy, and security sections.

Rows marked "Derived" follow from CSS Anchor Positioning, CSS Values, CSSOM, or HTML rather than from a sentence of
this spec.

The non-normative section "Changes to other specifications" (#integration) isn't a requirement; where the tests rely
on it (popovers and dialogs record the point when they are shown) the row says so.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js input, run by `tools/run-tests.mjs`, which sends the left, middle, or right mouse
  button that an action names)
- **manual** (a person, with [position-anchor-pointer-manual.html](position-anchor-pointer-manual.html), whose steps
  check by script that the feature is present and disable Pass and Fail without it, or with the [native
  demo](../demo/))

**How the point is read.**

The pointer anchor box has no size and isn't an element, so the tests read where it is from the positioned box:
`getBoundingClientRect()` of a box with `position-area: bottom span-right` (its top-left corner is at the point), or
with `top: anchor(top); left: anchor(left)`.

A box with no point and no anchor uses `anchor()` fallbacks of 77px from the top and 33px from the left where that
matters, so "no point" is a position that no point gives.

**Forgetting the pointer.** A box shown by script, with no current triggering interaction, gets the point where the
mouse rests.

To test the cases that follow, [support/pointer.js](support/pointer.js) sends a key press, Shift, and then waits until
the window has no transient activation, so the document has no current triggering interaction and the pointer isn't
resting.

Chromium gives Shift no activation, so the wait is only for what is left of an earlier click's activation (up to about
5 seconds); `rest_at()` relies on that, and the one subtest that calls it while a transition runs checks afterwards
that the transition is still running.

`rest_at()` then moves the mouse far away and back, which is more than any user-agent-defined distance in practice
(Ambiguity 5).

Summary: 66 requirements.

- **53 covered** (2 of them, PA-27 and PA-30, only by the manual page)
- **1 proxy** (PA-46, assistive technology, through a keyboard click)
- **8 partly** (PA-17, where the spec's own example is wrong: Ambiguity 1; PA-12, PA-35, PA-37, PA-41, PA-45, PA-62,
  PA-64, each saying which part is untested and why)
- **no gaps**
- **1 untestable** (PA-18, developer tools)
- **3 n/a** (PA-63, PA-65, PA-66: informative or non-normative text)

Before this work, the tests had 27 subtests in 6 files and no requirement list, and 10 of them passed in a browser
without the feature: 7 parsing guards and 3 vacuous subtests (listed in the approval table below). Now there are 77
subtests in 10 automated files, and a manual page with 6 steps.

In a stock browser 8 pass, all of them no-regression guards listed in [baseline-passes.json](baseline-passes.json);
`node tools/run-tests.mjs --baseline pointer-anchor` exits 0. Every other subtest fails in a stock browser at a
positive assertion or a precondition, with no harness error or timeout.

Subtest names are quoted exactly; file names drop the `position-anchor-pointer-` prefix. "(guard)" marks a subtest in
[baseline-passes.json](baseline-passes.json).

Every subtest that asserts that a box has no point, isn't hidden, doesn't move, or that something has no effect first
proves, in the same subtest, that the feature is active: with a positive precondition on the same box or a box beside
it (the box is at a point that only `position-anchor: pointer` puts it at), or, in no-interaction.html, with
`assert_implements` on `CSS.supports()` and then a positive assertion on a box beside it.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| PA-1 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | `position-anchor` accepts the keyword `pointer`. Derived (CSS Values): it is ASCII case-insensitive, serializes in lowercase, and computes to itself. | parsing.html: "e.style['position-anchor'] = \"pointer\" should set the property value", "… \"POINTER\" …", "Property position-anchor value 'pointer'" | automated | covered |
| PA-2 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | Derived (CSSOM, CSS Conditional): `CSS.supports()`, `@supports`, and style rules know the value. | parsing.html: "CSS.supports() accepts position-anchor: pointer", "@supports (position-anchor: pointer) applies in a style sheet", "a style rule keeps position-anchor: pointer, and it computes to pointer" | automated | covered |
| PA-3 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | The value is a keyword, not an `<anchor-name>`: `--pointer` stays an ordinary anchor name, `pointer` can't be combined or repeated or used as a function, and `anchor-name: pointer` stays invalid. | parsing.html: "pointer is a keyword of position-anchor only"; "e.style['position-anchor'] = \"--pointer\" should set the property value", "Property position-anchor value '--pointer'", the five "… should not set the property value" subtests for `position-anchor`, and "e.style['anchor-name'] = \"pointer\" should not set the property value" (guard) | automated | covered |
| PA-4 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | Derived (CSS Anchor Positioning): `position-anchor` isn't inherited, and `inherit` takes `pointer` from the parent. | parsing.html: "position-anchor: pointer isn't inherited, and inherit takes it from the parent" (with a precondition that the parent computes to `pointer`) | automated | covered |
| PA-5 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | With a pointer anchor point, the default anchor box is the pointer anchor box at that point, and the box has no default anchor element. | anchor-box.html: "anchor() resolves every side to the point", "the pointer anchor box isn't an element, isn't hit tested, and doesn't change the DOM"; popover.html: "a popover opened by a click is anchored where the click was, and stays there" | testdriver | covered |
| PA-6 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value), [#a11y](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#a11y) | With no point, the value behaves as `auto`: the box uses its implicit anchor element. | no-interaction.html: "with no pointer input, the box uses its implicit anchor element", "with no pointer input, anchor-size() measures the implicit anchor element"; popover.html: "a popover opened from the keyboard uses its implicit anchor element"; triggering-interaction.html: "a popover shown by a key press isn't pointer-initiated, though the mouse rests over the page" | automated + testdriver | covered |
| PA-7 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | With no point and no implicit anchor element, the box has no default anchor box, so `position-area` doesn't apply and `anchor()` uses its fallback. | no-interaction.html: "with no pointer input and no implicit anchor element, the box has no default anchor box"; record.html: "a containing block whose transform can't be inverted gives no point" | automated + testdriver | covered |
| PA-8 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | Everything that uses the default anchor box uses the pointer anchor box: `position-area`, `anchor-center`, `anchor()` and `anchor-size()` without a name, `position-try-fallbacks`, `position-visibility`. | anchor-box.html: "anchor() resolves every side to the point", "anchor-center centers the box on the point", "anchor-size() of the pointer anchor box uses its fallback", "position-area: bottom span-all centers the box …", "position-try-fallbacks flip the box around the point near the edge of the window", "position-visibility doesn't hide a box that has a pointer anchor point"; every popover subtest (`position-area`) | testdriver | covered |
| PA-9 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | The anchor functions with an `<anchor-name>` are unchanged, so one axis can come from the pointer and the other from an element. | anchor-box.html: "a named anchor() still refers to its element" | testdriver | covered |
| PA-10 | [#value](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#value) | `pointer` can't clash with a name an author gave an element: it doesn't refer to an element whose `anchor-name` is `--pointer`. | anchor-box.html: "position-anchor: pointer doesn't refer to an element named --pointer" | testdriver | covered |
| PA-11 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | The pointer anchor box has a width and height of zero and is placed in the positioned box's containing block at the point. | anchor-box.html: "anchor() resolves every side to the point", "anchor() resolves every anchor-side, physical, logical, or a percentage, to the point"; scroll.html: "an absolutely positioned box in scrolled content scrolls with the place that was clicked"; record.html: "a box in a containing block with a border and padding is at the point" | testdriver | covered |
| PA-12 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box), [#a11y](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#a11y) | It isn't an element and isn't in the box tree; it doesn't paint, isn't hit tested, and doesn't affect layout. | anchor-box.html: "the pointer anchor box isn't an element, isn't hit tested, and doesn't change the DOM" (hit testing at the point still finds the element under it, the number of elements and the box's siblings are unchanged, and a sibling selector still matches) | testdriver | partly: "doesn't paint" isn't checked. The box has no size, so it could paint only something with no area, such as an outline; a reftest would need pointer input before its screenshot, which reftests can't send |
| PA-13 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | Edges: `anchor()` resolves to the point for every `<anchor-side>`: `top` and `bottom`, `left`, `right`, `center`, logical sides, and percentages. | anchor-box.html: "anchor() resolves every side to the point", "anchor() resolves every anchor-side, physical, logical, or a percentage, to the point" | testdriver | covered |
| PA-14 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | Size: `anchor-size()` that refers to the pointer anchor box uses its fallback, or, with none, makes the declaration invalid at computed-value time. | anchor-box.html: "anchor-size() of the pointer anchor box uses its fallback" (now with a precondition), "anchor-size() of the pointer anchor box uses its fallback for every size, or is invalid without one" (`self-inline`, `height` in `min-height`, `block` in `height` on a box with no `min-height`, and `width` and `height` with no fallback) | testdriver | covered |
| PA-15 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | `position-area` builds its grid around the point; `bottom span-right` puts the box's top-left corner at the point. | Every popover, triggering-interaction, scroll, record, and expiry subtest reads the point this way | testdriver | covered |
| PA-16 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | `position-area: bottom span-all` centers the box under the point with `anchor-center`, shifting it to stay in the containing block. | anchor-box.html: "position-area: bottom span-all centers the box under the point, shifted to stay in the containing block" | testdriver | covered |
| PA-17 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | A box with only the center column or row selected has no room in that axis and shrinks to its min-content size. | anchor-box.html: "position-area with only the center column selected shrinks the box to its min-content size" (with `bottom center`) | testdriver | partly: the spec's example, `position-area: bottom`, is `bottom span-all` in CSS Anchor Positioning, so it isn't tested (Ambiguity 1) |
| PA-18 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | Developer tools should warn when a box anchored to the pointer has an unspanned center track. | — | — | untestable: developer tools aren't visible to a page |
| PA-19 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | Visibility: no box lies between the pointer anchor box and the positioned box, so it is never clipped by intervening boxes, and `anchor-visible` never hides a box because of it. | anchor-box.html: "position-visibility doesn't hide a box that has a pointer anchor point"; scroll.html: "a box stays where it is when something under the point scrolls but its containing block doesn't" (`anchor-visible`, the point's place scrolled out of a clipping box) | testdriver | covered |
| PA-20 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box) | `anchor-valid` hides a box with `pointer` only when it has neither a point nor an implicit anchor element. | no-interaction.html: "position-visibility: anchor-valid hides a box with pointer only when it has no point and no implicit anchor element"; anchor-box.html: "position-visibility doesn't hide a box that has a pointer anchor point" | automated + testdriver | covered |
| PA-21 | [#anchor-box](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#anchor-box), [#scrolling](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#scrolling) | Scroll: the pointer anchor box's remembered scroll offset is zero. | scroll.html: "an absolutely positioned box in scrolled content scrolls with the place that was clicked", "a box stays where it is when something under the point scrolls but its containing block doesn't" | testdriver | covered |
| PA-22 | [#match-parent](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#match-parent) | A box with `match-parent` whose parent uses a pointer anchor box uses the same point, in the parent's containing block. | anchor-box.html: "position-anchor: match-parent uses the parent's pointer anchor box", "a box with position-anchor: match-parent doesn't record a point of its own" | testdriver | covered |
| PA-23 | [#match-parent](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#match-parent) | For a pseudo-element, the originating element's point. | anchor-box.html: "position-anchor: match-parent on a pseudo-element uses its originating element's point" (the spec's callout example) | testdriver | covered |
| PA-24 | [#match-parent](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#match-parent) | The `match-parent` box doesn't record a point of its own. | anchor-box.html: "a box with position-anchor: match-parent doesn't record a point of its own" (the child is placed at the parent's point, not at its own containing block's mapping of it) | testdriver | covered |
| PA-25 | [#last-position](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#last-position) | The last pointer position is nothing to begin with. | no-interaction.html: all four subtests (nothing in the file sends input) | automated | covered |
| PA-26 | [#last-position](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#last-position) | Trusted pointer input from a mouse or a pen sets it to the event's `clientX` and `clientY`. | popover.html: "a popover that script shows after pointer input is pointer-initiated"; expiry.html: "once a click is no longer current, the box uses where the pointer rests"; manual.html step 4 (pen) | testdriver + manual | covered |
| PA-27 | [#last-position](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#last-position), [#privacy](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#privacy) | When the pointer leaves the viewport, it is set to nothing. | manual.html step 5; native demo "A mouse outside the window" | manual | covered (manual only: testdriver can't move the pointer outside the viewport) |
| PA-28 | [#last-position](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#last-position), [#privacy](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#privacy), [#security](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#security) | When the pointer moves over a child navigable, it is set to nothing, and the child document keeps its own. A frame can't learn where the pointer is in the document that embeds it, or the other way round. | frames.html: "each document gets the position of a pointer over its own viewport only" (the parent's box gets no point while the pointer is over the frame; the frame's box gets the frame's point) | testdriver | covered |
| PA-29 | [#last-position](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#last-position) | While the pointer is locked, it is nothing. | expiry.html: "while the pointer is locked, there is no last pointer position" | testdriver | covered |
| PA-30 | [#last-position](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#last-position) | Touch contacts don't set it; a touch gives a point only through the triggering interaction, which expires. | manual.html step 3; native demo "A tap" and "A touch long-press" | manual | covered (manual only: the runner sends mouse input) |
| PA-31 | [#last-position](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#last-position) | Events that script dispatches don't change it. | popover.html: "events that script dispatches don't change the last pointer position"; triggering-interaction.html: "events that script dispatches don't give a point after a key press" | testdriver | covered |
| PA-32 | [#last-position](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#last-position), [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | A box that a `:hover` rule shows uses the last pointer position, recorded when it starts being displayed, and doesn't follow the pointer. | record.html: "a box that a :hover rule shows is anchored where the pointer entered, and stays there"; native demo ":hover" checks | testdriver | covered |
| PA-33 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | Pointer input: a trusted `PointerEvent` with a non-empty `pointerType`, including `click`, `auxclick`, and `contextmenu` that a pointer caused. | popover.html: "a popover opened by a click is anchored where the click was, and stays there"; triggering-interaction.html: "a box shown during pointerdown or pointerup is anchored where that event was", "a right-click is a triggering interaction at its point, during its contextmenu and after it", "a middle-button click is a triggering interaction at its point, during its auxclick and after it"; manual.html step 1 (right-click `contextmenu`, also with a pen or a finger) | testdriver + manual | covered |
| PA-34 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | A `click` or `contextmenu` that the keyboard or assistive technology caused has an empty `pointerType` and isn't pointer input. | triggering-interaction.html: "a click from the keyboard is a triggering interaction with no point"; popover.html: "a popover opened from the keyboard uses its implicit anchor element"; manual.html steps 2 and 6 | testdriver + manual | covered (Ambiguity 4: Chromium gives a keyboard `contextmenu` the `pointerType` "mouse") |
| PA-35 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | `pointerdown`, `pointerup`, `click`, `auxclick`, `contextmenu` that are pointer input, from any pointer, primary or not, set the triggering interaction with the event's point. | triggering-interaction.html: "a box shown during pointerdown or pointerup is anchored where that event was", "a box shown while dragging is anchored where the button was pressed" (the `pointerdown` alone, whatever subtest ran before), "a popover shown after the pointer drifted is anchored where the click was", "a right-click is a triggering interaction at its point, …", "a middle-button click is a triggering interaction at its point, …" | testdriver | partly: non-primary pointers need a second pointer, which the runner can't send. A `click`, `auxclick`, or `contextmenu` follows a `pointerdown` or `pointerup` at the same point, so whether it sets the triggering interaction itself can't be told apart |
| PA-36 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | A keyboard event, and a `click`, `auxclick`, or `contextmenu` with an empty `pointerType`, set it with no point. | triggering-interaction.html: "a popover shown by a key press isn't pointer-initiated, though the mouse rests over the page" (now with a precondition), "a click from the keyboard is a triggering interaction with no point" | testdriver | covered |
| PA-37 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input), [#interactions](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#interactions) | An interest invoker gaining interest sets it: the point is where the pointer was when the user agent started waiting for the interest delay, or nothing from the keyboard. | interest.html: "a card shown by an interest invoker is anchored where the pointer rests, or to the invoker from the keyboard" (`assert_implements_optional` on `interestfor`); native demo "Interest invoker" | testdriver + manual | partly: only a pointer that rests where it started waiting is tested (Ambiguity 3) |
| PA-38 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | A `pointermove` doesn't set it. | triggering-interaction.html: "a popover shown after the pointer drifted is anchored where the click was" (the moves after the click don't replace it), "a box shown while dragging is anchored where the button was pressed" (shown during a `pointermove`) | testdriver | covered |
| PA-39 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | It is current while its event is being dispatched, and afterwards while the window has transient activation. | triggering-interaction.html: "a box shown during pointerdown or pointerup is anchored where that event was", "a popover shown after the pointer drifted is anchored where the click was"; expiry.html: "a click stays current for as long as the window has the transient activation it gave" (1.5 seconds later, with activation still active) | testdriver | covered (Ambiguity 2) |
| PA-40 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | When it stops being current, the document has no triggering interaction. | expiry.html: "once a click is no longer current, the box uses where the pointer rests", "a click that is no longer current leaves the pointer resting where it was pressed" | testdriver | covered |
| PA-41 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | Pointer-initiated, case 1: an event or point that the host language gave decides it. | popover.html: "a popover opened by a click is anchored where the click was, and stays there" (an invoker button, `popovertarget`); interest.html | testdriver | partly: `showPopover({ at })` and a `showModal()` argument are only suggested in non-normative #integration (Ambiguity 6) |
| PA-42 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | Case 2: with a current triggering interaction, the box is pointer-initiated if and only if its point isn't nothing, and that point is the initiating point. | triggering-interaction.html: "a popover shown after the pointer drifted …", "a popover shown by a key press …", "a box shown during pointerdown or pointerup …", "a click from the keyboard …" | testdriver | covered |
| PA-43 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | Case 3: otherwise, the box is pointer-initiated if the last pointer position isn't nothing and the pointer is resting, and the initiating point is the last pointer position. | popover.html: "a popover that script shows after pointer input is pointer-initiated"; expiry.html: both subtests; record.html: ":hover" subtest; triggering-interaction.html: "a key press stops the pointer resting until it moves again" | testdriver | covered |
| PA-44 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | The resting pointer condition: the most recent interaction was moving or pressing a mouse or pen, not a keyboard event, an empty `pointerType`, or a touch. | triggering-interaction.html: "a key press stops the pointer resting until it moves again", "events that script dispatches don't give a point after a key press"; expiry.html: "a click that is no longer current leaves the pointer resting where it was pressed"; manual.html step 3 (touch) | testdriver + manual | covered |
| PA-45 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | Movement counts only once the pointer has moved a user-agent-defined distance since the last interaction that wasn't pointer input. | triggering-interaction.html: "a key press stops the pointer resting until it moves again" (a move of more than 300 pixels counts) | testdriver | partly: the distance is user-agent-defined, so a small move that must not count is untestable (Ambiguity 5) |
| PA-46 | [#input](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#input) | A screen reader's `click` with no pointer events before it is a triggering interaction with no point; the box uses its implicit anchor element. | triggering-interaction.html: "a click from the keyboard is a triggering interaction with no point" (the same empty `pointerType`); manual.html step 6 | testdriver + manual | proxy: testdriver can't drive an accessibility API |
| PA-47 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | Step 1: a box whose `position-anchor` isn't `pointer` records nothing. | anchor-box.html: "changing position-anchor to pointer while the box is displayed records the point then" (shown with another value, it has no point until the change) | testdriver | covered |
| PA-48 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | Steps 2 and 3: the old point is removed, and a box that isn't pointer-initiated has none. | record.html: "recording again for a box that isn't pointer-initiated removes its old point" | testdriver | covered |
| PA-49 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | Step 4: the point is mapped from the viewport into the containing block through the scroll offsets and transforms as they are now. | scroll.html: "the point is mapped through the scroll offset of the content when it is recorded", "the point is mapped through the page's scroll offset when it is recorded"; record.html: "the point is mapped into a transformed containing block", "a box in a containing block with a border and padding is at the point" | testdriver | covered |
| PA-50 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | If the mapping isn't possible (a transform can't be inverted), there is no point. | record.html: "a containing block whose transform can't be inverted gives no point" | testdriver | covered |
| PA-51 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | The point is recorded when the element begins generating boxes. | popover.html, scroll.html, record.html, expiry.html: every subtest that shows a box | testdriver | covered |
| PA-52 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | … when `position-anchor` changes to `pointer` while the box is displayed. | anchor-box.html: "changing position-anchor to pointer while the box is displayed records the point then" | testdriver | covered |
| PA-53 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | … when its containing block changes to a different box. | record.html: "a new point is recorded when the containing block changes" | testdriver | covered |
| PA-54 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record), [#interactions](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#interactions) | … when `display` changes back while a transition of `display` to `none` is still running. | record.html: "a box shown again during a display transition records a new point" | testdriver | covered |
| PA-55 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record), [#interactions](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#interactions) | … when the host language says to: popovers and dialogs when they are shown, also during an exit transition (#integration, non-normative). | popover.html: "showing the popover again records a new point", "a modal dialog opened by a click is anchored where the click was", "a non-modal dialog opened by a click is anchored where the click was", "a popover shown again during its exit transition records a new point" | testdriver | covered |
| PA-56 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | It isn't recorded again when position fallback styles are determined. | record.html: "a position fallback keeps the recorded point"; anchor-box.html: "position-try-fallbacks flip the box around the point …" | testdriver | covered |
| PA-57 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | It isn't recorded again when the pointer moves, on scroll, on layout, or when other properties change. | popover.html: "a popover opened by a click is anchored where the click was, and stays there"; record.html: "the point is kept while the box is displayed, and removed when it stops being displayed" (the pointer moves, the page scrolls, layout and another property change); scroll.html: all subtests | testdriver | covered |
| PA-58 | [#record](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#record) | The point is removed when the element stops generating boxes. | record.html: "the point is kept while the box is displayed, and removed when it stops being displayed" | testdriver | covered |
| PA-59 | [#scrolling](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#scrolling) | The point is fixed in the containing block: the box moves with it, and stays when something under the point moves but the containing block doesn't. | scroll.html: "a box stays where it is when something under the point scrolls but its containing block doesn't", "an absolutely positioned box in the page scrolls with the page" | testdriver | covered |
| PA-60 | [#scrolling](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#scrolling) | A popover, a modal dialog, or a `position: fixed` box stays in the same place in the window when the page scrolls. | scroll.html: "a popover stays in the same place in the window when the page scrolls", "a position: fixed box stays in the same place in the window when the page scrolls" | testdriver | covered |
| PA-61 | [#scrolling](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#scrolling) | An absolutely positioned box in scrolled content scrolls with the place that was clicked (the map example). | scroll.html: "an absolutely positioned box in scrolled content scrolls with the place that was clicked"; native demo map checks | testdriver | covered |
| PA-62 | [#a11y](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#a11y) | The value doesn't change the order of the document, the focus order, or the accessibility tree. | anchor-box.html: "a box anchored to the pointer keeps its place in the focus order", "the pointer anchor box isn't an element, …" | testdriver | partly: testdriver.js has no command to read the accessibility tree |
| PA-63 | [#a11y](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#a11y), [#interactions](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#interactions) | Magnification, the box under the pointer and its margin, and `::tooltip`. | — | — | n/a: advice and observations, no requirement of this spec |
| PA-64 | [#interactions](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#interactions) | `anchor-scope` and the rules about skipped contents don't apply to the pointer anchor box. | anchor-box.html: "anchor-scope doesn't apply to the pointer anchor box" | testdriver | partly: skipped contents has no observable case, since the pointer anchor box is in the positioned box's own containing block, so whatever skips it skips the box too |
| PA-65 | [#privacy](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#privacy), [#security](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#security) | The page learns nothing that pointer events don't tell it; no tracking; no requests. | (the testable part, frames, is PA-28) | — | n/a: statements about the design |
| PA-66 | [#integration](https://arronei.github.io/CSS-Additions/pointer-anchor/spec/#integration) | Suggested changes to HTML and Pointer Events: `showPopover({ at })`, a `showModal()` argument, passing the invoker's event. | (the shown-popover and dialog recording is PA-55) | — | n/a: non-normative (Ambiguity 6) |

The manual page's six steps each check by script that `CSS.supports('position-anchor', 'pointer')` is true and that the
step's boxes compute to `pointer`, and disable Pass and Fail when they don't.

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no assertion was removed or loosened. New cases are in
new subtests and five new files (record.html, expiry.html, frames.html, interest.html, manual.html).

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| anchor-box.html: "anchor-size() of the pointer anchor box uses its fallback" | Showed the box and checked that its size was the `anchor-size()` fallback. | The same, after a precondition that the box is at the point (`assert_corner(…, 200, 150)`). | Vacuous on stock: the dropped `position-anchor` left the box with no anchor, so `anchor-size()` used its fallback anyway. |
| popover.html: "a popover opened from the keyboard uses its implicit anchor element" | Opened the menu with the keyboard and checked that it was at its implicit anchor element. | First clicks at (330, 320) and checks that the menu opens there, hides it, then the same. | Vacuous on stock: without the feature, `position-area` uses the implicit anchor element in any case. |
| triggering-interaction.html: "a popover shown by a key press isn't pointer-initiated, though the mouse rests over the page" | Pressed a key with the mouse over the page and checked that the menu was at its implicit anchor element. | First clicks the button at (380, 315) and checks that the menu opens there, then the same. | Vacuous on stock, for the same reason. |
| popover.html: the other five existing subtests; triggering-interaction.html: "a popover shown after the pointer drifted …"; scroll.html: the two existing subtests; parsing.html: "pointer is a keyword of position-anchor only" | Assertions without messages, or with short ones. | The same assertions, with messages that say what the spec expects and cite the section. | Messages only. |
| File-level | — | no-interaction.html loads [support/pointer.js](support/pointer.js) (no testdriver.js); new fixtures and styles in anchor-box.html, no-interaction.html, parsing.html, popover.html, scroll.html, and triggering-interaction.html; new helpers in support/pointer.js (the old ones are unchanged); `<meta name="timeout" content="long">` in scroll.html and triggering-interaction.html, whose new subtests wait for transient activation to end. | For the new subtests. |

## Polyfill expected failures

With `--polyfill`, 33 of 77 subtests pass; the 44 others are in
[polyfill/expected-failures.json](../polyfill/expected-failures.json), each for one of these reasons.

"Limit of script" means a script can't do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it
does something wrong. The [polyfill's limits](../README.md#polyfill) list them too.

A subtest is listed under the first reason it fails for; "behind it" names a later reason the same subtest would meet.

| Reason | Subtests |
| --- | --- |
| **Polyfill gap: the point is recorded later.**<br><br>The polyfill records in a microtask, after `beforetoggle` or from a `MutationObserver`, so a box measured in the same task as `showPopover()` has no point yet. A script could record synchronously in `beforetoggle`. | anchor-box.html: all but "anchor-scope doesn't apply …", "… keeps its place in the focus order", and the three in the next row (13); expiry.html: all four (4); frames.html (1, the parent's precondition; behind it a limit of script: the frame doesn't load the polyfill); popover.html: "events that script dispatches don't change …", "a popover that script shows after pointer input …" (2); triggering-interaction.html: "a popover shown after the pointer drifted …", "a key press stops the pointer resting …", "events that script dispatches don't give a point after a key press", "a right-click is a triggering interaction at its point, …", "a middle-button click is a triggering interaction at its point, …" (5; the last two pass their first assertion, a box shown during the event, and fail the second, a box shown later in the same task as `showPopover()`).<br><br>Behind it in anchor-box.html: `anchor-size()` resolves to 0 (polyfill gap, existing limit), the anchor is an element (limit of script, existing limit). |
| **Polyfill gap: `match-parent`.** Chromium 158, which the polyfill builds on, doesn't support it, and the polyfill doesn't rewrite it, so the precondition fails. | anchor-box.html: the three "… position-anchor: match-parent …" (3) |
| **Limit of script: the value isn't in CSSOM.** The browser's parser drops it, so `el.style`, `getComputedStyle()`, `CSS.supports()`, `@supports` and style rules don't know it; the polyfill rewrites it to an anchor name. | parsing.html: "e.style['position-anchor'] = \"pointer\" …", "… \"POINTER\" …", "Property position-anchor value 'pointer'", "pointer is a keyword of position-anchor only", "CSS.supports() accepts position-anchor: pointer", "a style rule keeps position-anchor: pointer, …", "position-anchor: pointer isn't inherited, …" (7); no-interaction.html: all four (4: their `assert_implements` on `CSS.supports()`; behind it, for "position-visibility: anchor-valid hides …" and "with no pointer input, anchor-size() measures …", the point recorded later) |
| **Polyfill gap: a change of containing block isn't noticed.** | record.html: "a new point is recorded when the containing block changes" (1) |
| **Polyfill gap: a `display` transition shown again keeps the old point** (existing limit). | record.html: "a box shown again during a display transition records a new point" (1) |
| **Polyfill gap: a box shown by `:hover` isn't noticed** (existing limit). | record.html: "a box that a :hover rule shows is anchored where the pointer entered, and stays there" (1) |
| **Polyfill bug: transforms.** A scaled containing block puts the point in the wrong place (existing limit), and one that can't be inverted still gets a point. | record.html: "the point is mapped into a transformed containing block", "a containing block whose transform can't be inverted gives no point" (2) |

`@supports (position-anchor: pointer) applies in a style sheet` passes with the polyfill only because the polyfill
rewrites the rule; it isn't an expected failure.

The reference model below passes 65 of 77 (worked out, not run again, since the `match-parent` preconditions of
2026-12-25).

Its 12 failures, which no implementation has passed yet (the polyfill fails them too, and no browser ships the
feature), are:

- the CSSOM limit, 6: parsing.html "e.style['position-anchor'] = \"pointer\" should set the property value", "… \"POINTER\" …",
  "Property position-anchor value 'pointer'", "pointer is a keyword of position-anchor only", "a style rule keeps
  position-anchor: pointer, and it computes to pointer", "position-anchor: pointer isn't inherited, and inherit takes it
  from the parent";
- `anchor-size()` resolving to 0, 2: anchor-box.html "anchor-size() of the pointer anchor box uses its fallback",
  "anchor-size() of the pointer anchor box uses its fallback for every size, or is invalid without one" (the model's
  anchor is an element of size 0, as the polyfill's is);
- its anchor being an element, 1: anchor-box.html "the pointer anchor box isn't an element, isn't hit tested, and
  doesn't change the DOM";
- `match-parent` in Chromium 158, 3: anchor-box.html "position-anchor: match-parent uses the parent's pointer anchor box",
  "position-anchor: match-parent on a pseudo-element uses its
  originating element's point", "a box with position-anchor: match-parent doesn't record a point of its own".

## Mutation check

The polyfill fails most of the new subtests at their first assertion, so its broken copies would be caught for the
wrong reason.

So the mutation check used a **reference model**:

- a script, kept outside the repository, that records the point synchronously in `beforetoggle` and in `showModal()`
  and `show()`, and whenever style is read, so a box that a `:hover` rule shows is noticed
- maps it through transforms
- tracks the triggering interaction from transient activation and the event times
- clears the position over a frame and while the pointer is locked, and loads itself into same-origin frames
- records again on a change of containing block and on a `display` transition
- wraps `CSS.supports()` and `getPropertyValue()`.

It passes 65 of the 77 subtests (its 12 failures are listed above). Each mutant was a copy of the model with one
mistake, swapped in for one `--polyfill` run in place of `polyfill/pointer-anchor.js`, which was then restored and
checked with `cmp` against a copy of the original (sha256 88ea9662…).

A mutant is caught when a subtest that the model passes fails with it. The first 14 are the writer's, the other 14 an
independent reviewer's; all were run against the 77 subtests.

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| The box follows the pointer after it is shown | 4 subtests: record.html "a box that a :hover rule shows … and stays there", "a position fallback keeps the recorded point", "the point is kept while the box is displayed, …"; interest.html |
| No triggering interaction: always where the pointer rests | 6 subtests, among them triggering-interaction.html "a popover shown after the pointer drifted …", "a box shown while dragging …", the right-click and middle-button subtests, and expiry.html "a click stays current for as long as …" |
| The triggering interaction never expires | 28 subtests, among them expiry.html "once a click is no longer current, …", "a click that is no longer current leaves the pointer resting …", and most subtests that use `rest_at()` |
| The point is fixed in the viewport, not the containing block | 7 subtests, among them scroll.html "the point is mapped through the scroll offset …", "the point is mapped through the page's scroll offset …", "an absolutely positioned box in scrolled content scrolls …" |
| The keyboard counts as pointer input (the mouse's position is used) | 7 subtests, among them popover.html "a popover opened from the keyboard …"; triggering-interaction.html "a popover shown by a key press …", "a click from the keyboard …" |
| Untrusted events count | popover.html "events that script dispatches don't change …"; triggering-interaction.html "events that script dispatches don't give a point after a key press" |
| The point is recorded again on any style change | the page never settles: record.html and anchor-box.html end in a harness timeout |
| The point is kept after the box is hidden | 9 subtests, among them record.html "the point is kept while the box is displayed, and removed …", expiry.html "while the pointer is locked, …" |
| Transforms are ignored | record.html "the point is mapped into a transformed containing block" |
| No new point when the containing block changes | record.html "a new point is recorded when the containing block changes" |
| No new point when shown again during a transition | record.html "a box shown again during a display transition …"; popover.html "a popover shown again during its exit transition …" |
| Frames and pointer lock keep the last position | frames.html "each document gets the position of a pointer over its own viewport only"; expiry.html "while the pointer is locked, …" |
| No point means no anchor at all (the implicit anchor element is ignored) | 6 subtests, among them no-interaction.html "with no pointer input, the box uses its implicit anchor element" and popover.html "a popover opened from the keyboard …" |
| The resting condition ignores the keyboard | triggering-interaction.html "a key press stops the pointer resting …", "events that script dispatches don't give a point after a key press"; record.html "the point is kept while the box is displayed, …" |
| The point is mapped into the containing block's border box, not its padding box | record.html "a box in a containing block with a border and padding is at the point" |
| The page's scroll offset when the point is recorded is ignored | scroll.html "the point is mapped through the page's scroll offset when it is recorded" |
| Only `click`, `auxclick`, and `contextmenu` set the triggering interaction | triggering-interaction.html "a box shown during pointerdown or pointerup …", "a box shown while dragging …" |
| `pointerdown` doesn't set it (two variants) | triggering-interaction.html "a box shown during pointerdown or pointerup …", "a box shown while dragging …" |
| `pointerup` doesn't set it | triggering-interaction.html "a box shown during pointerdown or pointerup …" |
| The parent keeps its position while the pointer is over a frame | frames.html "each document gets the position …" |
| A frame keeps its position after the pointer leaves it | frames.html "each document gets the position …" |
| A frame uses the parent's position | frames.html "each document gets the position …" |
| A press stops the pointer resting (only moving counts) | expiry.html "a click that is no longer current leaves the pointer resting where it was pressed" |
| A transform that can't be inverted puts the point at the origin | record.html "a containing block whose transform can't be inverted gives no point" |
| Any change to the containing block's geometry records again | record.html "a position fallback keeps the recorded point" |
| The triggering interaction expires after half a second | expiry.html "a click stays current for as long as the window has the transient activation it gave" |
| Changing `position-anchor` to `pointer` while displayed doesn't record | anchor-box.html "changing position-anchor to pointer while the box is displayed records the point then" |

All 28 are caught. The `pointerdown` half of "a box shown during pointerdown or pointerup …" depends on the subtest
before it (with no current interaction, the resting pointer is at the same point), so "a box shown while dragging …"
starts with `rest_at()` and shows its box during a `pointermove`, where only the `pointerdown` gives the right point.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged, and the tests avoid each case, except where an item says what they assume.

1. **`position-area: bottom` isn't a center-only track.** In CSS Anchor Positioning a single keyword such as `bottom`
   means `bottom span-all`, so the box spans every column and is centered under the point, not shrunk to its
   min-content size as #anchor-box and its note say. The tests use `position-area: bottom center` for the center-only
   case.
2. **"Transient activation that began at or after the interaction's time."** A click's activation begins at
   `pointerdown`, before the `click`, so read literally a click is never current after it is dispatched, against
   the drift example. The tests follow the example: a click stays current while the activation that its press began
   lasts.
3. **The point of an interest invoker.** #input says "where the pointer was when the user agent started waiting for the
   interest delay"; the user's intent (and a native tooltip) suggests where it came to rest. The test rests the pointer
   where it starts waiting, so both readings agree.
4. **A keyboard `contextmenu` has a pointer type.** Chromium fires the Menu key's and Shift+F10's `contextmenu` with
   `pointerType` "mouse" at the focused element, so by #input it would be pointer input. The spec assumes it is empty.
   The native demo tells them apart by the last key or button press.
5. **The distance that counts as moving.** It is user-agent-defined, and the spec doesn't say whether it is the path or
   the displacement. The tests move more than 300 pixels away and back.
6. **Case 1 has no normative hook.** `showPopover({ at })` and the HTML steps are in non-normative #integration, so only
   invokers are tested (through the click that invokes them, which case 2 gives the same point).
7. **The resting condition for a pointer that is locked or over a frame** is spelled out only for the last pointer
   position; whether a click inside a frame ends the parent's resting pointer isn't said.
8. **The existing `match-parent` subtest** can pass without `match-parent` through the static position, when the child
   sits at its parent's corner. The new subtest "a box with position-anchor: match-parent doesn't record a point of
   its own" pads the parent so it can't.

   Since 2026-12-25, with the owner's approval, all three `match-parent` subtests report a failed precondition where
   the browser doesn't support `position-anchor: match-parent`, which CSS Anchor Positioning defines, so the first
   can't pass there.
9. **Names.** The spec uses `anchor-visible` and `anchor-valid`; Chromium also knows the older `anchors-visible` and
   `anchors-valid`. The tests pick whichever `CSS.supports()` accepts.
