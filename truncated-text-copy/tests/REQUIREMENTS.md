# Copying truncated text: requirements and tests

Every testable requirement in the [Copying Truncated Text
spec](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/), section by section, with the subtests that
check it.

It covers the explicit "must" statements and the requirements the spec states as plain declaratives: the definitions,
the selection rules and the marker flag, the two copy algorithms, the hidden run's bounds, the user interface,
accessibility, and what script sees.

Rows marked "Derived" follow from a sentence of the spec rather than restating one.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real mouse and key input and the accessibility tree, through testdriver.js, run by
  `tools/run-tests.mjs`)
- **reftest** (a screenshot compared with a reference; three of them make a person's drag through testdriver first,
  with `class="reftest-wait"`, which this runner supports as WPT does)
- **manual** (a person, with [truncated-text-copy-manual.html](truncated-text-copy-manual.html), case IDs A1–A13 and
  B1–B24, or the [native demo](../demo/))

**What can be observed.** The ellipsis isn't a node and has no API, and both copy commands are browser interface: a
page can't open the context menu, run "copy with hidden text", or read what it copied.

What script *can* observe, and the tests check, is a selection a person's gesture made: where a drag that ends or
starts on the ellipsis, a double click on it, or Shift+→ and Shift+← over it put the endpoints (the truncation point,
never inside the hidden text), its `toString()` and ranges, what plain copy (`execCommand('copy')`) then puts on the
clipboard and what a drag and drop of it carries (the `dragstart` event's `dataTransfer`), the copy event, that
nothing scrolls, where `caretPositionFromPoint()` puts a point on the ellipsis (derived, so tentative), the highlight
(reftests: selections that run past the ellipsis, and selections that a person's drag ends on it, then changed by
script or by layout), and the behavior that must not change.

Everything extended copy does (the extended range, the attached word, the hidden run's extent, what serialization
leaves out) and the menus are checked by a person; the native demo checks each extended-copy result by script once the
person pastes it.

The tests find each ellipsis from layout, as a page would, in [support/helpers.js](support/helpers.js) (`markers()`):
the characters' boxes and the width of the marker in the font ("…", or the string of `text-overflow: "<string>"`, read
from the computed style), in monospace boxes N.5ch wide so the cut point doesn't depend on rounding.

In Chromium, the patch's `wpt_internal` tests can run the extended command with
`testRunner.execCommand('CopyWithHiddenText')`; that hook isn't web-exposed or in WPT, so these tests don't use it.

Summary: 59 requirements.

- **24 covered**
- **13 partly** (a person's gestures are checked by script, but the copy commands' menus, what extended copy takes,
  and the extended command's copy event aren't observable)
- **no gaps**
- **16 untestable automatically** (the extended command, the context menu, touch, and the absence of APIs; 14 of them
  have manual cases, and the native demo checks the extended-copy results once pasted; TTC-36 can't be drawn in
  Chromium, which runs these tests, and TTC-53 is the absence of an API)
- **6 n/a** (definitions, middle markers, which no engine draws, a "can", and the informative sections)

Before this work there were three automated subtests, in a file that wasn't `.https.html`, so the two that read the
clipboard couldn't get the permission (`set_permission` is refused in an insecure context) and failed, and the third
passed without the feature; the core behavior was manual only, and the manual page didn't check that its lines were
cut where it said, or that the feature was there.

Now there are 75 automated subtests in ten files.

The 11 that pass without the feature are the guards in [baseline-passes.json](baseline-passes.json); the 64 others
fail in stock Chromium, each for the feature's own reason (a drag onto the ellipsis ends inside the hidden text, a
double click selects a word, Shift+→ and Shift+← step into the hidden text, the ellipsis isn't highlighted, and the
reftests that start with a drag show their failed precondition).

File names drop the `truncated-text-copy-` prefix: **selecting** is `selecting.https.html`, **api** is
`selection-api.https.html`, **hit** is `hit-testing.tentative.html`, **mixed** is `mixed-direction.https.html`,
**mixed-hit** is `mixed-direction-hit-testing.tentative.html`, **highlight** is `highlight.html` (a reftest),
**highlight-gesture**, **highlight-cleared-by-script**, and **highlight-cleared-when-undrawn** are the reftests of
those names that start with a person's drag, and **a11y** is `accessibility.html`.

"(guard)" marks a subtest in baseline-passes.json.

Every other subtest that asserts that something is unchanged, isn't exposed, or doesn't move first proves, in the same
subtest, that a drag onto the right part of an ellipsis ends at its truncation point (`assert_marker_selectable()`, or
in a reftest `highlight_after_gesture()` in [support/highlight-after-gesture.js](support/highlight-after-gesture.js),
which otherwise draws "Precondition failed" in large red text), or asserts that as its own first step, so it fails
without the feature.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| TTC-1 | [#terms](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#terms) | Definitions: truncation marker (drawn for `text-overflow: ellipsis`, a `<string>`, and `line-clamp`), hidden run (one per marker, a range), truncation point (before the first hidden character for a marker at the end, after the last for one at the start), truncation container, attached word, visible text, plain and extended copy. | as the rows that use them | — | n/a (definitions) |
| TTC-2 | [#terms](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#terms) | "A marker isn't part of the document's text." | selecting: "plain copy of a drag onto the ellipsis copies only the visible text, with one ordinary copy event" (no "…" copied), "a double click on the ellipsis selects only the ellipsis, at the truncation point, with no text"; a11y: "the accessible name of truncated text is the full text, with no ellipsis" (guard) | testdriver | covered |
| TTC-3 | [#selecting](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#selecting) | A selection that reaches any part of the marker by dragging includes all of it, at the end of a line, at the start, of a clamped box, of each truncated line, inside a link; also when the drag starts on it. | selecting: "a drag that ends on any part of the ellipsis at the end of a line ends at the truncation point", "… at the start of a line …", "… of a clamped box …", "in a block with several truncated lines, a drag onto each line's ellipsis ends at that line's truncation point", "a drag that ends on the ellipsis ends at the truncation point inside a link", "a drag that starts on the ellipsis starts at the truncation point" (each at 25% and 80% of the ellipsis's width); manual B1 | testdriver + manual | covered |
| TTC-4 | [#selecting](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#selecting) | … by touch handles. | manual B15 | manual | untestable automatically: testdriver has no selection handles |
| TTC-5 | [#selecting](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#selecting), [#attached](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#attached) | … by double click: a double click on the ellipsis selects it alone ("for example by double-clicking it"). | selecting: "a double click on the ellipsis selects only the ellipsis, at the truncation point, with no text" (a file name and a sentence cut mid-word); manual A2, B5; native demo | testdriver + manual | covered |
| TTC-6 | [#selecting](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#selecting) | … by extending with the keyboard; "moving the selection with the arrow keys steps over the marker in one key press". | selecting: "Shift+Right steps over the ellipsis in one key press, and never stops inside the hidden run", "Shift+Left from the end of a truncated line steps back over the ellipsis in one key press, and never stops inside the hidden run", "in a block with several truncated lines, Shift+Right steps over each line's ellipsis and never lands past the end of that line's hidden run", "Shift+Right steps over the ellipsis of a clamped box in one key press, and never stops in the hidden lines"; manual A5, B1; native demo | testdriver + manual | partly: Shift+→ and Shift+← at markers at the end of a line, of each of several lines, and of a clamped box; Chromium moves the caret visually in a right-to-left line, so the keys at a start marker aren't asserted, and plain arrow keys need caret browsing |
| TTC-7 | [#selecting](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#selecting) | It highlights as selected text does, with the `::selection` style of the element that drew it. | highlight: "looks like truncated-text-copy-highlight-ref.html" (a line in the root's `::selection`, a clamped box in its own `::selection` rule, which differs from the root's); highlight-gesture (a line in its own rule, after a drag); manual A12, B13; native demo (by eye) | reftest + manual | covered |
| TTC-8 | [#selecting](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#selecting) | Derived: "for selection purposes the marker occupies one position, the position of its hidden run", so hit testing a point on any part of it gives the truncation point; points on visible text are unchanged. | hit: "caretPositionFromPoint() at any point over the ellipsis returns the truncation point", "caretPositionFromPoint() over visible characters of a truncated line is unchanged" | automated | covered (tentative: Ambiguity 2) |
| TTC-9 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint) | An endpoint the user put on a marker is the marker's truncation point, so the selection's range is the one a drag to the last visible character gives. | selecting: the drag subtests of TTC-3, and TTC-5 | testdriver | covered |
| TTC-10 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint) | The marker flag is set when a gesture of the user's puts the endpoint on a marker. | highlight-gesture: "looks like truncated-text-copy-highlight-gesture-ref.html" (after a real drag that ends on the ellipsis, the ellipsis is highlighted, although the range only ends at the truncation point); selecting (TTC-3, TTC-5: the endpoint is the truncation point); manual B2 (the command is offered), B13 | reftest (testdriver) + testdriver + manual | covered (the flag's effect on the menu, by hand) |
| TTC-11 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint) | The flag is cleared when the endpoint moves for any reason, including a change made by script. | highlight-cleared-by-script: "looks like truncated-text-copy-highlight-cleared-ref.html" (after a drag onto the ellipsis, `extend()` with the same end leaves it unhighlighted); manual B21 | reftest (testdriver) + manual | covered (the menu, by hand) |
| TTC-12 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint) | The flag is cleared when the marker stops being drawn. | highlight-cleared-when-undrawn: "looks like truncated-text-copy-highlight-cleared-ref.html" (after a drag onto the ellipsis, the line is widened so no marker is drawn, then narrowed: the ellipsis drawn again isn't highlighted); manual B20 | reftest (testdriver) + manual | covered (the menu, by hand) |
| TTC-13 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint) | A selection includes a marker whose truncation point is strictly inside its range, or at an endpoint whose flag is set; a selection over several items includes every marker between its ends. | highlight (the first two ellipses are strictly inside and highlighted; the last is at the end of a script selection and isn't); highlight-gesture (at an endpoint whose flag a drag set); manual B9, B19 | reftest + manual | covered |
| TTC-14 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint), [#script](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#script) | The flag isn't exposed to script, and affects only the highlight, whether extended copy is offered, and what it copies. | api: "a selection that ends where the ellipsis begins reports the same range and text", "a selection made by script that ends at the truncation point or inside the hidden run stays as it is after selectionchange and a rendering update", "the copy event for a selection that includes an ellipsis is the same as for any other selection" (guards); selecting: TTC-3's subtests (`toString()` and one range after a gesture) | automated + testdriver | partly: the absence of an API isn't provable, only that nothing script reads changes |
| TTC-15 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint) | A selection that script makes never has the flag, so script can't make the user agent offer the command (or highlight the marker) for a selection that only touches a truncation point. | highlight (the last line's ellipsis); api: "a selection made by script that ends at the truncation point or inside the hidden run stays as it is …" (guard); manual B19; native demo (by eye) | reftest + automated + manual | partly: the menu is by eye |
| TTC-16 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint) | Marker selection "doesn't make the hidden text appear on the page, and it doesn't move or scroll anything". | selecting: "selecting the ellipsis doesn't show the hidden text, move, or scroll anything" (a drag and a double click; Chromium today can scroll the box during a drag near its edge); api: "a selection made by script through an ellipsis doesn't show the hidden text, move, or scroll anything" (guard); native demo | testdriver + automated | covered |
| TTC-17 | [#endpoint](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#endpoint) | A select-all, a triple click, or any selection that covers the whole hidden run is unchanged, plain copy copies the hidden text, and the marker is highlighted. | selecting: "a triple click on a line whose ellipsis is selectable still selects and copies the whole text"; api: "plain copy of a selection that covers the whole line still copies the hidden text", "plain copy of a selection that covers a clamped box, several truncated lines, or a line cut inside a link copies all of the text" (guards); highlight; manual A3, A4, B12 | testdriver + automated + reftest + manual | covered (limitation: the triple click is on a visible character and checks the selected and copied text; that the marker is highlighted after a triple click is by eye, manual B12 and the native demo, as no reftest repeats the triple click) |
| TTC-18 | [#copying](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#copying) | When a selection includes a marker, the user agent offers two copy commands. | manual B2; native demo (by eye) | manual | untestable automatically: browser menus aren't visible to script |
| TTC-19 | [#plain-copy-cmd](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#plain-copy-cmd) | Resolving an endpoint for plain copy: the end on a marker that follows the visible text is the start of the run; the start on a marker that precedes the visible text is the end of the run; so plain copy stops where the visible text stops. | selecting: "plain copy of a drag onto the ellipsis copies only the visible text, with one ordinary copy event", "plain copy of a drag onto the ellipsis at the start of a line or of a clamped box copies only the visible text"; manual B3; native demo (paste checked) | testdriver + manual | covered |
| TTC-20 | [#plain-copy-cmd](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#plain-copy-cmd) | Otherwise (step 3), the boundary nearest the visible text; a hidden run strictly between two selected visible pieces is copied. | — | — | n/a: only a middle marker reaches it, and no engine draws one |
| TTC-21 | [#plain-copy-cmd](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#plain-copy-cmd), [#attached](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#attached) | "The marker itself contributes no characters"; a selection of only a marker copies the empty string. | selecting: "plain copy of only the ellipsis copies no text"; manual B5 | testdriver + manual | covered (whether the clipboard is written at all is Ambiguity 3) |
| TTC-22 | [#extended-copy-cmd](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#extended-copy-cmd) | The extended copy range: endpoints resolved as for plain copy, then extended over the hidden run of every marker the selection includes (a marker at the end of a line: to the end of its text). | manual B4, B12; native demo (paste checked: end of a line) | manual | untestable automatically: a page can't run the command or read its range (#script) |
| TTC-23 | [#extended-copy-cmd](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#extended-copy-cmd), [#interactions](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#interactions) | The range is serialized as any selection is: `user-select: none` and `display: none` text are left out. | manual B10; native demo (paste checked) | manual | untestable automatically (as TTC-22) |
| TTC-24 | [#extended-copy-cmd](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#example-start-marker) | A marker at the start of a line: extended copy runs from the start of the line's text to the end of the selection. | manual B7; native demo (paste checked) | manual | untestable automatically (as TTC-22) |
| TTC-25 | [#extended-copy-cmd](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#example-middle-marker) | A middle marker: extended copy adds exactly its run. | — | — | n/a: no engine draws a middle marker |
| TTC-26 | [#multiple](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#multiple) | Plain copy over several truncated items copies "as it does now". | api: "plain copy of a selection across several truncated items copies the hidden text inside the range, as it does today" (guard); manual A13 | automated + manual | covered (the wording "what is visible in the items the selection ends in" is Ambiguity 4) |
| TTC-27 | [#multiple](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#multiple) | Extended copy adds the hidden run of every marker the selection includes; an item the selection doesn't reach isn't touched. | manual B9; native demo (paste checked) | manual | untestable automatically (as TTC-22) |
| TTC-28 | [#attached](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#attached) | With only the ellipsis selected, plain copy copies nothing. | selecting: "plain copy of only the ellipsis copies no text" | testdriver | covered |
| TTC-29 | [#attached](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#attached) | With no visible text selected, extended copy takes each marker's attached word too; with visible text selected, no word is added. | manual B5, B4; native demo (paste checked) | manual | untestable automatically (as TTC-22) |
| TTC-30 | [#attached](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#attached) | Words are the ones the user agent selects on double click (in `quarterly-report-final-v…` the attached word is "v"). | manual B22 | manual | untestable automatically (as TTC-22) |
| TTC-31 | [#attached](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#attached) | Whitespace or the edge of the line next to the marker: no attached word on that side. | manual B6; native demo (paste checked) | manual | untestable automatically (as TTC-22) |
| TTC-32 | [#attached](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#attached) | A middle marker can have an attached word on both sides. | — | — | n/a: no engine draws a middle marker |
| TTC-33 | [#run-bounds](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#run-bounds), [#text-overflow-run](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#text-overflow-run) | `text-overflow`: each overflowing line draws its own marker, whose run is on that line only and never includes text visible elsewhere. | selecting: "in a block with several truncated lines, a drag onto each line's ellipsis ends at that line's truncation point", "in a block with several truncated lines, Shift+Right steps over each line's ellipsis and never lands past the end of that line's hidden run"; manual B17; native demo (paste checked) | testdriver + manual | partly: each line's marker and truncation point are checked, and one key press over the first line's marker never reaches the second line's text; what extended copy takes, by hand |
| TTC-34 | [#text-overflow-run](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#text-overflow-run) | A marker at the end: the run goes to the end of the content on the line, or before the forced break that ends it. | selecting: "Shift+Left from the end of a truncated line steps back over the ellipsis …" (the end of the line is the end of the run), "in a block with several truncated lines, Shift+Right … never lands past the end of that line's hidden run" (the press over the marker stops before the line feed, or just after it at the latest); manual B17, B4 | testdriver + manual | partly: the run's end through the keyboard; what extended copy takes, by hand |
| TTC-35 | [#text-overflow-run](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#text-overflow-run) | A marker at the start: the run goes from the start of the content on the line to the truncation point. | selecting: "a drag that ends on any part of the ellipsis at the start of a line …" (the truncation point); manual B7 (the run) | testdriver + manual | partly: the run's extent by hand |
| TTC-36 | [#text-overflow-run](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#text-overflow-run) | A line with a marker at each end has two markers and two runs. | — | — | untestable here: Chromium, which runs these tests, doesn't support two-value `text-overflow`, so it never draws both |
| TTC-37 | [#text-overflow-run](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#text-overflow-run) | An inline element the truncation point is inside doesn't end the run. | selecting: "a drag that ends on the ellipsis ends at the truncation point inside a link"; manual A9, B8; native demo (paste checked) | testdriver + manual | partly: the endpoint inside the link is checked; the run past the link, by hand |
| TTC-38 | [#line-clamp](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#line-clamp) | `line-clamp` draws one marker at the end of the last visible line. | selecting: "a drag that ends on any part of the ellipsis of a clamped box ends at the truncation point"; hit; manual A6 | testdriver + automated + manual | covered |
| TTC-39 | [#line-clamp](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#line-clamp) | Its run goes to the end of the box's contents, later lines and paragraphs included. | selecting: "Shift+Right steps over the ellipsis of a clamped box in one key press, and never stops in the hidden lines" (one press over the marker reaches the end of the box); manual B11, B18; native demo (paste checked) | testdriver + manual | partly: the run's end through the keyboard; what extended copy takes, by hand |
| TTC-40 | [#line-clamp](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#line-clamp) | "A line that simply ends before the clamp has no marker and no hidden run." | selecting: "a line of a clamped box that ends before the clamp has no ellipsis to select" | testdriver | covered |
| TTC-41 | [#other-markers](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#other-markers) | The rules apply to every marker, including a `<string>` in `text-overflow`. | selecting: "a drag that ends on any part of a string marker ends at the truncation point", "a double click on a string marker selects only the marker, with no text", "plain copy of a drag onto a string marker copies only the visible text, without the string" (each needs `CSS.supports('text-overflow', '" [more]"')`, which Chromium passes; the helpers measure the string from the computed style); manual A8, B23 | testdriver + manual | partly: selecting and plain copy; extended copy of a string marker, by hand |
| TTC-42 | [#other-markers](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#other-markers) | A marker that stands for no hidden text isn't drawn, and a selection can't include it. | selecting: "a line that fits draws no marker to select, and a \"…\" typed in the text is ordinary text" | testdriver | covered |
| TTC-43 | [#other-markers](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#other-markers) | In a text control the spec doesn't apply: its marker shows only while it isn't focused. | manual A11 | manual | untestable automatically: whether a control draws an ellipsis isn't exposed |
| TTC-44 | [#ui](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#ui) | The context menu shows extended copy beside plain copy when the selection includes a marker, and not otherwise. | manual B2, B19, B20, B21; native demo (by eye) | manual | untestable automatically (as TTC-18) |
| TTC-45 | [#ui](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#ui) | A user agent can add a hint such as the number of hidden characters. | manual B2 (noted) | — | n/a (a "can") |
| TTC-46 | [#ui](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#ui) | A floating selection toolbar shows the command, or its overflow menu does. | manual B15; native demo (by eye) | manual | untestable automatically |
| TTC-47 | [#ui](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#ui) | The menu key and the platform's menu shortcut open the same menu; a shortcut for extended copy "must not reuse an existing platform shortcut". | manual B15, B3 (Ctrl/Cmd+C stays plain copy) | manual | untestable automatically: a page can't know the platform's shortcuts, and the runner can't send them |
| TTC-48 | [#ui](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#ui) | Drag and drop, "search for", "share", and "translate" use the plain selection. | selecting: "drag and drop of a selection that ends on the ellipsis carries only the visible text" (the dataTransfer's text in dragstart, with real mouse input); manual B24 | testdriver + manual | partly: drag and drop; the other three are browser commands a page can't run |
| TTC-49 | [#ui](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#ui) | The plain command, its shortcut, and its menu item "must keep copying exactly what they copy today". | api: "plain copy of a selection that ends at the ellipsis copies the visible text, with one copy event", "plain copy of a selection that covers the whole line still copies the hidden text", "plain copy of a selection that script ends inside the hidden run copies the text of its range, as today", "plain copy of a selection across several truncated items …", "plain copy of a selection that covers a clamped box …", "plain copy of a \"…\" typed in the text copies it" (guards); selecting: TTC-19's subtests; manual B3; native demo (Ctrl+C, paste checked) | automated + testdriver + manual | covered (`execCommand('copy')` stands in for the command; the shortcut and the menu item by hand) |
| TTC-50 | [#a11y](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#a11y) | The marker is presentational and not in the accessibility tree; a screen reader reads the full text. | a11y: "the accessible name of truncated text is the full text, with no ellipsis" (guard: a button, a clamped heading, a link); manual B16 | testdriver + manual | covered |
| TTC-51 | [#a11y](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#a11y) | Extended copy "must be reachable without a pointer". | manual B15; native demo (by eye) | manual | untestable automatically (as TTC-18) |
| TTC-52 | [#script](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#script) | Both commands fire the `copy` event once, with the same interface as any copy event; nothing tells the page which command ran. | selecting: "plain copy of a drag onto the ellipsis copies only the visible text, with one ordinary copy event"; api: "the copy event for a selection that includes an ellipsis is the same as for any other selection" (guard); manual B14; native demo | testdriver + automated + manual | partly: the extended command's event, by hand |
| TTC-53 | [#script](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#script) | A page can't add, remove, relabel, or turn off either command. | — | — | untestable: the absence of an API |
| TTC-54 | [#script](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#script) | A page that handles the event and calls `preventDefault()` sets the clipboard itself. | selecting: "after a drag onto the ellipsis, a page's copy handler that calls preventDefault() still sets the clipboard" | testdriver | partly: plain copy only |
| TTC-55 | [#script](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#script) | The Selection API is unchanged: `toString()` and the ranges describe the same selection, a marker adds no range, an endpoint on a marker is reported as its truncation point, the flag isn't exposed, and the extended range isn't exposed. | api: "a selection that ends where the ellipsis begins reports the same range and text", "a selection made by script that ends at the truncation point or inside the hidden run stays as it is …" (guards); selecting: TTC-3's subtests (`toString()`, one range), TTC-5 | automated + testdriver | covered (the extended range's absence: untestable, as TTC-53) |
| TTC-56 | [#interactions](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#interactions), [#privacy](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#privacy), [#security](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#security) | Informative: `visibility: hidden`, scrolling overflow, shadow trees and iframes, bidi, privacy, and security. Spoofed markers ("a page can draw its own '…' … which is ordinary text") are checked anyway. | selecting: "a line that fits draws no marker to select, and a \"…\" typed in the text is ordinary text"; api: "plain copy of a \"…\" typed in the text copies it" (guard); bidi as TTC-24, TTC-35 | testdriver + automated | n/a (informative) |
| TTC-57 | [#mixed-direction](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#mixed-direction), [#terms](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#terms) | On every line, whatever its directions, the truncation point is just before the first hidden character in document order; if all the hidden text comes before all the visible text, it is just after the last hidden character.<br><br>A piece the marker hides whole counts the same as one it cuts. | mixed: the twelve "…: a drag onto the ellipsis, a drag from it, and a double click on it are at the truncation point"; mixed-hit: all twelve | testdriver, hit testing | covered |
| TTC-58 | [#mixed-direction](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#mixed-direction) | With the marker at the end, the hidden run goes from the truncation point to the end of the line's content (or of the clamped box), visible text between hidden pieces included: plain copy from the start of the line's text through the marker contains no hidden text, and extended copy gives the whole line.<br><br>A selection between visible text inside the run and the marker goes to the truncation point, hidden text included. | mixed: the nine "…: plain copy from the start of the line through the ellipsis copies no hidden text", "plain copy from visible text inside the hidden run to the ellipsis …"; manual B25, B26 | testdriver + manual | partly: plain copy is checked; what extended copy takes, by hand |
| TTC-59 | [#mixed-direction](https://arronei.github.io/CSS-Additions/truncated-text-copy/spec/#mixed-direction) | An endpoint the user puts on a visible character stays there, also when the character is between two pieces the marker hides; the arrow keys step over the hidden characters only. | mixed: "a drag that ends on a visible character inside the hidden run ends at that character" | testdriver | covered; the arrow keys on such a line aren't tested, because browsers may move by the order of the text or of the screen there |

Counts:

- covered TTC-2, 3, 5, 7, 8, 9, 10, 11, 12, 13, 16, 17, 19, 21, 26, 28, 38, 40, 42, 49, 50, 55, 57
- 59 (24); partly TTC-6, 14, 15, 33, 34, 35, 37, 39, 41, 48, 52, 54
- 58 (13); untestable automatically TTC-4, 18, 22, 23, 24, 27, 29, 30, 31, 36, 43, 44, 46, 47, 51
- 53 (16); n/a TTC-1, 20, 25, 32, 45
- 56 (6)

## Changes to existing subtests (needs owner approval)

No subtest was renamed, and no assertion was removed or loosened. New cases are in new subtests.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| The file `truncated-text-copy-selection-api.html` | Not `.https.html`, so the page wasn't a secure context: `test_driver.set_permission()` for the clipboard was refused ("Permission can't be granted in current context") and the two copy subtests failed in every browser; the third passed without the feature. | Renamed to `truncated-text-copy-selection-api.https.html`; the three subtests keep their names and assertions. | A test bug: the asynchronous clipboard API that reads the copied text needs a secure context, as in visibility-visually-hidden's copy test.<br><br>The Chromium patch's `wpt_internal/truncated-text-copy/` copy still has the old name (patch/ isn't edited here); the next daily sync should take the new one. |
| api: "a selection that ends where the ellipsis begins reports the same range and text", "plain copy of a selection that ends at the ellipsis copies the visible text, with one copy event", "plain copy of a selection that covers the whole line still copies the hidden text" | Messages `toString()`, `rangeCount`, `focusNode`, `focusOffset`, `copy events`, or none. | Messages only: each says what the spec expects and the section. The file also loads [support/helpers.js](support/helpers.js) and links #multiple and #ui. All three are now listed in baseline-passes.json as guards. | They pass without the feature by design: plain copy and the Selection API must not change for selections made by script (#endpoint, #script, #ui). The positive checks are new, in selecting. |
| truncated-text-copy-manual.html (manual page) | 32 cases a person judged and recorded, with no check that each line was cut where its case said (at 100% zoom in Chromium, B5 and B6 were cut elsewhere: B5 ended in a space, B6 asked the tester to adjust the width; A7 and B7 showed no "gamma"; widths in whole `ch` were cut one character early or late), and no check that the feature was there. | Before a result can be recorded, each case checks by script that its line is cut where it says (and its `::selection` rule applies, its list items are all cut, the clamp hides the second paragraph, the cut is inside the link, the browser supports a string in `text-overflow`); the cases that need a selectable ellipsis (B1, B5, B6, B12, B13, B20, B21, B22, B24) also check for one, by hit testing (`ellipsis_is_one_position()` in helpers.js); the other spec cases, extended copy among them, aren't gated on it, because script can't detect the extended command and a browser can have it without a selectable ellipsis (the Chromium patch does).<br><br>Otherwise the case says why, and pass and fail are disabled (n/a and unsure stay); a pass or fail saved earlier is kept, never cleared, and marked stale on the page and in the export.<br><br>Widths are now N.5ch; B5 is 33.5ch ("the thi…"), B6 30.5ch (ends in a space, expected text given), A7/B7 use "alpha beta gamma delta epsilon" ("…beta gamma delta epsilon"); B19's button selects to the measured truncation point.<br><br>The export includes whether a selectable ellipsis was detected.<br><br>New spec cases B20 (the flag clears when the marker stops being drawn), B21 (a script change clears it), B22 (the attached word follows word rules), B23 (a string marker), B24 (drag and drop uses the plain selection).<br><br>Existing case IDs and titles are kept, and every expectation but B6's.<br><br>Changed: B6's steps and expectation (it asked the tester to adjust the width until a space touched the ellipsis, and expected "Only the hidden text arrives, with no word added. Write N/A if the browser never cuts on a space"; now the fixture cuts on a space, and it expects "Only the hidden text arrives, with no word added: `third quarter of the year.`"), B5's steps (they described the cut as "like 'Revenue grew strongly in the t…'", now "'Revenue grew strongly in the thi…'", the cut the fixture makes), and B7's steps (they now say what the line shows, "…beta gamma delta epsilon"); B5's and B7's expectations are unchanged. | Template item 4: manual pages self-check their preconditions. The old fixtures didn't produce the cuts their steps described in Chromium. |

## Polyfill expected failures

[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new; it was written with
`--update-expectations` after every failure was triaged.

Before this work, 2 of 3 subtests failed with the polyfill (the insecure-context bug above) and none was listed. Now
64 of 75 fail, all listed, each a polyfill gap; `--polyfill` exits 0 (run twice).

The 11 that pass are the guards. The polyfill README's differences list has the new entries 7–9.

| Subtests | Label | Why |
| --- | --- | --- |
| All 23 in selecting | polyfill gap | The polyfill leaves a person's selection where the browser puts it (its README, differences 1 and 2): a drag onto the ellipsis or a string marker ends inside the hidden text, a double click selects a word, Shift+→ and Shift+← step into the hidden text, so plain copy and drag and drop carry hidden characters.<br><br>A script could move those endpoints after the gesture, as the reference model below does, so this isn't a limit of script.<br><br>The subtests that check unchanged behavior fail at their positive precondition for the same reason. |
| All 23 in mixed | polyfill gap | As selecting: the drags and double clicks aren't moved to the truncation point. The polyfill's own command gives the whole of each of the twelve lines. |
| Both in hit, and all 12 in mixed-hit | polyfill gap | `caretPositionFromPoint()` isn't wrapped; a script could wrap it (the model does). |
| highlight-cleared-by-script, highlight-cleared-when-undrawn | polyfill gap | They fail at their precondition, as selecting does: the drag isn't moved to the truncation point. |
| highlight, highlight-gesture | polyfill gap | The polyfill doesn't highlight the ellipsis (highlight-gesture also fails at its precondition first).<br><br>The browser draws the ellipsis, and its `::selection` painting doesn't reach it, but a script could paint a `pointer-events: none` box over each ellipsis the selection includes, in the colors of `getComputedStyle(element, '::selection')`, which leaves hit testing alone and would match these reftests.<br><br>It wouldn't be the browser's own selection painting (it would have to track every selection and layout change, and wouldn't combine with decorations, shadows, or other highlights as selected text does), which is why the polyfill doesn't; it is still possible, so it's a gap, not a limit of script. |

## Mutation check

The polyfill passes only the guards (above), so mutants of it test the guards. To test the subtests of the feature, a
reference model of the spec's script-visible behavior is kept in
[support/reference-model.js](support/reference-model.js). It is **not a polyfill**, and no test or page loads it.

After a person's gesture it moves an endpoint that lies inside a hidden run to the truncation point, makes a double
click on a marker select it alone, makes Shift+→ at a truncation point step over the run and Shift+← at the end of the
run step back, keeps the box from scrolling, measures a `text-overflow` string as the helpers do, and wraps
`caretPositionFromPoint()`.

It passes 73 of 75 subtests: all but highlight and highlight-gesture, because it doesn't model the highlight. Each
variant was swapped in for `polyfill/truncated-text-copy.js` for a full `--polyfill` run, and the file was restored
and checked with `cmp`.

Every one of the 27 below was caught (failures beyond the model's, or beyond the polyfill's, in parentheses); all were
rerun on the final tests. The six about mixed direction were added with those tests, and were run on the two
mixed-direction files only.

The mutants marked "Model" were first written against an earlier draft of the model, in a scratch folder; their counts
are beyond that draft's failures.

An independent review's mutants were caught too: six more of the model (an inclusive run end, an anchor not moved, an
ellipsis added to a flagged copy, a double click that selects the hidden run, no line-clamp, a double click that
scrolls; 1–5 subtests each) and one of the polyfill, below.

| Mutant (the tempting mistake) | Caught by (examples) |
| --- | --- |
| Model: only markers at the end of a line are units (physical right side) | selecting: start of a line, its plain copy; hit (3) |
| Model: an endpoint on the ellipsis goes to the end of the hidden run, so the selection takes the hidden text | selecting: every drag subtest, plain copy, drag and drop, triple click, no-scroll; highlight-cleared-by-script, -when-undrawn (16) |
| Model: one marker per element, as the polyfill finds | selecting: several truncated lines (drag, Shift+Right); hit (3) |
| Model: only mouse gestures; Shift+arrow steps into the hidden text | selecting: Shift+Right at the end of a line, of several lines, of a clamped box (3) |
| Model: Shift+→ over a marker jumps to the end of the box, not the end of its run | selecting: "in a block with several truncated lines, Shift+Right … never lands past the end of that line's hidden run" (1) |
| Model: Shift+← isn't modeled, so it steps back into the hidden run | selecting: "Shift+Left from the end of a truncated line …" (1) |
| Model: on a line of mixed direction, the truncation point is where the ellipsis is drawn, next to the character it touches | mixed: lines cut in a word of the other direction, a word hidden whole before visible text, the visible character inside the run; mixed-hit (10) |
| Model: the truncation point is always after the last visible character in document order | mixed, mixed-hit: the same lines, and right-to-left text in a left-to-right line (12) |
| Model: a marker is always at the end | mixed, mixed-hit: a left-to-right line of right-to-left text (2) |
| Model: a marker is at the start whenever the line's first character is hidden | mixed, mixed-hit: the line that hides its first and last words (2) |
| Model: a clamped line of right-to-left text has its marker at the start | mixed, mixed-hit: the clamped box whose last line is right-to-left (2) |
| Model: every endpoint inside the hidden run moves to the truncation point, also one on visible text | mixed: "a drag that ends on a visible character inside the hidden run …" (1) |
| Model: a `text-overflow` string is measured as "…" | selecting: the drag, double click, and plain copy of a string marker (3) |
| Model: a double click selects the word the ellipsis cuts | selecting: double click, plain copy of only the ellipsis (2) |
| Model: selections made by script are moved too (the flag set by script) | api: "a selection made by script … stays as it is …", "plain copy of a selection that script ends inside the hidden run …" (2) |
| Model: hit testing unchanged | hit (2) |
| Model: the marker's hit area also covers the last visible character | hit: "… over visible characters … is unchanged" (1) |
| Plain copy adds the hidden text when the selection reaches the ellipsis (the rejected #alt-always) | api: several items, copy event, script end inside the run (3) |
| Two copy events: one for each serialization | api: several items, copy event, script end inside the run (3) |
| A flag on the copy event (the rejected #alt-event) | api: copy event (1) |
| Selecting reveals the hidden text by scrolling the box | api: "… doesn't show the hidden text, move, or scroll anything" (1) |
| The selection is extended over the hidden run when it reaches the ellipsis | api: script selection stays, several items, script end inside the run (3) |
| Plain copy leaves out hidden text ("copy what the user sees") | api: whole line, clamped box …, several items, copy event (4) |
| Plain copy appends "…" (the marker contributes characters) | api: whole line, clamped box …, several items, copy event, script end inside the run (5) |
| The ellipsis is added to the accessible name | a11y (1) |
| A typed "…" is taken for a marker and dropped from copies | api: "plain copy of a \"…\" typed in the text copies it" (1) |
| Plain copy trims a selection that script ended inside the hidden run back to the truncation point (the review's) | api: "plain copy of a selection that script ends inside the hidden run copies the text of its range, as today" (1) |

The highlight reftest was checked separately: against a reference in which the first two ellipses aren't highlighted
(what stock Chromium draws), the test matches within its fuzzy allowance, so the only difference from the real
reference is the two ellipses (394 pixels), and a highlight on the last line's ellipsis (a flag set by script) would
add about 190 more.

The clamped box's ellipsis highlighted in the root's `::selection` colors instead of the box's own rule differs from
the reference in 180 pixels, past the allowance of 40.

With the model, highlight-gesture differs in 200 pixels (the ellipsis isn't highlighted), and the two cleared-flag
reftests match; in stock Chromium all three show their failed precondition (about 22,000 pixels).

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged, except where an entry says it is settled.

1. **Left-to-right text in a right-to-left line.**

   Settled on 2026-12-25: #mixed-direction defines the truncation point and the hidden run for every line by document
   order, so left-to-right text in a right-to-left paragraph, which is cut at its logical start, has its marker at the
   start, as the tests and manual B7 already had it.

   On a line that mixes directions, the hidden run is still one range, which can contain visible text.
2. **Hit testing.** The spec says the marker "occupies one position" for selection purposes, but not what
   `caretPositionFromPoint()` (or `caretRangeFromPoint()`) returns for a point on it. The hit-testing test is
   tentative for that reason.

   The native demo and the manual page don't detect the feature with it: they use it only to gate the rows and cases
   that need a selectable ellipsis, because nothing else about that is observable without a gesture.

   Copy with hidden text can't be detected by script at all, so its rows and cases stay open in any browser that draws
   the ellipses.
3. **Plain copy of only the ellipsis.** "Copies the empty string": the spec doesn't say whether the clipboard is
   written with an empty string or left alone, nor whether the selection is collapsed (`isCollapsed`, `type`) when it
   includes only a marker. The test accepts an empty string or an unchanged clipboard, and checks `toString()` and the
   endpoints.
4. **"Plain copy copies what is visible in the items the selection ends in."** In #multiple this reads as if a
   selection that starts in the middle of a truncated item would copy only that item's visible text, but the same
   sentence says "as it does now", and today the item's hidden text after the start is in the range and is copied. The
   guard asserts today's result.
5. **Collapsed trailing white space at a clamp.** When the last line shown by `line-clamp` ends at a soft wrap, whether
   the collapsed space before the wrap is visible text or the first character of the hidden run isn't said; Chromium puts
   a drag on that ellipsis before the space. The tests avoid the case.
6. **Keyboard positions around an end marker.** "Steps over the marker in one key press" with "the marker occupies one
   position, the position of its hidden run" leaves open whether one Shift+→ from the truncation point puts the
   endpoint on the marker (the same boundary point, with the flag) or past the run. The test accepts either and only
   forbids stopping inside the run.
7. **Autoscroll.** Chromium scrolls an `overflow: hidden` box while a drag is held near its edge, which shows hidden
   text. #endpoint says marker selection doesn't scroll anything, but a drag that continues past the box's edge isn't
   on the marker; the spec could say whether autoscroll is suppressed while the pointer is over a marker.
8. **A select-all of the page.** Whether "Copy with hidden text" is offered for a select-all that already covers every
   hidden run (the polyfill's difference 5) follows from "includes", but a hint of "0 characters" would be odd; not
   tested.
