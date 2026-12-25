# Tooltip templates patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

41/108 proposal tests; web_tests: 0 tests ran as expected, 9 didn't: New failures: wpt_internal/tooltip-template/tooltip-template-resources.html, wpt_internal/tooltip-template/tooltip-template-white-space.html, wpt_internal/tooltip-template/tooltip-template-resolving.html, wpt_internal/tooltip-template/tooltip-template-host.html, wpt_internal/tooltip-template/edge-cases.html, wpt_internal/tooltip-template/tooltip-template-accessibility.html, wpt_internal/tooltip-template/tooltip-template-slot.html, wpt_internal/tooltip-template/tooltip-template-parsing.html, wpt_internal/tooltip-template/tooltip-template-inert.html

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

18 tests: 1 skipped, 17 failed.

#### Didn't pass or didn't run

- `tooltip-template/tests/tooltip-template-accessibility.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the title is still the accessible name of an element with no other, whatever the template contains
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  an element&#39;s own name, and a name from content around it, take nothing from the template
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-slot.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a template with no tooltip slot isn&#39;t used: a named slot doesn&#39;t count, and an empty name does
    assert_equals: a slot with an empty name is a tooltip slot (#terms): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the tooltip slot can be anywhere in the tree, after a named slot, and inside any element a template can contain
    assert_equals: named-first: the first slot with no name, wherever it is in the tree, inside elements a template can contain, is the tooltip slot (#terms, #allowed): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a slot inside each HTML element of the list is the tooltip slot
    assert_equals: div is a tooltip tree element, so it isn&#39;t removed, and the slot in it is the tooltip slot (#allowed, #terms): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template
    assert_equals: the same template with neither slot hidden: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a template that hides its slot isn&#39;t used
    assert_equals: a template whose style sheet styles the slot without hiding it: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a template that hides an ancestor of its slot isn&#39;t used
    assert_equals: the same tree with no ancestor hidden: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] only display: none and a visibility other than visible refuse a template
    assert_equals: display: contents on the slot or an ancestor isn&#39;t display: none, so the template is used (#resolving step 4, #slotting): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the title is still the accessible name of an element with no other, whatever the template contains
    assert_equals: precondition: the template is used for &lt;button id=&quot;empty&quot; class=&quot;f1-tip&quot; title=&quot;Delete account&quot;&gt;: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] an element&#39;s own name, and a name from content around it, take nothing from the template
    assert_equals: precondition: the template is used for the named button: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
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
  [FAIL] a slot inside a removed element doesn&#39;t count, and the next unnamed slot is the tooltip slot
    assert_equals: expected &quot;normal&quot; but got &quot;pre-line&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-host.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a :host rule in the template styles the tooltip box
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] :host declarations apply to the box only for the tooltip properties
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a normal ::tooltip declaration in the page beats a normal :host declaration
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] :host !important declarations take part in the cascade as a shadow host&#39;s do
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] :host rules apply only when the template is used
    assert_equals: precondition: with a tooltip slot, the :host rule applies (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(239, 239, 239)&quot;
  [FAIL] rules of the tree that don&#39;t have :host as their subject don&#39;t style the box
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the tree&#39;s style sheets don&#39;t match the page&#39;s elements
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-resolving.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a template element found by its id is used, and none uses no template
    assert_equals: a ::tooltip rule names a template element with a slot: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] when two elements have the id, the first in tree order decides
    assert_equals: the first element with the id is a template: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] only an HTML template element is a tooltip template
    assert_equals: an HTML template element with a slot: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the tree is made from the template contents, not from the template element&#39;s children
    assert_equals: once the template contents have a slot: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the template is looked up each time: adding, renaming, changing, and removing it are followed
    assert_equals: precondition: the ::tooltip rule applies (#property) expected &quot;#f5-late&quot; but got &quot;none&quot;
  [FAIL] a rule in a shadow tree finds a template in that shadow tree
    assert_equals: a rule in a shadow tree&#39;s style sheet names a template in that shadow tree: the reference is tree-scoped, and that tree is searched (#resolving step 2): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a rule in a shadow tree doesn&#39;t find a template in the document
    assert_equals: a document rule finds the document&#39;s template: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-white-space.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with a template, the box is normal
    assert_equals: with a tooltip tree, the user agent style sheet gives the tooltip box white-space: normal (#slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] white-space isn&#39;t a tooltip property, so an author&#39;s value doesn&#39;t apply to the box
    assert_equals: with a template, white-space isn&#39;t a tooltip property, so an author&#39;s value doesn&#39;t replace normal (#slotting; CSS-TOOLTIP #excluded) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] removing the template makes the box pre-line again
    assert_equals: with the template, the box is normal (#slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-resources.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an img in a template is fetched when an element that uses the template is rendered
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] srcset on img and on a picture&#39;s source is fetched when an element that uses the template is rendered
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] an image named by the template&#39;s style sheet is fetched when an element that uses the template is rendered
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a font that the template&#39;s text needs is fetched when an element that uses the template is rendered
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] an element that isn&#39;t rendered doesn&#39;t fetch its template&#39;s image until it is
    assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  [FAIL] an element inside a display: none ancestor isn&#39;t rendered, and doesn&#39;t fetch its template&#39;s image until it is
    assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  [FAIL] a template&#39;s images are fetched only for a rendered element with tooltip text that uses it
    assert_true: precondition: the image of a template that a rendered element with a title uses is fetched (#resources) expected true got false</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-inert.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a script element in a template isn&#39;t run
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a custom element in a template isn&#39;t upgraded, and is removed with its descendants
    assert_equals: precondition: the template whose custom element is beside the slot is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the tree can&#39;t be reached through the document
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] getAnimations() doesn&#39;t see the tree&#39;s animations
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `tooltip-template/tests/tooltip-template-white-space.html`: **failed** (0/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  without tooltip-template, the box is pre-line
  assert_equals: with tooltip-template: none, the tooltip box keeps the white-space: pre-line of CSS-TOOLTIP&#39;s user agent style sheet (#slotting) expected &quot;pre-line&quot; but got &quot;&quot;
  FAIL  with a template, the box is normal
  assert_equals: with a tooltip tree, the user agent style sheet gives the tooltip box white-space: normal (#slotting) expected &quot;normal&quot; but got &quot;&quot;
  FAIL  a template that has no slot isn&#39;t used, so there is no tree, and the box is pre-line
  assert_equals: a template with no tooltip slot isn&#39;t a tooltip template, so the box keeps pre-line (#resolving step 4, #slot-required) expected &quot;pre-line&quot; but got &quot;&quot;
  FAIL  with an id that no element has, there is no tree, and the box is pre-line
  assert_equals: with no element with the id, there is no tooltip template, so the box keeps pre-line (#resolving step 3) expected &quot;pre-line&quot; but got &quot;&quot;
  FAIL  with the id of an element that isn&#39;t a template, the box is pre-line
  assert_equals: an element that isn&#39;t an HTML template isn&#39;t a tooltip template, so the box keeps pre-line (#resolving step 3) expected &quot;pre-line&quot; but got &quot;&quot;
  FAIL  a document rule doesn&#39;t find a template in a shadow tree, so the box is pre-line
  assert_equals: a declaration in a document style sheet searches only the document, not shadow trees, so the box keeps pre-line (#resolving step 2) expected &quot;pre-line&quot; but got &quot;&quot;
  FAIL  white-space isn&#39;t a tooltip property, so an author&#39;s value doesn&#39;t apply to the box
  assert_equals: with a template, white-space isn&#39;t a tooltip property, so an author&#39;s value doesn&#39;t replace normal (#slotting; CSS-TOOLTIP #excluded) expected &quot;normal&quot; but got &quot;&quot;
  FAIL  removing the template makes the box pre-line again
  assert_equals: with the template, the box is normal (#slotting) expected &quot;normal&quot; but got &quot;&quot;</pre>

  </details>
- `tooltip-template/tests/tooltip-template-slot.html`: **failed** (0/19 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a template with no tooltip slot isn&#39;t used: a named slot doesn&#39;t count, and an empty name does
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the tooltip slot can be anywhere in the tree, after a named slot, and inside any element a template can contain
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a slot inside each HTML element of the list is the tooltip slot
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a template that hides its slot isn&#39;t used
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a template that hides an ancestor of its slot isn&#39;t used
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  only display: none and a visibility other than visible refuse a template
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the page&#39;s style sheets don&#39;t reach the tree
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the style sheets of the document&#39;s shadow trees and ::part() don&#39;t reach the tree
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  custom properties inherit into the tree from the tooltip box and the originating element
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a hidden originating element, a ::tooltip rule, or a :host rule can&#39;t hide the slot
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  media queries in the tree&#39;s style sheets are evaluated against the document
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  container queries in the tree&#39;s style sheets can&#39;t look out of the tree
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a slot inside an element that a template can&#39;t contain is removed with it
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  an HTML element that isn&#39;t on the list is removed, with the slot in it
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  an HTML element with the name of a listed SVG element is removed, with the slot in it
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  an element in another namespace with the name of a listed HTML element is removed, with the slot in it
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  removing elements a template can&#39;t contain doesn&#39;t refuse a template whose slot is elsewhere
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the popover attribute has no effect, so it doesn&#39;t hide a slot
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false</pre>

  </details>
- `tooltip-template/tests/tooltip-template-resources.html`: **failed** (0/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an img in a template is fetched when an element that uses the template is rendered
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  srcset on img and on a picture&#39;s source is fetched when an element that uses the template is rendered
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  an image named by the template&#39;s style sheet is fetched when an element that uses the template is rendered
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a font that the template&#39;s text needs is fetched when an element that uses the template is rendered
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  an element that isn&#39;t rendered doesn&#39;t fetch its template&#39;s image until it is
  assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  FAIL  an element inside a display: none ancestor isn&#39;t rendered, and doesn&#39;t fetch its template&#39;s image until it is
  assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  FAIL  a template&#39;s images are fetched only for a rendered element with tooltip text that uses it
  assert_true: precondition: the image of a template that a rendered element with a title uses is fetched (#resources) expected true got false
  FAIL  a template that isn&#39;t a tooltip template fetches nothing
  assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  FAIL  an image added to a template after its resources were fetched is fetched too, with no tooltip displayed
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a link element and @import in a template aren&#39;t fetched and don&#39;t apply
  assert_true: precondition: the template&#39;s img is fetched, so the template was processed (#resources) expected true got false
  FAIL  elements a template can&#39;t contain fetch nothing
  assert_true: precondition: the template&#39;s img is fetched (#resources) expected true got false
  FAIL  URL attributes in a template have no effect, except src and srcset
  assert_true: precondition: src on img keeps its effect, and its image is fetched (#allowed, #resources) expected true got false
  FAIL  event handler attributes in a template have no effect
  assert_true: precondition: the template&#39;s img is fetched (#resources) expected true got false</pre>

  </details>
- `tooltip-template/tests/tooltip-template-resolving.html`: **failed** (0/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a template element found by its id is used, and none uses no template
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  when two elements have the id, the first in tree order decides
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  only an HTML template element is a tooltip template
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the tree is made from the template contents, not from the template element&#39;s children
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the template is looked up each time: adding, renaming, changing, and removing it are followed
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a rule in a shadow tree finds a template in that shadow tree
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a rule in a shadow tree doesn&#39;t find a template in the document
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a document rule that reaches into a component through ::part() uses the document&#39;s templates
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  :host::tooltip in a shadow tree finds the shadow tree&#39;s template for the host&#39;s tooltip
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the reference keeps the tree of its declaration as it is inherited
  assert_equals: precondition: the host&#39;s ::tooltip inherits the host&#39;s value (#property) expected &quot;#f10-tip&quot; but got &quot;&quot;</pre>

  </details>
- `tooltip-template/tests/tooltip-template-parsing.html`: **failed** (41/43 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  tooltip-template on ::tooltip
  assert_equals: the initial value is none (#property) expected &quot;none&quot; but got &quot;&quot;
  FAIL  tooltip-template on ::tooltip cascades and inherits like a tooltip property
  assert_equals: inherit on ::tooltip takes the originating element&#39;s value: ::tooltip inherits from its originating element (#property; CSS-TOOLTIP #cascade) expected &quot;#f1-tip&quot; but got &quot;&quot;</pre>

  </details>
- `tooltip-template/tests/tooltip-template-inert.html`: **failed** (0/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a script element in a template isn&#39;t run
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a custom element in a template isn&#39;t upgraded, and is removed with its descendants
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the tree can&#39;t be reached through the document
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  getAnimations() doesn&#39;t see the tree&#39;s animations
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false</pre>

  </details>
- `tooltip-template/tests/tooltip-template-host.html`: **failed** (0/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a :host rule in the template styles the tooltip box
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  :host declarations apply to the box only for the tooltip properties
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a normal ::tooltip declaration in the page beats a normal :host declaration
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  :host !important declarations take part in the cascade as a shadow host&#39;s do
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  :host rules apply only when the template is used
  assert_equals: precondition: with a tooltip slot, the :host rule applies (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;&quot;
  FAIL  rules of the tree that don&#39;t have :host as their subject don&#39;t style the box
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the tree&#39;s style sheets don&#39;t match the page&#39;s elements
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  a template doesn&#39;t change the default style of the tooltip box
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false
  FAIL  the box still inherits from the originating element
  assert_true: precondition: ::tooltip should parse as a selector (CSS-TOOLTIP #pseudo) expected true got false</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-parsing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] tooltip-template on ::tooltip
    assert_equals: tooltip-template is a tooltip property, so it applies to ::tooltip, and computes as specified (#property) expected &quot;#bubble&quot; but got &quot;none&quot;
  [FAIL] tooltip-template on ::tooltip cascades and inherits like a tooltip property
    assert_equals: inherit on ::tooltip takes the originating element&#39;s value: ::tooltip inherits from its originating element (#property; CSS-TOOLTIP #cascade) expected &quot;#f1-tip&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

### Memory safety: Not passed

209 tests ran as expected, 11 didn't: 2 of them also fail without the feature. New failures: wpt_internal/tooltip-template/tooltip-template-host.html, wpt_internal/tooltip-template/tooltip-template-resolving.html, wpt_internal/tooltip-template/tooltip-template-slot.html, wpt_internal/tooltip-template/tooltip-template-white-space.html, wpt_internal/tooltip-template/edge-cases.html, wpt_internal/tooltip-template/tooltip-template-resources.html, wpt_internal/tooltip-template/tooltip-template-parsing.html, wpt_internal/tooltip-template/tooltip-template-accessibility.html, wpt_internal/tooltip-template/tooltip-template-inert.html

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

224 tests: 209 passed, 4 skipped, 2 known failures, 9 failed.

#### Didn't pass or didn't run

- `wpt_internal/tooltip-template/tooltip-template-host.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a :host rule in the template styles the tooltip box
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] :host declarations apply to the box only for the tooltip properties
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a normal ::tooltip declaration in the page beats a normal :host declaration
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] :host !important declarations take part in the cascade as a shadow host&#39;s do
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] :host rules apply only when the template is used
    assert_equals: precondition: with a tooltip slot, the :host rule applies (#encapsulation) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(239, 239, 239)&quot;
  [FAIL] rules of the tree that don&#39;t have :host as their subject don&#39;t style the box
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the tree&#39;s style sheets don&#39;t match the page&#39;s elements
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-resolving.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a template element found by its id is used, and none uses no template
    assert_equals: a ::tooltip rule names a template element with a slot: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] when two elements have the id, the first in tree order decides
    assert_equals: the first element with the id is a template: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] only an HTML template element is a tooltip template
    assert_equals: an HTML template element with a slot: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the tree is made from the template contents, not from the template element&#39;s children
    assert_equals: once the template contents have a slot: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the template is looked up each time: adding, renaming, changing, and removing it are followed
    assert_equals: precondition: the ::tooltip rule applies (#property) expected &quot;#f5-late&quot; but got &quot;none&quot;
  [FAIL] a rule in a shadow tree finds a template in that shadow tree
    assert_equals: a rule in a shadow tree&#39;s style sheet names a template in that shadow tree: the reference is tree-scoped, and that tree is searched (#resolving step 2): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a rule in a shadow tree doesn&#39;t find a template in the document
    assert_equals: a document rule finds the document&#39;s template: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-slot.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a template with no tooltip slot isn&#39;t used: a named slot doesn&#39;t count, and an empty name does
    assert_equals: a slot with an empty name is a tooltip slot (#terms): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the tooltip slot can be anywhere in the tree, after a named slot, and inside any element a template can contain
    assert_equals: named-first: the first slot with no name, wherever it is in the tree, inside elements a template can contain, is the tooltip slot (#terms, #allowed): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a slot inside each HTML element of the list is the tooltip slot
    assert_equals: div is a tooltip tree element, so it isn&#39;t removed, and the slot in it is the tooltip slot (#allowed, #terms): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template
    assert_equals: the same template with neither slot hidden: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a template that hides its slot isn&#39;t used
    assert_equals: a template whose style sheet styles the slot without hiding it: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a template that hides an ancestor of its slot isn&#39;t used
    assert_equals: the same tree with no ancestor hidden: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] only display: none and a visibility other than visible refuse a template
    assert_equals: display: contents on the slot or an ancestor isn&#39;t display: none, so the template is used (#resolving step 4, #slotting): the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-white-space.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with a template, the box is normal
    assert_equals: with a tooltip tree, the user agent style sheet gives the tooltip box white-space: normal (#slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] white-space isn&#39;t a tooltip property, so an author&#39;s value doesn&#39;t apply to the box
    assert_equals: with a template, white-space isn&#39;t a tooltip property, so an author&#39;s value doesn&#39;t replace normal (#slotting; CSS-TOOLTIP #excluded) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] removing the template makes the box pre-line again
    assert_equals: with the template, the box is normal (#slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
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
  [FAIL] a slot inside a removed element doesn&#39;t count, and the next unnamed slot is the tooltip slot
    assert_equals: expected &quot;normal&quot; but got &quot;pre-line&quot;</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-resources.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an img in a template is fetched when an element that uses the template is rendered
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] srcset on img and on a picture&#39;s source is fetched when an element that uses the template is rendered
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] an image named by the template&#39;s style sheet is fetched when an element that uses the template is rendered
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a font that the template&#39;s text needs is fetched when an element that uses the template is rendered
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] an element that isn&#39;t rendered doesn&#39;t fetch its template&#39;s image until it is
    assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  [FAIL] an element inside a display: none ancestor isn&#39;t rendered, and doesn&#39;t fetch its template&#39;s image until it is
    assert_true: precondition: the image of a template that a rendered element uses is fetched (#resources) expected true got false
  [FAIL] a template&#39;s images are fetched only for a rendered element with tooltip text that uses it
    assert_true: precondition: the image of a template that a rendered element with a title uses is fetched (#resources) expected true got false</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-parsing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] tooltip-template on ::tooltip
    assert_equals: tooltip-template is a tooltip property, so it applies to ::tooltip, and computes as specified (#property) expected &quot;#bubble&quot; but got &quot;none&quot;
  [FAIL] tooltip-template on ::tooltip cascades and inherits like a tooltip property
    assert_equals: inherit on ::tooltip takes the originating element&#39;s value: ::tooltip inherits from its originating element (#property; CSS-TOOLTIP #cascade) expected &quot;#f1-tip&quot; but got &quot;none&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the title is still the accessible name of an element with no other, whatever the template contains
    assert_equals: precondition: the template is used for &lt;button id=&quot;empty&quot; class=&quot;f1-tip&quot; title=&quot;Delete account&quot;&gt;: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] an element&#39;s own name, and a name from content around it, take nothing from the template
    assert_equals: precondition: the template is used for the named button: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/tooltip-template/tooltip-template-inert.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a script element in a template isn&#39;t run
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] a custom element in a template isn&#39;t upgraded, and is removed with its descendants
    assert_equals: precondition: the template whose custom element is beside the slot is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] the tree can&#39;t be reached through the document
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  [FAIL] getAnimations() doesn&#39;t see the tree&#39;s animations
    assert_equals: precondition: the template is used: the template is used, so the tooltip has a tooltip tree, and the user agent style sheet gives the tooltip box white-space: normal (#resolving, #slotting) expected &quot;normal&quot; but got &quot;pre-line&quot;
  Harness: the test ran to completion.</pre>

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
- `wpt_internal/tooltip-template/tooltip-template-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-pagehide-dynamic-markup-insertion.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-without-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-with-end.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>209 passed</summary>

- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-foster-parenting.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-reverse.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-malformed-marker.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-parsing-only.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadowrootmode-not-attached.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-only-html-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-foster-parenting-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-nested-same-name-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-markers-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-document-write-null-in-marker-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-target-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-unclosed-at-eof-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-end-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-text-and-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adoption-agency-moved-target.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-ambiguous.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adopt-node.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty-hash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitization.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitizer-config.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invalid.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-marker-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-outside.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-gradual-append.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-superseded-by-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style-in-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-with-template-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-duplicate-scope-and-mutations.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-navigateerror-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scripting-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple-cases.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-mutation-records.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-root.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-to-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-unclosed-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-eval.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-within.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scoped-custom-element-registry.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-marker-malformed-attributes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-positional-pseudo-class-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-cross-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-insert-adjacent-html.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-html-setters.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-has-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace-customized-builtin.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-title.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-start-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-head-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-pagehide-parser-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-nested-patch.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-supersedes-invalid-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-body-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-eof.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/chained-streaming-templates-with-custom-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/reflect-html-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-table-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/template-child-nodes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/tag-name.xhtml`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-serializing-xhtml-documents/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-003.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/template-clone-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/templates-copy-document-owner.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-document-type.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/innerhtml-on-templates/innerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/serializing-html-templates/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-hierarcy.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-element-clone-into-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/content-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-as-a-descendant.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-set-inner-html-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-body.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-frameset.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-move-to-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/node-document-changes.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`

</details>

### Regressions: Passed

209 tests ran as expected, 2 didn't: 2 of them also fail without the feature.

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

214 tests: 209 passed, 3 skipped, 2 known failures.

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
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-pagehide-dynamic-markup-insertion.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-with-end.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invokes-pagehide-without-end.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>209 passed</summary>

- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-duplicate-scope-and-mutations.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-end-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scoped-custom-element-registry.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adopt-node.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-scripting-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-nested-patch.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-html-setters.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-positional-pseudo-class-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-nested.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-title.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-outside.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-complexity.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-text.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-start-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-body-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-prepend-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-gradual-append.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitizer-config.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-cross-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-has-invalidation.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-malformed-marker.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-document-write-null-in-marker-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-unclosed-at-eof-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-target-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-foster-parenting-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-script-removes-markers-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/crashtests/template-for-nested-same-name-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-navigateerror-dynamic-markup-insertion.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-marker-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow-root.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-supersedes-invalid-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-foster-parenting.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-style-in-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-unclosed-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-reverse.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadowrootmode-not-attached.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/chained-streaming-templates-with-custom-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-to-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-multiple-cases.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-mutation-records.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-shadow.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-adoption-agency-moved-target.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-namespace-customized-builtin.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty-hash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-move-while-appending.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-cross-document-pagehide-parser-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-marker-malformed-attributes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-head-scope.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-append-text-and-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-invalid.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-sanitization.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-within.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-insert-adjacent-html.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-superseded-by-shadowrootmode.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-case-sensitive-dom-inserted.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-replace-children-with-element.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-replace.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-eof.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-innerHTML-ambiguous.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-parsing-only.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/stream-append-with-template-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-only-html-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-empty.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-for/template-for-script-eval.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/template-clone-children.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-steps-to-clone-a-node/templates-copy-document-owner.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-document-type.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents-owner-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/definitions/template-contents.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-table-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/reflect-html-for.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/innerhtml-on-templates/innerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/serializing-html-templates/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-move-to-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-frameset.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-construction-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-element-clone-into-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-hierarcy.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/content-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-set-inner-html-in-inactive-document-crash.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-body.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/node-document-changes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-descendant-head.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-as-a-descendant.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/template-element/template-content-node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-serializing-xhtml-documents/outerhtml.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-001.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-002.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-the-css-user-agent-style-sheet/css-user-agent-style-sheet-test-003.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/template-child-nodes.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/node-document.html`
- `external/wpt/html/semantics/scripting-1/the-template-element/additions-to-parsing-xhtml-documents/tag-name.xhtml`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/selectors/parsing/parse-has.html`
- `external/wpt/css/selectors/parsing/parse-not.html`
- `external/wpt/css/selectors/parsing/parse-where.html`
- `external/wpt/css/selectors/parsing/invalid-pseudos.html`
- `external/wpt/css/selectors/parsing/parse-heading.html`
- `external/wpt/css/selectors/parsing/parse-slotted.html`
- `external/wpt/css/selectors/parsing/parse-class.html`
- `external/wpt/css/selectors/parsing/parse-has-forgiving-selector.html`
- `external/wpt/css/selectors/parsing/parse-state.html`
- `external/wpt/css/selectors/parsing/parse-descendant.html`
- `external/wpt/css/selectors/parsing/parse-anplusb.html`
- `external/wpt/css/selectors/parsing/parse-is.html`
- `external/wpt/css/selectors/parsing/parse-focus-visible.html`
- `external/wpt/css/selectors/parsing/parse-attribute.html`
- `external/wpt/css/selectors/parsing/parse-universal.html`
- `external/wpt/css/selectors/parsing/parse-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-sibling.html`
- `external/wpt/css/selectors/parsing/parse-child.html`
- `external/wpt/css/selectors/parsing/parse-has-class-prefix.tentative.html`
- `external/wpt/css/selectors/parsing/parse-has-disallow-nesting-has-inside-has.html`
- `external/wpt/css/selectors/parsing/parse-has-slotted.tentative.html`
- `external/wpt/css/selectors/parsing/parse-part.html`
- `external/wpt/css/selectors/parsing/parse-id.html`
- `external/wpt/css/selectors/parsing/parse-is-where.html`
- `fast/css/getComputedStyle/computed-style-recalc.html`
- `fast/css/getComputedStyle/getComputedStyle-column-rule.html`
- `fast/css/getComputedStyle/getComputedStyle-overscrollBehavior-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image-slice.html`
- `fast/css/getComputedStyle/getComputedStyle-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-border-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-resolved-values.html`
- `fast/css/getComputedStyle/computed-style-font-family.html`
- `fast/css/getComputedStyle/computed-style-negative-top.html`
- `fast/css/getComputedStyle/computed-style-with-zoom.html`
- `fast/css/getComputedStyle/computed-style-mask-box-image.html`
- `fast/css/getComputedStyle/getComputedStyle-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-border-shorthand.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position-inline.html`
- `fast/css/getComputedStyle/computed-style-cursor.html`
- `fast/css/getComputedStyle/computed-style-percentage-top-with-position.html`
- `fast/css/getComputedStyle/getComputedStyle-height.html`
- `fast/css/getComputedStyle/counter-reset-with-initial.html`
- `fast/css/getComputedStyle/getComputedStyle-zoom-and-background-size.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-length.html`
- `fast/css/getComputedStyle/computed-style-transform-value.html`
- `fast/css/getComputedStyle/font-family-fallback-reset.html`
- `fast/css/getComputedStyle/getComputedStyle-border-radius-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position.html`
- `fast/css/getComputedStyle/computed-style-redistribution.html`
- `fast/css/getComputedStyle/getComputedStyle-exceptions.html`
- `fast/css/getComputedStyle/getComputedStyle-zIndex-non-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-webkit-columns-shorthand.html`
- `fast/css/getComputedStyle/computed-style-empty-font-family.html`
- `fast/css/getComputedStyle/computed-style-cross-fade.html`
- `fast/css/getComputedStyle/getComputedStyle-text-decoration.html`
- `fast/css/getComputedStyle/getComputedStyle-relayout.html`
- `fast/css/getComputedStyle/computed-style-non-element-parameter.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element.html`
- `fast/css/getComputedStyle/computed-style-grid-layout.html`
- `fast/css/getComputedStyle/getComputedStyle-border-width.html`
- `fast/css/getComputedStyle/computed-style-properties.html`
- `fast/css/getComputedStyle/computed-style-font-family-monospace.html`
- `fast/css/getComputedStyle/getComputedStyle-with-before-element.html`
- `fast/css/getComputedStyle/computed-style-page-break-inside.html`
- `fast/css/getComputedStyle/counter-reset-with-none.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius.html`
- `fast/css/getComputedStyle/getComputedStyle-text-overflow.html`
- `fast/css/getComputedStyle/getComputedStyle-z-index-inherit.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-shorthand.html`
- `fast/css/getComputedStyle/computed-style-select-overflow.html`
- `fast/css/getComputedStyle/computed-style-font.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundColor-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-all.html`
- `fast/css/getComputedStyle/getComputedStyle-transform.html`
- `fast/css/getComputedStyle/getComputedStyle-padding-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-percentage.html`
- `fast/css/getComputedStyle/getComputedStyle-margin-auto.html`
- `fast/css/getComputedStyle/getComputedStyle-backgroundImage.html`
- `fast/css/getComputedStyle/getComputedStyle-background-shorthand.html`
- `fast/css/getComputedStyle/zoom-on-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-first-letter-first-line-hover.html`
- `fast/css/getComputedStyle/counterIncrement-without-counter.html`
- `fast/css/getComputedStyle/getComputedStyle-border-color-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-spacing.html`
- `fast/css/getComputedStyle/getComputedStyle-background-position-calc.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-offset.html`
- `fast/css/getComputedStyle/getComputedStyle-outline-shorthand.html`
- `fast/css/getComputedStyle/computed-style-clip.html`
- `fast/css/getComputedStyle/pending-stylesheet.html`
- `fast/css/getComputedStyle/getComputedStyle-borderRadius-2.html`
- `fast/css/getComputedStyle/computed-style-border-image.html`
- `fast/css/getComputedStyle/getComputedStyle-list-style-shorthand.html`
- `fast/css/getComputedStyle/getComputedStyle-border-box.html`
- `fast/css/getComputedStyle/getComputedStyle-use-computedFontSize-lineHeight.html`
- `fast/css/getComputedStyle/invalid-url-double-recalc-serialization.html`
- `fast/css/getComputedStyle/getComputedStyle-absolute-child-with-percent-left-inside-relative-parent.html`
- `fast/css/getComputedStyle/computed-style-display-none.html`
- `fast/css/getComputedStyle/getComputedStyle-with-pseudo-element-without-renderer.html`
- `fast/css/getComputedStyle/getComputedStyle-length-unit.html`

</details>

### Security review: Passed

- Parsing uses the CSS tokenizer's hash token (no manual string handling).
- The style adjuster does a getElementById lookup and an `IsA<HTMLTemplateElement>` check; no script runs during style.
- Template insertion/removal only marks style dirty.
- No IPC, no cross-origin access; the lookup stays in the element's own tree scope.

Ran 2026-12-25 06:11 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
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

- Parsing uses the CSS tokenizer's hash token (no manual string handling).
- The style adjuster does a getElementById lookup and an `IsA<HTMLTemplateElement>` check; no script runs during style.
- Template insertion/removal only marks style dirty.
- No IPC, no cross-origin access; the lookup stays in the element's own tree scope.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
