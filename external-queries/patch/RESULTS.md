# External queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2027-01-01 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

599/599 proposal tests; web_tests: 27 tests ran as expected, 1 didn't: New failures: wpt_internal/external-queries/timeout-and-display.https.html

Ran 2027-01-01 05:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

57 tests: 54 passed, 2 skipped, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/external-queries/timeout-and-display.https.html`: **failed** (FAIL PASS). Crashed or leaked memory on one attempt (FAIL PASS). A retry that passes doesn't clear that.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[0,1],&quot;numberOfLiveDocuments&quot;:[0,1],&quot;numberOfLiveFrames&quot;:[0,1],&quot;numberOfLiveLayoutObjects&quot;:[0,3],&quot;numberOfLiveNodes&quot;:[0,4],&quot;numberOfLiveResourceFetchers&quot;:[0,1],&quot;numberOfLiveV8PerContextData&quot;:[0,1],&quot;numberOfLiveWebFrames&quot;:[0,1]})</pre>

  </details>
- `wpt_internal/external-queries/external-queries-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/external-queries/evaluation.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>54 passed</summary>

- `external-queries/tests/abandoned.https.html` (9/9 subtests)
- `external-queries/tests/api-request-parts.https.html` (46/46 subtests)
- `external-queries/tests/api-request.https.html` (7/7 subtests)
- `external-queries/tests/api-responses.https.html` (69/69 subtests)
- `external-queries/tests/api.https.html` (14/14 subtests)
- `external-queries/tests/conditions.https.html` (7/7 subtests)
- `external-queries/tests/csp-directives.https.html` (9/9 subtests)
- `external-queries/tests/csp.https.html` (1/1 subtests)
- `external-queries/tests/declarations.html` (118/118 subtests)
- `external-queries/tests/evaluation.https.html` (13/14 subtests)
- `external-queries/tests/external-query-details.https.html` (13/13 subtests)
- `external-queries/tests/external-query-set.https.html` (5/5 subtests)
- `external-queries/tests/insecure-context.html` (3/3 subtests)
- `external-queries/tests/late-answers.https.html` (5/5 subtests)
- `external-queries/tests/names.https.html` (17/17 subtests)
- `external-queries/tests/not-blocking.https.html` (2/2 subtests)
- `external-queries/tests/param-literal.https.html` (17/17 subtests)
- `external-queries/tests/parsing.https.html` (41/41 subtests)
- `external-queries/tests/rendering.https.html` (14/14 subtests)
- `external-queries/tests/rules.html` (56/56 subtests)
- `external-queries/tests/script-asking.https.html` (44/44 subtests)
- `external-queries/tests/script-loading.https.html` (56/56 subtests)
- `external-queries/tests/script-refresh.https.html` (2/2 subtests)
- `external-queries/tests/script.https.html` (17/17 subtests)
- `external-queries/tests/timeout-and-display.https.html` (5/5 subtests)
- `external-queries/tests/timeouts.https.html` (7/7 subtests)
- `external-queries/tests/without-script.https.html` (2/2 subtests)
- `wpt_internal/external-queries/rendering.https.html`
- `wpt_internal/external-queries/abandoned.https.html`
- `wpt_internal/external-queries/edge-cases.html`
- `wpt_internal/external-queries/conditions.https.html`
- `wpt_internal/external-queries/script-loading.https.html`
- `wpt_internal/external-queries/api-request.https.html`
- `wpt_internal/external-queries/csp.https.html`
- `wpt_internal/external-queries/insecure-context.html`
- `wpt_internal/external-queries/parsing.https.html`
- `wpt_internal/external-queries/csp-directives.https.html`
- `wpt_internal/external-queries/declarations.html`
- `wpt_internal/external-queries/script.https.html`
- `wpt_internal/external-queries/api-request-parts.https.html`
- `wpt_internal/external-queries/timeouts.https.html`
- `wpt_internal/external-queries/api-responses.https.html`
- `wpt_internal/external-queries/external-query-details.https.html`
- `wpt_internal/external-queries/param-literal.https.html`
- `wpt_internal/external-queries/script-refresh.https.html`
- `wpt_internal/external-queries/without-script.https.html`
- `wpt_internal/external-queries/script-asking.https.html`
- `wpt_internal/external-queries/late-answers.https.html`
- `wpt_internal/external-queries/external-query-set.https.html`
- `wpt_internal/external-queries/names.https.html`
- `wpt_internal/external-queries/rules.html`
- `wpt_internal/external-queries/edge-cases-asking.https.html`
- `wpt_internal/external-queries/not-blocking.https.html`
- `wpt_internal/external-queries/api.https.html`

</details>

### Memory safety: Passed

969 tests ran as expected, 1 didn't: 1 of them also fail without the feature.

Ran 2027-01-01 05:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

975 tests: 964 passed, 5 skipped, 5 expected failures, 1 known failure.

#### Didn't pass or didn't run

- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, ExternalQueries, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, onrestore, HTMLAxisElement and 113 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +interface BeforeFilterEvent : Event
  +    attribute @@toStringTag
  +    getter query
  +    method constructor
  +    getter onrestore
  +    setter onrestore
  +interface HTMLAxisElement : HTMLElement
  +    attribute @@toStringTag
  +    getter type
  +    method constructor
  +    setter type
  +interface HTMLBranchElement : HTMLTreeItemElement
  +    attribute @@toStringTag
  +    getter items
  +    getter open
  +    method constructor
  +    setter open
  +    getter isToggle
  +    getter pressed
  +    getter toggleGroupName
  +    setter isToggle
  +    setter pressed
  +    setter toggleGroupName
  +interface HTMLChartElement : HTMLElement
  +    attribute @@toStringTag
  +    getter horizontal
  +    getter stacked
  +    getter type
  +    method constructor
  +    setter horizontal
  +    setter stacked
  +    setter type
  +interface HTMLCollectorElement : HTMLElement
  +    attribute @@toStringTag
  +    getter disabled
  +    getter form
  +    getter formatter
  +    getter labels
  +    getter linked
  +    getter name
  ... and 258 more lines</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-style-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210ABD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-conditional/at-supports-namespace-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210B4D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/code-cache-nonce.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Third dynamic import should use nonce=ghi
  -  promise_test: Unhandled rejection with value: object &quot;TypeError: Failed to fetch dynamically imported module: http://web-platform.test:8001/html/semantics/scripting-1/the-script-element/module/imports-a.js&quot;</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/code-cache-base-url.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] gamma - Function
  -  assert_equals: expected &quot;gamma/import.js&quot; but got &quot;beta/import.js&quot;</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-in-xhtml.xhtml`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] module script in XHTML documents should be evaluated.
  +  assert_true: expected true got undefined
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-cascade/important-transition-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/no-active-script-classic-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/no-active-script-module-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/external-queries/external-queries-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/external-queries/evaluation.https.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>964 passed</summary>

- `external/wpt/css/css-cascade/layer-basic.html`
- `external/wpt/css/css-cascade/parsing/layer-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/all-invalid.html`
- `external/wpt/css/css-cascade/parsing/layer.html`
- `external/wpt/css/css-cascade/parsing/supports-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/all-valid.html`
- `external/wpt/css/css-cascade/scope-deep.html`
- `external/wpt/css/css-cascade/scope-media.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=6`
- `external/wpt/css/css-cascade/presentational-hints-cascade.html`
- `external/wpt/css/css-cascade/layer-replaceSync-clears-stale.html`
- `external/wpt/css/css-cascade/scope-implicit-remove-sheet.html`
- `external/wpt/css/css-cascade/revert-val-005.html`
- `external/wpt/css/css-cascade/scope-implicit.html`
- `external/wpt/css/css-cascade/all-prop-initial-color.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing.html`
- `external/wpt/css/css-cascade/all-prop-revert-color.html`
- `external/wpt/css/css-cascade/layer-counter-style-override.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=2`
- `external/wpt/css/css-cascade/important-prop.html`
- `external/wpt/css/css-cascade/revert-val-008.html`
- `external/wpt/css/css-cascade/unset-val-002.html`
- `external/wpt/css/css-cascade/scope-implicit-sibling-mutations.html`
- `external/wpt/css/css-cascade/scope-nested-declarations-invalidation-crash.html`
- `external/wpt/css/css-cascade/scope-shadow-host-outer-and-inner-scope.html`
- `external/wpt/css/css-cascade/scope-import-scope-end.html`
- `external/wpt/css/css-cascade/inherit-initial.html`
- `external/wpt/css/css-cascade/inline-style-background.html`
- `external/wpt/css/css-cascade/idlharness.html`
- `external/wpt/css/css-cascade/layer-rules-cssom.html`
- `external/wpt/css/css-cascade/scope-part.html`
- `external/wpt/css/css-cascade/revert-rule-layer.html`
- `external/wpt/css/css-cascade/import-conditions.html`
- `external/wpt/css/css-cascade/scope-pseudo-element.html`
- `external/wpt/css/css-cascade/presentational-hints-rollback.html`
- `external/wpt/css/css-cascade/layer-media-toggle.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=5`
- `external/wpt/css/css-cascade/scope-pseudo-element-matching.html`
- `external/wpt/css/css-cascade/layer-important.html`
- `external/wpt/css/css-cascade/scope-slotted.html`
- `external/wpt/css/css-cascade/scope-featureless.html`
- `external/wpt/css/css-cascade/scope-cssom.html`
- `external/wpt/css/css-cascade/layer-stylesheet-multi-adoption.html`
- `external/wpt/css/css-cascade/all-prop-initial-xml.html`
- `external/wpt/css/css-cascade/scope-has-crash.html`
- `external/wpt/css/css-cascade/scope-declarations.html`
- `external/wpt/css/css-cascade/scope-implicit-002-print.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=0`
- `external/wpt/css/css-cascade/revert-val-003.html`
- `external/wpt/css/css-cascade/revert-layer-004.html`
- `external/wpt/css/css-cascade/scope-implicit-external.html`
- `external/wpt/css/css-cascade/layers-basic.html`
- `external/wpt/css/css-cascade/scope-import-scope-pseudo.html`
- `external/wpt/css/css-cascade/layer-rule-invalid-name.html`
- `external/wpt/css/css-cascade/scope-overlapping-has.html`
- `external/wpt/css/css-cascade/all-prop-002.html`
- `external/wpt/css/css-cascade/scope-implicit-constructed-document.html`
- `external/wpt/css/css-cascade/revert-rule-basic.html`
- `external/wpt/css/css-cascade/layer-property-override.html`
- `external/wpt/css/css-cascade/layer-slotted-rule.html`
- `external/wpt/css/css-cascade/import-mime-type-quirks.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=1`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=2`
- `external/wpt/css/css-cascade/import-removal.html`
- `external/wpt/css/css-cascade/all-prop-unset-color.html`
- `external/wpt/css/css-cascade/scope-implicit-001-print.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=7`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=0`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=5`
- `external/wpt/css/css-cascade/unset-val-001.html`
- `external/wpt/css/css-cascade/import-conditional-001.html`
- `external/wpt/css/css-cascade/revert-val-006.html`
- `external/wpt/css/css-cascade/scope-import-multiple.html`
- `external/wpt/css/css-cascade/scope-import-parent-pseudo.html`
- `external/wpt/css/css-cascade/scope-implicit-crash-print.html`
- `external/wpt/css/css-cascade/scope-evaluation.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=1`
- `external/wpt/css/css-cascade/at-scope-relative-syntax.html`
- `external/wpt/css/css-cascade/layer-namespace-sandwich-crash.html`
- `external/wpt/css/css-cascade/revert-rule-shadow.html`
- `external/wpt/css/css-cascade/scope-inner-pseudo-scope-crash.html`
- `external/wpt/css/css-cascade/scope-rule-attr-with-colons.html`
- `external/wpt/css/css-cascade/important-vs-inline-001.html`
- `external/wpt/css/css-cascade/initial-color-background-001.html`
- `external/wpt/css/css-cascade/revert-layer-010.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing-important.html`
- `external/wpt/css/css-cascade/declaration-context.html`
- `external/wpt/css/css-cascade/scope-starting-style.html`
- `external/wpt/css/css-cascade/all-prop-inherit-color.html`
- `external/wpt/css/css-cascade/scope-implicit-004-print.xhtml`
- `external/wpt/css/css-cascade/scope-declaration-list-crash.html`
- `external/wpt/css/css-cascade/layer-statement-copy-crash.html`
- `external/wpt/css/css-cascade/scope-start-mixed-case-type-selector.html`
- `external/wpt/css/css-cascade/inline-style-revert-layer-crash.html`
- `external/wpt/css/css-cascade/scope-sheet-invalidation.html`
- `external/wpt/css/css-cascade/layer-font-face-override.html`
- `external/wpt/css/css-cascade/revert-val-011.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=3`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=3`
- `external/wpt/css/css-cascade/layer-keyframes-override.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse-at-property.html`
- `external/wpt/css/css-cascade/important-vs-inline-003.html`
- `external/wpt/css/css-cascade/scope-shadow-sharing.html`
- `external/wpt/css/css-cascade/important-vs-inline-002.html`
- `external/wpt/css/css-cascade/revert-rule-important.html`
- `external/wpt/css/css-cascade/revert-layer-014.html`
- `external/wpt/css/css-cascade/tons-of-declarations-crash.html`
- `external/wpt/css/css-cascade/revert-rule-revert-layer.html`
- `external/wpt/css/css-cascade/scope-visited-cssom.html`
- `external/wpt/css/css-cascade/all-prop-001.html`
- `external/wpt/css/css-cascade/revert-layer-002.html`
- `external/wpt/css/css-cascade/layer-media-query.html`
- `external/wpt/css/css-cascade/revert-val-010.html`
- `external/wpt/css/css-cascade/scope-has-inner-crash.html`
- `external/wpt/css/css-cascade/scope-implicit-005-print.html`
- `external/wpt/css/css-cascade/revert-layer-001.html`
- `external/wpt/css/css-cascade/scope-hover.html`
- `external/wpt/css/css-cascade/revert-rule-custom-property.html`
- `external/wpt/css/css-cascade/layer-statement-before-import.html`
- `external/wpt/css/css-cascade/scope-placeholder.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=4`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=4`
- `external/wpt/css/css-cascade/revert-val-007.html`
- `external/wpt/css/css-cascade/layer-import.html`
- `external/wpt/css/css-cascade/revert-layer-009.html`
- `external/wpt/css/css-cascade/scope-import-inner-scope.html`
- `external/wpt/css/css-cascade/revert-layer-012.html`
- `external/wpt/css/css-cascade/revert-layer-005.html`
- `external/wpt/css/css-cascade/revert-val-004.html`
- `external/wpt/css/css-cascade/scope-import-implicit.html`
- `external/wpt/css/css-cascade/layer-vs-inline-style.html`
- `external/wpt/css/css-cascade/revert-layer-013.html`
- `external/wpt/css/css-cascade/scope-nesting.html`
- `external/wpt/css/css-cascade/scope-implicit-003-print.html`
- `external/wpt/css/css-cascade/scope-layer.html`
- `external/wpt/css/css-cascade/scope-container.html`
- `external/wpt/css/css-cascade/scope-style-sharing-001.html`
- `external/wpt/css/css-cascade/initial-background-color.html`
- `external/wpt/css/css-cascade/unset-value-storage.html`
- `external/wpt/css/css-cascade/scope-focus.html`
- `external/wpt/css/css-cascade/at-scope-parsing.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=6`
- `external/wpt/css/css-cascade/layer-order-invalidation-shadow-dom.html`
- `external/wpt/css/css-cascade/all-prop-revert-visited.html`
- `external/wpt/css/css-cascade/revert-val-001.html`
- `external/wpt/css/css-cascade/import-conditional-002.html`
- `external/wpt/css/css-cascade/revert-layer-008.html`
- `external/wpt/css/css-cascade/revert-layer-006.html`
- `external/wpt/css/css-cascade/revert-layer-011.html`
- `external/wpt/css/css-cascade/scope-insert-rule.html`
- `external/wpt/css/css-cascade/revert-layer-003.html`
- `external/wpt/css/css-cascade/revert-layer-015.html`
- `external/wpt/css/css-cascade/scope-name-defining-rules.html`
- `external/wpt/css/css-cascade/revert-val-009.html`
- `external/wpt/css/css-cascade/scope-specificity.html`
- `external/wpt/css/css-cascade/duplicate-stylesheets.html`
- `external/wpt/css/css-cascade/scope-ua-shadow-host.html`
- `external/wpt/css/css-cascade/revert-layer-007.html`
- `external/wpt/css/css-cascade/scope-style-sharing-002.html`
- `external/wpt/css/css-cascade/scope-supports.html`
- `external/wpt/css/css-cascade/scope-invalidation.html`
- `external/wpt/css/css-cascade/scope-implicit-006-print.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=7`
- `external/wpt/css/css-cascade/all-prop-unset-visited.html`
- `external/wpt/css/css-cascade/scope-shadow.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer.html`
- `external/wpt/css/css-cascade/all-prop-initial-visited.html`
- `external/wpt/css/css-cascade/layer-cssom-insert-after-style.html`
- `external/wpt/css/css-cascade/revert-rule-cycle.tentative.html`
- `external/wpt/css/css-cascade/scope-import-scope-start.html`
- `external/wpt/css/css-cascade/revert-val-002.html`
- `external/wpt/css/css-cascade/scope-visited.html`
- `external/wpt/css/css-cascade/scope-proximity.html`
- `external/wpt/css/css-conditional/css-supports-023.xht`
- `external/wpt/css/css-conditional/css-supports-032.xht`
- `external/wpt/css/css-conditional/at-supports-029.html`
- `external/wpt/css/css-conditional/at-supports-026.html`
- `external/wpt/css/css-conditional/at-supports-015.html`
- `external/wpt/css/css-conditional/at-supports-selector-picker.html`
- `external/wpt/css/css-conditional/at-supports-selector-002.html`
- `external/wpt/css/css-conditional/at-supports-font-format-001.html`
- `external/wpt/css/css-conditional/css-supports-009.xht`
- `external/wpt/css/css-conditional/at-supports-content-002.html`
- `external/wpt/css/css-conditional/at-supports-009.html`
- `external/wpt/css/css-conditional/css-supports-013.xht`
- `external/wpt/css/css-conditional/at-supports-022.html`
- `external/wpt/css/css-conditional/at-supports-045.html`
- `external/wpt/css/css-conditional/at-supports-004.html`
- `external/wpt/css/css-conditional/at-supports-content-004.html`
- `external/wpt/css/css-conditional/css-supports-036.xht`
- `external/wpt/css/css-conditional/at-supports-selector-detecting-invalid-in-logical-combinations.html`
- `external/wpt/css/css-conditional/at-media-content-002.html`
- `external/wpt/css/css-conditional/at-supports-007.html`
- `external/wpt/css/css-conditional/at-supports-033.html`
- `external/wpt/css/css-conditional/at-media-matches-002.html`
- `external/wpt/css/css-conditional/at-supports-selector-details-content.html`
- `external/wpt/css/css-conditional/css-supports-019.xht`
- `external/wpt/css/css-conditional/at-media-matches-001.html`
- `external/wpt/css/css-conditional/css-supports-034.xht`
- `external/wpt/css/css-conditional/at-supports-023.html`
- `external/wpt/css/css-conditional/at-supports-035.html`
- `external/wpt/css/css-conditional/match-container.tentative.html`
- `external/wpt/css/css-conditional/at-supports-selector-webkit-slider-thumb.tentative.html`
- `external/wpt/css/css-conditional/at-supports-031.html`
- `external/wpt/css/css-conditional/at-supports-014.html`
- `external/wpt/css/css-conditional/css-supports-006.xht`
- `external/wpt/css/css-conditional/at-media-content-003.html`
- `external/wpt/css/css-conditional/at-supports-matches.html`
- `external/wpt/css/css-conditional/css-supports-038.xht`
- `external/wpt/css/css-conditional/supports-basic.html`
- `external/wpt/css/css-conditional/css-supports-002.xht`
- `external/wpt/css/css-conditional/container-queries/style-change-in-container.html`
- `external/wpt/css/css-conditional/container-queries/display-none.html`
- `external/wpt/css/css-conditional/container-queries/container-ident-function.html`
- `external/wpt/css/css-conditional/container-queries/container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/sibling-layout-dependency.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/container-name-computed.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-container-box-tree-changes.html`
- `external/wpt/css/css-conditional/container-queries/container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/svg-root-size-container.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/marker-gcs-after-disconnect-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1429955-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-439886903-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1346969-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/iframe-init-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/remove-dom-child-change-style.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-nested-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-in-canvas-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-005-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-placeholder-inline-size-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/math-block-container-child-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-custom-highlight-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-remove-insert-evaluator-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/mathml-container-type-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-385317081-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-column-group-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-multicol-inside-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-quotes-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1362391-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/force-sibling-style-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/outdent-style-query-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dirty-rowgroup-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-491994185-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/br-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-query-nested-oof-invalidation-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/focus-inside-content-visibility-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-589815788-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/canvas-as-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/orthogonal-replaced-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-372358471-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-element-disconnect-skipped-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-display-none-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/size-change-during-transition-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1505250-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/reversed-ol-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-resource-in-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-591937781-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-text-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-type-change-chrome-legacy-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-346264227-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-004-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-002.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/never-match-container.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-style-query-descendant-restyle.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-baseline.html`
- `external/wpt/css/css-conditional/container-queries/size-container-auto-height.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-nested-dialog.html`
- `external/wpt/css/css-conditional/container-queries/container-units-typed-om.html`
- `external/wpt/css/css-conditional/container-queries/get-animations.html`
- `external/wpt/css/css-conditional/container-queries/size-container-popover-change.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/style-not-sharing-float.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event-002.html`
- `external/wpt/css/css-conditional/container-queries/style-range-var-in-function-change.html`
- `external/wpt/css/css-conditional/container-queries/container-type-containment.html`
- `external/wpt/css/css-conditional/container-queries/multicol-container-001.html`
- `external/wpt/css/css-conditional/container-queries/reattach-container-with-dirty-child.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-remove.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002.html`
- `external/wpt/css/css-conditional/container-queries/backdrop-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-calc-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-em-change.html`
- `external/wpt/css/css-conditional/container-queries/layout-dependent-focus.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-013.html`
- `external/wpt/css/css-conditional/container-queries/container-type-parsing.html`
- `external/wpt/css/css-conditional/container-queries/container-for-cue.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-container-name-custom-change.html`
- `external/wpt/css/css-conditional/container-queries/flex-basis-with-container-type.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-005.html`
- `external/wpt/css/css-conditional/container-queries/container-units-animation.html`
- `external/wpt/css/css-conditional/container-queries/container-nested.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-001.html`
- `external/wpt/css/css-conditional/container-queries/container-units-auto.html`
- `external/wpt/css/css-conditional/container-queries/custom-layout-container-001.https.html`
- `external/wpt/css/css-conditional/container-queries/container-units-rule-cache.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog.html`
- `external/wpt/css/css-conditional/container-queries/container-rule-cssom.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-snapped.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-001.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-user-touch-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/multiple-scroll-state-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-scrollable.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-button-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-both.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot-after-scroll.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-pu-pd-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-arrow-key-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-absolute-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-track-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-computed.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-none.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-stuck.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-spacebar-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-axis.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-hv.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-containment.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wheel-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-multiple-scrollers.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-home-end-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-target-query-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-writing-direction.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-body.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-mouse-drag-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-snap-changing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-relative-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-root.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-001.html`
- `external/wpt/css/css-conditional/container-queries/container-units-basic.html`
- `external/wpt/css/css-conditional/container-queries/multicol-inside-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-006.html`
- `external/wpt/css/css-conditional/container-queries/conditional-container-status.html`
- `external/wpt/css/css-conditional/container-queries/chrome-legacy-skip-recalc.html`
- `external/wpt/css/css-conditional/container-queries/container-computed.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-child-container.html`
- `external/wpt/css/css-conditional/container-queries/container-size-nested-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-container.html`
- `external/wpt/css/css-conditional/container-queries/first-letter-outside-size-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-005.html`
- `external/wpt/css/css-conditional/container-queries/percentage-padding-orthogonal.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-type-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-dynamic-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/multiple-style-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/style-query-document-element.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-006.html`
- `external/wpt/css/css-conditional/container-queries/container-units-small-viewport-fallback.html`
- `external/wpt/css/css-conditional/container-queries/container-for-slot-descendants.html`
- `external/wpt/css/css-conditional/container-queries/nested-query-containers.html`
- `external/wpt/css/css-conditional/container-queries/container-size-shadow-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-bfc-floats.html`
- `external/wpt/css/css-conditional/container-queries/whitespace-update-after-removal.html`
- `external/wpt/css/css-conditional/container-queries/container-size-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-braces-change.html`
- `external/wpt/css/css-conditional/container-queries/container-name-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-no-cycle.html`
- `external/wpt/css/css-conditional/container-queries/container-units-content-box.html`
- `external/wpt/css/css-conditional/container-queries/counters-flex-circular.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-scroll.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-change-svg.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-slotted-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-010.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name.html`
- `external/wpt/css/css-conditional/container-queries/container-units-media-queries.html`
- `external/wpt/css/css-conditional/container-queries/size-container-writing-mode-change.html`
- `external/wpt/css/css-conditional/container-queries/style-negation-with-container-name.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-nested-name-change.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/size-container-no-principal-box.html`
- `external/wpt/css/css-conditional/container-queries/container-type-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-removed-initial.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-size.html`
- `external/wpt/css/css-conditional/container-queries/collapsed-text-minmax-abspos-relayout.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-007.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-multiline-var.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-and-min-width.html`
- `external/wpt/css/css-conditional/container-queries/style-query-guaranteed-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style.html`
- `external/wpt/css/css-conditional/container-queries/container-units-computational-independence.html`
- `external/wpt/css/css-conditional/container-queries/style-container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-fractional.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-tainted.html`
- `external/wpt/css/css-conditional/container-queries/style-query-container-name-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-sharing-via-rule-node.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-change.html`
- `external/wpt/css/css-conditional/container-queries/style-range-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change-named-container.html`
- `external/wpt/css/css-conditional/container-queries/multiple-size-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/deep-nested-inline-size-containers.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-012.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style-range-negative.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container.html`
- `external/wpt/css/css-conditional/container-queries/fieldset-legend-change.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-selection.html`
- `external/wpt/css/css-conditional/container-queries/grid-item-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-003.html`
- `external/wpt/css/css-conditional/container-queries/at-container-serialization.html`
- `external/wpt/css/css-conditional/container-queries/fragmented-container-001.html`
- `external/wpt/css/css-conditional/container-queries/nested-style-size-container.html`
- `external/wpt/css/css-conditional/container-queries/inheritance-from-container.html`
- `external/wpt/css/css-conditional/container-queries/position-sticky-crash.html`
- `external/wpt/css/css-conditional/container-queries/style-container-invalidation-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/table-inside-container-changing-display.html`
- `external/wpt/css/css-conditional/container-queries/orthogonal-wm-container-query.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/container-type-layout-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units.html`
- `external/wpt/css/css-conditional/container-queries/style-query-change-with-ancestor-zoom.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container.html`
- `external/wpt/css/css-conditional/container-queries/unsupported-axis.html`
- `external/wpt/css/css-conditional/container-queries/container-inner-at-rules.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-animation.html`
- `external/wpt/css/css-conditional/container-queries/iframe-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/idlharness.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-unknown-width.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002b.html`
- `external/wpt/css/css-conditional/container-queries/container-longhand-animation-type.html`
- `external/wpt/css/css-conditional/container-queries/container-inside-multicol-with-table.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-root-relative-units-change.html`
- `external/wpt/css/css-conditional/container-queries/query-content-box.html`
- `external/wpt/css/css-conditional/container-queries/change-display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-svglength.html`
- `external/wpt/css/css-conditional/container-queries/container-units-shadow.html`
- `external/wpt/css/css-conditional/container-queries/ineligible-containment.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-011.html`
- `external/wpt/css/css-conditional/container-queries/content-box-size-invalidation-border-box.html`
- `external/wpt/css/css-conditional/container-queries/grid-container.html`
- `external/wpt/css/css-conditional/container-queries/at-container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-skip-invalid.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-004.html`
- `external/wpt/css/css-conditional/container-queries/var-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment-vertical-rl.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-009.html`
- `external/wpt/css/css-conditional/container-queries/registered-color-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/resize-while-content-visibility-hidden.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-create.html`
- `external/wpt/css/css-conditional/container-queries/display-contents.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-subgrid-crash.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-nested-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/auto-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-fallback.html`
- `external/wpt/css/css-conditional/container-queries/column-spanner-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation-after-load.html`
- `external/wpt/css/css-conditional/container-queries/iframe-in-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-inline.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-style-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/query-style-color-powerless.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-parsing.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-004.html`
- `external/wpt/css/css-conditional/container-queries/calc-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/aspect-ratio-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-008.html`
- `external/wpt/css/css-conditional/container-queries/container-type-computed.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/svg-g-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/animation-custom-property-style-query.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-serialization.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change.html`
- `external/wpt/css/css-conditional/container-queries/multiple-conditions-001.html`
- `external/wpt/css/css-conditional/container-queries/style-container-size-unit-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-003.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos.html`
- `external/wpt/css/css-conditional/container-queries/size-container-with-quotes.html`
- `external/wpt/css/css-conditional/container-queries/style-container-viewport-unit-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-block.html`
- `external/wpt/css/css-conditional/container-queries/container-name-parsing.html`
- `external/wpt/css/css-conditional/container-queries/container-units-ineligible-container.html`
- `external/wpt/css/css-conditional/container-queries/inner-first-line-non-matching.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-transition.html`
- `external/wpt/css/css-conditional/container-queries/transition-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/container-name-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/style-query-unset-on-root.html`
- `external/wpt/css/css-conditional/container-queries/size-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/container-selection-unknown-features.html`
- `external/wpt/css/css-conditional/css-supports-018.xht`
- `external/wpt/css/css-conditional/at-supports-012.html`
- `external/wpt/css/css-conditional/css-supports-001.xht`
- `external/wpt/css/css-conditional/at-supports-namespace-002.html`
- `external/wpt/css/css-conditional/at-supports-selector-003.html`
- `external/wpt/css/css-conditional/at-supports-function-general-enclosed.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-serialization.html`
- `external/wpt/css/css-conditional/at-supports-028.html`
- `external/wpt/css/css-conditional/at-media-whitespace-optional-001.html`
- `external/wpt/css/css-conditional/at-supports-013.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-001.html`
- `external/wpt/css/css-conditional/at-supports-017.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-002.html`
- `external/wpt/css/css-conditional/at-supports-018.html`
- `external/wpt/css/css-conditional/css-supports-022.xht`
- `external/wpt/css/css-conditional/at-media-003.html`
- `external/wpt/css/css-conditional/css-supports-021.xht`
- `external/wpt/css/css-conditional/at-supports-034.html`
- `external/wpt/css/css-conditional/css-supports-046.xht`
- `external/wpt/css/css-conditional/at-supports-font-tech-001.html`
- `external/wpt/css/css-conditional/css-supports-010.xht`
- `external/wpt/css/css-conditional/at-media-whitespace-optional-002.html`
- `external/wpt/css/css-conditional/at-media-002.html`
- `external/wpt/css/css-conditional/css-supports-020.xht`
- `external/wpt/css/css-conditional/at-supports-044.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-003.html`
- `external/wpt/css/css-conditional/css-supports-026.xht`
- `external/wpt/css/css-conditional/css-supports-031.xht`
- `external/wpt/css/css-conditional/at-supports-043.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-005.html`
- `external/wpt/css/css-conditional/css-supports-025.xht`
- `external/wpt/css/css-conditional/css-supports-005.xht`
- `external/wpt/css/css-conditional/at-media-content-004.html`
- `external/wpt/css/css-conditional/at-supports-025.html`
- `external/wpt/css/css-conditional/at-supports-032.html`
- `external/wpt/css/css-conditional/at-media-content-001.html`
- `external/wpt/css/css-conditional/container-rule-malformed-prelude.html`
- `external/wpt/css/css-conditional/at-supports-011.html`
- `external/wpt/css/css-conditional/css-supports-024.xht`
- `external/wpt/css/css-conditional/css-supports-037.xht`
- `external/wpt/css/css-conditional/at-supports-038.html`
- `external/wpt/css/css-conditional/at-supports-039.html`
- `external/wpt/css/css-conditional/at-supports-whitespace.html`
- `external/wpt/css/css-conditional/css-supports-033.xht`
- `external/wpt/css/css-conditional/container-queries-basic.html`
- `external/wpt/css/css-conditional/match-container-change-event.tentative.html`
- `external/wpt/css/css-conditional/css-supports-003.xht`
- `external/wpt/css/css-conditional/at-supports-003.html`
- `external/wpt/css/css-conditional/at-supports-001.html`
- `external/wpt/css/css-conditional/at-supports-selector-details-content-before.html`
- `external/wpt/css/css-conditional/at-supports-030.html`
- `external/wpt/css/css-conditional/css-supports-045.xht`
- `external/wpt/css/css-conditional/at-supports-006.html`
- `external/wpt/css/css-conditional/at-supports-046.html`
- `external/wpt/css/css-conditional/at-supports-036.html`
- `external/wpt/css/css-conditional/css-supports-030.xht`
- `external/wpt/css/css-conditional/css-supports-040.xht`
- `external/wpt/css/css-conditional/at-supports-010.html`
- `external/wpt/css/css-conditional/css-supports-043.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-004.html`
- `external/wpt/css/css-conditional/at-supports-selector-004.html`
- `external/wpt/css/css-conditional/at-supports-named-feature-001.html`
- `external/wpt/css/css-conditional/css-supports-035.xht`
- `external/wpt/css/css-conditional/at-supports-020.html`
- `external/wpt/css/css-conditional/at-supports-selector-001.html`
- `external/wpt/css/css-conditional/at-supports-027.html`
- `external/wpt/css/css-conditional/css-supports-011.xht`
- `external/wpt/css/css-conditional/at-supports-016.html`
- `external/wpt/css/css-conditional/at-supports-002.html`
- `external/wpt/css/css-conditional/at-supports-content-003.html`
- `external/wpt/css/css-conditional/css-supports-004.xht`
- `external/wpt/css/css-conditional/css-supports-017.xht`
- `external/wpt/css/css-conditional/css-supports-015.xht`
- `external/wpt/css/css-conditional/at-supports-selector-placeholder.html`
- `external/wpt/css/css-conditional/css-supports-016.xht`
- `external/wpt/css/css-conditional/css-supports-008.xht`
- `external/wpt/css/css-conditional/at-supports-021.html`
- `external/wpt/css/css-conditional/at-supports-selector-picker-icon.html`
- `external/wpt/css/css-conditional/css-supports-044.xht`
- `external/wpt/css/css-conditional/at-media-dynamic-001.html`
- `external/wpt/css/css-conditional/crashtests/supports-malformed.html`
- `external/wpt/css/css-conditional/crashtests/abspos-remove-after-container-query-crash.html`
- `external/wpt/css/css-conditional/at-supports-037.html`
- `external/wpt/css/css-conditional/js/supports-at-rule.html`
- `external/wpt/css/css-conditional/js/001.html`
- `external/wpt/css/css-conditional/js/supports-conditionText.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L3.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L5.html`
- `external/wpt/css/css-conditional/js/CSS-supports-selector-detecting-invalid-in-logical-combinations.html`
- `external/wpt/css/css-conditional/js/CSS-supports-selector-picker.html`
- `external/wpt/css/css-conditional/js/conditional-CSSGroupingRule.html`
- `external/wpt/css/css-conditional/js/CSS-supports-CSSStyleDeclaration.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L4.html`
- `external/wpt/css/css-conditional/js/CSS-supports-details-content-pseudo-parsing.html`
- `external/wpt/css/css-conditional/css-supports-039.xht`
- `external/wpt/css/css-conditional/at-media-001.html`
- `external/wpt/css/css-conditional/css-supports-014.xht`
- `external/wpt/css/css-conditional/idlharness.html`
- `external/wpt/css/css-conditional/at-supports-019.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-006.html`
- `external/wpt/css/css-conditional/at-supports-005.html`
- `external/wpt/css/css-conditional/css-supports-007.xht`
- `external/wpt/css/css-conditional/css-supports-042.xht`
- `external/wpt/css/css-conditional/at-supports-024.html`
- `external/wpt/css/css-conditional/at-supports-content-001.html`
- `external/wpt/css/css-conditional/css-supports-041.xht`
- `external/wpt/css/css-conditional/css-supports-012.xht`
- `external/wpt/css/css-conditional/css-supports-029.xht`
- `external/wpt/css/css-conditional/at-supports-048.html`
- `external/wpt/css/css-conditional/at-supports-008.html`
- `external/wpt/css/css-conditional/at-supports-named-feature-002.html`
- `external/wpt/css/css-conditional/at-supports-selector-file-selector-button.html`
- `external/wpt/css/css-mixins/functions/function-parameter-types.tentative.html`
- `external/wpt/css/css-mixins/functions/at-function-parsing.html`
- `external/wpt/css/css-mixins/functions/function-layer.html`
- `external/wpt/css/css-mixins/functions/at-function-cssom.html`
- `external/wpt/css/css-mixins/functions/function-shadow-container.html`
- `external/wpt/css/css-mixins/functions/function-definition-scope.html`
- `external/wpt/css/css-mixins/functions/dashed-function-named-arg.tentative.html`
- `external/wpt/css/css-mixins/functions/dashed-function-cycles.html`
- `external/wpt/css/css-mixins/functions/dashed-function-standard-property.html`
- `external/wpt/css/css-mixins/functions/local-var-substitution.html`
- `external/wpt/css/css-mixins/functions/function-parameter-scoping.html`
- `external/wpt/css/css-mixins/functions/function-in-media.html`
- `external/wpt/css/css-mixins/functions/function-attr.html`
- `external/wpt/css/css-mixins/functions/local-inherit-substitution.html`
- `external/wpt/css/css-mixins/functions/dashed-function-parsing.html`
- `external/wpt/css/css-mixins/functions/function-shadow.html`
- `external/wpt/css/css-mixins/functions/function-shadow-animations.html`
- `external/wpt/css/css-mixins/functions/function-relative-units.html`
- `external/wpt/css/css-mixins/functions/local-if-substitution.html`
- `external/wpt/css/css-mixins/functions/at-function-cssom-important.html`
- `external/wpt/css/css-mixins/functions/at-function-cssom-shared-text.html`
- `external/wpt/css/css-mixins/functions/local-attr-substitution.html`
- `external/wpt/css/css-mixins/functions/function-conditionals.html`
- `external/wpt/css/css-mixins/functions/function-shadow-cache.html`
- `external/wpt/css/css-mixins/functions/function-container-style.html`
- `external/wpt/css/css-mixins/functions/function-media-dynamic.html`
- `external/wpt/css/css-mixins/functions/function-property-context.html`
- `external/wpt/css/css-mixins/functions/function-container-dynamic.html`
- `external/wpt/css/css-mixins/functions/at-function-cssom-local-variables.html`
- `external/wpt/css/css-mixins/functions/function-container-self.html`
- `external/wpt/css/css-mixins/functions/function-invalidation.html`
- `external/wpt/css/css-mixins/functions/dashed-function-eval.html`
- `external/wpt/css/css-mixins/functions/function-shadow-invalidation.html`
- `external/wpt/css/css-mixins/mixins/mixin-parsing.html`
- `external/wpt/css/css-mixins/mixins/mixin-media-query-invalidation.html`
- `external/wpt/css/css-mixins/mixins/contents-nested-declarations-fallback.html`
- `external/wpt/css/css-mixins/mixins/mixin-cssom.tentative.html`
- `external/wpt/css/css-mixins/mixins/mixin-basic.html`
- `external/wpt/css/css-mixins/mixins/contents-nested-declarations.html`
- `external/wpt/css/css-mixins/mixins/mixin-locals.html`
- `external/wpt/css/css-mixins/mixins/contents-rule.html`
- `external/wpt/css/css-mixins/mixins/mixin-shared-across-documents.html`
- `external/wpt/css/css-mixins/mixins/mixin-from-import-with-media-queries.html`
- `external/wpt/css/css-mixins/mixins/mixin-layers.html`
- `external/wpt/css/css-mixins/mixins/mixin-declarations.html`
- `external/wpt/css/css-mixins/mixins/apply-within-mixin.html`
- `external/wpt/css/css-mixins/mixins/mixin-parameters.html`
- `external/wpt/css/css-mixins/mixins/apply-top-level.html`
- `external/wpt/css/css-mixins/mixins/mixin-cycle.tentative.html`
- `external/wpt/css/css-mixins/mixins/mixin-invalidation.tentative.html`
- `external/wpt/css/css-mixins/mixins/mixin-media-query-invalidation-2.html`
- `external/wpt/css/css-mixins/mixins/mixin-unscoped.tentative.html`
- `external/wpt/css/css-mixins/mixins/mixin-shared-sheet-no-mixins-in-scope.html`
- `external/wpt/css/css-mixins/mixins/mixin-parameter-inheritance.tentative.html`
- `external/wpt/css/css-mixins/mixins/important.html`
- `external/wpt/css/css-mixins/mixins/mixin-cross-stylesheet.html`
- `external/wpt/css/css-mixins/mixins/mixin-shadow-dom.html`
- `external/wpt/css/css-mixins/mixins/mixin-from-import.html`
- `external/wpt/css/css-mixins/mixins/apply-nested-declarations.html`
- `external/wpt/css/css-mixins/mixins/mixin-conditionals.html`
- `external/wpt/css/css-mixins/private/css-private-invalidation.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-lexical-scope.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-rule-types.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-mixins.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-mixins-nesting.tentative.html`
- `external/wpt/css/css-mixins/private/private-cssom-style-api.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-per-source-block.tentative.html`
- `external/wpt/css/css-mixins/private/private-cssom-serialization.tentative.html`
- `external/wpt/css/css-mixins/private/private-cssom-insert-rule.tentative.html`
- `external/wpt/css/css-mixins/private/private-shared-stylesheet.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-mixins-cssom.tentative.html`
- `external/wpt/css/css-nesting/nesting-basic.html`
- `external/wpt/css/css-nesting/supports-is-consistent.html`
- `external/wpt/css/css-nesting/nesting-revert-rule.html`
- `external/wpt/css/css-nesting/implicit-nesting.html`
- `external/wpt/css/css-nesting/host-nesting-004.html`
- `external/wpt/css/css-nesting/nested-declarations-matching.html`
- `external/wpt/css/css-nesting/mixed-declarations-rules.html`
- `external/wpt/css/css-nesting/has-nesting.html`
- `external/wpt/css/css-nesting/nesting-type-selector.html`
- `external/wpt/css/css-nesting/nesting-braces-in-strings.html`
- `external/wpt/css/css-nesting/invalidation-001.html`
- `external/wpt/css/css-nesting/implicit-parent-insertion-crash.html`
- `external/wpt/css/css-nesting/nested-rule-cssom-invalidation.html`
- `external/wpt/css/css-nesting/pseudo-where-crash.html`
- `external/wpt/css/css-nesting/nested-error-recovery.html`
- `external/wpt/css/css-nesting/block-skipping.html`
- `external/wpt/css/css-nesting/cssom.html`
- `external/wpt/css/css-nesting/conditional-properties.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-002.html`
- `external/wpt/css/css-nesting/nesting-layer.html`
- `external/wpt/css/css-nesting/implicit-nesting-ident-recovery.html`
- `external/wpt/css/css-nesting/nest-containing-forgiving.html`
- `external/wpt/css/css-nesting/nested-media-in-layer.html`
- `external/wpt/css/css-nesting/invalidation-002.html`
- `external/wpt/css/css-nesting/delete-other-rule-crash.html`
- `external/wpt/css/css-nesting/set-selector-text.html`
- `external/wpt/css/css-nesting/top-level-parent-pseudo-specificity.html`
- `external/wpt/css/css-nesting/host-nesting-001.html`
- `external/wpt/css/css-nesting/implicit-nesting-ident.html`
- `external/wpt/css/css-nesting/parent-pseudo-in-placeholder-crash.html`
- `external/wpt/css/css-nesting/nested-declarations-cssom-whitespace.html`
- `external/wpt/css/css-nesting/top-level-is-scope.html`
- `external/wpt/css/css-nesting/serialize-group-rules-with-decls.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-003.html`
- `external/wpt/css/css-nesting/supports-rule.html`
- `external/wpt/css/css-nesting/double-parent-pseudo-in-placeholder-crash.html`
- `external/wpt/css/css-nesting/pseudo-part-crash.html`
- `external/wpt/css/css-nesting/style-rule-style-after-insert-rule.html`
- `external/wpt/css/css-nesting/host-nesting-002.html`
- `external/wpt/css/css-nesting/host-nesting-005.html`
- `external/wpt/css/css-nesting/host-nesting-003.html`
- `external/wpt/css/css-nesting/invalidation-003.html`
- `external/wpt/css/css-nesting/invalidation-004.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-001.html`
- `external/wpt/css/css-nesting/invalid-inner-rules.html`
- `external/wpt/css/css-nesting/nested-declarations-clone-independence.html`
- `external/wpt/css/css-nesting/nested-declarations-cssom.html`
- `external/wpt/css/css-nesting/conditional-rules.html`
- `external/wpt/css/css-nesting/parsing.html`
- `external/wpt/css/css-values/if-conditionals.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/basic-deferred-evaluation.tentative.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/propagate-nonce-inline-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/propagate-nonce-inline-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-nonce-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/delay-load-event.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/repeated-imports.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-of-promise-result.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/cyclic-tla-defer-eval.tentative.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-base-url-inline-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.worker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/tla-deferred-evaluation.tentative.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/propagate-nonce-external-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-base-url-inline-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/v8-code-cache.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/alpha/base-url-worker-importScripts.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/alpha/base-url-worker.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/alpha/base-url.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/shared-dependency-repeated-import.https.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/inline-event-handler.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports-script-error.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/basic.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/with-import-assertions.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/with-import-assertions.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/basic.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/basic.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/worklet.https.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/serviceworker.any.serviceworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/with-import-assertions.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/css-import-in-worker.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/css-import-in-worker.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-base-url-external-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/repeated-imports.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports-fetch-error.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/concurrent-failed-imports.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-nonce-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports-credentials-setTimeout.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/repeated-imports.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-other-document.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/propagate-nonce-external-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/concurrent-failed-imports.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports-credentials.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-base-url-external-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.sharedworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url-workers.window.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/concurrent-failed-imports.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-7.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/modulepreload-inline-referrerpolicy.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/fetch-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/error-type-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-async-execorder.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/type.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-3.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/nested-imports.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/charset-03.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-import-referrer.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-subgraph-404.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/late-star-export-request.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/error-type-3.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-same-origin.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/duplicated-imports-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-origin.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-5.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/errorhandling.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-6.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/error-and-slow-dependency.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/compilation-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/shared-dependency-repeated-import.https.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-import-referrer-base-url.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-no-referrer.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-vs-script-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/integrity.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-8.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/error-type-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/choice-of-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-origin-when-cross-origin.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/single-evaluation-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/load-error-events.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/duplicated-imports-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/compilation-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/modulepreload-cross-origin-referrerpolicy.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/custom-element-exception.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/late-namespace-request.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-strict-policies.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/charset-02.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/nomodule-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/execorder.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/single-evaluation-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/slow-cycle.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-url.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-url.any.serviceworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve-multiple-scripts.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve.any.sharedworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-url.any.sharedworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-object.any.sharedworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-object.any.worker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve.any.serviceworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-object.any.serviceworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve.any.worker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve-importmap.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-url.any.worker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/crossorigin.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/modulepreload-referrerpolicy.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-3.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/specifier-error.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-4.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-no-async-onload.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-defer-onload.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/top-level-await/sibling-imports-not-blocked.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/top-level-await/sibling-imports-not-blocked.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/fetch-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/load-error-events-inline.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/script-for-event.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-policy-for-descendants.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inactive-context-import.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/charset-01.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-async-inserted-execorder.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-async-onload.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/choice-of-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/concurrent-failed-imports.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/choice-of-error-3.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-unsafe-url.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-4.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/currentScript-null.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/modulepreload-referrer-check.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-vs-script-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-5.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/credentials.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/imports.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/integrity.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/credentials.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/relative-urls.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/content-type-checking.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/css-module-parse-error.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/referrer-policies.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/script-element-css-src.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/css-module-worker-test.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/charset-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/repeated-import.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/import-css-module-basic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/charset.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/load-error-events.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/cors-crossorigin-requests.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/import-css-module-dynamic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/redirect-relative-urls.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/charset-bom.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/redirect.html`
- `wpt_internal/external-queries/declarations.html`
- `wpt_internal/external-queries/abandoned.https.html`
- `wpt_internal/external-queries/late-answers.https.html`
- `wpt_internal/external-queries/api.https.html`
- `wpt_internal/external-queries/insecure-context.html`
- `wpt_internal/external-queries/timeout-and-display.https.html`
- `wpt_internal/external-queries/csp.https.html`
- `wpt_internal/external-queries/script.https.html`
- `wpt_internal/external-queries/api-request-parts.https.html`
- `wpt_internal/external-queries/edge-cases-asking.https.html`
- `wpt_internal/external-queries/param-literal.https.html`
- `wpt_internal/external-queries/rules.html`
- `wpt_internal/external-queries/names.https.html`
- `wpt_internal/external-queries/without-script.https.html`
- `wpt_internal/external-queries/rendering.https.html`
- `wpt_internal/external-queries/external-query-details.https.html`
- `wpt_internal/external-queries/not-blocking.https.html`
- `wpt_internal/external-queries/script-asking.https.html`
- `wpt_internal/external-queries/api-responses.https.html`
- `wpt_internal/external-queries/conditions.https.html`
- `wpt_internal/external-queries/api-request.https.html`
- `wpt_internal/external-queries/edge-cases.html`
- `wpt_internal/external-queries/timeouts.https.html`
- `wpt_internal/external-queries/parsing.https.html`
- `wpt_internal/external-queries/script-refresh.https.html`
- `wpt_internal/external-queries/csp-directives.https.html`
- `wpt_internal/external-queries/external-query-set.https.html`
- `wpt_internal/external-queries/script-loading.https.html`

</details>

### Regressions: Passed

941 tests ran as expected, 1 didn't: 1 of them also fail without the feature.

Ran 2027-01-01 05:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

945 tests: 936 passed, 3 skipped, 5 expected failures, 1 known failure.

#### Didn't pass or didn't run

- `webexposed/global-interface-listing.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only ConfirmAttribute, CSSRevealedPseudoClass, EnabledbyAttribute, ExternalQueries, FormObjects, RevealAttribute, SelectorObserver, WatchSelector on, the features whose patches change this test's expected results and this patch's own, so another proposal in the combined build causes it. Names that the expected results don't have: BeforeFilterEvent, query, constructor, onrestore, HTMLAxisElement and 113 more, added by tabs-element-v2, switch-element, filterable-select, tree-element, json-templates, include-element, openable-attribute, chart-element, collector-element, autosave-attribute, fielderror-element, line-numbers, matchvalue-attribute, pending-forms, scrollsync-attribute, toggle-button, format-attribute, highlight-attribute, link-delegation, relation-attribute, toolbar-element, autocurrent-attribute, iframe-poster, select-multiple.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +interface BeforeFilterEvent : Event
  +    attribute @@toStringTag
  +    getter query
  +    method constructor
  +    getter onrestore
  +    setter onrestore
  +interface HTMLAxisElement : HTMLElement
  +    attribute @@toStringTag
  +    getter type
  +    method constructor
  +    setter type
  +interface HTMLBranchElement : HTMLTreeItemElement
  +    attribute @@toStringTag
  +    getter items
  +    getter open
  +    method constructor
  +    setter open
  +    getter isToggle
  +    getter pressed
  +    getter toggleGroupName
  +    setter isToggle
  +    setter pressed
  +    setter toggleGroupName
  +interface HTMLChartElement : HTMLElement
  +    attribute @@toStringTag
  +    getter horizontal
  +    getter stacked
  +    getter type
  +    method constructor
  +    setter horizontal
  +    setter stacked
  +    setter type
  +interface HTMLCollectorElement : HTMLElement
  +    attribute @@toStringTag
  +    getter disabled
  +    getter form
  +    getter formatter
  +    getter labels
  +    getter linked
  +    getter name
  ... and 258 more lines</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/code-cache-nonce.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Third dynamic import should use nonce=ghi
  -  promise_test: Unhandled rejection with value: object &quot;TypeError: Failed to fetch dynamically imported module: http://web-platform.test:8001/html/semantics/scripting-1/the-script-element/module/imports-a.js&quot;</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/code-cache-base-url.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] gamma - Function
  -  assert_equals: expected &quot;gamma/import.js&quot; but got &quot;beta/import.js&quot;</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-in-xhtml.xhtml`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] module script in XHTML documents should be evaluated.
  +  assert_true: expected true got undefined
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-style-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000011040210C040 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-conditional/at-supports-namespace-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001BEC02103B48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/no-active-script-classic-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/no-active-script-module-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-cascade/important-transition-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>936 passed</summary>

- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/alpha/base-url.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/alpha/base-url-worker-importScripts.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/alpha/base-url-worker.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-of-promise-result.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/with-import-assertions.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/with-import-assertions.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/css-import-in-worker.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/worklet.https.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/serviceworker.any.serviceworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/basic.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/basic.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/with-import-assertions.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/css-import-in-worker.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/microtasks/basic.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/propagate-nonce-external-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports-credentials-setTimeout.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/propagate-nonce-inline-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-base-url-inline-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/v8-code-cache.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/concurrent-failed-imports.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/concurrent-failed-imports.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/shared-dependency-repeated-import.https.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/tla-deferred-evaluation.tentative.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports-credentials.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-nonce-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/repeated-imports.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url-workers.window.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports-script-error.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/basic-deferred-evaluation.tentative.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/cyclic-tla-defer-eval.tentative.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/repeated-imports.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-base-url-external-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-nonce-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/delay-load-event.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/propagate-nonce-inline-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/propagate-nonce-external-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/concurrent-failed-imports.any.sharedworker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.sharedworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/repeated-imports.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/blob-url.any.worker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-base-url-external-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-other-document.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/dynamic-imports-fetch-error.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/inline-event-handler.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/dynamic-import/string-compilation-base-url-inline-classic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-same-origin.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/modulepreload-inline-referrerpolicy.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/modulepreload-referrerpolicy.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-5.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-7.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/duplicated-imports-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/late-namespace-request.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-import-referrer-base-url.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-4.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/top-level-await/sibling-imports-not-blocked.any.worker.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/top-level-await/sibling-imports-not-blocked.any.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/shared-dependency-repeated-import.https.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-url.any.worker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-object.any.worker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve.any.serviceworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve-multiple-scripts.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-object.any.sharedworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve.any.sharedworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve-importmap.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-url.any.serviceworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-object.any.serviceworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-resolve.any.worker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-url.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-meta/import-meta-url.any.sharedworker-module.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-no-async-onload.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/error-type-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-defer-onload.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/slow-cycle.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-async-inserted-execorder.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-3.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-8.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/currentScript-null.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/imports.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-policy-for-descendants.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/nomodule-attribute.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/concurrent-failed-imports.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/execorder.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-4.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-3.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/specifier-error.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-no-referrer.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/custom-element-exception.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/load-error-events.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/choice-of-error-3.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/charset-01.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-async-onload.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/single-evaluation-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-6.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/duplicated-imports-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/compilation-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/error-type-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/charset-02.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/script-for-event.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/type.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-5.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inline-async-execorder.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/modulepreload-cross-origin-referrerpolicy.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/credentials.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/charset-03.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/late-star-export-request.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/nested-imports.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/fetch-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/error-type-3.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/integrity.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/choice-of-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/crossorigin.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-import-referrer.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-vs-script-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/fetch-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-unsafe-url.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/module-vs-script-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/inactive-context-import.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/modulepreload-referrer-check.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/error-and-slow-dependency.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-origin.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/evaluation-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/choice-of-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/errorhandling.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/import-subgraph-404.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/single-evaluation-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/compilation-error-1.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-strict-policies.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/referrer-origin-when-cross-origin.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/load-error-events-inline.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/module/instantiation-error-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/import-css-module-dynamic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/css-module-parse-error.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/repeated-import.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/load-error-events.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/content-type-checking.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/script-element-css-src.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/css-module-worker-test.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/redirect-relative-urls.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/credentials.sub.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/import-css-module-basic.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/charset.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/integrity.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/charset-bom.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/redirect.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/cors-crossorigin-requests.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/charset-2.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/relative-urls.html`
- `external/wpt/html/semantics/scripting-1/the-script-element/css-module/referrer-policies.sub.html`
- `external/wpt/css/css-cascade/scope-hover.html`
- `external/wpt/css/css-cascade/parsing/supports-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/all-invalid.html`
- `external/wpt/css/css-cascade/parsing/all-valid.html`
- `external/wpt/css/css-cascade/parsing/layer-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/layer.html`
- `external/wpt/css/css-cascade/scope-media.html`
- `external/wpt/css/css-cascade/scope-shadow-sharing.html`
- `external/wpt/css/css-cascade/scope-specificity.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=2`
- `external/wpt/css/css-cascade/revert-layer-005.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=4`
- `external/wpt/css/css-cascade/revert-layer-001.html`
- `external/wpt/css/css-cascade/revert-layer-012.html`
- `external/wpt/css/css-cascade/revert-val-004.html`
- `external/wpt/css/css-cascade/revert-val-009.html`
- `external/wpt/css/css-cascade/scope-start-mixed-case-type-selector.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=7`
- `external/wpt/css/css-cascade/layer-namespace-sandwich-crash.html`
- `external/wpt/css/css-cascade/all-prop-revert-color.html`
- `external/wpt/css/css-cascade/scope-has-crash.html`
- `external/wpt/css/css-cascade/revert-val-006.html`
- `external/wpt/css/css-cascade/scope-import-multiple.html`
- `external/wpt/css/css-cascade/scope-import-scope-pseudo.html`
- `external/wpt/css/css-cascade/scope-style-sharing-001.html`
- `external/wpt/css/css-cascade/idlharness.html`
- `external/wpt/css/css-cascade/scope-implicit-006-print.html`
- `external/wpt/css/css-cascade/important-prop.html`
- `external/wpt/css/css-cascade/revert-val-008.html`
- `external/wpt/css/css-cascade/scope-import-inner-scope.html`
- `external/wpt/css/css-cascade/revert-rule-shadow.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=5`
- `external/wpt/css/css-cascade/scope-implicit-remove-sheet.html`
- `external/wpt/css/css-cascade/import-conditions.html`
- `external/wpt/css/css-cascade/scope-inner-pseudo-scope-crash.html`
- `external/wpt/css/css-cascade/scope-placeholder.html`
- `external/wpt/css/css-cascade/layer-import.html`
- `external/wpt/css/css-cascade/revert-layer-015.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=6`
- `external/wpt/css/css-cascade/initial-color-background-001.html`
- `external/wpt/css/css-cascade/scope-import-scope-end.html`
- `external/wpt/css/css-cascade/scope-import-scope-start.html`
- `external/wpt/css/css-cascade/revert-layer-007.html`
- `external/wpt/css/css-cascade/scope-pseudo-element.html`
- `external/wpt/css/css-cascade/revert-val-011.html`
- `external/wpt/css/css-cascade/scope-style-sharing-002.html`
- `external/wpt/css/css-cascade/all-prop-initial-color.html`
- `external/wpt/css/css-cascade/revert-val-002.html`
- `external/wpt/css/css-cascade/import-mime-type-quirks.html`
- `external/wpt/css/css-cascade/layer-important.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing.html`
- `external/wpt/css/css-cascade/tons-of-declarations-crash.html`
- `external/wpt/css/css-cascade/all-prop-002.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=0`
- `external/wpt/css/css-cascade/layer-basic.html`
- `external/wpt/css/css-cascade/unset-value-storage.html`
- `external/wpt/css/css-cascade/scope-declaration-list-crash.html`
- `external/wpt/css/css-cascade/layer-vs-inline-style.html`
- `external/wpt/css/css-cascade/presentational-hints-cascade.html`
- `external/wpt/css/css-cascade/scope-pseudo-element-matching.html`
- `external/wpt/css/css-cascade/revert-rule-basic.html`
- `external/wpt/css/css-cascade/all-prop-initial-visited.html`
- `external/wpt/css/css-cascade/duplicate-stylesheets.html`
- `external/wpt/css/css-cascade/unset-val-001.html`
- `external/wpt/css/css-cascade/layer-keyframes-override.html`
- `external/wpt/css/css-cascade/layer-cssom-insert-after-style.html`
- `external/wpt/css/css-cascade/revert-val-003.html`
- `external/wpt/css/css-cascade/revert-val-007.html`
- `external/wpt/css/css-cascade/scope-proximity.html`
- `external/wpt/css/css-cascade/layer-stylesheet-multi-adoption.html`
- `external/wpt/css/css-cascade/scope-implicit-sibling-mutations.html`
- `external/wpt/css/css-cascade/scope-shadow.html`
- `external/wpt/css/css-cascade/layer-font-face-override.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse.html`
- `external/wpt/css/css-cascade/scope-implicit-004-print.xhtml`
- `external/wpt/css/css-cascade/initial-background-color.html`
- `external/wpt/css/css-cascade/layer-rules-cssom.html`
- `external/wpt/css/css-cascade/layer-replaceSync-clears-stale.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=0`
- `external/wpt/css/css-cascade/important-vs-inline-002.html`
- `external/wpt/css/css-cascade/scope-implicit-003-print.html`
- `external/wpt/css/css-cascade/layer-statement-before-import.html`
- `external/wpt/css/css-cascade/revert-layer-002.html`
- `external/wpt/css/css-cascade/declaration-context.html`
- `external/wpt/css/css-cascade/scope-slotted.html`
- `external/wpt/css/css-cascade/revert-layer-014.html`
- `external/wpt/css/css-cascade/revert-rule-cycle.tentative.html`
- `external/wpt/css/css-cascade/scope-nesting.html`
- `external/wpt/css/css-cascade/revert-rule-custom-property.html`
- `external/wpt/css/css-cascade/layer-counter-style-override.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=3`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=7`
- `external/wpt/css/css-cascade/all-prop-revert-layer.html`
- `external/wpt/css/css-cascade/layer-property-override.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=5`
- `external/wpt/css/css-cascade/scope-invalidation.html`
- `external/wpt/css/css-cascade/layer-order-invalidation-shadow-dom.html`
- `external/wpt/css/css-cascade/at-scope-parsing.html`
- `external/wpt/css/css-cascade/scope-implicit-005-print.html`
- `external/wpt/css/css-cascade/scope-implicit-constructed-document.html`
- `external/wpt/css/css-cascade/layer-slotted-rule.html`
- `external/wpt/css/css-cascade/scope-import-implicit.html`
- `external/wpt/css/css-cascade/scope-implicit-001-print.html`
- `external/wpt/css/css-cascade/revert-layer-003.html`
- `external/wpt/css/css-cascade/scope-part.html`
- `external/wpt/css/css-cascade/scope-visited-cssom.html`
- `external/wpt/css/css-cascade/revert-layer-008.html`
- `external/wpt/css/css-cascade/scope-starting-style.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=2`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse-at-property.html`
- `external/wpt/css/css-cascade/important-vs-inline-001.html`
- `external/wpt/css/css-cascade/scope-name-defining-rules.html`
- `external/wpt/css/css-cascade/layers-basic.html`
- `external/wpt/css/css-cascade/revert-layer-006.html`
- `external/wpt/css/css-cascade/scope-import-parent-pseudo.html`
- `external/wpt/css/css-cascade/import-conditional-002.html`
- `external/wpt/css/css-cascade/at-scope-relative-syntax.html`
- `external/wpt/css/css-cascade/all-prop-001.html`
- `external/wpt/css/css-cascade/scope-ua-shadow-host.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing-important.html`
- `external/wpt/css/css-cascade/inline-style-background.html`
- `external/wpt/css/css-cascade/inline-style-revert-layer-crash.html`
- `external/wpt/css/css-cascade/all-prop-unset-color.html`
- `external/wpt/css/css-cascade/scope-implicit-002-print.html`
- `external/wpt/css/css-cascade/layer-media-toggle.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=4`
- `external/wpt/css/css-cascade/scope-evaluation.html`
- `external/wpt/css/css-cascade/unset-val-002.html`
- `external/wpt/css/css-cascade/scope-rule-attr-with-colons.html`
- `external/wpt/css/css-cascade/revert-layer-010.html`
- `external/wpt/css/css-cascade/scope-supports.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=3`
- `external/wpt/css/css-cascade/revert-rule-important.html`
- `external/wpt/css/css-cascade/scope-featureless.html`
- `external/wpt/css/css-cascade/all-prop-initial-xml.html`
- `external/wpt/css/css-cascade/scope-container.html`
- `external/wpt/css/css-cascade/revert-layer-013.html`
- `external/wpt/css/css-cascade/scope-visited.html`
- `external/wpt/css/css-cascade/scope-implicit.html`
- `external/wpt/css/css-cascade/scope-implicit-external.html`
- `external/wpt/css/css-cascade/scope-insert-rule.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=6`
- `external/wpt/css/css-cascade/scope-nested-declarations-invalidation-crash.html`
- `external/wpt/css/css-cascade/scope-overlapping-has.html`
- `external/wpt/css/css-cascade/scope-declarations.html`
- `external/wpt/css/css-cascade/scope-has-inner-crash.html`
- `external/wpt/css/css-cascade/all-prop-revert-visited.html`
- `external/wpt/css/css-cascade/scope-implicit-crash-print.html`
- `external/wpt/css/css-cascade/layer-statement-copy-crash.html`
- `external/wpt/css/css-cascade/inherit-initial.html`
- `external/wpt/css/css-cascade/revert-rule-layer.html`
- `external/wpt/css/css-cascade/revert-val-001.html`
- `external/wpt/css/css-cascade/layer-media-query.html`
- `external/wpt/css/css-cascade/scope-layer.html`
- `external/wpt/css/css-cascade/scope-cssom.html`
- `external/wpt/css/css-cascade/all-prop-unset-visited.html`
- `external/wpt/css/css-cascade/important-vs-inline-003.html`
- `external/wpt/css/css-cascade/all-prop-inherit-color.html`
- `external/wpt/css/css-cascade/presentational-hints-rollback.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=1`
- `external/wpt/css/css-cascade/import-conditional-001.html`
- `external/wpt/css/css-cascade/revert-val-005.html`
- `external/wpt/css/css-cascade/revert-layer-009.html`
- `external/wpt/css/css-cascade/scope-shadow-host-outer-and-inner-scope.html`
- `external/wpt/css/css-cascade/import-removal.html`
- `external/wpt/css/css-cascade/revert-rule-revert-layer.html`
- `external/wpt/css/css-cascade/revert-layer-011.html`
- `external/wpt/css/css-cascade/scope-focus.html`
- `external/wpt/css/css-cascade/scope-sheet-invalidation.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=1`
- `external/wpt/css/css-cascade/scope-deep.html`
- `external/wpt/css/css-cascade/layer-rule-invalid-name.html`
- `external/wpt/css/css-cascade/revert-val-010.html`
- `external/wpt/css/css-cascade/revert-layer-004.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-385317081-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-text-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-resource-in-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-346264227-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/focus-inside-content-visibility-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-remove-insert-evaluator-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-column-group-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-type-change-chrome-legacy-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/mathml-container-type-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/reversed-ol-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-custom-highlight-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/orthogonal-replaced-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/size-change-during-transition-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-quotes-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/iframe-init-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1429955-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-372358471-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-multicol-inside-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1505250-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dirty-rowgroup-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/math-block-container-child-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-in-canvas-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1346969-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-nested-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/remove-dom-child-change-style.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-display-none-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/force-sibling-style-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/marker-gcs-after-disconnect-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-591937781-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-439886903-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1362391-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-004-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-element-disconnect-skipped-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-589815788-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-491994185-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-placeholder-inline-size-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/br-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/outdent-style-query-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-005-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/canvas-as-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-query-nested-oof-invalidation-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-absolute-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-axis.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-user-touch-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-track-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-target-query-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-home-end-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-both.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-001.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-writing-direction.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-computed.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-snap-changing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-hv.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-scrollable.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-button-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/multiple-scroll-state-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-stuck.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wheel-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-pu-pd-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-snapped.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-multiple-scrollers.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-body.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-spacebar-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-containment.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-relative-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot-after-scroll.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-none.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-mouse-drag-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-arrow-key-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-002.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-unknown-width.html`
- `external/wpt/css/css-conditional/container-queries/auto-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/multiple-conditions-001.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-parsing.html`
- `external/wpt/css/css-conditional/container-queries/registered-color-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-name-computed.html`
- `external/wpt/css/css-conditional/container-queries/container-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/container-size-nested-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/style-negation-with-container-name.html`
- `external/wpt/css/css-conditional/container-queries/display-contents.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-tainted.html`
- `external/wpt/css/css-conditional/container-queries/container-units-svglength.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-and-min-width.html`
- `external/wpt/css/css-conditional/container-queries/query-style-color-powerless.html`
- `external/wpt/css/css-conditional/container-queries/multicol-container-001.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-em-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-change-with-ancestor-zoom.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-change.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-remove.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-transition.html`
- `external/wpt/css/css-conditional/container-queries/container-for-slot-descendants.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-skip-invalid.html`
- `external/wpt/css/css-conditional/container-queries/first-letter-outside-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-nested-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/backdrop-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/inner-first-line-non-matching.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-serialization.html`
- `external/wpt/css/css-conditional/container-queries/style-query-container-name-change.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-001.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-002.html`
- `external/wpt/css/css-conditional/container-queries/style-query-document-element.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-type-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/reattach-container-with-dirty-child.html`
- `external/wpt/css/css-conditional/container-queries/aspect-ratio-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/size-container-popover-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-001.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-004.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-no-cycle.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-fractional.html`
- `external/wpt/css/css-conditional/container-queries/size-container-writing-mode-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-nested-name-change.html`
- `external/wpt/css/css-conditional/container-queries/size-container-with-quotes.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name.html`
- `external/wpt/css/css-conditional/container-queries/custom-layout-container-001.https.html`
- `external/wpt/css/css-conditional/container-queries/fragmented-container-001.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-removed-initial.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002b.html`
- `external/wpt/css/css-conditional/container-queries/svg-root-size-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-005.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change-named-container.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-container.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event-002.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-012.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style-range-negative.html`
- `external/wpt/css/css-conditional/container-queries/container-name-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/animation-custom-property-style-query.html`
- `external/wpt/css/css-conditional/container-queries/collapsed-text-minmax-abspos-relayout.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-003.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-size-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/whitespace-update-after-removal.html`
- `external/wpt/css/css-conditional/container-queries/display-none.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-013.html`
- `external/wpt/css/css-conditional/container-queries/nested-style-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-ident-function.html`
- `external/wpt/css/css-conditional/container-queries/flex-basis-with-container-type.html`
- `external/wpt/css/css-conditional/container-queries/container-type-computed.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-block.html`
- `external/wpt/css/css-conditional/container-queries/sibling-layout-dependency.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-container-name-custom-change.html`
- `external/wpt/css/css-conditional/container-queries/container-longhand-animation-type.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container.html`
- `external/wpt/css/css-conditional/container-queries/orthogonal-wm-container-query.html`
- `external/wpt/css/css-conditional/container-queries/multiple-size-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/style-not-sharing-float.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-006.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-004.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment-vertical-rl.html`
- `external/wpt/css/css-conditional/container-queries/style-container-invalidation-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/iframe-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-006.html`
- `external/wpt/css/css-conditional/container-queries/container-nested.html`
- `external/wpt/css/css-conditional/container-queries/container-type-parsing.html`
- `external/wpt/css/css-conditional/container-queries/container-rule-cssom.html`
- `external/wpt/css/css-conditional/container-queries/style-range-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/get-animations.html`
- `external/wpt/css/css-conditional/container-queries/transition-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/change-display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-003.html`
- `external/wpt/css/css-conditional/container-queries/style-change-in-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-008.html`
- `external/wpt/css/css-conditional/container-queries/resize-while-content-visibility-hidden.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-style-query-descendant-restyle.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-011.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient.html`
- `external/wpt/css/css-conditional/container-queries/inheritance-from-container.html`
- `external/wpt/css/css-conditional/container-queries/conditional-container-status.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-multiline-var.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-baseline.html`
- `external/wpt/css/css-conditional/container-queries/container-units-content-box.html`
- `external/wpt/css/css-conditional/container-queries/container-type-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-child-container.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-scroll.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-units-rule-cache.html`
- `external/wpt/css/css-conditional/container-queries/layout-dependent-focus.html`
- `external/wpt/css/css-conditional/container-queries/at-container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/chrome-legacy-skip-recalc.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-subgrid-crash.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-007.html`
- `external/wpt/css/css-conditional/container-queries/idlharness.html`
- `external/wpt/css/css-conditional/container-queries/container-name-parsing.html`
- `external/wpt/css/css-conditional/container-queries/counters-flex-circular.html`
- `external/wpt/css/css-conditional/container-queries/display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-inside-multicol-with-table.html`
- `external/wpt/css/css-conditional/container-queries/container-units-basic.html`
- `external/wpt/css/css-conditional/container-queries/container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units.html`
- `external/wpt/css/css-conditional/container-queries/position-sticky-crash.html`
- `external/wpt/css/css-conditional/container-queries/iframe-in-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection.html`
- `external/wpt/css/css-conditional/container-queries/container-units-animation.html`
- `external/wpt/css/css-conditional/container-queries/at-container-serialization.html`
- `external/wpt/css/css-conditional/container-queries/percentage-padding-orthogonal.html`
- `external/wpt/css/css-conditional/container-queries/table-inside-container-changing-display.html`
- `external/wpt/css/css-conditional/container-queries/content-box-size-invalidation-border-box.html`
- `external/wpt/css/css-conditional/container-queries/container-units-computational-independence.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-inline.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/never-match-container.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-animation.html`
- `external/wpt/css/css-conditional/container-queries/calc-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-change-svg.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog.html`
- `external/wpt/css/css-conditional/container-queries/container-units-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/unsupported-axis.html`
- `external/wpt/css/css-conditional/container-queries/style-container-size-unit-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/column-spanner-in-container.html`
- `external/wpt/css/css-conditional/container-queries/style-range-var-in-function-change.html`
- `external/wpt/css/css-conditional/container-queries/container-size-shadow-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/grid-item-container.html`
- `external/wpt/css/css-conditional/container-queries/container-computed.html`
- `external/wpt/css/css-conditional/container-queries/size-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-style-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-media-queries.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-dynamic-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/fieldset-legend-change.html`
- `external/wpt/css/css-conditional/container-queries/nested-query-containers.html`
- `external/wpt/css/css-conditional/container-queries/container-units-shadow.html`
- `external/wpt/css/css-conditional/container-queries/style-container-viewport-unit-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/size-container-auto-height.html`
- `external/wpt/css/css-conditional/container-queries/multicol-inside-container.html`
- `external/wpt/css/css-conditional/container-queries/container-for-cue.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-unset-on-root.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-bfc-floats.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-fallback.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-009.html`
- `external/wpt/css/css-conditional/container-queries/container-type-layout-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/query-content-box.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-005.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/size-container-no-principal-box.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-calc-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-selection-unknown-features.html`
- `external/wpt/css/css-conditional/container-queries/container-type-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-slotted-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/deep-nested-inline-size-containers.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-create.html`
- `external/wpt/css/css-conditional/container-queries/container-units-ineligible-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-sharing-via-rule-node.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-auto.html`
- `external/wpt/css/css-conditional/container-queries/container-inner-at-rules.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-braces-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-typed-om.html`
- `external/wpt/css/css-conditional/container-queries/var-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/container-name-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/svg-g-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-small-viewport-fallback.html`
- `external/wpt/css/css-conditional/container-queries/multiple-style-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-container-box-tree-changes.html`
- `external/wpt/css/css-conditional/container-queries/container-selection.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation-after-load.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-nested-dialog.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-root-relative-units-change.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-size.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-010.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos.html`
- `external/wpt/css/css-conditional/container-queries/ineligible-containment.html`
- `external/wpt/css/css-conditional/container-queries/grid-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-guaranteed-invalid.tentative.html`
- `external/wpt/css/css-conditional/crashtests/abspos-remove-after-container-query-crash.html`
- `external/wpt/css/css-conditional/crashtests/supports-malformed.html`
- `external/wpt/css/css-conditional/css-supports-044.xht`
- `external/wpt/css/css-conditional/css-supports-008.xht`
- `external/wpt/css/css-conditional/js/supports-at-rule.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L5.html`
- `external/wpt/css/css-conditional/js/001.html`
- `external/wpt/css/css-conditional/js/CSS-supports-details-content-pseudo-parsing.html`
- `external/wpt/css/css-conditional/js/CSS-supports-selector-picker.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L4.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L3.html`
- `external/wpt/css/css-conditional/js/CSS-supports-CSSStyleDeclaration.html`
- `external/wpt/css/css-conditional/js/conditional-CSSGroupingRule.html`
- `external/wpt/css/css-conditional/js/supports-conditionText.html`
- `external/wpt/css/css-conditional/js/CSS-supports-selector-detecting-invalid-in-logical-combinations.html`
- `external/wpt/css/css-conditional/at-supports-037.html`
- `external/wpt/css/css-conditional/at-supports-023.html`
- `external/wpt/css/css-conditional/css-supports-042.xht`
- `external/wpt/css/css-conditional/at-supports-015.html`
- `external/wpt/css/css-conditional/at-supports-012.html`
- `external/wpt/css/css-conditional/css-supports-002.xht`
- `external/wpt/css/css-conditional/css-supports-005.xht`
- `external/wpt/css/css-conditional/css-supports-011.xht`
- `external/wpt/css/css-conditional/at-media-whitespace-optional-001.html`
- `external/wpt/css/css-conditional/css-supports-038.xht`
- `external/wpt/css/css-conditional/css-supports-006.xht`
- `external/wpt/css/css-conditional/at-supports-selector-placeholder.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-serialization.html`
- `external/wpt/css/css-conditional/at-supports-selector-picker.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-006.html`
- `external/wpt/css/css-conditional/at-supports-044.html`
- `external/wpt/css/css-conditional/container-queries-basic.html`
- `external/wpt/css/css-conditional/at-supports-027.html`
- `external/wpt/css/css-conditional/css-supports-022.xht`
- `external/wpt/css/css-conditional/at-supports-selector-webkit-slider-thumb.tentative.html`
- `external/wpt/css/css-conditional/at-supports-named-feature-001.html`
- `external/wpt/css/css-conditional/at-supports-function-general-enclosed.html`
- `external/wpt/css/css-conditional/css-supports-015.xht`
- `external/wpt/css/css-conditional/at-supports-content-003.html`
- `external/wpt/css/css-conditional/css-supports-043.xht`
- `external/wpt/css/css-conditional/at-supports-029.html`
- `external/wpt/css/css-conditional/css-supports-046.xht`
- `external/wpt/css/css-conditional/at-supports-031.html`
- `external/wpt/css/css-conditional/container-rule-malformed-prelude.html`
- `external/wpt/css/css-conditional/css-supports-033.xht`
- `external/wpt/css/css-conditional/at-supports-014.html`
- `external/wpt/css/css-conditional/at-supports-017.html`
- `external/wpt/css/css-conditional/css-supports-004.xht`
- `external/wpt/css/css-conditional/at-supports-matches.html`
- `external/wpt/css/css-conditional/at-supports-selector-003.html`
- `external/wpt/css/css-conditional/at-supports-selector-004.html`
- `external/wpt/css/css-conditional/at-supports-030.html`
- `external/wpt/css/css-conditional/at-supports-021.html`
- `external/wpt/css/css-conditional/at-supports-010.html`
- `external/wpt/css/css-conditional/at-supports-selector-details-content.html`
- `external/wpt/css/css-conditional/at-supports-019.html`
- `external/wpt/css/css-conditional/css-supports-037.xht`
- `external/wpt/css/css-conditional/css-supports-040.xht`
- `external/wpt/css/css-conditional/css-supports-039.xht`
- `external/wpt/css/css-conditional/at-supports-039.html`
- `external/wpt/css/css-conditional/match-container.tentative.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-001.html`
- `external/wpt/css/css-conditional/at-supports-selector-detecting-invalid-in-logical-combinations.html`
- `external/wpt/css/css-conditional/at-supports-003.html`
- `external/wpt/css/css-conditional/at-media-matches-002.html`
- `external/wpt/css/css-conditional/at-media-content-001.html`
- `external/wpt/css/css-conditional/at-supports-008.html`
- `external/wpt/css/css-conditional/at-supports-045.html`
- `external/wpt/css/css-conditional/css-supports-021.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-003.html`
- `external/wpt/css/css-conditional/css-supports-010.xht`
- `external/wpt/css/css-conditional/css-supports-036.xht`
- `external/wpt/css/css-conditional/at-supports-content-001.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-002.html`
- `external/wpt/css/css-conditional/at-supports-selector-file-selector-button.html`
- `external/wpt/css/css-conditional/at-supports-selector-001.html`
- `external/wpt/css/css-conditional/at-supports-selector-picker-icon.html`
- `external/wpt/css/css-conditional/at-supports-content-004.html`
- `external/wpt/css/css-conditional/at-supports-046.html`
- `external/wpt/css/css-conditional/css-supports-023.xht`
- `external/wpt/css/css-conditional/at-supports-024.html`
- `external/wpt/css/css-conditional/css-supports-012.xht`
- `external/wpt/css/css-conditional/at-supports-026.html`
- `external/wpt/css/css-conditional/css-supports-017.xht`
- `external/wpt/css/css-conditional/css-supports-003.xht`
- `external/wpt/css/css-conditional/css-supports-045.xht`
- `external/wpt/css/css-conditional/at-media-content-003.html`
- `external/wpt/css/css-conditional/at-supports-028.html`
- `external/wpt/css/css-conditional/css-supports-029.xht`
- `external/wpt/css/css-conditional/at-supports-whitespace.html`
- `external/wpt/css/css-conditional/css-supports-018.xht`
- `external/wpt/css/css-conditional/match-container-change-event.tentative.html`
- `external/wpt/css/css-conditional/at-media-whitespace-optional-002.html`
- `external/wpt/css/css-conditional/css-supports-041.xht`
- `external/wpt/css/css-conditional/at-supports-004.html`
- `external/wpt/css/css-conditional/at-supports-033.html`
- `external/wpt/css/css-conditional/at-supports-content-002.html`
- `external/wpt/css/css-conditional/css-supports-020.xht`
- `external/wpt/css/css-conditional/css-supports-032.xht`
- `external/wpt/css/css-conditional/at-supports-011.html`
- `external/wpt/css/css-conditional/at-media-002.html`
- `external/wpt/css/css-conditional/at-supports-font-format-001.html`
- `external/wpt/css/css-conditional/css-supports-007.xht`
- `external/wpt/css/css-conditional/at-supports-048.html`
- `external/wpt/css/css-conditional/css-supports-009.xht`
- `external/wpt/css/css-conditional/at-supports-009.html`
- `external/wpt/css/css-conditional/at-supports-007.html`
- `external/wpt/css/css-conditional/at-media-content-002.html`
- `external/wpt/css/css-conditional/at-supports-025.html`
- `external/wpt/css/css-conditional/at-media-003.html`
- `external/wpt/css/css-conditional/css-supports-026.xht`
- `external/wpt/css/css-conditional/at-supports-038.html`
- `external/wpt/css/css-conditional/css-supports-031.xht`
- `external/wpt/css/css-conditional/css-supports-001.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-004.html`
- `external/wpt/css/css-conditional/at-supports-020.html`
- `external/wpt/css/css-conditional/at-supports-022.html`
- `external/wpt/css/css-conditional/at-media-dynamic-001.html`
- `external/wpt/css/css-conditional/css-supports-025.xht`
- `external/wpt/css/css-conditional/css-supports-014.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-005.html`
- `external/wpt/css/css-conditional/at-supports-006.html`
- `external/wpt/css/css-conditional/at-supports-018.html`
- `external/wpt/css/css-conditional/supports-basic.html`
- `external/wpt/css/css-conditional/at-supports-036.html`
- `external/wpt/css/css-conditional/at-supports-035.html`
- `external/wpt/css/css-conditional/at-supports-002.html`
- `external/wpt/css/css-conditional/at-supports-013.html`
- `external/wpt/css/css-conditional/at-supports-font-tech-001.html`
- `external/wpt/css/css-conditional/at-media-content-004.html`
- `external/wpt/css/css-conditional/at-supports-namespace-002.html`
- `external/wpt/css/css-conditional/at-supports-selector-002.html`
- `external/wpt/css/css-conditional/at-supports-016.html`
- `external/wpt/css/css-conditional/at-media-001.html`
- `external/wpt/css/css-conditional/at-supports-005.html`
- `external/wpt/css/css-conditional/at-supports-034.html`
- `external/wpt/css/css-conditional/at-media-matches-001.html`
- `external/wpt/css/css-conditional/css-supports-024.xht`
- `external/wpt/css/css-conditional/at-supports-043.html`
- `external/wpt/css/css-conditional/css-supports-034.xht`
- `external/wpt/css/css-conditional/at-supports-032.html`
- `external/wpt/css/css-conditional/css-supports-013.xht`
- `external/wpt/css/css-conditional/css-supports-030.xht`
- `external/wpt/css/css-conditional/at-supports-named-feature-002.html`
- `external/wpt/css/css-conditional/at-supports-001.html`
- `external/wpt/css/css-conditional/css-supports-019.xht`
- `external/wpt/css/css-conditional/css-supports-035.xht`
- `external/wpt/css/css-conditional/idlharness.html`
- `external/wpt/css/css-conditional/at-supports-selector-details-content-before.html`
- `external/wpt/css/css-conditional/css-supports-016.xht`
- `external/wpt/css/css-nesting/mixed-declarations-rules.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-003.html`
- `external/wpt/css/css-nesting/host-nesting-005.html`
- `external/wpt/css/css-nesting/nesting-type-selector.html`
- `external/wpt/css/css-nesting/host-nesting-004.html`
- `external/wpt/css/css-nesting/nest-containing-forgiving.html`
- `external/wpt/css/css-nesting/pseudo-where-crash.html`
- `external/wpt/css/css-nesting/nesting-revert-rule.html`
- `external/wpt/css/css-nesting/conditional-rules.html`
- `external/wpt/css/css-nesting/nested-declarations-cssom-whitespace.html`
- `external/wpt/css/css-nesting/nested-error-recovery.html`
- `external/wpt/css/css-nesting/style-rule-style-after-insert-rule.html`
- `external/wpt/css/css-nesting/nested-rule-cssom-invalidation.html`
- `external/wpt/css/css-nesting/supports-rule.html`
- `external/wpt/css/css-nesting/invalidation-002.html`
- `external/wpt/css/css-nesting/conditional-properties.html`
- `external/wpt/css/css-nesting/set-selector-text.html`
- `external/wpt/css/css-nesting/nested-media-in-layer.html`
- `external/wpt/css/css-nesting/double-parent-pseudo-in-placeholder-crash.html`
- `external/wpt/css/css-nesting/implicit-nesting-ident.html`
- `external/wpt/css/css-nesting/nesting-layer.html`
- `external/wpt/css/css-nesting/nesting-braces-in-strings.html`
- `external/wpt/css/css-nesting/implicit-nesting-ident-recovery.html`
- `external/wpt/css/css-nesting/implicit-parent-insertion-crash.html`
- `external/wpt/css/css-nesting/pseudo-part-crash.html`
- `external/wpt/css/css-nesting/host-nesting-002.html`
- `external/wpt/css/css-nesting/nested-declarations-clone-independence.html`
- `external/wpt/css/css-nesting/invalidation-001.html`
- `external/wpt/css/css-nesting/host-nesting-003.html`
- `external/wpt/css/css-nesting/has-nesting.html`
- `external/wpt/css/css-nesting/serialize-group-rules-with-decls.html`
- `external/wpt/css/css-nesting/parsing.html`
- `external/wpt/css/css-nesting/top-level-parent-pseudo-specificity.html`
- `external/wpt/css/css-nesting/nested-declarations-cssom.html`
- `external/wpt/css/css-nesting/host-nesting-001.html`
- `external/wpt/css/css-nesting/nested-declarations-matching.html`
- `external/wpt/css/css-nesting/implicit-nesting.html`
- `external/wpt/css/css-nesting/top-level-is-scope.html`
- `external/wpt/css/css-nesting/supports-is-consistent.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-002.html`
- `external/wpt/css/css-nesting/invalidation-003.html`
- `external/wpt/css/css-nesting/parent-pseudo-in-placeholder-crash.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-001.html`
- `external/wpt/css/css-nesting/invalid-inner-rules.html`
- `external/wpt/css/css-nesting/nesting-basic.html`
- `external/wpt/css/css-nesting/invalidation-004.html`
- `external/wpt/css/css-nesting/block-skipping.html`
- `external/wpt/css/css-nesting/delete-other-rule-crash.html`
- `external/wpt/css/css-nesting/cssom.html`
- `external/wpt/css/css-mixins/mixins/contents-nested-declarations-fallback.html`
- `external/wpt/css/css-mixins/mixins/apply-nested-declarations.html`
- `external/wpt/css/css-mixins/mixins/mixin-cross-stylesheet.html`
- `external/wpt/css/css-mixins/mixins/contents-rule.html`
- `external/wpt/css/css-mixins/mixins/mixin-cssom.tentative.html`
- `external/wpt/css/css-mixins/mixins/mixin-layers.html`
- `external/wpt/css/css-mixins/mixins/mixin-shared-sheet-no-mixins-in-scope.html`
- `external/wpt/css/css-mixins/mixins/mixin-declarations.html`
- `external/wpt/css/css-mixins/mixins/mixin-basic.html`
- `external/wpt/css/css-mixins/mixins/mixin-from-import.html`
- `external/wpt/css/css-mixins/mixins/mixin-shadow-dom.html`
- `external/wpt/css/css-mixins/mixins/mixin-parameter-inheritance.tentative.html`
- `external/wpt/css/css-mixins/mixins/mixin-locals.html`
- `external/wpt/css/css-mixins/mixins/important.html`
- `external/wpt/css/css-mixins/mixins/mixin-cycle.tentative.html`
- `external/wpt/css/css-mixins/mixins/mixin-shared-across-documents.html`
- `external/wpt/css/css-mixins/mixins/mixin-media-query-invalidation-2.html`
- `external/wpt/css/css-mixins/mixins/mixin-parsing.html`
- `external/wpt/css/css-mixins/mixins/mixin-media-query-invalidation.html`
- `external/wpt/css/css-mixins/mixins/mixin-from-import-with-media-queries.html`
- `external/wpt/css/css-mixins/mixins/mixin-invalidation.tentative.html`
- `external/wpt/css/css-mixins/mixins/apply-top-level.html`
- `external/wpt/css/css-mixins/mixins/apply-within-mixin.html`
- `external/wpt/css/css-mixins/mixins/mixin-conditionals.html`
- `external/wpt/css/css-mixins/mixins/mixin-unscoped.tentative.html`
- `external/wpt/css/css-mixins/mixins/contents-nested-declarations.html`
- `external/wpt/css/css-mixins/mixins/mixin-parameters.html`
- `external/wpt/css/css-mixins/private/css-private-mixins.tentative.html`
- `external/wpt/css/css-mixins/private/private-shared-stylesheet.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-per-source-block.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-mixins-nesting.tentative.html`
- `external/wpt/css/css-mixins/private/private-cssom-insert-rule.tentative.html`
- `external/wpt/css/css-mixins/private/private-cssom-style-api.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-rule-types.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-mixins-cssom.tentative.html`
- `external/wpt/css/css-mixins/private/private-cssom-serialization.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-invalidation.tentative.html`
- `external/wpt/css/css-mixins/private/css-private-lexical-scope.tentative.html`
- `external/wpt/css/css-mixins/functions/at-function-cssom-local-variables.html`
- `external/wpt/css/css-mixins/functions/dashed-function-parsing.html`
- `external/wpt/css/css-mixins/functions/dashed-function-standard-property.html`
- `external/wpt/css/css-mixins/functions/dashed-function-named-arg.tentative.html`
- `external/wpt/css/css-mixins/functions/at-function-parsing.html`
- `external/wpt/css/css-mixins/functions/function-container-dynamic.html`
- `external/wpt/css/css-mixins/functions/function-shadow-container.html`
- `external/wpt/css/css-mixins/functions/function-container-style.html`
- `external/wpt/css/css-mixins/functions/dashed-function-eval.html`
- `external/wpt/css/css-mixins/functions/at-function-cssom-shared-text.html`
- `external/wpt/css/css-mixins/functions/local-attr-substitution.html`
- `external/wpt/css/css-mixins/functions/local-var-substitution.html`
- `external/wpt/css/css-mixins/functions/function-shadow-invalidation.html`
- `external/wpt/css/css-mixins/functions/function-shadow-animations.html`
- `external/wpt/css/css-mixins/functions/at-function-cssom-important.html`
- `external/wpt/css/css-mixins/functions/function-property-context.html`
- `external/wpt/css/css-mixins/functions/function-container-self.html`
- `external/wpt/css/css-mixins/functions/function-parameter-types.tentative.html`
- `external/wpt/css/css-mixins/functions/at-function-cssom.html`
- `external/wpt/css/css-mixins/functions/function-shadow.html`
- `external/wpt/css/css-mixins/functions/function-definition-scope.html`
- `external/wpt/css/css-mixins/functions/function-invalidation.html`
- `external/wpt/css/css-mixins/functions/function-conditionals.html`
- `external/wpt/css/css-mixins/functions/dashed-function-cycles.html`
- `external/wpt/css/css-mixins/functions/local-inherit-substitution.html`
- `external/wpt/css/css-mixins/functions/function-in-media.html`
- `external/wpt/css/css-mixins/functions/local-if-substitution.html`
- `external/wpt/css/css-mixins/functions/function-attr.html`
- `external/wpt/css/css-mixins/functions/function-relative-units.html`
- `external/wpt/css/css-mixins/functions/function-parameter-scoping.html`
- `external/wpt/css/css-mixins/functions/function-shadow-cache.html`
- `external/wpt/css/css-mixins/functions/function-layer.html`
- `external/wpt/css/css-mixins/functions/function-media-dynamic.html`
- `external/wpt/css/css-values/if-conditionals.html`

</details>

### Security review: Passed

- Read twice, by the writer and in an independent review; an AddressSanitizer build ran 971 web tests, the patch's own among them, without a memory error or a leak.
- `@api` checks connect-src as fetch() does, redirects are checked again, the request is a CORS GET with same-origin credentials unless the rule says otherwise, and only a response with the right media type is read, up to 1 MB.
- `@script` goes through script-src as a parser-inserted module without a nonce, so neither a nonce nor 'strict-dynamic' lets a style sheet run a script.
- The style sheet must have the document's origin, by its response URL after redirects, also for @import and CSS module scripts, and the module's response must opt in with External-Query-Module before anything in it runs.
- Both need a secure context, and modules run only in the main world.
- No script runs during style or layout: modules are called from tasks and after animation frame callbacks, over copies of the lists, with the state checked again after each call.
- Refreshing an API waits at least a minute, name resolution stops after 10 rounds, and the first rendering is held for 10 seconds at most.
- The review found no way around a boundary; its findings about stale styles, dropped answers, timers and response size are fixed.

Ran 2027-01-01 05:33 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): [11/11] wpt_internal/external-queries/script.https.html failed unexpectedly (asserts failed) 3.9249s New failures: wpt_internal/external-queries/api-request.https.html, wpt_internal/external-queries/api.https.html, wpt_internal/external-queries/not-blocking.https.html, wpt_internal/external-queries/external-query-set.https.html, wpt_internal/external-queries/timeout-and-display.https.html, wpt_internal/external-queries/conditions.https.html, wpt_internal/external-queries/csp.https.html, wpt_internal/external-queries/parsing.https.html, wpt_internal/external-queries/insecure-context.html, wpt_internal/external-queries/script-refresh.https.html, wpt_internal/external-queries/script.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/external-queries`.

Ran 2026-12-18 05:39 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.3 minutes.

12 tests: 1 passed, 11 failed.

### Didn't pass or didn't run

- `wpt_internal/external-queries/api-request.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] values are sent in one param, comma-separated, percent-encoded, with numbers as CSS serializes them
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the request has an Accept header, and the document as referrer for a &lt;style&gt; element
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a same-origin request sends cookies
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the same question, through any name or style sheet, is asked once
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question is asked once per document, even if its rules are removed and added again
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] declaring a source asks nothing, and a question is asked only when a style sheet needs it
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a rule added later asks the question then
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/api.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] true and false answers
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question with no values
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] param() in if()
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a 404 status is an error: 404
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a 500 status with a valid body is an error: 500
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] another MIME type is an error: invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a result that isn&#39;t a boolean is an error: invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/not-blocking.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a pending question doesn&#39;t block scripts or delay DOMContentLoaded and load
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] rendering waits for a pending question no longer than its block period
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/external-query-set.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] document.externalQueries
    ExternalQuerySet is not defined
  [FAIL] get() and the attributes of an unasked question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] status, answered, ready, and change events follow the question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] two names for one source get two objects, which report the same question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] when a name refers to another source, get() returns another object, and the first reports its own question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/timeout-and-display.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a question that doesn&#39;t answer within timeout() is an error: timeout
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question that answers within timeout() is answered
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] with optional, a slow question is abandoned and stays unknown
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] with swap, a slow answer still applies
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question uses the modifiers of the declaration through which it was first asked
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/conditions.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named &#39;param() asks only with values written literally in the style sheet&#39; specified 2 &#39;cleanup&#39; functions, and 1 returned a non-thenable value.
  [FAIL] true, false, and unknown combine as in media queries
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] @param-error with HTTP statuses
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the last declaration of a name wins, across style sheets
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] declarations count only at the top level and in true conditional group rules
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] param() asks only with values written literally in the style sheet
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [NOTRUN] @param works nested in style rules, and before its name is declared
  [NOTRUN] source names are tree-scoped
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/csp.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] connect-src governs @api, and script-src governs @script
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/parsing.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the interfaces
    assert_equals: ExternalQuerySet expected &quot;function&quot; but got &quot;undefined&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/insecure-context.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] questions are unavailable outside a secure context
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/script-refresh.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] refresh() asks again once per frame, and the signal aborts when the module is no longer declared
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a module declared again after it was unloaded isn&#39;t run again, but watch() is called again
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/script.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a function that returns true answers true
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns false answers false
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns promise-true answers true
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns later-false answers false
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with truthy is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with nothing is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with promise-string is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>

<details markdown="1"><summary>1 passed</summary>

- `wpt_internal/external-queries/edge-cases.html`

</details>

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

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Parser-only change.
- The new prelude parsing reads tokens through CSSParserTokenStream and its BlockGuards (no raw buffers, no indexing), stores the name, URL text and keyword as WTF strings, and runs no script, fetches nothing, adds no IPC and touches nothing cross-origin.
- New StyleRule and CSSRule classes hold their rule with `Member<>` and trace it.
- With the feature off, the at-rule names aren't recognized and nothing changes.
- The proposal's fetch and script-running parts, which would need a full security review, are not implemented.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
