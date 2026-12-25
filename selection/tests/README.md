# Selection behavior: tests

Conformance tests for the [Selection behavior spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  manual or untestable, and the questions that the spec settles.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: the
  invalid values. Every other subtest fails there. If another one passes, it's broken:
  `node tools/run-tests.mjs --baseline selection`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 70 subtests fail, as
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists, each a polyfill gap or a polyfill bug.
- [support/reference-model.js](support/reference-model.js) is **not a polyfill**, and no test or page loads it: it is the
  script model of the spec that the mutation check in REQUIREMENTS.md breaks, to check that the tests catch broken
  implementations.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. Every check reads NOT SUPPORTED without the feature, and behavior the feature must not change reads UNCHANGED. |
| [Polyfill demo](../polyfill/demo.html) | The behavior in any browser, with the polyfill's differences from the spec. It doesn't check a native implementation. |

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page says what
should happen.

- [selection-copy-manual.html](selection-copy-manual.html): what is highlighted and copied, and what script can't see:
  touch, find-in-page, text fragments, caret browsing, spelling suggestions, the browser's own commands, assistive
  technology, dragging to another application, and pasting beside a unit. Paste what you copied into the page, and it checks it. The page first
  checks by script that the browser does what each section needs, and disables the section if it doesn't.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../tests/) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [selection-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-parsing.html) | selection accepts individual, atomic, and skip, computes to the keyword, has the initial value individual, and isn't inherited. `off` and `user-select`'s values aren't accepted. |
| [selection-skip-script.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-skip-script.html) | A selection made by script leaves out a skipped element when its anchor isn't in it, and `toString()` shows it, while the range still holds the element. A selection anchored in the element holds it, but not a skipped element inside it. Selecting all the contents of an ancestor leaves out every skipped element, and skip has no effect in an editing host. |
| [selection-atomic-script.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-script.html) | Script can put the ends of a selection inside an atomic unit, and the range stays there, but the selection holds the whole unit. A nested atomic element is part of the outermost unit, a skipped element inside a unit is left out, and atomic has no effect on an editing host. |
| [selection-atomic-pointer.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-pointer.html) | A click in a unit collapses the selection at its nearer edge. A drag that starts or ends in a unit takes it whole or not at all, by the nearer edge. A double-click in a unit selects it, and a double-click on a word that touches a unit doesn't. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [selection-atomic-keyboard.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-keyboard.html) | <kbd>Shift</kbd>+<kbd>→</kbd> and <kbd>Shift</kbd>+<kbd>←</kbd> move over a unit in one step. In an editing host, the arrow keys move the caret over a unit in one step, and <kbd>Backspace</kbd> just after a unit deletes all of it. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [selection-skip-pointer.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-skip-pointer.html) | A drag over a skipped element leaves it out, and a drag that ends in one puts the focus at its nearer edge. A drag inside a skipped element selects it, also while another selection holds it in its range. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [selection-holds-script.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-holds-script.html) | What a selection made by script holds: whole units, by any part of them in the range, and no skipped elements, by where the anchor is, while the range, its ends, and the `Range` stringifier stay as they were. On every kind of element, and after the value changes. |
| [selection-user-select.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-user-select.html) | Each row of the spec's table of `user-select` and `selection` values. |
| [selection-atomic-geometry.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-geometry.html) | Which edge of a unit is nearer: by the half of its box, in right-to-left and vertical text, by the direction of the text around it, backwards, during the drag, inside one unit, with Shift and a click, and for units on several lines. `atomic` has no effect on an image. Uses `testdriver.js`. |
| [selection-atomic-words.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-words.html) | Moving by word or with `modify()`, double-clicks, and triple-clicks, with units that have spaces in them or touch other text. Uses `testdriver.js`. |
| [selection-atomic-editing.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-editing.html) | Clicks, arrow keys, Backspace, and Delete around a unit in an editing host, no effect on an editing host itself, an `input`, or a `textarea`, and an editing host or an `input` in a unit. Uses `testdriver.js`. |
| [selection-atomic-typing.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-typing.html) | Text typed beside a unit goes outside it, and deleting or typing over a selection that holds part of a unit removes the whole unit. Uses `testdriver.js`. |
| [selection-skip-pointer-ends.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-skip-pointer-ends.html) | Drags, clicks, double-clicks, and triple-clicks that end or start in a skipped element, or just beside it. Uses `testdriver.js`. |
| [selection-skip-keyboard.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-skip-keyboard.html) | Extending by character and by word past a skipped element, by line into one, and from inside one. Uses `testdriver.js`. |
| [selection-skip-editing.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-skip-editing.html) | `skip` has no effect in an editing host, a `contenteditable=false` element in one, a unit in one, or design mode. Uses `testdriver.js`. |
| [selection-select-all.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-select-all.html) | Select All leaves out every skipped element, also the first on the page, and takes everything in an editing host. Uses `testdriver.js`. |
| [selection-clipboard.https.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-clipboard.https.html) | Copy, cut, and drag, as text and as HTML, what a `copy` listener reads, and skipped form controls. Uses `testdriver.js`. |
| [selection-highlight-skip.html, -skip-anchored, -atomic, -image](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-highlight-skip.html) | Reftests: what is painted as selected. |
| [selection-shadow.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-shadow.html) | Skipped and atomic elements in and around shadow trees and slots. Uses `testdriver.js`. |
| [selection-documents.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-documents.html) | The property on an `iframe` has no effect in its document. Uses `testdriver.js`. |
| [selection-find.tentative.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-find.tentative.html) | A match that becomes the selection. Tentative: it uses `window.find()`. |
| [selection-unaffected.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-unaffected.html) | Layout, DOM, focus, clicks, roles, and names don't change. Uses `testdriver.js`. |
| [selection-animation.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-animation.html) | The property animates discretely. |

`support/selection.js` has the helpers these share: trusted clicks, drags, and keys, and a check that a selection's end
is at the edge of an element. Gestures are spaced out, so two presses at the same spot don't count as a double-click.
