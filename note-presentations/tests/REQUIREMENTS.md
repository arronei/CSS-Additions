# Note presentations: requirements and tests

Every testable requirement in the [Note Presentations
spec](https://arronei.github.io/CSS-Additions/note-presentations/spec/), section by section, with the subtests that
check it.

It covers the explicit *must*s and the requirements the spec states as plain declaratives: the two values of `float`,
where a sidenote is, how a popover note behaves, the user agent style sheet, activation and the tab order, printing,
and accessibility.

Rows marked "Derived" follow from this spec together with the [note element
spec](https://arronei.github.io/HTML-Additions/note-element/spec/), HTML's popovers, or CSS. The examples, "For
later", "Alternate proposals", and "Open issues" aren't normative and have no rows.

Requirements of the note element itself (what a scope, a number, a notes area, or a footnote is) are tested [beside
that proposal](https://github.com/arronei/HTML-Additions/tree/main/note-element/tests), not here.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js keys, clicks, or an element's computed role and label, run by `tools/run-tests.mjs`)
- **manual** (a person, with [note-presentations-manual.html](note-presentations-manual.html) or
  [note-presentations-print-manual.html](note-presentations-print-manual.html), or the [native demo](../demo/))

Summary: 46 requirements.

- **37 covered** (6 of them derived; NP-28, find-in-page, is covered only by the manual page)
- **6 partly** (printing, and what a screen reader gets for the call: a person checks them, because no runner command
  can)
- **0 gaps**
- **3 untestable**

The tests have 90 subtests in 10 files. In a stock browser none passes, so
[baseline-passes.json](baseline-passes.json) is empty: there are no no-regression guards, because every subtest first
checks both preconditions below.

With the polyfill 69 pass, and the other 21 are expected failures: 0 limits of script, 14 polyfill gaps, and 7
polyfill bugs ([below](#polyfill-differences-found-by-the-subtests)). Before the requirement-by-requirement pass of
2026-12-24 there were 7 subtests in 4 files. None of them passed in a stock browser.

## The two preconditions

These values do nothing without the `note` element, which is another proposal. So every subtest starts with
`assert_presentations_supported()` ([support/helpers.js](support/helpers.js)), on a probe of its own, and a failure says
which part is missing:

1. **"precondition 1 of 2, THE NOTE ELEMENT IS MISSING"**: a `note` with no author styles isn't shown as a footnote.
2. **"precondition 2 of 2, THE NOTE ELEMENT IS HERE BUT THE FLOAT VALUES ARE MISSING"**: `@supports (float: sidenote) and
   (float: popover)` doesn't match.

A browser that parses the values and does nothing more fails at the assertions after them. This was checked: in a stock
browser all 90 subtests fail at precondition 1, and with only the note element's half of the polyfill all 90 fail at
precondition 2.

The call and the marker are pseudo-elements, which script can't measure, so the tests measure the space between elements
before and after them, and tell from the next Tab which one has focus.

## Requirements

Subtest names are quoted exactly; file names drop the `note-presentations-` prefix.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| NP-1 | [#presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/#presentations), [#changes-to-css](https://arronei.github.io/CSS-Additions/note-presentations/spec/#changes-to-css) | `float` takes two new values, `sidenote` and `popover`, one keyword at a time. | parsing.html: "float accepts sidenote", "float accepts popover", "float takes one of the new values, not a combination" | automated | covered |
| NP-2 | [#intro](https://arronei.github.io/CSS-Additions/note-presentations/spec/#intro) | "Authors can test for this document with `@supports (float: sidenote)`." The sentence is in the introduction, but follows from the new values. | parsing.html: "@supports (float: sidenote) and (float: popover) match in a style sheet, and their negations don't"; every subtest's second precondition | automated | covered |
| NP-3 | [#intro](https://arronei.github.io/CSS-Additions/note-presentations/spec/#intro) | A user agent that implements only the note element drops a declaration with either value. | — | — | untestable here: it is about browsers without this feature. The second precondition of every subtest names that case |
| NP-4 | [#presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/#presentations) | A note's presentation is given by its computed `float`: `sidenote` or `popover`. | parsing.html: "float: sidenote on a note computes to sidenote", "float: popover on a note computes to popover"; dynamic.html: "a note can change between every two presentations", "changing float through the note's style object changes its presentation" | automated | covered |
| NP-5 | [#presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/#presentations) | "The values `sidenote` and `popover` apply only to `note` elements. On other elements they compute to `none`": `span`, `div`, `aside`, `notes`, and an element named `note` in another namespace. | parsing.html: "float: sidenote computes to none on elements that aren't notes", "float: popover computes to none on elements that aren't notes", "float: sidenote doesn't change how elements that aren't notes are laid out", "float: popover doesn't change how elements that aren't notes are laid out" | automated | covered |
| NP-6 | [#presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/#presentations) | Both are moved presentations: a note in either has a call where it was written and a marker at the start of its content. | calls.html: "a sidenote has a call and a marker", "a popover note has a call, and a marker while it is shown" | automated + testdriver | covered |
| NP-7 | [#presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/#presentations) | Calls and markers are numbered "as the note element specification says": with every other note of the footnote scope, whatever its presentation. | calls.html: "notes are numbered together, whatever their presentations"; accessibility.html: "a sidenote's name has its note mark, counted with the footnotes around it" | automated + testdriver | covered |
| NP-8 | [#presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/#presentations) | …and "styled as the note element specification says": the counter style, `::footnote-call`, and `::footnote-marker`. | calls.html: "list-style-type picks the mark of a note with float: sidenote", "list-style-type picks the mark of a note with float: popover", "the call and the marker of a note with float: sidenote are ::footnote-call and ::footnote-marker", "the call and the marker of a note with float: popover are ::footnote-call and ::footnote-marker" | automated | covered |
| NP-9 | [#sidenote-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#sidenote-presentation) | A sidenote generates a block box. | sidenote.html: "a sidenote is a block box even when an author rule sets display: inline", "a sidenote is a block box even when an author rule sets display: inline-block", "a sidenote is a block box even when an author rule sets display: table-cell" | automated | covered |
| NP-10 | [#sidenote-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#sidenote-presentation) | It "floats outside its containing block, on the inline-end side", in left-to-right, right-to-left, and vertical text. | rendering.html: "float: sidenote puts the note in the inline-end margin, beside its call", "a right-to-left sidenote is in the left margin"; sidenote.html: "the containing block of a sidenote in an em in a paragraph", "the containing block of a sidenote in a narrow paragraph in a wide div", "the containing block of a sidenote in a list item", "the containing block of a sidenote in a table cell", "the containing block of a sidenote in an inline-block", "a right-to-left sidenote is level with its line, at its default size", "a sidenote in vertical text is at the inline-end side, level with its line" | automated | covered |
| NP-11 | [#sidenote-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#sidenote-presentation) | "Its block-start edge is level with the top of the line box that holds its call." | sidenote.html: "a sidenote is level with the line that has its call, not with the top of its paragraph", "a sidenote is level with the line that its call wraps to", "a sidenote is level with the top of the line box, not with the call"; dynamic.html: "sidenotes move when the ones before them, or their lines, change" | automated | covered |
| NP-12 | [#sidenote-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#sidenote-presentation) | "If that would overlap an earlier sidenote, in the same containing block or in another one, it moves down until it doesn't." | sidenote.html: "a sidenote moves down only as far as it must to clear the ones before it", "a sidenote moves down for the sidenotes of earlier paragraphs too", "a sidenote moves down only for the sidenotes that it would overlap", "a sidenote moves down for a sidenote in another block formatting context"; dynamic.html: "sidenotes move when the ones before them, or their lines, change" | automated | covered |
| NP-13 | [#sidenote-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#sidenote-presentation) | Nothing else moves it down: not an ordinary float. | sidenote.html: "an ordinary float in the paragraph doesn't move a sidenote" | automated | covered |
| NP-14 | [#sidenote-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#sidenote-presentation) | "Its inline-start margin edge is at the inline-end edge of its containing block's content box." | sidenote.html: "a sidenote starts at the edge of the content box, not of the padding or border box", "an ordinary float in the paragraph doesn't move a sidenote" | automated | covered |
| NP-15 | [#sidenote-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#sidenote-presentation) | "It takes no room from the text, which doesn't wrap around it." | sidenote.html: "a sidenote doesn't change the lines of its paragraph or of the next one"; rendering.html: "float: sidenote puts the note in the inline-end margin, beside its call" | automated | covered |
| NP-16 | [#sidenote-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#sidenote-presentation) | "A sidenote stays a sidenote whatever room there is." | sidenote.html: "a sidenote stays a sidenote when there is no room in the margin" | automated | covered |
| NP-17 | [#presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/#presentations) | Derived: a sidenote isn't in the notes area, which has only the footnotes. | sidenote.html: "sidenotes are not in the notes area, and footnotes beside them are unchanged" | automated | covered (derived) |
| NP-18 | [#user-agent-styles](https://arronei.github.io/CSS-Additions/note-presentations/spec/#user-agent-styles) | Sidenotes: `width: 12em; margin-inline-start: 1em`, in the user agent origin, and only for sidenotes. | sidenote.html: "the default width and gap follow the note's font size", "author styles win over the user agent style sheet's, and revert goes back to them", "sidenotes are not in the notes area, and footnotes beside them are unchanged"; rendering.html: "authors can change a sidenote's width" | automated | covered |
| NP-19 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | A popover note "is not rendered until it is shown". | rendering.html: "float: popover hides the note until its call is activated"; popover.html: "a popover note takes no room in the page, hidden or shown" | automated + testdriver | covered |
| NP-20 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | It "behaves as if it had a `popover` attribute in the auto state": one auto popover is open at a time, nested ones stay open, and it isn't a manual or hint popover. | popover.html: "showing a popover note hides the one that was shown", "an ordinary auto popover hides a shown popover note, and a manual one is left alone", "showing a popover note hides an ordinary auto popover", "a popover note inside an open popover doesn't close it", "a popover note inside a popover note opens on top of it" | testdriver | covered |
| NP-21 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | Derived: `:popover-open` and the `beforetoggle` and `toggle` events work as for other popovers. | popover.html: "a popover note fires toggle events and matches :popover-open while it is shown" | testdriver | covered (derived); what `ToggleEvent.source` is, is ambiguity 5 |
| NP-22 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | Derived: "as if" means the document has no `popover` attribute. | popover.html: "a popover note doesn't get a popover attribute" | testdriver | covered (derived) |
| NP-23 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | "When shown, it is in the top layer." | popover.html: "a shown popover note is in the top layer" | testdriver | covered |
| NP-24 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation), [#user-agent-styles](https://arronei.github.io/CSS-Additions/note-presentations/spec/#user-agent-styles) | It is positioned below its call, "or above if there is no room below": `position-area: block-end span-inline-end; position-try-fallbacks: flip-block`. | popover-position.html: "a popover note opens below its call, lined up with its start", "a popover note opens above its call when there is no room below", "a popover note on a right-to-left page opens towards the left" | testdriver | covered |
| NP-25 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | "Its call is its implicit anchor element." | popover-position.html: "a popover note opens below its call, lined up with its start", "a shown popover note stays with its call when the page scrolls" | testdriver | covered |
| NP-26 | [#user-agent-styles](https://arronei.github.io/CSS-Additions/note-presentations/spec/#user-agent-styles) | Popover notes: `margin: 0; max-inline-size: 30em`, in the user agent origin. | popover-position.html: "a popover note is at most 30em wide by default", "author styles win over the user agent style sheet's for a popover note" | testdriver | covered |
| NP-27 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | "Light dismiss and the Escape key hide it, as they hide other popovers." | popover.html: "a click outside a popover note hides it, and a click inside doesn't", "a click on the text beside the call hides a shown popover note"; keyboard.html: "the call toggles a popover note", "showing and hiding a popover note leaves focus on its call", "Escape inside a popover note hides it and goes back to the call" | testdriver | covered |
| NP-28 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | "Find-in-page must search" the text of a hidden popover note, "the user agent must show the note, as if its call had been activated, and scroll the match into view". | manual.html steps 1 and 2; native demo "Find-in-page finds and opens a hidden note" | manual | covered (manual only: find-in-page has no API) |
| NP-29 | [#popover-presentation](https://arronei.github.io/CSS-Additions/note-presentations/spec/#popover-presentation) | "The same holds for a fragment that points at an element inside the note." | fragment.html: "following a link to an element inside a hidden popover note shows the note", "following a link inside a shown popover note leaves the note shown" | testdriver | covered, for a link that the user follows; a fragment that script sets is ambiguity 2 |
| NP-30 | [#paged-footnotes](https://arronei.github.io/CSS-Additions/note-presentations/spec/#paged-footnotes) | "In paged media, user agents that support the footnote area place a note in the footnote presentation there, at the foot of the page that has its call. Its notes area is then empty." | print-manual.html step 1 | manual | partly: a person checks it, because no runner command here gives the layout of a printed page |
| NP-31 | [#paged-footnotes](https://arronei.github.io/CSS-Additions/note-presentations/spec/#paged-footnotes) | A popover note "in paged media is rendered as if it were in the footnote presentation". | print-manual.html step 2; native demo "Printing: popover notes are footnotes" | manual | partly: the same |
| NP-32 | [#paged-footnotes](https://arronei.github.io/CSS-Additions/note-presentations/spec/#paged-footnotes), [#user-agent-styles](https://arronei.github.io/CSS-Additions/note-presentations/spec/#user-agent-styles) | Derived, and the note in #user-agent-styles: with `screen and` in the media query, printed pages keep footnotes. | print-manual.html step 3 | manual | partly: the same |
| NP-33 | [#interaction](https://arronei.github.io/CSS-Additions/note-presentations/spec/#interaction) | Activating the call of a popover note shows it if it is hidden and hides it if it is shown, by a click or Enter, and nothing else. "Then return": focus stays on the call. | popover.html: "a click on the call toggles a popover note"; keyboard.html: "the call toggles a popover note", "showing and hiding a popover note leaves focus on its call", "the space bar does not show a popover note" | testdriver | covered |
| NP-34 | [#interaction](https://arronei.github.io/CSS-Additions/note-presentations/spec/#interaction) | Activating the marker of a shown popover note hides it, then does "the other steps": it focuses the call. | keyboard.html: "the marker of a popover note hides the note and goes back to the call" | testdriver | covered |
| NP-35 | [#interaction](https://arronei.github.io/CSS-Additions/note-presentations/spec/#interaction) | Derived: the added first steps are only for popovers, so a sidenote's call goes to its marker, and its marker back. | keyboard.html: "Enter goes from a sidenote's call to its marker and back", "a sidenote's call scrolls to it, and its marker scrolls back" | testdriver | covered (derived) |
| NP-36 | [#interaction](https://arronei.github.io/CSS-Additions/note-presentations/spec/#interaction) | "A sidenote's marker is in the tab order beside its call, where the sidenote is shown." | keyboard.html: "a sidenote's marker comes straight after its call in the tab order" | testdriver | covered |
| NP-37 | [#interaction](https://arronei.github.io/CSS-Additions/note-presentations/spec/#interaction) | Derived (note element #focus-and-activation): a shown popover note's marker is in the tab order beside its call, and a hidden note's isn't. | keyboard.html: "the tab order goes through a popover note while it is shown, and past it while it is hidden" | testdriver | covered (derived) |
| NP-38 | [#interaction](https://arronei.github.io/CSS-Additions/note-presentations/spec/#interaction) | "When a note leaves the popover presentation while it is shown, because its styles changed, it is hidden." | dynamic.html: "a shown popover note that changes to float: footnote is hidden, and stays hidden when it is a popover again", "a shown popover note that changes to float: sidenote is hidden, and stays hidden when it is a popover again", "a shown popover note that changes to float: none is hidden, and stays hidden when it is a popover again" | testdriver | covered |
| NP-39 | [#intro](https://arronei.github.io/CSS-Additions/note-presentations/spec/#intro), [#presentations](https://arronei.github.io/CSS-Additions/note-presentations/spec/#presentations) | Derived (note element #dynamic-changes): the presentation follows when styles change: classes, and media queries as in the introduction's example. | dynamic.html: "changing styles changes the presentation and the mark", "a note can change between every two presentations", "media queries switch the presentation when the viewport is resized" | automated + testdriver | covered (derived) |
| NP-40 | [#a11y](https://arronei.github.io/CSS-Additions/note-presentations/spec/#a11y) | A sidenote or popover note "has the `doc-footnote` role and the name that a footnote has". | accessibility.html: "a sidenote is a doc-footnote too, and aria-label overrides its name", "a sidenote's name has its note mark, counted with the footnotes around it", "a shown popover note is a doc-footnote named by its mark, and aria-label overrides its name" | testdriver | covered |
| NP-41 | [#a11y](https://arronei.github.io/CSS-Additions/note-presentations/spec/#a11y) | "Its call and marker have the roles and names they have for a footnote." | manual.html steps 3 and 4 | manual | partly: testdriver can ask only for an element's role and name, not a pseudo-element's |
| NP-42 | [#a11y](https://arronei.github.io/CSS-Additions/note-presentations/spec/#a11y) | "In the popover presentation the call is also exposed as expanded or collapsed." | manual.html step 3; native demo "What a screen reader hears" | manual | partly: testdriver can't read a state |
| NP-43 | [#a11y](https://arronei.github.io/CSS-Additions/note-presentations/spec/#a11y) | In the accessibility tree, a sidenote follows its call; a popover note "follows its call while it is shown, and is absent while it is hidden". | manual.html steps 3 and 4 | manual | partly: testdriver can't ask for an element's place in the tree, or whether it is there |
| NP-44 | [#a11y](https://arronei.github.io/CSS-Additions/note-presentations/spec/#a11y) | "Reader modes and other user agents that restyle pages may show notes in whichever presentation suits them." | — | — | untestable: permission, and a reader mode has no API |
| NP-45 | [#security-privacy](https://arronei.github.io/CSS-Additions/note-presentations/spec/#security-privacy) | "A popover note can't open itself: it opens only in response to the user, or when the page's own script shows it", with "the methods that every popover has, such as `showPopover()`" (#popover-presentation). | popover.html: "events that script dispatches don't show a popover note", "script can show and hide a popover note with the popover methods", "a popover note that script shows is at its call", "a popover note that script shows is hidden as any other is", "showPopover() throws on a note in another presentation" | automated + testdriver | covered |
| NP-46 | [#security-privacy](https://arronei.github.io/CSS-Additions/note-presentations/spec/#security-privacy) | "This specification exposes no new information, fetches nothing, and runs no script." | — | — | untestable: a summary of the rest |

## Changes to existing subtests (needs owner approval)

The 7 subtests that existed keep their names and every assertion. Nothing was loosened, changed, or removed.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| All 7: accessibility.html "a sidenote is a doc-footnote too, and aria-label overrides its name"; dynamic.html "changing styles changes the presentation and the mark"; keyboard.html "the call toggles a popover note"; rendering.html "float: sidenote puts the note in the inline-end margin, beside its call", "a right-to-left sidenote is in the left margin", "authors can change a sidenote's width", "float: popover hides the note until its call is activated" | Failed without the feature, but with a message such as "expected 316 +/- 1.5 but got 42.6875", the same with and without the note element. | The same assertions, after `assert_presentations_supported()`. | A failure now says whether the note element or the float values are missing. |
| The same 4 files | `<link rel=help>` pointed to `HTML-Additions/note-presentations/spec/`, where the proposal was, and one to an anchor that doesn't exist (`#a11y11y`). | They point to `CSS-Additions/note-presentations/spec/`, and to `#a11y`. | The proposal moved. |
| The same 4 files | They loaded support/fixture.js. | They also load the new support/helpers.js (accessibility.html and dynamic.html also testdriver-actions.js). support/fixture.js is unchanged. keyboard.html also gives paragraphs `margin: 0; width: 300px`. | The precondition and the new subtests use them. |

## Polyfill differences found by the subtests

`node tools/run-tests.mjs --polyfill note-presentations` passes 69 of 90. The 21 expected failures are in
[polyfill/expected-failures.json](../polyfill/expected-failures.json), which is new (written only by
`--update-expectations`), and in the [polyfill README's differences](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).
The polyfill's JavaScript was not changed.

None is a **limit of script**. That was tried: a scratch copy of the polyfill with about 100 more lines (wrappers around
`CSS.supports()`, `getComputedStyle()`, the style object, and `getAttributeNames()`, more rewriting of style sheets, sidenotes
placed by measuring, and fixes for the bugs) passes all 90, so every subtest has also been seen to pass.

- **Limit of script** (0).
- **Polyfill gap** (possible in script, not done; 14).
  - `float` in script and in computed style (8): parsing.html "float accepts sidenote", "float accepts popover", "float: sidenote
    on a note computes to sidenote", "float: popover on a note computes to popover", the two "computes to none on elements
    that aren't notes", and "float takes one of the new values, not a combination"; dynamic.html "changing float through
    the note's style object changes its presentation" (difference 1).
  - The pseudo-elements (2): calls.html "the call and the marker of a note with float: … are ::footnote-call and
    ::footnote-marker" (difference 6).
  - popover.html "a popover note doesn't get a popover attribute" (difference 2).
  - popover.html "a popover note that script shows is at its call" (difference 11).
  - fragment.html "following a link to an element inside a hidden popover note shows the note" (difference 7).
  - sidenote.html "author styles win over the user agent style sheet's, and revert goes back to them": `revert` goes past
    the polyfill's rules, which are in an author style sheet (difference 8).
- **Polyfill bug** (the polyfill does the wrong thing; 7).
  - popover.html "a click on the call toggles a popover note": the click light dismisses the note, and then shows it again
    (difference 9).
  - popover.html "events that script dispatches don't show a popover note" (difference 10).
  - popover.html "a popover note that script shows is hidden as any other is": the same light dismiss (difference 9).
  - sidenote.html "a sidenote moves down only for the sidenotes that it would overlap" and "a sidenote moves down for a
    sidenote in another block formatting context": sidenotes use `clear` (difference 3).
  - sidenote.html "an ordinary float in the paragraph doesn't move a sidenote": sidenotes use `clear` (difference 3).
  - sidenote.html "a sidenote in vertical text is at the inline-end side, level with its line" (difference 3).

## Mutation check

40 broken implementations that a browser engineer might plausibly write, one at a time, in a scratch copy of the
repository. The polyfill fails 21 subtests, so it can't show whether those catch anything; each mutant is therefore a
change to the scratch copy described above, which passes them all. A mutant is caught when a subtest that passes without
the change fails with it.

All 40 are caught.

Three got through at first. m12 (a `hint` popover in place of an `auto` one) led to the new subtest popover.html
"showing a popover note hides an ordinary auto popover". m16 and m32 led to stronger assertions in keyboard.html "the
marker of a popover note hides the note and goes back to the call" and popover.html "events that script dispatches
don't show a popover note" (two scripted clicks had cancelled out).

| # | Broken implementation | Caught by (one of the subtests that fail) |
| --- | --- | --- |
| m01 | the sidenote is level with its paragraph, not with its line | dynamic.html: "sidenotes move when the ones before them, or their lines, change" (and 6 more) |
| m02 | the sidenote is level with its call, not with the top of the line box | sidenote.html: "a sidenote is level with the top of the line box, not with the call" |
| m03 | a sidenote starts at the padding edge of its containing block | sidenote.html: "a sidenote starts at the edge of the content box, not of the padding or border box" |
| m04 | sidenotes that would overlap are not moved down | dynamic.html: "sidenotes move when the ones before them, or their lines, change" (and 3 more) |
| m05 | a sidenote is always below the one before it, one line lower than it need be | dynamic.html: "sidenotes move when the ones before them, or their lines, change" (and 1 more) |
| m38 | a sidenote moves down for one at the same height that is beside it, not under it | sidenote.html: "a sidenote moves down only for the sidenotes that it would overlap" |
| m39 | a sidenote moves down only for those in the same block formatting context | sidenote.html: "a sidenote moves down for a sidenote in another block formatting context" |
| m40 | a note that script shows is a manual popover | popover.html: "a popover note that script shows is hidden as any other is" |
| m41 | script can show a note in any presentation | popover.html: "showPopover() throws on a note in another presentation" |
| m37 | script can't show a popover note | popover.html: "script can show and hide a popover note with the popover methods" |
| m06 | a sidenote moves down only for those of its own paragraph | sidenote.html: "a sidenote moves down for the sidenotes of earlier paragraphs too" |
| m07 | a sidenote with no room in the viewport falls back to a footnote | sidenote.html: "a sidenote stays a sidenote when there is no room in the margin" |
| m08 | the sidenote takes the width that is left in the margin, not 12em | rendering.html: "float: sidenote puts the note in the inline-end margin, beside its call" (and 12 more) |
| m09 | sidenotes always go on the right | rendering.html: "a right-to-left sidenote is in the left margin" (and 1 more) |
| m10 | the default width and gap are fixed lengths, 192px and 16px | sidenote.html: "the default width and gap follow the note's font size" |
| m11 | the popover note is a manual popover: no light dismiss, no Escape | fragment.html: "following a link to an element inside a hidden popover note shows the note" (and 11 more) |
| m12 | the popover note is a hint popover | popover.html: "showing a popover note hides an ordinary auto popover" |
| m13 | light dismiss hides the note before the click on its call, which shows it again | popover.html: "a click on the call toggles a popover note" |
| m14 | showing a popover note moves focus to its marker, as a footnote's call does | keyboard.html: "the tab order goes through a popover note while it is shown, and past it while it is hidden" (and 2 more) |
| m15 | the marker of a popover note goes to the call and leaves the note shown | keyboard.html: "the marker of a popover note hides the note and goes back to the call" |
| m16 | the marker hides the note and stops there, without focusing the call | keyboard.html: "the marker of a popover note hides the note and goes back to the call" |
| m17 | the call is a button: the space bar shows the note | keyboard.html: "the space bar does not show a popover note" |
| m18 | the note has no anchor, so it opens in the middle of the viewport | fragment.html: "following a link to an element inside a hidden popover note shows the note" (and 9 more) |
| m19 | the note opens centered under its call | popover-position.html: "a popover note opens below its call, lined up with its start" (and 2 more) |
| m20 | the note doesn't flip above its call | popover-position.html: "a popover note opens above its call when there is no room below" |
| m21 | no max-inline-size on a popover note | popover-position.html: "a popover note is at most 30em wide by default" |
| m22 | a shown note that stops being a popover is shown when it is one again | dynamic.html: "a shown popover note that changes to float: sidenote is hidden, and stays hidden when it is a popover again" (and 1 more) |
| m23 | the values work on every element: float: sidenote computes to sidenote on a div | parsing.html: "float: sidenote computes to none on elements that aren't notes" (and 1 more) |
| m24 | sidenotes and popover notes are not counted with the footnotes | accessibility.html: "a sidenote's name has its note mark, counted with the footnotes around it" (and 1 more) |
| m25 | a sidenote has no marker: it is beside its call | calls.html: "a sidenote has a call and a marker" (and 3 more) |
| m26 | a popover note has no marker | calls.html: "a popover note has a call, and a marker while it is shown" (and 3 more) |
| m27 | a popover note is a dialog, not a doc-footnote | accessibility.html: "a shown popover note is a doc-footnote named by its mark, and aria-label overrides its name" |
| m28 | a fragment in a shown note activates the call again, and hides the note | fragment.html: "following a link inside a shown popover note leaves the note shown" |
| m29 | a fragment in a hidden note doesn't show it | fragment.html: "following a link to an element inside a hidden popover note shows the note" |
| m30 | a sidenote's call toggles nothing and doesn't move focus | keyboard.html: "Enter goes from a sidenote's call to its marker and back" (and 1 more) |
| m31 | a sidenote's marker is not in the tab order | keyboard.html: "a sidenote's marker comes straight after its call in the tab order" (and 2 more) |
| m32 | script events show the note | popover.html: "events that script dispatches don't show a popover note" |
| m33 | a shown note in a box with overflow: hidden is clipped by it | popover.html: "a shown popover note is in the top layer" |
| m34 | vertical text is ignored: the sidenote is on the right | sidenote.html: "a sidenote in vertical text is at the inline-end side, level with its line" |
| m36 | nested notes: opening an inner note closes the outer one | popover.html: "an ordinary auto popover hides a shown popover note, and a manual one is left alone" (and 2 more) |

## Ambiguities

The tests take the reading given here, or leave the case out.

1. **Settled by the owner on 2026-12-24, and now in the spec.** A sidenote moves down for every earlier sidenote that it would
   overlap, not only those with the same containing block. Script can show and hide a popover note with the popover methods.
2. **A fragment that script sets.** With `location.hash`, "the user agent must show the note" for "a fragment that
   points at an element inside the note", but "when the user goes to a match".

   The tests check only links that the user follows. In the same way, the tests say that a click that script
   dispatches at a call doesn't show the note, which rests on "it opens only in response to the user"
   (#security-privacy).
3. **Which block-start edge?** "Its block-start edge is level with the top of the line box": the margin edge or the
   border edge? The sentence about the other axis says "margin edge". It matters when an author sets
   `margin-block-start`. Not tested.
4. **Which of HTML's `[popover]` rules apply?** If a note "behaves as if it had a `popover` attribute", it presumably
   gets the border, the padding, and `width: fit-content` of HTML's style sheet too, but #user-agent-styles lists only
   four declarations.

   And in HTML an author's `display: block` shows a closed popover, where "it is not rendered until it is shown" says
   it doesn't. The tests allow for any border and padding, and don't set `display` on a popover note.
5. **What is `ToggleEvent.source`?** In HTML it is the element that shows the popover, and here that is the call, a
   pseudo-element. Null and the note are both possible. Not tested.
6. **Which fragment targets?** "A fragment that points at an element inside the note" leaves out the note itself, and
   says nothing about a target in a note that is inside another hidden note (do both open?). Not tested.
7. **`width: 12em` in vertical text.** The style sheet gives sidenotes a physical `width` with a logical margin, and
   popover notes `max-inline-size`. In vertical text the sidenote's lines are then as long as their text and the note is
   12em thick. `inline-size: 12em` may be meant. The vertical subtest checks only where the note is.
8. **What contains a sidenote?** The spec says it "takes no room from the text", not whether a `display: flow-root` ancestor
   grows to hold it, as it does for a float, or whether it adds to the scrollable overflow. Not tested.
9. **A sidenote in a sidenote.** Its containing block is the outer note's box, so it would be beside that, further out.
   Probably not what a reader expects. Not tested.
10. **A popover note covers part of its own line.** The call is raised, so "below its call" starts about halfway down the
    text of the line, and the note hides the lower half of the words after the call. Not a contradiction, but it is what
    the style sheet gives.
11. **An author's `popover` attribute** on a note with `float: sidenote` or `popover` (#alt-popover-attribute mentions it
    only as an alternative). Not tested.
