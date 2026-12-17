# `visibility: visually-hidden`: tests

Conformance tests for the [`visibility: visually-hidden` spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see
[the polyfill](../polyfill/test.html). These are in [web-platform-tests](https://web-platform-tests.org/) format, so
they run from a WPT server: [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [visibility-visually-hidden-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-parsing.html) | `visually-hidden` is a value of `visibility`, computes to itself, is inherited, and is recognized by `CSS.supports()`. |
| [visibility-visually-hidden-layout.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-layout.html) | A visually hidden root computes to `position: absolute` (unless it is already `fixed`), is blockified, sits at its static position with its natural size, takes up no space, and adds no scrollable overflow. Only the root leaves the flow, and setting `visibility` undoes it. Its inline size is its max-content size. Table cells, rows, and captions keep their place in the table and take up no space, and a child of a flex container isn't a flex item. |
| [visibility-visually-hidden-interaction.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-interaction.html) | Visually hidden boxes can't be hit, even a descendant with `visibility: visible`. A visually hidden button stays focusable and in the tab order. `innerText` and the selection include the text, and leave out a descendant with `visibility: hidden`. Uses testdriver.js to press Tab. |
| [visibility-visually-hidden-accessibility.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-accessibility.html) | Visually hidden text is in the accessibility tree: it names its ancestors, keeps its role, and works with `aria-labelledby`. Uses testdriver.js to read the computed role and label. |
| [visibility-visually-hidden-paint.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-paint.html) | Reftest. Nothing of a visually hidden box is painted, including its outline and a descendant with `visibility: visible`, and it leaves no gap in the line. |

## Manual test

Find-in-page has no web-exposed API, so it has no automated test. Open a page with
`<p>Read the report <span style="visibility: visually-hidden">(opens in a new tab)</span>.</p>`, search for
"new tab", and check that the browser reports no match. The polyfill can't do this.
