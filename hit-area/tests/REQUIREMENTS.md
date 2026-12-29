# CSS Hit Area: requirements and tests

Every testable requirement in the [CSS Hit Area spec](https://arronei.github.io/CSS-Additions/hit-area/spec/), with the subtests that check it. It covers the explicit
statements and the plain declaratives. "Derived" marks what follows from a spec this one builds on: CSSOM, CSSOM View, Web Animations, css-overflow,
css-viewport, Pointer Events, or UI Events.

**How it is measured.** Most subtests ask `elementFromPoint()` what is hit at points on both sides of an edge, 2px or
more from it. The input and touch tests send real input with testdriver.

Each subtest that says something isn't hit, or doesn't change, first shows that an element has an extended area. The
guards in [baseline-passes.json](baseline-passes.json) pass anyway; every other subtest fails in a browser without the
feature. File names drop the `hit-area-` prefix.

Summary: 55 requirements.

- **49 covered**
- **1 partly** (page zoom and pinch zoom: a proxy and manual steps)
- **no gaps**
- **3 untestable automatically** (the cursor, which has a manual step; replaced targets; and the browser's own tap
  adjustment)
- **2 n/a**

Before this work there were 43 subtests in 4 files, and 18 of them passed without the feature. Now there are 291 in 16 files, and a manual page with
4 steps. The 15 that pass without the feature are the guards.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| HA-1 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | The grammar: `auto`, or `at-least` with one or two lengths, `outset()` with one to four, or both. | parsing: "e.style['hit-area'] = "auto" should set the property value", "e.style['hit-area'] = "at-least 44px" should set the property value", "e.style['hit-area'] = "at-least 44px 24px" should set the property value", "e.style['hit-area'] = "outset(8px)" should set the property value", "e.style['hit-area'] = "outset(0px 8px)" should set the property value", "e.style['hit-area'] = "outset(1px 2px 3px 4px)" should set the property value", "e.style['hit-area'] = "at-least 44px outset(8px)" should set the property value"; values: the 12 "e.style['hit-area'] = …", "the property in a supports condition" | automated | covered |
| HA-2 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | "\|\|": the two parts can be in either order. Derived (CSSOM): they serialize in the order of the grammar. | parsing: "e.style['hit-area'] = "outset(8px) at-least 44px" should set the property value"; values: "e.style['hit-area'] = "outset(1em 2vw) at-least 1rem 2ch" should set the property value", "Property hit-area value 'outset(8px) at-least 1em'" | automated | covered |
| HA-3 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | Derived (CSSOM, "omit/replace them"): lengths that can be left out are left out. | values: "e.style['hit-area'] = "at-least 44px 44px" should set the property value", "e.style['hit-area'] = "outset(8px 8px)" should set the property value", "e.style['hit-area'] = "outset(1px 2px 3px 2px)" should set the property value", "Property hit-area value 'at-least 1em 20px'" | automated | covered (Ambiguity 1) |
| HA-4 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | "Negative lengths are invalid", and so are percentages and all else outside the grammar. | values: the 33 "invalid: …", "an invalid declaration doesn’t replace a valid one", and the 15 guards in parsing "… should not set the property value" | automated | covered |
| HA-5 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | Initial: `auto`. Inherited: no. | parsing: "Property hit-area has initial value auto", "Property hit-area does not inherit"; values: "inherit takes the parent’s computed value", "style.hitArea, and the CSS-wide keywords"; area: "a child has no area of its own, and the element’s area doesn’t follow what overflows" | automated | covered |
| HA-6 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | Applies to all elements that generate CSS boxes, and to no other. | area: the 15 "the property applies to …", "an element with no box has no area" | automated | covered (pseudo-elements, SVG, and table captions: Ambiguities 9 and 10) |
| HA-7 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | Computed value: `auto`, or the given parts with absolute lengths. Derived: `calc()` is clamped to [0,∞], and zoom isn’t applied (css-viewport). | values: the 12 "Property hit-area value …", "the computed value isn’t scaled by the zoom property"; size: "font-relative lengths" | automated | covered |
| HA-8 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | Animation type: by computed value type. | animation: "at-least 10px to at-least 20px at 0.5 is at-least 15px", "at-least 10px 20px to at-least 20px 40px at 0.5 is at-least 15px 30px", "outset(10px) to outset(20px) at 0.25 is outset(12.5px)", "outset(0px 10px 20px 30px) to outset(10px 20px 30px 50px) at 0.5 is outset(5px 15px 25px 40px)", "at-least 10px outset(20px) to at-least 30px outset(0px) at 0.5 is at-least 20px outset(10px)", "outset(1em) to outset(40px) at 0.5 is outset(30px)", "an additive animation adds to each length", "an easing that overshoots doesn’t make a length negative", "a transition", "the area has the size of the animated value" | automated | covered (different numbers of lengths: Ambiguity 2) |
| HA-9 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | Derived (Web Animations): values whose parts differ are discrete. | animation: "auto to outset(10px) is discrete", "at-least 10px to outset(20px) is discrete", "outset(10px) to at-least 30px outset(20px) is discrete" | automated | covered |
| HA-10 | [#valdef-hit-area-auto](https://arronei.github.io/CSS-Additions/hit-area/spec/#valdef-hit-area-auto) | `auto`: no extended area; hit tested as without the spec. | area: "a round box with hit-area: outset(0) is hit in its corners, and with auto it isn’t", "a round box with hit-area: at-least 0 is hit in its corners, and with auto it isn’t", "the area follows changes to the property and the box at once" | automated | covered |
| HA-11 | [#valdef-hit-area-at-least](https://arronei.github.io/CSS-Additions/hit-area/spec/#valdef-hit-area-at-least) | `at-least`: at least this wide and this tall; one length is used for both. | area: "at-least with one length: both are at least 60px (at-least 60px)", "at-least with two lengths: the width, then the height (at-least 30px 60px)", "at-least with a zero height (at-least 60px 0)"; size: "at-least with one length", "at-least with two lengths never makes the area smaller" | automated | covered |
| HA-12 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | `outset()`: this far beyond the border box on each side; one to four lengths, as for `margin`. | area: "outset() with one length: every side (outset(10px))", "outset() with two lengths: top and bottom, then right and left (outset(10px 30px))", "outset() with three lengths: top, right and left, bottom (outset(10px 30px 20px))", "outset() with four lengths: top, right, bottom, left (outset(10px 20px 30px 40px))", "outset() with a zero side (outset(0 10px))", the 3 "the sides are physical: …"; size: "outset() in the order top, right, bottom, left" | automated | covered |
| HA-13 | [#property](https://arronei.github.io/CSS-Additions/hit-area/spec/#property) | "The property makes an area larger and never smaller." | area: "at-least smaller than the box has no effect", "at-least only grows the side that is too small" | automated | covered |
| HA-14 | [#area](https://arronei.github.io/CSS-Additions/hit-area/spec/#area) | Step 1: start with the border box, and move each side out by its `outset()` length. | area: "the area is found from the border box", "a box with no width, or no size at all, has an area" | automated | covered |
| HA-15 | [#area](https://arronei.github.io/CSS-Additions/hit-area/spec/#area) | Step 2: then, if it is narrower or shorter than `at-least`, move opposite sides out by equal amounts. | area: the 4 "both: …", "both, with outset() written first: the same area (outset(10px) at-least 60px)"; size: "the outset is added before the minimum is applied" | automated | covered |
| HA-16 | [#area](https://arronei.github.io/CSS-Additions/hit-area/spec/#area) | Step 3: remove the border box itself. | area: "the border box is a hole: a part of it that is clipped away isn’t hit", "the border box is a hole: an ancestor that is painted over the box is hit there" | automated | covered (Ambiguity 3) |
| HA-17 | [#area](https://arronei.github.io/CSS-Additions/hit-area/spec/#area) | The outer corners aren’t rounded, whatever the `border-radius`. | area: "a round box: its corners are in the area, and the area’s outer corners are square" | automated | covered |
| HA-18 | [#area](https://arronei.github.io/CSS-Additions/hit-area/spec/#area) | The part of the border box outside the border’s rounded or shaped edge is put back in the area. | area: "corners shaped by corner-shape are in the area", "the space outside a border-shape is in the area", "a round box: its corners are in the area, and the area’s outer corners are square"; size: "the corners outside a rounded border are included" | automated | covered |
| HA-19 | [#area](https://arronei.github.io/CSS-Additions/hit-area/spec/#area) | An area for each fragment of the principal box, over lines and columns. | fragments: "an inline box on two lines has an area around each fragment", "at-least applies to each fragment of an inline box, not to the box as a whole", "the distance is measured to the nearest fragment", "a block broken over two columns has an area around each fragment" | automated | covered (pages can’t be hit) |
| HA-20 | [#area](https://arronei.github.io/CSS-Additions/hit-area/spec/#area) | Found in the element’s own coordinate system: transforms on it and its ancestors apply. | transforms: "a scale on the element", "the scale property on the element", "at-least on an element that is scaled down: it is 80px before the scale", "at-least on an element that is scaled up: it is larger than 60px on the screen, and smaller before the scale", "a quarter turn: the top side is on the right", "the rotate property", "a translation", "a mirrored element", "a turn in depth, which halves the width", "a scale on an ancestor", "a quarter turn on an ancestor", "transforms on both", "an eighth of a turn: the area is turned too", "the nearest box, with a transform on one of them" | automated | covered (distances under a scale: Ambiguity 4) |
| HA-21 | [#area](https://arronei.github.io/CSS-Additions/hit-area/spec/#area) | The lengths scale with page zoom and pinch zoom. | area: "the zoom property scales the lengths as it scales the box" (the `zoom` property, derived from css-viewport); manual steps 2 and 3 | proxy + manual | partly: script can’t zoom the page |
| HA-22 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 1: the ordinary target; the root element if there is none. | ancestors: "where ordinary hit testing finds nothing, the target is the root element", "an area takes hits from the root element, outside the body", "a box on top of the area keeps its hits, unless it lets the pointer through"; input: "a click where ordinary hit testing finds nothing" | automated | covered |
| HA-23 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 2: over a character of text directly in the target, the target is returned. | ancestors: "the characters of an ancestor’s text keep their hits, and the space around them doesn’t", "a space between two words is a character", "text with user-select: none keeps its hits", "text in another element", "text in an ancestor further out", "the text of a label around a checkbox"; arbitration: "an ancestor’s own text keeps its hits"; input: "a click in the area of a checkbox, and on the text of its label" | automated | covered (Ambiguity 6) |
| HA-24 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 2: if the target is a replaced element, it is returned. | — | — | untestable: a replaced element has no descendants with boxes that could take the hit (Ambiguity 5) |
| HA-25 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 3: candidates are descendants of the target in the flat tree; nothing else gives up a hit. | ancestors: "an area takes hits from ancestors at every level", the 6 "beside the element: …", "the area stops where another list item starts", "an open popover keeps its hits", "an area in a popover takes hits from the ancestors of the popover"; arbitration: "a sibling keeps its whole box"; input: "a neighbor in the area gets its own clicks" | automated | covered |
| HA-26 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 3: the flat tree: shadow trees and slots. | ancestors: "an element in a shadow tree takes hits from the host and its ancestors", "a slotted element takes hits from the shadow tree around its slot", "a slotted element takes no hits from a box in the shadow tree that isn’t around its slot", "a shadow host has an area"; input: "a click in the area of an element in a shadow tree" | automated | covered |
| HA-27 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 3: candidates can be hit: no `pointer-events: none`, `visibility: visible`, and not inert. | ancestors: the 8 "no hit: …", "an element that can be hit in a parent that can’t", the 2 "an area is hit all the same: …"; arbitration: "pointer-events: none, hidden, and inert elements have no area" | automated | covered |
| HA-28 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 3: and their area contains the point. | nearest: "a nearer element whose area doesn’t contain the point is no candidate" | automated | covered |
| HA-29 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 4: with no candidate, the target is returned. | events: "a press outside it"; and the points outside the area in every file | automated | covered |
| HA-30 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 5: the candidate whose border box is nearest. | nearest: "two areas that overlap are divided in the middle, the nearer first in the document", "two areas that overlap are divided in the middle, the nearer last", "the distance is to the border box, not to its center", "the size of the areas doesn’t matter", "the distance to a corner is a straight line", "a point in the corner of a round box is in its border box, so no other is nearer", "three areas", "an element and its child"; arbitration: "the nearer element wins", "nested elements" | automated | covered |
| HA-31 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Step 5: of two equally near, the one painted later. | nearest: the 6 "equally near: …" | automated | covered |
| HA-32 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Used wherever hit testing is: pointer and mouse events. | input: "pointer and mouse moves go to the element", "enter and leave events are sent at the edge of the area", "a double-click", "the secondary button, and the context menu", "a press on the box and released in the area", "a press in the area and released on the box", "a press on one side of the box and released on the other", "a press in the area that is released outside it", "a click in the area of a link"; events: "a press in the extended area" | automated | covered |
| HA-33 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Touch events, and `touch-action`. | touch: "a tap in the area goes to the element", "touch-action: none applies in the area", "touch-action of an ancestor counts in the area too"; manual step 4 | automated + manual | covered (the local runner sends no touches, so these report PRECONDITION_FAILED there) |
| HA-34 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Drag events. | input: "the area is a drop target", "a drag that starts in the area drags the element" | automated | covered |
| HA-35 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | Derived ("used wherever"): wheel events, and what the wheel scrolls. | input: "a wheel event goes to the element", "the wheel in the area of a scroller scrolls it" | automated | covered (Ambiguity 7) |
| HA-36 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | `:hover` and `:active`. | input: ":hover matches the element and its ancestors", ":active matches while the element is pressed in its area"; events: ":hover styles apply in the extended area" | automated | covered |
| HA-37 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | The `cursor`. | manual step 1 | manual | untestable automatically: script can’t read the cursor that shows |
| HA-38 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | `elementFromPoint()`, of the document and of a shadow root. | every file but values, parsing, and touch | automated | covered (`elementsFromPoint()`: Ambiguity 8) |
| HA-39 | [#hit-testing](https://arronei.github.io/CSS-Additions/hit-area/spec/#hit-testing) | "Any adjustment a browser makes to help imprecise taps happens afterwards." | — | — | untestable: the adjustment isn’t specified |
| HA-40 | [#clipping](https://arronei.github.io/CSS-Additions/hit-area/spec/#clipping) | `overflow` of ancestors clips the area. | clipping: "an ancestor’s overflow: hidden clips the area at its padding edge", "an ancestor’s overflow: clip clips the area at its padding edge", "an ancestor’s overflow: auto clips the area at its padding edge", "an ancestor’s overflow: scroll clips the area at its padding edge", "an ancestor that clips one axis", "an ancestor’s overflow-clip-margin counts", "an ancestor’s rounded corners clip the area with its overflow", "the area doesn’t cover an ancestor’s scrollbar", "every ancestor clips the area", "an ancestor several levels out clips the area"; arbitration: "an ancestor’s overflow clips it" | automated | covered |
| HA-41 | [#clipping](https://arronei.github.io/CSS-Additions/hit-area/spec/#clipping) | `clip-path` of ancestors clips it. | clipping: the 4 "an ancestor’s clip-path clips the area …" | automated | covered |
| HA-42 | [#clipping](https://arronei.github.io/CSS-Additions/hit-area/spec/#clipping) | "Whatever clips the element", and nothing else: `contain: paint` does; `overflow` that doesn’t clip a positioned element doesn’t. | clipping: "an ancestor’s contain: paint clips the area at its padding edge", "overflow that doesn’t clip a positioned element doesn’t clip its area", "a fixed element: an ancestor’s overflow doesn’t clip its area, and clip-path does", "overflow on the body, which applies to the viewport" | automated | covered |
| HA-43 | [#clipping](https://arronei.github.io/CSS-Additions/hit-area/spec/#clipping) | The edge of the viewport clips it. | clipping: "the viewport clips the area"; ancestors: "an area doesn’t reach outside its frame" | automated | covered |
| HA-44 | [#clipping](https://arronei.github.io/CSS-Additions/hit-area/spec/#clipping) | "An item scrolled out of view can’t be hit through the edge of its scroller." | clipping: "the area scrolls with the element, and stays inside the scroller", "the area is where the element is in a page that is scrolled" | automated | covered (Ambiguity 11) |
| HA-45 | [#clipping](https://arronei.github.io/CSS-Additions/hit-area/spec/#clipping) | The element’s own `overflow` and `clip-path` don’t clip it. | clipping: the 8 "the element’s own …"; arbitration: "the element’s own overflow doesn’t" | automated | covered |
| HA-46 | [#unchanged](https://arronei.github.io/CSS-Additions/hit-area/spec/#unchanged) | No effect on layout or paint. | unchanged: "the element’s geometry, and its siblings’, are the same", "the property makes no containing block", "the property makes no stacking context", "the property makes no formatting context"; paint: "looks like hit-area-paint-ref.html" | automated | covered |
| HA-47 | [#unchanged](https://arronei.github.io/CSS-Additions/hit-area/spec/#unchanged) | No scrollable overflow. | unchanged: "the area adds no scrollable overflow"; size: "no effect on geometry or overflow" | automated | covered |
| HA-48 | [#unchanged](https://arronei.github.io/CSS-Additions/hit-area/spec/#unchanged) | `getBoundingClientRect()` uses the box. | unchanged: "observers see the box", "the element’s geometry, and its siblings’, are the same" | automated | covered |
| HA-49 | [#unchanged](https://arronei.github.io/CSS-Additions/hit-area/spec/#unchanged) | `offsetX` and `offsetY` are from the box, so they can be negative or larger than it. | input: "the offset and position of an event left of and above the box", "the offset and position of an event right of and below it"; events: "the event is trusted, and its offset is from the box" | automated | covered |
| HA-50 | [#unchanged](https://arronei.github.io/CSS-Additions/hit-area/spec/#unchanged) | Focus rings and highlights follow the box. | paint: "looks like hit-area-paint-ref.html" (a focus ring and an outline); manual step 4 (the tap highlight) | automated + manual | covered |
| HA-51 | [#unchanged](https://arronei.github.io/CSS-Additions/hit-area/spec/#unchanged) | Pressing on text in an ancestor starts a selection there. | input: "dragging over an ancestor’s text in the area selects it" | automated | covered |
| HA-52 | [#unchanged](https://arronei.github.io/CSS-Additions/hit-area/spec/#unchanged) | An element with an extended area is also a larger drop target. | input: "the area is a drop target" | automated | covered |
| HA-53 | [#privacy](https://arronei.github.io/CSS-Additions/hit-area/spec/#privacy) | Areas don’t reach outside their own viewport, and take no hits from a frame inside it. | ancestors: "an area doesn’t reach outside its frame", "beside the element: a frame keeps its hits" | automated | covered |
| HA-54 | [#a11y](https://arronei.github.io/CSS-Additions/hit-area/spec/#a11y) | Non-normative: advice to authors and testing tools; `cursor: pointer` applies in the area. | manual step 1 | — | n/a (informative) |
| HA-55 | [#intro](https://arronei.github.io/CSS-Additions/hit-area/spec/#intro) | Introduction, open questions, and alternatives. | native demo: the first example | demo | n/a (informative) |

## Changes to existing subtests (needs owner approval)

None was renamed, and no assertion was removed or loosened.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| arbitration: "pointer-events: none, hidden, and inert elements have no area" | Checked that three such elements aren't hit beside their boxes. | First checks that a fourth element, which can be hit, has an area. | Vacuous: it passed without the feature. Removed from baseline-passes.json. |
| events: "a press outside it" | Checked that a click outside the area goes to the ancestor. | First checks that the button has an area. The assertion has a message. | As above. |
| size: "no effect on geometry or overflow" | Checked the box's width and the parent's `scrollWidth`. | First checks that the element has an area. | As above. The area it uses doesn't reach outside the parent, so the overflow part can't fail; unchanged: "the area adds no scrollable overflow" checks that. |

The spec's editor approved these two on 2026-12-23. Their expected values are the same:

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| events: "the event is trusted, and its offset is from the box" | Read `offsetX` after the event was dispatched. | Reads it in the listener. | By cssom-view-1 it is `pageX` after the dispatch, so a browser that follows that would fail. |
| events: "a press in the extended area" | Expected a click to focus a `button`. | Uses a `div` with `tabindex`, and expects the same. | The spec doesn't promise focus for a button, and Safari on macOS doesn't focus one on a click. |

## Polyfill expected failures

152 of 291 subtests pass with the polyfill; [expected-failures.json](../polyfill/expected-failures.json) lists the
other 139 (11 before this work). One kind is probably a limit of script: a real event at a point where the pointer
wasn't before.

The reference model below passes all of them, but with help from the test runner.

(For events it puts a transparent `::after` box of the element under the pointer, so the browser sends its own trusted
events, and the runner tells it where the pointer goes next. A polyfill learns that only from the event. It could
follow a mouse that moves, but the first contact of a finger, and the first enter or over event at a new place, would
still go to the ordinary target.) Numbers are the differences in the [proposal README](../README.md#polyfill).

| Subtests | Label | Why |
| --- | --- | --- |
| values: all 60. parsing: the 10 that fail. animation: all 13. unchanged: the 2 that fail. area: "the area follows changes to the property and the box at once" | polyfill gap | CSSOM, `CSS.supports()`, and script animations don't know the property (6), and changes apply at the next frame (7). |
| paint: "looks like hit-area-paint-ref.html" | polyfill gap | The areas aren't there yet when the page's script runs (7). |
| events: "the event is trusted, and its offset is from the box" | polyfill gap | (1) A mouse moves before it is pressed, so this one could be done. |
| input: the 9 that fail | polyfill gap | No enter, over, wheel, or drag events (2), attributes instead of the real `:hover` and `:active` (2), and shadow trees (3). |
| touch: all 3 | not run | The local runner sends no touches, so they report PRECONDITION_FAILED. The polyfill sends no touch events, and `touch-action` doesn't apply in the area (2). A finger's first contact is probably a limit of script. |
| ancestors: "an element in a shadow tree takes hits from the host and its ancestors", "an area doesn’t reach outside its frame" | polyfill gap | Shadow trees (3); the polyfill isn't loaded in the frame. |
| ancestors: "a slotted element takes no hits from a box in the shadow tree that isn’t around its slot" | polyfill bug | It looks at the DOM tree, not the flat tree (3). |
| clipping: the 4 for clip-path, "an ancestor’s contain: paint …", "an ancestor’s overflow-clip-margin counts", "an ancestor’s rounded corners …" | polyfill gap | (3) |
| clipping: the other 9 that fail | polyfill bug | `overflow` is taken to clip both axes, at the border edge, whatever the containing block (8). |
| nearest: the 5 for ties that fail | polyfill gap | Paint order isn't known (4). One of them fails at a precondition, because of (9). |
| area: the 2 for the hole | polyfill bug | The border box isn't removed (9). |
| area: "the zoom property scales the lengths as it scales the box" | polyfill gap | (10) |
| transforms: the 11 that fail | polyfill bug | The bounding rectangle on the screen is grown, not the box (10). |

## Mutation check

The polyfill fails too many subtests to test them, so a reference model was written in a scratch folder (it isn't in
the repository): a script that does what the spec's steps say, in each element's own coordinate system.

It passes all 291 subtests, the touch ones with a copy of the runner that sends touches. Each of the 76 broken
variants below is caught (the number is how many subtests fail).

| Mutant | Caught by |
| --- | --- |
| The minimum is applied before the outset is added | "both: the outset counts toward the minimum (at-least 60px outset(10px))" (6) |
| The larger of the two is used, per side | "both: what is missing after the outset is added to opposite sides equally (at-least 60px outset(0 30px 0 0))" (2) |
| One `at-least` length sets the width only | "at-least with one length: both are at least 60px (at-least 60px)" (12) |
| `at-least` grows the box to the right and down, not around its middle | "at-least with one length: both are at least 60px (at-least 60px)" (21) |
| `outset()` sides are in the wrong order | "outset() with two lengths: top and bottom, then right and left (outset(10px 30px))" (15) |
| `at-least` is inline by block | "the sides are physical: writing-mode: vertical-rl" (2) |
| `outset()` sides are flow-relative | "the sides are physical: writing-mode: vertical-lr; direction: rtl" (2) |
| The area starts at the padding box | "the area is found from the border box" (1) |
| A box with no width or height has no area | "a box with no width, or no size at all, has an area" (1) |
| Distances are measured to the first fragment only | "the distance is measured to the nearest fragment" (1) |
| The area is found in page coordinates | "the area is where the element is in a page that is scrolled" (1) |
| Only the two nearest ancestors clip | "an ancestor several levels out clips the area" (1) |
| Text that can't be selected isn't text | "text with user-select: none keeps its hits" (1) |
| The border box isn’t removed | "the border box is a hole: a part of it that is clipped away isn’t hit" (3) |
| The corners outside a rounded edge aren’t put back | "a round box: its corners are in the area, and the area’s outer corners are square" (7) |
| `outset(0)` and `at-least 0` are treated as `auto` | "a round box with hit-area: outset(0) is hit in its corners, and with auto it isn’t" (2) |
| The area’s outer corners follow the `border-radius` | "a round box: its corners are in the area, and the area’s outer corners are square" (3) |
| One area around all fragments | "an inline box on two lines has an area around each fragment" (4) |
| Only the first fragment has an area | "an inline box on two lines has an area around each fragment" (3) |
| Transforms are ignored | "a scale on the element" (12) |
| The transformed bounding rectangle is grown | "a scale on the element" (12) |
| The `zoom` property isn’t applied to the lengths | "the zoom property scales the lengths as it scales the box" (1) |
| The area also covers elements that aren’t ancestors | "a transparent box beside the element keeps its hits" (10) |
| Only the parent gives up hits | "an area takes hits from ancestors at every level" (44) |
| Descendants are looked up in the DOM tree, not the flat tree | "an element in a shadow tree takes hits from the host and its ancestors" (4) |
| Elements in shadow trees are left out | "an element in a shadow tree takes hits from the host and its ancestors" (2) |
| Hits on the root element aren’t given up | "an area takes hits from the root element, outside the body" (4) |
| Nothing is done where ordinary hit testing finds nothing | "where ordinary hit testing finds nothing, the target is the root element" (2) |
| Text isn’t protected | "the characters of an ancestor’s text keep their hits, and the space around them doesn’t" (8) |
| The whole line is protected, not the characters | "the characters of an ancestor’s text keep their hits, and the space around them doesn’t" (1) |
| An ancestor with text keeps all of its hits | "the characters of an ancestor’s text keep their hits, and the space around them doesn’t" (6) |
| Text of the target’s descendants is protected too | "text in another element" (1) |
| Space characters aren’t protected | "a space between two words is a character", "text with user-select: none keeps its hits" (1) |
| Elements with `pointer-events: none` take hits | "no hit: pointer-events: none" (3) |
| Hidden elements take hits | "no hit: visibility: hidden" (4) |
| `visibility: collapse` counts as visible | "no hit: visibility: collapse" (1) |
| Inert elements take hits | "no hit: inert" (3) |
| Disabled buttons have no area | "an area is hit all the same: a disabled button" (1) |
| Elements with `opacity: 0` have no area | "an area is hit all the same: opacity: 0" (1) |
| Nearest by the center of the box | "the distance is to the border box, not to its center" (4) |
| Nearest by how deep the point is in the area | "the size of the areas doesn’t matter" (4) |
| Distance is the larger of the two axes | "the distance to a corner is a straight line" (1) |
| Distance is the sum of the two axes | "the distance to a corner is a straight line" (1) |
| A corner that is put back doesn’t count as inside the box | "a point in the corner of a round box is in its border box, so no other is nearer" (1) |
| The one painted last wins, not the nearest | "the nearer element wins" (12) |
| Ties go to the later one in the document | "equally near: a larger z-index" (5) |
| Ties go to the first one | "nested elements" (3) |
| Ancestors don’t clip | "an ancestor’s overflow clips it" (18) |
| The element’s own `overflow` and `clip-path` clip | "the element’s own overflow doesn’t" (12) |
| `clip-path` of ancestors is ignored | "an ancestor’s clip-path clips the area: clip-path: inset(10px 10px 10px 10px)" (5) |
| `clip-path` clips to its box, not its shape | "an ancestor’s clip-path clips the area: clip-path: circle(50px)" (2) |
| `overflow` clips to the border box | "an ancestor’s overflow: hidden clips the area at its padding edge" (7) |
| The area covers scrollbars | "the area doesn’t cover an ancestor’s scrollbar" (1) |
| Rounded corners of an `overflow` box are ignored | "an ancestor’s rounded corners clip the area with its overflow" (1) |
| `overflow-x: clip` clips both axes | "an ancestor that clips one axis" (1) |
| `overflow-clip-margin` is ignored | "an ancestor’s overflow-clip-margin counts" (1) |
| `contain: paint` is ignored | "an ancestor’s contain: paint clips the area at its padding edge" (1) |
| `overflow` clips positioned elements that it doesn’t contain | "overflow that doesn’t clip a positioned element doesn’t clip its area" (2) |
| `overflow` on the body clips at the body | "overflow on the body, which applies to the viewport" (1) |
| Only `elementFromPoint()` changes, not events | "a press in the extended area" (28) |
| Only events change, not `elementFromPoint()` | "an area takes hits from ancestors at every level" (163) |
| Presses change, but not moves | ":hover styles apply in the extended area" (6) |
| Wheel events aren’t changed | "the wheel in the area of a scroller scrolls it" (1) |
| The wheel event goes to the element, but it doesn’t scroll | "the wheel in the area of a scroller scrolls it" (1) |
| Touches aren’t changed | "a tap in the area goes to the element" (3) |
| Offsets are clamped to the box | "the event is trusted, and its offset is from the box" (3) |
| The area adds scrollable overflow | "the area adds no scrollable overflow" (5) |
| The property makes a containing block | "the property makes no containing block" (30) |
| The property makes a stacking context | "the property makes no stacking context" (3) |
| The property makes a formatting context | "the property makes no formatting context" (12) |
| Outlines are drawn around the area | "looks like hit-area-paint-ref.html" (1) |
| The property is inherited | "the property applies to a table" (7) |
| Values don’t interpolate | "at-least 10px to at-least 20px at 0.5 is at-least 15px" (7) |
| Values with different parts interpolate the part they share | "outset(10px) to at-least 30px outset(20px) is discrete" (1) |
| Animated and computed lengths can be negative | "an easing that overshoots doesn’t make a length negative" (3) |
| Lengths aren’t left out when serialized | "e.style['hit-area'] = "at-least 44px 44px" should set the property value" (6) |

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged. None of these is asserted, except where it says so.

1. **"The given parts."** The computed value doesn't say if `at-least 44px 44px` stays two lengths. The tests follow CSSOM's rule for the shortest form.
2. **Interpolation of different numbers of lengths.** `at-least 10px` to `at-least 20px 40px`: by the letter of "by computed value" the numbers of components don't match, so it is discrete. But
   "one length is used for both" and "as for `margin`" suggest that they are expanded first. The spec should say.
3. **The corners and step 3.** The numbered steps remove the whole border box, and only the paragraph after them puts
   the corners back. The paragraph also starts by describing the gap as if it existed. A fourth step would be clearer.

   It also isn't said whether a corner that the element's own `clip-path` hides is put back. The hole has an odd
   result: a part of the box that `clip-path` hides isn't hit, but the space around that part is.
4. **"Nearest" under a transform.** The area is in the element's own coordinate system, but the space that distances are compared in isn't given. With two candidates at different scales, the
   winner can differ. The tests use cases where both agree.
5. **Replaced targets.** An image, video, or frame has no descendants with boxes. The one case may be `<svg>` with a `foreignObject`, if an inline `<svg>` counts as replaced; that isn't settled here.
6. **"Over a character."** Which rectangle a character has (the font's height, or the line's) isn't said; the tests use a font where the glyphs fill it. Text in the target's `::before`, a list marker, and a space that
   collapses aren't mentioned.
7. **The wheel.** Wheel events aren't in the list of uses, though "used wherever the result of hit testing is used" covers them. Two subtests rely on that, and one of them expects the wheel to scroll the element.
   Mentioning the wheel would settle it.
8. **`elementsFromPoint()`** isn't mentioned, and neither is `caretPositionFromPoint()`. Its list is of boxes, and the algorithm returns one element. Two readings are possible: nothing changes, or the element goes first, so that
   `elementsFromPoint(x, y)[0]` stays equal to `elementFromPoint(x, y)`, which pages rely on. The second seems better.
9. **What "all elements that generate CSS boxes" covers.** Pseudo-elements aren't elements, though an oversized `::after` is the workaround. SVG shapes have no CSS boxes, so they have no area, which may surprise authors of SVG icons.
10. **Tables.** The principal box of a table is its wrapper, which holds the caption too. A block in an inline box also makes boxes that may not be fragments of the inline box's principal box.
11. **An item that is scrolled fully out.** Clipping leaves the part of its area that reaches into the scroller, so it can be hit there. The next sentence, "An item scrolled out of view can't be hit through the edge of its scroller", can be read to forbid it.
12. **Nothing found.** Step 1 with no candidates returns the root element, also in a page with no `hit-area` at all. That matches `elementFromPoint()`, but for events it could be a change where the root has `pointer-events: none`.
13. **Contents that are skipped** by `content-visibility: hidden` can't be hit (css-contain), but the list in step 3 doesn't leave them out.
14. **`::backdrop`.** A press on a dialog's backdrop is a hit on the dialog, so a button in the dialog could take it, and light dismiss might not happen.
15. **What clips.** Only `overflow` and `clip-path` are named. `contain: paint` also clips the element, and a subtest expects it to clip the area; `clip` and `mask` aren't tested.
16. **Scrollbars.** A press on the scrollbar or resize handle of a box has the box as its target, so an area of a descendant that reaches over it takes the press, unless something clips it. That can happen with
    a positioned descendant that the box doesn't contain. Step 2 should return the target there too.
17. **"The overflow and clip-path of its ancestors"** is too wide: an ancestor's `overflow` doesn't clip a fixed or top layer element. The tests follow "whatever clips the element".
18. **"Painted later".** An element is painted in several steps, and its fragments can be painted before and after another's. The order in which the ordinary test would find their border boxes is probably meant.
