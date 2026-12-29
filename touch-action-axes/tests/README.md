# `touch-action` axes: tests

Conformance tests for the [`pan-inline-axis` and `pan-block-axis` spec](../spec/), for browsers that implement it. They test the
spec, not the polyfill, and load no polyfill unless the URL has `?polyfill`. They are in
[web-platform-tests](https://web-platform-tests.org/) format: [Tests](../../tests/) says how to run them.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec and the subtests that check it.
- No subtest passes in a browser without the feature, so [baseline-passes.json](baseline-passes.json) is empty.
- To see the behavior by hand, open the [native demo (no polyfill)](../demo/) or the [polyfill demo](../polyfill/demo.html).

| Test | What it checks |
| --- | --- |
| [touch-action-axes-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/touch-action-axes/tests/touch-action-axes-parsing.html) | The keywords in any case and order, with `pinch-zoom`, and what is invalid. |
| [touch-action-axes-computed.html](https://github.com/arronei/CSS-Additions/blob/main/touch-action-axes/tests/touch-action-axes-computed.html) | The computed value in every writing mode, when the writing mode changes or comes from another rule, with `inherit`, `direction`, and on a pseudo-element. |
| [touch-action-axes-touch.html](https://github.com/arronei/CSS-Additions/blob/main/touch-action-axes/tests/touch-action-axes-touch.html) | With a finger: what scrolls and what doesn't, in horizontal and vertical text, and an element combined with its ancestor. |

## With the polyfill

[expected-failures.json](../polyfill/expected-failures.json) lists the subtests that fail with the polyfill, and
[REQUIREMENTS.md](REQUIREMENTS.md#expected-failures-with-the-polyfill) gives the reasons.
