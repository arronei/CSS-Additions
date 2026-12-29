# `visibility: hidden-until-found`: tests

Conformance tests for the [`visibility: hidden-until-found` spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. They are in
[web-platform-tests](https://web-platform-tests.org/) format: [Tests](../../tests/) says how to run them.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec and the subtests that check it.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: near
  misses of the keyword, which must stay invalid.
- To see the behavior by hand, open the [native demo (no polyfill)](../demo/) or the [polyfill demo](../polyfill/demo.html).

| Test | What it checks |
| --- | --- |
| [visibility-hidden-until-found-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-hidden-until-found/tests/visibility-hidden-until-found-parsing.html) | The keyword, in any case, its computed value, near misses, and that it is inherited. |
| [visibility-hidden-until-found-root.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-hidden-until-found/tests/visibility-hidden-until-found-root.html) | What the value does to the root of the hidden contents: `position`, `display`, and `content-visibility`; no space in blocks, lines, flex and grid containers, tables, and scrollers; no hits, focus, `innerText`, or selection; which element is a root, also when its parent changes; `::before` and `::details-content`; animations. |
| [visibility-hidden-until-found-opening.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-hidden-until-found/tests/visibility-hidden-until-found-opening.html) | A link to a fragment opens an element with `hidden="until-found"` and a closed `details` element, also one in the other. A plain element stays hidden, and so does one whose style sheet still says so. |
| [visibility-hidden-until-found-find-in-page.tentative.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-hidden-until-found/tests/visibility-hidden-until-found-find-in-page.tentative.html) | Find doesn't match text in an element that nothing can open. It uses the non-standard `window.find()`, hence `.tentative`. |
| [visibility-hidden-until-found-accessibility.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-hidden-until-found/tests/visibility-hidden-until-found-accessibility.html) | Hidden text isn't part of an accessible name. |
| [visibility-hidden-until-found-paint.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-hidden-until-found/tests/visibility-hidden-until-found-paint.html) | Reftest. Nothing is painted, and no space is left. |

## Manual test

| Test | What to check |
| --- | --- |
| [visibility-hidden-until-found-find-in-page-manual.html](https://github.com/arronei/CSS-Additions/blob/main/visibility-hidden-until-found/tests/visibility-hidden-until-found-find-in-page-manual.html) | With the browser's find bar: a match opens an element with `hidden="until-found"` and a closed `details` element, and there is none in a plain element. |

## With the polyfill

15 of the 30 subtests pass with the polyfill. [expected-failures.json](../polyfill/expected-failures.json) lists the others,
and [REQUIREMENTS.md](REQUIREMENTS.md#expected-failures-with-the-polyfill) gives the reasons.
