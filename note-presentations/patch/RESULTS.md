# Note presentations patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

0/90 proposal tests; web_tests: 7 tests ran as expected, 4 didn't: New failures: wpt_internal/note-presentations/note-presentations-keyboard.html, wpt_internal/note-presentations/note-presentations-parsing.html, wpt_internal/note-presentations/note-presentations-popover-position.html, wpt_internal/note-presentations/edge-cases.html

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

23 tests: 7 passed, 2 skipped, 14 failed.

#### Didn't pass or didn't run

- `note-presentations/tests/note-presentations-accessibility.html`: **failed** (0/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a sidenote is a doc-footnote too, and aria-label overrides its name
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a shown popover note is a doc-footnote named by its mark, and aria-label overrides its name
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote&#39;s name has its note mark, counted with the footnotes around it
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-calls.html`: **failed** (0/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a sidenote has a call and a marker
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note has a call, and a marker while it is shown
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  notes are numbered together, whatever their presentations
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  list-style-type picks the mark of a note with float: sidenote
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the call and the marker of a note with float: sidenote are ::footnote-call and ::footnote-marker
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  list-style-type picks the mark of a note with float: popover
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the call and the marker of a note with float: popover are ::footnote-call and ::footnote-marker
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-dynamic.html`: **failed** (0/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  changing styles changes the presentation and the mark
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a note can change between every two presentations
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  changing float through the note&#39;s style object changes its presentation
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a shown popover note that changes to float: footnote is hidden, and stays hidden when it is a popover again
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a shown popover note that changes to float: sidenote is hidden, and stays hidden when it is a popover again
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a shown popover note that changes to float: none is hidden, and stays hidden when it is a popover again
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  sidenotes move when the ones before them, or their lines, change
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  media queries switch the presentation when the viewport is resized
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-fragment.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  following a link to an element inside a hidden popover note shows the note
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  following a link inside a shown popover note leaves the note shown
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-keyboard.html`: **failed** (0/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the call toggles a popover note
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the tab order goes through a popover note while it is shown, and past it while it is hidden
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  showing and hiding a popover note leaves focus on its call
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the marker of a popover note hides the note and goes back to the call
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  Escape inside a popover note hides it and goes back to the call
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the space bar does not show a popover note
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote&#39;s marker comes straight after its call in the tab order
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  Enter goes from a sidenote&#39;s call to its marker and back
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote&#39;s call scrolls to it, and its marker scrolls back
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-parsing.html`: **failed** (0/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  float accepts sidenote
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float: sidenote on a note computes to sidenote
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float: sidenote computes to none on elements that aren&#39;t notes
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float: sidenote doesn&#39;t change how elements that aren&#39;t notes are laid out
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float accepts popover
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float: popover on a note computes to popover
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float: popover computes to none on elements that aren&#39;t notes
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float: popover doesn&#39;t change how elements that aren&#39;t notes are laid out
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float takes one of the new values, not a combination
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  @supports (float: sidenote) and (float: popover) match in a style sheet, and their negations don&#39;t
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-popover-position.html`: **failed** (0/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a popover note opens below its call, lined up with its start
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note opens above its call when there is no room below
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note on a right-to-left page opens towards the left
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note is at most 30em wide by default
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  author styles win over the user agent style sheet&#39;s for a popover note
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a shown popover note stays with its call when the page scrolls
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-popover.html`: **failed** (0/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a popover note takes no room in the page, hidden or shown
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a click on the call toggles a popover note
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a click outside a popover note hides it, and a click inside doesn&#39;t
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a click on the text beside the call hides a shown popover note
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  showing a popover note hides the one that was shown
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  an ordinary auto popover hides a shown popover note, and a manual one is left alone
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  showing a popover note hides an ordinary auto popover
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note inside an open popover doesn&#39;t close it
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note inside a popover note opens on top of it
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a shown popover note is in the top layer
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note fires toggle events and matches :popover-open while it is shown
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note doesn&#39;t get a popover attribute
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  events that script dispatches don&#39;t show a popover note
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  script can show and hide a popover note with the popover methods
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note that script shows is at its call
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a popover note that script shows is hidden as any other is
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  showPopover() throws on a note in another presentation
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-rendering.html`: **failed** (0/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  float: sidenote puts the note in the inline-end margin, beside its call
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a right-to-left sidenote is in the left margin
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  authors can change a sidenote&#39;s width
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  float: popover hides the note until its call is activated
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `note-presentations/tests/note-presentations-sidenote.html`: **failed** (0/24 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a sidenote is level with the line that has its call, not with the top of its paragraph
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote is level with the line that its call wraps to
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote is level with the top of the line box, not with the call
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote moves down only as far as it must to clear the ones before it
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote moves down for the sidenotes of earlier paragraphs too
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote moves down only for the sidenotes that it would overlap
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote moves down for a sidenote in another block formatting context
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  an ordinary float in the paragraph doesn&#39;t move a sidenote
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote starts at the edge of the content box, not of the padding or border box
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the containing block of a sidenote in an em in a paragraph
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the containing block of a sidenote in a narrow paragraph in a wide div
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the containing block of a sidenote in a list item
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the containing block of a sidenote in a table cell
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the containing block of a sidenote in an inline-block
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote doesn&#39;t change the lines of its paragraph or of the next one
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote stays a sidenote when there is no room in the margin
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  the default width and gap follow the note&#39;s font size
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  author styles win over the user agent style sheet&#39;s, and revert goes back to them
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a right-to-left sidenote is level with its line, at its default size
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote in vertical text is at the inline-end side, level with its line
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote is a block box even when an author rule sets display: inline
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote is a block box even when an author rule sets display: inline-block
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  a sidenote is a block box even when an author rule sets display: table-cell
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false
  FAIL  sidenotes are not in the notes area, and footnotes beside them are unchanged
  assert_true: precondition 1 of 2, THE NOTE ELEMENT IS MISSING: a &lt;note&gt; with no author styles is not shown as a footnote below its section&#39;s text (note element #user-agent-styles). This proposal builds on that element; expected true got false</pre>

  </details>
- `wpt_internal/note-presentations/note-presentations-keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the tab order goes through a popover note while it is shown, and past it while it is hidden
    assert_equals: a hidden note&#39;s marker and links are not rendered, so they aren&#39;t in the tab order (#popover-presentation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] showing and hiding a popover note leaves focus on its call
    assert_equals: &quot;focus is still on the call&quot; (#example-keyboard): the next Tab goes to what follows it expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] the marker of a popover note hides the note and goes back to the call
    assert_equals: it is the call that has focus: the next Tab goes to what follows it (#interaction; note element #focus-and-activation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] Escape inside a popover note hides it and goes back to the call
    assert_equals: precondition: focus is on the link in the shown note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s marker comes straight after its call in the tab order
    assert_equals: then what is in the note expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] Enter goes from a sidenote&#39;s call to its marker and back
    assert_equals: focus was on the marker: the next Tab goes into the note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s call scrolls to it, and its marker scrolls back
    assert_true: activating the call scrolls the sidenote&#39;s marker into view (#interaction; note element #focus-and-activation) expected true got false</pre>

  </details>
- `wpt_internal/note-presentations/note-presentations-parsing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] float: sidenote on a note computes to sidenote
    assert_equals: on a note element, float: sidenote computes to sidenote: a note&#39;s presentation is given by its computed float (#presentations) expected &quot;sidenote&quot; but got &quot;none&quot;
  [FAIL] float: sidenote computes to none on elements that aren&#39;t notes
    assert_equals: precondition: the second declaration is valid and wins on a note element (#presentations) expected &quot;sidenote&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-presentations/note-presentations-popover-position.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a popover note opens below its call, lined up with its start
    assert_approx_equals: a shown note is &quot;positioned below its call&quot; (#popover-presentation), with position-area: block-end and margin: 0 (#user-agent-styles), so its top is at the call&#39;s bottom edge expected 138 +/- 1.5 but got 134
  [FAIL] a popover note opens above its call when there is no room below
    assert_approx_equals: it is &quot;above if there is no room below&quot; (#popover-presentation; position-try-fallbacks: flip-block, #user-agent-styles) expected 502.671875 +/- 1.5 but got 520.671875
  [FAIL] a popover note on a right-to-left page opens towards the left
    assert_approx_equals: and is below it (#popover-presentation) expected 138 +/- 1.5 but got 134
  [FAIL] author styles win over the user agent style sheet&#39;s for a popover note
    assert_approx_equals: and so does an author&#39;s margin: the note is 20px below its call expected 58 +/- 1.5 but got 54
  [FAIL] a shown popover note stays with its call when the page scrolls
    assert_approx_equals: &quot;Its call is its implicit anchor element&quot; (#popover-presentation), so the note stays below its call when the page scrolls expected 78 +/- 1.5 but got 74
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-presentations/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the new values compute to none on pseudo-elements of a note
    assert_equals: precondition: the note is a sidenote expected &quot;sidenote&quot; but got &quot;none&quot;
  [FAIL] a note that script moves out of the popover presentation stops being a popover
    assert_throws_dom: nor as a footnote function &quot;() =&gt; $(&#39;#n&#39;).showPopover()&quot; did not throw
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-presentations/note-presentations-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-presentations/note-presentations-print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>7 passed</summary>

- `wpt_internal/note-presentations/note-presentations-popover.html`
- `wpt_internal/note-presentations/note-presentations-dynamic.html`
- `wpt_internal/note-presentations/note-presentations-sidenote.html`
- `wpt_internal/note-presentations/note-presentations-rendering.html`
- `wpt_internal/note-presentations/note-presentations-fragment.html`
- `wpt_internal/note-presentations/note-presentations-accessibility.html`
- `wpt_internal/note-presentations/note-presentations-calls.html`

</details>

### Memory safety: Not passed

360 tests ran as expected, 13 didn't: 9 of them also fail without the feature. New failures: wpt_internal/note-presentations/note-presentations-popover-position.html, wpt_internal/note-presentations/edge-cases.html, wpt_internal/note-presentations/note-presentations-keyboard.html, wpt_internal/note-presentations/note-presentations-parsing.html

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

379 tests: 347 passed, 6 skipped, 12 expected failures, 9 known failures, 1 flaky, 4 failed.

#### Didn't pass or didn't run

- `wpt_internal/note-presentations/note-presentations-keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the tab order goes through a popover note while it is shown, and past it while it is hidden
    assert_equals: a hidden note&#39;s marker and links are not rendered, so they aren&#39;t in the tab order (#popover-presentation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] showing and hiding a popover note leaves focus on its call
    assert_equals: &quot;focus is still on the call&quot; (#example-keyboard): the next Tab goes to what follows it expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] the marker of a popover note hides the note and goes back to the call
    assert_equals: it is the call that has focus: the next Tab goes to what follows it (#interaction; note element #focus-and-activation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] Escape inside a popover note hides it and goes back to the call
    assert_equals: precondition: focus is on the link in the shown note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s marker comes straight after its call in the tab order
    assert_equals: then what is in the note expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] Enter goes from a sidenote&#39;s call to its marker and back
    assert_equals: focus was on the marker: the next Tab goes into the note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s call scrolls to it, and its marker scrolls back
    assert_true: activating the call scrolls the sidenote&#39;s marker into view (#interaction; note element #focus-and-activation) expected true got false</pre>

  </details>
- `wpt_internal/note-presentations/note-presentations-parsing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] float: sidenote on a note computes to sidenote
    assert_equals: on a note element, float: sidenote computes to sidenote: a note&#39;s presentation is given by its computed float (#presentations) expected &quot;sidenote&quot; but got &quot;none&quot;
  [FAIL] float: sidenote computes to none on elements that aren&#39;t notes
    assert_equals: precondition: the second declaration is valid and wins on a note element (#presentations) expected &quot;sidenote&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-presentations/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the new values compute to none on pseudo-elements of a note
    assert_equals: precondition: the note is a sidenote expected &quot;sidenote&quot; but got &quot;none&quot;
  [FAIL] a note that script moves out of the popover presentation stops being a popover
    assert_throws_dom: nor as a footnote function &quot;() =&gt; $(&#39;#n&#39;).showPopover()&quot; did not throw
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-presentations/note-presentations-popover-position.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a popover note opens below its call, lined up with its start
    assert_approx_equals: a shown note is &quot;positioned below its call&quot; (#popover-presentation), with position-area: block-end and margin: 0 (#user-agent-styles), so its top is at the call&#39;s bottom edge expected 138 +/- 1.5 but got 134
  [FAIL] a popover note opens above its call when there is no room below
    assert_approx_equals: it is &quot;above if there is no room below&quot; (#popover-presentation; position-try-fallbacks: flip-block, #user-agent-styles) expected 502.671875 +/- 1.5 but got 520.671875
  [FAIL] a popover note on a right-to-left page opens towards the left
    assert_approx_equals: and is below it (#popover-presentation) expected 138 +/- 1.5 but got 134
  [FAIL] author styles win over the user agent style sheet&#39;s for a popover note
    assert_approx_equals: and so does an author&#39;s margin: the note is 20px below its call expected 58 +/- 1.5 but got 54
  [FAIL] a shown popover note stays with its call when the page scrolls
    assert_approx_equals: &quot;Its call is its implicit anchor element&quot; (#popover-presentation), so the note stays below its call when the page scrolls expected 78 +/- 1.5 but got 74
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Hiding a popover restores :hover on the ancestors of slotted content it was showing.
    assert_true: Hiding the popover should propagate :hover to the ancestors of its slotted content. expected true got false
  [FAIL] Removing pressed slotted content does not leave :active on the popover.
    assert_false: Releasing the pointer should clear :active from the popover. expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] hidePopover() hides a showing popover=auto once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=auto once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/edge-cases.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [12488:24344:1225/004542.566:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7efc021295e0:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff78dd5e6d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff793bb2a58+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff78dd5a3eb+3bb]</pre>

  </details>
- `wpt_internal/note-element/dynamic.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [28632:35456:1225/004534.591:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7ec40212e360:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff78dd5e6d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff793bb2a58+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff78dd5a3eb+3bb]</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/calls.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the footnote counter has the note number in the call and in the marker, and authors can restyle both
    assert_approx_equals: in the marker, the footnote counter has the value of the note number: counter(footnote, ticks) &quot;.&quot; on the third note shows &quot;iii.&quot; (#calls-and-markers) expected 35 +/- 1.5 but got 33
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/interface.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::footnote-call is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-call styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] ::footnote-marker is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-marker styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/keyboard.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the call goes to the footnote, and the marker comes back
    assert_true: Enter on the call scrolls to the note expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/focus.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [30436:33612:1225/004511.842:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7e8c02128ce8:[DESTROYED] LayoutBlockFlow	NOTE id=&quot;n&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff78dd5e6d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff793bb2a58+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff78dd5a3eb+3bb]</pre>

  </details>
- `wpt_internal/note-element/rendering.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [24028:22760:1225/004525.062:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7ebc02127150:[DESTROYED] LayoutTextFragment (anonymous) &quot;2&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff78dd5e6d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff793bb2a58+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff78dd5a3eb+3bb]</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-006.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021061F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-006.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210B208 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-7.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02112DF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107478 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-007.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02112DE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02107670 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-008.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021072C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-009.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210ED38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC0210F0E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-9.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021130F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-8.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02112B68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021130E8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/note-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/focus-ring-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-presentations/note-presentations-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-presentations/note-presentations-print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/copying-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>347 passed</summary>

- `wpt_internal/note-element/nested.html`
- `wpt_internal/note-element/accessibility.html`
- `wpt_internal/note-element/numbering.html`
- `wpt_internal/note-element/parsing.html`
- `wpt_internal/note-element/dom.html`
- `wpt_internal/note-element/copying.https.html`
- `wpt_internal/note-presentations/note-presentations-rendering.html`
- `wpt_internal/note-presentations/note-presentations-fragment.html`
- `wpt_internal/note-presentations/note-presentations-dynamic.html`
- `wpt_internal/note-presentations/note-presentations-accessibility.html`
- `wpt_internal/note-presentations/note-presentations-calls.html`
- `wpt_internal/note-presentations/note-presentations-popover.html`
- `wpt_internal/note-presentations/note-presentations-sidenote.html`
- `external/wpt/css/CSS2/floats/floats-placement-002.html`
- `external/wpt/css/CSS2/floats/float-in-inline-anonymous-block-with-overflow-hidden.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-003.tentative.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002l.xht`
- `external/wpt/css/CSS2/floats/zero-width-floats.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-007.xht`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-4.html`
- `external/wpt/css/CSS2/floats/crashtests/huge-width-after-float.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-6.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-3.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-1-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-2.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-3-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904428.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904409.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1906768.html`
- `external/wpt/css/CSS2/floats/crashtests/float-append-child.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-8.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904421.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-7.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904419.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-5.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-2-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-1.html`
- `external/wpt/css/CSS2/floats/floats-placement-003.html`
- `external/wpt/css/CSS2/floats/float-wider-than-line-inside-inline-with-block.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref2.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref.xht`
- `external/wpt/css/CSS2/floats/float-under-flatten-under-preserve-3d.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-table.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-3.html`
- `external/wpt/css/CSS2/floats/overflow-scroll-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-table-align-left-quirk.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-009.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001a.tentative.html`
- `external/wpt/css/CSS2/floats/non-overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-in-self-painting-inline.html`
- `external/wpt/css/CSS2/floats/float-after-block-with-collapsed-margin-inside-inline.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-005.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-004.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001b.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-overflow.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-005.html`
- `external/wpt/css/CSS2/floats/float-nowrap-4.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-position-001.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-001.html`
- `external/wpt/css/CSS2/floats/floats-saturated-position-crash.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-table.xht`
- `external/wpt/css/CSS2/floats/intrinsic-size-float-and-line.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-001.xht`
- `external/wpt/css/CSS2/floats/new-fc-relayout.html`
- `external/wpt/css/CSS2/floats/floats-placement-008.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-3.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-4.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-empty-margin-box.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-003.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001c.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin.html`
- `external/wpt/css/CSS2/floats/float-in-nested-multicol-001.html`
- `external/wpt/css/CSS2/floats/float-paint-relayout.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001l.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float-2.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001r.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-002.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-formatting-context-root-dynamic.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-flex-grid-table-dynamic.html`
- `external/wpt/css/CSS2/floats/float-in-block-inside-inline-paint-order.html`
- `external/wpt/css/CSS2/floats/float-after-float-with-negative-margin-avoids-earlier-float.html`
- `external/wpt/css/CSS2/floats/zero-width-floats-positioning.tentative.html`
- `external/wpt/css/CSS2/floats/floats-in-inline-content-intrinsic-size-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-002.tentative.html`
- `external/wpt/css/CSS2/floats/negative-margin-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-002.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-5.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-010.html`
- `external/wpt/css/CSS2/floats/float-nowrap-1.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-001.html`
- `external/wpt/css/CSS2/floats/negative-block-margin-pushing-float-out-of-block-formatting-context.html`
- `external/wpt/css/CSS2/floats/table-sizing-with-adjacent-floats.html`
- `external/wpt/css/CSS2/floats/float-nowrap-6.html`
- `external/wpt/css/CSS2/floats/float-below-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-011.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-table.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003r.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-002.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-003.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-table.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-hyphen-rewind-1.html`
- `external/wpt/css/CSS2/floats/zero-available-space-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001a.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-007.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-004.html`
- `external/wpt/css/CSS2/floats/float-dynamic-formatting-context.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-overflow.xht`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-002.html`
- `external/wpt/css/CSS2/floats/adjoining-floats-dynamic.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-table.xht`
- `external/wpt/css/CSS2/floats/line-pushed-by-floats-crash.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-003.html`
- `external/wpt/css/CSS2/floats/floats-placement-004.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-003.xht`
- `external/wpt/css/CSS2/floats/float-wider-than-containing-block-next-to-float-taking-no-room.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-001.html`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-001.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003l.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-012.html`
- `external/wpt/css/CSS2/floats/floats-line-wrap-shifted-001.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3-ref.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-2.html`
- `external/wpt/css/CSS2/floats/floats-placement-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-005.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003l.xht`
- `external/wpt/css/CSS2/floats/float-with-absolutely-positioned-child-with-static-inset.html`
- `external/wpt/css/CSS2/floats/floats-placement-006.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001.html`
- `external/wpt/css/CSS2/floats/inheritance.html`
- `external/wpt/css/CSS2/floats/overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-backface-visibility-change-overhanging.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-004.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-table.xht`
- `external/wpt/css/CSS2/floats/float-after-wrapped-out-of-flow-box.html`
- `external/wpt/css/CSS2/floats/remove-float-in-first-line.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001l.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-010.html`
- `external/wpt/css/CSS2/floats/floats-placement-005.html`
- `external/wpt/css/CSS2/floats/block-in-inline-become-float.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin-rtl.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003r.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-008.html`
- `external/wpt/css/CSS2/floats/float-root.html`
- `external/wpt/css/CSS2/floats/float-no-content-beside-001.html`
- `external/wpt/css/CSS2/floats/floats-in-table-caption-001.html`
- `external/wpt/css/CSS2/floats/remove-block-between-inline-and-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-005.html`
- `external/wpt/css/CSS2/floats/remove-float-then-abspos-in-inline.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-004.html`
- `external/wpt/css/CSS2/floats/computed-float-position-absolute.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-006.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-outside-001.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-2.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001r.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-001.xht`
- `external/wpt/css/CSS2/floats/floats-placement-007.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-min-width.html`
- `external/wpt/css/CSS2/floats/list-item-taller-than-opportunity-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-004.html`
- `external/wpt/css/CSS2/floats/float-no-interpolation.html`
- `external/wpt/css/CSS2/floats/floated-table-wider-than-specified.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-001.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`

</details>

### Regressions: Passed

353 tests ran as expected, 9 didn't: 9 of them also fail without the feature.

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

366 tests: 341 passed, 4 skipped, 12 expected failures, 9 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] hidePopover() hides a showing popover=auto once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=auto once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/calls.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the footnote counter has the note number in the call and in the marker, and authors can restyle both
    assert_approx_equals: in the marker, the footnote counter has the value of the note number: counter(footnote, ticks) &quot;.&quot; on the third note shows &quot;iii.&quot; (#calls-and-markers) expected 35 +/- 1.5 but got 33
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/interface.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::footnote-call is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-call styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] ::footnote-marker is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-marker styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/edge-cases.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [25088:35716:1225/002949.010:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x65c4023e90e8:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffb83b1d9c0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ffb83b31888+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7ffb83b1c4b7+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ffb83acb64b+6b]
  STDERR: 	blink_core!blink::LayoutInline::WillBeDestroyed [0x7ffb83af37ba+11a]
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffb83b1d948+138]</pre>

  </details>
- `wpt_internal/note-element/dynamic.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [25340:26464:1225/002957.494:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x3d9c02126990:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffb83b1d9c0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ffb83b31888+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7ffb83b1c4b7+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ffb83acb64b+6b]
  STDERR: 	blink_core!blink::LayoutInline::WillBeDestroyed [0x7ffb83af37ba+11a]
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffb83b1d948+138]</pre>

  </details>
- `wpt_internal/note-element/rendering.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [29836:29840:1225/003005.376:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x21cc021240b8:[DESTROYED] LayoutTextFragment (anonymous) &quot;2&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffb83b1d9c0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ffb83b31888+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7ffb83b1c4b7+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ffb83acb64b+6b]
  STDERR: 	blink_core!blink::LayoutInline::WillBeDestroyed [0x7ffb83af37ba+11a]
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffb83b1d948+138]</pre>

  </details>
- `wpt_internal/note-element/focus.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [34352:13368:1225/003018.335:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x4c0c0212e228:[DESTROYED] LayoutBlockFlow	NOTE id=&quot;n&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffb83b1d9c0+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ffb83b31888+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7ffb83b1c4b7+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ffb83acb64b+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7ffb83aa37fc+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7ffb83a977fa+fa]</pre>

  </details>
- `wpt_internal/note-element/keyboard.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the call goes to the footnote, and the marker comes back
    assert_true: Enter on the call scrolls to the note expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-9.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000421C0210EEA8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-009.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000421C0210B378 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000421C0210F060 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-006.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000421C02109DB8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-7.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000421C0210EEF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-007.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000421C0210EC70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000609C021038E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-006.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000609C0210EF90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-8.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000609C0210ED80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-008.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000609C02107420 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000609C0210D038 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000609C021038E8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/note-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/focus-ring-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/copying-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>341 passed</summary>

- `wpt_internal/note-element/accessibility.html`
- `wpt_internal/note-element/numbering.html`
- `wpt_internal/note-element/dom.html`
- `wpt_internal/note-element/copying.https.html`
- `wpt_internal/note-element/nested.html`
- `wpt_internal/note-element/parsing.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float-2.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002l.xht`
- `external/wpt/css/CSS2/floats/overflow-scroll-float-paint-order.html`
- `external/wpt/css/CSS2/floats/computed-float-position-absolute.html`
- `external/wpt/css/CSS2/floats/float-wider-than-containing-block-next-to-float-taking-no-room.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-008.html`
- `external/wpt/css/CSS2/floats/remove-float-in-first-line.html`
- `external/wpt/css/CSS2/floats/block-in-inline-become-float.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-001.xht`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904421.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-2-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-1.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-1-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904428.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904409.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-3.html`
- `external/wpt/css/CSS2/floats/crashtests/float-append-child.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-2.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-6.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904419.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-3-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/huge-width-after-float.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-7.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-4.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-8.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1906768.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-5.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-007.xht`
- `external/wpt/css/CSS2/floats/floats-placement-005.html`
- `external/wpt/css/CSS2/floats/float-backface-visibility-change-overhanging.html`
- `external/wpt/css/CSS2/floats/float-below-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-004.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-001.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-001.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3.html`
- `external/wpt/css/CSS2/floats/non-overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-table.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-004.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-012.html`
- `external/wpt/css/CSS2/floats/float-nowrap-1.html`
- `external/wpt/css/CSS2/floats/inheritance.html`
- `external/wpt/css/CSS2/floats/adjoining-floats-dynamic.html`
- `external/wpt/css/CSS2/floats/float-under-flatten-under-preserve-3d.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-formatting-context-root-dynamic.html`
- `external/wpt/css/CSS2/floats/float-in-inline-002.html`
- `external/wpt/css/CSS2/floats/float-in-inline-anonymous-block-with-overflow-hidden.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-005.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-004.html`
- `external/wpt/css/CSS2/floats/float-in-self-painting-inline.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001a.tentative.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-4.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002r.xht`
- `external/wpt/css/CSS2/floats/remove-block-between-inline-and-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003l.xht`
- `external/wpt/css/CSS2/floats/float-table-align-left-quirk.html`
- `external/wpt/css/CSS2/floats/float-root.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin-rtl.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001r.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-009.html`
- `external/wpt/css/CSS2/floats/float-nowrap-hyphen-rewind-1.html`
- `external/wpt/css/CSS2/floats/floats-placement-007.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-2.html`
- `external/wpt/css/CSS2/floats/float-wider-than-line-inside-inline-with-block.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-outside-001.xht`
- `external/wpt/css/CSS2/floats/floats-placement-006.html`
- `external/wpt/css/CSS2/floats/floats-placement-004.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-005.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003r.xht`
- `external/wpt/css/CSS2/floats/overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3-ref.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-001.xht`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-001.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-position-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-table.xht`
- `external/wpt/css/CSS2/floats/float-stops-intruding-flex-grid-table-dynamic.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001c.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-table.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-005.html`
- `external/wpt/css/CSS2/floats/zero-width-floats.html`
- `external/wpt/css/CSS2/floats/float-no-content-beside-001.html`
- `external/wpt/css/CSS2/floats/float-nowrap-6.html`
- `external/wpt/css/CSS2/floats/float-with-absolutely-positioned-child-with-static-inset.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-empty-margin-box.html`
- `external/wpt/css/CSS2/floats/float-after-block-with-collapsed-margin-inside-inline.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-002.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004.xht`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-3.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-004.html`
- `external/wpt/css/CSS2/floats/float-in-nested-multicol-001.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001a.xht`
- `external/wpt/css/CSS2/floats/floats-line-wrap-shifted-001.html`
- `external/wpt/css/CSS2/floats/line-pushed-by-floats-crash.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref2.xht`
- `external/wpt/css/CSS2/floats/floats-placement-003.html`
- `external/wpt/css/CSS2/floats/float-nowrap-5.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-003.xht`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-003.html`
- `external/wpt/css/CSS2/floats/float-nowrap-4.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-003.tentative.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-010.html`
- `external/wpt/css/CSS2/floats/floats-in-table-caption-001.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001l.xht`
- `external/wpt/css/CSS2/floats/new-fc-relayout.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001r.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float.html`
- `external/wpt/css/CSS2/floats/zero-width-floats-positioning.tentative.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin.html`
- `external/wpt/css/CSS2/floats/floats-placement-001.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-001.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-002.html`
- `external/wpt/css/CSS2/floats/table-sizing-with-adjacent-floats.html`
- `external/wpt/css/CSS2/floats/float-after-float-with-negative-margin-avoids-earlier-float.html`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-001.xht`
- `external/wpt/css/CSS2/floats/float-paint-relayout.html`
- `external/wpt/css/CSS2/floats/floats-in-inline-content-intrinsic-size-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-002.tentative.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-002.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-010.html`
- `external/wpt/css/CSS2/floats/floated-table-wider-than-specified.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-003.html`
- `external/wpt/css/CSS2/floats/float-after-wrapped-out-of-flow-box.html`
- `external/wpt/css/CSS2/floats/floats-placement-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-006.html`
- `external/wpt/css/CSS2/floats/negative-block-margin-pushing-float-out-of-block-formatting-context.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-2.html`
- `external/wpt/css/CSS2/floats/float-in-block-inside-inline-paint-order.html`
- `external/wpt/css/CSS2/floats/intrinsic-size-float-and-line.html`
- `external/wpt/css/CSS2/floats/remove-float-then-abspos-in-inline.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-table.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-005.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002r.xht`
- `external/wpt/css/CSS2/floats/float-no-interpolation.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-007.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002l.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001b.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-min-width.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-003.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-011.html`
- `external/wpt/css/CSS2/floats/float-in-inline-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-overflow.xht`
- `external/wpt/css/CSS2/floats/negative-margin-float-positioning.html`
- `external/wpt/css/CSS2/floats/zero-available-space-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-saturated-position-crash.html`
- `external/wpt/css/CSS2/floats/float-dynamic-formatting-context.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003r.xht`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-004.html`
- `external/wpt/css/CSS2/floats/list-item-taller-than-opportunity-001.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`

</details>

### Security review: Passed

- No new parsing beyond two CSS keywords handled by the generated keyword tables.
- No IPC, no fetches, nothing cross-origin.
- Popover notes reuse HTMLElement's popover machinery (IsPopoverReady is checked before ShowPopoverInternal, HidePopoverInternal is safe with no exception state).
- Script never runs during style recalc or layout: hiding a note that leaves the popover presentation while shown is posted as a DOM-manipulation task holding a WeakPersistent to the note, and it re-checks the note's state after the hide events.
- Showing notes for a fragment runs where the existing code already dispatches beforematch, and the frame is checked for detachment right after.
- The call is used as the implicit anchor only through Element pointers owned by the note's rare data; the sidenote overlap list is a stack-scoped Vector of rects with no pointers.
- Events that script dispatches don't toggle a note (the activation path keeps the note element's isTrusted check).
- Independent review: ok.
- Popover notes run script only from trusted user activation, from fragment navigation (which checks afterwards that the frame is still there), or from a task bound with a weak reference.
- The style-recalc hook only creates or drops popover data, and doesn't run script or invalidate anything.
- The review fixed one null-pointer crash that script could cause, when a beforetoggle handler disposed of a note's marker during activation.
- The sidenote placement loop always ends, though in the worst case it can slow the page's own layout.

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/note-presentations`.

This check is still running, or hasn't run yet for this version of the patch.

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Pending**

The patch writer's review against Chromium's security guidelines.

This check is still running, or hasn't run yet for this version of the patch.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
