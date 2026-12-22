# The `::tooltip` pseudo-element: tests

Conformance tests for the [The `::tooltip` pseudo-element spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. The polyfill has its own self-checking
tests: see [the polyfill](../polyfill/). These are in [web-platform-tests](https://web-platform-tests.org/) format, so
they run from a WPT server or this repository's runner: [Running the tests](../../#tests) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, and
  what is still manual or untestable. Script can't see a displayed tooltip, so the automated tests read the style that
  `getComputedStyle(element, '::tooltip')` returns (the style the tooltip would have if it were displayed), and what the
  page can see around it: layout, the accessibility tree, and the requests the page makes. How a displayed tooltip looks
  and behaves is checked by the manual test and the native demo.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature.
  They are deliberate no-regression guards (malformed forms of the selector stay invalid). Every other subtest fails
  without the feature, so a pass means the browser does what the spec says: each assertion that something doesn't
  apply, isn't exposed, or doesn't change first checks, in the same subtest, that a `::tooltip` rule reaches the
  element's tooltip. If another subtest passes in a browser without the feature, that subtest is broken: `node
  tools/run-tests.mjs --baseline tooltip-pseudo`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 190 of the 200 subtests fail, as
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists; the 10 that pass are the guards. Each
  failure is labelled in REQUIREMENTS.md as a **limit of script** (impossible in JS), a **polyfill gap** (possible, not
  done), or a **polyfill bug** (wrong). All of them are polyfill gaps:
  - `::tooltip` and the tooltip system colors aren't in CSSOM: `getComputedStyle(element, '::tooltip')` returns an
    empty declaration, `CSS.supports()` and `@supports` don't know the selector or the colors, and `querySelector()`,
    `insertRule()`, `replaceSync()`, and `el.style` reject them (186 subtests);
  - the images and fonts a `::tooltip` rule names are fetched when the tooltip is displayed, not when the element is
    rendered (4 subtests).
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports `::tooltip`; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), and a displayed tooltip (its look, its delay and fade, dismissing it, the window's edges, forced colors) has checks by eye, disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's browsers, through the polyfill. It doesn't check a native implementation. |

## Manual tests

Run these in any browser, from a WPT server or this repository's runner's server: open one and follow what the page
says. Each step has Pass and Fail buttons; a step whose script precondition fails (the selector doesn't parse, or the
step's `::tooltip` rule doesn't reach its element) fails at once with its buttons disabled, and a step about something
the spec lets a browser leave out, which this browser has left out, passes at once with its buttons disabled.

- [tooltip-manual.html](tooltip-manual.html): a styled tooltip and its fade; the delay from `interest-delay-start`;
  properties that don't apply; line feeds, direction, and empty titles; colors that follow the element's color scheme;
  dismissible, hoverable, persistent, and a press that isn't delivered; the window's and a frame's edges; above the top
  layer; the originating element and SVG titles; validation messages aren't styled; a transparent tooltip doesn't take
  the pointer; unstyled tooltips should be persistent too; keyboard focus; no transition or animation events; keyframes
  can't escape the property list (passed as not applicable in a browser without the extended set, which the spec lets
  a user agent omit); forced colors; no request as a tooltip appears; touch screens; and a delay the element inherits.

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so. The tests share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/support/helpers.js).

| Test | What it checks |
| --- | --- |
| [tooltip-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-parsing.html) | ::tooltip is a pseudo-element that can end a compound selector, including after ::part() and pseudo-classes, in any case, and nothing follows it. `@supports` and style rules know it. TooltipText and TooltipBackground are system colors, valid wherever a color is. |
| [tooltip-computed-style.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-computed-style.html) | getComputedStyle(element, '::tooltip') returns the tooltip's style when none is displayed. It inherits from the originating element. Author declarations apply only for the tooltip properties, the extended set applies entirely or not at all, and the user agent's fixed values can't be changed by a rule or inherited from the element. The user agent style has no transition, because the delay is `interest-delay-start` on the element. |
| [tooltip-properties.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-properties.html) | Every longhand and shorthand of the core set applies. `max-width` or `max-height` applies when it is the property `max-inline-size` maps to in the tooltip's writing mode. Each longhand and shorthand of the extended set applies with the rest of it, or none does. Other properties, among them the delay properties, sizes, text properties the core set doesn't name, and properties named like longhands of the core and extended shorthands that aren't (`border-collapse`, `border-spacing`, `background-blend-mode`, `text-decoration-skip-ink`, `text-underline-offset`), are ignored. |
| [tooltip-cascade.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-cascade.html) | ::tooltip inherits from its originating element (not its parent), also properties that aren't tooltip properties, and `inherit` takes the element's value. The selector before ::tooltip chooses whose tooltip a rule styles, and specificity orders the rules. Nested rules, shadow trees and `:host::tooltip`, and `@starting-style`. The style follows changes to the element's class, attributes, and inherited style. |
| [tooltip-no-box.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-no-box.html) | With no tooltip displayed, getComputedStyle gives computed values, not a size or a position. A ::tooltip rule doesn't change the page's layout or scroll area, and no element matches ::tooltip. |
| [tooltip-system-colors.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-system-colors.html) | TooltipText and TooltipBackground follow the used color-scheme, a tooltip's default colors are those of its element's color scheme, and, with the extended set, `color-scheme` on ::tooltip chooses them. |
| [tooltip-images.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-images.html) | An image or a font that a ::tooltip rule needs is fetched when the element is rendered, and again when its style changes, with no tooltip displayed; an element that isn't rendered doesn't fetch it until it is. |
| [tooltip-accessibility.html](https://github.com/arronei/CSS-Additions/blob/main/tooltip-pseudo/tests/tooltip-accessibility.html) | With testdriver.js: the title stays the accessible name of an element with no other name, an element's own name and a name from content don't take the tooltip, and roles don't change, whatever ::tooltip declares. |
