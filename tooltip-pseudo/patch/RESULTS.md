# The `::tooltip` pseudo-element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

37/200 proposal tests; web_tests: 1 tests ran as expected, 8 didn't: New failures: wpt_internal/tooltip-pseudo/edge-cases.html, wpt_internal/tooltip-pseudo/tooltip-system-colors.html, wpt_internal/tooltip-pseudo/tooltip-accessibility.html, wpt_internal/tooltip-pseudo/tooltip-cascade.html, wpt_internal/tooltip-pseudo/tooltip-no-box.html, wpt_internal/tooltip-pseudo/tooltip-images.html, wpt_internal/tooltip-pseudo/tooltip-properties.html, wpt_internal/tooltip-pseudo/tooltip-computed-style.html

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

18 tests: 2 passed, 1 skipped, 15 failed.

#### Didn't pass or didn't run

- `tooltip-pseudo/tests/tooltip-accessibility.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the title is still the accessible name of an element with no other, whatever ::tooltip declares
  assert_equals: precondition: color, a tooltip property, should apply from the ::tooltip rule to &lt;button id=&quot;empty&quot; class=&quot;f1-tip&quot; title=&quot;Delete account&quot;&gt; (#cascade, #core-set) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  an element&#39;s own name, and a name from content around it, don&#39;t include the tooltip
  assert_equals: precondition: color, a tooltip property, should apply from the ::tooltip rule to the named button (#cascade, #core-set) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;</pre>

  </details>
- `tooltip-pseudo/tests/tooltip-cascade.html`: **failed** (2/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  inherit on ::tooltip takes the originating element&#39;s value, also for properties that don&#39;t inherit
  assert_equals: background-color: inherit takes the originating element&#39;s value, though background-color doesn&#39;t inherit (#cascade) expected &quot;rgb(10, 20, 30)&quot; but got &quot;rgb(240, 240, 240)&quot;
  FAIL  the spec&#39;s example: a tooltip takes the font and the custom properties of the element it describes
  assert_equals: border-inline-start applies to ::tooltip (#core-set, #example-inherit) expected &quot;solid&quot; but got &quot;none&quot;
  FAIL  the selector before ::tooltip chooses which tooltips a rule styles, and the cascade orders rules by specificity
  assert_equals: a compound before ::tooltip chooses whose tooltip a rule styles: .bar button::tooltip styles the button&#39;s (#lifecycle, #example-scope) expected &quot;rgb(1, 0, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  ::tooltip alone styles the tooltips of every element
  assert_equals: &lt;span id=&quot;titled&quot; title=&quot;T&quot;&gt;: ::tooltip with nothing before it applies to the tooltip of every element (#example-scope, #computed) expected &quot;yes&quot; but got &quot;&quot;
  FAIL  nested style rules can end in ::tooltip
  assert_equals: a nested rule with &amp; ending in ::tooltip applies (#pseudo; CSS Nesting) expected &quot;rgb(6, 6, 6)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  a rule in a shadow tree styles only the tooltips of that tree, and :host::tooltip the host&#39;s
  assert_equals: precondition: a ::tooltip rule in a shadow tree styles the tooltips of elements in that tree (#cascade) expected &quot;rgb(11, 11, 11)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  @starting-style rules for ::tooltip don&#39;t change its computed style
  assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;2px&quot; but got &quot;normal&quot;
  FAIL  the tooltip&#39;s style follows changes to the originating element&#39;s class, attributes, and inherited style
  assert_equals: once the originating element has the class, the rule for that class styles its tooltip: the style is that of the element as it is now (#computed, #cascade) expected &quot;rgb(6, 0, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;</pre>

  </details>
- `tooltip-pseudo/tests/tooltip-computed-style.html`: **failed** (3/64 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  font-size applies to ::tooltip
  assert_equals: font-size is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;21px&quot; but got &quot;12.8px&quot;
  FAIL  font-weight applies to ::tooltip
  assert_equals: font-weight is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;700&quot; but got &quot;400&quot;
  FAIL  font-style applies to ::tooltip
  assert_equals: font-style is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;italic&quot; but got &quot;normal&quot;
  FAIL  font-family applies to ::tooltip
  assert_equals: font-family is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;monospace&quot; but got &quot;serif&quot;
  FAIL  line-height applies to ::tooltip
  assert_equals: line-height is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;31px&quot; but got &quot;normal&quot;
  FAIL  text-transform applies to ::tooltip
  assert_equals: text-transform is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;uppercase&quot; but got &quot;none&quot;
  FAIL  letter-spacing applies to ::tooltip
  assert_equals: letter-spacing is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;2px&quot; but got &quot;3px&quot;
  FAIL  word-spacing applies to ::tooltip
  assert_equals: word-spacing is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;4px&quot; but got &quot;0px&quot;
  FAIL  direction applies to ::tooltip
  assert_equals: direction is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;rtl&quot; but got &quot;ltr&quot;
  FAIL  unicode-bidi applies to ::tooltip
  assert_equals: unicode-bidi is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;isolate&quot; but got &quot;normal&quot;
  FAIL  writing-mode applies to ::tooltip
  assert_equals: writing-mode is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;vertical-rl&quot; but got &quot;horizontal-tb&quot;
  FAIL  text-orientation applies to ::tooltip
  assert_equals: text-orientation is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;upright&quot; but got &quot;mixed&quot;
  FAIL  text-combine-upright applies to ::tooltip
  assert_equals: text-combine-upright is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;all&quot; but got &quot;none&quot;
  FAIL  background-color applies to ::tooltip
  assert_equals: background-color is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;rgb(10, 20, 30)&quot; but got &quot;rgb(240, 240, 240)&quot;
  FAIL  background-image applies to ::tooltip
  assert_equals: background-image is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;linear-gradient(rgb(255, 0, 0), rgb(0, 0, 255))&quot; but got &quot;none&quot;
  FAIL  color applies to ::tooltip
  assert_equals: color is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;rgb(40, 50, 60)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  box-shadow applies to ::tooltip
  assert_equals: box-shadow is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;rgb(0, 0, 0) 1px 2px 3px 0px&quot; but got &quot;rgba(0, 0, 0, 0.2) 1.6px 1.6px 3.2px 0px&quot;
  FAIL  text-shadow applies to ::tooltip
  assert_equals: text-shadow is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;rgb(0, 0, 0) 1px 2px 3px&quot; but got &quot;none&quot;
  FAIL  border-top-left-radius applies to ::tooltip
  assert_equals: border-top-left-radius is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;5px&quot; but got &quot;0px&quot;
  FAIL  border-top-style applies to ::tooltip
  assert_equals: border-top-style is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;dashed&quot; but got &quot;none&quot;
  FAIL  border-top-color applies to ::tooltip
  assert_equals: border-top-color is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;rgb(7, 8, 9)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  padding-top applies to ::tooltip
  assert_equals: padding-top is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;7px&quot; but got &quot;3.2px&quot;
  FAIL  padding-inline-start applies to ::tooltip
  assert_equals: padding-inline-start is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;9px&quot; but got &quot;6.4px&quot;
  FAIL  opacity applies to ::tooltip
  assert_equals: opacity is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;0.5&quot; but got &quot;1&quot;
  FAIL  max-inline-size applies to ::tooltip
  assert_equals: max-inline-size is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;200px&quot; but got &quot;none&quot;
  FAIL  transition-property applies to ::tooltip
  assert_equals: transition-property is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;opacity&quot; but got &quot;all&quot;
  FAIL  transition-duration applies to ::tooltip
  assert_equals: transition-duration is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;0.3s&quot; but got &quot;0s&quot;
  FAIL  transition-delay applies to ::tooltip
  assert_equals: transition-delay is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;0.1s&quot; but got &quot;0s&quot;
  FAIL  transform applies to ::tooltip
  assert_equals: transform is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;matrix(1, 0, 0, 1, 10, 0)&quot; but got &quot;none&quot;
  FAIL  transform-origin applies to ::tooltip
  assert_equals: transform-origin is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;0px 0px&quot; but got &quot;50% 50%&quot;
  FAIL  translate applies to ::tooltip
  assert_equals: translate is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;10px&quot; but got &quot;none&quot;
  FAIL  rotate applies to ::tooltip
  assert_equals: rotate is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;45deg&quot; but got &quot;none&quot;
  FAIL  scale applies to ::tooltip
  assert_equals: scale is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;2&quot; but got &quot;none&quot;
  FAIL  --tooltip-theme applies to ::tooltip
  assert_equals: --tooltip-theme is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;dark&quot; but got &quot;&quot;
  FAIL  content is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  position is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  top is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  inset-inline-start is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  margin-top is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  display is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  visibility is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  overflow-x is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  float is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  width is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  max-height is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  min-inline-size is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  pointer-events is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  user-select is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  forced-color-adjust is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  cursor is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  position-anchor is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  position-area is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  white-space is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  text-align is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  text-indent is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  z-index is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  a shorthand sets only the longhands that are tooltip properties
  assert_array_equals: all: unset sets only the tooltip properties: display and white-space keep the user agent&#39;s values, color inherits from the originating element, and padding is 0 (#cascade) expected property 2 to be &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot; (expected array [&quot;block&quot;, &quot;pre-line&quot;, &quot;rgb(1, 2, 3)&quot;, &quot;0px&quot;] got [&quot;block&quot;, &quot;pre-line&quot;, &quot;rgb(0, 0, 0)&quot;, &quot;3.2px&quot;])
  FAIL  shorthands of tooltip properties apply, and others don&#39;t
  assert_array_equals: padding, a shorthand of tooltip properties, applies; inset and margin, which aren&#39;t, are ignored (#cascade, #excluded) expected property 1 to be &quot;9px&quot; but got &quot;3.2px&quot; (expected array [&quot;auto&quot;, &quot;9px&quot;, &quot;0px&quot;] got [&quot;auto&quot;, &quot;3.2px&quot;, &quot;0px&quot;])
  FAIL  the extended set applies entirely or not at all
  assert_equals: precondition: color, a core tooltip property, should apply to #subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  shadow trees and ::part()
  assert_equals: a ::tooltip rule in a shadow tree styles the tooltips of elements in that tree (#cascade) expected &quot;rgb(1, 1, 1)&quot; but got &quot;rgb(240, 240, 240)&quot;
  FAIL  the user agent&#39;s fixed values replace the ones the originating element would pass on
  assert_equals: precondition: color, a tooltip property, should apply, so the rule reaches #ua-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;</pre>

  </details>
- `tooltip-pseudo/tests/tooltip-images.html`: **failed** (0/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an image that a ::tooltip rule names is fetched when the element is rendered
  assert_true: an image in a ::tooltip rule that applies to a rendered element with tooltip text is fetched then, with no tooltip displayed (#images) expected true got false
  FAIL  a font that the tooltip&#39;s text needs is fetched when the element is rendered
  assert_true: a font that the tooltip&#39;s text needs is fetched when the element is rendered, with no tooltip displayed (#images) expected true got false
  FAIL  a new image is fetched when the element&#39;s style changes so that its tooltip needs it
  assert_true: precondition: the first image is fetched when the element is rendered (#images) expected true got false
  FAIL  an element that isn&#39;t rendered doesn&#39;t fetch its tooltip&#39;s image until it is
  assert_true: precondition: the image of a rendered element&#39;s tooltip is fetched (#images) expected true got false</pre>

  </details>
- `tooltip-pseudo/tests/tooltip-no-box.html`: **failed** (1/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  with no tooltip displayed, getComputedStyle gives the computed values of ::tooltip, not a size or a position
  assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;20px&quot; but got &quot;12.8px&quot;
  FAIL  a ::tooltip rule doesn&#39;t change the layout or the scroll area of the page
  assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;300px&quot; but got &quot;3.2px&quot;</pre>

  </details>
- `tooltip-pseudo/tests/tooltip-properties.html`: **failed** (0/85 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  font-stretch applies to ::tooltip
  assert_equals: font-stretch is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;75%&quot; but got &quot;100%&quot;
  FAIL  font-variant-caps applies to ::tooltip
  assert_equals: font-variant-caps is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;small-caps&quot; but got &quot;normal&quot;
  FAIL  font-variant-numeric applies to ::tooltip
  assert_equals: font-variant-numeric is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;tabular-nums&quot; but got &quot;normal&quot;
  FAIL  font-variant-ligatures applies to ::tooltip
  assert_equals: font-variant-ligatures is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;no-common-ligatures&quot; but got &quot;normal&quot;
  FAIL  font-variant-east-asian applies to ::tooltip
  assert_equals: font-variant-east-asian is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;jis78&quot; but got &quot;normal&quot;
  FAIL  font-variant-position applies to ::tooltip
  assert_equals: font-variant-position is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;super&quot; but got &quot;normal&quot;
  FAIL  font-variant-alternates applies to ::tooltip
  assert_equals: font-variant-alternates is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;historical-forms&quot; but got &quot;normal&quot;
  FAIL  font-kerning applies to ::tooltip
  assert_equals: font-kerning is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;none&quot; but got &quot;auto&quot;
  FAIL  font-feature-settings applies to ::tooltip
  assert_equals: font-feature-settings is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;\&quot;liga\&quot; 0&quot; but got &quot;normal&quot;
  FAIL  font-variation-settings applies to ::tooltip
  assert_equals: font-variation-settings is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;\&quot;wght\&quot; 500&quot; but got &quot;normal&quot;
  FAIL  font-optical-sizing applies to ::tooltip
  assert_equals: font-optical-sizing is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;none&quot; but got &quot;auto&quot;
  FAIL  font-size-adjust applies to ::tooltip
  assert_equals: font-size-adjust is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;0.5&quot; but got &quot;none&quot;
  FAIL  font-synthesis-weight applies to ::tooltip
  assert_equals: font-synthesis-weight is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;none&quot; but got &quot;auto&quot;
  FAIL  font-synthesis-style applies to ::tooltip
  assert_equals: font-synthesis-style is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;none&quot; but got &quot;auto&quot;
  FAIL  font-synthesis-small-caps applies to ::tooltip
  assert_equals: font-synthesis-small-caps is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;none&quot; but got &quot;auto&quot;
  FAIL  font-palette applies to ::tooltip
  assert_equals: font-palette is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;dark&quot; but got &quot;normal&quot;
  FAIL  background-position-x applies to ::tooltip
  assert_equals: background-position-x is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;11px&quot; but got &quot;0%&quot;
  FAIL  background-position-y applies to ::tooltip
  assert_equals: background-position-y is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;12px&quot; but got &quot;0%&quot;
  FAIL  background-size applies to ::tooltip
  assert_equals: background-size is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;13px 14px&quot; but got &quot;auto&quot;
  FAIL  background-repeat applies to ::tooltip
  assert_equals: background-repeat is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;no-repeat&quot; but got &quot;repeat&quot;
  FAIL  background-clip applies to ::tooltip
  assert_equals: background-clip is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;content-box&quot; but got &quot;border-box&quot;
  FAIL  background-origin applies to ::tooltip
  assert_equals: background-origin is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;content-box&quot; but got &quot;padding-box&quot;
  FAIL  background-attachment applies to ::tooltip
  assert_equals: background-attachment is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;fixed&quot; but got &quot;scroll&quot;
  FAIL  border-right-width applies to ::tooltip
  assert_equals: border-right-width is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;3px&quot; but got &quot;0px&quot;
  FAIL  border-bottom-style applies to ::tooltip
  assert_equals: border-bottom-style is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;dotted&quot; but got &quot;none&quot;
  FAIL  border-left-color applies to ::tooltip
  assert_equals: border-left-color is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;rgb(20, 21, 22)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  border-bottom-right-radius applies to ::tooltip
  assert_equals: border-bottom-right-radius is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;6px&quot; but got &quot;0px&quot;
  FAIL  border-start-end-radius applies to ::tooltip
  assert_equals: border-start-end-radius is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;7px&quot; but got &quot;0px&quot;
  FAIL  border-block-end-color applies to ::tooltip
  assert_equals: border-block-end-color is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;rgb(23, 24, 25)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  border-inline-start-width applies to ::tooltip
  assert_equals: border-inline-start-width is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;4px&quot; but got &quot;0px&quot;
  FAIL  padding-right applies to ::tooltip
  assert_equals: padding-right is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;8px&quot; but got &quot;6.4px&quot;
  FAIL  padding-bottom applies to ::tooltip
  assert_equals: padding-bottom is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;9px&quot; but got &quot;3.2px&quot;
  FAIL  padding-left applies to ::tooltip
  assert_equals: padding-left is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;10px&quot; but got &quot;6.4px&quot;
  FAIL  padding-block-end applies to ::tooltip
  assert_equals: padding-block-end is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;11px&quot; but got &quot;3.2px&quot;
  FAIL  transition-timing-function applies to ::tooltip
  assert_equals: transition-timing-function is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;linear&quot; but got &quot;ease&quot;
  FAIL  transition-behavior applies to ::tooltip
  assert_equals: transition-behavior is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;allow-discrete&quot; but got &quot;normal&quot;
  FAIL  the shorthands of the core set apply to ::tooltip
  assert_array_equals: the font, background, border, border-radius, padding, and transition shorthands set tooltip properties only, so they apply (#core-set, #cascade) expected property 0 to be &quot;italic&quot; but got &quot;normal&quot; (expected array [&quot;italic&quot;, &quot;700&quot;, &quot;21px&quot;, &quot;31px&quot;, &quot;monospace&quot;, &quot;rgb(1, 1, 1)&quot;, &quot;linear-gradient(rgb(255, 0, 0), rgb(0, 0, 255))&quot;, &quot;3px&quot;, &quot;dashed&quot;, &quot;rgb(2, 2, 2)&quot;, &quot;5px&quot;, &quot;1px&quot;, &quot;4px&quot;, &quot;opacity&quot;, &quot;0.3s&quot;, &quot;linear&quot;, &quot;0.1s&quot;] got [&quot;normal&quot;, &quot;400&quot;, &quot;12.8px&quot;, &quot;normal&quot;, &quot;\&quot;Times New Roman\&quot;&quot;, &quot;rgb(240, 240, 240)&quot;, &quot;none&quot;, &quot;0px&quot;, &quot;none&quot;, &quot;rgb(0, 0, 0)&quot;, &quot;0px&quot;, &quot;3.2px&quot;, &quot;6.4px&quot;, &quot;all&quot;, &quot;0s&quot;, &quot;ease&quot;, &quot;0s&quot;])
  FAIL  max-width applies to ::tooltip in a horizontal writing mode, where it is max-inline-size
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  in a vertical writing mode, max-height applies to ::tooltip and max-width doesn&#39;t
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-vertical::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  the writing mode of ::tooltip itself decides whether max-width or max-height applies
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  height is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  inline-size is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  block-size is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  min-width is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  min-height is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  max-block-size is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  aspect-ratio is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  box-sizing is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  overflow-y is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  right is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  bottom is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  inset-block-start is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  margin-bottom is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  margin-inline-end is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  anchor-name is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  position-try-fallbacks is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  position-visibility is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  interest-delay-start is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  interest-delay-end is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  word-break is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  overflow-wrap is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  hyphens is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  text-wrap-mode is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  tab-size is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  text-align-last is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  vertical-align is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  contain is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  isolation is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  appearance is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  resize is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  column-count is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  list-style-type is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  content-visibility is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  mask-image is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  will-change is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  accent-color is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  caret-color is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  quotes is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  border-collapse is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  border-spacing is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  background-blend-mode is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  text-decoration-skip-ink is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  text-underline-offset is ignored on ::tooltip
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  every longhand of the extended set applies, or none does
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  FAIL  the shorthands of the extended set apply with it, or not at all
  assert_equals: precondition: color, a tooltip property in the same rule, should apply, so the rule reaches #props-subject::tooltip (#core-set, #cascade) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;</pre>

  </details>
- `tooltip-pseudo/tests/tooltip-system-colors.html`: **failed** (2/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  color-scheme on ::tooltip, where the extended set applies, chooses its system colors
  assert_equals: precondition: letter-spacing, a tooltip property, should apply from the ::tooltip rule (#cascade, #core-set) expected &quot;2px&quot; but got &quot;normal&quot;</pre>

  </details>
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
- `wpt_internal/tooltip-pseudo/tooltip-system-colors.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] color-scheme on ::tooltip, where the extended set applies, chooses its system colors
    assert_equals: precondition: letter-spacing, a tooltip property, should apply from the ::tooltip rule (#cascade, #core-set) expected &quot;2px&quot; but got &quot;normal&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the title is still the accessible name of an element with no other, whatever ::tooltip declares
    assert_equals: precondition: color, a tooltip property, should apply from the ::tooltip rule to &lt;button id=&quot;empty&quot; class=&quot;f1-tip&quot; title=&quot;Delete account&quot;&gt; (#cascade, #core-set) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] an element&#39;s own name, and a name from content around it, don&#39;t include the tooltip
    assert_equals: precondition: color, a tooltip property, should apply from the ::tooltip rule to the named button (#cascade, #core-set) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-cascade.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inherit on ::tooltip takes the originating element&#39;s value, also for properties that don&#39;t inherit
    assert_equals: background-color: inherit takes the originating element&#39;s value, though background-color doesn&#39;t inherit (#cascade) expected &quot;rgb(10, 20, 30)&quot; but got &quot;rgb(239, 239, 239)&quot;
  [FAIL] the spec&#39;s example: a tooltip takes the font and the custom properties of the element it describes
    assert_equals: border-inline-start applies to ::tooltip (#core-set, #example-inherit) expected &quot;solid&quot; but got &quot;none&quot;
  [FAIL] the selector before ::tooltip chooses which tooltips a rule styles, and the cascade orders rules by specificity
    assert_equals: a compound before ::tooltip chooses whose tooltip a rule styles: .bar button::tooltip styles the button&#39;s (#lifecycle, #example-scope) expected &quot;rgb(1, 0, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] ::tooltip alone styles the tooltips of every element
    assert_equals: &lt;span id=&quot;titled&quot; title=&quot;T&quot;&gt;: ::tooltip with nothing before it applies to the tooltip of every element (#example-scope, #computed) expected &quot;yes&quot; but got &quot;&quot;
  [FAIL] nested style rules can end in ::tooltip
    assert_equals: a nested rule with &amp; ending in ::tooltip applies (#pseudo; CSS Nesting) expected &quot;rgb(6, 6, 6)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] a rule in a shadow tree styles only the tooltips of that tree, and :host::tooltip the host&#39;s
    assert_equals: precondition: a ::tooltip rule in a shadow tree styles the tooltips of elements in that tree (#cascade) expected &quot;rgb(11, 11, 11)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] @starting-style rules for ::tooltip don&#39;t change its computed style
    assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;2px&quot; but got &quot;normal&quot;</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-no-box.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with no tooltip displayed, getComputedStyle gives the computed values of ::tooltip, not a size or a position
    assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;20px&quot; but got &quot;12.8px&quot;
  [FAIL] a ::tooltip rule doesn&#39;t change the layout or the scroll area of the page
    assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;300px&quot; but got &quot;3.2px&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-images.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an image that a ::tooltip rule names is fetched when the element is rendered
    assert_true: an image in a ::tooltip rule that applies to a rendered element with tooltip text is fetched then, with no tooltip displayed (#images) expected true got false
  [FAIL] a font that the tooltip&#39;s text needs is fetched when the element is rendered
    assert_true: a font that the tooltip&#39;s text needs is fetched when the element is rendered, with no tooltip displayed (#images) expected true got false
  [FAIL] a new image is fetched when the element&#39;s style changes so that its tooltip needs it
    assert_true: precondition: the first image is fetched when the element is rendered (#images) expected true got false
  [FAIL] an element that isn&#39;t rendered doesn&#39;t fetch its tooltip&#39;s image until it is
    assert_true: precondition: the image of a rendered element&#39;s tooltip is fetched (#images) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-properties.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 85 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] font-stretch applies to ::tooltip
    assert_equals: font-stretch is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;75%&quot; but got &quot;100%&quot;
  [FAIL] font-variant-caps applies to ::tooltip
    assert_equals: font-variant-caps is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;small-caps&quot; but got &quot;normal&quot;
  [FAIL] font-variant-numeric applies to ::tooltip
    assert_equals: font-variant-numeric is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;tabular-nums&quot; but got &quot;normal&quot;
  [FAIL] font-variant-ligatures applies to ::tooltip
    assert_equals: font-variant-ligatures is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;no-common-ligatures&quot; but got &quot;normal&quot;
  [FAIL] font-variant-east-asian applies to ::tooltip
    assert_equals: font-variant-east-asian is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;jis78&quot; but got &quot;normal&quot;
  [FAIL] font-variant-position applies to ::tooltip
    assert_equals: font-variant-position is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;super&quot; but got &quot;normal&quot;
  [FAIL] font-variant-alternates applies to ::tooltip</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-computed-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 61 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] font-size applies to ::tooltip
    assert_equals: font-size is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;21px&quot; but got &quot;12.8px&quot;
  [FAIL] font-weight applies to ::tooltip
    assert_equals: font-weight is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;700&quot; but got &quot;400&quot;
  [FAIL] font-style applies to ::tooltip
    assert_equals: font-style is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;italic&quot; but got &quot;normal&quot;
  [FAIL] font-family applies to ::tooltip
    assert_equals: font-family is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;monospace&quot; but got &quot;serif&quot;
  [FAIL] line-height applies to ::tooltip
    assert_equals: line-height is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;31px&quot; but got &quot;normal&quot;
  [FAIL] text-transform applies to ::tooltip
    assert_equals: text-transform is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;uppercase&quot; but got &quot;none&quot;
  [FAIL] letter-spacing applies to ::tooltip</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>2 passed</summary>

- `tooltip-pseudo/tests/tooltip-parsing.html` (29/29 subtests)
- `wpt_internal/tooltip-pseudo/tooltip-parsing.html`

</details>

### Memory safety: Not passed

153 tests ran as expected, 10 didn't: 2 of them also fail without the feature. New failures: wpt_internal/tooltip-pseudo/tooltip-accessibility.html, wpt_internal/tooltip-pseudo/tooltip-no-box.html, wpt_internal/tooltip-pseudo/tooltip-properties.html, wpt_internal/tooltip-pseudo/tooltip-computed-style.html, wpt_internal/tooltip-pseudo/tooltip-cascade.html, wpt_internal/tooltip-pseudo/tooltip-system-colors.html, wpt_internal/tooltip-pseudo/tooltip-images.html, wpt_internal/tooltip-pseudo/edge-cases.html

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

164 tests: 153 passed, 1 skipped, 2 known failures, 8 failed.

#### Didn't pass or didn't run

- `wpt_internal/tooltip-pseudo/tooltip-accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the title is still the accessible name of an element with no other, whatever ::tooltip declares
    assert_equals: precondition: color, a tooltip property, should apply from the ::tooltip rule to &lt;button id=&quot;empty&quot; class=&quot;f1-tip&quot; title=&quot;Delete account&quot;&gt; (#cascade, #core-set) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] an element&#39;s own name, and a name from content around it, don&#39;t include the tooltip
    assert_equals: precondition: color, a tooltip property, should apply from the ::tooltip rule to the named button (#cascade, #core-set) expected &quot;rgb(9, 8, 7)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-no-box.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with no tooltip displayed, getComputedStyle gives the computed values of ::tooltip, not a size or a position
    assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;20px&quot; but got &quot;12.8px&quot;
  [FAIL] a ::tooltip rule doesn&#39;t change the layout or the scroll area of the page
    assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;300px&quot; but got &quot;3.2px&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-properties.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 85 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] font-stretch applies to ::tooltip
    assert_equals: font-stretch is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;75%&quot; but got &quot;100%&quot;
  [FAIL] font-variant-caps applies to ::tooltip
    assert_equals: font-variant-caps is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;small-caps&quot; but got &quot;normal&quot;
  [FAIL] font-variant-numeric applies to ::tooltip
    assert_equals: font-variant-numeric is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;tabular-nums&quot; but got &quot;normal&quot;
  [FAIL] font-variant-ligatures applies to ::tooltip
    assert_equals: font-variant-ligatures is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;no-common-ligatures&quot; but got &quot;normal&quot;
  [FAIL] font-variant-east-asian applies to ::tooltip
    assert_equals: font-variant-east-asian is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;jis78&quot; but got &quot;normal&quot;
  [FAIL] font-variant-position applies to ::tooltip
    assert_equals: font-variant-position is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;super&quot; but got &quot;normal&quot;
  [FAIL] font-variant-alternates applies to ::tooltip</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-computed-style.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 61 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] font-size applies to ::tooltip
    assert_equals: font-size is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;21px&quot; but got &quot;12.8px&quot;
  [FAIL] font-weight applies to ::tooltip
    assert_equals: font-weight is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;700&quot; but got &quot;400&quot;
  [FAIL] font-style applies to ::tooltip
    assert_equals: font-style is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;italic&quot; but got &quot;normal&quot;
  [FAIL] font-family applies to ::tooltip
    assert_equals: font-family is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;monospace&quot; but got &quot;serif&quot;
  [FAIL] line-height applies to ::tooltip
    assert_equals: line-height is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;31px&quot; but got &quot;normal&quot;
  [FAIL] text-transform applies to ::tooltip
    assert_equals: text-transform is a tooltip property, so a declaration on ::tooltip applies (#core-set, #cascade) expected &quot;uppercase&quot; but got &quot;none&quot;
  [FAIL] letter-spacing applies to ::tooltip</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-cascade.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inherit on ::tooltip takes the originating element&#39;s value, also for properties that don&#39;t inherit
    assert_equals: background-color: inherit takes the originating element&#39;s value, though background-color doesn&#39;t inherit (#cascade) expected &quot;rgb(10, 20, 30)&quot; but got &quot;rgb(239, 239, 239)&quot;
  [FAIL] the spec&#39;s example: a tooltip takes the font and the custom properties of the element it describes
    assert_equals: border-inline-start applies to ::tooltip (#core-set, #example-inherit) expected &quot;solid&quot; but got &quot;none&quot;
  [FAIL] the selector before ::tooltip chooses which tooltips a rule styles, and the cascade orders rules by specificity
    assert_equals: a compound before ::tooltip chooses whose tooltip a rule styles: .bar button::tooltip styles the button&#39;s (#lifecycle, #example-scope) expected &quot;rgb(1, 0, 0)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] ::tooltip alone styles the tooltips of every element
    assert_equals: &lt;span id=&quot;titled&quot; title=&quot;T&quot;&gt;: ::tooltip with nothing before it applies to the tooltip of every element (#example-scope, #computed) expected &quot;yes&quot; but got &quot;&quot;
  [FAIL] nested style rules can end in ::tooltip
    assert_equals: a nested rule with &amp; ending in ::tooltip applies (#pseudo; CSS Nesting) expected &quot;rgb(6, 6, 6)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] a rule in a shadow tree styles only the tooltips of that tree, and :host::tooltip the host&#39;s
    assert_equals: precondition: a ::tooltip rule in a shadow tree styles the tooltips of elements in that tree (#cascade) expected &quot;rgb(11, 11, 11)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] @starting-style rules for ::tooltip don&#39;t change its computed style
    assert_equals: precondition: the ::tooltip rule applies (#cascade) expected &quot;2px&quot; but got &quot;normal&quot;</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-system-colors.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] color-scheme on ::tooltip, where the extended set applies, chooses its system colors
    assert_equals: precondition: letter-spacing, a tooltip property, should apply from the ::tooltip rule (#cascade, #core-set) expected &quot;2px&quot; but got &quot;normal&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-pseudo/tooltip-images.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an image that a ::tooltip rule names is fetched when the element is rendered
    assert_true: an image in a ::tooltip rule that applies to a rendered element with tooltip text is fetched then, with no tooltip displayed (#images) expected true got false
  [FAIL] a font that the tooltip&#39;s text needs is fetched when the element is rendered
    assert_true: a font that the tooltip&#39;s text needs is fetched when the element is rendered, with no tooltip displayed (#images) expected true got false
  [FAIL] a new image is fetched when the element&#39;s style changes so that its tooltip needs it
    assert_true: precondition: the first image is fetched when the element is rendered (#images) expected true got false
  [FAIL] an element that isn&#39;t rendered doesn&#39;t fetch its tooltip&#39;s image until it is
    assert_true: precondition: the image of a rendered element&#39;s tooltip is fetched (#images) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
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
- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `fast/css/getComputedStyle/computed-style-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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

<details markdown="1"><summary>153 passed</summary>

- `wpt_internal/tooltip-pseudo/tooltip-parsing.html`
- `external/wpt/css/css-color/parsing/color-computed-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color-opaque-alpha.html`
- `external/wpt/css/css-color/parsing/color-computed-named-color.html`
- `external/wpt/css/css-color/parsing/relative-color-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-valid.html`
- `external/wpt/css/css-color/parsing/color-invalid-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-valid-system-color.html`
- `external/wpt/css/css-color/parsing/color-computed-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-color-function.html`
- `external/wpt/css/css-color/parsing/color-mix-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/opacity-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-valid-hsl.html`
- `external/wpt/css/css-color/parsing/color-computed-none.html`
- `external/wpt/css/css-color/parsing/color-valid.html`
- `external/wpt/css/css-color/parsing/opacity-auto-valid.tentative.html`
- `external/wpt/css/css-color/parsing/color-computed-lab.html`
- `external/wpt/css/css-color/parsing/opacity-valid.html`
- `external/wpt/css/css-color/parsing/color-invalid-hwb.html`
- `external/wpt/css/css-color/parsing/color-valid-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-hwb.html`
- `external/wpt/css/css-color/parsing/alpha-color-computed.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-invalid.html`
- `external/wpt/css/css-color/parsing/color-invalid-named-color.html`
- `external/wpt/css/css-color/parsing/contrast-color-function-calc-container.html`
- `external/wpt/css/css-color/parsing/color-computed-powerless.html`
- `external/wpt/css/css-color/parsing/opacity-computed.html`
- `external/wpt/css/css-color/parsing/color-computed-hwb.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-computed-hsl.html`
- `external/wpt/css/css-color/parsing/color-computed.html`
- `external/wpt/css/css-color/parsing/color-invalid-hsl.html`
- `external/wpt/css/css-color/parsing/color-computed-relative-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-lab.html`
- `external/wpt/css/css-color/parsing/opacity-auto-computed.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`

</details>

### Regressions: Passed

152 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

154 tests: 152 passed, 2 known failures.

#### Didn't pass or didn't run

- `fast/css/getComputedStyle/computed-style-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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

<details markdown="1"><summary>152 passed</summary>

- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/css-color/parsing/color-valid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/opacity-valid.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-invalid.html`
- `external/wpt/css/css-color/parsing/opacity-computed.html`
- `external/wpt/css/css-color/parsing/color-invalid-hex-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-powerless.html`
- `external/wpt/css/css-color/parsing/color-invalid-named-color.html`
- `external/wpt/css/css-color/parsing/color-valid-hwb.html`
- `external/wpt/css/css-color/parsing/color-computed-none.html`
- `external/wpt/css/css-color/parsing/color-computed-named-color.html`
- `external/wpt/css/css-color/parsing/color-computed-hwb.html`
- `external/wpt/css/css-color/parsing/color-valid-lab.html`
- `external/wpt/css/css-color/parsing/color-mix-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-computed-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color-opaque-alpha.html`
- `external/wpt/css/css-color/parsing/color-computed.html`
- `external/wpt/css/css-color/parsing/color-invalid-hwb.html`
- `external/wpt/css/css-color/parsing/color-computed-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid.html`
- `external/wpt/css/css-color/parsing/color-valid-system-color.html`
- `external/wpt/css/css-color/parsing/color-valid-hsl.html`
- `external/wpt/css/css-color/parsing/opacity-invalid.html`
- `external/wpt/css/css-color/parsing/opacity-auto-valid.tentative.html`
- `external/wpt/css/css-color/parsing/opacity-auto-computed.tentative.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color.html`
- `external/wpt/css/css-color/parsing/relative-color-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-computed-lab.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-valid.html`
- `external/wpt/css/css-color/parsing/contrast-color-function-calc-container.html`
- `external/wpt/css/css-color/parsing/color-invalid-hsl.html`
- `external/wpt/css/css-color/parsing/color-computed-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-computed-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-computed-hsl.html`
- `external/wpt/css/css-color/parsing/color-valid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/alpha-color-computed.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`

</details>

### Security review: Passed

- Style-engine only.
- Parsing goes through the existing selector and color parsers (no new string handling in C++).
- No new IPC, no script during style or layout, no cross-origin data: getComputedStyle exposes only the cascaded style, not tooltip size or position.
- The UA sheet is a static resource.
- The new PseudoId and ValidPropertyFilter values stay within their bitfields (6-bit StyleType, 4-bit filter).

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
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
