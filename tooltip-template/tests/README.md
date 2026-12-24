# Tooltip templates: tests

Conformance tests for the [Tooltip templates spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).
These are in [web-platform-tests](https://web-platform-tests.org/) format, so they run from a WPT server or this
repository's runner: [Running the tests](../../tests/) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable. Script can't see a displayed tooltip or its tree, so the automated tests read
  whether a tooltip has a tooltip tree from the `white-space` of its box, which `getComputedStyle(element, '::tooltip')`
  returns as the style the tooltip would have if it were displayed: `normal` with a tree, `pre-line` without one
  (#slotting). They also read the box's other tooltip properties (for `:host` rules), the accessibility tree, and the
  requests the page makes. How a displayed tooltip and its tree look and behave is checked by the manual test and the
  native demo.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards (values that must stay invalid). Every other subtest fails without the
  feature, so a pass means the browser does what the spec says: each assertion that a template isn't used, or that
  something doesn't apply, isn't fetched, or doesn't change, comes with an assertion in the same subtest that the
  feature is there (the property parses, a template is used, or the template's image is fetched). If another subtest
  passes in a browser without the feature, that subtest is broken: `node tools/run-tests.mjs --baseline
  tooltip-template`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 89 of the 108 subtests fail, as
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists; the 19 that pass are the guards. Each
  failure is labelled in REQUIREMENTS.md as a **limit of script** (impossible in JS), a **polyfill gap** (possible, not
  done), or a **polyfill bug** (wrong). All of them are polyfill gaps:
  - `tooltip-template` isn't in CSSOM: `CSS.supports()` doesn't know it, `el.style` drops it, and
    `getComputedStyle(element, '::tooltip')` returns an empty declaration, so the property, the box's `white-space`,
    and a `:host` rule's declarations can't be read (81 subtests; the polyfill README's difference 7);
  - a template's images are fetched when its tooltip is first displayed, not when an element that uses it is rendered
    (8 subtests of tooltip-template-resources.html; difference 5).

  Two subtests of tooltip-template-slot.html would also meet a **polyfill bug** if they got past the first gap: the
  polyfill matches its element list by local name alone, so it keeps an HTML `title` or `g` and an SVG `div`
  (difference 9).
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports `tooltip-template`; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), and a displayed tooltip (the tree's look, a slot hidden later, inertness, the box's limits, the accessibility tree) has checks by eye, disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's browsers, through the polyfill. It doesn't check a native implementation. |

## Manual tests

Run these in any browser, from a WPT server or this repository's runner's server: open one and follow what the page
says. Each step has Pass and Fail buttons; a step whose script precondition fails (`tooltip-template` isn't supported,
or the step's template isn't used, or is used when it shouldn't be) fails at once with its buttons disabled.

- [tooltip-template-manual.html](tooltip-template-manual.html): a template; a missing template, or an element that
  isn't one; inheritance; no slot; a template that hides its slot, also at the end of an animation while it is
  displayed; inert content (no link, no controls, no focus, a press isn't delivered, no script, no style sheet fetched);
  only the listed elements render; named and second slots show their fallback; an arrow outside the box keeps the
  tooltip open; the box's limits (`position: fixed`, no scrolling, nothing paints outside the window); `:host` and the
  page; line feeds and indentation; data from the element and a component with its own template (the spec's
  examples); the accessibility tree; no request when a tooltip is displayed; no hover state in the tree; a change
  to the template applies from the next display; and the page's script can't reach a displayed tree or its animation
  (the step logs what it finds).

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so. The tests share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/support/helpers.js);
support/tip.svg, support/hide-slot.css, and support/noop.js are the resources they name.

| Test | What it checks |
| --- | --- |
| [tooltip-template-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-parsing.html) | tooltip-template accepts none or an ID selector, computes as specified, isn't inherited, and is a tooltip property. `CSS.supports()` knows its values, it cascades like a tooltip property, and it animates discretely. |
| [tooltip-template-white-space.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-white-space.html) | When a tooltip has a tooltip tree, the user agent style sheet gives the tooltip box white-space: normal instead of pre-line. getComputedStyle() reports the style the tooltip would have if displayed, so it reports normal when tooltip-template finds a template element, and pre-line when it finds none. |
| [tooltip-template-resolving.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-resolving.html) | Finding the template: by id, the first in tree order, only an HTML `template`, its contents and not its children, looked up again after each change. The id is a tree-scoped reference: a rule in a shadow tree searches that tree, a document rule (also through `::part()`) the document, and the reference keeps its tree as it is inherited. |
| [tooltip-template-slot.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-slot.html) | The tooltip slot is the first slot with no name or an empty one, anywhere in the tree and inside any HTML element of the list. A template with no tooltip slot, or one that hides it or an ancestor with display: none or a visibility other than visible, isn't used. Which style decides: the tree's own sheets, media queries, and inherited custom properties do; the page's sheets, its shadow trees' sheets, `::part()`, `::tooltip` and `:host` rules for properties that aren't tooltip properties, and container queries outside the tree don't. A slot inside an element a template can't contain is removed with it: the elements that run, embed, navigate, or take input, a nested `template`, every other HTML element that isn't on the list (`article`, `nav`, `ins`, `fieldset`, HTML's `title`, …), an HTML element with the name of a listed SVG element, and an element in another namespace with the name of a listed HTML one. The `popover` attribute, which has no effect in a tree, doesn't hide a slot. |
| [tooltip-template-host.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-host.html) | A `:host` rule in the template styles the tooltip box, only for the tooltip properties, and only when the template is used. A normal page declaration beats a normal `:host` one, and `:host !important` cascades as a shadow host's does. The tree's other rules don't style the box or the page, the box keeps its default style, and it still inherits from the element. |
| [tooltip-template-resources.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-resources.html) | A template's images, srcset, style-sheet images, and fonts are fetched when a rendered element with a title uses it, with no tooltip displayed, and not for elements that aren't rendered (they or an ancestor have `display: none`), have no title, or use no template, or for a template that isn't used. An image added to a template after its first fetch is fetched too. `link` and `@import`, elements a template can't contain (with a `script` that could run and an `img` inside one), URL attributes other than `src` and `srcset`, and event handler attributes have no effect. |
| [tooltip-template-inert.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-inert.html) | A `script` in a template isn't run, a custom element isn't upgraded and is removed, and the tree can't be reached through the document, `getElementById()`, `document.styleSheets`, or `getAnimations()`. |
| [tooltip-template-accessibility.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-template/tests/tooltip-template-accessibility.html) | With testdriver.js: the title stays the accessible name of an element with no other name, and an element's own name and a name from content take nothing from the template's text, `alt`, `aria-label`, or `role`. |
