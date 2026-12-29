# Selection behavior: requirements and tests

Every testable requirement in the [CSS Selection Behavior
spec](https://arronei.github.io/CSS-Additions/selection/spec/), section by section, with the subtests that check it:
the property definition, the rules the spec states as plain declaratives (where an end goes, what is skipped, what a
selection holds), and the few "should" and "may" statements.

"(derived)" marks a subtest that follows from a sentence of the spec rather than restating one.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real mouse and key input, the clipboard, and accessible roles and names, through testdriver.js)
- **reftest** (a screenshot compared with a reference)
- **manual** (a person, with [selection-copy-manual.html](selection-copy-manual.html), sections 1–12)

The [native demo](../demo/) repeats the main checks in the page, and asks for a real gesture where it needs one.

Summary: 90 requirements.

- **75 covered**
- **6 partly**
- **1 proxy** (`window.find()` stands in for closing find-in-page)
- **no gaps**
- **4 untestable automatically** (touch handles, the browser's own commands, spelling suggestions, and what assistive
  technology is told; each has a manual section)
- **4 n/a** (two that leave the choice to the user agent, the absence of an exposure, and the open issues)

170 automated subtests in 26 files, 4 of them reftests. 7 pass without the feature: the invalid values in
[baseline-passes.json](baseline-passes.json), which are deliberate guards.

Before this work there were 41 subtests in 6 files, and 12 passed without the feature.

Every subtest that asserts that something is unchanged, or has no effect, first proves in the same subtest that this
browser does `atomic` or `skip`, so it fails without the feature.

File names drop the `selection-` prefix: **holds** is `holds-script.html`, **keyboard** `atomic-keyboard.html`,
**pointer** `atomic-pointer.html`, **geometry** `atomic-geometry.html`, **words** `atomic-words.html`, **editing**
`atomic-editing.html`, **typing** `atomic-typing.html`, **skip-ends** `skip-pointer-ends.html`, **skip-keys**
`skip-keyboard.html`, **find** `find.tentative.html`, **clipboard** `clipboard.https.html`, and the others are the file
of that name. **highlight-…** are the reftests.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| SEL-1 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Value: `individual \| atomic \| skip`, one keyword; anything else is invalid; the CSS-wide keywords are valid. | parsing: "e.style['selection'] = … should set the property value" (4), "… should not set the property value" (7, guards), "the CSS-wide keywords are valid", "the values belong to selection, not to user-select" | automated | covered |
| SEL-2 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Initial value `individual`. | parsing: "Property selection has initial value individual" | automated | covered |
| SEL-3 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Applies to all elements. | parsing: "the computed value is the specified keyword on every element"; holds: "skip applies to table cells, rows, list items, and boxes of every display type", "atomic applies to an inline-block, a block, and display: contents", "skip applies to SVG text", "atomic applies to a button" | automated | covered |
| SEL-4 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Not inherited. | parsing: "Property selection does not inherit"; holds: "a selection anchored in one paragraph of a skipped element holds its other paragraphs" | automated | covered |
| SEL-5 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Computed value: the specified keyword. | parsing: "Property selection value …" (3), "the computed value is the specified keyword on every element" | automated | covered |
| SEL-6 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Animation type: discrete. | animation: "selection animates discretely from … to …" (3), "what a selection holds follows an animated value" | automated | covered |
| SEL-7 | [#valdef-selection-individual](https://arronei.github.io/CSS-Additions/selection/spec/#valdef-selection-individual) | `individual` adds no constraint: a selection can hold any part of the element. | holds: "what a selection holds follows a change to the property while the selection exists"; native demo (unchanged) | automated | covered |
| SEL-8 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Each value describes the element and everything in it, in the flat tree. | shadow: "a drag over a skipped shadow host leaves out its shadow tree and slotted content", "a double-click in an atomic host with an atomic element in its shadow tree selects the whole host"; "a skipped element around a slot covers the slotted text", "an atomic element around a slot makes the slotted text a unit"; clipboard: "copying over a shadow tree leaves out a skipped element in it" | testdriver | covered |
| SEL-9 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Affects selections made by the user and by script. | holds, atomic-script, skip-script (script); the testdriver files (user) | automated + testdriver | covered |
| SEL-10 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Doesn't change the DOM or the box tree. | unaffected: "selection: atomic doesn't change the DOM or the layout", "selection: skip …"; holds: "a skipped element leaves the selection with one range, and the DOM unchanged" | automated | covered |
| SEL-11 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Doesn't change focus. | unaffected: "controls in an element with selection: atomic are focused and clicked as usual", "… skip …" | testdriver | covered |
| SEL-12 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Doesn't change find-in-page. | find: "a match inside a unit is found …", "a match that starts in a skipped element is found …"; manual 5 | automated (tentative) + manual | partly: finding is checked with window.find(); the browser's own find UI by hand |
| SEL-13 | [#property](https://arronei.github.io/CSS-Additions/selection/spec/#property) | Doesn't change the accessibility tree. | unaffected: "selection: atomic doesn't change roles or accessible names", "selection: skip …" | testdriver | covered |
| SEL-14 | [#terms](https://arronei.github.io/CSS-Additions/selection/spec/#terms) | An atomic unit is an `atomic` element that isn't an editing host, an `input`, or a `textarea`, and isn't in another unit: the outermost one. | atomic-script: "a nested atomic element is part of the outermost unit"; holds: "the outermost of several nested atomic elements is the unit"; geometry: "the ends go to the edges of the outermost unit"; shadow: "a double-click in an atomic host …" | automated + testdriver | covered |
| SEL-15 | [#terms](https://arronei.github.io/CSS-Additions/selection/spec/#terms) | The anchor is the end where the selection started, and the focus the end that moves; script gives both. | skip-script: "a selection anchored after a skipped element leaves it out"; holds: "an element is skipped by where the anchor is, not by where the focus is" | automated | covered |
| SEL-16 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | An end the user puts inside a unit with a pointer goes just before or just after it, whichever is nearer: the focus of a drag, forwards and backwards. | pointer: "a drag that ends in a unit holds it whole or not at all, by the nearer edge"; geometry: "a drag backwards into a unit …", "during a drag, the selection takes the unit when the pointer passes its middle" | testdriver | covered |
| SEL-17 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | … the anchor of a drag. | pointer: "a drag that starts in a unit starts at its nearer edge" | testdriver | covered |
| SEL-18 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | … the focus put by Shift and a click. | geometry: "extending a selection with Shift and a click in a unit …" | testdriver | covered |
| SEL-19 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | … by touch. | manual 4 | manual | untestable automatically: testdriver has no selection handles |
| SEL-20 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | For a unit on one line, nearer is by which half of its box the point is in, in the inline direction of the text around the unit. | pointer (all drags); geometry: "the nearer edge is by the half of the unit's box, not by the number of characters", "the nearer edge counts the unit's padding …", "in right-to-left text, …", "in vertical text, …", "the first half of a unit is by the direction of the text around it, …", "the halves of a unit meet at the middle of its box" | testdriver | covered |
| SEL-21 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | So a selection the user makes holds a unit whole or not at all, also a unit on several lines or a block. | geometry: "a drag that ends in a unit on more than one line …", "a drag that ends in a block unit …", "a drag that stays inside a unit …" | testdriver | covered (which edge is the spec's open issue #issue-lines, so either passes) |
| SEL-22 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | Extending by character moves over a unit in one step. | keyboard: "extending a selection by character moves over a unit in one step"; editing: "in an editing host, extending by character …" | testdriver | covered |
| SEL-23 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | Moving by character moves over a unit in one step. | keyboard: "in an editing host, the caret moves over a unit in one step"; manual 7 (caret browsing) | testdriver + manual | covered |
| SEL-24 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | Moving or extending by word treats a unit as one word. | words: "extending a selection by word takes a unit as one word", "… with spaces in it as one word"; editing: "in an editing host, moving by word treats a unit as one word" | testdriver | covered |
| SEL-77 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | Moving by line puts an end that would be inside a unit at its nearer edge. | editing: "in an editing host, moving by line into a unit puts the caret at its nearer edge" | testdriver | covered |
| SEL-25 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | A click in a unit collapses the selection just before or just after it. | pointer: "a click in a unit collapses the selection at its nearer edge"; geometry (5 click cases); editing: "in an editing host, a click in a unit puts the caret at its nearer edge" | testdriver | covered |
| SEL-26 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | There is a word boundary just before and just after every unit. | words: "moving by word stops at each edge of a unit that touches other text", "a double-click selects a unit, or the text that touches it, but never both"; pointer: "a double-click on a word that touches a unit doesn't select the unit" | testdriver | covered |
| SEL-27 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | A double-click in a unit selects the unit and only the unit. | pointer: "a double-click in a unit selects the unit"; words: "a double-click selects a unit, …", "dragging after a double-click takes a whole unit" (derived) | testdriver | covered |
| SEL-28 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | A triple-click selects the paragraph, as today. | words: "a triple-click in a unit selects the paragraph", "a triple-click on a paragraph doesn't take the block unit after it" (derived) | testdriver | covered |
| SEL-29 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | The Selection API and Range are unchanged: script can put ends inside a unit, and they stay there. | atomic-script: "a selection that script ends inside a unit holds the whole unit, and keeps its range"; holds: "the range and ends of a selection that script ends inside a unit stay where script put them", "a collapsed selection that script puts inside a unit stays there and holds nothing", "extend() and addRange() …" | automated | covered |
| SEL-78 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | `modify()` moves an end as the keyboard does. | words: "modify() moves over a unit in one step, as the keyboard does" | automated | covered |
| SEL-30 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | In a unit, an element with `skip` is left out of it, and a selection the user makes can't start in it. | atomic-script: "a skipped element inside a unit is left out of it"; holds: "a skipped element inside a unit is left out of the whole unit, unless script anchors the selection in it"; skip-ends: "a drag that starts in a skipped element inside a unit starts outside the unit"; clipboard: "copying leaves out a skipped button …"; highlight-skip | automated + testdriver + reftest | covered |
| SEL-79 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | In editable content, a `skip` element in a unit isn't left out of it. | skip-editing: "in an editing host, an element with selection: skip in a unit is part of the unit" | automated | covered |
| SEL-80 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | An editing host in a unit works as usual, and the unit has no effect on a selection anchored in it. An `input` or `textarea` in a unit has a selection of its own. | editing: "an editing host or an input in a unit works as usual" | testdriver | covered |
| SEL-31 | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) | `atomic` on a replaced element has no effect. | geometry: "atomic on an image has no effect" | testdriver | covered |
| SEL-32 | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) | In an editing host, the caret stays out of a unit and moves over it in one step. | keyboard: "in an editing host, the caret moves over a unit in one step"; editing: "… a click in a unit puts the caret at its nearer edge" | testdriver | covered |
| SEL-33 | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) | Backspace just after, or Delete just before, a unit should delete the whole unit. | keyboard: "in an editing host, Backspace just after a unit deletes the whole unit"; editing: "… Delete just before a unit …", "… Backspace just after a unit with elements in it …" | testdriver | covered (a "should") |
| SEL-81 | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) | Text typed or pasted just before or just after a unit goes outside it. | typing: "text typed beside a unit goes outside the unit"; manual 12 | testdriver + manual | partly: pasting is by hand, because a page can't paste |
| SEL-82 | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) | Deleting, cutting, typing over, or pasting over a selection removes the whole of each unit that its range holds part of. | typing: "in an editing host, Backspace …", "… Delete …", "… typing over a selection that script ended inside a unit removes the whole unit", "… that ends just before a unit leaves the unit"; clipboard: "cutting in an editing host …"; manual 12 | testdriver + manual | partly: pasting over a selection is by hand, because a page can't paste |
| SEL-34 | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) | `atomic` has no effect on an editing host itself. | atomic-script: "atomic has no effect on an editing host"; editing: "atomic on an editing host doesn't keep the caret out of it" (true and plaintext-only) | automated + testdriver | covered |
| SEL-83 | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) | An `atomic` element in an editing host is a unit, whatever the value on the host is. | editing: "a unit in an editing host that has selection: atomic itself is still a unit" | testdriver | covered |
| SEL-35 | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) | `atomic` has no effect on an `input` or a `textarea`. | editing: "atomic has no effect on a text input or a textarea" | testdriver | covered |
| SEL-36 | [#atomic-vs-all](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-vs-all) | A drag passes over a unit as over a letter, and doesn't jump at its near edge as `user-select: all` does. | geometry: "during a drag, the selection takes the unit when the pointer passes its middle" | testdriver | covered |
| SEL-37 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | Skipped if `skip` and the anchor isn't in the element, from either side. | skip-script: "a selection anchored before …", "… after a skipped element leaves it out"; holds: "an element is skipped by where the anchor is, not by where the focus is"; skip-pointer: "a drag over a skipped element leaves it out"; skip-ends: "a drag that starts on the text just after a skipped element, and goes back over it, leaves it out" | automated + testdriver | covered |
| SEL-38 | [#terms](https://arronei.github.io/CSS-Additions/selection/spec/#terms) | "In it" is the element itself or a descendant in the flat tree. | shadow: "a drag that starts in the shadow tree of a skipped host holds what it selects", "a skipped element around a slot …"; holds: "an element is skipped by where the anchor is …" (the element itself as the anchor's node) | testdriver + automated | covered |
| SEL-39 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | Not skipped if it is an editing host or inside one. | skip-editing: "a selection from outside leaves out a skipped element, but not an editing host or an element in one", "… contenteditable=\"false\" element inside an editing host", "… in design mode"; skip-script: "skip has no effect in an editing host"; highlight-skip | automated + reftest | covered |
| SEL-40 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | The element and everything in it are left out. | holds: "an atomic unit inside a skipped element is left out with the element"; skip-editing: "a skipped element that has an editing host in it is left out with the host" | automated | covered |
| SEL-41 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | Each element is tested on its own: a selection started in an aside still skips a figure in it. | skip-script: "a selection anchored in a skipped element holds it", "… nested skipped element holds both …"; skip-ends: "a drag that starts in a skipped element still skips another inside it"; highlight-skip-anchored | automated + testdriver + reftest | covered |
| SEL-84 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | A `button`, an `input`, a `select`, or a `textarea` can be skipped like any other element. | clipboard: "copying leaves out skipped form controls" | testdriver | covered |
| SEL-42 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | A focus the user moves into a skipped element goes just before or just after it, whichever is nearer. | skip-pointer: "a drag from outside that ends in a skipped element puts the focus at its edge"; skip-ends: "a drag that ends in either half …", "a drag backwards that ends …", "… inside another puts the focus outside both", "extending a selection with Shift and a click …" | testdriver | covered |
| SEL-43 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | Extending by character or by word goes past a skipped element as if it weren't rendered: one step takes what comes after it. | skip-keys: "extending by character moves over a skipped element in one step …", "extending by word …", "extending by character from one paragraph to the next …" | testdriver | covered |
| SEL-85 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | Extending by line puts a focus that would be inside a skipped element at its nearer edge. | skip-keys: "extending by line into a skipped element puts the focus at its nearer edge" | testdriver | covered |
| SEL-86 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | The anchor of a selection a person makes is in a `skip` element only if they started it there, also when the browser picks the start. | skip-ends: "a triple-click on a paragraph that starts with a skipped element …", "a drag that starts on the text just after a skipped element …"; select-all | testdriver | covered |
| SEL-87 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | There is a word boundary just before and just after a `skip` element, and a triple-click in it selects the part of the paragraph in it. | skip-ends: "a double-click selects a word, or the skipped element that touches it, but never both", "a triple-click in a skipped element selects the element's text" | testdriver | covered |
| SEL-44 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | A selection that starts in the element, by a click, drag, double-click, or script, holds its content. | skip-pointer: "a drag inside a skipped element selects it", "… while another selection holds it in its range"; skip-ends: "a selection can start with a click in a skipped element", "a double-click in a skipped element selects a word in it"; skip-script; find | testdriver + automated | covered |
| SEL-45 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | It can extend out of the element. | skip-ends: "a drag that starts in a skipped element can extend out of it"; skip-keys: "a selection that starts in a skipped element extends through it and out of it by character" | testdriver | covered |
| SEL-46 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | Select All selects the document's contents and skips every skipped element. | select-all: "the Select All shortcut leaves out every skipped element, also the first and last on the page", "the selectAll command …"; skip-script: "selecting all the contents of an ancestor …" | testdriver + automated | covered |
| SEL-47 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | In an editing host, Select All selects the host's contents. | select-all: "Select All in an editing host selects all of the host's contents" | testdriver | covered |
| SEL-48 | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) | The user agent may let the user ignore the property. | — | — | n/a (a "may") |
| SEL-49 | [#skip-editing](https://arronei.github.io/CSS-Additions/selection/spec/#skip-editing) | `skip` has no effect in an editing host or inside one, for the keyboard, a drag, copying, and deleting. | skip-editing: "in an editing host, the keyboard goes through an element with selection: skip", "… a drag can end inside …"; clipboard: "cutting in an editing host …" | testdriver | covered |
| SEL-50 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | Step 1: the content in the range. | holds, atomic-script, skip-script (every subtest) | automated | covered |
| SEL-51 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | Step 2: plus the whole of each unit that the range holds part of. | holds: "a selection that script starts or ends inside a unit …", "a selection holds a unit if its range holds any of it …", "a selection from inside one unit to inside another …"; atomic-script | automated | covered |
| SEL-88 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | A range holds part of a unit if it holds a rendered character or a replaced element in it. A collapsed selection holds nothing. | holds: "a range that holds only an image of a unit holds the whole unit", "… not if its range only touches it …", "a collapsed selection …"; words: "a range that ends at the start of a block unit doesn't hold it" | automated | covered |
| SEL-90 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | Whether the content of a shadow tree between the ends is in the range is up to the user agent. | — | — | n/a (up to the user agent; clipboard: "copying over a shadow tree …" accepts either) |
| SEL-52 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | Step 3: less each skipped element, after step 2. | holds: "an atomic unit inside a skipped element …"; skip-script | automated | covered |
| SEL-53 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | Step 4: less what `user-select` leaves out. | user-select: "user-select: none content in a unit is left out when it would be left out of any selection" | automated | covered |
| SEL-54 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | The range doesn't change: getRangeAt(), anchorNode, focusNode, containsNode(), and one range. | skip-script: "the range is unchanged …"; holds: "the range and ends …", "a skipped element leaves the selection with one range …" | automated | covered |
| SEL-55 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | Painting: selected content has the `::selection` styles, and content left out is painted as unselected. | highlight-skip, highlight-skip-anchored, highlight-atomic (a unit that script ends a selection inside); manual 1–3 | reftest + manual | covered |
| SEL-56 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | … including the tint over a selected image. | highlight-image; manual 1 | reftest + manual | covered |
| SEL-57 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | Copy, in every format, is made from the selected content. | clipboard: "copying over skipped elements leaves them out of the text and the HTML", "copying code …", "copying a selection that script ended inside a unit …", "copying leaves out a skipped button in a unit and a skipped image", "copying a selection that starts in a skipped element …", "copying over a shadow tree …"; manual 1–3 | testdriver + manual | covered |
| SEL-58 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | … cut. | clipboard: "cutting in an editing host puts the whole unit, and content with selection: skip, on the clipboard" | testdriver | covered |
| SEL-59 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | … the data of a drag. | clipboard: "dragging the selection carries the selected content, as text and as HTML"; manual 11 | testdriver + manual | covered |
| SEL-60 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | As if the content left out weren't rendered: a skipped block leaves a paragraph break, not a blank line of its own. | clipboard: "a skipped block between two paragraphs leaves only a paragraph break in the copy" | testdriver | covered |
| SEL-89 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | … and a skipped phrase between two spaces leaves one space. | holds: "a skipped phrase between two spaces leaves one space" | automated | covered |
| SEL-61 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | `toString()` returns the text of the selected content, and a copy listener gets what the user would have copied. | every script subtest; clipboard (the copy event's listener) | automated + testdriver | covered |
| SEL-62 | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) | Sharing, searching, translating, looking up, and reading aloud use the selected content. | manual 9 | manual | untestable automatically: browser commands a page can't run or read |
| SEL-63 | [#holds-compat](https://arronei.github.io/CSS-Additions/selection/spec/#holds-compat) | The Range stringifier has everything in the range. | skip-script: "the range is unchanged …"; holds: "the range and ends …", "extend() and addRange() …" | automated | covered |
| SEL-64 | [#holds-ua](https://arronei.github.io/CSS-Additions/selection/spec/#holds-ua) | Find-in-page and text fragments: text in a unit or a skipped element is found and highlighted as today, also part of a unit. | find (found); manual 5, 6 | automated (tentative) + manual | partly: how a match is highlighted is by eye |
| SEL-65 | [#holds-ua](https://arronei.github.io/CSS-Additions/selection/spec/#holds-ua) | A match that becomes the selection follows #holds, and its anchor is where the match starts. | find: the three subtests; manual 5 | automated (tentative) + manual | proxy: window.find() stands in for closing find-in-page |
| SEL-66 | [#holds-ua](https://arronei.github.io/CSS-Additions/selection/spec/#holds-ua) | Spelling and grammar: should not offer to replace part of a unit. | manual 8 | manual | untestable automatically: suggestions aren't exposed to script |
| SEL-67 | [#user-select](https://arronei.github.io/CSS-Additions/selection/spec/#user-select) | Neither property changes the other's value. | user-select: "neither user-select nor selection changes the other's value" | automated | covered |
| SEL-68 | [#user-select](https://arronei.github.io/CSS-Additions/selection/spec/#user-select) | `skip` with `none`, `all`, `contain`, or `text`: left out of a selection from outside. | user-select: "a selection from outside leaves out selection: skip with user-select: …" (4) | automated | partly: that a selection started in a `contain` island stays there is CSS UI's, and Chromium, which runs these tests, has no `contain` |
| SEL-69 | [#user-select](https://arronei.github.io/CSS-Additions/selection/spec/#user-select) | `none` with `atomic`: held whole or not at all. | user-select: "a unit with user-select: none is left out or held whole, never in part" | automated | covered |
| SEL-70 | [#user-select](https://arronei.github.io/CSS-Additions/selection/spec/#user-select) | `all` with `atomic`: atomic adds nothing. A drag into either half selects the whole element. Chromium's own `user-select: all` selects only part of it when a drag ends in the second half, so this fails there until that is fixed too. | geometry: "atomic adds nothing to user-select: all" | testdriver | covered |
| SEL-71 | [#a11y](https://arronei.github.io/CSS-Additions/selection/spec/#a11y) | Nothing is hidden from assistive technology. | unaffected (roles and names); manual 10 | testdriver + manual | covered |
| SEL-72 | [#a11y](https://arronei.github.io/CSS-Additions/selection/spec/#a11y) | Assistive technology reports the selected content as the selection. | manual 10 | manual | untestable automatically: testdriver can't read the selection in the accessibility tree |
| SEL-73 | [#a11y](https://arronei.github.io/CSS-Additions/selection/spec/#a11y) | Caret browsing: the caret can go inside a skipped element, and not inside a unit. | skip-ends: "a selection can start with a click in a skipped element" (derived); manual 7 | testdriver + manual | partly: caret browsing itself by hand |
| SEL-74 | [#security](https://arronei.github.io/CSS-Additions/selection/spec/#security) | The property affects only selections in its own document. | documents: "the property on an iframe element has no effect on selections in its document" | testdriver | covered |
| SEL-75 | [#privacy](https://arronei.github.io/CSS-Additions/selection/spec/#privacy) | The property exposes nothing. | — | — | n/a (the absence of an exposure) |
| SEL-76 | [#open-issues](https://arronei.github.io/CSS-Additions/selection/spec/#open-issues) | Generated content (#issue-pseudo), more than one line (#issue-lines), editing around skipped content (#issue-editing). | — | — | n/a (open issues; nothing is asserted beyond "whole or not at all") |

## Changes to existing subtests (stricter only)

No existing subtest was renamed or removed, and no assertion was loosened. These five passed in a browser without the
feature, so they proved nothing there. Each now proves first that the feature is active; the old assertions are as they
were.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| atomic-script: "atomic has no effect on an editing host" | Asserted only that part of the host can be selected | Asserts first that a selection that ends in a unit holds all of it. It is a `promise_test` now, because that check waits for a frame | Vacuous on stock |
| skip-script: "the range is unchanged: only what the selection holds leaves the element out" | Asserted only the range | Asserts first that the selection leaves the aside out | Vacuous on stock |
| skip-script: "a selection anchored in a nested skipped element holds both skipped elements" | Asserted only that both are held | Asserts first that a selection from outside leaves the aside out | Vacuous on stock |
| skip-script: "skip has no effect in an editing host" | Asserted only that the text is held | The same precondition | Vacuous on stock |
| skip-pointer: "a drag inside a skipped element selects it" | Asserted only the drag | Asserts first that a selection from outside leaves the caption out | Vacuous on stock |

The [manual page](selection-copy-manual.html) keeps its three sections and their expected text. It now checks by script
that the browser does what each section needs, disables the section if not, and has nine more sections with Pass and
Fail buttons.

## Expected failures with the polyfill

70 of the 170 subtests fail with the polyfill, listed in
[polyfill/expected-failures.json](../polyfill/expected-failures.json). None is a limit of script: the
[reference model](support/reference-model.js) is a script and passes them all but one, whose failure is a shortcut of the
model's own (below).

| Label | Subtests | Why |
| --- | --- | --- |
| Polyfill gap: a unit that script ends a selection in (23) | atomic-script (3); holds: the first, "… range holds any of it …", "… from inside one unit …", "the range and ends …", "a collapsed selection …", "extend() and addRange() …", "… follows a change to the property …", "an atomic unit inside a skipped element …", "a skipped element inside a unit …", "the outermost …", "atomic applies to an inline-block …", "atomic applies to a button", "… only an image of a unit …"; words: "a range that ends at the start of a block unit …"; typing: "… Backspace over …", "… Delete over …", "… typing over a selection that script ended inside a unit …"; clipboard: "… script ended inside a unit …", "dragging the selection …"; highlight-atomic | It moves the end to the nearer edge at the next `selectionchange`, where the spec keeps the range and holds the whole unit |
| Polyfill gap: the CSSOM (17) | parsing (12), animation (4), user-select: "neither user-select nor selection …" | The value is in a custom property, so `selection` isn't in `CSS.supports()`, `style`, computed styles, or animations |
| Polyfill gap: `user-select: none` with a unit (1) | user-select: "a unit with user-select: none …" | Its precondition, a unit that script ends a selection in |
| Polyfill gap: late marks (2) | skip-script: "a selection anchored in a skipped element holds it", "… nested skipped element …" | `toString()` straight after script makes a selection reads the marks of the last one |
| Polyfill gap: shadow trees (5) | shadow: "a drag that starts in the shadow tree …", "a double-click in an atomic unit …", "… around a slot …" (2); clipboard: "copying over a shadow tree …" | It reads no style sheets in shadow roots and looks for no ancestors past them |
| Polyfill gap: `user-select: none` isn't "not rendered" (5) | clipboard: "a skipped block between two paragraphs …", "copying leaves out skipped form controls"; skip-editing: "a skipped element that has an editing host in it …"; holds: "… the DOM unchanged", "a skipped phrase between two spaces …" | The mark, an attribute, leaves an extra blank line or space, doesn't reach an editing host or the text of a `textarea`, and shows in the DOM |
| Polyfill gap: typing (1) | typing: "text typed beside a unit goes outside the unit" | It leaves typing to the browser, which types into the unit |
| Polyfill gap: lines and `modify()` (3) | editing: "… moving by line …"; skip-keys: "extending by line …"; words: "modify() …" | It takes every key as a move by character or word, and `modify()` as a pointer |
| Polyfill bug: the nearer edge (4) | geometry: "… not by the number of characters", "… counts the unit's padding …", "… by the direction of the text around it …", "the halves of a unit meet …" | It halves the text, not the box |
| Polyfill bug: words and steps (5) | words: "moving by word stops at each edge …", "a double-click selects a unit, or the text that touches it …"; skip-keys: "extending by character moves over …", "extending by word …"; skip-ends: "a double-click selects a word, or the skipped element …" | It has no word boundary at the edge of a unit or a skipped element, a step over a skipped element takes a press of its own, and a step back by word over one puts the focus back where it was |
| Polyfill bug: the ends of a selection (4) | skip-ends: "a drag that starts on the text just after a skipped element …", "extending a selection with Shift and a click …", "a triple-click in a skipped element …"; geometry: "a drag that stays inside a unit …" | The browser's caret can be in the element when the press isn't, a Shift press in a skipped element drops the selection, the browser ends a triple-click at the mark, and moving an end out of a unit in the middle of a drag ends the drag |

## Questions settled in the spec

The contradictions and gaps found while writing and reviewing the tests, and what the spec now says.

| Question | The spec says | Section |
| --- | --- | --- |
| Which form controls do the values apply to? | `atomic` has no effect on an `input` or a `textarea`. `skip` applies to every control | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing), [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) |
| Where does a selection start when the browser picks the point? | Outside every skipped element that the person didn't start in | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) |
| What does deleting, cutting, typing over, or pasting over part of a unit remove? | The whole unit | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) |
| Can a person edit an editing host, or an `input`, inside a unit? | Yes, as usual | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) |
| Is an `atomic` element in an editing host that is `atomic` itself a unit? | Yes. The value on the host has no effect | [#terms](https://arronei.github.io/CSS-Additions/selection/spec/#terms) |
| Is a `skip` element in a unit in an editing host left out? | No. `skip` has no effect in an editing host | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) |
| Flat tree or shadow-including tree? | The flat tree, everywhere | [#terms](https://arronei.github.io/CSS-Additions/selection/spec/#terms) |
| Whose inline direction decides which half comes first? | That of the text around the unit | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) |
| Where does moving by line put an end? | At the nearer edge of the unit or skipped element it would be inside | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic), [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) |
| What do a double-click and a triple-click on a skipped element select? | Nothing outside the element | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) |
| Does the step past a skipped element take a press of its own? | No. It takes the next character or word | [#skip](https://arronei.github.io/CSS-Additions/selection/spec/#skip) |
| Where does text typed beside a unit go? | Outside the unit | [#atomic-editing](https://arronei.github.io/CSS-Additions/selection/spec/#atomic-editing) |
| What is left of the spaces around a skipped phrase? | One space, in copies and in `toString()` | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) |
| What is "part of" a unit? | At least one rendered character or replaced element in it | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) |
| Is the content of a shadow tree in the range? | Up to the user agent, as today, so that no existing page changes | [#holds](https://arronei.github.io/CSS-Additions/selection/spec/#holds) |
| Does `modify()` move over a unit? | Yes, as the keyboard does | [#atomic](https://arronei.github.io/CSS-Additions/selection/spec/#atomic) |

Still open in the spec: which edge is nearer for a unit with more than one line
([#issue-lines](https://arronei.github.io/CSS-Additions/selection/spec/#issue-lines)). The tests accept either.

## Mutation check

The polyfill fails too many subtests to test them by breaking it, so
[support/reference-model.js](support/reference-model.js) is a script model of the spec, written from the spec and not
from the polyfill. It is **not a polyfill**, and no test or page loads it.

In place of the polyfill in a scratch copy of the repository, it passes 169 of the 170 subtests: it paints with
`user-select: none`, which "neither user-select nor selection changes the other's value" sees. Each mutant below is a
copy of the model with one mistake, run in a scratch copy, and all 72 were caught.

The last column names the files of up to four of the subtests that caught it.

The first 48 were run against every test, and their counts are from then. With the rules settled later (above), and the
tests for them, each was run again on the files that had caught it, and was caught again. The other 24 are of the
review: the new rules, and what the first tests missed.

| Mutant (the tempting mistake) | Subtests that caught it | In |
| --- | --- | --- |
| The property is inherited | 5 | highlight-skip-anchored, holds-script, parsing |
| "In it" by `contains()`, so an anchor in a shadow tree is outside its host | 1 | shadow |
| Skipped by where the range starts, not by the anchor | 2 | holds-script, skip-script |
| "Inside an editing host" by `isContentEditable` | 1 | skip-editing |
| `plaintext-only` isn't an editing host | 2 | atomic-editing, skip-editing |
| Design mode isn't an editing host | 1 | skip-editing |
| An editing host itself can be skipped | 1 | skip-editing |
| A selection started in a skipped element holds the skipped ones in it | 5 | clipboard, highlight-skip-anchored, skip-pointer-ends |
| The innermost atomic element is the unit | 4 | atomic-geometry, atomic-script, holds-script, shadow |
| `atomic` on an editing host is a unit | 2 | atomic-editing, atomic-script |
| `atomic` changes a `user-select: all` element | 1 | atomic-geometry |
| `atomic` keeps the caret out of a text control | 1 | atomic-editing |
| A range that script ends in a unit is moved to hold it | 7 | atomic-editing, atomic-words, holds-script |
| A range that only touches a unit holds it | 1 | atomic-words |
| A drag jumps over the unit at its near edge | 5 | atomic-geometry |
| The first half is the left half in right-to-left text | 1 | atomic-geometry |
| Halves by width in vertical text | 1 | atomic-geometry |
| Halves by the number of characters | 2 | atomic-geometry |
| Only the focus moves out of a unit, not the anchor of a drag | 2 | atomic-pointer, skip-pointer-ends |
| Parts of a unit are held until the button comes up | 1 | atomic-geometry |
| A double-click in a unit selects a word of it | 3 | atomic-words, shadow |
| No word boundary at a unit's edges | 2 | atomic-pointer, atomic-words |
| A triple-click in a unit selects only the unit | 1 | atomic-words |
| Moving by word ignores units | 3 | atomic-editing, atomic-words, skip-keyboard |
| Only the right arrow steps over a unit | 5 | atomic-editing, atomic-keyboard |
| The keyboard goes into skipped elements | 1 | skip-keyboard |
| Delete before a unit deletes one character | 1 | atomic-editing |
| Backspace after a unit deletes one character | 2 | atomic-editing, atomic-keyboard |
| Text typed beside a unit goes in it | 1 | atomic-typing |
| Select All is anchored in the first text on the page | 2 | select-all |
| The copied HTML has skipped content | 5 | clipboard |
| The copied HTML has part of a unit | 3 | clipboard |
| `toString()` in a `copy` listener has everything in the range | 1 | clipboard |
| A drag carries everything in the range | 1 | clipboard |
| A skipped block leaves a blank line in the copy | 1 | clipboard |
| Skipped content is highlighted | 3 | highlight-image, highlight-skip-anchored, highlight-skip |
| Only the part of a unit in the range is highlighted | 1 | highlight-atomic |
| A skipped element that the selection started in isn't highlighted | 3 | highlight-skip-anchored, skip-keyboard, skip-pointer-ends |
| A press on skipped content drags the old selection | 2 | skip-pointer-ends, skip-pointer |
| A selection can't start in a skipped element, as with `user-select: none` | 8 | shadow, skip-pointer-ends |
| A press just after a skipped element anchors the selection in it | 1 | skip-pointer-ends |
| A triple-click anchors the selection in the line number that starts the line | 1 | skip-pointer-ends |
| The focus always goes to the near side of a skipped element | 3 | skip-pointer-ends |
| `user-select: all` wins over `skip` | 1 | user-select |
| `skip` needs a box, so `display: contents` isn't skipped | 1 | holds-script |
| A whole unit has the skipped element in it too | 3 | atomic-script, clipboard, holds-script |
| Skipped content is made inert | 34 | clipboard, find, highlight-skip-anchored |
| The value changes at the start of an animation | 4 | animation |
| `atomic` has no effect on a button | 1 | holds-script |
| `skip` has no effect on text controls and `select` | 1 | clipboard |
| An `atomic` editing host hides the units in it | 1 | atomic-editing |
| A unit moves the caret out of an editing host in it | 1 | atomic-editing |
| In an editing host, a skipped element in a unit is left out | 1 | skip-editing |
| The edge at 59% of the box, not at its middle | 1 | atomic-geometry |
| The halves by the unit's own direction | 1 | atomic-geometry |
| A drag that stays inside a unit selects nothing | 1 | atomic-geometry |
| Text in a slot isn't in the element around the slot | 2 | shadow |
| A range with only an image of a unit holds none of it | 1 | holds-script |
| White space that isn't rendered counts as part of a unit | 1 | atomic-words |
| A skipped phrase leaves the spaces on both its sides | 5 | clipboard, holds-script, skip-editing, skip-keyboard |
| The step past a skipped element takes a press of its own | 2 | skip-keyboard |
| Moving by line goes into units and skipped elements | 2 | atomic-editing, skip-keyboard |
| Moving by line goes to the far edge | 2 | atomic-editing, skip-keyboard |
| Moving by word goes into a unit, which the selection then holds whole | 5 | atomic-editing, atomic-words |
| `modify()` doesn't know units | 1 | atomic-words |
| Typing over a selection leaves the part of a unit outside the range | 1 | atomic-typing |
| Deleting a selection leaves the part of a unit outside the range | 2 | atomic-typing |
| Cutting leaves the part of a unit outside the range | 1 | clipboard |
| No word boundary at a skipped element's edges | 1 | skip-pointer-ends |
| A triple-click in a skipped element selects the paragraph around it | 1 | skip-pointer-ends |
| `skip` has no effect on a button | 3 | atomic-script, clipboard |
| `containsNode()` uses the selected content | 2 | skip-pointer, skip-script |

Two more mutants changed nothing a user or a page can see, so no test can catch them: `atomic` on an image as a unit of its
own (the spec says why: an image is already selected as one), and leaving `execCommand('selectAll')` to a browser that
already leaves out `user-select: none`.

