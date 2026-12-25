# Copying truncated text: tests

Conformance tests for the [Copying truncated text spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking tests:
see [the polyfill](../polyfill/). These are in [web-platform-tests](https://web-platform-tests.org/) format, so they run
from a WPT server or this repository's runner: [Running the tests](../../tests/) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable. The two copy commands are browser interface, which a page can't open or read, so
  copy with hidden text and the context menu are checked by hand. What script can see is automated: where a person's
  drag, double click, or Shift+arrow puts the selection, what plain copy and drag and drop then carry, the copy event,
  hit testing, the highlight (reftests, some after a person's drag), and the behavior that must not change.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards: the Selection API, plain copy of selections made by script, the copy
  event, the layout, and the accessible name stay as they are. Every other subtest fails without the feature: each
  one that asserts that something is unchanged first checks, in the same subtest, that a drag onto the right part of
  an ellipsis ends at the truncation point, which today it doesn't (a reftest that starts with a drag says so in large
  red text when that check fails). If another subtest passes in a browser without the
  feature, that subtest is broken: `node tools/run-tests.mjs --baseline truncated-text-copy`, in a stock Chrome, fails
  and names it.
- With the polyfill (`--polyfill`), every subtest but the guards fails, as
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists, each a **polyfill gap** (a script could
  do it, and the polyfill doesn't): the person's selection isn't moved to the truncation point, hit testing isn't
  changed, and the ellipsis isn't highlighted. REQUIREMENTS.md and the [polyfill README](../polyfill/README.md) say
  more.
- [support/reference-model.js](support/reference-model.js) is **not a polyfill**, and no test or page loads it: it is
  the reference model of the spec's script-visible selection behavior that the mutation check in REQUIREMENTS.md swaps
  in for the polyfill, to check that the tests pass for a correct implementation and catch broken ones.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. Script can't detect the feature as a whole, so the banner says only whether the browser draws the ellipses every row needs, and each row checks the rest: the rows that need a selectable ellipsis (hit testing, your drag, double click, Shift+arrow, plain copy of a drag, the highlight) check for one by hit testing and read NOT SUPPORTED or CAN'T RUN HERE without it; each copy with hidden text is checked by script once you paste it; behavior the feature must not change reads UNCHANGED; the menus are checks by eye. |
| [Polyfill demo](../polyfill/demo.html) | Copy with hidden text as the polyfill offers it, a button and a shortcut, in any browser. It doesn't check a native implementation. |

## Manual tests

Run these in any browser, from a WPT server, this repository's runner's server, or this site: open one and follow what
the page says.

- [truncated-text-copy-manual.html](truncated-text-copy-manual.html): selecting the ellipsis, plain copy, and copy
  with hidden text, at the end and the start of a line, through a link, over several items and lines, with line clamp,
  on lines that mix left-to-right and right-to-left text, and with text the user can't select. Cases tagged "baseline" record what a browser does today, and cases tagged
  "spec" pass only in a browser that implements the proposal. Before a result can be recorded, the page checks by
  script that the case's line is cut where the case says, and, for the cases that need a selectable ellipsis (B1, B5,
  B6, B12, B13, B20–B22, B24–B26), that the ellipsis is one position (by hit testing, as the native demo does). Copy with
  hidden text can't be detected by script, so its cases stay open. When a check fails, the case says why and its pass
  and fail results are disabled; a pass or fail saved earlier is kept and marked stale, never cleared.

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so. They share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/support/helpers.js),
which finds each ellipsis from layout: the characters' boxes and the width of "…", or of a `text-overflow` string, in
the font. The tests that copy are `.https.html`, because reading the clipboard needs a secure context. The reftests
that start with a person's drag share
[support/highlight-after-gesture.js](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/support/highlight-after-gesture.js).

| Test | What it checks |
| --- | --- |
| [truncated-text-copy-selecting.https.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-selecting.https.html) | With real mouse and key input: a drag that ends or starts on any part of the ellipsis, at the end or the start of a line, of a clamped box, of one line of several, or inside a link, has its endpoint at the truncation point; a double click selects only the ellipsis; Shift+→ and Shift+← step over it in one press and never stop inside the hidden text, on one line of several (never past that line's run) or in a clamped box (never on a hidden line). The same for a `text-overflow` string, where the browser draws one. Plain copy then copies only the visible text, or nothing, with one ordinary copy event, and drag and drop carries the same text; nothing scrolls; a triple click and a page's copy handler work as today; text that fits draws no ellipsis, and a typed "…" is text. |
| [truncated-text-copy-selection-api.https.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-selection-api.https.html) | Guards, with selections made by script: the Selection API reports them as before, also after selectionchange; plain copy copies what it does today, of a selection ended inside the hidden run, across several items, a clamped box, several lines, and a link; the copy event is the same as for any selection; nothing scrolls; a typed "…" is copied. |
| [truncated-text-copy-hit-testing.tentative.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-hit-testing.tentative.html) | Tentative, because it is derived: `caretPositionFromPoint()` at any point on the ellipsis gives the truncation point, and over visible characters is unchanged. |
| [truncated-text-copy-mixed-direction.https.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-mixed-direction.https.html) | With real mouse input, on twelve lines that mix left-to-right and right-to-left text or run against their paragraph's direction (words of the other direction cut, hidden whole after the cut, or hidden whole before visible text; in elements; in a clamped box): drags onto and from the ellipsis and a double click on it are at the truncation point, the first hidden character in document order; plain copy from the start of the line copies no hidden text; a drag that ends on visible text inside the hidden run stays there, and one from there to the ellipsis copies what is between. The lines are in [support/mixed-direction.js](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/support/mixed-direction.js). |
| [truncated-text-copy-mixed-direction-hit-testing.tentative.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-mixed-direction-hit-testing.tentative.html) | Tentative, as above: `caretPositionFromPoint()` on the ellipsis of the same twelve lines. |
| [truncated-text-copy-highlight.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-highlight.html) | Reftest: a selection that runs past an ellipsis highlights it with the `::selection` style of the element that drew it (the root's for a line, the box's own rule for a clamped box), and the ellipsis at the end of a selection that script made isn't highlighted. |
| [truncated-text-copy-highlight-gesture.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-highlight-gesture.html) | Reftest with real mouse input: after a person's drag onto the ellipsis (the marker flag set), the ellipsis is highlighted, in its element's own `::selection` rule. |
| [truncated-text-copy-highlight-cleared-by-script.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-highlight-cleared-by-script.html) | Reftest with real mouse input: after a person's drag onto the ellipsis, script calls `extend()` with the same end, which clears the marker flag, so the ellipsis isn't highlighted. |
| [truncated-text-copy-highlight-cleared-when-undrawn.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-highlight-cleared-when-undrawn.html) | Reftest with real mouse input: after a person's drag onto the ellipsis, the line is widened so no ellipsis is drawn, then narrowed again; the flag was cleared, so the ellipsis isn't highlighted. |
| [truncated-text-copy-accessibility.html](https://github.com/arronei/CSS-Additions/blob/main/truncated-text-copy/tests/truncated-text-copy-accessibility.html) | Guard: the accessible name of truncated text is the full text, with no ellipsis. |
