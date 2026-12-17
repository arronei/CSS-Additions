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

## Notes for browser engines

- Chrome's hit testing already maps a point over the ellipsis to the truncated text. Making the ellipsis one atomic
  position at the start of the hidden run would give plain copy the spec's result.
- The extended range is computed from layout the engine already has: the truncation point is where text fragments
  stop being painted.
