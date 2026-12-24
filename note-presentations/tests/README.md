# Note presentations: tests

Conformance tests for the [Note presentations spec](../spec/), for browsers that implement it and the
[note element](https://arronei.github.io/HTML-Additions/note-element/spec/). They test the spec, not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is only
  manual or untestable, changes to existing subtests that need the owner's approval, the mutation check, and ambiguities
  in the spec.
- **A failure says what is missing.** The proposal builds on the note element, so every subtest first checks two things: "precondition 1 of
  2, THE NOTE ELEMENT IS MISSING" and "precondition 2 of 2, THE NOTE ELEMENT IS HERE BUT THE FLOAT VALUES ARE MISSING".
  If the first fails, run the [note element's tests](https://github.com/arronei/HTML-Additions/tree/main/note-element/tests).
- [baseline-passes.json](baseline-passes.json) is empty: no subtest passes in a browser without the feature. If one does, it
  is broken: `node tools/run-tests.mjs --baseline note-presentations`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 69 of the 90 subtests pass. The 21 others are in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json), each labelled in REQUIREMENTS.md: none is a
  **limit of script**, 14 are **polyfill gaps** (`float` in CSSOM and computed style, the pseudo-elements, `revert`, fragments,
  the `popover` attribute), and 7 are **polyfill bugs** (a click on the call of a shown note, script events, and where
  some sidenotes are).
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature, and a line under it which of the two parts it has. Each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change). The checks of the call, light dismiss, and the link wait for a real click, which script can't make. The rest is checked by eye, disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | One article as footnotes, sidenotes, popovers, or in place, in any browser, with the polyfill. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from this
repository's test runner or a web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Some use
`testdriver.js` to click, press keys and read the accessibility tree. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [note-presentations-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-parsing.html) | `float` accepts `sidenote` and `popover`, alone and in any case, and `@supports` matches. They are the computed value on a note, and compute to `none`, with no effect on layout, on any other element. |
| [note-presentations-rendering.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-rendering.html) | Sidenotes sit in the inline-end margin, level with their call, at 12em wide unless styled, without narrowing the text, and in the left margin for right-to-left text. A popover note is hidden until its call is activated. |
| [note-presentations-sidenote.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-sidenote.html) | Where exactly a sidenote is: level with the top of its call's line box, at the edge of its containing block's content box (a paragraph, a list item, a table cell, an inline-block), moved down only as far as it must for an earlier sidenote that it would overlap, in the same containing block or in another one, and not by an ordinary float. The text is laid out as if there were no note. It stays a sidenote with no room, in right-to-left and vertical text, and with any `display`. The default size follows its font. |
| [note-presentations-popover.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-popover.html) | With testdriver.js: a click on the call shows and hides the note; a click elsewhere hides it. It is an auto popover (others close it, and it closes others; nested ones stay open), in the top layer, with toggle events and `:popover-open`, and no attribute. Script shows and hides it with the popover methods, at its call, and events that script dispatches don't show it. |
| [note-presentations-popover-position.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-popover-position.html) | A popover note opens below its call, lined up with its start, or above when there is no room; on a right-to-left page, towards the left. It is at most 30em wide, and stays with its call when the page scrolls. |
| [note-presentations-calls.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-calls.html) | Sidenotes and popover notes have a call and a marker, numbered with the footnotes around them, in their own counter style, that `::footnote-call` and `::footnote-marker` select. |
| [note-presentations-keyboard.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-keyboard.html) | Enter on the call shows a popover note, and Escape or Enter again hides it, with focus still on the call. The tab order goes through a shown note and past a hidden one. The marker hides the note and goes back to the call. A sidenote's marker comes straight after its call, and Enter goes from one to the other. |
| [note-presentations-fragment.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-fragment.html) | Following a link to an element inside a hidden popover note shows the note and scrolls to it, and doesn't hide one that is shown. |
| [note-presentations-dynamic.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-dynamic.html) | Changing styles, or the size of the viewport with media queries, moves a note between the presentations. A shown popover note that stops being one is hidden. Sidenotes follow their lines and each other. |
| [note-presentations-accessibility.html](https://github.com/arronei/CSS-Additions/blob/main/note-presentations/tests/note-presentations-accessibility.html) | A sidenote and a shown popover note are each a `doc-footnote` named "Footnote" and its mark, and `aria-label` overrides the name. |

[support/fixture.js](support/fixture.js) and [support/helpers.js](support/helpers.js) have the helpers they share, and
support/media-frame.html is the page that dynamic.html resizes.

## Manual tests

Run these in any browser, from a web-platform-tests server or this repository's runner's server, and follow what the page
says. Each step has Pass and Fail buttons. A step whose script precondition fails (the note element or the float values are
missing, or the step's note isn't shown as it should be) fails at once with its buttons disabled.

- [note-presentations-manual.html](note-presentations-manual.html): find-in-page counts a match in a hidden popover note,
  opens the note, and scrolls to it; the call's expanded and collapsed state; and where a sidenote and a popover note are in the
  accessibility tree.
- [note-presentations-print-manual.html](note-presentations-print-manual.html): footnotes at the foot of the page that has
  their call, popover notes as footnotes in print, and sidenotes for the screen only.
