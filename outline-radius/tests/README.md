# `outline-radius`: tests

Conformance tests for the [`outline-radius` spec](../spec/), for browsers that implement it. They test the spec, and
there is no polyfill. They're in [web-platform-tests](https://web-platform-tests.org/) format, so they run from a WPT
server: [Running the tests](../../#tests) says how. Select a test to read it.

| Test | What it checks |
| --- | --- |
| [outline-radius-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/outline-radius-parsing.html) | Parsing and computed values: `auto`, one to four lengths and percentages, an optional `/` and one to four more, no negative values, initial value `auto`, not inherited. |
| [outline-radius-explicit.html](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/outline-radius-explicit.html) | Reftest. An explicit radius rounds the outline of a square box like `border-radius` does when `outline-offset` is zero. |
| [outline-radius-zero.html](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/outline-radius-zero.html) | Reftest. A radius of zero keeps the outline square on an element that has a `border-radius`. |
| [outline-radius-auto.html](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/outline-radius-auto.html) | Reftest. `auto` draws the outline as if the property didn't exist. |
| [outline-radius-not-border.html](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/outline-radius-not-border.html) | Reftest, mismatch. An explicit radius changes the outline of a square box. |
| [outline-radius-overlap.html](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/outline-radius-overlap.html) | Reftest. Radii that are too big scale down together, so a huge radius on a square box gives a circle. |
| [outline-radius-percent.html](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/outline-radius-percent.html) | Reftest. A percentage is resolved against the outline's inner edge, so `50%` on a square box with an `outline-offset` is a circle. The reference draws the same ring with a `border-radius` box and no offset. |
| [outline-radius-replaced.html](https://github.com/arronei/CSS-Additions/blob/main/outline-radius/tests/outline-radius-replaced.html) | Reftest. An `<img>`, which can't have a pseudo-element, gets a shaped outline. |

Not tested yet: a negative `outline-offset`, an elliptical radius, a wrapped inline box, and the outer edge when
`outline-offset` isn't zero, because browsers don't agree on those yet ([csswg-drafts#7378](https://github.com/w3c/csswg-drafts/issues/7378)).
The reftests use zero offset so they test the spec, not that disagreement.
