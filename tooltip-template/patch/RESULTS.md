# Tooltip templates patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-30 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

82/108 proposal tests; web_tests: 5 tests ran as expected, 4 didn't: New failures: wpt_internal/tooltip-template/tooltip-template-inert.html, wpt_internal/tooltip-template/tooltip-template-resources.html, wpt_internal/tooltip-template/tooltip-template-host.html, wpt_internal/tooltip-template/tooltip-template-slot.html

Ran 2026-12-30 07:16 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

18 tests: 9 passed, 1 skipped, 8 failed.

#### Didn't pass or didn't run

- `tooltip-template/tests/tooltip-template-host.html`: **failed** (4/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a :host rule in the template styles the tooltip box
  assert_equals: a :host rule in the template applies to the tooltip box (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(240, 240, 240)&quot;
  FAIL  :host declarations apply to the box only for the tooltip properties
  assert_equals: background-color, a tooltip property, applies from :host (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(240, 240, 240)&quot;
  FAIL  a normal ::tooltip declaration in the page beats a normal :host declaration
  assert_equals: precondition: the :host rule applies where the page declares nothing (#encapsulation) expected &quot;7px&quot; but got &quot;0px&quot;
  FAIL  :host !important declarations take part in the cascade as a shadow host&#39;s do
  assert_equals: an !important declaration beats every normal one, so an !important :host declaration beats a normal ::tooltip declaration in the page (#encapsulation, as for a shadow host; CSS Cascade) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 160)&quot;
  FAIL  :host rules apply only when the template is used
  assert_equals: precondition: with a tooltip slot, the :host rule applies (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(240, 240, 240)&quot;</pre>

  </details>
- `tooltip-template/tests/tooltip-template-inert.html`: **failed** (2/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a script element in a template isn&#39;t run
  assert_true: precondition: the template&#39;s img is fetched, so the user agent has processed the template (#resources) expected true got false
  FAIL  a custom element in a template isn&#39;t upgraded, and is removed with its descendants
  assert_true: precondition: the template&#39;s img is fetched, so the user agent has processed the template (#resources) expected true got false</pre>

  </details>
- `tooltip-template/tests/tooltip-template-resources.html`: **failed** (0/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an img in a template is fetched when an element that uses the template is rendered
  assert_true: an img in the template is fetched when an element that has tooltip text and uses the template is rendered, with no tooltip displayed (#resources) expected true got false
  FAIL  srcset on img and on a picture&#39;s source is fetched when an element that uses the template is rendered
  assert_true: srcset on a source child of picture is a URL attribute that keeps its effect, and its image is fetched when the element is rendered (#allowed, #resources) expected true got false
  FAIL  an image named by the template&#39;s style sheet is fetched when an element that uses the template is rendered
  assert_true: an image that the template&#39;s style sheet names, for an element of the tree, is fetched when an element that uses the template is rendered (#resources) expected true got false
  FAIL  a font that the template&#39;s text needs is fetched when an element that uses the template is rendered
  assert_true: a font that the template&#39;s text needs is fetched when an element that uses the template is rendered (#resources) expected true got false
  FAIL  an element that isn&#39;t rendered doesn&#39;t fetch its template&#39;s image until it is
  assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  FAIL  an element inside a display: none ancestor isn&#39;t rendered, and doesn&#39;t fetch its template&#39;s image until it is
  assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  FAIL  a template&#39;s images are fetched only for a rendered element with tooltip text that uses it
  assert_true: precondition: the image of a template that a rendered element with a title uses is fetched (#resources) expected true got false
  FAIL  a template that isn&#39;t a tooltip template fetches nothing
  assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  FAIL  an image added to a template after its resources were fetched is fetched too, with no tooltip displayed
  assert_true: precondition: the template&#39;s first img is fetched when the element is rendered (#resources) expected true got false
  FAIL  a link element and @import in a template aren&#39;t fetched and don&#39;t apply
  assert_true: precondition: the template&#39;s img is fetched, so the template was processed (#resources) expected true got false
  FAIL  elements a template can&#39;t contain fetch nothing
  assert_true: precondition: the template&#39;s img is fetched (#resources) expected true got false
  FAIL  URL attributes in a template have no effect, except src and srcset
  assert_true: precondition: src on img keeps its effect, and its image is fetched (#allowed, #resources) expected true got false
  FAIL  event handler attributes in a template have no effect
  assert_true: precondition: the template&#39;s img is fetched (#resources) expected true got false</pre>

  </details>
- `tooltip-template/tests/tooltip-template-slot.html`: **failed** (13/19 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template
  assert_equals: only the first slot with no name is the tooltip slot; it is hidden, so the template isn&#39;t used, though a later slot is visible (#terms, #slotting, #slot-required): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  FAIL  a template that hides its slot isn&#39;t used
  assert_equals: the tooltip slot has display: none, so the template wouldn&#39;t show the text and isn&#39;t used (#resolving step 4, #slot-required): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  FAIL  a template that hides an ancestor of its slot isn&#39;t used
  assert_equals: an ancestor of the tooltip slot in the tree has display: none, so the template isn&#39;t used (#resolving step 4): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  FAIL  custom properties inherit into the tree from the tooltip box and the originating element
  assert_equals: a custom property of the originating element inherits through the tooltip box into the tree, where it hides the slot (#encapsulation): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  FAIL  media queries in the tree&#39;s style sheets are evaluated against the document
  assert_equals: a media query in the tree&#39;s style sheet is evaluated against the originating element&#39;s document, so one that is true hides the slot (#encapsulation): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  FAIL  the popover attribute has no effect, so it doesn&#39;t hide a slot
  assert_equals: precondition: HTML&#39;s user agent style applies in the tree, so a hidden ancestor hides the slot (#resolving step 4): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-inert.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a script element in a template isn&#39;t run
    assert_true: precondition: the template&#39;s img is fetched, so the user agent has processed the template (#resources) expected true got false
  [FAIL] a custom element in a template isn&#39;t upgraded, and is removed with its descendants
    assert_true: precondition: the template&#39;s img is fetched, so the user agent has processed the template (#resources) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-resources.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an img in a template is fetched when an element that uses the template is rendered
    assert_true: an img in the template is fetched when an element that has tooltip text and uses the template is rendered, with no tooltip displayed (#resources) expected true got false
  [FAIL] srcset on img and on a picture&#39;s source is fetched when an element that uses the template is rendered
    assert_true: srcset on a source child of picture is a URL attribute that keeps its effect, and its image is fetched when the element is rendered (#allowed, #resources) expected true got false
  [FAIL] an image named by the template&#39;s style sheet is fetched when an element that uses the template is rendered
    assert_true: an image that the template&#39;s style sheet names, for an element of the tree, is fetched when an element that uses the template is rendered (#resources) expected true got false
  [FAIL] a font that the template&#39;s text needs is fetched when an element that uses the template is rendered
    assert_true: a font that the template&#39;s text needs is fetched when an element that uses the template is rendered (#resources) expected true got false
  [FAIL] an element that isn&#39;t rendered doesn&#39;t fetch its template&#39;s image until it is
    assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  [FAIL] an element inside a display: none ancestor isn&#39;t rendered, and doesn&#39;t fetch its template&#39;s image until it is
    assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  [FAIL] a template&#39;s images are fetched only for a rendered element with tooltip text that uses it
    assert_true: precondition: the image of a template that a rendered element with a title uses is fetched (#resources) expected true got false</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-host.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a :host rule in the template styles the tooltip box
    assert_equals: a :host rule in the template applies to the tooltip box (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(239, 239, 239)&quot;
  [FAIL] :host declarations apply to the box only for the tooltip properties
    assert_equals: background-color, a tooltip property, applies from :host (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(239, 239, 239)&quot;
  [FAIL] a normal ::tooltip declaration in the page beats a normal :host declaration
    assert_equals: precondition: the :host rule applies where the page declares nothing (#encapsulation) expected &quot;7px&quot; but got &quot;0px&quot;
  [FAIL] :host !important declarations take part in the cascade as a shadow host&#39;s do
    assert_equals: an !important declaration beats every normal one, so an !important :host declaration beats a normal ::tooltip declaration in the page (#encapsulation, as for a shadow host; CSS Cascade) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 160)&quot;
  [FAIL] :host rules apply only when the template is used
    assert_equals: precondition: with a tooltip slot, the :host rule applies (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(239, 239, 239)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-slot.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template
    assert_equals: only the first slot with no name is the tooltip slot; it is hidden, so the template isn&#39;t used, though a later slot is visible (#terms, #slotting, #slot-required): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] a template that hides its slot isn&#39;t used
    assert_equals: the tooltip slot has display: none, so the template wouldn&#39;t show the text and isn&#39;t used (#resolving step 4, #slot-required): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] a template that hides an ancestor of its slot isn&#39;t used
    assert_equals: an ancestor of the tooltip slot in the tree has display: none, so the template isn&#39;t used (#resolving step 4): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] custom properties inherit into the tree from the tooltip box and the originating element
    assert_equals: a custom property of the originating element inherits through the tooltip box into the tree, where it hides the slot (#encapsulation): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] media queries in the tree&#39;s style sheets are evaluated against the document
    assert_equals: a media query in the tree&#39;s style sheet is evaluated against the originating element&#39;s document, so one that is true hides the slot (#encapsulation): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] the popover attribute has no effect, so it doesn&#39;t hide a slot
    assert_equals: precondition: HTML&#39;s user agent style applies in the tree, so a hidden ancestor hides the slot (#resolving step 4): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>9 passed</summary>

- `tooltip-template/tests/tooltip-template-accessibility.html` (2/2 subtests)
- `tooltip-template/tests/tooltip-template-parsing.html` (43/43 subtests)
- `tooltip-template/tests/tooltip-template-resolving.html` (10/10 subtests)
- `tooltip-template/tests/tooltip-template-white-space.html` (8/8 subtests)
- `wpt_internal/tooltip-template/tooltip-template-resolving.html`
- `wpt_internal/tooltip-template/tooltip-template-parsing.html`
- `wpt_internal/tooltip-template/tooltip-template-white-space.html`
- `wpt_internal/tooltip-template/edge-cases.html`
- `wpt_internal/tooltip-template/tooltip-template-accessibility.html`

</details>

### Memory safety: Not passed

214 tests ran as expected, 6 didn't: New failures: wpt_internal/tooltip-template/tooltip-template-resources.html, wpt_internal/tooltip-template/tooltip-template-slot.html, wpt_internal/tooltip-template/tooltip-template-host.html, wpt_internal/tooltip-template/tooltip-template-inert.html, fast/css/getComputedStyle/computed-style-listing.html, fast/css/getComputedStyle/computed-style-without-renderer-listing.html

Ran 2026-12-29 20:20 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

224 tests: 214 passed, 4 skipped, 6 failed.

#### Didn't pass or didn't run

- `wpt_internal/tooltip-template/tooltip-template-resources.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an img in a template is fetched when an element that uses the template is rendered
    assert_true: an img in the template is fetched when an element that has tooltip text and uses the template is rendered, with no tooltip displayed (#resources) expected true got false
  [FAIL] srcset on img and on a picture&#39;s source is fetched when an element that uses the template is rendered
    assert_true: srcset on a source child of picture is a URL attribute that keeps its effect, and its image is fetched when the element is rendered (#allowed, #resources) expected true got false
  [FAIL] an image named by the template&#39;s style sheet is fetched when an element that uses the template is rendered
    assert_true: an image that the template&#39;s style sheet names, for an element of the tree, is fetched when an element that uses the template is rendered (#resources) expected true got false
  [FAIL] a font that the template&#39;s text needs is fetched when an element that uses the template is rendered
    assert_true: a font that the template&#39;s text needs is fetched when an element that uses the template is rendered (#resources) expected true got false
  [FAIL] an element that isn&#39;t rendered doesn&#39;t fetch its template&#39;s image until it is
    assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  [FAIL] an element inside a display: none ancestor isn&#39;t rendered, and doesn&#39;t fetch its template&#39;s image until it is
    assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  [FAIL] a template&#39;s images are fetched only for a rendered element with tooltip text that uses it
    assert_true: precondition: the image of a template that a rendered element with a title uses is fetched (#resources) expected true got false</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-slot.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template
    assert_equals: only the first slot with no name is the tooltip slot; it is hidden, so the template isn&#39;t used, though a later slot is visible (#terms, #slotting, #slot-required): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] a template that hides its slot isn&#39;t used
    assert_equals: the tooltip slot has display: none, so the template wouldn&#39;t show the text and isn&#39;t used (#resolving step 4, #slot-required): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] a template that hides an ancestor of its slot isn&#39;t used
    assert_equals: an ancestor of the tooltip slot in the tree has display: none, so the template isn&#39;t used (#resolving step 4): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] custom properties inherit into the tree from the tooltip box and the originating element
    assert_equals: a custom property of the originating element inherits through the tooltip box into the tree, where it hides the slot (#encapsulation): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] media queries in the tree&#39;s style sheets are evaluated against the document
    assert_equals: a media query in the tree&#39;s style sheet is evaluated against the originating element&#39;s document, so one that is true hides the slot (#encapsulation): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  [FAIL] the popover attribute has no effect, so it doesn&#39;t hide a slot
    assert_equals: precondition: HTML&#39;s user agent style applies in the tree, so a hidden ancestor hides the slot (#resolving step 4): there is no tooltip template, so the tooltip is displayed as with tooltip-template: none, and the tooltip box keeps white-space: pre-line (#resolving, #slotting) expected &quot;pre-line&quot; but got &quot;normal&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-host.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a :host rule in the template styles the tooltip box
    assert_equals: a :host rule in the template applies to the tooltip box (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(239, 239, 239)&quot;
  [FAIL] :host declarations apply to the box only for the tooltip properties
    assert_equals: background-color, a tooltip property, applies from :host (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(239, 239, 239)&quot;
  [FAIL] a normal ::tooltip declaration in the page beats a normal :host declaration
    assert_equals: precondition: the :host rule applies where the page declares nothing (#encapsulation) expected &quot;7px&quot; but got &quot;0px&quot;
  [FAIL] :host !important declarations take part in the cascade as a shadow host&#39;s do
    assert_equals: an !important declaration beats every normal one, so an !important :host declaration beats a normal ::tooltip declaration in the page (#encapsulation, as for a shadow host; CSS Cascade) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 160)&quot;
  [FAIL] :host rules apply only when the template is used
    assert_equals: precondition: with a tooltip slot, the :host rule applies (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(239, 239, 239)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-inert.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a script element in a template isn&#39;t run
    assert_true: precondition: the template&#39;s img is fetched, so the user agent has processed the template (#resources) expected true got false
  [FAIL] a custom element in a template isn&#39;t upgraded, and is removed with its descendants
    assert_true: precondition: the template&#39;s img is fetched, so the user agent has processed the template (#resources) expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `fast/css/getComputedStyle/computed-style-listing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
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
- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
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
- `wpt_internal/tooltip-template/tooltip-template-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-with-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-pagehide-dynamic-markup-insertion.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-without-end.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>214 passed</summary>

- `wpt_internal/tooltip-template/tooltip-template-parsing.html`
- `wpt_internal/tooltip-template/edge-cases.html`
- `wpt_internal/tooltip-template/tooltip-template-accessibility.html`
- `wpt_internal/tooltip-template/tooltip-template-resolving.html`
- `wpt_internal/tooltip-template/tooltip-template-white-space.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-unclosed-at-eof-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-markers-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-foster-parenting-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-target-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-document-write-null-in-marker-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-nested-same-name-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scripting-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-insert-adjacent-html.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-within.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-start-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-nested-patch.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-foster-parenting.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invalid.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-malformed-marker.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scoped-custom-element-registry.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-html-setters.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-gradual-append.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-reverse.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-head-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-marker-malformed-attributes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-title.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-only-html-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-parsing-only.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-body-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-eof.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-marker-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitization.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitizer-config.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-supersedes-invalid-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-eval.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-pagehide-parser-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-positional-pseudo-class-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-mutation-records.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adoption-agency-moved-target.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-text-and-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-has-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-ambiguous.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace-customized-builtin.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-superseded-by-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadowrootmode-not-attached.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-to-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-outside.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-navigateerror-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-cross-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style-in-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-unclosed-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-root.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-end-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/chained-streaming-templates-with-custom-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple-cases.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-duplicate-scope-and-mutations.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adopt-node.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty-hash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-with-template-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-table-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/reflect-html-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/tag-name.xhtml`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/template-child-nodes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-serializing-xhtml-documents/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-003.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/template-clone-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/templates-copy-document-owner.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-document-type.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/innerhtml-on-templates/innerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/serializing-html-templates/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-frameset.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-element-clone-into-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-as-a-descendant.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/node-document-changes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-move-to-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-hierarcy.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-set-inner-html-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/content-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-body.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`

</details>

### Regressions: Not passed

209 tests ran as expected, 2 didn't: New failures: fast/css/getComputedStyle/computed-style-without-renderer-listing.html, fast/css/getComputedStyle/computed-style-listing.html

Ran 2026-12-29 20:20 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

214 tests: 209 passed, 3 skipped, 2 failed.

#### Didn't pass or didn't run

- `fast/css/getComputedStyle/computed-style-without-renderer-listing.html`: **failed** (FAIL FAIL FAIL FAIL). Fails more often with this patch, or in a different way: 100 of 100 runs with the feature on, 0 of 100 with it off, 0 of 100 in plain Chromium. Checked December 30, 2026.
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
- `fast/css/getComputedStyle/computed-style-listing.html`: **failed** (FAIL FAIL FAIL FAIL). Fails more often with this patch, or in a different way: 100 of 100 runs with the feature on, 0 of 100 with it off, 0 of 100 in plain Chromium. Checked December 30, 2026.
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
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-pagehide-dynamic-markup-insertion.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-without-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-with-end.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>209 passed</summary>

- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-markers-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-unclosed-at-eof-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-document-write-null-in-marker-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-foster-parenting-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-nested-same-name-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-target-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadowrootmode-not-attached.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scoped-custom-element-registry.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty-hash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style-in-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-marker-malformed-attributes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-pagehide-parser-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invalid.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-only-html-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-html-setters.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-title.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/chained-streaming-templates-with-custom-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-unclosed-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-body-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitizer-config.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-start-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-cross-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-duplicate-scope-and-mutations.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-insert-adjacent-html.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-superseded-by-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-end-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-ambiguous.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adopt-node.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-gradual-append.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-root.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-parsing-only.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-within.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace-customized-builtin.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-has-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adoption-agency-moved-target.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scripting-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-malformed-marker.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-eval.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-foster-parenting.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-nested-patch.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-reverse.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-navigateerror-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-with-template-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-supersedes-invalid-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-outside.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitization.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-positional-pseudo-class-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-to-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple-cases.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-head-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-marker-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-text-and-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-eof.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-mutation-records.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-003.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-document-type.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-table-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/innerhtml-on-templates/innerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/reflect-html-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/serializing-html-templates/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/tag-name.xhtml`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/template-child-nodes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-set-inner-html-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-hierarcy.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-body.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/node-document-changes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-frameset.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-element-clone-into-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-move-to-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/content-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-as-a-descendant.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-serializing-xhtml-documents/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/templates-copy-document-owner.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/template-clone-children.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`

</details>

### Security review: Passed

- Parsing uses the CSS tokenizer's hash token (no manual string handling).
- The style adjuster does a getElementById lookup and an `IsA<HTMLTemplateElement>` check; no script runs during style.
- Template insertion/removal only marks style dirty.
- No IPC, no cross-origin access; the lookup stays in the element's own tree scope.

Ran 2026-12-30 07:16 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 0 tests ran as expected, 3 didn't: New failures: wpt_internal/tooltip-template/tooltip-template-parsing.html, wpt_internal/tooltip-template/tooltip-template-white-space.html, wpt_internal/tooltip-template/edge-cases.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tooltip-template`.

Ran 2026-12-18 05:43 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

4 tests: 1 skipped, 3 failed.

### Didn't pass or didn't run

- `wpt_internal/tooltip-template/tooltip-template-parsing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] tooltip-template on ::tooltip
    assert_equals: on ::tooltip expected &quot;#bubble&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-white-space.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with a template, the box is normal
    assert_equals: expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] white-space isn&#39;t a tooltip property, so an author&#39;s value doesn&#39;t apply to the box
    assert_equals: with a template expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] removing the template makes the box pre-line again
    assert_equals: with the template expected &quot;normal&quot; but got &quot;pre-line&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inherit takes the originating element&#39;s value
    assert_equals: computed value expected &quot;#tip&quot; but got &quot;none&quot;
  [FAIL] an escaped id finds the template
    assert_equals: expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] adding the template later
    assert_equals: after it is added expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] changing the value
    assert_equals: with a template expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a rule in a shadow tree finds a template in the same shadow tree
    assert_equals: expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a slot with a name isn&#39;t a tooltip slot
    assert_equals: after an unnamed slot is added expected &quot;normal&quot; but got &quot;pre-line&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Parsing uses the CSS tokenizer's hash token (no manual string handling).
- The style adjuster does a getElementById lookup and an `IsA<HTMLTemplateElement>` check; no script runs during style.
- Template insertion/removal only marks style dirty.
- No IPC, no cross-origin access; the lookup stays in the element's own tree scope.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
