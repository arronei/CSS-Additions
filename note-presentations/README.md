# Note presentations

**Stage 0: Proposal.** [What the stages mean](../process/)

The CSS half of the [note element](https://arronei.github.io/HTML-Additions/note-element/spec/), which is an HTML proposal. The note element gives
HTML footnotes, written where they apply and collected at the end of their section. This proposal adds three more
ways to show the same notes, chosen in CSS without changing the markup. It began beside the note element in
HTML-Additions and moved here because everything in it is CSS: two values of `float` and their layout.

```html
<style>
  @media (min-width: 60em) { note { float: sidenote; } }
  @media (max-width: 30em) { note { float: popover; } }
</style>
<article>
  <p>Rust was first released in 2015.<note>Version 1.0. Earlier builds date from 2012.</note> It is ...</p>
</article>
```

- `float: sidenote` puts a note in the inline-end margin, level with the line that has its mark. It is 12em wide
  unless styled, takes no room from the text, and moves down when it would overlap an earlier sidenote, whichever
  paragraph that is in.
- `float: popover` hides a note until the reader activates its mark, then opens it beside the mark. Escape, a
  click outside, or the mark again closes it.
- In print, footnotes go to the foot of the page that has their mark, and popover notes become footnotes.
- A browser with only the note element drops both values, so the note stays a footnote.
  `@supports (float: sidenote)` tests for this document.

The spec's [alternate proposals](spec/#alternate-proposals) cover keeping all of this in the note element
document, keeping it beside the note element as an HTML proposal, a `note-display` property, and popover notes written with the `popover`
attribute. Its [open issues](spec/#open-issues) ask about sidenotes without room, find-in-page in hidden
popover notes, a sidenote's side, and depending on an HTML proposal.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A working JavaScript implementation, with its own copy of a polyfill for the note element, the [Polyfill demo](polyfill/demo.html), tests, and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks, checks that wait for a click, and checks by eye. It says whether the note element or the float values are missing. |
| [tests/](tests/) | Conformance tests for implementations, in [web-platform-tests](https://web-platform-tests.org/) format, with two manual pages and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. See [Running the tests](../tests/). |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=note-presentations), and the [patch file](patch/note-presentations.patch). |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
