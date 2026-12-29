# `overflow-items` and `fit-priority`: requirements and tests

Every testable requirement in the [CSS Fit Priority spec](https://arronei.github.io/CSS-Additions/fit-priority/spec/), section by
section, with the subtests that check it. Rows marked "Derived" follow from a spec it builds on, mostly
[CSS Flexbox](https://drafts.csswg.org/css-flexbox-1/) and [CSS Conditional 5](https://drafts.csswg.org/css-conditional-5/), checked against
their sources on 2026-12-24.

How it's checked:

- **automated** (testharness.js or a reftest, no input)
- **manual** (a person, with [fit-priority-manual.html](fit-priority-manual.html) or the [native demo](../demo/))

**How it is measured.** A 300px wide container holds items of 100px that don't flex, so three fit. An item that is hidden has no client rectangles
(#hidden-items), which says which ones are left. Every expected set, place, and size is worked out from the algorithm in the spec, with
the sums in comments.

Summary: 70 requirements.

- **65 covered** (one of them, FP-64, only by hand)
- **1 partly** (FP-60, which needs a browser that collapses flex items)
- **4 n/a** (non-normative sections)

Before this work there were 54 subtests in 4 files, 23 of which passed in a browser without the feature: 14 parsing
guards and 9 that proved nothing. Now there are 215 in 14 files, and a manual page with 4 steps.

The 14 that pass without the feature are the parsing guards in [baseline-passes.json](baseline-passes.json). Every
other subtest that asserts that something is still shown or has no effect first shows, in the same subtest, a
container that hides an item.

Subtest names are quoted exactly; file names drop the `fit-priority-` prefix.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| FP-1 | [#overflow-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#overflow-items) | Value: `show \| hide`. Nothing else parses. | parsing.html: "e.style['overflow-items'] = …" (2 set, 5 guards) | automated | covered |
| FP-2 | [#overflow-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#overflow-items) | Initial: `show`. Inherited: no. Computed value: the keyword. | parsing.html: "Property overflow-items has initial value show", "… does not inherit"; computed.html: "Property overflow-items value 'hide'", "the CSS-wide keywords, all, and var()"; algorithm.html: "a flex container in an item isn’t affected" | automated | covered |
| FP-3 | [#overflow-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#overflow-items) | Animation type: discrete. | computed.html: "overflow-items animates discretely, from show to hide" | automated | covered |
| FP-4 | [#overflow-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#overflow-items) | Applies to flex containers, inline-level ones and buttons too, and to nothing else. | algorithm.html: "display: inline-flex with a definite width hides items", "a button that is a flex container hides its items", "display: … isn’t a flex container, so nothing is hidden" (`block`, `inline-block`, `grid`, `flow-root`, `table`); order.html: "a block container hides nothing" | automated | covered |
| FP-5 | [#overflow-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#overflow-items) | `show`: no item is hidden, and `fit-priority` has no effect. | algorithm.html: "overflow-items: show ignores fit-priority"; order.html: "show hides nothing"; changes.html: "overflow-items changes" | automated | covered |
| FP-6 | [#overflow-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#overflow-items) | `hide` in a single-line container: items that don't fit are fit-hidden. | order.html: "items with the same priority go from the end"; and every other file | automated | covered |
| FP-7 | [#overflow-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#overflow-items) | In a multi-line container `hide` has no effect. | algorithm.html: "a multi-line container wraps its items and hides none"; changes.html: "flex-wrap changes and changes back"; order.html: "a multi-line container hides nothing" | automated | covered for candidate items (indicators: Ambiguity 3) |
| FP-8 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | Value: `<integer> \| always \| when-hidden`. Nothing else parses. | parsing.html: "e.style['fit-priority'] = …" (5 set, 7 guards) | automated | covered |
| FP-9 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | Initial: 0. Inherited: no. Computed value: the keyword or integer. | parsing.html: "Property fit-priority has initial value 0", "… does not inherit"; computed.html: "Property fit-priority value …" (5), "the CSS-wide keywords, all, and var()" | automated | covered |
| FP-10 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | Animation type: discrete, between integers too. | computed.html: "fit-priority animates discretely, …" (2), "an animation of fit-priority changes what is hidden" | automated | covered |
| FP-11 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | Derived (CSSOM, CSS Conditional): style rules keep the properties, and `@supports` and `CSS.supports()` know them. | computed.html: "a style rule keeps the properties", "@supports and CSS.supports()" | automated | covered |
| FP-12 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | Applies to flex items, whatever makes them: text, pseudo-elements, children of `display: contents`, and slotted elements. Not to elements without a box. | algorithm.html: "text directly in the container is a candidate item", "a pseudo-element can be an indicator item", "a pseudo-element can be a candidate item", "children of an element with display: contents are items", "slotted elements in a shadow tree’s container are items", "an indicator doesn’t stand for always items" | automated | covered |
| FP-13 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | Items with a lower number are hidden first; negative numbers are allowed. | order.html: "the lowest priority goes first"; algorithm.html: "items go in the order of their priority as the container gets narrower", "large priorities are compared as they are" | automated | covered |
| FP-14 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | Among items with the same number, the last in order-modified document order is hidden first. | algorithm.html: "order breaks ties in order-modified document order", "the end of the document order goes first, also where that is on the left"; order.html: "items with the same priority go from the end", "order decides which item is last" | automated | covered |
| FP-15 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | `always`: the item is never hidden. | order.html: "always is never hidden, even when it overflows"; sizes.html: "always and indicator items that don’t fit overflow, and hidden items don’t" | automated | covered |
| FP-16 | [#fit-priority](https://arronei.github.io/CSS-Additions/fit-priority/spec/#fit-priority) | `when-hidden`: shown only while an item with an integer is hidden, and then not hidden for lack of room. | order.html: "an indicator item is hidden when everything fits"; algorithm.html: "an indicator that is wide" | automated | covered |
| FP-17 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | A set fits if the outer main sizes are no more than the inner main size: margins, borders, and padding of items count, and transforms, offsets, and outlines don't. | sizes.html: "items that fit exactly are shown, and an excess of less than a pixel hides one", "margins on both sides count, and negative ones make room", "min-width and max-width clamp the sizes that are tested", "what doesn’t change an item’s outer size doesn’t count", "percentages"; fit.html: "margins count" | automated | covered |
| FP-18 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | The gaps between the items of the set count, on the main axis only. | fit.html: "gaps count", "only the gaps between items count"; sizes.html: "only the gap on the main axis counts", "a hidden item makes no gap" | automated | covered |
| FP-19 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | The room is the container's inner main size. | fit.html: "padding isn’t room for items"; sizes.html: "the container’s border and padding aren’t room for items", "min-width, max-width, and max-height on the container limit the room", "the container’s scrollbar isn’t room for items" | automated | covered |
| FP-20 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | The test is made "after the flexible lengths of just those items are resolved". | sizes.html: "items shrink to their automatic minimum size before one goes", "a flexible field shrinks to its minimum before buttons with flex-shrink: 0 go", "growing items that fill the line in fractions of a pixel fit", "an inner container shrinks and hides its items before the outer one hides it"; fit.html: "items that can shrink do that first", "an item goes when the others can’t shrink any more" | automated | covered |
| FP-21 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | The hidden items are found before the line is laid out, in every layout, in one pass and with no extra frame. | changes.html: "the items to hide are found in the same layout as the change", "no frame is painted with the old items", and a subtest for each kind of change (20); order.html: "a change of size changes what is hidden"; manual step 1; native demo "Dragging: buttons go one by one, and none is ever cut off" | automated + manual | covered |
| FP-22 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | Steps 1 and 2: if everything but the indicators fits, only the indicators are hidden. | order.html: "nothing is hidden when everything fits", "an indicator item is hidden when everything fits"; algorithm.html: "an indicator that is wide" | automated | covered |
| FP-23 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | Step 2: with no candidate items, nothing but the indicators is hidden. | order.html: "without candidate items the indicator never shows"; algorithm.html: "an indicator doesn’t stand for always items" | automated | covered |
| FP-24 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | Step 3: the indicators are added, once, and their sizes and gaps count from then on. | order.html: "an indicator item takes up room when it shows"; algorithm.html: "items of different sizes with gaps, an indicator, and always, at the widths where the answer changes", "several indicators appear and disappear together" | automated | covered |
| FP-25 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | Step 4: one candidate at least is removed. | algorithm.html: "one item is always removed once an indicator is added" | automated | covered |
| FP-26 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | Steps 4 and 5: candidates are removed one at a time, strictly by rank, until the rest fits. A small item isn't kept or brought back. | algorithm.html: "items of different sizes with gaps, …", "removal goes on when it makes things worse", "an item without a width goes in its turn"; order.html: "a less important item isn’t kept because it is small" | automated | covered |
| FP-27 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | "The visible items are always the most important ones, and making the container narrower never brings an item back." | algorithm.html: "the items that are shown are always the most important ones, and a narrower container brings none back" | automated | covered |
| FP-28 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | The line is laid out with the shown items as its only items. | sizes.html: "the items that are shown grow into the room of the hidden ones"; algorithm.html: "an indicator is laid out at its own place"; paint.html | automated | covered |
| FP-29 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | The main axis can be vertical, or horizontal in any writing mode and direction. | sizes.html: "a column hides items by height", "in vertical writing modes, a row is vertical and a column horizontal"; fit.html: "a column measures heights" | automated | covered |
| FP-30 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | A hidden item takes no space and makes no gap, "as if it weren't in the container": no strut either. | sizes.html: "a hidden item makes no gap", "hidden items don’t count in the cross size", "always and indicator items that don’t fit overflow, and hidden items don’t" | automated | covered |
| FP-31 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | It isn't painted, and nor is anything in it. | paint.html (reftest); native demo "Nothing of a hidden item is painted" | automated | covered |
| FP-32 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | It can't be hit tested, and nor can anything in it, wherever that is. | hidden-boxes.html: "a hidden item and its positioned descendants can’t be hit", "an open popover in a hidden item can’t be hit" | automated | covered |
| FP-33 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | It can't be focused, and nor can anything in it. | hidden-boxes.html: "nothing in a hidden item can be focused with focus()", "the Tab key skips hidden items"; hidden-items.html: "a hidden item has no fragments and can’t be focused" | automated | covered |
| FP-34 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | It isn't exposed to assistive technology. | hidden-boxes.html: "a hidden item isn’t exposed to assistive technology" (testdriver); manual step 4; native demo "A screen reader doesn’t say hidden items" | automated + manual | covered |
| FP-35 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | It has no fragments, so `getClientRects()` returns an empty list. | hidden-boxes.html: "hidden candidate and indicator items have no fragments"; hidden-items.html: "a hidden item has no fragments and can’t be focused" | automated | covered |
| FP-36 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | Its computed `display` and `visibility` don't change. | hidden-boxes.html: "the computed display and visibility of hidden items don’t change"; hidden-items.html: "the computed display of a hidden item doesn’t change" | automated | covered |
| FP-37 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | Counters go on. | hidden-boxes.html: "counters go on in hidden items" | automated | covered |
| FP-38 | [#hidden-items](https://arronei.github.io/CSS-Additions/fit-priority/spec/#hidden-items) | Animations go on. | hidden-boxes.html: "animations go on in an item that is hidden and shown again", "an animation starts and ends in a hidden item" | automated | covered |
| FP-39 | [#focus](https://arronei.github.io/CSS-Additions/fit-priority/spec/#focus) | A candidate that is focused, or has a focused descendant, is treated as `always`. | focus.html: "an item that is focused itself is treated as always", "an item that is focused without a focus ring is treated as always", "focus keeps the item in each of two nested containers", "focus on the container keeps no item", "an item that is focused when overflow-items becomes hide is kept"; hidden-items.html: "an item with focus in it is kept until the focus leaves"; manual step 2; native demo "The button with focus stays while the bar gets narrower" | automated + manual | covered |
| FP-40 | [#focus](https://arronei.github.io/CSS-Additions/fit-priority/spec/#focus) | Shadow-including descendants count, in closed shadow trees too. | focus.html: "focus in a shadow tree in an item keeps the item" | automated | covered |
| FP-41 | [#focus](https://arronei.github.io/CSS-Additions/fit-priority/spec/#focus) | "Until focus leaves it": it can be hidden then. | focus.html: "moving focus to another item changes which one is kept", "an item is kept until its focused descendant is removed" | automated | covered |
| FP-42 | [#focus](https://arronei.github.io/CSS-Additions/fit-priority/spec/#focus) | An indicator with focus in it is treated as `always` too. | focus.html: "a focused indicator is treated as always", "focus in an open menu in the indicator keeps the indicator" | automated | covered for one indicator (one of several: Ambiguity 14) |
| FP-43 | [#focus](https://arronei.github.io/CSS-Additions/fit-priority/spec/#focus) | Treated as `always` has all its effects: the item isn't a candidate, isn't counted, and is part of the min-content size, and an indicator of the max-content size. | focus.html: "a focused item isn’t a candidate, so it doesn’t bring up the indicator", "a focused item counts in the min-content size", "a focused indicator counts in the max-content size"; query.html: "a focused item isn’t counted, because it isn’t hidden" | automated | covered |
| FP-44 | [#intrinsic](https://arronei.github.io/CSS-Additions/fit-priority/spec/#intrinsic) | The max-content main size has every item but the indicators. | intrinsic.html: "the max-content size leaves out the indicator items and their gaps", "an inline-flex container with room around it is as wide as its items without the indicators", "the items that count do so with their own min-content or max-content contributions" | automated | covered |
| FP-45 | [#intrinsic](https://arronei.github.io/CSS-Additions/fit-priority/spec/#intrinsic) | The min-content main size has only the `always` items and the indicators. | intrinsic.html: "the min-content size has only the always items and the indicator items", "the min-content size of a container with only candidate items is 0" | automated | covered (Ambiguity 2) |
| FP-46 | [#intrinsic](https://arronei.github.io/CSS-Additions/fit-priority/spec/#intrinsic) | So a container in a flex or grid container can get narrower than its items, down to its min-content size. | intrinsic.html: "the automatic minimum size of the container has the always items and the indicator items", "a 1fr grid track can be narrower than the items", "the automatic minimum height of a column"; fit.html: "the automatic minimum size of the container doesn’t include items that can be hidden" | automated | covered (columns: Ambiguity 6) |
| FP-47 | [#intrinsic](https://arronei.github.io/CSS-Additions/fit-priority/spec/#intrinsic) | Derived: other containers keep their intrinsic sizes. | intrinsic.html: "the intrinsic sizes of other containers don’t change" | automated | covered |
| FP-48 | [#intrinsic](https://arronei.github.io/CSS-Additions/fit-priority/spec/#intrinsic) | If nothing limits the room, nothing is hidden except the indicators. | sizes.html: "with an indefinite main size only the indicator items are hidden", intrinsic.html: "the automatic height of a column"; sizes.html: "a column whose height is definite without a length"; fit.html: "an indefinite size hides nothing"; intrinsic.html: "items that overflow a container of its max-content size aren’t hidden if nothing limits the room" | automated | covered |
| FP-69 | [#intrinsic](https://arronei.github.io/CSS-Additions/fit-priority/spec/#intrinsic) | If the main size depends on the contents, the room is limited when that size is less than the max-content main size. | intrinsic.html: "… hides items when the available space is less than its max-content size" (6), "a width from the contents that is less than the max-content size limits the room", "a column with height: auto hides items when max-height is less than their height", "fit-state() counts the hidden items of a float" | automated | covered |
| FP-70 | [#algorithm](https://arronei.github.io/CSS-Additions/fit-priority/spec/#algorithm) | "The container keeps the main size it had: it isn't found again from the items that are left." | intrinsic.html: the same subtests check the width or height | automated | covered |
| FP-49 | [#when-hidden](https://arronei.github.io/CSS-Additions/fit-priority/spec/#when-hidden) | Several indicators appear and disappear together. | algorithm.html: "several indicators appear and disappear together" | automated | covered (while one has focus: Ambiguity 14) |
| FP-50 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | `container-type` has a new value, `fit-state`, which combines with the others, but not with `normal`. | parsing.html: "e.style['container-type'] = …" (2 set, 2 guards); computed.html: "Property container-type value 'fit-state'", "container-type: fit-state combines with the other types", "container-type: fit-state doesn’t combine with normal, or with both size types", "fit-state in the container shorthand" | automated | covered (order of the keywords: Ambiguity 8) |
| FP-51 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | It establishes a query container for fit-state queries; other containers don't answer them. | query.html: "only containers with container-type: fit-state answer", "the nearest container is asked, or the nearest with the name" | automated | covered |
| FP-52 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | `fit-state()` has the grammar of `scroll-state()`, and combines with other queries. | query.html: "and, or, and not in the parentheses", "conditions that aren’t in the grammar, and their negations, don’t match", "a serialized fit-state() condition gives the same answer as the original", "fit-state() with size and style queries in one condition" | automated | covered |
| FP-53 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | `hidden-items` is an `<integer>` and a range, and is false in a boolean context when it is 0. | query.html: "comparisons", "a value, and the min- and max- forms", "integers: negative, signed, zero, and calc()", "fit-state(hidden-items) is true unless the number is 0"; hidden-items.html: "fit-state(hidden-items) follows the number of hidden items" | automated | covered |
| FP-54 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | Its value is the number of candidate items that are hidden, so not indicators, and not the items of an inner container. | query.html: "hidden candidate items are counted, and nothing else", "a menu in the top layer lists the hidden items" | automated | covered |
| FP-55 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | It is 0 if the container isn't a flex container with `overflow-items: hide`. | query.html: "the number is 0 when the container can’t hide items", "the number follows changes to the container" | automated | covered |
| FP-56 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | `fit-state` applies no containment. | query.html: "fit-state applies no size, layout, or paint containment", "fit-state applies no style containment" | automated | covered |
| FP-57 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | The state is a snapshot, "updated at the same time as scroll state", and used until the next one. | query.html: "the number is a snapshot, which a change in script doesn’t update at once", "the snapshot is taken when that of scroll state is" (compared with a scroll-state container that changes in the same frame) | automated | covered |
| FP-58 | [#query](https://arronei.github.io/CSS-Additions/fit-priority/spec/#query) | A rule that depends on the number can change the layout. | query.html: "a rule that depends on the number can change what is hidden" | automated | covered |
| FP-59 | [#interaction](https://arronei.github.io/CSS-Additions/fit-priority/spec/#interaction) | `order` only breaks ties, and the items that are shown keep their order. | algorithm.html: "fit-priority comes before order", "the items that are shown keep their order" | automated | covered |
| FP-60 | [#interaction](https://arronei.github.io/CSS-Additions/fit-priority/spec/#interaction) | An item with `visibility: collapse` takes no room and isn't counted. | collapse.html: "a collapsed item takes no room and isn’t counted when everything fits", "a collapsed item isn’t counted beside a hidden one" | automated | partly: needs a browser that collapses flex items, which Chrome 159 doesn't, so both end as PRECONDITION_FAILED there, also with the feature. Which rank a collapsed item has is Ambiguity 4 |
| FP-61 | [#interaction](https://arronei.github.io/CSS-Additions/fit-priority/spec/#interaction) | Absolutely positioned children are never hidden, and take no room. | algorithm.html: "position: … children are never hidden and take no room" (2), "an indicator doesn’t stand for always items"; fit.html: "absolutely positioned children don’t count"; changes.html: "an item becomes absolutely positioned" | automated | covered |
| FP-62 | [#interaction](https://arronei.github.io/CSS-Additions/fit-priority/spec/#interaction) | Auto margins and `justify-content` work on the items that are shown. | sizes.html: "auto margins get the space that is left when the hidden items are gone", "justify-content spreads the items that are shown" | automated | covered |
| FP-63 | [#interaction](https://arronei.github.io/CSS-Additions/fit-priority/spec/#interaction) | If `always` and indicator items don't fit, they overflow. | sizes.html: "always and indicator items that don’t fit overflow, and hidden items don’t" | automated | covered |
| FP-64 | [#interaction](https://arronei.github.io/CSS-Additions/fit-priority/spec/#interaction) | It applies in print as on screen, and `@media print` can turn it off. | manual step 3 | manual | covered by hand: the runner can't print |
| FP-65 | [#intro](https://arronei.github.io/CSS-Additions/fit-priority/spec/#intro) | The introduction and its example. | — | — | n/a (non-normative) |
| FP-66 | [#open](https://arronei.github.io/CSS-Additions/fit-priority/spec/#open) | Open questions and alternatives. | — | — | n/a (non-normative) |
| FP-67 | [#a11y](https://arronei.github.io/CSS-Additions/fit-priority/spec/#a11y) | Accessibility considerations: advice for authors and developer tools. | — | — | n/a (non-normative) |
| FP-68 | [#privacy](https://arronei.github.io/CSS-Additions/fit-priority/spec/#privacy) | Privacy and security considerations. | — | — | n/a (non-normative) |

## Changes to existing subtests (needs owner approval)

No subtest was renamed or removed, and no assertion was changed or loosened.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| order.html: "nothing is hidden when everything fits", "show hides nothing", "a multi-line container hides nothing", "a block container hides nothing" | Checked only that every item is shown. | First `assert_hides_now()`: four 100px items in a 300px container, the last is hidden. Then the same assertion. | Vacuous: every item is shown in a browser without the feature. |
| fit.html: "only the gaps between items count", "items that can shrink do that first", "an indefinite size hides nothing", "absolutely positioned children don’t count" | As above. | As above. | As above. |
| hidden-items.html: "the computed display of a hidden item doesn’t change" | Checked only the computed `display`. | First checks that the item has no client rectangles. | Vacuous: it was `block` without the feature. |
| baseline-passes.json | Listed those 9 as guards. | Lists only values that must stay invalid. | They now fail without the feature. |

## Polyfill expected failures

With the polyfill, 157 of 215 subtests pass. The other 58 are in
[polyfill/expected-failures.json](../polyfill/expected-failures.json). None is a **limit of script**: the script reference model
described below passes all of them. A **polyfill gap** is possible and not done; a **polyfill bug** gives a wrong result.

| Subtests | Label | Why |
| --- | --- | --- |
| parsing.html (13), computed.html (17) | polyfill gap | The properties aren't in CSSOM: `el.style`, `getComputedStyle()`, `CSS.supports()`, style rules, and `animate()` don't know them. |
| algorithm.html: "text directly in the container is a candidate item", the two about pseudo-elements, "children of an element with display: contents are items", "slotted elements in a shadow tree’s container are items"; query.html: "hidden candidate items are counted, and nothing else" (its last case, text) | polyfill gap | It looks only at child elements, and not in shadow trees. |
| changes.html: "the items to hide are found in the same layout as the change", "no frame is painted with the old items"; query.html: "the number is a snapshot, …", "the snapshot is taken when that of scroll state is" | polyfill gap | It waits for the next frame after a change. |
| hidden-items.html: "the computed display of a hidden item doesn’t change"; hidden-boxes.html: the computed style, counters, and animations (4) | polyfill gap | Hidden items get `display: none`. |
| intrinsic.html: "the automatic minimum size of the container …", "the automatic minimum height of a column"; focus.html: "a focused item counts in the min-content size" | polyfill gap | It doesn't change the intrinsic sizes that other containers see. It sets the automatic minimum size to 0. |
| fit.html: "the automatic minimum size of the container doesn’t include items that can be hidden" | polyfill bug | A container whose width comes from its items gets narrower when one is hidden. |
| sizes.html: "the container’s scrollbar isn’t room for items" | polyfill bug | It doesn't take the scrollbar off the container's width. |
| sizes.html: "what doesn’t change an item’s outer size doesn’t count" | polyfill bug | It measures items with their transforms. |
| sizes.html: "in vertical writing modes, a row is vertical and a column horizontal" | polyfill bug | It takes every row for horizontal. |
| sizes.html: "an inner container shrinks and hides its items before the outer one hides it" | polyfill bug | The outer container is laid out while the inner one still has its automatic minimum size. |
| query.html: "conditions that aren’t in the grammar, and their negations, don’t match" | polyfill bug | It passes conditions on to `style()`, which accepts more. |
| query.html: "the nearest container is asked, or the nearest with the name", "only containers with container-type: fit-state answer" | polyfill bug | Every element inherits the number, whether it is a fit-state container or not, and a container that loses the type keeps it. |
| collapse.html (2) | needs another feature | Chrome 159 doesn't collapse flex items with `visibility: collapse`, so the precondition fails. |

## Mutation check

The polyfill fails too many subtests to be mutated, so the tests were run against a reference model in script, kept
out of the repository.

It follows the spec, and covers what the polyfill leaves out: CSSOM, intrinsic sizes, anonymous items,
pseudo-elements, collapsed items, computed styles, and the snapshot. It passes all 215 subtests in Chrome 159. Each of
these 61 wrong variants of it fails at least one:

- **Rank:** the highest number first; numbers clamped to 8 bits; the first of equal items first; ties by document order without `order`, or by place on the line; `order` before `fit-priority`;
  smaller items brought back into the room that is left; `overflow-items` inherited.
- **Indicators:** always shown; added after the others were chosen; shown when only `always` items overflow; hidden again when they don't fit; no candidate
  removed when an indicator with a negative margin makes everything fit.
- **What fits:** no gaps; the gaps of hidden items too; the gap of the other axis; no margins; negative margins as 0; sizes before flexing; rectangles with
  transforms; "less than" instead of "no more than"; the excess rounded down to whole pixels; sums of rounded sizes with no tolerance; the container's padding, or its scrollbar, as room; the container's `width` without its `min-width` and `max-width`;
  items without a width never hidden; every row
  horizontal; multi-line containers, and containers that aren't flex containers, hide items too; no anonymous items; no pseudo-elements.
- **Hidden items:** `display: none`; `visibility: hidden` that keeps the room; a strut; a computed `visibility: hidden`; only not drawn, but still focusable and exposed;
  fixed descendants, or popovers, that can still be hit.
- **Focus:** ignored; only the item itself; not in shadow trees; not for indicators; only while `:focus-visible` matches; a focused item kept but still a candidate.
- **Intrinsic sizes:** max-content with the indicators, or without a focused one; min-content with every item; min-content without the indicators; nothing hidden if the size depends on the contents; items hidden if they overflow though nothing limits the room; the size found again from the items that are left.
- **Query:** indicators counted; 1 for a container that overflows; unknown instead of 0 where nothing can be hidden; a query without a container false instead of unknown;
  layout and style containment, or style containment alone; updated at once; updated two frames late.
- **Time:** the items chosen a frame after the change.

One more variant, in which a collapsed item is never the one that goes, passes everything: the spec doesn't settle it (Ambiguity 4).

## Ambiguities and possible problems in the spec

The tests don't assert what the spec leaves open here, except where a row above says how. 2 to 5 matter most to an implementation.

1. **#algorithm, sizes that depend on the contents.**

   Settled by the author (2026-12-24): items are hidden whenever the room is limited, also in a `float`, an
   `inline-flex` or absolutely positioned container, with `width: fit-content`, and in a column with `height: auto`
   and a `max-height`.

   The spec said "definite inner main size" before, which left these out. #intrinsic now says what limits the room,
   and #algorithm that the container keeps its size when items are hidden.
2. **#intrinsic, min-content larger than max-content.** The indicators are in the min-content size and not in the max-content size, so with one `always` item of 60px, one
   candidate of 10px, and an indicator of 40px they are 100px and 70px. The first could be capped at the second. With no candidate items the indicators never show, and could be left
   out of both.
3. **#overflow-items, multi-line containers and `when-hidden`.** "In a multi-line container the value has no effect" says that an indicator shows like any item, and "shown
   only while at least one item … is fit-hidden" says that it doesn't.
4. **#interaction, `visibility: collapse`.** A collapsed candidate is in *shown* and has a rank, so step 4 can remove
   it.

   That frees no room, but it is the "one candidate item", so if everything fits then, "More" appears with nothing
   behind it, and the count is 0. A collapsed item could be left out of the candidates.

   It isn't said either whether it leaves its strut and is left out of the gaps, as in css-flexbox-1.
5. **#focus, slotted elements.** "Shadow-including descendants" don't include elements slotted into the item: an item in a shadow tree that holds a `slot` isn't kept when a
   slotted button has focus. Flat tree descendants are probably meant. For indicators the text says only "descendants". A frame with focus inside isn't mentioned.
6. **#intrinsic, columns.** Browsers use the same height for `min-content` and `max-content`. Read with css-flexbox-1, where the content size suggestion of a column item is
   its min-content main size, the sentence makes a column container in a column shrink below its items, and the test follows it.
7. **#hidden-items, other interfaces.** The box is in the box tree and has no fragments. That doesn't settle `checkVisibility()`, `innerText`, `offsetParent`, find-in-page, scrolling to a hidden
   item, IntersectionObserver, or whether `getComputedStyle().width` is a used value.
8. **#query, the order of the keywords.** "It can be combined with the other values" doesn't say where `fit-state` goes in a serialized value. One subtest from before
   this work expects it last (`inline-size fit-state`).
9. **#hidden-items, top layer.** "Nor can anything inside it" covers an open popover or modal dialog in the item, and the test follows that for hit testing. The popover stays
   open, though, and a modal dialog that isn't shown would still make the page inert.
10. **#query, the first snapshot.** The number before a container's first snapshot isn't given. css-conditional-5 has the same gap for scroll state.
11. **#query, rules that go back and forth.** "Without a cycle" holds within a frame. A rule that makes the items smaller when one is hidden can alternate from frame to frame.
12. **#algorithm, rounding.** Three items that share 100px can add up to a little more in an engine's units. The tests expect them to fit, and an excess of half a pixel not to.
13. **#hidden-items, the cross axis.** #intrinsic covers main sizes only. Whether an item that can be hidden counts in the intrinsic cross size of a column isn't said.
14. **#focus against #when-hidden.** With several indicators and room for everything, one that has focus is "treated as `always`", so by #focus it stays alone. #when-hidden,
    which isn't normative, says that indicators "appear and disappear together". No test covers it.
15. **#algorithm, "making the container narrower never brings an item back".** That holds for items whose sizes don't depend on the container. An item with
    `width: 120%; margin-left: -100px` fits only in 500px or less, and a `fit-state()` rule can bring an item back too.
16. **#query, when the snapshot is taken.** css-conditional-5 names steps to run after layout, and HTML's rendering steps don't call them yet. The test compares with scroll state.
