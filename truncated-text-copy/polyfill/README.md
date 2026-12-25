# Copying truncated text polyfill

A working JavaScript implementation of [Copying Truncated Text](../spec/index.bs). It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

The spec adds a browser command, and a page can't add to the browser's context menu. So the polyfill offers
**Copy with hidden text** as a small button that appears beside a selection that includes an ellipsis, with the
number of characters it adds, and as the shortcut <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>. Plain copy is left
alone.

| File | What it is |
| --- | --- |
| [truncated-text-copy.js](truncated-text-copy.js) | The polyfill. One script, no dependencies, no build step. |
| [demo.html](demo.html) | Truncated file names, search results clamped to two lines, and an ellipsis inside a link, with what the page's `copy` event saw. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="truncated-text-copy.js"></script>
```

Nothing else: the polyfill works with the page's existing `text-overflow: ellipsis` and `line-clamp`. It finds the
ellipsis from layout. In an element whose text overflows with `text-overflow: ellipsis`, or that is line-clamped, the
truncation point is the first character laid out where the ellipsis is drawn, or past it. The hidden run goes from
there to the end of the line for `text-overflow`, and to the end of the box for `line-clamp`.

The command sets the selection to the extended copy range, runs the browser's own copy, and puts the selection back,
so the page sees one ordinary `copy` event and the text is serialized as any selection is: `user-select: none` and
`display: none` text stay out.

For tests and debugging, `TruncatedTextCopy.marker(element)` gives an element's truncation point and hidden run,
`TruncatedTextCopy.extendedRange(range)` the extended copy range, `TruncatedTextCopy.text(range)` the text the command
would copy, and `TruncatedTextCopy.copy()` runs the command on the selection.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom truncated-text-copy/polyfill/test.html | grep -E "PASS|FAIL"
```

All 12 tests pass in Chrome 158. The copy itself needs a user gesture, so try it on the demo page.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| Terminology: truncation marker, hidden run, truncation point, truncation container | `marker` |
| Copy with hidden text; More than one marker | `markersIn`, `extendedRange` |
| Selecting only the ellipsis | `hasVisibleText`, `attachedWord` |
| Where the hidden run starts and ends | `marker`, `endOfLine`: the run ends at the end of the line, or of the clamped box |
| Line clamping | `marker`: lines below the clamp, and the end of the last line |
| User interface | The button, `refresh`, the <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> listener |
| Script | `copy`: one `copy` event, from `document.execCommand('copy')` |

## Where the polyfill differs from the spec

1. **The ellipsis can't be selected or highlighted.** The browser draws it. A selection counts as including it when the
   selection reaches the truncation point. A selection that ends exactly where the visible text ends counts too,
   since the polyfill can't tell it from one that ends on the ellipsis.
2. **Plain copy isn't changed.** In Chrome, dragging onto the ellipsis puts the end of the selection inside the hidden
   text, at the character laid out under the pointer, so plain copy already includes a few hidden characters. The spec
   says an endpoint on the ellipsis stops where the visible text stops. The polyfill leaves plain copy as the browser
   does it.
3. **The ellipsis is found by measuring.** The truncation point comes from character positions and the width of "…"
   in the element's font, so a font that draws the ellipsis at another width can put it one character off. Only an
   ellipsis at the end of the text is found: one per element, in horizontal writing modes.
4. **The attached word** is looked for only in the text node that holds the truncation point, with `Intl.Segmenter`.
5. **When the command is offered.** The button appears only when the command adds text, so not for a select-all that
   already covers the hidden text. The spec offers the command whenever the selection includes an ellipsis.
6. **Not offered:** the context menu item, touch toolbars, and the extended "search for" and "share" commands.

The conformance tests found these too. They are listed in [expected-failures.json](expected-failures.json), and
[tests/REQUIREMENTS.md](../tests/REQUIREMENTS.md) says which subtests fail and why. "Limit of script" means a script
can't do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong.

7. **A person's selection isn't moved to the truncation point** (polyfill gap; 1 and 2 above). A drag that ends or
   starts on the ellipsis, a double click on it, and Shift+arrow keys leave the selection where the browser puts it,
   inside the hidden text, and plain copy of it includes hidden characters. A script could move those endpoints after
   the gesture, as the reference model in the mutation check of REQUIREMENTS.md
   ([tests/support/reference-model.js](../tests/support/reference-model.js), which isn't a polyfill) does. All 23
   subtests of `truncated-text-copy-selecting.https.html` fail for this, since the others there first check it: the
   drags, double clicks, and Shift+arrow keys at the end of a line, the start of a line, a clamped box, several lines,
   and a `text-overflow` string, plain copy and drag and drop of those selections. All 23 of
   `truncated-text-copy-mixed-direction.https.html`, on lines that mix text directions, fail for it too. So do the three reftests that start
   with a person's drag (`truncated-text-copy-highlight-gesture.html`, `-highlight-cleared-by-script.html`,
   `-highlight-cleared-when-undrawn.html`), which check first that the drag ends at the truncation point.
8. **Hit testing isn't changed** (polyfill gap). `document.caretPositionFromPoint()` at a point on the ellipsis still
   gives the hidden character under it, not the truncation point; a script could wrap it. Both subtests of
   `truncated-text-copy-hit-testing.tentative.html` fail, and all 12 of
   `truncated-text-copy-mixed-direction-hit-testing.tentative.html`.
9. **The ellipsis isn't highlighted** (polyfill gap; 1 above). The browser draws the ellipsis, and its `::selection`
   painting doesn't reach it, so `truncated-text-copy-highlight.html` fails (and `-highlight-gesture.html`, after its
   precondition). A script could paint a box with `pointer-events: none` over each ellipsis the selection includes, in
   the colors of `getComputedStyle(element, '::selection')` for the element that drew it, which leaves hit testing
   alone and would match these reftests; the polyfill doesn't. It still wouldn't be the browser's own `::selection`
   painting: it would have to track every selection change and layout change itself, and text decorations, shadows,
   and other highlights (`::target-text`, custom highlights) wouldn't combine with it as they do with selected text.

## Notes for browser engines

- Chrome's hit testing already maps a point over the ellipsis to the truncated text. Making the ellipsis one atomic
  position at the start of the hidden run would give plain copy the spec's result.
- The extended range is computed from layout the engine already has: the truncation point is where text fragments
  stop being painted. On a line that mixes text directions, take the first character in document order that isn't
  painted, not the end of the last painted fragment and not the place where the ellipsis is drawn.
