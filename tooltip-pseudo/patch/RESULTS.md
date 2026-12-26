# The `::tooltip` pseudo-element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

200/200 proposal tests; web_tests: 8 tests ran as expected, 1 didn't: New failures: wpt_internal/tooltip-pseudo/edge-cases.html

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

18 tests: 16 passed, 1 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/tooltip-pseudo/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a nested element&#39;s tooltip doesn&#39;t inherit from an ancestor&#39;s tooltip
    assert_equals: inner tooltip inherits from its own originating element, not from #outer::tooltip expected &quot;rgb(10, 10, 10)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>16 passed</summary>

- `tooltip-pseudo/tests/tooltip-accessibility.html` (2/2 subtests)
- `tooltip-pseudo/tests/tooltip-cascade.html` (10/10 subtests)
- `tooltip-pseudo/tests/tooltip-computed-style.html` (64/64 subtests)
- `tooltip-pseudo/tests/tooltip-images.html` (4/4 subtests)
- `tooltip-pseudo/tests/tooltip-no-box.html` (3/3 subtests)
- `tooltip-pseudo/tests/tooltip-parsing.html` (29/29 subtests)
- `tooltip-pseudo/tests/tooltip-properties.html` (85/85 subtests)
- `tooltip-pseudo/tests/tooltip-system-colors.html` (3/3 subtests)
- `wpt_internal/tooltip-pseudo/tooltip-system-colors.html`
- `wpt_internal/tooltip-pseudo/tooltip-cascade.html`
- `wpt_internal/tooltip-pseudo/tooltip-images.html`
- `wpt_internal/tooltip-pseudo/tooltip-no-box.html`
- `wpt_internal/tooltip-pseudo/tooltip-properties.html`
- `wpt_internal/tooltip-pseudo/tooltip-computed-style.html`
- `wpt_internal/tooltip-pseudo/tooltip-parsing.html`
- `wpt_internal/tooltip-pseudo/tooltip-accessibility.html`

</details>

### Memory safety: Not passed

160 tests ran as expected, 3 didn't: 2 of them also fail without the feature. New failures: wpt_internal/tooltip-pseudo/edge-cases.html

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

164 tests: 160 passed, 1 skipped, 2 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/tooltip-pseudo/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a nested element&#39;s tooltip doesn&#39;t inherit from an ancestor&#39;s tooltip
    assert_equals: inner tooltip inherits from its own originating element, not from #outer::tooltip expected &quot;rgb(10, 10, 10)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a display: none &lt;span&gt;.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a &lt;div&gt; element.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>160 passed</summary>

- `wpt_internal/tooltip-pseudo/tooltip-cascade.html`
- `wpt_internal/tooltip-pseudo/tooltip-accessibility.html`
- `wpt_internal/tooltip-pseudo/tooltip-computed-style.html`
- `wpt_internal/tooltip-pseudo/tooltip-properties.html`
- `wpt_internal/tooltip-pseudo/tooltip-no-box.html`
- `wpt_internal/tooltip-pseudo/tooltip-parsing.html`
- `wpt_internal/tooltip-pseudo/tooltip-system-colors.html`
- `wpt_internal/tooltip-pseudo/tooltip-images.html`
- `external/wpt/css/css-color/parsing/color-invalid-hsl.html`
- `external/wpt/css/css-color/parsing/opacity-auto-computed.tentative.html`
- `external/wpt/css/css-color/parsing/color-valid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-named-color.html`
- `external/wpt/css/css-color/parsing/opacity-valid.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-valid-hsl.html`
- `external/wpt/css/css-color/parsing/color-invalid.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-valid.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color-opaque-alpha.html`
- `external/wpt/css/css-color/parsing/color-valid-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-rgb.html`
- `external/wpt/css/css-color/parsing/opacity-auto-valid.tentative.html`
- `external/wpt/css/css-color/parsing/alpha-color-computed.html`
- `external/wpt/css/css-color/parsing/color-valid-system-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-lab.html`
- `external/wpt/css/css-color/parsing/color-valid-lab.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-computed-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/contrast-color-function-calc-container.html`
- `external/wpt/css/css-color/parsing/color-computed-hwb.html`
- `external/wpt/css/css-color/parsing/color-mix-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-computed-named-color.html`
- `external/wpt/css/css-color/parsing/opacity-computed.html`
- `external/wpt/css/css-color/parsing/color-valid.html`
- `external/wpt/css/css-color/parsing/color-computed-powerless.html`
- `external/wpt/css/css-color/parsing/color-valid-hwb.html`
- `external/wpt/css/css-color/parsing/color-computed.html`
- `external/wpt/css/css-color/parsing/color-computed-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-color-function.html`
- `external/wpt/css/css-color/parsing/opacity-invalid.html`
- `external/wpt/css/css-color/parsing/relative-color-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-computed-none.html`
- `external/wpt/css/css-color/parsing/color-invalid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-hwb.html`
- `external/wpt/css/css-color/parsing/color-computed-hsl.html`
- `external/wpt/css/css-color/parsing/color-computed-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`

</details>

### Regressions: Passed

152 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

154 tests: 152 passed, 2 known failures.

#### Didn't pass or didn't run

- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a display: none &lt;span&gt;.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test documents all computed styles on a &lt;div&gt; element.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  -webkit-border-horizontal-spacing: 0px
  -webkit-border-image: none
  -webkit-border-vertical-spacing: 0px
  -webkit-box-align: stretch
  -webkit-box-decoration-break: slice
  -webkit-box-direction: normal
  -webkit-box-flex: 0
  -webkit-box-ordinal-group: 1
  -webkit-box-orient: horizontal
  -webkit-box-pack: start
  -webkit-box-reflect: none
  -webkit-font-smoothing: auto
  -webkit-line-break: auto</pre>

  </details>

<details markdown="1"><summary>152 passed</summary>

- `external/wpt/css/css-color/parsing/color-valid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-hsl.html`
- `external/wpt/css/css-color/parsing/color-computed-named-color.html`
- `external/wpt/css/css-color/parsing/opacity-valid.html`
- `external/wpt/css/css-color/parsing/relative-color-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-invalid-hwb.html`
- `external/wpt/css/css-color/parsing/color-invalid-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-hsl.html`
- `external/wpt/css/css-color/parsing/color-mix-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-valid-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-named-color.html`
- `external/wpt/css/css-color/parsing/opacity-auto-computed.tentative.html`
- `external/wpt/css/css-color/parsing/color-computed-none.html`
- `external/wpt/css/css-color/parsing/color-invalid-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-system-color.html`
- `external/wpt/css/css-color/parsing/color-computed-color-mix-function.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-invalid.html`
- `external/wpt/css/css-color/parsing/opacity-computed.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-valid.html`
- `external/wpt/css/css-color/parsing/color-computed-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-powerless.html`
- `external/wpt/css/css-color/parsing/color-invalid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-hwb.html`
- `external/wpt/css/css-color/parsing/alpha-color-computed.html`
- `external/wpt/css/css-color/parsing/color-computed-hsl.html`
- `external/wpt/css/css-color/parsing/opacity-auto-valid.tentative.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color-opaque-alpha.html`
- `external/wpt/css/css-color/parsing/color-valid-lab.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-invalid.html`
- `external/wpt/css/css-color/parsing/opacity-invalid.html`
- `external/wpt/css/css-color/parsing/color-computed-hex-color.html`
- `external/wpt/css/css-color/parsing/color-computed-relative-color.html`
- `external/wpt/css/css-color/parsing/color-valid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/contrast-color-function-calc-container.html`
- `external/wpt/css/css-color/parsing/color-valid-hwb.html`
- `external/wpt/css/css-color/parsing/color-invalid-rgb.html`
- `external/wpt/css/css-color/parsing/color-computed-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-computed.html`
- `external/wpt/css/css-color/parsing/color-valid.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-color-function.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`

</details>

### Security review: Passed

- Style-engine only.
- Parsing goes through the existing selector and color parsers (no new string handling in C++).
- No new IPC, no script during style or layout, no cross-origin data: getComputedStyle exposes only the cascaded style, not tooltip size or position.
- The UA sheet is a static resource.
- The new PseudoId and ValidPropertyFilter values stay within their bitfields (6-bit StyleType, 4-bit filter).

Ran 2026-12-26 04:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): [2/2] wpt_internal/tooltip-pseudo/tooltip-computed-style.html failed unexpectedly (asserts failed) New failures: wpt_internal/tooltip-pseudo/edge-cases.html, wpt_internal/tooltip-pseudo/tooltip-computed-style.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tooltip-pseudo`.

Ran 2026-12-18 05:42 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

4 tests: 1 passed, 1 skipped, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/tooltip-pseudo/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] specificity: an id selector before ::tooltip wins over a bare ::tooltip
    assert_equals: expected &quot;rgb(2, 2, 2)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] adding and removing a rule updates the computed style
    assert_equals: after adding the rule expected &quot;13px&quot; but got &quot;3.2px&quot;
  [FAIL] changing the title attribute re-evaluates the selector
    assert_equals: matches expected &quot;11px&quot; but got &quot;3.2px&quot;
  [FAIL] a nested element&#39;s tooltip doesn&#39;t inherit from an ancestor&#39;s tooltip
    assert_equals: outer tooltip expected &quot;rgb(3, 3, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] custom properties and var()
    assert_equals: custom property expected &quot;7px&quot; but got &quot;&quot;
  [FAIL] the font and border shorthands apply, margin doesn&#39;t
    assert_equals: font-size expected &quot;23px&quot; but got &quot;12.8px&quot;
  [FAIL] an originating element in a display: none subtree still has a tooltip style
    assert_equals: padding-top expected &quot;6px&quot; but got &quot;3.2px&quot;</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-computed-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 37 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] font-size applies to ::tooltip
    assert_equals: expected &quot;21px&quot; but got &quot;12.8px&quot;
  [FAIL] font-weight applies to ::tooltip
    assert_equals: expected &quot;700&quot; but got &quot;400&quot;
  [FAIL] font-style applies to ::tooltip
    assert_equals: expected &quot;italic&quot; but got &quot;normal&quot;
  [FAIL] font-family applies to ::tooltip
    assert_equals: expected &quot;monospace&quot; but got &quot;serif&quot;
  [FAIL] line-height applies to ::tooltip
    assert_equals: expected &quot;31px&quot; but got &quot;normal&quot;
  [FAIL] text-transform applies to ::tooltip
    assert_equals: expected &quot;uppercase&quot; but got &quot;none&quot;
  [FAIL] letter-spacing applies to ::tooltip</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1 passed</summary>

- `wpt_internal/tooltip-pseudo/tooltip-parsing.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Style-engine only.
- Parsing goes through the existing selector and color parsers (no new string handling in C++).
- No new IPC, no script during style or layout, no cross-origin data: getComputedStyle exposes only the cascaded style, not tooltip size or position.
- The UA sheet is a static resource.
- The new PseudoId and ValidPropertyFilter values stay within their bitfields (6-bit StyleType, 4-bit filter).

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
