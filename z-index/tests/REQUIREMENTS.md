# Relative stacking (`z-index: top-most | bottom-most | stack()`): requirements and tests

Every testable requirement in the [CSS Relative Stacking spec](https://arronei.github.io/CSS-Additions/z-index/spec/),
section by section, with the subtests that check it.

It covers the explicit statements of what a user agent does and the requirements the spec states as plain
declaratives: the partial property definition, the grammar, the algorithms for `top-most`, `bottom-most`, and
`stack()`, clamping and the painting order within a level, naming the other box, the notes and examples that follow
from them, and "Interaction with other features".

Rows marked "Derived" follow from CSS Values, CSSOM, CSS Scoping, CSS Anchor Positioning, or CSS Transitions rather
than from a sentence of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js input, run by `tools/run-tests.mjs`)
- **reftest** (a screenshot compared with a reference page drawn with integers)
- **manual** (a person, with the [native demo](../demo/))

**How levels are read.** The spec doesn't say what script sees of a used level, and `getComputedStyle()` returns the
computed value (the keyword or function).

So the tests read the painting order with `document.elementsFromPoint()`, which lists the boxes at a point from the
top down: hit testing follows stack levels, which the spec leaves unchanged (#interaction).

Exact levels are checked with ties: two boxes at the same level paint in tree order, so a box at `stack(--card)` that
is under a *later* box at 6 and over a later box at 5 is at exactly 6.

Whether a value ended up `auto` is checked with `assert_used_auto()` in [support/helpers.js](support/helpers.js): the
box holds a child at 5 and a later sibling at 3 overlaps both; with `auto` the box is no stacking context, so its
child paints above the sibling and the box itself below it, and no integer gives that order.

Two reftests check the painting itself against pages drawn with the integers the spec finds.

Summary: 55 requirements.

- **49 covered**
- **1 partly** (ZI-52: the accessibility tree order has no testdriver.js command; the focus order and hit testing are
  tested)
- **no gaps**
- **3 untestable** (ZI-25, "nothing else is laid out again", which script can't observe; ZI-46, the name "adds
  nothing", which has no observable effect; ZI-45, the implicit anchor of a popover or dialog, whose box is in the top
  layer where `z-index` has no effect: Ambiguity 7)
- **2 n/a** (ZI-53 and ZI-54: the non-normative privacy, introduction, open questions, and changes sections)

Before this work, the tests had 56 subtests in 6 files and no requirement list, and 28 of the subtests passed in a
browser without the feature: 20 were parsing and computed-value guards, and 8 were vacuous (listed in the approval
table below).

Now there are 147 subtests in 10 files (8 testharness.js files and 2 reftests). In a stock browser 32 pass, all of
them no-regression guards listed in [baseline-passes.json](baseline-passes.json); `node tools/run-tests.mjs --baseline
z-index` exits 0.

Subtest names are quoted exactly; file names drop the `z-index-relative-` prefix. "(guard)" marks a subtest in
[baseline-passes.json](baseline-passes.json).

Every subtest that asserts that a value is `auto`, has no effect, or doesn't change something first proves, in the
same subtest, that the feature is active: with `assert_relative_stacking_active()` (or
`assert_relative_stacking_active_now()` in the synchronous subtests that existed before), which checks a small probe
of `top-most` and `stack()` out of the way of the fixtures, or with a positive precondition in its own fixture (the
same box with the reference in place, or a control box beside it).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| ZI-1 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | `z-index` accepts `top-most` and `bottom-most`. Derived (CSS Values): the keywords are ASCII case-insensitive and serialize in lowercase. | parsing.html: "e.style['z-index'] = \"top-most\" should set the property value", "… \"bottom-most\" …", "… \"TOP-MOST\" …", "… \"Bottom-Most\" …" | automated | covered |
| ZI-2 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | `stack() = stack( [ <dashed-ident> \| anchor ] [, <integer>]? )`: a dashed name or `anchor`, then an optional integer of any sign after a comma.<br><br>Derived: the function name and `anchor` are case-insensitive, the dashed name is case-sensitive, white space is free, `+2` and `-0` serialize as `2` and `0`, and `<integer>` accepts `calc()`. | parsing.html: the ten `stack(…)` "should set the property value" subtests, including "stack(--Card)", "stack( --card , -1 )", "stack(--card, -0)", "stack(--card, calc(1 + 1))" | automated | covered |
| ZI-3 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | Nothing else is added: near misses, the earlier drafts' `element()`, `above()`, and `below()`, and malformed `stack()` stay invalid. | parsing.html: the 28 "should not set the property value" subtests (guard) | automated | covered |
| ZI-4 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | Derived (CSSOM, CSS Conditional): `CSS.supports()`, `@supports`, and style rules know the values. | parsing.html: "CSS.supports() accepts the new values", "style rules keep the new values, and @supports knows them" | automated | covered |
| ZI-5 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | The initial value is `auto`, and `auto` and integers parse and compute as before. | parsing.html: "… \"auto\" should set the property value", "… \"-3\" …" (guard); computed.html: "Property z-index value 'auto'", "Property z-index value '4'" (guard) | automated | covered |
| ZI-6 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | Inherited: no. | computed.html: "z-index is not inherited" (now with a precondition) | automated | covered |
| ZI-7 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | Computed value: the keyword, or the function with its integer as specified, not the used level, also when the used value is `auto`. Derived: `inherit` passes it on, and an invalid value leaves the earlier one. | computed.html: the `test_computed_value` subtests for `top-most`, `bottom-most`, `stack(--card)`, `stack(--card, 2)`, `stack(anchor, -3)`, `stack(--card, +2)`, `stack(--Card)`; "the computed value is the keyword or function, not the used level", "z-index: inherit takes the function from the parent", "an invalid value leaves the earlier one in place" | automated | covered ("its name made tree-scoped" isn't visible in the serialization: Ambiguity 12; scoping is checked by behavior, ZI-38 and ZI-39) |
| ZI-8 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | Animation type: discrete (Web Animations and CSS transitions; no transition without `allow-discrete`). | animation.html: the four "z-index animates discretely from … to …" subtests, "a change to top-most doesn't transition without allow-discrete", "with allow-discrete, a transition to stack() flips at the midpoint" | automated | covered |
| ZI-9 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | Applies to positioned elements (absolute, relative, sticky, fixed), and flex items and grid items. | applies.html: "the values apply to flex items", "the values apply to grid items", "the values apply to boxes with position: relative", "… sticky", "… fixed"; every other test uses absolute boxes; native demo "Flex and grid items" | automated + manual | covered |
| ZI-10 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | A box it doesn't apply to gets no level and no stacking context from the values. | applies.html: "the values have no effect on a box that z-index doesn't apply to" (now with a precondition), "a static block that isn't a flex or grid item gets no level and no stacking context from the values" | automated | covered |
| ZI-11 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | A box with one of the values, that `z-index` applies to, establishes a stacking context as it does for an integer. | applies.html: "a box with one of the values establishes a stacking context"; stack.html: "the badge example: …" | automated | covered |
| ZI-12 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | The used stack level is the integer found; the box paints exactly as if the author had written it. | paint.html (reftest against integers); every ordering subtest | reftest + automated | covered |
| ZI-13 | [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property), [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | `top-most` is not the top layer: a box in the top layer is above every box not in it, `top-most` included. | anchor-top-layer.html: "top-most is not the top layer"; native demo "A popover in the top layer is above a top-most box" | automated + manual | covered |
| ZI-14 | [#extremes](https://arronei.github.io/CSS-Additions/z-index/spec/#extremes) | `top-most`: the greatest used level of the ordinary boxes that are children of the stacking context in painting order, + 1 (exactly 1; boxes that take part through elements that aren't stacking contexts count; boxes in nested stacking contexts don't). | extremes.html: "top-most is above and bottom-most is below every other box in the stacking context", "top-most is exactly one level above the greatest ordinary level", "top-most among boxes at negative levels only is one level above them, behind the in-flow content", "top-most counts boxes that take part in its stacking context through elements that aren't stacking contexts", "top-most doesn't count boxes inside nested stacking contexts" | automated | covered (the level is the algorithm's \|max\| + 1 even when every ordinary box is negative, so `top-most` is then behind the in-flow content, which has no stack level and isn't an ordinary box; the fixtures hold no positioned `auto` box, so Ambiguity 1 doesn't arise, and the prose "greater than that of every other box" is Ambiguity 2) |
| ZI-15 | [#extremes](https://arronei.github.io/CSS-Additions/z-index/spec/#extremes) | `bottom-most` is the same with the least level and − 1. | extremes.html: "top-most is above and bottom-most is below …", "bottom-most is exactly one level below the least ordinary level", "bottom-most among boxes at positive levels only is one level below them, in front of the in-flow content"; applies.html: "a box with one of the values establishes a stacking context" | automated | covered (as ZI-14: with ordinary boxes only at positive levels, `bottom-most` is positive and in front of the in-flow content, by the algorithm; Ambiguity 2) |
| ZI-16 | [#extremes](https://arronei.github.io/CSS-Additions/z-index/spec/#extremes) | Boxes that depend on an extreme (an extreme, or `stack()` whose peer depends on one, through any chain) are ignored when an extreme is found, so there is no cycle. | extremes.html: "a box placed relative to a top-most box is above it, and top-most is above every ordinary box", "a chain of stack() references to a top-most box isn't counted by it" | automated | covered |
| ZI-17 | [#extremes](https://arronei.github.io/CSS-Additions/z-index/spec/#extremes) | "If context holds no ordinary box, the level is 0." | extremes.html: "top-most is level 0 when its stacking context holds no ordinary box", "bottom-most is level 0 when its stacking context holds no ordinary box", "top-most in a stacking context with no other box still paints" (now with a precondition) | automated | covered |
| ZI-18 | [#extremes](https://arronei.github.io/CSS-Additions/z-index/spec/#extremes), [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | An extreme is above or below the boxes of its own stacking context only; a stacking context low in the page stays low. | extremes.html: "top-most doesn't put a box above boxes outside its stacking context" (now with a precondition) | automated | covered |
| ZI-19 | [#example-extreme-relative](https://arronei.github.io/CSS-Additions/z-index/spec/#example-extreme-relative) | Example: menu badge 15, toast 16, close button 17. | extremes.html: "a box placed relative to a top-most box is above it, …", "the toast example: the badge is 15, the toast 16, and its close button 17"; native demo "A box on top of top-most, and a clamped tie" | automated + manual | covered |
| ZI-20 | [#clamping](https://arronei.github.io/CSS-Additions/z-index/spec/#clamping) | The supported range is at least −2147483647 to 2147483647. | `supported_range()` in the four clamping subtests below asserts it | automated | covered |
| ZI-21 | [#clamping](https://arronei.github.io/CSS-Additions/z-index/spec/#clamping) | Every level found, for `top-most`, `bottom-most`, and `stack()`, is clamped to the range (not wrapped, not beyond it). | stack.html: "a stack() level above the largest integer is clamped to it", "a stack() level below the least integer is clamped to it"; extremes.html: "top-most stays above a later box at the largest integer", "bottom-most stays below an earlier box at the least integer"; paint-clamp.html; native demo "A top-most box clamped to 2147483647 is above a later box at 2147483647" | automated + reftest + manual | covered |
| ZI-22 | [#clamping](https://arronei.github.io/CSS-Additions/z-index/spec/#clamping) | Within one level: `bottom-most` boxes paint first, in tree order, then the others in tree order, then `top-most` boxes in tree order. | extremes.html: "top-most stays above a later box at the largest integer", "bottom-most stays below an earlier box at the least integer"; paint-clamp.html | automated + reftest | covered (with clamped levels only; a tie at an unclamped level is Ambiguity 3) |
| ZI-23 | [#clamping](https://arronei.github.io/CSS-Additions/z-index/spec/#clamping) | Several `top-most` boxes share the level and paint in tree order (the later on top); `bottom-most` likewise, both below everything else. | extremes.html: "boxes that share top-most or bottom-most paint in tree order" | automated | covered |
| ZI-24 | [#example-extremes](https://arronei.github.io/CSS-Additions/z-index/spec/#example-extremes), [#extremes](https://arronei.github.io/CSS-Additions/z-index/spec/#extremes) | When another box's level changes, the extreme's level follows, and the box is repainted at its new level. | extremes.html: "top-most and bottom-most follow a change to another box's level"; paint.html (the card changes after load, and the page must be repainted to match); native demo | automated + reftest | covered |
| ZI-25 | [#extremes](https://arronei.github.io/CSS-Additions/z-index/spec/#extremes) | …"and nothing else is laid out again". | — | — | untestable: layout work isn't observable by script, and no box moves either way |
| ZI-26 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative) | Step 1: with no referenced element the value is `auto` (not an integer). | stack.html: "a name that no element has makes the value auto, not an integer", "a cycle, and a name that nothing has, are auto" (now with a precondition), "the referenced element follows changes to anchor-name, and the value is auto when the named element is removed" | automated | covered (`auto` makes no stacking context: #property, owner decision 2026-12-22) |
| ZI-27 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative) | Step 2: the peer is the referenced element's own box if it is a child of the box's stacking context in painting order, or else its nearest ancestor that is. | stack.html: "a reference in another stacking context is compared at the shared stacking context", "a reference inside a nested stacking context is compared through its nearest ancestor in the box's stacking context", "a referenced box inside an element that is no stacking context is its own peer" | automated | covered |
| ZI-28 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative), [#note-negative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative) | Step 2: with no peer (the referenced element is outside the box's stacking context, or is the box's own stacking context) the value is `auto`. | stack.html: "stack() is auto when the referenced box is outside the box's stacking context", "a box that refers to what holds it is auto and paints with it" (now with a precondition) | automated | covered (`auto` makes no stacking context: #property, owner decision 2026-12-22) |
| ZI-29 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative), [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | Step 3: a peer with `auto` counts as 0. | stack.html: "a referenced box with z-index: auto counts as level 0, and its positioned descendants keep their own levels", "the badge example: …", "a negative level paints behind the in-flow content, as z-index: -1 does" | automated | covered |
| ZI-30 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative), [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | Step 4: the level is the peer's + n, n is 1 if omitted; positive is above, negative below, 0 the same level. | stack.html: "stack() paints the number of levels from the named box, above for a positive integer and below for a negative one", "stack() without an integer is exactly one level above the referenced box", "stack() with 0 is exactly the referenced box's level"; applies.html: grid and flex subtests; native demo "stack() with 0, with no integer, and with a later name" | automated + manual | covered |
| ZI-31 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative) | A peer with `stack()` is resolved first, whatever the tree order. | stack.html: "a chain of stack() references is resolved in order, whatever the tree order" | automated | covered |
| ZI-32 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative) | A cycle of `stack()` references: every box in it is `auto` (and a box outside it that refers to one counts it as 0). | stack.html: "every box in a cycle is auto, and a box that refers to one of them counts it as 0" (its names, `--cyc-x` and `--cyc-y`, are used nowhere else in the document, so the last match before each box is the other box of the cycle), "a box that refers to itself is auto", "a cycle, and a name that nothing has, are auto"; native demo "A cycle gives auto for both boxes" | automated + manual | covered |
| ZI-55 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative), [#property](https://arronei.github.io/CSS-Additions/z-index/spec/#property) | A flex or grid item without position whose `stack()` is `auto` (no named element, one outside the stacking context, or the box itself or a descendant of it) makes no stacking context and paints with the in-flow content, as with `z-index: auto`. It makes one while the reference resolves. | applies.html: "a flex item whose stack() names nothing …", "… names a box outside its stacking context …", "… names its own child …", "a flex item makes a stacking context while its stack() resolves, …", and the same four for a grid item; stack.html: "a box that refers to itself is auto" | automated | covered |
| ZI-33 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative) | A box whose peer is an extreme uses that box's level and depends on the extreme. | extremes.html: "a box placed relative to a top-most box is above it, …", "a chain of stack() references to a top-most box isn't counted by it" | automated | covered |
| ZI-34 | [#note-negative](https://arronei.github.io/CSS-Additions/z-index/spec/#note-negative) | A negative level paints behind the stacking context's in-flow content; with the card at 1, `stack(--card, -1)` is 0, in front of it. | stack.html: "a negative level paints behind the in-flow content, as z-index: -1 does" | automated | covered |
| ZI-35 | [#note-negative](https://arronei.github.io/CSS-Additions/z-index/spec/#note-negative) | A peer with `auto` isn't a stacking context: its positioned descendants keep their own levels in the box's stacking context. | stack.html: "a referenced box with z-index: auto counts as level 0, and its positioned descendants keep their own levels" | automated | covered |
| ZI-36 | [#example-relative](https://arronei.github.io/CSS-Additions/z-index/spec/#example-relative) | Example: a badge one level above a card that is a stacking context by its `transform`, in an isolated list item; above everything in the card, not above the next list item. | stack.html: "the badge example: a box one level above a card that is a stacking context by its transform"; native demo "stack() in its own stacking context" | automated + manual | covered |
| ZI-37 | [#relative](https://arronei.github.io/CSS-Additions/z-index/spec/#relative), [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | The level follows the referenced box when its level changes, and the referenced element follows changes to `anchor-name`. | stack.html: "the level follows the box it is relative to", "the referenced element follows changes to anchor-name, …"; animation.html: "a change of the used level that comes from another box is not a transition" | automated | covered |
| ZI-38 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | The referenced element is one whose `anchor-name` includes the dashed name, found by the tree-scoped rules: a name in a shadow tree is visible in it and not outside; a name of the document is visible from a shadow tree. | stack.html: "the referenced element is one whose anchor-name list includes the name", "a name in a shadow tree is found by a box in the same shadow tree", "a name defined in a shadow tree isn't visible to a box outside it", "a box in a shadow tree can name an element of the document around it" | automated | covered.<br><br>Why a box in a shadow tree sees the document's name: #reference defers to the tree-scoped rules of CSS Anchor Positioning, which says "Each anchor name is a loosely matched tree-scoped name" (css-anchor-position-1, `anchor-name`), and the dashed name in a reference is a tree-scoped reference (§ Finding an Anchor).<br><br>CSS Scoping (now css-shadow-1, § Tree-Scoped Names) associates each with the root of the element hosting the style sheet that declares it, and says "A loosely matched tree-scoped name also matches if the tree-scoped name is associated with an ancestor tree."<br><br>In the subtest, `anchor-name: --outer` is declared in the document (a `style` attribute of a document element) and `stack(--outer)` in the shadow root's style sheet; the document is an ancestor tree of the shadow tree, so the name matches.<br><br>The reverse case ("a name defined in a shadow tree isn't visible …") doesn't match: the shadow tree isn't an ancestor of the document.<br><br>Chromium 158's own anchor positioning doesn't do this yet: `position-anchor: --outer` and `anchor(--outer …)` in a shadow root's style sheet don't find an element named `--outer` by the document's styles (both fall back), and the patch's gaps say its lookup only matches names in the same tree scope, so a patch that reuses that lookup fails this subtest. |
| ZI-39 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | …and by the `anchor-scope` rules. | stack.html: "anchor-scope limits which boxes can see a name" | automated | covered |
| ZI-40 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | The box need not have an anchor or be positioned by one. | every `stack(--name)` subtest: no box in them has `position-anchor` | automated | covered |
| ZI-41 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | The other acceptable-anchor conditions don't apply: the referenced element can come later in tree order, or be in another containing block chain. | stack.html: "the referenced element can come after the box in tree order", "a reference in another stacking context is compared at the shared stacking context", "a chain of stack() references is resolved in order, whatever the tree order" ; native demo "stack(--named, 1) finds the element named --named that comes later, …" | automated + manual | covered |
| ZI-42 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | The referenced element must generate a box: with `display: none` (on it or an ancestor), `display: contents`, or contents skipped by `content-visibility`, there is no referenced element and the value is `auto`. | stack.html: the four "a referenced element that generates no box, because of …, makes the value auto" subtests; native demo "A name whose element has display: none gives auto, …" | automated + manual | covered (`content-visibility: hidden`; `auto` skipping off-screen content isn't tested separately) |
| ZI-43 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | If the name matches more than one element, the last one before the box in tree order is used. | stack.html: "a name on more than one box refers to the last one before the box in tree order", "a name on a box before and a box after uses the one before" | automated | covered (several matches all after the box: Ambiguity 5) |
| ZI-44 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | `anchor` is the box's default anchor element, from `position-anchor`; with none the value is `auto`. | anchor-top-layer.html: "stack(anchor) is one level above the default anchor element", "stack(anchor) with no default anchor element is auto" (now with a precondition), "stack(anchor) is auto, not an integer, when the box has no default anchor element" | automated | covered |
| ZI-45 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | …and the implicit anchor of a popover, or of a `<dialog>` with an invoker. | — | — | untestable as written: those boxes are in the top layer, where `z-index` has no effect (Ambiguity 7) |
| ZI-46 | [#reference](https://arronei.github.io/CSS-Additions/z-index/spec/#reference) | Using the name adds nothing to the element: it isn't an anchor unless something uses it as one. | — | — | untestable: there is nothing to observe; `anchor-name` already names the element |
| ZI-47 | [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | `z-index: auto` and integers are unchanged. | the guards of ZI-5; paint-ref.html; native demo "Unchanged behavior" | automated + manual | covered (guard) |
| ZI-48 | [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | A `stack()` that refers to a box in the top layer is `auto`, by name or by `anchor` (the note: `stack(anchor)` with an anchor in the top layer has no effect). | anchor-top-layer.html: "stack() that refers by a name to a box in the top layer is auto", "stack() that refers by anchor to a box in the top layer is auto", "a reference to a box in the top layer is auto" (now with a precondition; see the approval table) | automated | covered |
| ZI-49 | [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | Transitions and animations: a change of the used integer that comes from another box is not a transition of the property. | animation.html: "a change of the used level that comes from another box is not a transition" | automated | covered |
| ZI-50 | [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | Anchored boxes: a box that moves by `position-try-fallbacks` keeps its `z-index`, so a flipped tooltip stays one level above its trigger. | anchor-top-layer.html: "a tooltip that flips with position-try-fallbacks stays one level above its trigger" | automated | covered |
| ZI-51 | [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | Hit testing changes only as a higher level does: a box placed on top is hit there. | interaction.html: "a real click reaches the box that stack() puts on top"; every `elementsFromPoint()` subtest | testdriver + automated | covered |
| ZI-52 | [#interaction](https://arronei.github.io/CSS-Additions/z-index/spec/#interaction) | `reading-flow` and tab order, focus, and the order of the accessibility tree are unchanged. | interaction.html: "the sequential focus order is the tree order, whatever the levels" | testdriver | partly: testdriver.js has no command for the order of the accessibility tree; `reading-flow` reorders flex and grid items only and isn't affected |
| ZI-53 | [#privacy](https://arronei.github.io/CSS-Additions/z-index/spec/#privacy) | A frame is a box in a stacking context like any other; cross-origin content stays in its frame. | — | — | n/a (non-normative; a frame's box is an ordinary box, ZI-12) |
| ZI-54 | [#intro](https://arronei.github.io/CSS-Additions/z-index/spec/#intro), [#open](https://arronei.github.io/CSS-Additions/z-index/spec/#open), [#changes](https://arronei.github.io/CSS-Additions/z-index/spec/#changes) | Introduction, open questions, and changes from the earlier draft. | parsing.html: the earlier drafts' syntax stays invalid (ZI-3) | — | n/a (non-normative) |

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no assertion was removed or loosened. New cases are in
new subtests and new files. Six files now load [support/helpers.js](support/helpers.js) in their `<head>`.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| anchor-top-layer.html: "stack(anchor) with no default anchor element is auto" | Set `position-anchor: none` and checked that the tip paints under the boxes at 6. | The same, after `assert_relative_stacking_active_now()`. | Vacuous on stock: without the feature the tip is `auto` anyway, so it passed. |
| anchor-top-layer.html: "a reference to a box in the top layer is auto" | Opened the popover and checked that `stack(--pop)` paints over a box at 0. | The same, after `assert_relative_stacking_active_now()`. | Vacuous on stock.<br><br>**Also weak by design:** the popover is outside row 3's stacking context, so the reference is `auto` whether or not the popover is in the top layer, and the box would paint over the box at 0 at `auto` or at any positive level.<br><br>The two new subtests "stack() that refers by … to a box in the top layer is auto" test the rule (the same popover is in the box's stacking context while closed, and is displayed by an author rule). The owner may want to drop this one. |
| applies.html: "the values have no effect on a box that z-index doesn't apply to" | Checked that a static box with `top-most` paints under positioned boxes. | The same, after `assert_relative_stacking_active_now()`. | Vacuous on stock. |
| computed.html: "z-index is not inherited" | Set `top-most` on the parent and checked that the child computes to `auto`. | Also asserts first that the parent computes to `top-most`. | Vacuous on stock: the parent's value was dropped, so both were `auto`. |
| extremes.html: "top-most doesn't put a box above boxes outside its stacking context" | Checked that a `top-most` box in a stacking context at 1 is under a box at 2. | The same, after `assert_relative_stacking_active_now()`. | Vacuous on stock. |
| extremes.html: "top-most in a stacking context with no other box still paints" | Checked that a lone `top-most` box is hit. | The same, after `assert_relative_stacking_active_now()`. The level 0 itself is checked by the new "top-most is level 0 when its stacking context holds no ordinary box". | Vacuous on stock. |
| stack.html: "a box that refers to what holds it is auto and paints with it" | Checked that a box paints over the box that holds it. | The same, after `assert_relative_stacking_active_now()`. | Vacuous on stock. |
| stack.html: "a cycle, and a name that nothing has, are auto" | Checked the tree order of `auto` boxes. | The same, after `assert_relative_stacking_active_now()`. The new subtests check `auto` with `assert_used_auto()`, which no integer passes. | Vacuous on stock. |

## Polyfill expected failures

With `--polyfill`, 76 of 147 subtests pass; the 71 others are in
[polyfill/expected-failures.json](../polyfill/expected-failures.json), each for one of these reasons. "Limit of script"
means a script can't do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong.
The [polyfill's limits](../README.md#polyfill) list them too.

| Reason | Subtests |
| --- | --- |
| **Limit of script: the values aren't in CSSOM.** The browser's parser drops them, so `el.style`, `getComputedStyle()`, `CSS.supports()`, `@supports`, and style rules don't know them, and the computed value is the integer the polyfill writes. | parsing.html: the 17 valid-value subtests, "CSS.supports() accepts the new values", "style rules keep the new values, and @supports knows them" (19); computed.html: the 7 new-value `test_computed_value` subtests, "the computed value is the keyword or function, not the used level", "z-index: inherit takes the function from the parent", "z-index is not inherited", "an invalid value leaves the earlier one in place" (11, counting the last two) |
| **Limit of script: animations.** Keyframes and transitions of `z-index` go through the browser's parser too. | animation.html: the four "z-index animates discretely …", "a change to top-most doesn't transition …", "with allow-discrete, a transition to stack() flips at the midpoint" (6) |
| **Limit of script: the order within a level.** Two boxes at one level paint in tree order; a script can't put a `top-most` box last (or `bottom-most` first) without moving elements. | extremes.html: "top-most stays above a later box at the largest integer", "bottom-most stays below an earlier box at the least integer" (also a polyfill bug: it clamps to −2147483647, not the browser's least integer, −2147483648); paint-clamp.html (3) |
| **Polyfill gap: levels are found in a later frame.** The polyfill rewrites style sheets and finds levels from a mutation observer, in an animation frame.<br><br>The subtests that existed before this work run while the page is parsed, or change a style and look at once, and see the old order.<br><br>(The same checks, after a frame, pass; a script could find the levels synchronously in its observer callback.) | anchor-top-layer.html: "stack(anchor) is one level above the default anchor element", "stack(anchor) with no default anchor element is auto", "top-most is not the top layer", "a reference to a box in the top layer is auto"; applies.html: "the values apply to flex items", "the values apply to grid items", "the values have no effect on a box that z-index doesn't apply to"; extremes.html: "top-most is above and bottom-most is below every other box in the stacking context", "top-most doesn't put a box above boxes outside its stacking context", "boxes that share top-most or bottom-most paint in tree order", "top-most in a stacking context with no other box still paints"; stack.html: "stack() paints the number of levels …", "a reference in another stacking context …", "a box that refers to what holds it …", "a cycle, and a name that nothing has, are auto" (also a bug, below), "a name on more than one box refers to the last one before the box in tree order", "the level follows the box it is relative to" (17) |
| **Polyfill gap: the level is the computed value.** The polyfill writes the level into `z-index`, so a change of the level is a change of the property and transitions. | animation.html: "a change of the used level that comes from another box is not a transition" (1) |
| **Polyfill gap: shadow trees and `anchor-scope`** (already listed limits). | stack.html: "a name in a shadow tree is found by a box in the same shadow tree", "a box in a shadow tree can name an element of the document around it", "anchor-scope limits which boxes can see a name" (3) |
| **Polyfill bug: only elements before the box are found.** The spec lets the referenced element come later in tree order.<br><br>A cycle always has a reference to a later element, so the polyfill never sees one: in the cycle subtest, `stack(--cyc-y)` finds nothing and is `auto`, and `stack(--cyc-x)` gets a level from it. | stack.html: "the referenced element can come after the box in tree order", "a chain of stack() references is resolved in order, whatever the tree order", "every box in a cycle is auto, and a box that refers to one of them counts it as 0"; extremes.html: "a box placed relative to a top-most box is above it, and top-most is above every ordinary box" (also the frame gap) (4) |
| **Polyfill bug: elements that generate no box are found.** | stack.html: the four "a referenced element that generates no box, …" subtests (4) |
| **Polyfill bug: a reference into the top layer isn't `auto`.** The polyfill compares the popover by its place in the tree. | anchor-top-layer.html: "stack() that refers by a name to a box in the top layer is auto", "stack() that refers by anchor to a box in the top layer is auto" (2) |
| **Polyfill bug: clamping to ±2147483647**, not to the browser's range (Chromium's least integer is −2147483648). | stack.html: "a stack() level below the least integer is clamped to it" (1) |

## Mutation check

The polyfill passes the new subtests of the algorithms (76 subtests in all), so its broken copies test them. Each
mutant was a copy of `polyfill/z-index.js` in a scratch folder, swapped in for one `--polyfill` run and restored, checked
with `cmp`, after each. A mutant is caught when a subtest that the real polyfill passes fails with it.

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| An extreme counts the boxes that depend on it | extremes.html: "a chain of stack() references to a top-most box isn't counted by it", "bottom-most is exactly one level below the least ordinary level", "bottom-most is level 0 when …" |
| Only boxes that depend on an extreme directly are skipped, not through a chain | extremes.html: "a chain of stack() references to a top-most box isn't counted by it" |
| An extreme counts only the DOM children of the stacking context | extremes.html: "top-most counts boxes that take part in its stacking context through elements that aren't stacking contexts" |
| An extreme counts boxes in nested stacking contexts | extremes.html: "top-most doesn't count boxes inside nested stacking contexts" |
| `top-most` and `bottom-most` are the largest and least integers | extremes.html: the two "exactly one level" subtests, the two "level 0" subtests, "top-most doesn't count boxes inside nested stacking contexts" |
| An empty stacking context counts as level 0 (so a lone `top-most` is 1) | extremes.html: the two "… is level 0 when its stacking context holds no ordinary box" subtests |
| The peer is the referenced element itself, compared across stacking contexts | stack.html: "stack() is auto when the referenced box is outside the box's stacking context" |
| A peer with `auto` makes the value `auto` | stack.html: "a referenced box with z-index: auto counts as level 0, …", "the badge example: …", "a negative level paints behind the in-flow content, …" |
| A peer with `stack()` counts as 0 instead of being resolved first | extremes.html: "a chain of stack() references to a top-most box isn't counted by it"; stack.html: "a box that refers to itself is auto", "a name that no element has makes the value auto, not an integer"; applies.html: "a static block …" |
| The omitted integer is 0 | stack.html: "stack() without an integer is exactly one level above the referenced box", "a referenced box inside an element that is no stacking context is its own peer", "the referenced element is one whose anchor-name list includes the name" |
| The sign is ignored (a negative integer goes up) | 10 subtests, among them stack.html "a negative level paints behind the in-flow content, …", the applies.html `position` subtests, and paint.html |
| The first matching element is used, not the last before the box | stack.html: "a name on a box before and a box after uses the one before", and 6 more |
| A missing reference counts as level 0 + n instead of `auto` | stack.html: "a name that no element has makes the value auto, not an integer", "a box that refers to itself is auto", "stack() is auto when the referenced box is outside …", "a name defined in a shadow tree isn't visible …", "the referenced element follows changes to anchor-name, …"; anchor-top-layer.html: "stack(anchor) is auto, not an integer, …" |
| Levels overflow and wrap (32-bit) instead of clamping | stack.html: "a stack() level above the largest integer is clamped to it" |
| `stack(--name, 0)` is read as the default 1 (a falsy-zero test) | stack.html: "stack() with 0 is exactly the referenced box's level" |
| A reference inside a nested stacking context is `auto`, instead of being compared through its nearest ancestor in the box's stacking context | stack.html: "a reference inside a nested stacking context is compared through its nearest ancestor in the box's stacking context" |
| An extreme skips every `stack()` box, not only those that depend on an extreme | applies.html: "a static block that isn't a flex or grid item …"; stack.html: "a box that refers to itself is auto", "a name that no element has makes the value auto, not an integer" |
| `top-most` is never below 1 (as if the stacking context were an ordinary box at 0) | extremes.html: "top-most among boxes at negative levels only is one level above them, behind the in-flow content" |
| `bottom-most` is never above −1 | extremes.html: "bottom-most among boxes at positive levels only is one level below them, in front of the in-flow content" |
| The last match anywhere in the document, not the last before the box | stack.html: "a name on a box before and a box after uses the one before" |
| Levels, once found, are kept when another box changes | 5 subtests, among them extremes.html "top-most and bottom-most follow a change to another box's level" and stack.html "the referenced element follows changes to anchor-name, …" |
| `anchor-name` must equal the name (a list of names doesn't match) | stack.html: "the referenced element is one whose anchor-name list includes the name" |
| The peer is the ancestor that is a DOM child of the stacking context's element | stack.html: "a referenced box inside an element that is no stacking context is its own peer" |
| A peer with `auto` counts as 1 | stack.html: "a referenced box with z-index: auto counts as level 0, …" (a later box at 2 must paint over `stack(--card, 2)`), "the badge example: …", "a negative level paints behind the in-flow content, …" |

All 24 are caught. The last ten came from an independent review, which found that the first four of them survived the
earlier tests; the four subtests that catch them were added then.

Each new subtest was also run against a corrected copy of the polyfill (later references, cycles, elements with no
box, and the top layer fixed), which passes all of them.

A fifteenth mutant, no clamping at all, is equivalent in a polyfill: the browser's CSS parser clamps the integer the
polyfill writes into `z-index`, so nothing differs (a native implementation that doesn't clamp would be caught by the
two `stack()` clamping subtests, which check both that the level isn't wrapped and that it isn't beyond the range).

The real polyfill's own bugs (later references, elements with no box, the top layer, the least integer) are caught by
the subtests listed above as its expected failures.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged except for item 13, and the tests avoid each case, except where an item says what they assume.

1. **Do positioned boxes with `z-index: auto` count for `top-most` and `bottom-most`?** An ordinary box is one "with a
   stack level", and #interaction says an `auto` box "counts as level 0" when it is referenced, but not whether it
   counts when an extreme is found.

   If it doesn't, `top-most` in a stacking context whose only other boxes are `auto` is 0 and ties them, and with
   boxes only at negative levels `top-most` is below every `auto` box, against "above every other box". (The polyfill
   doesn't count them.)
2. **In-flow content.**

   Non-positioned boxes have no stack level, so by the algorithm `bottom-most` among boxes at 3 and 5 is 2, which
   paints above the stacking context's in-flow content and floats, and `top-most` among boxes at −7 is −6, behind it,
   though the property definition says "the box's stack level is less (greater) than that of every other box".

   Read as stack levels, the definition still holds, since in-flow content has none; the note in #relative
   ("`bottom-most` is at least that far down") is about a context that holds the box at −1, so it agrees.

   The tests follow the algorithm: extremes.html, "top-most among boxes at negative levels only …" and "bottom-most
   among boxes at positive levels only …". If the editor means an extreme to be beyond the in-flow content too, those
   two change.
3. **Ties at a level that wasn't clamped.** #clamping says the extra painting order "only changes anything when a level
   was clamped", but `top-most` is 0 in a context with no ordinary box, which ties `auto` and `z-index: 0` boxes there.
   Whether `top-most` then paints after them (as the rule says) or in tree order (as the sentence implies) is open.
4. **`stack()` on a clamped extreme.** `stack(--toast, 1)` where the toast is clamped to the largest integer is clamped
   to the same level, and the rule paints `top-most` boxes last in that level, so the close button is under the toast,
   against the example ("one level above the toast"). Same for `bottom-most` and a negative integer.
5. **All matches after the box.** "The last one before the box in tree order" doesn't say which element is used when
   several match and all come after the box (one later match is allowed: "can be … a later sibling").
6. **The last match generates no box.** Whether the lookup then falls back to an earlier match, or the value is `auto`,
   isn't said.
7. **`anchor` and implicit anchors.** Popovers, and dialogs opened by an invoker (as modal), are in the top layer, where
   `z-index` doesn't apply, so `[popover].tip { z-index: stack(anchor, 1) }` in #example-anchor has no effect, and the
   implicit anchor case can't be observed.
8. **A referenced element that is in-flow and not positioned.** Its box isn't a stacking-context child with a level;
   whether it is a peer counted as 0 (like `auto`), or its nearest positioned ancestor is the peer, or there is none,
   isn't said.
9. **Serialization of the default integer.** The computed value keeps the integer "as specified", so the tests expect
   `stack(--card, 1)` to stay `stack(--card, 1)`; CSSOM's usual shortest serialization would drop it.
10. **What script sees of the used level.** The spec's own open question ("Keywords in the computed value"). There is
    no way to read the integer found, so authors can't debug it except by hit testing.
11. **Is the extremes' count per stacking context or per box?** "the stacking context the box belongs to" is clear for
    a positioned box, but not for a flex or grid item that isn't positioned, whose painting is "as if positioned"; the
    tests assume the same rule.
12. **"Its name made tree-scoped"** in the computed value has no serialization, so `getComputedStyle()` shows the same
    string in any tree; how a computed value is compared (for transitions, for inheritance into another tree) isn't
    said.
13. **A box that names itself, or a descendant of its own.** Settled: #relative step 2 says that it is `auto`.
