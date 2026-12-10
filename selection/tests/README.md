# Selection behavior: tests

Conformance tests for the [Selection behavior spec](../spec/), for browsers that implement it. They test the spec, not
the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says. Each page says what
should happen.

- [selection-copy-manual.html](selection-copy-manual.html): what is highlighted and copied. Paste what you copied into
  the page, and it checks it.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [selection-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-parsing.html) | selection accepts individual, atomic, and skip, computes to the keyword, has the initial value individual, and isn't inherited. `off` and `user-select`'s values aren't accepted. |
| [selection-skip-script.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-skip-script.html) | A selection made by script leaves out a skipped element when its anchor isn't in it, and `toString()` shows it, while the range still holds the element. A selection anchored in the element holds it, but not a skipped element inside it. Selecting all the contents of an ancestor leaves out every skipped element, and skip has no effect in an editing host. |
| [selection-atomic-script.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-script.html) | Script can put the ends of a selection inside an atomic unit, and the range stays there, but the selection holds the whole unit. A nested atomic element is part of the outermost unit, a skipped element inside a unit is left out, and atomic has no effect on an editing host. |
| [selection-atomic-pointer.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-pointer.html) | A click in a unit collapses the selection at its nearer edge. A drag that starts or ends in a unit takes it whole or not at all, by the nearer edge. A double-click in a unit selects it, and a double-click on a word that touches a unit doesn't. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [selection-atomic-keyboard.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-atomic-keyboard.html) | <kbd>Shift</kbd>+<kbd>→</kbd> and <kbd>Shift</kbd>+<kbd>←</kbd> move over a unit in one step. In an editing host, the arrow keys move the caret over a unit in one step, and <kbd>Backspace</kbd> just after a unit deletes all of it. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |
| [selection-skip-pointer.html](https://github.com/arronei/CSS-Additions/blob/main/selection/tests/selection-skip-pointer.html) | A drag over a skipped element leaves it out, and a drag that ends in one puts the focus at its nearer edge. A drag inside a skipped element selects it, also while another selection holds it in its range. Sends trusted input with `testdriver.js`, so run it with `./wpt run`. |

`support/selection.js` has the helpers these share: trusted clicks, drags, and keys, and a check that a selection's end
is at the edge of an element. Gestures are spaced out, so two presses at the same spot don't count as a double-click.
