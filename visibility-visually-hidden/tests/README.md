# `visibility: visually-hidden`: tests

Conformance tests for the [`visibility: visually-hidden` spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking
tests: see [the polyfill](../polyfill/test.html). These are in [web-platform-tests](https://web-platform-tests.org/)
format, so they run from a WPT server or this repository's runner: [Running the tests](../../tests/) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards (near misses of the keyword stay invalid). Every other subtest fails without
  the feature, so a pass means the browser does what the spec says: each assertion that something is hidden,
  unchanged, or has no effect first checks, in the same subtest, that the element is a visually hidden root (it
  computes to `position: absolute`, has a box, and can't be hit). If another subtest passes in a browser without the
  feature, that subtest is broken: `node tools/run-tests.mjs --baseline visibility-visually-hidden`, in a stock Chrome,
  fails and names it ("passes without the feature").
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the value, each behavior has a PASS, FAIL, or NOT SUPPORTED check where script can see it (UNCHANGED for behavior the value mustn't change, and a loud PASSES WITHOUT THE FEATURE if a check is broken), and a check by eye with a reference where it can't (painting, find-in-page, screen readers, the focus indicator). Checks by eye are disabled, reading NOT SUPPORTED, where the feature isn't there. |
| [Polyfill demo](../polyfill/demo.html) | The spec's examples running on the polyfill, in any browser. It doesn't check a native implementation. |

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so. They share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/support/helpers.js).
The value is set with classes in each page's style sheet.

| Test | What it checks |
| --- | --- |
| [visibility-visually-hidden-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-parsing.html) | `visually-hidden` is a value of `visibility`, in any ASCII case, serializes in lowercase, computes to itself, is inherited (also through `inherit` and `unset`), and is recognized by `CSS.supports()`. A descendant's own `visible` is kept as its computed value. Near misses stay invalid. |
| [visibility-visually-hidden-layout.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-layout.html) | A visually hidden root (also the root element, and an element whose parent sets `visible` inside a root) computes to `position: absolute` (unless it is already `fixed`), even over author `position` rules with `!important`, is blockified as any absolutely positioned box, sits at its static position or where its insets put it, takes up no space, and adds no scrollable overflow, nor do the boxes inside it. Its inline size is its max-content size, also in a narrow containing block and in vertical writing modes, within `min-` and `max-inline-size`, but only with `auto` size and insets. Descendants are laid out as usual inside it. Table cells, rows, captions, ruby annotations, and `display: contents` keep their place and take up no space, and their contents are laid out out of the flow. A child of a flex or grid container isn't an item, and sits at an absolutely positioned child's static position. The spec's skip link and fallback examples work. Only an author `visibility` rule undoes it. |
| [visibility-visually-hidden-interaction.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-interaction.html) | Visually hidden boxes can't be hit, by `elementFromPoint()`, `elementsFromPoint()`, or a real click, whatever their own `pointer-events`, even a descendant with `visibility: visible`. Visually hidden elements stay focusable and keep their places in the tab order, in both directions; a descendant with `visibility: hidden` or `collapse` can't take focus. `innerText` and the selection include the text, with line breaks around a root, and leave out a descendant with `visibility: hidden`; a root's own `innerText` is its rendered text. Uses testdriver.js for Tab and the click. |
| [visibility-visually-hidden-copy.https.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-copy.https.html) | Copying a selection across visually hidden text copies it. HTTPS, for the clipboard API that reads the result; uses testdriver.js for permissions and activation. |
| [visibility-visually-hidden-accessibility.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-accessibility.html) | Visually hidden text is in the accessibility tree: it names its ancestors, with spaces around a root's text, keeps its role, and works with `aria-labelledby`. A hidden header cell is still a column header, and a hidden image keeps its text alternative. `display: none`, `aria-hidden`, `content-visibility: hidden`, a descendant with `visibility: hidden`, and an ancestor with `visibility: force-hidden` still hide it from everyone. Uses testdriver.js to read the computed role and label. |
| [visibility-visually-hidden-other-features.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-other-features.html) | `checkVisibility()` returns true unless asked about `visibility`. Intersection Observer sees the whole box, at its natural size, but v2 never reports it visible. Scrolling into view, focus, and fragment navigation scroll to the box without revealing it. A hidden `iframe` runs and takes focus, and hidden `<audio>` keeps playing (a WAV file built in the page; uses testdriver.js for activation). A hidden popover, and a modal dialog inside a hidden element, stay visually hidden in the top layer. `visibility` animates discretely between `visible` and `visually-hidden`, with `position` changing at the same moment. Focus inside makes a `content-visibility: auto` ancestor relevant. |
| [visibility-visually-hidden-find-in-page.tentative.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-find-in-page.tentative.html) | Find doesn't match text in a visually hidden root or its descendants, even one with `visibility: visible`. Find-in-page has no API, so this uses the non-standard `window.find()` as a proxy, hence `.tentative`; the manual test below checks the find bar itself. |
| [visibility-visually-hidden-paint.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-paint.html) | Reftest. Nothing of a visually hidden box is painted, including its outline and a descendant with `visibility: visible`, and it leaves no gap in the line. |
| [visibility-visually-hidden-paint-content.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-paint-content.html) | Reftest. Nothing of any kind of content in a visually hidden box is painted: shadows, decorations, generated content, a list marker, scrollbars, form controls, an image, a canvas, an iframe, and positioned descendants. |
| [visibility-visually-hidden-paint-author-rules.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-paint-author-rules.html) | Reftest. Author rules that set `position`, `width`, `height`, `overflow`, `clip-path`, and `white-space` with `!important` don't make it visible or put it back in the flow. |
| [visibility-visually-hidden-paint-selection.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-paint-selection.html) | Reftest. Nothing of the selection is painted in a visually hidden box. |

## Manual tests

Some requirements have no web-exposed API. These pages are in WPT's manual test format: open them in the browser and
press Pass or Fail for each step. The test runner doesn't run them. Each step first checks by script that its target
is rendered and visually hidden; where it isn't, as in a browser without the feature (where "no matches" or a
description read from hidden text would look right), the step fails at once and its buttons are disabled.

| Test | What it checks |
| --- | --- |
| [visibility-visually-hidden-find-in-page-manual.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-find-in-page-manual.html) | Find-in-page doesn't match text in a visually hidden root, its descendants, or a descendant with `visibility: visible`. The polyfill can't do this. |
| [visibility-visually-hidden-assistive-technology-manual.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-visually-hidden/tests/visibility-visually-hidden-assistive-technology-manual.html) | With a screen reader or the accessibility inspector: speech, `aria-describedby`, a checkbox's states, `speak: never`, a hidden `iframe`'s content, and the browser's own focus indicator at a focused visually hidden button. |

## With the polyfill

`node tools/run-tests.mjs --polyfill visibility-visually-hidden` runs these tests against the polyfill. The subtests in
[expected-failures.json](../polyfill/expected-failures.json) fail, each for a reason
[REQUIREMENTS.md](REQUIREMENTS.md#polyfill-expected-failures) gives, labelled **limit of script** (a script can't do
it: the value in CSSOM, and so `CSS.supports()`, which the fallback example needs, and the computed `visibility`,
which the animation subtests read; find-in-page; scrollable overflow), **polyfill gap** (it could, but doesn't: author
rules that set `position` and the class's other properties still win, though a script could set the declarations
inline with `!important`; the natural size; the class's `clip-path`, which clips Intersection Observer's
intersection to nothing; table and ruby parts; `display: contents`; frames; the top layer; `checkVisibility()`; and
`force-hidden`, which Chromium lacks), or **polyfill bug** (it does something wrong: an author `visibility` rule on
the element doesn't undo it).
