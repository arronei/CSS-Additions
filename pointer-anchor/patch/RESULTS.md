# Anchoring to the pointer patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

73/74 proposal tests; web_tests: All 10 tests ran as expected.

Ran 2026-12-26 20:34 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

22 tests: 19 passed, 2 skipped, 1 failed.

#### Didn't pass or didn't run

- `pointer-anchor/tests/position-anchor-pointer-expiry.html`: **failed** (3/4 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  while the pointer is locked, there is no last pointer position
  assert_equals: precondition: the browser lets the page lock the pointer expected &quot;locked&quot; but got &quot;refused&quot;</pre>

  </details>
- `wpt_internal/pointer-anchor/position-anchor-pointer-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>19 passed</summary>

- `pointer-anchor/tests/position-anchor-pointer-anchor-box.html` (15/18 subtests)
- `pointer-anchor/tests/position-anchor-pointer-frames.html` (1/1 subtests)
- `pointer-anchor/tests/position-anchor-pointer-interest.html` (1/1 subtests)
- `pointer-anchor/tests/position-anchor-pointer-no-interaction.html` (4/4 subtests)
- `pointer-anchor/tests/position-anchor-pointer-parsing.html` (16/16 subtests)
- `pointer-anchor/tests/position-anchor-pointer-popover.html` (8/8 subtests)
- `pointer-anchor/tests/position-anchor-pointer-record.html` (9/9 subtests)
- `pointer-anchor/tests/position-anchor-pointer-scroll.html` (7/7 subtests)
- `pointer-anchor/tests/position-anchor-pointer-triggering-interaction.html` (9/9 subtests)
- `wpt_internal/pointer-anchor/position-anchor-pointer-interest.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-parsing.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-triggering-interaction.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-popover.html`
- `wpt_internal/pointer-anchor/edge-cases.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-no-interaction.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-frames.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-expiry.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-scroll.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-record.html`

</details>

### Memory safety: Not passed

593 tests ran as expected, 1 didn't: New failures: fast/events/pointerevents/synthesized-middle-click-svg-anchor-use-counter.html

Ran 2026-12-26 20:34 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

596 tests: 580 passed, 2 skipped, 13 expected failures, 1 failed.

#### Didn't pass or didn't run

- `fast/events/pointerevents/synthesized-middle-click-svg-anchor-use-counter.html`: **failed** (FAIL FAIL FAIL FAIL). Crashed or leaked memory, also with every proposal feature turned off. The patches' code is still in that build, so it counts until the same crash is seen in plain Chromium.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,9],&quot;numberOfLiveResourceFetchers&quot;:[1,2],&quot;numberOfLiveResources&quot;:[0,2]})</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-006-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402107308 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-006-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210F290 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402104798 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210F050 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-008-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402107540 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-008-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210B2A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-007-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210BF08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-007-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210B2A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA4021036C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84021078A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402105B10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA4021138E8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/pointerevents/mouse-pointer-event-properties.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Verifies that pointer event parameters are correct when fired through mouse events.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  ===== mouse tests =====
  --- move mouse into target ---
  Received pointerover
  Received pointerenter
  Received mouseover
  PASS lastPointerEvents.length is 2
  PASS lastPointerEvents[0].type is &quot;pointerover&quot;
  PASS lastPointerEvents[0].bubbles is true
  PASS lastPointerEvents[0].cancelable is true
  PASS lastPointerEvents[0].composed is true
  PASS lastPointerEvents[0].detail is 0
  PASS lastPointerEvents[0].pointerId is 1
  PASS lastPointerEvents[0].pointerType is &quot;mouse&quot;</pre>

  </details>
- `wpt_internal/pointer-anchor/position-anchor-pointer-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>580 passed</summary>

- `wpt_internal/pointer-anchor/position-anchor-pointer-triggering-interaction.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-frames.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-interest.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-expiry.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-record.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-scroll.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-no-interaction.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-popover.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-parsing.html`
- `wpt_internal/pointer-anchor/edge-cases.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-005.html`
- `external/wpt/css/css-anchor-position/container-queries/chrome-595873331-crash.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-style-containment.html`
- `external/wpt/css/css-anchor-position/container-queries/container-type-anchored-computed.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area.html`
- `external/wpt/css/css-anchor-position/container-queries/container-type-anchored-parsing.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-serialization.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area-wm.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-color-change.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-implicit-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-try-tactic.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-parsing-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-display-change.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-merge-anonymous-blocks.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-basic.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-scroll.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-tree-scope.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-name.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-child-transition.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-parsing.html`
- `external/wpt/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-dynamic.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-position-area.html`
- `external/wpt/css/css-anchor-position/position-try-custom-property.html`
- `external/wpt/css/css-anchor-position/anchor-name-in-shadow.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-dynamic.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-with-position.html`
- `external/wpt/css/css-anchor-position/transform-006.html`
- `external/wpt/css/css-anchor-position/transform-018.html`
- `external/wpt/css/css-anchor-position/parsing/position-visibility-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-fallbacks-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-order-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-fallbacks-computed.html`
- `external/wpt/css/css-anchor-position/parsing/anchor-scope-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-visibility-computed.html`
- `external/wpt/css/css-anchor-position/parsing/anchor-scope-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-order-parsing.html`
- `external/wpt/css/css-anchor-position/anchor-in-multicol-inherit-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-out.html`
- `external/wpt/css/css-anchor-position/anchor-animation-dynamic-name.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-003.html`
- `external/wpt/css/css-anchor-position/anchor-parse-invalid.html`
- `external/wpt/css/css-anchor-position/transform-005.html`
- `external/wpt/css/css-anchor-position/anchor-name-mutation.html`
- `external/wpt/css/css-anchor-position/position-anchor-005.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-004.html`
- `external/wpt/css/css-anchor-position/anchor-transition-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-non-intervening-container.html`
- `external/wpt/css/css-anchor-position/anchor-size-minmax-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-fallback-transition-behavior.html`
- `external/wpt/css/css-anchor-position/transform-026.html`
- `external/wpt/css/css-anchor-position/anchor-name-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-circular.html`
- `external/wpt/css/css-anchor-position/transform-021.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-001.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-005.html`
- `external/wpt/css/css-anchor-position/anchor-transition-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-003.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-003.html`
- `external/wpt/css/css-anchor-position/anchored-c-v-hidden.html`
- `external/wpt/css/css-anchor-position/last-successful-change-try-rule.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-008.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-007.html`
- `external/wpt/css/css-anchor-position/anchor-function-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/last-successful-fallback-to-base-style.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis-default-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-non-anchored-fallback.html`
- `external/wpt/css/css-anchor-position/chrome-420329041-crash.html`
- `external/wpt/css/css-anchor-position/grid-lanes-position-area-basic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-006.html`
- `external/wpt/css/css-anchor-position/position-area-abs-inline-container.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-change-css-visibility.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-004.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-005.html`
- `external/wpt/css/css-anchor-position/at-position-try-invalidation-shadow-dom.html`
- `external/wpt/css/css-anchor-position/position-try-002.html`
- `external/wpt/css/css-anchor-position/transform-013.html`
- `external/wpt/css/css-anchor-position/mixed-dependency-chain.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-010.html`
- `external/wpt/css/css-anchor-position/anchor-position-area-block-center-scroll.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-003.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-008.html`
- `external/wpt/css/css-anchor-position/position-anchor-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-015.tentative.html`
- `external/wpt/css/css-anchor-position/position-anchor-003.html`
- `external/wpt/css/css-anchor-position/position-area-in-position-try.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-002.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-010.html`
- `external/wpt/css/css-anchor-position/inline-grid-try-fallbacks-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-016.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-001.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-basics.html`
- `external/wpt/css/css-anchor-position/anchor-center-offset-change.html`
- `external/wpt/css/css-anchor-position/transform-025.html`
- `external/wpt/css/css-anchor-position/at-position-try-cssom.html`
- `external/wpt/css/css-anchor-position/transform-002.html`
- `external/wpt/css/css-anchor-position/iframe-anchor-name-crash.html`
- `external/wpt/css/css-anchor-position/chained-anchor-scrolled.html`
- `external/wpt/css/css-anchor-position/anchor-position-grid-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-014.html`
- `external/wpt/css/css-anchor-position/anchor-transition-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-013.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-in.html`
- `external/wpt/css/css-anchor-position/anchor-fixed-pos-descendant.html`
- `external/wpt/css/css-anchor-position/grid-anchor-center-crash.html`
- `external/wpt/css/css-anchor-position/position-try-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-001.html`
- `external/wpt/css/css-anchor-position/position-try-rule-caching-001.html`
- `external/wpt/css/css-anchor-position/position-area-change.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-js-expose.html`
- `external/wpt/css/css-anchor-position/chrome-336322507-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-multiple.html`
- `external/wpt/css/css-anchor-position/anchor-scope-display-contents.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-002.html`
- `external/wpt/css/css-anchor-position/inherit-height-from-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-014.html`
- `external/wpt/css/css-anchor-position/last-successful-pseudo-element-fallbacks.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-003.html`
- `external/wpt/css/css-anchor-position/sticky-anchor-position-invalid.html`
- `external/wpt/css/css-anchor-position/chrome-419501749-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-006.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-inline-cb.html`
- `external/wpt/css/css-anchor-position/position-try-container-query.html`
- `external/wpt/css/css-anchor-position/position-area-align-justify.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-014.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-010.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-transform.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-007.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-004.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-003.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-005.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-004.html`
- `external/wpt/css/css-anchor-position/anchor-query-custom-property-registration.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-005-ltr.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-003.html`
- `external/wpt/css/css-anchor-position/position-area-inset-one-side-auto.tentative.html`
- `external/wpt/css/css-anchor-position/fallback-no-fit-after-fit-crash.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-multicol-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-scroll-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-006.html`
- `external/wpt/css/css-anchor-position/transform-015.html`
- `external/wpt/css/css-anchor-position/last-successful-animation.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-scroll-axis.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-012.html`
- `external/wpt/css/css-anchor-position/anchor-center-htb-htb.html`
- `external/wpt/css/css-anchor-position/position-try-pseudo-element.html`
- `external/wpt/css/css-anchor-position/popover-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-fixed.html`
- `external/wpt/css/css-anchor-position/chrome-443261872.html`
- `external/wpt/css/css-anchor-position/position-try-rule-caching-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-006.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-004.html`
- `external/wpt/css/css-anchor-position/transform-003.html`
- `external/wpt/css/css-anchor-position/anchor-css-zoom.html`
- `external/wpt/css/css-anchor-position/position-visibility-add-no-overflow.html`
- `external/wpt/css/css-anchor-position/anchor-center-vrl-vrl.html`
- `external/wpt/css/css-anchor-position/position-try-order-inset-modified-containing-block.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-vrl.html`
- `external/wpt/css/css-anchor-position/viewport-overflow-hidden-invisible-anchor-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-001.html`
- `external/wpt/css/css-anchor-position/position-area-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-008.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-lower-tree.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-004.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-003.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-vertical-wm-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-named.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-multicol-001.html`
- `external/wpt/css/css-anchor-position/position-area-wm-dir.html`
- `external/wpt/css/css-anchor-position/position-anchor-match-parent.html`
- `external/wpt/css/css-anchor-position/transform-024.html`
- `external/wpt/css/css-anchor-position/anchor-name-dynamic-reflow-root.html`
- `external/wpt/css/css-anchor-position/property-interpolations.html`
- `external/wpt/css/css-anchor-position/try-tactic-margin.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-scrollable-anchor.html`
- `external/wpt/css/css-anchor-position/position-visibility-remove-no-overflow.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-names.html`
- `external/wpt/css/css-anchor-position/position-area-parsing.html`
- `external/wpt/css/css-anchor-position/anchor-inherited.html`
- `external/wpt/css/css-anchor-position/position-try-order-include-base-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-in-offset-inline-containing-block.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-007.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-016.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-002.html`
- `external/wpt/css/css-anchor-position/position-try-cascade-layer-reorder.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor.html`
- `external/wpt/css/css-anchor-position/transform-027.html`
- `external/wpt/css/css-anchor-position/anchor-center-no-default-static-position.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-css-visibility.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree.html`
- `external/wpt/css/css-anchor-position/position-area-no-default-anchor.html`
- `external/wpt/css/css-anchor-position/last-successful-iframe.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-without-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-size-writing-modes-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-dynamic-anchor-toggle.html`
- `external/wpt/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-005.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-003.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-cross-document-implicit.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-nested.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-004.html`
- `external/wpt/css/css-anchor-position/anchor-ident-function.html`
- `external/wpt/css/css-anchor-position/last-successful-intermediate-ignored.html`
- `external/wpt/css/css-anchor-position/chrome-380321441-crash.html`
- `external/wpt/css/css-anchor-position/pseudo-element-implicit-anchor-center.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-013.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-001.html`
- `external/wpt/css/css-anchor-position/anchor-in-css-min-max-function.html`
- `external/wpt/css/css-anchor-position/transform-012.html`
- `external/wpt/css/css-anchor-position/try-tactic-position-area.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-003-ltr.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-004-rtl.html`
- `external/wpt/css/css-anchor-position/position-try-position-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-nested-001.html`
- `external/wpt/css/css-anchor-position/chrome-336164421-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-no-default.html`
- `external/wpt/css/css-anchor-position/position-anchor-basics.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-005.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-002.html`
- `external/wpt/css/css-anchor-position/transform-007.html`
- `external/wpt/css/css-anchor-position/position-try-grid-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-clip.html`
- `external/wpt/css/css-anchor-position/anchor-center-safe.html`
- `external/wpt/css/css-anchor-position/anchor-center-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-009.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-to-self-crash.html`
- `external/wpt/css/css-anchor-position/anchor-name-cross-shadow.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-005-crash.html`
- `external/wpt/css/css-anchor-position/anchor-size-001.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-004.html`
- `external/wpt/css/css-anchor-position/anchor-inline-box-vrl.html`
- `external/wpt/css/css-anchor-position/transform-008.html`
- `external/wpt/css/css-anchor-position/anchored-child-transition-with-selection.html`
- `external/wpt/css/css-anchor-position/try-tactic-basic-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-002.html`
- `external/wpt/css/css-anchor-position/anchor-size-simplified-crash.html`
- `external/wpt/css/css-anchor-position/anchor-display-none-crash.html`
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-inline-containing-block.html`
- `external/wpt/css/css-anchor-position/try-tactic-alignment.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-position-004.html`
- `external/wpt/css/css-anchor-position/chrome-1512373-crash.html`
- `external/wpt/css/css-anchor-position/anchor-name-008.html`
- `external/wpt/css/css-anchor-position/try-tactic-back-to-base.html`
- `external/wpt/css/css-anchor-position/anchor-position-principal-box.html`
- `external/wpt/css/css-anchor-position/try-tactic-wm.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-008.html`
- `external/wpt/css/css-anchor-position/auto-inset-margin-getComputedStyle.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-002.html`
- `external/wpt/css/css-anchor-position/registered-custom-property-anchor.html`
- `external/wpt/css/css-anchor-position/try-tactic-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-loop-crash.html`
- `external/wpt/css/css-anchor-position/position-try-order-include-base-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-002-crash.html`
- `external/wpt/css/css-anchor-position/anchor-transition-eval.html`
- `external/wpt/css/css-anchor-position/anchor-center-004.html`
- `external/wpt/css/css-anchor-position/anchor-name-006.html`
- `external/wpt/css/css-anchor-position/anchor-transition-default.html`
- `external/wpt/css/css-anchor-position/transform-023.html`
- `external/wpt/css/css-anchor-position/try-tactic-percentage.html`
- `external/wpt/css/css-anchor-position/anchor-size-parse-invalid.html`
- `external/wpt/css/css-anchor-position/anchor-center-safe-rtl.html`
- `external/wpt/css/css-anchor-position/position-try-switch-to-fixed-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-001.html`
- `external/wpt/css/css-anchor-position/anchor-animation-iacvt.html`
- `external/wpt/css/css-anchor-position/at-position-try-parse.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-002.html`
- `external/wpt/css/css-anchor-position/anchor-animation.html`
- `external/wpt/css/css-anchor-position/position-area-with-insets.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-scrollbar.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-011.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-008.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001.html`
- `external/wpt/css/css-anchor-position/chrome-436621815-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-flip-sibling-index.html`
- `external/wpt/css/css-anchor-position/anchor-center-vrl-htb.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-004-ltr.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-outside.html`
- `external/wpt/css/css-anchor-position/anchor-size-parse-valid.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-scroll.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-overflow-hidden.html`
- `external/wpt/css/css-anchor-position/position-try-invalid-anchor-crash.html`
- `external/wpt/css/css-anchor-position/position-anchor-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-002.html`
- `external/wpt/css/css-anchor-position/anchor-parse-valid.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-007.html`
- `external/wpt/css/css-anchor-position/auto-margins-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-function-pseudo-element-basic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis-mixed-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-transition-004.html`
- `external/wpt/css/css-anchor-position/chrome-377324991-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-002.html`
- `external/wpt/css/css-anchor-position/anchor-fieldset-001.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-001.html`
- `external/wpt/css/css-anchor-position/position-area-computed.html`
- `external/wpt/css/css-anchor-position/anchor-scope-basic.html`
- `external/wpt/css/css-anchor-position/anchor-name-007.html`
- `external/wpt/css/css-anchor-position/transform-016.html`
- `external/wpt/css/css-anchor-position/position-try-tree-scoped-pseudo.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-006.html`
- `external/wpt/css/css-anchor-position/anchor-size-replaced-001.html`
- `external/wpt/css/css-anchor-position/anchor-sticky-fixed-drift.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-flat-tree.html`
- `external/wpt/css/css-anchor-position/position-area-interpolation.html`
- `external/wpt/css/css-anchor-position/transform-022.html`
- `external/wpt/css/css-anchor-position/anchor-transition-focus.html`
- `external/wpt/css/css-anchor-position/anchored-transition-display-none-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-visibility-change.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-001.tentative.html`
- `external/wpt/css/css-anchor-position/position-try-backdrop.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-001.html`
- `external/wpt/css/css-anchor-position/anchor-query-fallback.html`
- `external/wpt/css/css-anchor-position/transform-020.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-006.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-nested.html`
- `external/wpt/css/css-anchor-position/position-visibility-initial.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.tentative.html`
- `external/wpt/css/css-anchor-position/position-try-display-none-hang-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-006.html`
- `external/wpt/css/css-anchor-position/remove-anchor-dirty-layout.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor-tree-order.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow.html`
- `external/wpt/css/css-anchor-position/anchor-function-zero-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-002.html`
- `external/wpt/css/css-anchor-position/position-area-percents-001.html`
- `external/wpt/css/css-anchor-position/position-area-visibility-change.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-nested-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-in-document.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-001.html`
- `external/wpt/css/css-anchor-position/position-try-order-logical.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-011.html`
- `external/wpt/css/css-anchor-position/position-static-during-interleaved-recalc-crash.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-sibling-index.html`
- `external/wpt/css/css-anchor-position/pseudo-element-with-slotted-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-typed-om.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-003.html`
- `external/wpt/css/css-anchor-position/anchor-as-multicol-crash.html`
- `external/wpt/css/css-anchor-position/position-anchor-dynamic-unset-visibility-hidden.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-004-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.html`
- `external/wpt/css/css-anchor-position/chained-anchor-through-ancestor-scrolled.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-005.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-002.html`
- `external/wpt/css/css-anchor-position/try-tactic-base.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-vlr.html`
- `external/wpt/css/css-anchor-position/anchor-position-005-print.html`
- `external/wpt/css/css-anchor-position/anchor-position-borders-002.html`
- `external/wpt/css/css-anchor-position/anchor-in-multicol-crash.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree-nested.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-fixed-001.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-horizontal-wm-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-015.html`
- `external/wpt/css/css-anchor-position/transform-017.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-both-position-fixed.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-006.html`
- `external/wpt/css/css-anchor-position/at-position-try-invalidation.html`
- `external/wpt/css/css-anchor-position/position-try-ident-function.html`
- `external/wpt/css/css-anchor-position/anchor-position-003.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-001.html`
- `external/wpt/css/css-anchor-position/position-try-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-all.html`
- `external/wpt/css/css-anchor-position/position-try-order-basic.html`
- `external/wpt/css/css-anchor-position/last-successful-pseudo-element-basic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-005.html`
- `external/wpt/css/css-anchor-position/scroll-compensation-crash.html`
- `external/wpt/css/css-anchor-position/under-invalidation.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-partially-outside.html`
- `external/wpt/css/css-anchor-position/transform-009.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-001.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-004.tentative.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-003-rtl.html`
- `external/wpt/css/css-anchor-position/try-tactic-sizing.html`
- `external/wpt/css/css-anchor-position/anchor-positioned-containing-block-resize.html`
- `external/wpt/css/css-anchor-position/position-area-align-justify-wm-dir.html`
- `external/wpt/css/css-anchor-position/position-try-003.html`
- `external/wpt/css/css-anchor-position/anchor-in-anchor-positioned.html`
- `external/wpt/css/css-anchor-position/position-area-value.html`
- `external/wpt/css/css-anchor-position/anchor-name-001.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-007.html`
- `external/wpt/css/css-anchor-position/position-area-inline-container.html`
- `external/wpt/css/css-anchor-position/anchor-position-borders-001.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-limit.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-nested-002.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-005.html`
- `external/wpt/css/css-anchor-position/position-area-pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/long-anchor-chain-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-remove-anchor-visible.html`
- `external/wpt/css/css-anchor-position/anchor-animation-dynamic-default.html`
- `external/wpt/css/css-anchor-position/transform-010.html`
- `external/wpt/css/css-anchor-position/position-try-initial-transition.html`
- `external/wpt/css/css-anchor-position/last-successful-change-fallbacks-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-invalidation.html`
- `external/wpt/css/css-anchor-position/position-area-justify-self-safe-001.html`
- `external/wpt/css/css-anchor-position/no-anchor-anchor-center.html`
- `external/wpt/css/css-anchor-position/chrome-379758203-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-006.html`
- `external/wpt/css/css-anchor-position/anchor-in-popover.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-000.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-007.html`
- `external/wpt/css/css-anchor-position/anchor-position-writing-modes-001.html`
- `external/wpt/css/css-anchor-position/position-try-tree-scoped.html`
- `external/wpt/css/css-anchor-position/anchor-scope-scroll.html`
- `external/wpt/css/css-anchor-position/position-area-computed-insets.html`
- `external/wpt/css/css-anchor-position/anchored-transition-display-none-002.html`
- `external/wpt/css/css-anchor-position/transform-028.html`
- `external/wpt/css/css-anchor-position/anchor-position-002.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-006.html`
- `external/wpt/css/css-anchor-position/position-area-basic.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-in-overflow.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-004.html`
- `external/wpt/css/css-anchor-position/chrome-445458885-crash.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-size.html`
- `external/wpt/css/css-anchor-position/position-try-005.html`
- `external/wpt/css/css-anchor-position/at-position-try-allowed-declarations.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-validity.html`
- `external/wpt/css/css-anchor-position/anchor-transition-name.html`
- `external/wpt/css/css-anchor-position/anchor-position-writing-modes-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-table-col-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-position-fixed.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-008.html`
- `external/wpt/css/css-anchor-position/anchor-name-inline-001.html`
- `external/wpt/css/css-anchor-position/anchor-invalid-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-size-function-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/last-successful-basic.html`
- `external/wpt/css/css-anchor-position/chrome-40286059-crash.html`
- `external/wpt/css/css-anchor-position/chrome-365594098-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-stacked-child.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-001-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-017.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-004.html`
- `external/wpt/css/css-anchor-position/position-try-cascade.html`
- `external/wpt/css/css-anchor-position/remove-position-try-rules-001.html`
- `external/wpt/css/css-anchor-position/position-area-scroll-adjust.html`
- `external/wpt/css/css-anchor-position/position-try-switch-from-fixed-anchor.html`
- `external/wpt/css/css-anchor-position/grid-position-area-basic.html`
- `external/wpt/css/css-anchor-position/anchor-inside-outside.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-no-fit-after-fit.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-003.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-012.html`
- `external/wpt/css/css-anchor-position/position-area-chain.html`
- `external/wpt/css/css-anchor-position/anchor-fixedpos-nested-scroll-001.html`
- `external/wpt/css/css-anchor-position/anchor-size-css-zoom.html`
- `external/wpt/css/css-anchor-position/position-try-order-position-area.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-003.html`
- `external/wpt/css/css-anchor-position/transform-004.html`
- `external/wpt/css/css-anchor-position/transform-011.html`
- `external/wpt/css/css-anchor-position/position-anchor-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-006.html`
- `external/wpt/css/css-anchor-position/anchor-mathml-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-003.html`
- `external/wpt/css/css-anchor-position/anchor-center-htb-vrl.html`
- `external/wpt/css/css-anchor-position/position-try-004.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible.html`
- `external/wpt/css/css-anchor-position/anchor-scope-dynamic.html`
- `external/wpt/css/css-anchor-position/vertical-aligned-table-cell.html`
- `external/wpt/css/css-anchor-position/popover-anchor-backdrop-transition.html`
- `external/wpt/css/css-anchor-position/anchor-function-chain.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-011.html`
- `external/wpt/css/css-anchor-position/anchor-size-animation.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-005.html`
- `external/wpt/css/css-anchor-position/anchor-center-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-change-anchor.html`
- `external/wpt/css/css-anchor-position/position-try-typed-om.html`
- `external/wpt/css/css-anchor-position/anchor-function-pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-003-crash.html`
- `external/wpt/css/css-anchor-position/pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-002.tentative.html`
- `external/wpt/css/css-anchor-position/transform-014.html`
- `external/wpt/css/css-anchor-position/position-area-ambiguous-self.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-005.html`
- `external/wpt/css/css-anchor-position/transform-019.html`
- `external/wpt/css/css-anchor-position/position-area-alignment-inset-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-009.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree-rules.html`
- `external/wpt/css/css-anchor-position/chrome-564720399-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-popover.html`
- `external/wpt/css/css-anchor-position/last-successful-change-fallbacks.html`
- `external/wpt/css/css-anchor-position/anchor-position-grid-001.html`
- `external/wpt/css/css-anchor-position/position-try-transition-basic.html`
- `external/wpt/css/css-anchor-position/chrome-1512373-2-crash.html`
- `external/wpt/css/css-anchor-position/anchor-size-in-flex-basis-crash.html`
- `external/wpt/css/css-anchor-position/anchor-name-in-shadow-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-005.html`
- `external/wpt/css/css-anchor-position/position-area-in-grid.html`
- `external/wpt/css/css-anchor-position/position-anchor-target-with-children.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-005-rtl.html`
- `external/wpt/css/css-anchor-position/self-referencing-invoker-anchor-crash.html`
- `external/wpt/css/css-anchor-position/try-tactic-basic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-009.html`
- `external/wpt/css/css-anchor-position/position-try-transition-flip.html`
- `external/wpt/css/css-anchor-position/base-style-invalidation.html`
- `external/wpt/css/css-anchor-position/position-anchor-dynamic-unset-raf-visibility-hidden.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-cleanup.html`
- `external/wpt/css/css-anchor-position/transform-001.html`
- `external/wpt/css/css-anchor-position/idlharness.html`
- `external/wpt/css/css-anchor-position/anchor-function-in-calc-number-crash.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-crash.html`
- `external/wpt/css/css-anchor-position/anchor-size-function-chain.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-getComputedStyle.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-003.html`
- `external/wpt/css/css-anchor-position/anchored-popover-display-overlay-transition-reshow-crash.html`
- `external/wpt/css/css-anchor-position/anchor-in-scroller-with-left-side-scrollbar.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-007.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-013.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-005.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-001.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-012.html`
- `fast/events/pointerevents/pointer-event-mouse-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/multi-pointer-preventdefault.html`
- `fast/events/pointerevents/mouse-pointer-transition-events.html`
- `fast/events/pointerevents/touch-capture.html`
- `fast/events/pointerevents/synthesized-middle-click-use-counter.html`
- `fast/events/pointerevents/touch-capture-in-iframe.html`
- `fast/events/pointerevents/pointer-event-consumed-touchstart-in-slop-region.html`
- `fast/events/pointerevents/touch-pointer-mouse.html`
- `fast/events/pointerevents/multi-pointer-event-in-slop-region.html`
- `fast/events/pointerevents/multi-touch-events.html`
- `fast/events/pointerevents/pointer-event-in-slop-region.html`
- `fast/events/pointerevents/pointer-event-pen-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/touch-pointer-event-properties.html`
- `fast/events/pointerevents/synthesized-middle-click-area-use-counter.html`

</details>

### Regressions: Passed

All 584 tests ran as expected.

Ran 2026-12-26 20:34 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

584 tests: 571 passed, 13 expected failures.

#### Didn't pass or didn't run

- `external/wpt/css/css-anchor-position/position-area-overflow-icb-008-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001C8402112F88 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001C8402109810 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000DFC02103BD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-008-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000DFC0210C8B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-006-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000DFC0210AF60 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-007-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000DFC021072F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000016EC02107770 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-007-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000770402110A90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-006-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000770402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000077040210C198 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002E6C02113180 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000454C02107218 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/pointerevents/mouse-pointer-event-properties.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Verifies that pointer event parameters are correct when fired through mouse events.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  ===== mouse tests =====
  --- move mouse into target ---
  Received pointerover
  Received pointerenter
  Received mouseover
  PASS lastPointerEvents.length is 2
  PASS lastPointerEvents[0].type is &quot;pointerover&quot;
  PASS lastPointerEvents[0].bubbles is true
  PASS lastPointerEvents[0].cancelable is true
  PASS lastPointerEvents[0].composed is true
  PASS lastPointerEvents[0].detail is 0
  PASS lastPointerEvents[0].pointerId is 1
  PASS lastPointerEvents[0].pointerType is &quot;mouse&quot;</pre>

  </details>

<details markdown="1"><summary>571 passed</summary>

- `external/wpt/css/css-anchor-position/pseudo-element-anchor-tree-order.html`
- `external/wpt/css/css-anchor-position/anchor-position-grid-001.html`
- `external/wpt/css/css-anchor-position/transform-026.html`
- `external/wpt/css/css-anchor-position/chrome-365594098-crash.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-002.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor-dynamic.html`
- `external/wpt/css/css-anchor-position/position-try-pseudo-element.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-002.html`
- `external/wpt/css/css-anchor-position/anchored-transition-display-none-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-dynamic-unset-raf-visibility-hidden.html`
- `external/wpt/css/css-anchor-position/position-anchor-basics.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area-wm.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-parsing.html`
- `external/wpt/css/css-anchor-position/container-queries/container-type-anchored-parsing.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-child-transition.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-tree-scope.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-serialization.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-parsing-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-color-change.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-try-tactic.html`
- `external/wpt/css/css-anchor-position/container-queries/container-type-anchored-computed.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-merge-anonymous-blocks.html`
- `external/wpt/css/css-anchor-position/container-queries/chrome-595873331-crash.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-name.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-display-change.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-style-containment.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-scroll.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-basic.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-implicit-any.html`
- `external/wpt/css/css-anchor-position/anchor-center-004.html`
- `external/wpt/css/css-anchor-position/position-try-003.html`
- `external/wpt/css/css-anchor-position/parsing/anchor-scope-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-visibility-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-visibility-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-fallbacks-computed.html`
- `external/wpt/css/css-anchor-position/parsing/anchor-scope-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-order-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-fallbacks-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-order-computed.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-001-crash.html`
- `external/wpt/css/css-anchor-position/position-try-container-query.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-000.html`
- `external/wpt/css/css-anchor-position/transform-011.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-013.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-lower-tree.html`
- `external/wpt/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-all.html`
- `external/wpt/css/css-anchor-position/position-area-ambiguous-self.html`
- `external/wpt/css/css-anchor-position/position-area-no-default-anchor.html`
- `external/wpt/css/css-anchor-position/chrome-380321441-crash.html`
- `external/wpt/css/css-anchor-position/at-position-try-parse.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-010.html`
- `external/wpt/css/css-anchor-position/transform-028.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-007.html`
- `external/wpt/css/css-anchor-position/anchor-transition-eval.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-popover.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-009.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-006.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-005-rtl.html`
- `external/wpt/css/css-anchor-position/anchor-scope-dynamic.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-multicol-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-fallback.html`
- `external/wpt/css/css-anchor-position/try-tactic-position-area.html`
- `external/wpt/css/css-anchor-position/position-try-grid-001.html`
- `external/wpt/css/css-anchor-position/position-try-002.html`
- `external/wpt/css/css-anchor-position/transform-016.html`
- `external/wpt/css/css-anchor-position/anchor-invalid-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-center-vrl-htb.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-multiple.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-clip.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-002.html`
- `external/wpt/css/css-anchor-position/inline-grid-try-fallbacks-crash.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-006.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-inline-cb.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-nested-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-007.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-013.html`
- `external/wpt/css/css-anchor-position/anchor-animation.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-getComputedStyle.html`
- `external/wpt/css/css-anchor-position/anchor-typed-om.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-scroll.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-006.html`
- `external/wpt/css/css-anchor-position/idlharness.html`
- `external/wpt/css/css-anchor-position/anchor-position-principal-box.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-010.html`
- `external/wpt/css/css-anchor-position/anchor-size-simplified-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-002.html`
- `external/wpt/css/css-anchor-position/position-area-computed.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-006.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-013.html`
- `external/wpt/css/css-anchor-position/anchor-position-writing-modes-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-004.html`
- `external/wpt/css/css-anchor-position/position-area-align-justify.html`
- `external/wpt/css/css-anchor-position/vertical-aligned-table-cell.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-css-visibility.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-007.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-no-fit-after-fit.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-nested.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-size.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-005.html`
- `external/wpt/css/css-anchor-position/anchor-function-chain.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-004.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-003-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-004.html`
- `external/wpt/css/css-anchor-position/position-try-transition-basic.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-vertical-wm-001.html`
- `external/wpt/css/css-anchor-position/under-invalidation.html`
- `external/wpt/css/css-anchor-position/grid-position-area-basic.html`
- `external/wpt/css/css-anchor-position/last-successful-intermediate-ignored.html`
- `external/wpt/css/css-anchor-position/anchor-size-function-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/position-try-custom-property.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-003.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-001.html`
- `external/wpt/css/css-anchor-position/fallback-no-fit-after-fit-crash.html`
- `external/wpt/css/css-anchor-position/remove-anchor-dirty-layout.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-002.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-to-self-crash.html`
- `external/wpt/css/css-anchor-position/position-try-position-anchor.html`
- `external/wpt/css/css-anchor-position/at-position-try-allowed-declarations.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-005.html`
- `external/wpt/css/css-anchor-position/position-try-ident-function.html`
- `external/wpt/css/css-anchor-position/position-try-invalid-anchor-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-remove-anchor-visible.html`
- `external/wpt/css/css-anchor-position/anchor-position-005-print.html`
- `external/wpt/css/css-anchor-position/anchor-position-flip-sibling-index.html`
- `external/wpt/css/css-anchor-position/try-tactic-margin.html`
- `external/wpt/css/css-anchor-position/anchor-scope-display-contents.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree.html`
- `external/wpt/css/css-anchor-position/anchor-size-parse-invalid.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis-mixed-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-003.html`
- `external/wpt/css/css-anchor-position/anchor-animation-dynamic-default.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-005.html`
- `external/wpt/css/css-anchor-position/sticky-anchor-position-invalid.html`
- `external/wpt/css/css-anchor-position/try-tactic-alignment.html`
- `external/wpt/css/css-anchor-position/anchor-size-parse-valid.html`
- `external/wpt/css/css-anchor-position/anchor-position-005.html`
- `external/wpt/css/css-anchor-position/position-try-rule-caching-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-position-fixed.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-001.html`
- `external/wpt/css/css-anchor-position/position-area-in-grid.html`
- `external/wpt/css/css-anchor-position/position-try-order-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-mathml-crash.html`
- `external/wpt/css/css-anchor-position/position-try-order-include-base-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-003.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-005.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-003.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-003.html`
- `external/wpt/css/css-anchor-position/chrome-1512373-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-names.html`
- `external/wpt/css/css-anchor-position/anchor-name-008.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-002.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-limit.html`
- `external/wpt/css/css-anchor-position/anchor-transition-name.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-scrollable-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-003.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/position-area-wm-dir.html`
- `external/wpt/css/css-anchor-position/anchor-center-vrl-vrl.html`
- `external/wpt/css/css-anchor-position/anchor-center-htb-htb.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-both-position-fixed.html`
- `external/wpt/css/css-anchor-position/at-position-try-invalidation-shadow-dom.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-016.html`
- `external/wpt/css/css-anchor-position/chained-anchor-scrolled.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-001.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-scroll-axis.html`
- `external/wpt/css/css-anchor-position/anchor-center-visibility-change.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-006.html`
- `external/wpt/css/css-anchor-position/position-area-alignment-inset-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-015.html`
- `external/wpt/css/css-anchor-position/position-area-in-position-try.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-scrollbar.html`
- `external/wpt/css/css-anchor-position/anchor-center-safe-rtl.html`
- `external/wpt/css/css-anchor-position/position-try-order-logical.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-with-position.html`
- `external/wpt/css/css-anchor-position/anchor-position-001.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-003-ltr.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-008.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-cross-document-implicit.html`
- `external/wpt/css/css-anchor-position/anchor-sticky-fixed-drift.html`
- `external/wpt/css/css-anchor-position/grid-anchor-center-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-006.html`
- `external/wpt/css/css-anchor-position/transform-005.html`
- `external/wpt/css/css-anchor-position/transform-021.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-writing-modes-002.html`
- `external/wpt/css/css-anchor-position/anchor-transition-004.html`
- `external/wpt/css/css-anchor-position/position-area-parsing.html`
- `external/wpt/css/css-anchor-position/anchor-inline-box-vrl.html`
- `external/wpt/css/css-anchor-position/transform-025.html`
- `external/wpt/css/css-anchor-position/popover-anchor-backdrop-transition.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-012.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-outside.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-005-ltr.html`
- `external/wpt/css/css-anchor-position/anchor-name-cross-shadow.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-004.html`
- `external/wpt/css/css-anchor-position/try-tactic-wm.html`
- `external/wpt/css/css-anchor-position/anchor-display-none-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-004.html`
- `external/wpt/css/css-anchor-position/anchor-in-popover.html`
- `external/wpt/css/css-anchor-position/transform-027.html`
- `external/wpt/css/css-anchor-position/anchor-center-no-default-static-position.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis-default-anchor.html`
- `external/wpt/css/css-anchor-position/transform-003.html`
- `external/wpt/css/css-anchor-position/anchor-function-in-calc-number-crash.html`
- `external/wpt/css/css-anchor-position/try-tactic-back-to-base.html`
- `external/wpt/css/css-anchor-position/anchor-in-multicol-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-006.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-004.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree-rules.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-non-intervening-container.html`
- `external/wpt/css/css-anchor-position/anchor-center-htb-vrl.html`
- `external/wpt/css/css-anchor-position/anchor-center-safe.html`
- `external/wpt/css/css-anchor-position/position-try-typed-om.html`
- `external/wpt/css/css-anchor-position/anchor-name-mutation.html`
- `external/wpt/css/css-anchor-position/position-try-cascade-layer-reorder.html`
- `external/wpt/css/css-anchor-position/try-tactic-base.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-004.html`
- `external/wpt/css/css-anchor-position/anchor-size-css-zoom.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-001.html`
- `external/wpt/css/css-anchor-position/position-try-tree-scoped-pseudo.html`
- `external/wpt/css/css-anchor-position/anchor-function-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/chrome-420329041-crash.html`
- `external/wpt/css/css-anchor-position/long-anchor-chain-crash.html`
- `external/wpt/css/css-anchor-position/position-area-inset-one-side-auto.tentative.html`
- `external/wpt/css/css-anchor-position/position-area-interpolation.html`
- `external/wpt/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-in-offset-inline-containing-block.html`
- `external/wpt/css/css-anchor-position/position-try-order-inset-modified-containing-block.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-002.html`
- `external/wpt/css/css-anchor-position/position-area-scroll-adjust.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-008.html`
- `external/wpt/css/css-anchor-position/popover-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-005.html`
- `external/wpt/css/css-anchor-position/transform-006.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-partially-outside.html`
- `external/wpt/css/css-anchor-position/anchor-name-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-001.html`
- `external/wpt/css/css-anchor-position/anchor-in-css-min-max-function.html`
- `external/wpt/css/css-anchor-position/anchor-scope-scroll.html`
- `external/wpt/css/css-anchor-position/position-static-during-interleaved-recalc-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-002.html`
- `external/wpt/css/css-anchor-position/anchor-as-multicol-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-001.html`
- `external/wpt/css/css-anchor-position/anchor-query-custom-property-registration.html`
- `external/wpt/css/css-anchor-position/no-anchor-anchor-center.html`
- `external/wpt/css/css-anchor-position/grid-lanes-position-area-basic.html`
- `external/wpt/css/css-anchor-position/anchor-transition-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-003.html`
- `external/wpt/css/css-anchor-position/last-successful-fallback-to-base-style.html`
- `external/wpt/css/css-anchor-position/position-area-basic.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-validity.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-001.html`
- `external/wpt/css/css-anchor-position/anchor-query-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-004.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-invalidation.html`
- `external/wpt/css/css-anchor-position/position-try-initial-transition.html`
- `external/wpt/css/css-anchor-position/position-visibility-remove-no-overflow.html`
- `external/wpt/css/css-anchor-position/anchored-transition-display-none-002.html`
- `external/wpt/css/css-anchor-position/position-try-display-none-hang-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-fallback-transition-behavior.html`
- `external/wpt/css/css-anchor-position/anchor-size-writing-modes-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-012.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-implicit-001.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-004-rtl.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-001.html`
- `external/wpt/css/css-anchor-position/transform-020.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-003.html`
- `external/wpt/css/css-anchor-position/position-try-004.html`
- `external/wpt/css/css-anchor-position/position-area-with-insets.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-008.html`
- `external/wpt/css/css-anchor-position/anchor-transition-default.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-006.html`
- `external/wpt/css/css-anchor-position/position-try-switch-from-fixed-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-inside-outside.html`
- `external/wpt/css/css-anchor-position/anchor-position-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-002.html`
- `external/wpt/css/css-anchor-position/base-style-invalidation.html`
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-001.html`
- `external/wpt/css/css-anchor-position/last-successful-change-fallbacks.html`
- `external/wpt/css/css-anchor-position/anchor-transition-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-017.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-016.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-014.html`
- `external/wpt/css/css-anchor-position/anchor-center-offset-change.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-grid-002.html`
- `external/wpt/css/css-anchor-position/position-area-inline-container.html`
- `external/wpt/css/css-anchor-position/anchor-position-002.html`
- `external/wpt/css/css-anchor-position/transform-007.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001.html`
- `external/wpt/css/css-anchor-position/transform-004.html`
- `external/wpt/css/css-anchor-position/anchor-size-function-chain.html`
- `external/wpt/css/css-anchor-position/position-area-chain.html`
- `external/wpt/css/css-anchor-position/anchor-loop-crash.html`
- `external/wpt/css/css-anchor-position/anchor-name-005.html`
- `external/wpt/css/css-anchor-position/anchor-in-multicol-inherit-crash.html`
- `external/wpt/css/css-anchor-position/chrome-379758203-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-003.html`
- `external/wpt/css/css-anchor-position/chrome-443261872.html`
- `external/wpt/css/css-anchor-position/last-successful-basic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-010.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-004.html`
- `external/wpt/css/css-anchor-position/position-try-backdrop.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-015.tentative.html`
- `external/wpt/css/css-anchor-position/mixed-dependency-chain.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-vrl.html`
- `external/wpt/css/css-anchor-position/anchor-name-dynamic-reflow-root.html`
- `external/wpt/css/css-anchor-position/chrome-436621815-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-in-document.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-003.html`
- `external/wpt/css/css-anchor-position/anchor-scope-basic.html`
- `external/wpt/css/css-anchor-position/anchor-parse-valid.html`
- `external/wpt/css/css-anchor-position/anchor-size-animation.html`
- `external/wpt/css/css-anchor-position/try-tactic-basic.html`
- `external/wpt/css/css-anchor-position/position-try-tree-scoped.html`
- `external/wpt/css/css-anchor-position/last-successful-change-fallbacks-position-area.html`
- `external/wpt/css/css-anchor-position/position-try-005.html`
- `external/wpt/css/css-anchor-position/pseudo-element-with-slotted-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-name-in-shadow.html`
- `external/wpt/css/css-anchor-position/position-try-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-005.html`
- `external/wpt/css/css-anchor-position/pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-nested-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-007.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-002-crash.html`
- `external/wpt/css/css-anchor-position/transform-022.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree-nested.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-002.html`
- `external/wpt/css/css-anchor-position/try-tactic-sizing.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-004-ltr.html`
- `external/wpt/css/css-anchor-position/anchor-fixedpos-nested-scroll-001.html`
- `external/wpt/css/css-anchor-position/chrome-564720399-crash.html`
- `external/wpt/css/css-anchor-position/anchor-name-007.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-002.html`
- `external/wpt/css/css-anchor-position/transform-013.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-006.html`
- `external/wpt/css/css-anchor-position/inherit-height-from-fallback.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-change-css-visibility.html`
- `external/wpt/css/css-anchor-position/anchor-size-minmax-001.html`
- `external/wpt/css/css-anchor-position/anchored-child-transition-with-selection.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-004-crash.html`
- `external/wpt/css/css-anchor-position/last-successful-animation.html`
- `external/wpt/css/css-anchor-position/transform-018.html`
- `external/wpt/css/css-anchor-position/try-tactic-percentage.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-007.html`
- `external/wpt/css/css-anchor-position/anchor-inherited.html`
- `external/wpt/css/css-anchor-position/registered-custom-property-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-005.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-nested-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-js-expose.html`
- `external/wpt/css/css-anchor-position/anchor-transition-003.html`
- `external/wpt/css/css-anchor-position/transform-015.html`
- `external/wpt/css/css-anchor-position/position-anchor-003.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-function-zero-fallback.html`
- `external/wpt/css/css-anchor-position/chrome-40286059-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-006.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-014.html`
- `external/wpt/css/css-anchor-position/position-try-cascade.html`
- `external/wpt/css/css-anchor-position/anchor-name-003.html`
- `external/wpt/css/css-anchor-position/position-try-order-basic.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-001.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-001.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-014.html`
- `external/wpt/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-dynamic.html`
- `external/wpt/css/css-anchor-position/transform-023.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-002.html`
- `external/wpt/css/css-anchor-position/position-area-computed-insets.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-008.html`
- `external/wpt/css/css-anchor-position/anchor-position-borders-002.html`
- `external/wpt/css/css-anchor-position/anchor-size-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-circular.html`
- `external/wpt/css/css-anchor-position/transform-009.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-implicit-002.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-002.html`
- `external/wpt/css/css-anchor-position/position-anchor-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-004.html`
- `external/wpt/css/css-anchor-position/anchor-name-basics.html`
- `external/wpt/css/css-anchor-position/anchor-parse-invalid.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-nested.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid-dynamic.html`
- `external/wpt/css/css-anchor-position/transform-012.html`
- `external/wpt/css/css-anchor-position/anchor-center-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-007.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-008.html`
- `external/wpt/css/css-anchor-position/position-anchor-dynamic-unset-visibility-hidden.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-003.html`
- `external/wpt/css/css-anchor-position/transform-008.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-002.html`
- `external/wpt/css/css-anchor-position/anchor-animation-dynamic-name.html`
- `external/wpt/css/css-anchor-position/anchor-animation-iacvt.html`
- `external/wpt/css/css-anchor-position/last-successful-iframe.html`
- `external/wpt/css/css-anchor-position/position-area-change.html`
- `external/wpt/css/css-anchor-position/transform-002.html`
- `external/wpt/css/css-anchor-position/chrome-419501749-crash.html`
- `external/wpt/css/css-anchor-position/position-anchor-target-with-children.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-005.html`
- `external/wpt/css/css-anchor-position/position-visibility-initial.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-003.html`
- `external/wpt/css/css-anchor-position/position-anchor-001.html`
- `external/wpt/css/css-anchor-position/chrome-336322507-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-horizontal-wm-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-011.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-004.html`
- `external/wpt/css/css-anchor-position/transform-019.html`
- `external/wpt/css/css-anchor-position/anchor-center-no-default.html`
- `external/wpt/css/css-anchor-position/anchored-c-v-hidden.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-011.html`
- `external/wpt/css/css-anchor-position/last-successful-change-try-rule.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-002.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-flat-tree.html`
- `external/wpt/css/css-anchor-position/property-interpolations.html`
- `external/wpt/css/css-anchor-position/anchor-transition-focus.html`
- `external/wpt/css/css-anchor-position/anchor-name-006.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/chrome-1512373-2-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-003.html`
- `external/wpt/css/css-anchor-position/transform-017.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-vlr.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-005-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-out.html`
- `external/wpt/css/css-anchor-position/position-try-switch-to-fixed-anchor.html`
- `external/wpt/css/css-anchor-position/try-tactic-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-abs-inline-container.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-dynamic-anchor-toggle.html`
- `external/wpt/css/css-anchor-position/position-try-rule-caching-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-009.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-change-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-005.html`
- `external/wpt/css/css-anchor-position/position-area-value.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-cleanup.html`
- `external/wpt/css/css-anchor-position/chrome-445458885-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-overflow-hidden.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-stacked-child.html`
- `external/wpt/css/css-anchor-position/viewport-overflow-hidden-invisible-anchor-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis.html`
- `external/wpt/css/css-anchor-position/anchor-name-inline-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-009.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-fixed-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-add-no-overflow.html`
- `external/wpt/css/css-anchor-position/anchor-function-pseudo-element-basic.html`
- `external/wpt/css/css-anchor-position/anchor-name-001.html`
- `external/wpt/css/css-anchor-position/anchor-ident-function.html`
- `external/wpt/css/css-anchor-position/anchor-size-replaced-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-003.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-003-rtl.html`
- `external/wpt/css/css-anchor-position/anchor-in-anchor-positioned.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-003.html`
- `external/wpt/css/css-anchor-position/position-area-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/anchor-in-scroller-with-left-side-scrollbar.html`
- `external/wpt/css/css-anchor-position/remove-position-try-rules-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-004.html`
- `external/wpt/css/css-anchor-position/chrome-336164421-crash.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-004.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-in-overflow.html`
- `external/wpt/css/css-anchor-position/position-anchor-match-parent.html`
- `external/wpt/css/css-anchor-position/anchored-popover-display-overlay-transition-reshow-crash.html`
- `external/wpt/css/css-anchor-position/transform-024.html`
- `external/wpt/css/css-anchor-position/anchor-position-area-block-center-scroll.html`
- `external/wpt/css/css-anchor-position/try-tactic-basic-anchor.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-007.html`
- `external/wpt/css/css-anchor-position/at-position-try-cssom.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-002.html`
- `external/wpt/css/css-anchor-position/position-area-fixed.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-008.html`
- `external/wpt/css/css-anchor-position/anchor-fixed-pos-descendant.html`
- `external/wpt/css/css-anchor-position/at-position-try-invalidation.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-without-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-non-anchored-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-003.html`
- `external/wpt/css/css-anchor-position/self-referencing-invoker-anchor-crash.html`
- `external/wpt/css/css-anchor-position/anchor-css-zoom.html`
- `external/wpt/css/css-anchor-position/position-area-justify-self-safe-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-005.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-sibling-index.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-named.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid-001.html`
- `external/wpt/css/css-anchor-position/last-successful-pseudo-element-basic.html`
- `external/wpt/css/css-anchor-position/anchor-position-borders-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-012.html`
- `external/wpt/css/css-anchor-position/position-area-pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-transform.html`
- `external/wpt/css/css-anchor-position/iframe-anchor-name-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-011.html`
- `external/wpt/css/css-anchor-position/position-try-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-004.html`
- `external/wpt/css/css-anchor-position/anchor-fieldset-001.html`
- `external/wpt/css/css-anchor-position/position-area-percents-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-005.html`
- `external/wpt/css/css-anchor-position/position-try-transition-flip.html`
- `external/wpt/css/css-anchor-position/pseudo-element-implicit-anchor-center.html`
- `external/wpt/css/css-anchor-position/position-anchor-004.html`
- `external/wpt/css/css-anchor-position/transform-014.html`
- `external/wpt/css/css-anchor-position/position-area-align-justify-wm-dir.html`
- `external/wpt/css/css-anchor-position/auto-inset-margin-getComputedStyle.html`
- `external/wpt/css/css-anchor-position/anchor-name-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-scroll-002.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-005.html`
- `external/wpt/css/css-anchor-position/anchor-name-table-col-crash.html`
- `external/wpt/css/css-anchor-position/transform-010.html`
- `external/wpt/css/css-anchor-position/chrome-377324991-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos.html`
- `external/wpt/css/css-anchor-position/scroll-compensation-crash.html`
- `external/wpt/css/css-anchor-position/anchor-name-in-shadow-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-in.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-multicol-002.html`
- `external/wpt/css/css-anchor-position/chained-anchor-through-ancestor-scrolled.html`
- `external/wpt/css/css-anchor-position/transform-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-006.html`
- `external/wpt/css/css-anchor-position/anchor-size-in-flex-basis-crash.html`
- `external/wpt/css/css-anchor-position/position-try-order-include-base-002.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-inline-containing-block.html`
- `external/wpt/css/css-anchor-position/anchor-positioned-containing-block-resize.html`
- `external/wpt/css/css-anchor-position/anchor-function-pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/auto-margins-position-area.html`
- `external/wpt/css/css-anchor-position/last-successful-pseudo-element-fallbacks.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.tentative.html`
- `external/wpt/css/css-anchor-position/position-area-visibility-change.html`
- `fast/events/pointerevents/synthesized-middle-click-svg-anchor-use-counter.html`
- `fast/events/pointerevents/multi-pointer-preventdefault.html`
- `fast/events/pointerevents/multi-touch-events.html`
- `fast/events/pointerevents/pointer-event-consumed-touchstart-in-slop-region.html`
- `fast/events/pointerevents/touch-pointer-mouse.html`
- `fast/events/pointerevents/pointer-event-mouse-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/synthesized-middle-click-use-counter.html`
- `fast/events/pointerevents/touch-capture.html`
- `fast/events/pointerevents/mouse-pointer-transition-events.html`
- `fast/events/pointerevents/pointer-event-in-slop-region.html`
- `fast/events/pointerevents/pointer-event-pen-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/touch-capture-in-iframe.html`
- `fast/events/pointerevents/synthesized-middle-click-area-use-counter.html`
- `fast/events/pointerevents/multi-pointer-event-in-slop-region.html`
- `fast/events/pointerevents/touch-pointer-event-properties.html`

</details>

### Security review: Passed

- No new parsing of untrusted input beyond one keyword in an existing property parser.
- The pointer position comes only from trusted pointer events fired at the same document (client coordinates the page already receives), so nothing crosses a frame or origin boundary.
- New state is plain values (`std::optional<gfx::PointF>`, PhysicalOffset) on Document and OutOfFlowData; the containing block is held as a WeakMember and only compared, never dereferenced.
- Mapping into the containing block reads geometry during layout (AbsoluteToLocalPoint, scroll offsets) but runs no script and changes no layout tree.
- No IPC, no integer arithmetic beyond LayoutUnit conversions, which saturate.

Ran 2026-12-26 20:34 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: 74/74 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 10 tests ran as expected, 1 couldn't be checked here (precondition failed).

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/pointer-anchor`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

11 tests: 10 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>10 passed</summary>

- `pointer-anchor/tests/position-anchor-pointer-anchor-box.html` (15/18 subtests)
- `pointer-anchor/tests/position-anchor-pointer-expiry.html` (4/4 subtests)
- `pointer-anchor/tests/position-anchor-pointer-frames.html` (1/1 subtests)
- `pointer-anchor/tests/position-anchor-pointer-interest.html` (1/1 subtests)
- `pointer-anchor/tests/position-anchor-pointer-no-interaction.html` (4/4 subtests)
- `pointer-anchor/tests/position-anchor-pointer-parsing.html` (16/16 subtests)
- `pointer-anchor/tests/position-anchor-pointer-popover.html` (8/8 subtests)
- `pointer-anchor/tests/position-anchor-pointer-record.html` (9/9 subtests)
- `pointer-anchor/tests/position-anchor-pointer-scroll.html` (7/7 subtests)
- `pointer-anchor/tests/position-anchor-pointer-triggering-interaction.html` (9/9 subtests)

</details>

## Memory safety

**Passed**: 593 tests ran as expected, 1 didn't: 1 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-26 01:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

596 tests: 578 passed, 2 skipped, 14 expected failures, 1 known failure, 1 unsteady.

### Didn't pass or didn't run

- `fast/events/pointerevents/synthesized-middle-click-area-use-counter.html`: **unsteady** (FAIL PASS). Failed, then passed when run again. Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,9],&quot;numberOfLiveResourceFetchers&quot;:[1,2],&quot;numberOfLiveResources&quot;:[0,2]})</pre>

  </details>
- `fast/events/pointerevents/synthesized-middle-click-use-counter.html`: **known failure** (FAIL FAIL FAIL FAIL). Passes with only this feature on, and with every proposal feature off: another proposal in the combined build causes it.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,9],&quot;numberOfLiveResourceFetchers&quot;:[1,2],&quot;numberOfLiveResources&quot;:[0,2]})</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-006-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402112D68 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/pointerevents/mouse-pointer-event-properties.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Verifies that pointer event parameters are correct when fired through mouse events.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  ===== mouse tests =====
  --- move mouse into target ---
  Received pointerover
  Received pointerenter
  Received mouseover
  PASS lastPointerEvents.length is 2
  PASS lastPointerEvents[0].type is &quot;pointerover&quot;
  PASS lastPointerEvents[0].bubbles is true
  PASS lastPointerEvents[0].cancelable is true
  PASS lastPointerEvents[0].composed is true
  PASS lastPointerEvents[0].detail is 0
  PASS lastPointerEvents[0].pointerId is 1
  PASS lastPointerEvents[0].pointerType is &quot;mouse&quot;</pre>

  </details>
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210F048 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402103C20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402111A58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402107500 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA40210F7E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/pointerevents/pointer-event-in-slop-region.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Tests that TouchMoves are suppressed if within the slop suppression region.
    assert_equals: expected 7 but got 6
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-007-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02112ED0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02104798 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-008-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210F360 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-006-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402113620 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-007-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-008-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210B408 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/pointer-anchor/position-anchor-pointer-anchor-box.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/pointer-anchor/position-anchor-pointer-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>578 passed</summary>

- `wpt_internal/pointer-anchor/position-anchor-pointer-parsing.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-popover.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-scroll.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-interest.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-triggering-interaction.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-no-interaction.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-frames.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-expiry.html`
- `wpt_internal/pointer-anchor/position-anchor-pointer-record.html`
- `wpt_internal/pointer-anchor/edge-cases.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis-mixed-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-name-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-nested.html`
- `external/wpt/css/css-anchor-position/anchor-size-parse-invalid.html`
- `external/wpt/css/css-anchor-position/mixed-dependency-chain.html`
- `external/wpt/css/css-anchor-position/position-try-001.html`
- `external/wpt/css/css-anchor-position/transform-027.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-007.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-outside.html`
- `external/wpt/css/css-anchor-position/anchor-in-multicol-inherit-crash.html`
- `external/wpt/css/css-anchor-position/transform-005.html`
- `external/wpt/css/css-anchor-position/anchor-transition-name.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-003.html`
- `external/wpt/css/css-anchor-position/anchored-child-transition-with-selection.html`
- `external/wpt/css/css-anchor-position/grid-position-area-basic.html`
- `external/wpt/css/css-anchor-position/anchor-function-chain.html`
- `external/wpt/css/css-anchor-position/pseudo-element-with-slotted-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-percents-001.html`
- `external/wpt/css/css-anchor-position/position-try-003.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-names.html`
- `external/wpt/css/css-anchor-position/position-anchor-dynamic-unset-visibility-hidden.html`
- `external/wpt/css/css-anchor-position/container-queries/container-type-anchored-computed.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-style-containment.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-name.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-scroll.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-implicit-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-basic.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area-wm.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-display-change.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-serialization.html`
- `external/wpt/css/css-anchor-position/container-queries/chrome-595873331-crash.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-color-change.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-child-transition.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-parsing.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-tree-scope.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-merge-anonymous-blocks.html`
- `external/wpt/css/css-anchor-position/container-queries/container-type-anchored-parsing.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-try-tactic.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-parsing-any.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-nested-002.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-004-ltr.html`
- `external/wpt/css/css-anchor-position/position-area-computed-insets.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-013.html`
- `external/wpt/css/css-anchor-position/anchor-name-in-shadow-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-015.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-006.html`
- `external/wpt/css/css-anchor-position/anchor-center-safe.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-009.html`
- `external/wpt/css/css-anchor-position/anchor-position-005-print.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-visibility-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-fallbacks-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-order-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-fallbacks-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-order-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/anchor-scope-computed.html`
- `external/wpt/css/css-anchor-position/parsing/anchor-scope-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-visibility-computed.html`
- `external/wpt/css/css-anchor-position/anchor-position-001.html`
- `external/wpt/css/css-anchor-position/last-successful-iframe.html`
- `external/wpt/css/css-anchor-position/scroll-compensation-crash.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-008.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-limit.html`
- `external/wpt/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-003.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-in-overflow.html`
- `external/wpt/css/css-anchor-position/anchor-name-006.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-003-crash.html`
- `external/wpt/css/css-anchor-position/last-successful-change-try-rule.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-010.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-popover.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-001.html`
- `external/wpt/css/css-anchor-position/position-try-002.html`
- `external/wpt/css/css-anchor-position/anchor-parse-invalid.html`
- `external/wpt/css/css-anchor-position/last-successful-change-fallbacks-position-area.html`
- `external/wpt/css/css-anchor-position/position-try-tree-scoped-pseudo.html`
- `external/wpt/css/css-anchor-position/anchor-center-htb-htb.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-003.html`
- `external/wpt/css/css-anchor-position/try-tactic-alignment.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-006.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-006.html`
- `external/wpt/css/css-anchor-position/position-area-pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-typed-om.html`
- `external/wpt/css/css-anchor-position/position-area-chain.html`
- `external/wpt/css/css-anchor-position/position-try-switch-to-fixed-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-nested-001.html`
- `external/wpt/css/css-anchor-position/position-area-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-017.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-query-fallback.html`
- `external/wpt/css/css-anchor-position/position-visibility-initial.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-005.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-named.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-inline-containing-block.html`
- `external/wpt/css/css-anchor-position/transform-011.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-008.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-007.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-002.html`
- `external/wpt/css/css-anchor-position/remove-anchor-dirty-layout.html`
- `external/wpt/css/css-anchor-position/position-area-computed.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-005.html`
- `external/wpt/css/css-anchor-position/position-area-basic.html`
- `external/wpt/css/css-anchor-position/anchor-function-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/anchor-center-no-default.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-004.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-position-fixed.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-multicol-002.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-002.html`
- `external/wpt/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-dynamic.html`
- `external/wpt/css/css-anchor-position/position-area-ambiguous-self.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor-tree-order.html`
- `external/wpt/css/css-anchor-position/anchor-position-004.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-multicol-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-borders-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-011.html`
- `external/wpt/css/css-anchor-position/chrome-40286059-crash.html`
- `external/wpt/css/css-anchor-position/anchor-function-zero-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-in-multicol-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-005.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-008.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-css-visibility.html`
- `external/wpt/css/css-anchor-position/position-try-custom-property.html`
- `external/wpt/css/css-anchor-position/anchor-display-none-crash.html`
- `external/wpt/css/css-anchor-position/anchor-function-pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/position-try-order-inset-modified-containing-block.html`
- `external/wpt/css/css-anchor-position/position-anchor-match-parent.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-non-anchored-fallback.html`
- `external/wpt/css/css-anchor-position/transform-028.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis-default-anchor.html`
- `external/wpt/css/css-anchor-position/chrome-365594098-crash.html`
- `external/wpt/css/css-anchor-position/position-anchor-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree-rules.html`
- `external/wpt/css/css-anchor-position/anchor-size-replaced-001.html`
- `external/wpt/css/css-anchor-position/anchor-size-001.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-no-fit-after-fit.html`
- `external/wpt/css/css-anchor-position/anchor-center-visibility-change.html`
- `external/wpt/css/css-anchor-position/transform-021.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-center-vrl-htb.html`
- `external/wpt/css/css-anchor-position/transform-008.html`
- `external/wpt/css/css-anchor-position/idlharness.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-001.html`
- `external/wpt/css/css-anchor-position/anchor-scope-display-contents.tentative.html`
- `external/wpt/css/css-anchor-position/chrome-379758203-crash.html`
- `external/wpt/css/css-anchor-position/anchored-transition-display-none-001.html`
- `external/wpt/css/css-anchor-position/anchor-in-popover.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-getComputedStyle.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-016.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-scroll.html`
- `external/wpt/css/css-anchor-position/position-try-order-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-inside-outside.html`
- `external/wpt/css/css-anchor-position/position-try-order-basic.html`
- `external/wpt/css/css-anchor-position/position-try-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-position-borders-001.html`
- `external/wpt/css/css-anchor-position/long-anchor-chain-crash.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-001-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-safe-rtl.html`
- `external/wpt/css/css-anchor-position/anchor-name-table-col-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos.html`
- `external/wpt/css/css-anchor-position/anchor-position-003.html`
- `external/wpt/css/css-anchor-position/anchor-center-003.html`
- `external/wpt/css/css-anchor-position/position-try-invalid-anchor-crash.html`
- `external/wpt/css/css-anchor-position/anchor-size-minmax-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-without-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-in-position-try.html`
- `external/wpt/css/css-anchor-position/position-area-change.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-vrl.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-014.html`
- `external/wpt/css/css-anchor-position/position-anchor-basics.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-005-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-003.html`
- `external/wpt/css/css-anchor-position/transform-010.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-001.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-001.html`
- `external/wpt/css/css-anchor-position/inline-grid-try-fallbacks-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-principal-box.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-010.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-014.html`
- `external/wpt/css/css-anchor-position/transform-007.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-016.html`
- `external/wpt/css/css-anchor-position/anchor-name-005.html`
- `external/wpt/css/css-anchor-position/transform-025.html`
- `external/wpt/css/css-anchor-position/try-tactic-base.html`
- `external/wpt/css/css-anchor-position/base-style-invalidation.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-004.html`
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-transform.html`
- `external/wpt/css/css-anchor-position/anchor-positioned-containing-block-resize.html`
- `external/wpt/css/css-anchor-position/anchor-size-animation.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-000.html`
- `external/wpt/css/css-anchor-position/anchor-position-in-offset-inline-containing-block.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-012.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-005.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-006.html`
- `external/wpt/css/css-anchor-position/position-area-abs-inline-container.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow.html`
- `external/wpt/css/css-anchor-position/position-anchor-004.html`
- `external/wpt/css/css-anchor-position/position-area-alignment-inset-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-js-expose.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-002.html`
- `external/wpt/css/css-anchor-position/anchor-query-custom-property-registration.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-change-anchor.html`
- `external/wpt/css/css-anchor-position/transform-014.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-006.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-grid-001.html`
- `external/wpt/css/css-anchor-position/position-area-align-justify.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-002.html`
- `external/wpt/css/css-anchor-position/under-invalidation.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-cleanup.html`
- `external/wpt/css/css-anchor-position/anchor-inherited.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-014.html`
- `external/wpt/css/css-anchor-position/anchor-center-001.html`
- `external/wpt/css/css-anchor-position/transform-006.html`
- `external/wpt/css/css-anchor-position/position-try-order-logical.html`
- `external/wpt/css/css-anchor-position/position-area-no-default-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-parsing.html`
- `external/wpt/css/css-anchor-position/chrome-336164421-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001.html`
- `external/wpt/css/css-anchor-position/anchor-transition-default.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-multiple.html`
- `external/wpt/css/css-anchor-position/chrome-1512373-crash.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-013.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-005.html`
- `external/wpt/css/css-anchor-position/anchor-size-parse-valid.html`
- `external/wpt/css/css-anchor-position/position-try-order-include-base-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-007.html`
- `external/wpt/css/css-anchor-position/position-try-pseudo-element.html`
- `external/wpt/css/css-anchor-position/chained-anchor-scrolled.html`
- `external/wpt/css/css-anchor-position/remove-position-try-rules-001.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-flat-tree.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-004.html`
- `external/wpt/css/css-anchor-position/transform-017.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-004.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-003-rtl.html`
- `external/wpt/css/css-anchor-position/anchor-position-writing-modes-002.html`
- `external/wpt/css/css-anchor-position/grid-anchor-center-crash.html`
- `external/wpt/css/css-anchor-position/anchor-inline-box-vrl.html`
- `external/wpt/css/css-anchor-position/popover-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/auto-margins-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-animation-dynamic-default.html`
- `external/wpt/css/css-anchor-position/property-interpolations.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-006.html`
- `external/wpt/css/css-anchor-position/vertical-aligned-table-cell.html`
- `external/wpt/css/css-anchor-position/chrome-420329041-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-in-document.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-inline-cb.html`
- `external/wpt/css/css-anchor-position/anchored-popover-display-overlay-transition-reshow-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-015.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-012.html`
- `external/wpt/css/css-anchor-position/position-area-justify-self-safe-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-area-block-center-scroll.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-scroll-axis.html`
- `external/wpt/css/css-anchor-position/anchored-transition-display-none-002.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-005-ltr.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-004.html`
- `external/wpt/css/css-anchor-position/anchor-invalid-fallback.html`
- `external/wpt/css/css-anchor-position/position-anchor-target-with-children.html`
- `external/wpt/css/css-anchor-position/anchor-size-function-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-004.html`
- `external/wpt/css/css-anchor-position/anchor-scope-scroll.html`
- `external/wpt/css/css-anchor-position/anchor-position-flip-sibling-index.html`
- `external/wpt/css/css-anchor-position/position-area-scroll-adjust.html`
- `external/wpt/css/css-anchor-position/position-try-cascade-layer-reorder.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-clip.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-change-css-visibility.html`
- `external/wpt/css/css-anchor-position/anchor-position-002.html`
- `external/wpt/css/css-anchor-position/position-try-005.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree.html`
- `external/wpt/css/css-anchor-position/last-successful-animation.html`
- `external/wpt/css/css-anchor-position/anchor-scope-dynamic.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-002.html`
- `external/wpt/css/css-anchor-position/position-try-rule-caching-001.html`
- `external/wpt/css/css-anchor-position/position-static-during-interleaved-recalc-crash.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-006.html`
- `external/wpt/css/css-anchor-position/position-try-ident-function.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-with-position.html`
- `external/wpt/css/css-anchor-position/try-tactic-percentage.html`
- `external/wpt/css/css-anchor-position/position-try-tree-scoped.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-005-rtl.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-002.html`
- `external/wpt/css/css-anchor-position/anchored-c-v-hidden.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-validity.html`
- `external/wpt/css/css-anchor-position/anchor-fieldset-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-005.html`
- `external/wpt/css/css-anchor-position/position-try-grid-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-003.html`
- `external/wpt/css/css-anchor-position/at-position-try-invalidation.html`
- `external/wpt/css/css-anchor-position/anchor-in-css-min-max-function.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-horizontal-wm-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-001.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-size.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-002.html`
- `external/wpt/css/css-anchor-position/transform-004.html`
- `external/wpt/css/css-anchor-position/at-position-try-parse.html`
- `external/wpt/css/css-anchor-position/anchor-name-003.html`
- `external/wpt/css/css-anchor-position/anchor-transition-eval.html`
- `external/wpt/css/css-anchor-position/at-position-try-invalidation-shadow-dom.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-002.html`
- `external/wpt/css/css-anchor-position/anchor-animation.html`
- `external/wpt/css/css-anchor-position/anchor-position-005.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-no-default-static-position.html`
- `external/wpt/css/css-anchor-position/transform-013.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-003.html`
- `external/wpt/css/css-anchor-position/grid-lanes-position-area-basic.html`
- `external/wpt/css/css-anchor-position/chrome-445458885-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-function-in-calc-number-crash.html`
- `external/wpt/css/css-anchor-position/position-anchor-002.html`
- `external/wpt/css/css-anchor-position/position-area-value.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-003.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-stacked-child.html`
- `external/wpt/css/css-anchor-position/anchor-mathml-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-all.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-013.html`
- `external/wpt/css/css-anchor-position/anchor-center-vrl-vrl.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-003.html`
- `external/wpt/css/css-anchor-position/try-tactic-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-003.html`
- `external/wpt/css/css-anchor-position/position-try-cascade.html`
- `external/wpt/css/css-anchor-position/transform-003.html`
- `external/wpt/css/css-anchor-position/anchor-center-fallback-transition-behavior.html`
- `external/wpt/css/css-anchor-position/anchor-in-scroller-with-left-side-scrollbar.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-004.html`
- `external/wpt/css/css-anchor-position/position-area-in-grid.html`
- `external/wpt/css/css-anchor-position/anchor-position-sibling-index.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-004.html`
- `external/wpt/css/css-anchor-position/anchor-transition-003.html`
- `external/wpt/css/css-anchor-position/position-area-align-justify-wm-dir.html`
- `external/wpt/css/css-anchor-position/position-anchor-005.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-in.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-007.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-003.tentative.html`
- `external/wpt/css/css-anchor-position/transform-024.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-005.html`
- `external/wpt/css/css-anchor-position/last-successful-intermediate-ignored.html`
- `external/wpt/css/css-anchor-position/anchor-size-function-chain.html`
- `external/wpt/css/css-anchor-position/position-visibility-add-no-overflow.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-non-intervening-container.html`
- `external/wpt/css/css-anchor-position/chrome-380321441-crash.html`
- `external/wpt/css/css-anchor-position/fallback-no-fit-after-fit-crash.html`
- `external/wpt/css/css-anchor-position/anchor-sticky-fixed-drift.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-nested.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-002.tentative.html`
- `external/wpt/css/css-anchor-position/position-try-initial-transition.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-invalidation.html`
- `external/wpt/css/css-anchor-position/position-try-switch-from-fixed-anchor.html`
- `external/wpt/css/css-anchor-position/inherit-height-from-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-003.html`
- `external/wpt/css/css-anchor-position/anchor-function-pseudo-element-basic.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-002.html`
- `external/wpt/css/css-anchor-position/popover-anchor-backdrop-transition.html`
- `external/wpt/css/css-anchor-position/last-successful-change-fallbacks.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-008.html`
- `external/wpt/css/css-anchor-position/anchor-transition-002.html`
- `external/wpt/css/css-anchor-position/try-tactic-wm.html`
- `external/wpt/css/css-anchor-position/position-visibility-remove-no-overflow.html`
- `external/wpt/css/css-anchor-position/chrome-443261872.html`
- `external/wpt/css/css-anchor-position/try-tactic-basic.html`
- `external/wpt/css/css-anchor-position/anchor-loop-crash.html`
- `external/wpt/css/css-anchor-position/self-referencing-invoker-anchor-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-011.html`
- `external/wpt/css/css-anchor-position/anchor-animation-iacvt.html`
- `external/wpt/css/css-anchor-position/viewport-overflow-hidden-invisible-anchor-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-012.html`
- `external/wpt/css/css-anchor-position/position-try-backdrop.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-vertical-wm-001.html`
- `external/wpt/css/css-anchor-position/anchor-css-zoom.html`
- `external/wpt/css/css-anchor-position/anchor-name-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-003.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-001.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-004.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-center-htb-vrl.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-008.html`
- `external/wpt/css/css-anchor-position/anchor-center-004.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-cross-document-implicit.html`
- `external/wpt/css/css-anchor-position/at-position-try-allowed-declarations.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-007.html`
- `external/wpt/css/css-anchor-position/anchor-transition-focus.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-001.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-to-self-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-overflow-hidden.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis.html`
- `external/wpt/css/css-anchor-position/position-try-order-include-base-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-dynamic-reflow-root.html`
- `external/wpt/css/css-anchor-position/try-tactic-basic-anchor.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-scrollbar.html`
- `external/wpt/css/css-anchor-position/try-tactic-margin.html`
- `external/wpt/css/css-anchor-position/position-area-inline-container.html`
- `external/wpt/css/css-anchor-position/try-tactic-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-fixedpos-nested-scroll-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-writing-modes-001.html`
- `external/wpt/css/css-anchor-position/position-try-typed-om.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-in-anchor-positioned.html`
- `external/wpt/css/css-anchor-position/anchor-name-inline-001.html`
- `external/wpt/css/css-anchor-position/position-try-rule-caching-002.html`
- `external/wpt/css/css-anchor-position/chrome-336322507-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-003.html`
- `external/wpt/css/css-anchor-position/anchor-ident-function.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-004-rtl.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-out.html`
- `external/wpt/css/css-anchor-position/transform-001.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-003-ltr.html`
- `external/wpt/css/css-anchor-position/chrome-377324991-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-007.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-nested-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-dynamic-anchor-toggle.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-002.html`
- `external/wpt/css/css-anchor-position/no-anchor-anchor-center.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-003.html`
- `external/wpt/css/css-anchor-position/chrome-564720399-crash.html`
- `external/wpt/css/css-anchor-position/auto-inset-margin-getComputedStyle.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-009.html`
- `external/wpt/css/css-anchor-position/position-area-interpolation.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-005.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-005.html`
- `external/wpt/css/css-anchor-position/pseudo-element-implicit-anchor-center.html`
- `external/wpt/css/css-anchor-position/anchor-transition-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-circular.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-002.html`
- `external/wpt/css/css-anchor-position/transform-018.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-007.html`
- `external/wpt/css/css-anchor-position/last-successful-pseudo-element-basic.html`
- `external/wpt/css/css-anchor-position/chrome-1512373-2-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-002.html`
- `external/wpt/css/css-anchor-position/last-successful-pseudo-element-fallbacks.html`
- `external/wpt/css/css-anchor-position/position-area-wm-dir.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-004.html`
- `external/wpt/css/css-anchor-position/last-successful-fallback-to-base-style.html`
- `external/wpt/css/css-anchor-position/anchor-scope-basic.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-003.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-001.tentative.html`
- `external/wpt/css/css-anchor-position/last-successful-basic.html`
- `external/wpt/css/css-anchor-position/transform-023.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-007.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-010.html`
- `external/wpt/css/css-anchor-position/anchor-position-grid-002.html`
- `external/wpt/css/css-anchor-position/anchor-size-writing-modes-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-scrollable-anchor.html`
- `external/wpt/css/css-anchor-position/transform-009.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-vlr.html`
- `external/wpt/css/css-anchor-position/transform-012.html`
- `external/wpt/css/css-anchor-position/position-visibility-remove-anchor-visible.html`
- `external/wpt/css/css-anchor-position/anchor-name-mutation.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-008.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-scroll-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-001.html`
- `external/wpt/css/css-anchor-position/pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-partially-outside.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-004.html`
- `external/wpt/css/css-anchor-position/position-area-fixed.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-005.html`
- `external/wpt/css/css-anchor-position/position-area-visibility-change.html`
- `external/wpt/css/css-anchor-position/chrome-419501749-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-006.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-001.html`
- `external/wpt/css/css-anchor-position/iframe-anchor-name-crash.html`
- `external/wpt/css/css-anchor-position/position-try-transition-flip.html`
- `external/wpt/css/css-anchor-position/position-area-inset-one-side-auto.tentative.html`
- `external/wpt/css/css-anchor-position/transform-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-001.html`
- `external/wpt/css/css-anchor-position/transform-015.html`
- `external/wpt/css/css-anchor-position/transform-016.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-lower-tree.html`
- `external/wpt/css/css-anchor-position/try-tactic-back-to-base.html`
- `external/wpt/css/css-anchor-position/transform-022.html`
- `external/wpt/css/css-anchor-position/position-try-container-query.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-006.html`
- `external/wpt/css/css-anchor-position/anchor-name-in-shadow.html`
- `external/wpt/css/css-anchor-position/anchor-size-in-flex-basis-crash.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-both-position-fixed.html`
- `external/wpt/css/css-anchor-position/transform-026.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-002-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-offset-change.html`
- `external/wpt/css/css-anchor-position/anchor-parse-valid.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-001.html`
- `external/wpt/css/css-anchor-position/position-area-with-insets.html`
- `external/wpt/css/css-anchor-position/transform-020.html`
- `external/wpt/css/css-anchor-position/position-anchor-dynamic-unset-raf-visibility-hidden.html`
- `external/wpt/css/css-anchor-position/anchor-name-cross-shadow.html`
- `external/wpt/css/css-anchor-position/chrome-436621815-crash.html`
- `external/wpt/css/css-anchor-position/position-try-position-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-size-simplified-crash.html`
- `external/wpt/css/css-anchor-position/anchor-as-multicol-crash.html`
- `external/wpt/css/css-anchor-position/chained-anchor-through-ancestor-scrolled.html`
- `external/wpt/css/css-anchor-position/sticky-anchor-position-invalid.html`
- `external/wpt/css/css-anchor-position/position-try-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-004-crash.html`
- `external/wpt/css/css-anchor-position/anchor-name-basics.html`
- `external/wpt/css/css-anchor-position/anchor-name-008.html`
- `external/wpt/css/css-anchor-position/anchor-transition-004.html`
- `external/wpt/css/css-anchor-position/registered-custom-property-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-006.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-002.html`
- `external/wpt/css/css-anchor-position/anchor-size-css-zoom.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-002.html`
- `external/wpt/css/css-anchor-position/try-tactic-sizing.html`
- `external/wpt/css/css-anchor-position/position-try-transition-basic.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-003.html`
- `external/wpt/css/css-anchor-position/position-try-display-none-hang-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-006.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-005.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-009.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-fixed-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-004.html`
- `external/wpt/css/css-anchor-position/anchor-animation-dynamic-name.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree-nested.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-011.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-004.html`
- `external/wpt/css/css-anchor-position/anchor-fixed-pos-descendant.html`
- `external/wpt/css/css-anchor-position/transform-019.html`
- `external/wpt/css/css-anchor-position/at-position-try-cssom.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-001.html`
- `fast/events/pointerevents/touch-capture.html`
- `fast/events/pointerevents/touch-pointer-event-properties.html`
- `fast/events/pointerevents/multi-pointer-event-in-slop-region.html`
- `fast/events/pointerevents/pointer-event-consumed-touchstart-in-slop-region.html`
- `fast/events/pointerevents/touch-capture-in-iframe.html`
- `fast/events/pointerevents/multi-pointer-preventdefault.html`
- `fast/events/pointerevents/mouse-pointer-transition-events.html`
- `fast/events/pointerevents/synthesized-middle-click-svg-anchor-use-counter.html`
- `fast/events/pointerevents/touch-pointer-mouse.html`
- `fast/events/pointerevents/pointer-event-mouse-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/multi-touch-events.html`
- `fast/events/pointerevents/pointer-event-pen-coords-in-zoom-and-scroll.html`

</details>

## Regressions

**Passed**: All 584 tests ran as expected.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-26 01:40 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

584 tests: 571 passed, 13 expected failures.

### Didn't pass or didn't run

- `external/wpt/css/css-anchor-position/position-area-overflow-icb-006-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000E2C0210ED80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000E2C02103680 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-shadow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002DFC0210C2B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-008-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002DFC02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-007-rtl.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002DFC02107AC8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002DFC02114DF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-006-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000032EC0210F360 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000032EC021137B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-008-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000509C0210C6B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-anchor-match-parent-dynamic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000509C02107918 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-007-ltr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000509C0210AFF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000055C40210F4F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/events/pointerevents/mouse-pointer-event-properties.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  Verifies that pointer event parameters are correct when fired through mouse events.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  ===== mouse tests =====
  --- move mouse into target ---
  Received pointerover
  Received pointerenter
  Received mouseover
  PASS lastPointerEvents.length is 2
  PASS lastPointerEvents[0].type is &quot;pointerover&quot;
  PASS lastPointerEvents[0].bubbles is true
  PASS lastPointerEvents[0].cancelable is true
  PASS lastPointerEvents[0].composed is true
  PASS lastPointerEvents[0].detail is 0
  PASS lastPointerEvents[0].pointerId is 1
  PASS lastPointerEvents[0].pointerType is &quot;mouse&quot;</pre>

  </details>

<details markdown="1"><summary>571 passed</summary>

- `external/wpt/css/css-anchor-position/anchor-scroll-update-002.html`
- `external/wpt/css/css-anchor-position/last-successful-change-fallbacks.html`
- `external/wpt/css/css-anchor-position/anchor-size-001.html`
- `external/wpt/css/css-anchor-position/at-position-try-invalidation.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-getComputedStyle.html`
- `external/wpt/css/css-anchor-position/anchor-name-003.html`
- `external/wpt/css/css-anchor-position/position-try-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-scope-basic.html`
- `external/wpt/css/css-anchor-position/anchor-position-borders-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-004.html`
- `external/wpt/css/css-anchor-position/position-anchor-target-with-children.html`
- `external/wpt/css/css-anchor-position/transform-019.html`
- `external/wpt/css/css-anchor-position/anchor-position-flip-sibling-index.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-overflow-hidden.html`
- `external/wpt/css/css-anchor-position/anchor-typed-om.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis-mixed-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-005-print.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-002.html`
- `external/wpt/css/css-anchor-position/last-successful-basic.html`
- `external/wpt/css/css-anchor-position/position-area-percents-001.html`
- `external/wpt/css/css-anchor-position/grid-anchor-center-crash.html`
- `external/wpt/css/css-anchor-position/position-area-wm-dir.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-005-ltr.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area-wm.html`
- `external/wpt/css/css-anchor-position/container-queries/chrome-595873331-crash.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-basic.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-serialization.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-name.html`
- `external/wpt/css/css-anchor-position/container-queries/container-type-anchored-parsing.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-child-transition.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-display-change.html`
- `external/wpt/css/css-anchor-position/container-queries/container-type-anchored-computed.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-position-area.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-color-change.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-implicit-any.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-parsing-any.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-try-tactic.html`
- `external/wpt/css/css-anchor-position/container-queries/at-container-anchored-parsing.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-style-containment.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-scroll.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-merge-anonymous-blocks.html`
- `external/wpt/css/css-anchor-position/container-queries/anchored-fallback-tree-scope.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-016.html`
- `external/wpt/css/css-anchor-position/position-anchor-dynamic-unset-raf-visibility-hidden.html`
- `external/wpt/css/css-anchor-position/position-area-abs-inline-container.html`
- `external/wpt/css/css-anchor-position/anchor-center-htb-vrl.html`
- `external/wpt/css/css-anchor-position/position-anchor-002.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-scroll-axis.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-validity.html`
- `external/wpt/css/css-anchor-position/transform-002.html`
- `external/wpt/css/css-anchor-position/position-area-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/parsing/anchor-scope-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-fallbacks-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-visibility-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-order-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-order-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-visibility-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-computed.html`
- `external/wpt/css/css-anchor-position/parsing/position-try-fallbacks-parsing.html`
- `external/wpt/css/css-anchor-position/parsing/anchor-scope-computed.html`
- `external/wpt/css/css-anchor-position/anchor-function-pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-001.html`
- `external/wpt/css/css-anchor-position/position-try-cascade-layer-reorder.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-002.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-002.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-size.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-non-intervening-container.html`
- `external/wpt/css/css-anchor-position/chrome-564720399-crash.html`
- `external/wpt/css/css-anchor-position/anchor-in-multicol-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-002.html`
- `external/wpt/css/css-anchor-position/try-tactic-percentage.html`
- `external/wpt/css/css-anchor-position/long-anchor-chain-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-012.html`
- `external/wpt/css/css-anchor-position/anchor-mathml-crash.html`
- `external/wpt/css/css-anchor-position/position-area-inset-one-side-auto.tentative.html`
- `external/wpt/css/css-anchor-position/idlharness.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow.html`
- `external/wpt/css/css-anchor-position/anchor-function-chain.html`
- `external/wpt/css/css-anchor-position/popover-anchor-backdrop-transition.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-004.html`
- `external/wpt/css/css-anchor-position/anchor-size-replaced-001.html`
- `external/wpt/css/css-anchor-position/transform-027.html`
- `external/wpt/css/css-anchor-position/registered-custom-property-anchor.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor.html`
- `external/wpt/css/css-anchor-position/position-visibility-initial.html`
- `external/wpt/css/css-anchor-position/position-area-inline-container.html`
- `external/wpt/css/css-anchor-position/anchor-invalid-fallback.html`
- `external/wpt/css/css-anchor-position/transform-014.html`
- `external/wpt/css/css-anchor-position/try-tactic-back-to-base.html`
- `external/wpt/css/css-anchor-position/try-tactic-basic.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-in.html`
- `external/wpt/css/css-anchor-position/transform-012.html`
- `external/wpt/css/css-anchor-position/anchor-center-safe-rtl.html`
- `external/wpt/css/css-anchor-position/anchor-position-sibling-index.html`
- `external/wpt/css/css-anchor-position/transform-016.html`
- `external/wpt/css/css-anchor-position/transform-009.html`
- `external/wpt/css/css-anchor-position/anchor-center-no-default.html`
- `external/wpt/css/css-anchor-position/chrome-1512373-2-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-005.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-007.html`
- `external/wpt/css/css-anchor-position/anchor-name-006.html`
- `external/wpt/css/css-anchor-position/position-try-initial-transition.html`
- `external/wpt/css/css-anchor-position/position-try-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-008.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-006.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-005-crash.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-003.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-popover.html`
- `external/wpt/css/css-anchor-position/chrome-377324991-crash.html`
- `external/wpt/css/css-anchor-position/anchor-positioned-containing-block-resize.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-005.html`
- `external/wpt/css/css-anchor-position/transform-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-004.html`
- `external/wpt/css/css-anchor-position/chrome-1512373-crash.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-partially-outside.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-change-anchor.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-004.html`
- `external/wpt/css/css-anchor-position/position-area-justify-self-safe-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-visibility-change.html`
- `external/wpt/css/css-anchor-position/last-successful-intermediate-ignored.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-010.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-multicol-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-stacked-child.html`
- `external/wpt/css/css-anchor-position/anchor-transition-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-no-default-static-position.html`
- `external/wpt/css/css-anchor-position/anchor-scope-scroll.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-001.html`
- `external/wpt/css/css-anchor-position/sticky-anchor-position-invalid.html`
- `external/wpt/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/position-try-pseudo-element.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-outside.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-js-expose.html`
- `external/wpt/css/css-anchor-position/anchor-position-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-borders-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-in-shadow-002.html`
- `external/wpt/css/css-anchor-position/try-tactic-sizing.html`
- `external/wpt/css/css-anchor-position/position-area-change.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-in-overflow.html`
- `external/wpt/css/css-anchor-position/inline-grid-try-fallbacks-crash.html`
- `external/wpt/css/css-anchor-position/position-try-switch-to-fixed-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-005.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-multiple.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-012.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-change-css-visibility.html`
- `external/wpt/css/css-anchor-position/position-visibility-remove-anchor-visible.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-008.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-001.html`
- `external/wpt/css/css-anchor-position/anchor-in-popover.html`
- `external/wpt/css/css-anchor-position/anchor-function-pseudo-element-basic.html`
- `external/wpt/css/css-anchor-position/anchor-name-007.html`
- `external/wpt/css/css-anchor-position/position-anchor-auto-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-005.html`
- `external/wpt/css/css-anchor-position/anchor-transition-focus.html`
- `external/wpt/css/css-anchor-position/chained-anchor-scrolled.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-with-position.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-003.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-006.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-all.html`
- `external/wpt/css/css-anchor-position/position-area-parsing.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-paint-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-004-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-002.html`
- `external/wpt/css/css-anchor-position/position-area-anchor-001.html`
- `external/wpt/css/css-anchor-position/anchor-loop-crash.html`
- `external/wpt/css/css-anchor-position/transform-018.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-cleanup.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-013.html`
- `external/wpt/css/css-anchor-position/anchor-fixedpos-nested-scroll-001.html`
- `external/wpt/css/css-anchor-position/anchor-size-in-flex-basis-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-002.html`
- `external/wpt/css/css-anchor-position/viewport-overflow-hidden-invisible-anchor-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-principal-box.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-008.html`
- `external/wpt/css/css-anchor-position/position-try-switch-from-fixed-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-position-circular.html`
- `external/wpt/css/css-anchor-position/anchor-name-004.html`
- `external/wpt/css/css-anchor-position/position-try-order-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-002-crash.html`
- `external/wpt/css/css-anchor-position/anchor-size-minmax-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-004.html`
- `external/wpt/css/css-anchor-position/anchor-center-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-008.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-002.html`
- `external/wpt/css/css-anchor-position/position-area-with-insets.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-css-visibility.html`
- `external/wpt/css/css-anchor-position/position-try-order-include-base-001.html`
- `external/wpt/css/css-anchor-position/last-successful-fallback-to-base-style.html`
- `external/wpt/css/css-anchor-position/anchor-size-function-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/anchor-animation-dynamic-name.html`
- `external/wpt/css/css-anchor-position/position-area-no-default-anchor.html`
- `external/wpt/css/css-anchor-position/position-area-pseudo-element-implicit-anchor-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-function-chain-pseudo-elements.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-015.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree-nested.html`
- `external/wpt/css/css-anchor-position/try-tactic-base.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-010.html`
- `external/wpt/css/css-anchor-position/anchor-center-vrl-htb.html`
- `external/wpt/css/css-anchor-position/anchor-center-fallback-transition-behavior.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-006.html`
- `external/wpt/css/css-anchor-position/transform-006.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-fallback.html`
- `external/wpt/css/css-anchor-position/transform-025.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-004.html`
- `external/wpt/css/css-anchor-position/transform-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-002.html`
- `external/wpt/css/css-anchor-position/anchor-position-grid-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-nested.html`
- `external/wpt/css/css-anchor-position/anchor-in-scroller-with-left-side-scrollbar.html`
- `external/wpt/css/css-anchor-position/anchor-inherited.html`
- `external/wpt/css/css-anchor-position/pseudo-element-with-slotted-anchor.html`
- `external/wpt/css/css-anchor-position/position-try-order-logical.html`
- `external/wpt/css/css-anchor-position/position-area-scroll-adjust.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-scrollable-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos.html`
- `external/wpt/css/css-anchor-position/anchor-name-inline-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-match-parent.html`
- `external/wpt/css/css-anchor-position/chrome-420329041-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-006.html`
- `external/wpt/css/css-anchor-position/no-anchor-anchor-center.html`
- `external/wpt/css/css-anchor-position/position-try-transition-basic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-003.html`
- `external/wpt/css/css-anchor-position/position-try-invalid-anchor-crash.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-005-rtl.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-grid-002.html`
- `external/wpt/css/css-anchor-position/anchor-query-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-004.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-without-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-display-none-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-writing-modes-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-011.html`
- `external/wpt/css/css-anchor-position/position-visibility-remove-no-overflow.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-pseudo-element-implicit-002.html`
- `external/wpt/css/css-anchor-position/anchor-fixed-pos-descendant.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-017.html`
- `external/wpt/css/css-anchor-position/anchor-position-area-block-center-scroll.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-colspan-002.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-002.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-abspos-to-fixedpos-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-005.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-002.html`
- `external/wpt/css/css-anchor-position/anchor-transition-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-010.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-013.html`
- `external/wpt/css/css-anchor-position/position-anchor-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-003.html`
- `external/wpt/css/css-anchor-position/position-try-order-inset-modified-containing-block.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-007.html`
- `external/wpt/css/css-anchor-position/anchor-center-003.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-000.html`
- `external/wpt/css/css-anchor-position/anchor-inline-box-vrl.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-in-document.html`
- `external/wpt/css/css-anchor-position/mixed-dependency-chain.html`
- `external/wpt/css/css-anchor-position/fallback-no-fit-after-fit-crash.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-003-rtl.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-004.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-006.html`
- `external/wpt/css/css-anchor-position/anchored-c-v-hidden.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-vlr.html`
- `external/wpt/css/css-anchor-position/chrome-380321441-crash.html`
- `external/wpt/css/css-anchor-position/chrome-365594098-crash.html`
- `external/wpt/css/css-anchor-position/anchor-size-parse-invalid.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-after-scroll-out.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-003.html`
- `external/wpt/css/css-anchor-position/position-area-computed.html`
- `external/wpt/css/css-anchor-position/position-area-computed-insets.html`
- `external/wpt/css/css-anchor-position/transform-021.html`
- `external/wpt/css/css-anchor-position/inherit-height-from-fallback.html`
- `external/wpt/css/css-anchor-position/vertical-aligned-table-cell.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-005.html`
- `external/wpt/css/css-anchor-position/position-area-align-justify.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-names.html`
- `external/wpt/css/css-anchor-position/anchor-transition-eval.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-vrl.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-004.html`
- `external/wpt/css/css-anchor-position/anchor-size-parse-valid.html`
- `external/wpt/css/css-anchor-position/anchored-popover-display-overlay-transition-reshow-crash.html`
- `external/wpt/css/css-anchor-position/popover-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-002.html`
- `external/wpt/css/css-anchor-position/last-successful-change-fallbacks-position-area.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-003.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-limit.html`
- `external/wpt/css/css-anchor-position/remove-position-try-rules-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-safe.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-004.html`
- `external/wpt/css/css-anchor-position/at-position-try-parse.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-006.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-clip.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-vertical-wm-001.html`
- `external/wpt/css/css-anchor-position/anchor-function-in-calc-number-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-005.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-007.html`
- `external/wpt/css/css-anchor-position/try-tactic-alignment.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree-rules.html`
- `external/wpt/css/css-anchor-position/anchor-transition-004.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-004.html`
- `external/wpt/css/css-anchor-position/position-anchor-normal-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-nested.html`
- `external/wpt/css/css-anchor-position/position-area-visibility-change.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-004.html`
- `external/wpt/css/css-anchor-position/anchor-transition-default.html`
- `external/wpt/css/css-anchor-position/transform-023.html`
- `external/wpt/css/css-anchor-position/anchor-name-table-col-crash.html`
- `external/wpt/css/css-anchor-position/anchor-animation-iacvt.html`
- `external/wpt/css/css-anchor-position/transform-020.html`
- `external/wpt/css/css-anchor-position/anchor-name-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-014.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-014.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-008.html`
- `external/wpt/css/css-anchor-position/anchor-position-in-offset-inline-containing-block.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-nested-002.html`
- `external/wpt/css/css-anchor-position/position-area-pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-001-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-011.html`
- `external/wpt/css/css-anchor-position/chrome-40286059-crash.html`
- `external/wpt/css/css-anchor-position/position-try-custom-property.html`
- `external/wpt/css/css-anchor-position/last-successful-change-try-rule.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-003.html`
- `external/wpt/css/css-anchor-position/position-area-interpolation.html`
- `external/wpt/css/css-anchor-position/anchored-transition-display-none-001.html`
- `external/wpt/css/css-anchor-position/anchor-sticky-fixed-drift.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-003.html`
- `external/wpt/css/css-anchor-position/position-try-005.html`
- `external/wpt/css/css-anchor-position/anchor-name-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-in-shadow.html`
- `external/wpt/css/css-anchor-position/position-try-position-anchor.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-position-fixed.html`
- `external/wpt/css/css-anchor-position/transform-003.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-003.html`
- `external/wpt/css/css-anchor-position/remove-anchor-dirty-layout.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-name-dynamic-reflow-root.html`
- `external/wpt/css/css-anchor-position/transform-017.html`
- `external/wpt/css/css-anchor-position/try-tactic-basic-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-in-css-min-max-function.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-003.html`
- `external/wpt/css/css-anchor-position/anchor-name-mutation.html`
- `external/wpt/css/css-anchor-position/anchor-inside-outside.html`
- `external/wpt/css/css-anchor-position/anchor-in-multicol-inherit-crash.html`
- `external/wpt/css/css-anchor-position/chrome-336164421-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-001.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-002.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-003.tentative.html`
- `external/wpt/css/css-anchor-position/try-tactic-position-area.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-dynamic-anchor-toggle.html`
- `external/wpt/css/css-anchor-position/transform-011.html`
- `external/wpt/css/css-anchor-position/chrome-445458885-crash.html`
- `external/wpt/css/css-anchor-position/anchor-size-simplified-crash.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-004.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-single-axis-default-anchor.html`
- `external/wpt/css/css-anchor-position/anchor-ident-function.html`
- `external/wpt/css/css-anchor-position/position-area-in-grid.html`
- `external/wpt/css/css-anchor-position/anchor-position-002.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-008.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-009.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-003.html`
- `external/wpt/css/css-anchor-position/pseudo-element-implicit-anchor-center.html`
- `external/wpt/css/css-anchor-position/anchored-transition-display-none-002.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-chained-004.html`
- `external/wpt/css/css-anchor-position/position-area-align-justify-wm-dir.html`
- `external/wpt/css/css-anchor-position/last-successful-iframe.html`
- `external/wpt/css/css-anchor-position/position-area-ambiguous-self.html`
- `external/wpt/css/css-anchor-position/anchor-fieldset-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-001.html`
- `external/wpt/css/css-anchor-position/last-successful-pseudo-element-fallbacks.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-nested-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-003.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-009.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-015.html`
- `external/wpt/css/css-anchor-position/anchor-name-basics.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-lower-tree.html`
- `external/wpt/css/css-anchor-position/try-tactic-wm.html`
- `external/wpt/css/css-anchor-position/anchor-position-005.html`
- `external/wpt/css/css-anchor-position/position-try-ident-function.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-implicit-002.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-implicit-001.html`
- `external/wpt/css/css-anchor-position/pseudo-element-implicit-anchor.html`
- `external/wpt/css/css-anchor-position/position-try-rule-caching-002.html`
- `external/wpt/css/css-anchor-position/chrome-379758203-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-012.html`
- `external/wpt/css/css-anchor-position/position-area-value.html`
- `external/wpt/css/css-anchor-position/position-try-container-query.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-003.html`
- `external/wpt/css/css-anchor-position/scroll-compensation-crash.html`
- `external/wpt/css/css-anchor-position/anchor-position-004.html`
- `external/wpt/css/css-anchor-position/position-try-001.html`
- `external/wpt/css/css-anchor-position/last-successful-pseudo-element-basic.html`
- `external/wpt/css/css-anchor-position/anchor-name-008.html`
- `external/wpt/css/css-anchor-position/anchor-size-function-chain.html`
- `external/wpt/css/css-anchor-position/anchor-in-anchor-positioned.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-003.html`
- `external/wpt/css/css-anchor-position/try-tactic-anchor.html`
- `external/wpt/css/css-anchor-position/transform-022.html`
- `external/wpt/css/css-anchor-position/position-try-004.html`
- `external/wpt/css/css-anchor-position/position-try-002.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-005.html`
- `external/wpt/css/css-anchor-position/position-try-rule-caching-001.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-003.html`
- `external/wpt/css/css-anchor-position/position-anchor-005.html`
- `external/wpt/css/css-anchor-position/position-anchor-dynamic-unset-visibility-hidden.html`
- `external/wpt/css/css-anchor-position/property-interpolations.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-002.html`
- `external/wpt/css/css-anchor-position/anchor-name-shadow-higher-tree.html`
- `external/wpt/css/css-anchor-position/self-referencing-invoker-anchor-crash.html`
- `external/wpt/css/css-anchor-position/position-try-order-basic.html`
- `external/wpt/css/css-anchor-position/transform-008.html`
- `external/wpt/css/css-anchor-position/anchor-animation-dynamic-default.html`
- `external/wpt/css/css-anchor-position/position-try-backdrop.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-001.tentative.html`
- `external/wpt/css/css-anchor-position/pseudo-element-anchor-tree-order.html`
- `external/wpt/css/css-anchor-position/position-static-during-interleaved-recalc-crash.html`
- `external/wpt/css/css-anchor-position/anchor-transition-name.html`
- `external/wpt/css/css-anchor-position/transform-024.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-inline-containing-block.html`
- `external/wpt/css/css-anchor-position/anchor-name-001.html`
- `external/wpt/css/css-anchor-position/position-anchor-none-pseudo-element-named.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-003.html`
- `external/wpt/css/css-anchor-position/transform-010.html`
- `external/wpt/css/css-anchor-position/anchor-position-top-layer-003.html`
- `external/wpt/css/css-anchor-position/anchor-size-css-zoom.html`
- `external/wpt/css/css-anchor-position/position-try-display-none-hang-crash.html`
- `external/wpt/css/css-anchor-position/chained-anchor-through-ancestor-scrolled.html`
- `external/wpt/css/css-anchor-position/anchor-css-zoom.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-016.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-both-position-fixed.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-011.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-003.html`
- `external/wpt/css/css-anchor-position/anchor-center-vrl-vrl.html`
- `external/wpt/css/css-anchor-position/anchor-position-inline-007.html`
- `external/wpt/css/css-anchor-position/position-try-order-include-base-002.html`
- `external/wpt/css/css-anchor-position/position-area-in-position-try.html`
- `external/wpt/css/css-anchor-position/position-try-tree-scoped-pseudo.html`
- `external/wpt/css/css-anchor-position/auto-inset-margin-getComputedStyle.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-007.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-no-fit-after-fit.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-to-self-crash.html`
- `external/wpt/css/css-anchor-position/under-invalidation.html`
- `external/wpt/css/css-anchor-position/position-try-tree-scoped.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-003.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-scrollbar.html`
- `external/wpt/css/css-anchor-position/grid-lanes-position-area-basic.html`
- `external/wpt/css/css-anchor-position/chrome-336322507-crash.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-005.html`
- `external/wpt/css/css-anchor-position/at-position-try-allowed-declarations.html`
- `external/wpt/css/css-anchor-position/at-position-try-cssom.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-fixed-001.html`
- `external/wpt/css/css-anchor-position/chrome-436621815-crash.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-004.html`
- `external/wpt/css/css-anchor-position/anchor-scope-dynamic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-013.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-fixedpos-nested-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-006.html`
- `external/wpt/css/css-anchor-position/grid-position-area-basic.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-composited-scrolling-003-crash.html`
- `external/wpt/css/css-anchor-position/chrome-419501749-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-006.html`
- `external/wpt/css/css-anchor-position/scrollable-containing-block-position-area.html`
- `external/wpt/css/css-anchor-position/anchor-position-multicol-005.html`
- `external/wpt/css/css-anchor-position/anchor-fallback-invalidation.html`
- `external/wpt/css/css-anchor-position/position-area-alignment-inset-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-scroll-horizontal-wm-001.html`
- `external/wpt/css/css-anchor-position/anchor-center-overflow-001.html`
- `external/wpt/css/css-anchor-position/position-try-cascade.html`
- `external/wpt/css/css-anchor-position/position-anchor-004.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-scroll.html`
- `external/wpt/css/css-anchor-position/anchor-animation.html`
- `external/wpt/css/css-anchor-position/at-position-try-invalidation-shadow-dom.html`
- `external/wpt/css/css-anchor-position/position-area-basic.html`
- `external/wpt/css/css-anchor-position/position-area-fixed.html`
- `external/wpt/css/css-anchor-position/anchor-transition-001.html`
- `external/wpt/css/css-anchor-position/anchor-parse-invalid.html`
- `external/wpt/css/css-anchor-position/position-try-fallbacks-multicol-002.html`
- `external/wpt/css/css-anchor-position/position-try-grid-001.html`
- `external/wpt/css/css-anchor-position/anchor-scope-display-contents.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-parse-valid.html`
- `external/wpt/css/css-anchor-position/transform-007.html`
- `external/wpt/css/css-anchor-position/position-try-typed-om.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-stacked-child.tentative.html`
- `external/wpt/css/css-anchor-position/anchor-size-animation.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-014.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-chained-004.html`
- `external/wpt/css/css-anchor-position/anchor-center-offset-change.html`
- `external/wpt/css/css-anchor-position/auto-margins-position-area.html`
- `external/wpt/css/css-anchor-position/try-tactic-margin.html`
- `external/wpt/css/css-anchor-position/transform-015.html`
- `external/wpt/css/css-anchor-position/anchor-name-cross-shadow.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-001.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-position-try-009.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-004-ltr.html`
- `external/wpt/css/css-anchor-position/position-area-chain.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-inline-cb.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-cross-document-implicit.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-valid-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-no-overflow-scroll-002.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-002.html`
- `external/wpt/css/css-anchor-position/anchor-center-htb-htb.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-005.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-001.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible-transform.html`
- `external/wpt/css/css-anchor-position/transform-028.html`
- `external/wpt/css/css-anchor-position/position-try-transition-flip.html`
- `external/wpt/css/css-anchor-position/anchor-position-writing-modes-002.html`
- `external/wpt/css/css-anchor-position/anchor-getComputedStyle-004.html`
- `external/wpt/css/css-anchor-position/last-successful-animation.html`
- `external/wpt/css/css-anchor-position/iframe-anchor-name-crash.html`
- `external/wpt/css/css-anchor-position/base-style-invalidation.html`
- `external/wpt/css/css-anchor-position/anchor-as-multicol-crash.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-001.html`
- `external/wpt/css/css-anchor-position/transform-013.html`
- `external/wpt/css/css-anchor-position/chrome-443261872.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-update-007.html`
- `external/wpt/css/css-anchor-position/position-area-scrolling-006.html`
- `external/wpt/css/css-anchor-position/position-visibility-add-no-overflow.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-003-ltr.html`
- `external/wpt/css/css-anchor-position/anchor-query-custom-property-registration.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-to-sticky-006.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-002.html`
- `external/wpt/css/css-anchor-position/anchor-scope-shadow-flat-tree.html`
- `external/wpt/css/css-anchor-position/anchor-size-writing-modes-001.html`
- `external/wpt/css/css-anchor-position/anchor-name-multicol-003.html`
- `external/wpt/css/css-anchor-position/anchored-child-transition-with-selection.html`
- `external/wpt/css/css-anchor-position/anchor-position-dynamic-005.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-007.html`
- `external/wpt/css/css-anchor-position/transform-005.html`
- `external/wpt/css/css-anchor-position/position-visibility-anchor-visible.html`
- `external/wpt/css/css-anchor-position/anchor-scroll-implicit-001.html`
- `external/wpt/css/css-anchor-position/scroll-to-anchored-fixed-006.html`
- `external/wpt/css/css-anchor-position/anchor-function-zero-fallback.html`
- `external/wpt/css/css-anchor-position/anchor-position-non-anchored-fallback.html`
- `external/wpt/css/css-anchor-position/transform-026.html`
- `external/wpt/css/css-anchor-position/position-area-overflow-icb-004-rtl.html`
- `external/wpt/css/css-anchor-position/position-anchor-basics.html`
- `fast/events/pointerevents/synthesized-middle-click-use-counter.html`
- `fast/events/pointerevents/touch-capture-in-iframe.html`
- `fast/events/pointerevents/touch-pointer-event-properties.html`
- `fast/events/pointerevents/synthesized-middle-click-svg-anchor-use-counter.html`
- `fast/events/pointerevents/pointer-event-pen-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/multi-touch-events.html`
- `fast/events/pointerevents/touch-pointer-mouse.html`
- `fast/events/pointerevents/pointer-event-consumed-touchstart-in-slop-region.html`
- `fast/events/pointerevents/synthesized-middle-click-area-use-counter.html`
- `fast/events/pointerevents/multi-pointer-preventdefault.html`
- `fast/events/pointerevents/touch-capture.html`
- `fast/events/pointerevents/pointer-event-in-slop-region.html`
- `fast/events/pointerevents/multi-pointer-event-in-slop-region.html`
- `fast/events/pointerevents/pointer-event-mouse-coords-in-zoom-and-scroll.html`
- `fast/events/pointerevents/mouse-pointer-transition-events.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parsing of untrusted input beyond one keyword in an existing property parser.
- The pointer position comes only from trusted pointer events fired at the same document (client coordinates the page already receives), so nothing crosses a frame or origin boundary.
- New state is plain values (`std::optional<gfx::PointF>`, PhysicalOffset) on Document and OutOfFlowData; the containing block is held as a WeakMember and only compared, never dereferenced.
- Mapping into the containing block reads geometry during layout (AbsoluteToLocalPoint, scroll offsets) but runs no script and changes no layout tree.
- No IPC, no integer arithmetic beyond LayoutUnit conversions, which saturate.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
