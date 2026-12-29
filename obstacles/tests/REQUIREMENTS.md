# `position-avoid`: requirements and tests

Every testable requirement in the [CSS Position Obstacles spec](https://arronei.github.io/CSS-Additions/obstacles/spec/), section by
section, with the subtests that check it. Rows marked "Derived" follow from a spec it builds on, mostly
[CSS Anchor Positioning](https://drafts.csswg.org/css-anchor-position-1/), checked against its source on 2026-12-23.

How it's checked:

- **automated** (testharness.js, no input)
- **manual** (a person, with [position-avoid-manual.html](position-avoid-manual.html) or the [native demo](../demo/))

**How it is measured.** A 40px by 30px box is anchored to a 40px by 20px point in a 400px by 200px map. It prefers the
top and falls back to the bottom, the right, and the left, so its place says which options failed.

Every expected place and area is worked out from the specs' text, and the areas are in comments. Where the spec defers
to `anchor()`, a probe that uses `anchor()` says what the obstacle's rectangle is.

Summary: 54 requirements.

- **48 covered**
- **1 partly** (PO-10, which follows what `anchor()` does in the browser under test)
- **1 gap** (PO-27, where the spec has to be settled first)
- **1 untestable automatically** (PO-50, which needs the Pointer Anchoring proposal as well and has a manual step)
- **3 n/a** (non-normative sections)

Before this work there were 37 subtests in 4 files, 19 of which passed in a browser without the feature: 7 parsing
guards and 12 that proved nothing. Now there are 163 in 11 files, and a manual page with 3 steps.

The 14 that pass without the feature are the parsing guards in [baseline-passes.json](baseline-passes.json).

Every other subtest that asserts that something has no effect first shows, in the same subtest, a box that moves off
an obstacle, usually in the same map with only the condition under test changed.

Subtest names are quoted exactly; file names drop the `position-avoid-` prefix.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| PO-1 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Value: `none \| <dashed-ident>#`. Keywords and names parse and serialize; nothing else does. | parsing.html: "e.style['position-avoid'] = … should set the property value" (7) and "… should not set the property value" (14 guards) | automated | covered |
| PO-2 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Initial: `none`. Inherited: no. | parsing.html: "Property position-avoid has initial value none", "Property position-avoid does not inherit"; computed.html: "the CSS-wide keywords" | automated | covered |
| PO-3 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Computed value: `none`, or the list of names, in order and with repeats kept. | computed.html: "Property position-avoid value …" (6) | automated | covered |
| PO-4 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Derived (CSSOM, CSS Cascade, css-anchor-position-1): a style rule keeps it, `CSS.supports()` knows it, `all` resets it, and `position-try` doesn't. | computed.html: "a style rule keeps the property", "all resets the property, and position-try doesn't" | automated | covered |
| PO-5 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Animation type: discrete. | computed.html: "the property animates discretely" | automated | covered |
| PO-6 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Applies to absolutely positioned boxes: also fixed ones, ones without an anchor, and ones placed with `anchor()`; not to relatively positioned ones. | conditions.html: "the property applies to a fixed box", "the property doesn't apply to a relatively positioned box"; fallback.html: "a box without an anchor avoids obstacles", "a box positioned with anchor() functions avoids obstacles" | automated | covered |
| PO-7 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | `none`: only the containing block matters. | obstacles.html: "none"; native demo "A box that avoids nothing takes the first position that fits" | automated | covered |
| PO-8 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Every obstacle with one of the names is avoided: each name in the list, and any of an element's names. | obstacles.html: "a list of names", "an obstacle with several names", "another name", "nothing to avoid"; names.html: "every name in the list counts", "names are case-sensitive" | automated | covered |
| PO-9 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | "An anchor name that several elements share means the last of them when it is used in anchor(). Here it means all of them." | obstacles.html: "all elements with the name count, not only the last"; names.html: "every element with the name counts when the last one is elsewhere", "an ancestor with the name doesn't hide the other elements with it" | automated | covered |
| PO-10 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | The name counts "in a tree … where abspos could use it as an anchor". | names.html: "a name given in a shadow tree isn't visible outside it" (and one given with `::part()` is), "a box in a shadow tree avoids what it could use as an anchor" | automated | partly: whether a box in a shadow tree can use a name of the document follows a probe with `anchor()`, since Chrome 159 doesn't match those (Ambiguity 3) |
| PO-11 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | The name counts in "a scope where abspos could use it as an anchor" (`anchor-scope`). | obstacles.html: "anchor-scope is respected"; names.html: "anchor-scope on the named element hides it", "anchor-scope around the box hides elements outside it", "an unrelated anchor-scope, or one around both, changes nothing" | automated | covered |
| PO-12 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | It is an acceptable anchor element, laid out before the box: an absolutely positioned one comes earlier, and one in flow may come later. | obstacles.html: "an element that is laid out after the box isn’t an obstacle"; conditions.html: "an element in flow after the box is an obstacle" | automated | covered |
| PO-13 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Acceptable anchor element, containing blocks: what is in a later positioned box, outside the box's containing block, or in the box isn't one; what is in an earlier positioned box is. | conditions.html: "an element in flow in a later positioned box isn't an obstacle", "an element positioned in an earlier positioned box is an obstacle", "an element outside the box's containing block isn't an obstacle", "an element inside the box isn't an obstacle" | automated | covered |
| PO-14 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Acceptable anchor element: also a pseudo-element; not one without a box, nor one in skipped contents. | conditions.html: "a pseudo-element with the name is an obstacle", "an element with display: contents isn't an obstacle", "an element in skipped contents isn't an obstacle"; obstacles.html: "an element with no box isn’t an obstacle" | automated | covered |
| PO-15 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | It isn't an ancestor of the box. | obstacles.html: "an ancestor isn’t an obstacle"; conditions.html: "an ancestor that covers only the first position isn't an obstacle", "the containing block isn't an obstacle" | automated | covered (ancestors in a shadow tree: Ambiguity 7) |
| PO-16 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | It isn't the element that generates the box (a pseudo-element). | conditions.html: "the originating element of a pseudo-element isn't an obstacle for it" | automated | covered (read with a second box that is anchored to the pseudo-element) |
| PO-17 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Its `visibility` is `visible`. | obstacles.html: "a hidden element isn’t an obstacle"; conditions.html: "visibility: collapse isn't visible", "the computed visibility of the element itself decides", "an element with opacity: 0 is an obstacle" | automated | covered (`position-visibility`: Ambiguity 9) |
| PO-18 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | It isn't clipped away completely. | area.html: "an element that is clipped away completely isn't an obstacle" | automated | covered |
| PO-19 | [#position-avoid](https://arronei.github.io/CSS-Additions/obstacles/spec/#position-avoid) | Derived: a box isn't an obstacle for itself. Of boxes that avoid each other, "the first stays and the second moves". | names.html: "a box that has the name it avoids doesn't avoid itself", "a box with the name it avoids keeps its first option, not its smallest"; choice.html: "boxes that avoid each other: the earlier one stays" | automated | covered |
| PO-20 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | A box collides if its margin box and an obstacle area overlap in an area larger than zero. Boxes that only touch don't. | choice.html: "boxes that touch don’t collide"; area.html: "touching at the top isn't a collision, and an overlap of 1px is", "touching at the side isn't a collision, and an overlap of 1px is", "an overlap of less than a pixel is a collision", "touching at a corner isn't a collision, and an overlap of one square pixel is", "an element with no area doesn't collide", "a box with no area doesn't collide" | automated | covered |
| PO-21 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | The margin box of the positioned box counts: "The box's margin is the distance it keeps." | choice.html: "the margin counts"; area.html: "the margin on each side is part of the box", "the margin on the left is part of the box", "the margin at the bottom is part of the box", "a negative margin lets the box overlap an obstacle"; fallback.html: "an option collides or not with its own margin" | automated | covered |
| PO-22 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | The box is tested as laid out: a transform on it doesn't count (derived, CSS Transforms). | area.html: "a transform on the box itself doesn't count" | automated | covered |
| PO-23 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | The obstacle area is that of the border box: not the margin, overflowing content, outline, or shadow. | area.html: "the margin of an obstacle doesn't count", "the padding and border of an obstacle count", "the border of an obstacle counts alone", "overflowing content, outlines, and shadows of an obstacle don't count" | automated | covered |
| PO-24 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | It is the bounding rectangle "as it would be used for anchor()": of all fragments, and with transforms "where anchor boxes include them". | area.html: "a fragmented obstacle has the bounding rectangle of its fragments", "a transformed obstacle is where anchor() says it is", "a rotated obstacle has the bounding rectangle that anchor() uses" | automated | covered (compared with a probe that uses `anchor()`) |
| PO-25 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | It is "cut down by the clips between the element and the containing block of abspos". | obstacles.html: "a part that is clipped away doesn’t count"; area.html: "the part of an obstacle that … clips away doesn't count" (`overflow: hidden`, `overflow: auto`, `overflow-y: clip`, `clip-path: inset(0)`, `contain: paint`), "overflow: clip cuts an obstacle on the x axis too", "clip-path: inset(0) cuts an obstacle on the x axis too", "an obstacle is cut at the padding edge of the box that clips it", "a clip further out counts too", "a clip on one axis leaves the other", "an ancestor that doesn't clip the obstacle doesn't change its area", "a scroll container clips the obstacles in it" | automated | covered for rectangular clips (Ambiguity 8) |
| PO-26 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | "Scrolling is taken into account where the box compensates for it": an obstacle that scrolls with the anchor is where it was scrolled to. | area.html: "an obstacle in the scroll container of the anchor is where it was scrolled to"; stability.html: "when scrolling makes the box change its position, obstacles are where they were scrolled to"; manual step 2 | automated + manual | covered |
| PO-27 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | Scrolling, an obstacle in another scroll container than the anchor's. | — | — | gap: the spec gives two answers (Ambiguity 2), so nothing is asserted until it is settled |
| PO-28 | [#collisions](https://arronei.github.io/CSS-Additions/obstacles/spec/#collisions) | "An author can give the obstacle an invisible child that is larger than it, and name that." | conditions.html: "an element that paints nothing is an obstacle" | automated | covered (Ambiguity 10) |
| PO-29 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | A position that collides is treated as if it overflowed, in the first layout and while trying the options; the first that does neither is used. | obstacles.html: "an obstacle on the first position"; choice.html: "a flip", "a @position-try rule", "overflow and collisions both fail"; fallback.html: "every option is tried, in order, until one doesn't collide", "an option collides or not in its own size", "flip-block flips the margin of a box that collides" | automated | covered |
| PO-30 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | Derived (css-anchor-position-1 #fallback-apply): the styles of the option used apply to the element, so they show in computed values. | fallback.html: "the computed style is that of the option used" | automated | covered |
| PO-31 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | If every option fails and at least one doesn't overflow, the one with the smallest total collision is used. | choice.html: "if every position collides, the smallest overlap is used"; stability.html: "when every option collides, the smallest is found again after a change", "when every option collides, the box keeps its option while it is the smallest" | automated | covered |
| PO-32 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | The total collision is the sum of the areas in which the margin box overlaps each obstacle area. | fallback.html: "the total collision is a sum, not the area of the union or the largest overlap", "the total collision isn't the number of obstacles", "the total collision is that of the margin box", "the total collision is that of what clips leave", "an element with two of the names counts once" | automated | covered |
| PO-33 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | The base styles are counted as the first option, and on a tie the earlier one in the list is used. | fallback.html: "on a tie, the base styles win", "on a tie between fallbacks, the earlier in the list wins"; stability.html: "when every option collides and two are equal, the earlier wins over the current one" | automated | covered (with `position-try-order`: Ambiguity 6) |
| PO-34 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | An option that overflows isn't used while one that collides doesn't overflow: "Overflow is worse than a collision". | fallback.html: "a position that collides is better than one that overflows", "base styles that overflow aren't better than a fallback that collides" | automated | covered |
| PO-35 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | If every option overflows, the box is placed as if `position-avoid` were `none`. | choice.html: "if every position overflows, obstacles are ignored"; fallback.html: "when every option overflows, a collision doesn't change the choice" | automated | covered for a first layout (Ambiguity 4) |
| PO-36 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | A box without a position options list stays where it is. | choice.html: "without fallbacks the box stays"; fallback.html: "a box with no fallbacks stays on the obstacle", "a box whose only fallback doesn't exist stays on the obstacle" | automated | covered |
| PO-37 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | `position-try-order` still sorts the options by size first. | fallback.html: "position-try-order sorts the options before collisions are looked at" | automated | covered |
| PO-38 | [#fallback](https://arronei.github.io/CSS-Additions/obstacles/spec/#fallback) | Derived (css-anchor-position-1 #fallback-rule): `@position-try` doesn't accept `position-avoid`, which #alternatives leaves for later. | fallback.html: "@position-try doesn't accept position-avoid" | automated | covered |
| PO-39 | [#stability](https://arronei.github.io/CSS-Additions/obstacles/spec/#stability) | The last successful option is remembered and used first; the box doesn't go back "just because that one is free again". | changes.html: "an obstacle moves"; stability.html: "the box stays when the obstacle is removed", "the box stays when the obstacle is hidden", "the box stays when the obstacle loses the name", "the box stays when the obstacle shrinks" | automated | covered |
| PO-40 | [#stability](https://arronei.github.io/CSS-Additions/obstacles/spec/#stability) | The box keeps it "until it overflows or collides". | changes.html: "an obstacle moves"; stability.html: "the box leaves its last successful option when it overflows", "a box that gets a position-avoid later moves", "a box that is scrolled over an obstacle with its anchor moves" | automated | covered |
| PO-41 | [#stability](https://arronei.github.io/CSS-Additions/obstacles/spec/#stability) | "As it is without obstacles": derived (css-anchor-position-1 #statefulness), it is forgotten when the box stops generating a box. | stability.html: "a box that is hidden and shown again starts from its first option" | automated | covered (a change to `position-avoid` itself: Ambiguity 5) |
| PO-42 | [#stability](https://arronei.github.io/CSS-Additions/obstacles/spec/#stability) | An obstacle that appears, moves, or is resized makes the options be tried again. | changes.html: "an obstacle moves", "an obstacle is added"; stability.html: "an obstacle that grows moves the box", "an element that gets the name moves the box", "an element that becomes visible moves the box", "an element that starts being displayed moves the box", "a box that moves makes the boxes after it that avoid it move too" | automated | covered |
| PO-43 | [#stability](https://arronei.github.io/CSS-Additions/obstacles/spec/#stability) | That happens "in the same frame". | stability.html: "the box moves in the same frame as the obstacle" (read in a ResizeObserver, after layout and before painting); manual step 1 | automated + manual | covered |
| PO-44 | [#interaction](https://arronei.github.io/CSS-Additions/obstacles/spec/#interaction) | The anchor itself is an obstacle only if it is named. | names.html: "the default anchor is an obstacle only if it is named" | automated | covered |
| PO-45 | [#interaction](https://arronei.github.io/CSS-Additions/obstacles/spec/#interaction) | `position-visibility` doesn't look at obstacles. | fallback.html: "position-visibility doesn't look at obstacles" | automated | covered |
| PO-46 | [#interaction](https://arronei.github.io/CSS-Additions/obstacles/spec/#interaction) | A popover can avoid the page. | top-layer.html: "a popover avoids an element of the page" | automated | covered |
| PO-47 | [#interaction](https://arronei.github.io/CSS-Additions/obstacles/spec/#interaction) | The page can't avoid a popover. | top-layer.html: "an element of the page doesn't avoid a popover" | automated | covered |
| PO-48 | [#interaction](https://arronei.github.io/CSS-Additions/obstacles/spec/#interaction) | A popover can avoid popovers opened before it (and not later ones). | top-layer.html: "a popover avoids the popovers opened before it" | automated | covered |
| PO-49 | [#interaction](https://arronei.github.io/CSS-Additions/obstacles/spec/#interaction) | A box avoids an obstacle whether it would be above it or below it. | fallback.html: "a box avoids an obstacle above it and one below it" | automated | covered |
| PO-50 | [#interaction](https://arronei.github.io/CSS-Additions/obstacles/spec/#interaction) | A box anchored to the pointer can avoid obstacles too. | manual step 3; native demo "A box anchored to the pointer avoids obstacles too" | manual | untestable automatically here: it needs a second proposal, Pointer Anchoring, in the same browser, and would fail a browser that has only this one |
| PO-51 | [#privacy](https://arronei.github.io/CSS-Additions/obstacles/spec/#privacy) | The contents of a frame aren't elements of the document, so they can't be obstacles; names don't leave their shadow tree. | names.html: "an element in a frame isn't an obstacle", "a name given in a shadow tree isn't visible outside it" | automated | covered (with a same-origin frame) |
| PO-52 | [#open](https://arronei.github.io/CSS-Additions/obstacles/spec/#open) | Open questions and "Cost": no value for hiding, sliding, or limits is defined. | — | — | n/a (open questions) |
| PO-53 | [#a11y](https://arronei.github.io/CSS-Additions/obstacles/spec/#a11y) | Accessibility: the property doesn't change the order for keyboards and screen readers. | — | — | n/a (non-normative; follows from the property changing only the position) |
| PO-54 | [#intro](https://arronei.github.io/CSS-Additions/obstacles/spec/#intro) | The introduction, examples, and alternatives. | choice.html: "boxes that avoid each other: the earlier one stays" is #example-labels | — | n/a (non-normative) |

## Changes to existing subtests (needs owner approval)

No subtest was renamed or removed, and no assertion was changed or loosened.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| obstacles.html: "nothing to avoid", "none", "another name", "a hidden element isn’t an obstacle", "an element with no box isn’t an obstacle", "an element that is laid out after the box isn’t an obstacle", "anchor-scope is respected", "a part that is clipped away doesn’t count", "an ancestor isn’t an obstacle" | Checked only that the box is at the top. | First `assert_avoids_now()`: a box elsewhere whose first position covers an obstacle takes its second. Then the same assertion. | Vacuous: the box is at the top in a browser without the feature. |
| choice.html: "boxes that touch don’t collide", "without fallbacks the box stays", "if every position overflows, obstacles are ignored" | As above. | As above. | As above. |
| baseline-passes.json | Listed those 12 as guards. | Lists only values that must stay invalid. | They now fail without the feature. |

"an ancestor isn’t an obstacle" still can't catch an implementation that counts ancestors: the ancestor is the whole map, so all four
positions would tie and the first would win. Two new subtests in conditions.html can.

## Polyfill expected failures

With the polyfill, 121 of 163 subtests pass. The other 42 are in
[polyfill/expected-failures.json](../polyfill/expected-failures.json). None is a **limit of script**: the script reference model
described below passes all of them. A **polyfill gap** is possible and not done; a **polyfill bug** gives a wrong result.

| Subtests | Label | Why |
| --- | --- | --- |
| parsing.html (9), computed.html (10) | polyfill gap | The property isn't in CSSOM: `el.style`, `getComputedStyle()`, `CSS.supports()`, style rules, and `animate()` don't know it. |
| names.html: "a name given in a shadow tree isn't visible outside it", "a box in a shadow tree avoids what it could use as an anchor" | polyfill gap | It doesn't look into shadow trees. |
| conditions.html: "a pseudo-element with the name is an obstacle", "the originating element of a pseudo-element isn't an obstacle for it" | polyfill gap | It doesn't look at pseudo-elements. |
| fallback.html: "a box positioned with anchor() functions avoids obstacles", "flip-block flips the margin of a box that collides" | polyfill gap | Flips change `position-area` only. |
| fallback.html: "position-try-order sorts the options before collisions are looked at" | polyfill gap | It ignores `position-try-order` while a box collides. |
| stability.html: "a box that gets a position-avoid later moves" | polyfill gap | It sets `el.style`. |
| stability.html: "the box moves in the same frame as the obstacle" | polyfill gap | It waits for the next frame after a change to the page. |
| top-layer.html (3) | polyfill gap | It goes by document order only. |
| area.html: "the part of an obstacle that clip-path: inset(0) clips away doesn't count", "the part of an obstacle that contain: paint clips away doesn't count", "clip-path: inset(0) cuts an obstacle on the x axis too" | polyfill gap | It looks at `overflow` only. |
| area.html: "a clip on one axis leaves the other", "an ancestor that doesn't clip the obstacle doesn't change its area", "an obstacle is cut at the padding edge of the box that clips it", "a transform on the box itself doesn't count" | polyfill bug | It clips both axes, at the border edge, by every ancestor whose `overflow` isn't `visible`, and measures the box with its transform. |
| conditions.html: "an element in flow in a later positioned box isn't an obstacle", "an element outside the box's containing block isn't an obstacle", "an element in skipped contents isn't an obstacle" | polyfill bug | It looks at the element's own `position` and not at its containing blocks, and doesn't look at `content-visibility`. |
| names.html: "anchor-scope around the box hides elements outside it" | polyfill bug | It looks for scopes around the obstacle only. |

## Mutation check

The polyfill fails too many subtests to be mutated, so the tests were run against a reference model in script, kept out of the
repository. It asks the browser which elements the box could use as an anchor and where `anchor()` puts them, and follows
the spec for the rest. It passes all 163 subtests in Chrome 159. Each of these 55 wrong variants of it fails at least one:

- **Which elements:** only the last with a name; the box itself; ancestors; the originating element; hidden or `collapse`d ones; every element
  with the name, whatever the order, scope, or tree; only those earlier in the tree; order judged by the element's own `position`; no
  pseudo-elements; never the default anchor; none with `opacity: 0`; none that paint nothing; names compared case-insensitively.
- **Obstacle area:** the unscrolled place; the size without transforms; the margin box; the content box; overflowing content; each fragment
  by itself; no clips; no `clip-path`; no paint containment; both axes when one clips; clips by any ancestor; only the nearest clip;
  clips used only to see whether anything is visible; clips at the border edge; no clips on the x axis; the padding box.
- **Collisions:** touching counts; overlaps under 50px² don't; the border box of the box; its transform; no margin on the left, or at the
  bottom; rectangles rounded to whole pixels.
- **Choice:** total as the number of obstacles, the largest overlap, or the area of the union; an element with two names counted twice; the
  total of the border box; the later option on a tie; options that overflow compared with the others; the smallest
  collision when all overflow; the first that fits, or the base styles, when all collide; `position-try-order` ignored.
- **Stability:** the current option left out of the comparison, or preferred on a tie; only overflow checked after a scroll; the last option kept although it collides; the last option forgotten; the change made a frame later.

## Ambiguities and possible problems in the spec

The tests don't assert what the spec leaves open here, except where a row above says how. 2, 4, 6, 9, and 12 matter most to an implementation.

1. **#position-avoid, computed value.** "each a tree-scoped name": the names refer to `anchor-name`s, so css-shadow-1 calls them tree-scoped
   references, as for `position-anchor`. The two match differently.
2. **#collisions, scrolling.**

   "Scrolling is taken into account where the box compensates for it" and "as it would be used for anchor()" differ
   for an obstacle in another scroll container than the anchor's. css-anchor-position-1 gives `anchor()` the scroll
   offset from when the box was first displayed, and doesn't follow later scrolling, so the box would avoid a place
   the obstacle has left.

   Chrome 159 uses no offset at all. The clips are where things are drawn, so an unscrolled rectangle cut by them can
   be empty while the obstacle is in full view. Avoiding where the obstacle is drawn may be what authors expect.
3. **Trees.** css-anchor-position-1 lets a box in a shadow tree use a name of the tree around it. Chrome 159 doesn't find it.
4. **#fallback, everything overflows.** "Placed as if position-avoid were none": in a first layout that is the base styles. After an
   option was successful, css-anchor-position-1 keeps the current one, which may have been chosen because of an obstacle.
5. **#stability.** Is a change to `position-avoid` one of the changes that make the box forget its last successful option? css-anchor-position-1's
   list (#statefulness) doesn't have it, so setting it to `none` would leave the box where it is.
6. **#fallback, ties with `position-try-order`.** "The base styles are counted as the first option", but after sorting they may not be. Which is "the
   earlier one in the list"?
7. **#position-avoid, "ancestor".** In the flat tree, or in the box's own tree? It matters for a shadow host, and for elements around the slot of a
   slotted box.
8. **#collisions, "the clips between".** Does the obstacle's own `clip-path` count? What about clips that aren't rectangles, `overflow-clip-margin`,
   and rounded corners?
9. **Hidden by `position-visibility`.** css-anchor-position-1 says such a box's `visibility` computes to `force-hidden`, so it isn't an obstacle, but that is
   decided after layout. Avoiding it first and then not would depend on timing, since the box then stays where it is. #open asks only about
   a new value.
10. **#collisions, "an invisible child".** An element with `visibility: hidden` isn't an obstacle, so "transparent" is meant.
11. **Options with a negative inset-modified containing block.** css-anchor-position-1 skips them. Do they count as overflowing?
12. **#stability, when everything collides.** The smallest total is found at every layout, with no preference for the current option, so
   two nearly equal ones can alternate while an obstacle moves.
13. **#stability, "in the same frame".** css-anchor-position-1 lets a transformed anchor be followed a few frames late. Presumably also a
   transformed obstacle; the test moves it with `left` and `top`.
14. **#interaction, a fallback such as `center`.** The center area is only as large as the anchor, so a larger box overflows it and never uses it.
15. **#position-avoid, "the last of them".** css-anchor-position-1 now gives `anchor()` the nearest ancestor with the name first, and the last in tree order only
   if there is none. The sentence describes the older rule.
16. **Anchor references.** css-anchor-position-1 remembers scroll offsets for "anchor references", and nothing makes the names in `position-avoid` ones, so no offset is
   defined for them. A fixed popover that avoids something in a scrolled page needs it.
17. **"Last successful" when every option collides.** By css-anchor-position-1 the option that is used is remembered, so the box would stay there once the obstacles are
   gone. This spec doesn't say.
18. **An element with two of the names.** "An obstacle for a name" could count it twice in the total collision. The test follows "every element that", which counts it once.
