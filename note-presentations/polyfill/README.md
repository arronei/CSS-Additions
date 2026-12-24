# Note presentations polyfill

A working JavaScript implementation of [Note Presentations](../spec/index.bs), the CSS half of the
[note element](https://arronei.github.io/HTML-Additions/note-element/spec/) proposal. It exists to show that the spec's behavior can be built and is useful. It
isn't meant as a production library.

| File | What it is |
| --- | --- |
| [note-presentations.js](note-presentations.js) | The script to load. It turns on the sidenote and popover half of `note-element.js` and loads that script. It does nothing when the browser supports `float: sidenote` natively. |
| [note-element.js](note-element.js) | This proposal's own copy of a polyfill for the `note` and `notes` elements, which are an HTML proposal: the numbering, marks, and placement of notes, with sidenotes and popovers behind a switch. Don't load it directly. |
| [demo.html](demo.html) | The polyfill demo: one article shown as footnotes, sidenotes, popovers, or in place. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The conformance subtests that fail with the polyfill. The differences below name each one. |

## Use it

```html
<script src="note-presentations.js"></script>
<style>
  @media screen and (min-width: 60em) { note { float: sidenote; } }
</style>

<article>
  <p>Rust was first released in 2015.<note>Version 1.0.</note></p>
</article>
```

Load only `note-presentations.js`, and keep `note-element.js` beside it, because the first script loads the second
by its relative address.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=15000 --dump-dom note-presentations/polyfill/test.html | grep -E "PASS|FAIL"
node tools/run-tests.mjs --polyfill note-presentations
```

All 3 tests in `test.html` pass in Chrome (`node tools/run-polyfill-tests.mjs note-presentations`). With the polyfill, 69 of
the 90 [conformance subtests](../tests/) pass. The other 21 are expected failures, listed in
[expected-failures.json](expected-failures.json) and named under the differences below. To check a browser's own
implementation, with no polyfill, use the [native demo](../demo/).

## Where the polyfill differs from the spec

`note-element.js` builds the note element from ordinary elements: it inserts a `<note-call>` element where each
note was written and a `<note-marker>` element at the start of each note, and moves footnotes into a notes area.
Its other differences are below. Each one that a conformance subtest meets is marked as a **polyfill gap** (script could do
it, and the polyfill doesn't) or a **polyfill bug** (the polyfill does the wrong thing). None is a **limit of script**: a
scratch copy of the polyfill passed them all.

1. **`float` is rewritten.** `float: sidenote` and `float: popover` in `<style>` elements and `style` attributes
   become a `--note-float` custom property, and `@supports (float: sidenote)` is rewritten to match. Linked style
   sheets and `element.style.float` aren't rewritten: set `--note-float: sidenote` there instead.
   `CSS.supports()` and the computed value of `float` don't know the values either, and on an element that isn't a note
   an earlier `float: left` still applies, where the spec says `float` is `none` (polyfill gaps: the platform functions
   could be wrapped). Expected failures: 7 subtests of parsing.html, all but the ones about layout and `@supports`, and
   dynamic.html "changing float through the note's style object changes its presentation".
2. **A popover note gets a `popover` attribute**, which is removed when the note leaves that presentation,
   and like every moved note it gets `role` and `aria-labelledby` (polyfill gap: script could hide them from the page).
   Expected failure: popover.html "a popover note doesn't get a popover attribute".
3. **A sidenote is an ordinary float** with a negative margin as wide as the note, measured by script, so it can
   lag a resize by a frame. Two things go wrong (polyfill bugs). `clear` keeps sidenotes apart, so a sidenote also moves
   down for ordinary floats in its paragraph and for sidenotes that it wouldn't overlap, and doesn't for one in another block
   formatting context. In vertical text the
   margin is measured along the wrong axis. Expected failures: sidenote.html "a sidenote moves down only for the sidenotes that it
   would overlap", "a sidenote moves down for a sidenote in another block formatting context", "an ordinary float in the paragraph doesn't move a sidenote", and "a sidenote in vertical text is
   at the inline-end side, level with its line".
4. **Printing.** The page's screen styles still choose the presentation, except that popovers become footnotes.
   The polyfill doesn't place footnotes at the foot of each page.
5. **Find-in-page doesn't open a hidden popover note.** Script can't see or change what find-in-page searches, so
   a note that is a hidden popover is found only while it is open.
6. **The call and the marker are elements** (polyfill gap). `::footnote-call` and `::footnote-marker` rules don't apply:
   style `note-call` and `note-marker` instead. The polyfill could rewrite the selectors. Expected failures: calls.html,
   the two subtests "the call and the marker of a note with float: … are ::footnote-call and ::footnote-marker".
7. **A fragment inside a hidden popover note doesn't open it** (polyfill gap). The polyfill could listen for
   `hashchange`. Expected failure: fragment.html "following a link to an element inside a hidden popover note shows the
   note".
8. **`revert`** (polyfill gap). The polyfill's default styles are in an author style sheet, so `width: revert` on a sidenote
   goes past them to `auto`, not to `12em`. It could be rewritten as `float` is. Expected failure: sidenote.html "author
   styles win over the user agent style sheet's, and revert goes back to them".
9. **A click on the call of a shown note doesn't close it** (polyfill bug). The browser's light dismiss hides the note
   first, because `<note-call>` isn't a button that it knows, and then the polyfill's click listener shows it again. Enter
   and Escape work. Expected failures: popover.html "a click on the call toggles a popover note" and "a popover
   note that script shows is hidden as any other is".
10. **Events that script dispatches open a popover note** (polyfill bug). The listeners don't check `isTrusted`, so `click()` and dispatched
    events on a call show the note, where the spec says that only the user, or the popover methods, can. Expected failure: popover.html "events that
    script dispatches don't show a popover note".
11. **A note that script shows with `showPopover()` isn't at its call** (polyfill gap). The polyfill names the call as the
    anchor only when the call shows the note. It could give each call an `anchor-name`. Expected failure: popover.html "a
    popover note that script shows is at its call".

The file names above drop the `note-presentations-` prefix.

## Notes for browser engines

- **Sidenotes.** A float whose margin box takes no room in the line, so it always sits level with its call, and
  `clear` keeps sidenotes from overlapping.
- **Popovers.** The note behaves like an `auto` popover with its call as the invoker and implicit anchor.
