# `touch-action` axes: requirements and tests

Every testable requirement in the [CSS Touch Action Axes
spec](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/), section by section, with the subtests that check it.

Summary: 9 requirements.

- **8 covered**
- **1 gap**

27 subtests in 3 files. None passes without the feature. The file names below leave out `touch-action-axes-`.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| TA-1 | [#values](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#values) | `pan-inline-axis` and `pan-block-axis` are values of `touch-action`, in any case and order, alone, together, and with `pinch-zoom`. | parsing.html: the 8 subtests for valid values, "CSS.supports agrees with parsing", "CSS Typed OM takes the new keywords" | automated | covered |
| TA-2 | [#values](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#values) | They can't be combined with the directions of the screen, `auto`, `none`, or `manipulation`. | parsing.html: "near misses and mixtures with directions of the screen are invalid" | automated | covered |
| TA-3 | [#values](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#values) | A movement along the axis scrolls, in either direction. | touch.html: "pan-block-axis in horizontal-tb scrolls along y only" and the 3 like it, "both keywords together allow both axes" | testdriver | covered |
| TA-4 | [#values](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#values) | A movement along the other axis doesn't, and the page gets its events. | touch.html: "pan-block-axis in horizontal-tb scrolls along y only" and the 3 like it | testdriver | covered |
| TA-5 | [#values](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#values) | Without `pinch-zoom`, two fingers don't zoom. | — | — | gap: the page can't be zoomed with testdriver |
| TA-6 | [#computed](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#computed) | The values compute to `pan-x` or `pan-y` by the element's own `writing-mode`. | computed.html: "the axes are the element's own in horizontal-tb" and the 4 like it, "the computed value follows a change of the writing mode", "the writing mode can come from a later or another declaration", "the axes of a pseudo-element are its own" | automated | covered |
| TA-7 | [#computed](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#computed) | An element and its ancestors are combined by the computed values. | touch.html: "an element and its ancestor are combined by the directions of the screen" | testdriver | covered |
| TA-8 | [#computed](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#computed) | `touch-action: inherit` takes the parent's computed value. | computed.html: "touch-action: inherit takes the direction of the screen" | automated | covered |
| TA-9 | [#computed](https://arronei.github.io/CSS-Additions/touch-action-axes/spec/#computed) | `direction` and sideways writing modes make no difference. | computed.html: "direction makes no difference", "the axes are the element's own in sideways-rl", "the axes are the element's own in sideways-lr" | automated | covered |

## Expected failures with the polyfill

5 of 27 subtests pass with the polyfill. The 22 in [expected-failures.json](../polyfill/expected-failures.json) fail for these reasons:

- **Limit of script** (21): `CSS.supports()` and `el.style` don't know the values, so all of parsing.html fails; and the polyfill sees a
  style attribute only after the script that sets it, so the tests in computed.html, which read the value at once, see `auto`.
- **Polyfill gap** (1): "both keywords together allow both axes" reads the value at once too, as its precondition.
