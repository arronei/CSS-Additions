# Scroll synchronization patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

239/244 proposal tests; web_tests: 22 tests ran as expected, 2 didn't: New failures: wpt_internal/scroll-sync/scroll-sync-held-user-input.html, wpt_internal/scroll-sync/scroll-sync-examples.html

Ran 2026-12-26 22:32 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

48 tests: 44 passed, 1 skipped, 3 failed.

#### Didn't pass or didn't run

- `scroll-sync/tests/scroll-sync-held-user-input.html`: **failed** (4/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the wheel on a member at its end moves the group on, up to the group&#39;s range
  assert_approx_equals: the group can go further than #short, so a wheel turned down over #short moves it on by that distance, 40px (#held) expected 840 +/- 2 but got 800
  FAIL  a user scroll that starts at the end of a member moves the others on
  assert_approx_equals: #short is at its end with no held offset, and the group still has further to go, so the wheel moves the others on (#held) expected 540 +/- 2 but got 500
  FAIL  the container around a member at its end scrolls only once the whole group is at its end
  assert_approx_equals: precondition: the group goes on (#held) expected 240 +/- 2 but got 200
  FAIL  a scroll by more than the range of a member stopped at its end moves the group by the whole distance
  assert_approx_equals: the group moves by the distance that the user asked for, 40px, although #short has only 20px to scroll, and doesn&#39;t go to the start (#held: &quot;or would if box&#39;s range had no ends&quot;) expected 760 +/- 2 but got 780
  FAIL  a member stopped at its end isn&#39;t snapped when the user scrolls it
  assert_approx_equals: the group moves by 40px (#held) expected 760 +/- 2 but got 730</pre>

  </details>
- `wpt_internal/scroll-sync/scroll-sync-held-user-input.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the wheel on a member at its end moves the group on, up to the group&#39;s range
    assert_approx_equals: the group can go further than #short, so a wheel turned down over #short moves it on by that distance, 40px (#held) expected 840 +/- 2 but got 800
  [FAIL] a user scroll that starts at the end of a member moves the others on
    assert_approx_equals: #short is at its end with no held offset, and the group still has further to go, so the wheel moves the others on (#held) expected 540 +/- 2 but got 500
  [FAIL] the container around a member at its end scrolls only once the whole group is at its end
    assert_approx_equals: precondition: the group goes on (#held) expected 240 +/- 2 but got 200
  [FAIL] a scroll by more than the range of a member stopped at its end moves the group by the whole distance
    assert_approx_equals: the group moves by the distance that the user asked for, 40px, although #short has only 20px to scroll, and doesn&#39;t go to the start (#held: &quot;or would if box&#39;s range had no ends&quot;) expected 760 +/- 2 but got 780
  [FAIL] a member stopped at its end isn&#39;t snapped when the user scrolls it
    assert_approx_equals: the group moves by 40px (#held) expected 760 +/- 2 but got 730
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/scroll-sync/scroll-sync-examples.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the editor and preview: the same proportion, on the block axis only
    assert_approx_equals: when the source is halfway down, so is the preview (#example-editor-preview) expected 2949.1186161449755 +/- 1 but got 2948
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/scroll-sync/scroll-sync-user-scrolling-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>44 passed</summary>

- `scroll-sync/tests/scroll-sync-animation.html` (4/4 subtests)
- `scroll-sync/tests/scroll-sync-axes.html` (14/14 subtests)
- `scroll-sync/tests/scroll-sync-computed.html` (31/31 subtests)
- `scroll-sync/tests/scroll-sync-example-minimap.html` (1/1 subtests)
- `scroll-sync/tests/scroll-sync-examples.html` (5/5 subtests)
- `scroll-sync/tests/scroll-sync-group-position.html` (6/6 subtests)
- `scroll-sync/tests/scroll-sync-groups.html` (16/16 subtests)
- `scroll-sync/tests/scroll-sync-held.html` (9/9 subtests)
- `scroll-sync/tests/scroll-sync-joining.html` (20/20 subtests)
- `scroll-sync/tests/scroll-sync-layout-changes.html` (9/9 subtests)
- `scroll-sync/tests/scroll-sync-modes.html` (8/8 subtests)
- `scroll-sync/tests/scroll-sync-one-document.html` (1/1 subtests)
- `scroll-sync/tests/scroll-sync-parsing.html` (59/59 subtests)
- `scroll-sync/tests/scroll-sync-scope.html` (12/12 subtests)
- `scroll-sync/tests/scroll-sync-snap-and-anchor.html` (7/7 subtests)
- `scroll-sync/tests/scroll-sync-synchronizing.html` (17/17 subtests)
- `scroll-sync/tests/scroll-sync-triggers.html` (7/7 subtests)
- `scroll-sync/tests/scroll-sync-viewport-body.html` (1/1 subtests)
- `scroll-sync/tests/scroll-sync-viewport-joining.html` (1/1 subtests)
- `scroll-sync/tests/scroll-sync-viewport-quirks.html` (1/1 subtests)
- `scroll-sync/tests/scroll-sync-viewport-writing-mode.html` (1/1 subtests)
- `scroll-sync/tests/scroll-sync-viewport.html` (5/5 subtests)
- `wpt_internal/scroll-sync/scroll-sync-one-document.html`
- `wpt_internal/scroll-sync/scroll-sync-axes.html`
- `wpt_internal/scroll-sync/scroll-sync-triggers.html`
- `wpt_internal/scroll-sync/scroll-sync-held.html`
- `wpt_internal/scroll-sync/scroll-sync-animation.html`
- `wpt_internal/scroll-sync/scroll-sync-parsing.html`
- `wpt_internal/scroll-sync/scroll-sync-modes.html`
- `wpt_internal/scroll-sync/scroll-sync-computed.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-quirks.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-writing-mode.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-body.html`
- `wpt_internal/scroll-sync/scroll-sync-synchronizing.html`
- `wpt_internal/scroll-sync/scroll-sync-example-minimap.html`
- `wpt_internal/scroll-sync/scroll-sync-group-position.html`
- `wpt_internal/scroll-sync/scroll-sync-layout-changes.html`
- `wpt_internal/scroll-sync/scroll-sync-snap-and-anchor.html`
- `wpt_internal/scroll-sync/edge-cases.html`
- `wpt_internal/scroll-sync/scroll-sync-scope.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport.html`
- `wpt_internal/scroll-sync/scroll-sync-groups.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-joining.html`
- `wpt_internal/scroll-sync/scroll-sync-joining.html`

</details>

### Memory safety: Not passed

565 tests ran as expected, 3 didn't: Unsteady: external/wpt/css/cssom-view/cssom-geometryutils-connected-callback.html. New failures: wpt_internal/scroll-sync/scroll-sync-examples.html, wpt_internal/scroll-sync/scroll-sync-held-user-input.html

Ran 2026-12-26 22:32 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

570 tests: 563 passed, 2 skipped, 2 expected failures, 1 unsteady, 2 failed.

#### Didn't pass or didn't run

- `wpt_internal/scroll-sync/scroll-sync-examples.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the editor and preview: the same proportion, on the block axis only
    assert_approx_equals: when the source is halfway down, so is the preview (#example-editor-preview) expected 2949.1186161449755 +/- 1 but got 2948
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/scroll-sync/scroll-sync-held-user-input.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the wheel on a member at its end moves the group on, up to the group&#39;s range
    assert_approx_equals: the group can go further than #short, so a wheel turned down over #short moves it on by that distance, 40px (#held) expected 840 +/- 2 but got 800
  [FAIL] a user scroll that starts at the end of a member moves the others on
    assert_approx_equals: #short is at its end with no held offset, and the group still has further to go, so the wheel moves the others on (#held) expected 540 +/- 2 but got 500
  [FAIL] the container around a member at its end scrolls only once the whole group is at its end
    assert_approx_equals: precondition: the group goes on (#held) expected 240 +/- 2 but got 200
  [FAIL] a scroll by more than the range of a member stopped at its end moves the group by the whole distance
    assert_approx_equals: the group moves by the distance that the user asked for, 40px, although #short has only 20px to scroll, and doesn&#39;t go to the start (#held: &quot;or would if box&#39;s range had no ends&quot;) expected 760 +/- 2 but got 780
  [FAIL] a member stopped at its end isn&#39;t snapped when the user scrolls it
    assert_approx_equals: the group moves by 40px (#held) expected 760 +/- 2 but got 730
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/cssom-view/cssom-geometryutils-connected-callback.html`: **unsteady** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS)). Timed out in the run of every patch together, and passed when run again with fewer tests at once. Not yet compared with the feature off.
- `external/wpt/css/cssom-view/scrollIntoView-fixed.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS CRASH FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] [Box B] scrollIntoView from unscrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 100 +/- 20 but got 0
  [FAIL] [Box D] scrollIntoView from scrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 740 +/- 20 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-scroll-snap/snap-events/snap-events-with-nested-pseudo-target.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] snapTarget for scrollsnapchange is the originating element when a snap area belongs to a nested pseudo-element
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;bubbles&#39;)&quot;
  [FAIL] snapTarget for scrollsnapchanging is the originating element when a snap area belongs to a nested pseudo-element
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;bubbles&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/scroll-sync/scroll-sync-user-scrolling-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/1289222 external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html [ Skip Timeout ]`)

<details markdown="1"><summary>563 passed</summary>

- `wpt_internal/scroll-sync/edge-cases.html`
- `wpt_internal/scroll-sync/scroll-sync-synchronizing.html`
- `wpt_internal/scroll-sync/scroll-sync-snap-and-anchor.html`
- `wpt_internal/scroll-sync/scroll-sync-modes.html`
- `wpt_internal/scroll-sync/scroll-sync-layout-changes.html`
- `wpt_internal/scroll-sync/scroll-sync-animation.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-body.html`
- `wpt_internal/scroll-sync/scroll-sync-groups.html`
- `wpt_internal/scroll-sync/scroll-sync-axes.html`
- `wpt_internal/scroll-sync/scroll-sync-joining.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-writing-mode.html`
- `wpt_internal/scroll-sync/scroll-sync-held.html`
- `wpt_internal/scroll-sync/scroll-sync-scope.html`
- `wpt_internal/scroll-sync/scroll-sync-group-position.html`
- `wpt_internal/scroll-sync/scroll-sync-computed.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-joining.html`
- `wpt_internal/scroll-sync/scroll-sync-example-minimap.html`
- `wpt_internal/scroll-sync/scroll-sync-parsing.html`
- `wpt_internal/scroll-sync/scroll-sync-one-document.html`
- `wpt_internal/scroll-sync/scroll-sync-triggers.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-quirks.html`
- `external/wpt/css/cssom-view/matchMedia.html`
- `external/wpt/css/cssom-view/client-props-input.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-self-painting.html`
- `external/wpt/css/cssom-view/elementsFromPoint-simple.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-invalid.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-computed.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-valid.html`
- `external/wpt/css/cssom-view/smooth-scroll-nonstop.html`
- `external/wpt/css/cssom-view/window-scrollBy-display-change.html`
- `external/wpt/css/cssom-view/window-scroll-arguments.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-ltr.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-partially-visible.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-fragmentation.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode.html`
- `external/wpt/css/cssom-view/focused-text-field-resize-does-not-scroll-viewport.html`
- `external/wpt/css/cssom-view/outer-svg.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline.html`
- `external/wpt/css/cssom-view/scrollWidthHeightWhenNotScrollable.xht`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-002.html`
- `external/wpt/css/cssom-view/elementsFromPoint.html`
- `external/wpt/css/cssom-view/elementFromPoint-visibility-hidden-resizer.html`
- `external/wpt/css/cssom-view/scrollParent-shadow-tree.html`
- `external/wpt/css/cssom-view/scroll-behavior-scrollintoview-nested.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-window.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-oversized-element.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-smooth-fragment-scroll.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-shy.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-rtl-ligature-split.html`
- `external/wpt/css/cssom-view/screen-detached-frame.html`
- `external/wpt/css/cssom-view/DOMRectList.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-handleEvent.html`
- `external/wpt/css/cssom-view/offsetParent-block-in-inline.html`
- `external/wpt/css/cssom-view/table-offset-props.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-rtl.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-removeListener.html`
- `external/wpt/css/cssom-view/window-scroll-promises.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertPointFromNode.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-rtl.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline-offsetParent.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-after-matches-read.html`
- `external/wpt/css/cssom-view/elementScroll.html`
- `external/wpt/css/cssom-view/detached-element-geometry.window.html`
- `external/wpt/css/cssom-view/idlharness.html`
- `external/wpt/css/cssom-view/offsetTopLeft-border-box.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-document-domain.html`
- `external/wpt/css/cssom-view/scroll-position-root-child-ib-split-insertion.html`
- `external/wpt/css/cssom-view/scrollLeftTop.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-svg.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-003.html`
- `external/wpt/css/cssom-view/elementFromPoint-dynamic-anon-box.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-vertical-rl.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-window.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-content-visibility-hidden.html`
- `external/wpt/css/cssom-view/getClientRects-inline-inline-child.html`
- `external/wpt/css/cssom-view/scrollTop-display-change.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-shadow-dom.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-element-types.html`
- `external/wpt/css/cssom-view/offsetParent_element_test.html`
- `external/wpt/css/cssom-view/getClientRects-zoom.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-scroll.html`
- `external/wpt/css/cssom-view/elementsFromPoint-table.html`
- `external/wpt/css/cssom-view/ttwf-js-cssomview-getclientrects-length.html`
- `external/wpt/css/cssom-view/scrolling-no-browsing-context.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-relative.html`
- `external/wpt/css/cssom-view/scroll-behavior-element.html`
- `external/wpt/css/cssom-view/elementScroll-002.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-root.html`
- `external/wpt/css/cssom-view/scrollIntoView-container.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-002.html`
- `external/wpt/css/cssom-view/mouseEvent-offsetXY-svg.html`
- `external/wpt/css/cssom-view/offsetTopLeft-leading-space-inline.html`
- `external/wpt/css/cssom-view/scroll-target-into-view-fragment-in-same-origin-subframe.html`
- `external/wpt/css/cssom-view/offsetParent-fixed.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-002.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline-offset.html`
- `external/wpt/css/cssom-view/elementFromPoint-parameters.html`
- `external/wpt/css/cssom-view/scrollingElement.html`
- `external/wpt/css/cssom-view/scroll-offsets-fractional-zoom.html`
- `external/wpt/css/cssom-view/offsetTopLeftInScrollableParent.html`
- `external/wpt/css/cssom-view/scrollParent.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-lifecycle.html`
- `external/wpt/css/cssom-view/elementsFromPoint-iframes.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-positions.html`
- `external/wpt/css/cssom-view/cssom-getClientRects.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-getBoxQuads-options.html`
- `external/wpt/css/cssom-view/historical.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/window-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/image-x-y-zoom.html`
- `external/wpt/css/cssom-view/mouseEvent.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-rtl.html`
- `external/wpt/css/cssom-view/scrollintoview-containingblock-chain.html`
- `external/wpt/css/cssom-view/scrollWidthHeight.xht`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-ltr.html`
- `external/wpt/css/cssom-view/interrupt-hidden-smooth-scroll.html`
- `external/wpt/css/cssom-view/elementFromPoint-003.html`
- `external/wpt/css/cssom-view/scrollintoview.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-flex-column-padding-001.html`
- `external/wpt/css/cssom-view/window-screen-width.html`
- `external/wpt/css/cssom-view/cssom-getClientRects-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-then-scrollBy.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-002.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-root.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode.html`
- `external/wpt/css/cssom-view/CaretPosition-001.html`
- `external/wpt/css/cssom-view/scrollParent-quirks-mode.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple-nested.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-container.html`
- `external/wpt/css/cssom-view/table-with-border-client-width-height.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-negative-margins.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-rtl.html`
- `external/wpt/css/cssom-view/getClientRects-inline-atomic-child.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-nested-offsetParents.html`
- `external/wpt/css/cssom-view/scrollintoview-zero-height-item.html`
- `external/wpt/css/cssom-view/scrollIntoView-fixed-outside-of-viewport.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-matches-value.html`
- `external/wpt/css/cssom-view/scrollTo-zoom.html`
- `external/wpt/css/cssom-view/element-scroll-promise-after-removal.html`
- `external/wpt/css/cssom-view/client-props-root.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/client-props-inline-list-item.html`
- `external/wpt/css/cssom-view/elementFromPoint-ellipsis-in-inline-box.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-cross-origin-path.https.html`
- `external/wpt/css/cssom-view/smooth-scroll-in-load-event.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollMargin.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertRectFromNode.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-001.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-after-hiding-iframe.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg-text.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-nested-scroller-partially-clipped-target.html`
- `external/wpt/css/cssom-view/checkVisibility.html`
- `external/wpt/css/cssom-view/Element-currentCSSZoom.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline-overflow-clip.html`
- `external/wpt/css/cssom-view/subpixel-sizes-and-offsets.tentative.html`
- `external/wpt/css/cssom-view/elementFromPoint-mixed-font-sizes.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-contain-layout.html`
- `external/wpt/css/cssom-view/scrollIntoView-shadow.html`
- `external/wpt/css/cssom-view/window-screen-height.html`
- `external/wpt/css/cssom-view/HTMLBody-ScrollArea_quirksmode.html`
- `external/wpt/css/cssom-view/HTMLImageElement-x-and-y-ignore-transforms.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-shadow-dom.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertQuadFromNode.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-rtl.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-display-contents.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-ltr.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-001.html`
- `external/wpt/css/cssom-view/scrolling-quirks-vs-nonquirks.html`
- `external/wpt/css/cssom-view/table-scroll-props.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-with-zoom.html`
- `external/wpt/css/cssom-view/resizeTo-negative.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scroll-clamp-after-transform-shrinks-overflow.html`
- `external/wpt/css/cssom-view/getClientRects-inline.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget-interop.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-001.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-ltr.html`
- `external/wpt/css/cssom-view/scrollLeft-of-scroller-with-wider-scrollbar.html`
- `external/wpt/css/cssom-view/scroll-zoom.html`
- `external/wpt/css/cssom-view/scroll-no-layout-box.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-003.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-table.html`
- `external/wpt/css/cssom-view/elementFromPoint-subpixel.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-ltr.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-002.html`
- `external/wpt/css/cssom-view/position-sticky-root-scroller-with-scroll-behavior.html`
- `external/wpt/css/cssom-view/overflow-hidden-smooth-scroll-crash.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-nested-text.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollPadding.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-margin-collapsing.html`
- `external/wpt/css/cssom-view/element-scroll-promises.html`
- `external/wpt/css/cssom-view/elementFromPoint-001.html`
- `external/wpt/css/cssom-view/elementsFromPoint-invalid-cases.html`
- `external/wpt/css/cssom-view/client-scroll-props-input.html`
- `external/wpt/css/cssom-view/scrollIntoView-inline-image.html`
- `external/wpt/css/cssom-view/range-client-rects-surrogate-indexing.html`
- `external/wpt/css/cssom-view/pt-to-px-width.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-002.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-001.html`
- `external/wpt/css/cssom-view/offsetParent-body-and-html.html`
- `external/wpt/css/cssom-view/dom-element-scroll.html`
- `external/wpt/css/cssom-view/window-screen-height-immutable.html`
- `external/wpt/css/cssom-view/scrollIntoView-align-scrollport-covering-child.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-rl-writing-mode.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-rtl.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-subpixel-position.tentative.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframes.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-nested.html`
- `external/wpt/css/cssom-view/elementFromPosition.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-text.html`
- `external/wpt/css/cssom-view/negativeMargins.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple.html`
- `external/wpt/css/cssom-view/table-border-collapse-client-width-height.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-visible-element.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-container.html`
- `external/wpt/css/cssom-view/scrollIntoView-root-overflow-clip.html`
- `external/wpt/css/cssom-view/scrollIntoView-should-treat-slot-as-scroll-container.html`
- `external/wpt/css/cssom-view/elementsFromPoint-shadowroot.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-shape.html`
- `external/wpt/css/cssom-view/inheritance.html`
- `external/wpt/css/cssom-view/scrollIntoView-stuck.tentative.html`
- `external/wpt/css/cssom-view/getClientRects-inline-with-block-child.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-001.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-transforms.html`
- `external/wpt/css/cssom-view/elementFromPoint-ua-shadowroot-crash.html`
- `external/wpt/css/cssom-view/window-screen-width-immutable.html`
- `external/wpt/css/cssom-view/devicePixelRatio-undisplayed-iframe.tentative.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline-002.html`
- `external/wpt/css/cssom-view/elementFromPoint-002.html`
- `external/wpt/css/cssom-view/MediaQueryListEvent.html`
- `external/wpt/css/cssom-view/offsetTopLeft-table-caption.html`
- `external/wpt/css/cssom-view/scrollTo-after-focusing-text-field.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-child-border-within-padding.tentative.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-newline.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-unrelated-gesture-scroll.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-002.html`
- `external/wpt/css/cssom-view/cssom-view-window-screen-interface.html`
- `external/wpt/css/cssom-view/table-border-separate-client-width-height.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-ltr.html`
- `external/wpt/css/cssom-view/client-props-root-display-none-crash.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-zoom.html`
- `external/wpt/css/cssom-view/scrollIntoView-smooth.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-001.html`
- `external/wpt/css/cssom-view/GetBoundingRect.html`
- `external/wpt/css/cssom-view/element-scroll-arguments.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode.html`
- `external/wpt/css/cssom-view/add-background-attachment-fixed-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/scroll-width-with-over-constrained-block-in-inline.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-same-origin-iframe.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframe-self-insertion-crash.html`
- `external/wpt/css/cssom-view/long_scroll_composited.html`
- `external/wpt/css/cssom-view/cssom-view-img-attributes-001.html`
- `external/wpt/css/cssom-view/elementFromPoint-list-001.html`
- `external/wpt/css/cssom-view/element-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/user-scroll-interrupts-smooth-scroll.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-not-scrollable-fractional-zoom.html`
- `external/wpt/css/cssom-view/scroll-back-to-initial-position.html`
- `external/wpt/css/cssom-view/Screen-pixelDepth-Screen-colorDepth001.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-box-with-large-border.html`
- `external/wpt/css/cssom-view/scroll-behavior-default-css.html`
- `external/wpt/css/cssom-view/elementFromPoint.html`
- `external/wpt/css/cssom-view/matchMedia-display-none-iframe.html`
- `external/wpt/css/cssom-view/screenLeftTop.html`
- `external/wpt/css/cssom-view/offsetTopLeft-trailing-space-inline.html`
- `external/wpt/css/cssom-view/client-props-zoom.html`
- `external/wpt/css/cssom-view/htmlelement-offset-width-001.html`
- `external/wpt/css/cssom-view/background-change-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/table-client-props.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-margin-y-axis.html`
- `external/wpt/css/css-scroll-snap/crashtests/br-as-overscroll-area.html`
- `external/wpt/css/css-scroll-snap/crashtests/fractional-covering-area-crash.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-root-002.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-align-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-align-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-block-inline-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-stop-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-block-inline-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-block-inline-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-block-inline-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-type-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-type-pair.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-stop-before.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-type-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-align-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-block-inline-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-block-inline-shorthand.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-block-inline-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-shorthand.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-shorthand.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-block-inline-shorthand.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-type-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-stop-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-stop-invalid.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-005.html`
- `external/wpt/css/css-scroll-snap/input/mouse-wheel.html`
- `external/wpt/css/css-scroll-snap/input/scroll-padding-paged.html`
- `external/wpt/css/css-scroll-snap/input/keyboard-snap-interruption.html`
- `external/wpt/css/css-scroll-snap/input/paged.html`
- `external/wpt/css/css-scroll-snap/input/keyboard.html`
- `external/wpt/css/css-scroll-snap/input/snap-area-overflow-boundary-viewport-covering.html`
- `external/wpt/css/css-scroll-snap/snap-fling-past-furthest-area.html`
- `external/wpt/css/css-scroll-snap/snap-into-covering-area.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-scroll-start.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-shadow-dom.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-root.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-scroll-snap.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-anchor-navigation.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-text-fragment-navigation.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-hash-fragment-navigation.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-rtl.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-display-toggled.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-scroll-start-root.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-nested-container.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/parsing/scroll-initial-target-computed.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/parsing/scroll-initial-target-valid.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/parsing/scroll-initial-target-invalid.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-aligns-with-snap-align.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-user-programmatic-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-span.tentative.html`
- `external/wpt/css/css-scroll-snap/single-axis-007.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-003.html`
- `external/wpt/css/css-scroll-snap/scroll-padding-focus.html`
- `external/wpt/css/css-scroll-snap/ignore-snap-points-orthogonal-to-snap-axis.html`
- `external/wpt/css/css-scroll-snap/snap-to-transformed-target.html`
- `external/wpt/css/css-scroll-snap/snap-inline-block.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-003.html`
- `external/wpt/css/css-scroll-snap/single-axis-003.html`
- `external/wpt/css/css-scroll-snap/scroll-target-snap-001.html`
- `external/wpt/css/css-scroll-snap/scroll-padding-and-margin.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-nested-snap-area-layout-changed.html`
- `external/wpt/css/css-scroll-snap/unreachable-snap-positions-002.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-002.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-both-pseudo.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/writing-mode-vertical-lr.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/initial-snap-matches-scroll.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/scroll-snap-initial-layout-000.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/writing-mode-vertical-rl.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/scroll-snap-writing-mode-000.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/writing-mode-horizontal-tb.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/direction-rtl.html`
- `external/wpt/css/css-scroll-snap/scroll-margin-overflow-ancestor.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/re-snap-per-axis-target.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/nested-supercedes-common-to-both-axes.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-focused-element.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-targeted-element-main-frame.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-focused-nested-containers.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/common-to-both-axes-supercedes-first-in-tree-order.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-common-to-both-axes.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-first-in-flat-tree-order.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/re-snap-focused-target-after-scrollBy.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-inner-target.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-targeted-element-positioned.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-snap-target-containing-focused-element.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-focused-element-scaled-ancestor.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-targeted-element-both-axes.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-targeted-element.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-first-in-tree-order.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-tree-order-over-geometric-containment.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/layout-follows-focused-targeted-block.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-to-focused.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/remove-current-target.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/adding-snap-area-while-snapped.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/snap-to-different-targets.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/changing-scroll-snap-align-nested.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/adding-only-snap-area.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/changing-scroll-snap-align.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/focus-element-no-snap.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-on-oveflow-hidden-container.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-equidistant-snap-positions.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/move-current-target.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/changing-scroll-snap-type-on-root-element.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/two-consecutive-resnaps-align-end.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-on-reconstructing-frame.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/changing-scroll-snap-type.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/instant-resnap-to-target.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-on-overflowing-snap-area.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/two-consecutive-resnaps.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/not-resnap-outside-proximity-threshold.html`
- `external/wpt/css/css-scroll-snap/snap-area-capturing-remove-scroll-container.html`
- `external/wpt/css/css-scroll-snap/scroll-target-padding-002.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-002.html`
- `external/wpt/css/css-scroll-snap/unrelated-gesture-scroll-during-snap.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-change.html`
- `external/wpt/css/css-scroll-snap/snap-to-combination-of-two-elements-1.html`
- `external/wpt/css/css-scroll-snap/snap-events/snap-events-with-pseudo-target.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/snapevents-at-document-bubble-to-window.html`
- `external/wpt/css/css-scroll-snap/snap-events/snap-events-with-disposed-pseudo-target.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-user-root-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-after-layout-change.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-programmatic-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-scroll-snap-type-change.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-user-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-interrupted-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-same-targets-after-layout-changed.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-with-proximity-strictness.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-programmatic-root-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-scrolling-non-snapping-axis.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/snap-events-with-shadow-dom.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-scroll.tentative.html?include=keyboard`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-root-scroll.tentative.html?include=wheel`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-scroll.tentative.html?include=scrollbar`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-programmatic-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-scroll.tentative.html?include=wheel`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-programmatic-root-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-root-scroll.tentative.html?include=touch`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-root-scroll.tentative.html?include=scrollbar`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-root-scroll.tentative.html?include=keyboard`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-scroll.tentative.html?include=touch`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-fast-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-after-layout-change.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-005.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-001.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-004.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-005.html`
- `external/wpt/css/css-scroll-snap/snapevent-constructor.html`
- `external/wpt/css/css-scroll-snap/overflowing-snap-areas.html`
- `external/wpt/css/css-scroll-snap/snap-at-user-scroll-end.html`
- `external/wpt/css/css-scroll-snap/large-scroll-margin-001.html`
- `external/wpt/css/css-scroll-snap/snap-area-clipped-by-ancestor.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-003.html`
- `external/wpt/css/css-scroll-snap/scroll-target-padding-001.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-001.html`
- `external/wpt/css/css-scroll-snap/smooth-anchor-scroll-in-snap-container.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-002.html`
- `external/wpt/css/css-scroll-snap/scroll-on-large-element-not-covering-snapport.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-margin-both.html`
- `external/wpt/css/css-scroll-snap/resnap-on-snap-alignment-change-smooth-advanced.html`
- `external/wpt/css/css-scroll-snap/scroll-margin-visibility-check.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-change.html`
- `external/wpt/css/css-scroll-snap/unreachable-snap-positions-003.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-004.html`
- `external/wpt/css/css-scroll-snap/resnap-on-snap-alignment-change-smooth-root.html`
- `external/wpt/css/css-scroll-snap/snap-fling-in-large-area.html`
- `external/wpt/css/css-scroll-snap/resnap-on-layout-is-immediate.html`
- `external/wpt/css/css-scroll-snap/single-axis-005.html`
- `external/wpt/css/css-scroll-snap/scroll-padding-percentage.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-x-axis.html`
- `external/wpt/css/css-scroll-snap/single-axis-010.html`
- `external/wpt/css/css-scroll-snap/scroll-padding.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-001.html`
- `external/wpt/css/css-scroll-snap/snap-after-style-change-respects-scroll-behavior.html`
- `external/wpt/css/css-scroll-snap/snap-to-empty-sized-element.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-002.html`
- `external/wpt/css/css-scroll-snap/overscroll-snap.html`
- `external/wpt/css/css-scroll-snap/unreachable-snap-positions-001.html`
- `external/wpt/css/css-scroll-snap/single-axis-008.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-002-nested.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-both.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-root-003.html`
- `external/wpt/css/css-scroll-snap/nested-scrollIntoView-snaps.html`
- `external/wpt/css/css-scroll-snap/single-axis-001.html`
- `external/wpt/css/css-scroll-snap/overflowing-snap-areas-nested.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-unreachable.html`
- `external/wpt/css/css-scroll-snap/scroll-margin-editable.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-y-axis.html`
- `external/wpt/css/css-scroll-snap/snap-to-zero-height-interior-area.html`
- `external/wpt/css/css-scroll-snap/snap-area-capturing-add-scroll-container.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-006.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-margin-x-axis.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-on-root-element.html`
- `external/wpt/css/css-scroll-snap/snap-intended-direction.html`
- `external/wpt/css/css-scroll-snap/single-axis-006.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-dynamic-crash.html`
- `external/wpt/css/css-scroll-snap/resnap-on-snap-alignment-change-smooth.html`
- `external/wpt/css/css-scroll-snap/no-snap-position.html`
- `external/wpt/css/css-scroll-snap/unreachable-snap-positions-004.html`
- `external/wpt/css/css-scroll-snap/multicol-001.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-001.html`
- `external/wpt/css/css-scroll-snap/multicol-003.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-root-001.html`
- `external/wpt/css/css-scroll-snap/capturing-snap-positions.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-006.html`
- `external/wpt/css/css-scroll-snap/scroll-target-padding-003.html`
- `external/wpt/css/css-scroll-snap/scroll-margin.html`
- `external/wpt/css/css-scroll-snap/single-axis-004.html`
- `external/wpt/css/css-scroll-snap/snap-to-combination-of-two-elements-2.html`
- `external/wpt/css/css-scroll-snap/resnap-on-snap-alignment-change.html`
- `external/wpt/css/css-scroll-snap/scrollTo-scrollBy-snaps.html`
- `external/wpt/css/css-scroll-snap/resnap-on-layout-smooth-is-immediate.html`
- `external/wpt/css/css-scroll-snap/multicol-002.html`
- `external/wpt/css/css-scroll-snap/snap-on-focus.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-006.html`
- `external/wpt/css/css-scroll-snap/scroll-target-snap-003.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-004.html`
- `external/wpt/css/css-scroll-snap/single-axis-011.html`
- `external/wpt/css/css-scroll-snap/single-axis-009.html`
- `external/wpt/css/css-scroll-snap/selection-target.html`
- `external/wpt/css/css-scroll-snap/inheritance.html`
- `external/wpt/css/css-scroll-snap/scroll-target-snap-002.html`
- `external/wpt/css/css-scroll-snap/snap-to-column-scroll-origin.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-007.html`
- `external/wpt/css/css-scroll-snap/scroll-margin-focus.html`
- `external/wpt/css/css-scroll-snap/single-axis-002.html`
- `fast/scroll-behavior/scroll-iframe-into-view-twice.html`
- `fast/scroll-behavior/parse-scroll-behavior.html`
- `fast/scroll-behavior/smooth-scroll/ongoing-smooth-scroll-anchors.html`
- `fast/scroll-behavior/smooth-scroll/scroll-during-selection.html`
- `fast/scroll-behavior/smooth-scroll/ongoing-smooth-scroll-vertical-rl-anchors.html`
- `fast/scroll-behavior/smooth-scroll/clamp-scroll-offset-if-size-changes-during-animation.html`
- `fast/scroll-behavior/smooth-scroll/track-scroll.html`
- `fast/scroll-behavior/smooth-scroll/keyboard-scroll.html`
- `fast/scroll-behavior/smooth-scroll/mousewheel-scroll.html`
- `fast/scroll-behavior/overflow-hidden-scrollTo.html`
- `fast/scroll-behavior/subframe-element-scrollBy.html`
- `fast/scroll-behavior/overflow-scroll-loses-composited-scrolling.html`
- `fast/scroll-behavior/main-frame-scroll-in-standards-mode.html`
- `fast/scroll-behavior/scroll-into-view-sticky.html`
- `fast/scroll-behavior/main-frame-scrollLeft.html`
- `fast/scroll-behavior/overscroll-behavior.html`
- `fast/scroll-behavior/main-frame-scrollTop.html`
- `fast/scroll-behavior/main-frame-element-scroll.html`
- `fast/scroll-behavior/subframe-scroll.html`
- `fast/scroll-behavior/overflow-scroll-scrollTo.html`
- `fast/scroll-behavior/subframe-scrollTop.html`
- `fast/scroll-behavior/overflow-hidden-scrollTop.html`
- `fast/scroll-behavior/overflow-scroll-scrollLeft.html`
- `fast/scroll-behavior/overflow-hidden-scrollLeft.html`
- `fast/scroll-behavior/main-frame-scrollBy.html`
- `fast/scroll-behavior/subframe-scrollBy.html`
- `fast/scroll-behavior/smooth-scroll-overflow-hidden.html`
- `fast/scroll-behavior/middleclick-autoscroll-use-count.html`
- `fast/scroll-behavior/overflow-hidden-scroll.html`
- `fast/scroll-behavior/subframe-scrollTo.html`
- `fast/scroll-behavior/scroll-element-without-overflow.html`
- `fast/scroll-behavior/overflow-hidden-scrollBy.html`
- `fast/scroll-behavior/subframe-scrollLeft.html`
- `fast/scroll-behavior/scroll-padding-page-scrolling.html`
- `fast/scroll-behavior/main-frame-element-scrollBy.html`
- `fast/scroll-behavior/bordered-container-child-scroll.html`
- `fast/scroll-behavior/overflow-scroll-animates.html`
- `fast/scroll-behavior/middleclick-autoscroll-nested-elements.html`
- `fast/scroll-behavior/overflow-scroll-root-frame-animates.html`
- `fast/scroll-behavior/overflow-scroll-with-local-background-and-text.html`
- `fast/scroll-behavior/overflow-scroll-scroll.html`
- `fast/scroll-behavior/main-frame-pinch-scrolls-layout-viewport.html`
- `fast/scroll-behavior/no-erroneous-auto-scroll-pinch-zoom.html`
- `fast/scroll-behavior/main-frame-scrollTo.html`
- `fast/scroll-behavior/subframe-element-scroll.html`
- `fast/scroll-behavior/main-frame-scroll.html`
- `fast/scroll-behavior/overflow-scroll-scrollTop.html`
- `fast/scroll-behavior/main-frame-element-scrollTo.html`
- `fast/scroll-behavior/main-frame-scroll-in-quirks-mode.html`
- `fast/scroll-behavior/scroll-into-view-scrolls-viewport.html`
- `fast/scroll-behavior/overflow-scroll-scrollBy.html`
- `fast/scroll-behavior/subframe-element-scrollTo.html`

</details>

### Regressions: Passed

All 544 tests ran as expected.

Ran 2026-12-26 22:32 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

545 tests: 542 passed, 1 skipped, 2 expected failures.

#### Didn't pass or didn't run

- `external/wpt/css/cssom-view/scrollIntoView-fixed.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] [Box B] scrollIntoView from unscrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 100 +/- 20 but got 0
  [FAIL] [Box D] scrollIntoView from scrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 740 +/- 20 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-scroll-snap/snap-events/snap-events-with-nested-pseudo-target.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] snapTarget for scrollsnapchange is the originating element when a snap area belongs to a nested pseudo-element
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;bubbles&#39;)&quot;
  [FAIL] snapTarget for scrollsnapchanging is the originating element when a snap area belongs to a nested pseudo-element
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of null (reading &#39;bubbles&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/1289222 external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html [ Skip Timeout ]`)

<details markdown="1"><summary>542 passed</summary>

- `external/wpt/css/cssom-view/scrollIntoView-scrollPadding.html`
- `external/wpt/css/cssom-view/elementsFromPoint-iframes.html`
- `external/wpt/css/cssom-view/htmlelement-offset-width-001.html`
- `external/wpt/css/cssom-view/image-x-y-zoom.html`
- `external/wpt/css/cssom-view/cssom-getClientRects-002.html`
- `external/wpt/css/cssom-view/elementsFromPoint-table.html`
- `external/wpt/css/cssom-view/cssom-view-img-attributes-001.html`
- `external/wpt/css/cssom-view/table-client-props.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-box-with-large-border.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollMargin.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-partially-visible.html`
- `external/wpt/css/cssom-view/elementFromPoint-001.html`
- `external/wpt/css/cssom-view/client-scroll-props-input.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode.html`
- `external/wpt/css/cssom-view/getClientRects-inline-atomic-child.html`
- `external/wpt/css/cssom-view/smooth-scroll-nonstop.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-nested-text.html`
- `external/wpt/css/cssom-view/client-props-root.html`
- `external/wpt/css/cssom-view/pt-to-px-width.html`
- `external/wpt/css/cssom-view/screen-detached-frame.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scrollIntoView-root-overflow-clip.html`
- `external/wpt/css/cssom-view/elementFromPoint-list-001.html`
- `external/wpt/css/cssom-view/scrollTo-after-focusing-text-field.html`
- `external/wpt/css/cssom-view/matchMedia-display-none-iframe.html`
- `external/wpt/css/cssom-view/offsetTopLeft-leading-space-inline.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-handleEvent.html`
- `external/wpt/css/cssom-view/elementFromPoint-visibility-hidden-resizer.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-computed.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-valid.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-invalid.html`
- `external/wpt/css/cssom-view/scroll-back-to-initial-position.html`
- `external/wpt/css/cssom-view/Element-currentCSSZoom.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-subpixel-position.tentative.html`
- `external/wpt/css/cssom-view/elementFromPoint-mixed-font-sizes.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-connected-callback.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-shadow-dom.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-container.html`
- `external/wpt/css/cssom-view/elementFromPoint-dynamic-anon-box.html`
- `external/wpt/css/cssom-view/client-props-inline-list-item.html`
- `external/wpt/css/cssom-view/scrollIntoView-container.html`
- `external/wpt/css/cssom-view/DOMRectList.html`
- `external/wpt/css/cssom-view/scroll-clamp-after-transform-shrinks-overflow.html`
- `external/wpt/css/cssom-view/scroll-position-root-child-ib-split-insertion.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-not-scrollable-fractional-zoom.html`
- `external/wpt/css/cssom-view/background-change-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-ltr.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-unrelated-gesture-scroll.html`
- `external/wpt/css/cssom-view/matchMedia.html`
- `external/wpt/css/cssom-view/client-props-zoom.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline-offsetParent.html`
- `external/wpt/css/cssom-view/scrollIntoView-stuck.tentative.html`
- `external/wpt/css/cssom-view/window-scroll-promises.html`
- `external/wpt/css/cssom-view/getClientRects-inline.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-negative-margins.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-nested.html`
- `external/wpt/css/cssom-view/subpixel-sizes-and-offsets.tentative.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-svg.html`
- `external/wpt/css/cssom-view/scrollLeftTop.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-001.html`
- `external/wpt/css/cssom-view/offsetTopLeftInScrollableParent.html`
- `external/wpt/css/cssom-view/dom-element-scroll.html`
- `external/wpt/css/cssom-view/getClientRects-inline-with-block-child.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-document-domain.html`
- `external/wpt/css/cssom-view/elementsFromPoint-simple.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-rtl.html`
- `external/wpt/css/cssom-view/window-scroll-arguments.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-cross-origin-path.https.html`
- `external/wpt/css/cssom-view/scrollIntoView-smooth.html`
- `external/wpt/css/cssom-view/elementFromPoint-ellipsis-in-inline-box.html`
- `external/wpt/css/cssom-view/element-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-window.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-getBoxQuads-options.html`
- `external/wpt/css/cssom-view/ttwf-js-cssomview-getclientrects-length.html`
- `external/wpt/css/cssom-view/elementFromPoint-002.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-align-scrollport-covering-child.html`
- `external/wpt/css/cssom-view/scrollLeft-of-scroller-with-wider-scrollbar.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-scroll.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-002.html`
- `external/wpt/css/cssom-view/elementsFromPoint-invalid-cases.html`
- `external/wpt/css/cssom-view/range-client-rects-surrogate-indexing.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertRectFromNode.html`
- `external/wpt/css/cssom-view/scroll-zoom.html`
- `external/wpt/css/cssom-view/elementFromPosition.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-element-types.html`
- `external/wpt/css/cssom-view/scroll-offsets-fractional-zoom.html`
- `external/wpt/css/cssom-view/negativeMargins.html`
- `external/wpt/css/cssom-view/offsetParent_element_test.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-rl-writing-mode.html`
- `external/wpt/css/cssom-view/elementScroll-002.html`
- `external/wpt/css/cssom-view/mouseEvent.html`
- `external/wpt/css/cssom-view/scroll-width-with-over-constrained-block-in-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-nested-scroller-partially-clipped-target.html`
- `external/wpt/css/cssom-view/scrollIntoView-inline-image.html`
- `external/wpt/css/cssom-view/screenLeftTop.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-transforms.html`
- `external/wpt/css/cssom-view/overflow-hidden-smooth-scroll-crash.html`
- `external/wpt/css/cssom-view/elementFromPoint-parameters.html`
- `external/wpt/css/cssom-view/scroll-behavior-element.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-child-border-within-padding.tentative.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertQuadFromNode.html`
- `external/wpt/css/cssom-view/window-scrollBy-display-change.html`
- `external/wpt/css/cssom-view/scrollTop-display-change.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-fragmentation.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-shadow-dom.html`
- `external/wpt/css/cssom-view/scrollintoview-containingblock-chain.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-001.html`
- `external/wpt/css/cssom-view/scroll-behavior-default-css.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframes.html`
- `external/wpt/css/cssom-view/cssom-view-window-screen-interface.html`
- `external/wpt/css/cssom-view/client-props-input.html`
- `external/wpt/css/cssom-view/scrollParent-shadow-tree.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-root.html`
- `external/wpt/css/cssom-view/scrolling-no-browsing-context.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-relative.html`
- `external/wpt/css/cssom-view/scrollWidthHeight.xht`
- `external/wpt/css/cssom-view/scrollIntoView-shadow.html`
- `external/wpt/css/cssom-view/scrollintoview.html`
- `external/wpt/css/cssom-view/table-border-collapse-client-width-height.html`
- `external/wpt/css/cssom-view/focused-text-field-resize-does-not-scroll-viewport.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-positions.html`
- `external/wpt/css/cssom-view/MediaQueryListEvent.html`
- `external/wpt/css/cssom-view/scrollIntoView-should-treat-slot-as-scroll-container.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-ltr.html`
- `external/wpt/css/cssom-view/user-scroll-interrupts-smooth-scroll.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-001.html`
- `external/wpt/css/cssom-view/position-sticky-root-scroller-with-scroll-behavior.html`
- `external/wpt/css/cssom-view/element-scroll-promise-after-removal.html`
- `external/wpt/css/cssom-view/elementsFromPoint-shadowroot.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-window.html`
- `external/wpt/css/cssom-view/add-background-attachment-fixed-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-vertical-rl.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-ltr.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-ltr.html`
- `external/wpt/css/cssom-view/detached-element-geometry.window.html`
- `external/wpt/css/cssom-view/idlharness.html`
- `external/wpt/css/cssom-view/scrollParent-quirks-mode.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-rtl.html`
- `external/wpt/css/cssom-view/interrupt-hidden-smooth-scroll.html`
- `external/wpt/css/cssom-view/table-offset-props.html`
- `external/wpt/css/cssom-view/GetBoundingRect.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-rtl.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-ltr.html`
- `external/wpt/css/cssom-view/cssom-getClientRects.html`
- `external/wpt/css/cssom-view/offsetTopLeft-table-caption.html`
- `external/wpt/css/cssom-view/outer-svg.html`
- `external/wpt/css/cssom-view/elementFromPoint-003.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scrollingElement.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-contain-layout.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-root.html`
- `external/wpt/css/cssom-view/scrollIntoView-then-scrollBy.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframe-self-insertion-crash.html`
- `external/wpt/css/cssom-view/table-scroll-props.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-002.html`
- `external/wpt/css/cssom-view/smooth-scroll-in-load-event.html`
- `external/wpt/css/cssom-view/devicePixelRatio-undisplayed-iframe.tentative.html`
- `external/wpt/css/cssom-view/inheritance.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-content-visibility-hidden.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-with-zoom.html`
- `external/wpt/css/cssom-view/elementsFromPoint.html`
- `external/wpt/css/cssom-view/scrollintoview-zero-height-item.html`
- `external/wpt/css/cssom-view/scrollParent.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-matches-value.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg-text.html`
- `external/wpt/css/cssom-view/elementFromPoint-ua-shadowroot-crash.html`
- `external/wpt/css/cssom-view/offsetParent-fixed.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-002.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline-offset.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-001.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-lifecycle.html`
- `external/wpt/css/cssom-view/offsetTopLeft-border-box.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-text.html`
- `external/wpt/css/cssom-view/mouseEvent-offsetXY-svg.html`
- `external/wpt/css/cssom-view/scrollTo-zoom.html`
- `external/wpt/css/cssom-view/client-props-root-display-none-crash.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-003.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-rtl.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-shy.html`
- `external/wpt/css/cssom-view/resizeTo-negative.html`
- `external/wpt/css/cssom-view/getClientRects-inline-inline-child.html`
- `external/wpt/css/cssom-view/offsetParent-body-and-html.html`
- `external/wpt/css/cssom-view/scrolling-quirks-vs-nonquirks.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget-interop.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-visible-element.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-after-hiding-iframe.html`
- `external/wpt/css/cssom-view/element-scroll-promises.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-display-contents.html`
- `external/wpt/css/cssom-view/HTMLBody-ScrollArea_quirksmode.html`
- `external/wpt/css/cssom-view/table-border-separate-client-width-height.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-fixed-outside-of-viewport.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-removeListener.html`
- `external/wpt/css/cssom-view/HTMLImageElement-x-and-y-ignore-transforms.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-smooth-fragment-scroll.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple-nested.html`
- `external/wpt/css/cssom-view/scroll-behavior-scrollintoview-nested.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-self-painting.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-001.html`
- `external/wpt/css/cssom-view/element-scroll-arguments.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-table.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-rtl.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-newline.html`
- `external/wpt/css/cssom-view/elementFromPoint.html`
- `external/wpt/css/cssom-view/window-screen-width-immutable.html`
- `external/wpt/css/cssom-view/Screen-pixelDepth-Screen-colorDepth001.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-flex-column-padding-001.html`
- `external/wpt/css/cssom-view/window-screen-height-immutable.html`
- `external/wpt/css/cssom-view/offsetTopLeft-trailing-space-inline.html`
- `external/wpt/css/cssom-view/elementScroll.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-002.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-rtl-ligature-split.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-margin-collapsing.html`
- `external/wpt/css/cssom-view/window-screen-height.html`
- `external/wpt/css/cssom-view/table-with-border-client-width-height.html`
- `external/wpt/css/cssom-view/offsetParent-block-in-inline.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-zoom.html`
- `external/wpt/css/cssom-view/scroll-target-into-view-fragment-in-same-origin-subframe.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline-overflow-clip.html`
- `external/wpt/css/cssom-view/scroll-no-layout-box.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-container.html`
- `external/wpt/css/cssom-view/elementFromPoint-subpixel.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-shape.html`
- `external/wpt/css/cssom-view/checkVisibility.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-nested-offsetParents.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertPointFromNode.html`
- `external/wpt/css/cssom-view/long_scroll_composited.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-ltr.html`
- `external/wpt/css/cssom-view/window-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline.html`
- `external/wpt/css/cssom-view/CaretPosition-001.html`
- `external/wpt/css/cssom-view/getClientRects-zoom.html`
- `external/wpt/css/cssom-view/historical.html`
- `external/wpt/css/cssom-view/window-screen-width.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-rtl.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-after-matches-read.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-oversized-element.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-same-origin-iframe.html`
- `external/wpt/css/cssom-view/scrollWidthHeightWhenNotScrollable.xht`
- `external/wpt/css/cssom-view/visual-scrollIntoView-003.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-both.html`
- `external/wpt/css/css-scroll-snap/capturing-snap-positions.html`
- `external/wpt/css/css-scroll-snap/crashtests/fractional-covering-area-crash.html`
- `external/wpt/css/css-scroll-snap/crashtests/br-as-overscroll-area.html`
- `external/wpt/css/css-scroll-snap/single-axis-009.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-003.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-root-001.html`
- `external/wpt/css/css-scroll-snap/multicol-002.html`
- `external/wpt/css/css-scroll-snap/single-axis-008.html`
- `external/wpt/css/css-scroll-snap/snap-inline-block.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-004.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-change.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/parsing/scroll-initial-target-computed.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/parsing/scroll-initial-target-valid.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/parsing/scroll-initial-target-invalid.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-rtl.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-aligns-with-snap-align.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-span.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-nested-container.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-scroll-start-root.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-shadow-dom.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-user-programmatic-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-scroll-start.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-hash-fragment-navigation.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-root.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-scroll-snap.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-display-toggled.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-anchor-navigation.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-initial-target/scroll-initial-target-with-text-fragment-navigation.tentative.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-007.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-004.html`
- `external/wpt/css/css-scroll-snap/scroll-target-padding-002.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-change.html`
- `external/wpt/css/css-scroll-snap/input/keyboard.html`
- `external/wpt/css/css-scroll-snap/input/paged.html`
- `external/wpt/css/css-scroll-snap/input/scroll-padding-paged.html`
- `external/wpt/css/css-scroll-snap/input/snap-area-overflow-boundary-viewport-covering.html`
- `external/wpt/css/css-scroll-snap/input/mouse-wheel.html`
- `external/wpt/css/css-scroll-snap/input/keyboard-snap-interruption.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/scroll-snap-initial-layout-000.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/writing-mode-vertical-lr.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/writing-mode-vertical-rl.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/scroll-snap-writing-mode-000.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/initial-snap-matches-scroll.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/writing-mode-horizontal-tb.html`
- `external/wpt/css/css-scroll-snap/snap-after-initial-layout/direction-rtl.html`
- `external/wpt/css/css-scroll-snap/scroll-target-snap-003.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-stop-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-type-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-align-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-align-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-align-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-shorthand.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-type-pair.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-block-inline-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-stop-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-block-inline-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-block-inline-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-type-valid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-block-inline-shorthand.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-block-inline-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-type-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-stop-before.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-shorthand.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-padding-block-inline-invalid.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-block-inline-shorthand.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-snap-stop-computed.html`
- `external/wpt/css/css-scroll-snap/parsing/scroll-margin-block-inline-computed.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-on-reconstructing-frame.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-focused-nested-containers.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-targeted-element-both-axes.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-inner-target.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/common-to-both-axes-supercedes-first-in-tree-order.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-focused-element-scaled-ancestor.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/re-snap-focused-target-after-scrollBy.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-snap-target-containing-focused-element.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-tree-order-over-geometric-containment.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/nested-supercedes-common-to-both-axes.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-targeted-element-positioned.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-targeted-element-main-frame.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-targeted-element.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-first-in-tree-order.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/re-snap-per-axis-target.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-first-in-flat-tree-order.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-focused-element.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/multiple-aligned-targets/prefer-common-to-both-axes.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/changing-scroll-snap-align-nested.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/changing-scroll-snap-type.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/instant-resnap-to-target.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-to-focused.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/changing-scroll-snap-type-on-root-element.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/remove-current-target.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/adding-only-snap-area.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/two-consecutive-resnaps.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/move-current-target.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/adding-snap-area-while-snapped.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/two-consecutive-resnaps-align-end.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/not-resnap-outside-proximity-threshold.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-on-oveflow-hidden-container.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-on-overflowing-snap-area.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/snap-to-different-targets.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/changing-scroll-snap-align.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/resnap-equidistant-snap-positions.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/focus-element-no-snap.html`
- `external/wpt/css/css-scroll-snap/snap-after-relayout/layout-follows-focused-targeted-block.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-interrupted-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-scroll-snap-type-change.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-user-root-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-user-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-with-proximity-strictness.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-after-layout-change.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-programmatic-root-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-same-targets-after-layout-changed.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-scrolling-non-snapping-axis.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchange/scrollsnapchange-on-programmatic-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-root-scroll.tentative.html?include=wheel`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-after-layout-change.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-scroll.tentative.html?include=wheel`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-root-scroll.tentative.html?include=keyboard`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-programmatic-root-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-scroll.tentative.html?include=keyboard`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-scroll.tentative.html?include=touch`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-root-scroll.tentative.html?include=touch`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-programmatic-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-fast-scroll.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-scroll.tentative.html?include=scrollbar`
- `external/wpt/css/css-scroll-snap/snap-events/scrollsnapchanging/scrollsnapchanging-on-user-root-scroll.tentative.html?include=scrollbar`
- `external/wpt/css/css-scroll-snap/snap-events/snap-events-with-disposed-pseudo-target.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/snap-events-with-shadow-dom.html`
- `external/wpt/css/css-scroll-snap/snap-events/snap-events-with-pseudo-target.tentative.html`
- `external/wpt/css/css-scroll-snap/snap-events/snapevents-at-document-bubble-to-window.html`
- `external/wpt/css/css-scroll-snap/single-axis-011.html`
- `external/wpt/css/css-scroll-snap/snap-area-clipped-by-ancestor.html`
- `external/wpt/css/css-scroll-snap/scroll-target-snap-002.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-005.html`
- `external/wpt/css/css-scroll-snap/resnap-on-snap-alignment-change-smooth-root.html`
- `external/wpt/css/css-scroll-snap/scroll-margin.html`
- `external/wpt/css/css-scroll-snap/snap-to-combination-of-two-elements-1.html`
- `external/wpt/css/css-scroll-snap/snap-to-zero-height-interior-area.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-root-002.html`
- `external/wpt/css/css-scroll-snap/scroll-margin-focus.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-x-axis.html`
- `external/wpt/css/css-scroll-snap/resnap-on-layout-smooth-is-immediate.html`
- `external/wpt/css/css-scroll-snap/smooth-anchor-scroll-in-snap-container.html`
- `external/wpt/css/css-scroll-snap/multicol-003.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-005.html`
- `external/wpt/css/css-scroll-snap/snap-area-capturing-add-scroll-container.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-002.html`
- `external/wpt/css/css-scroll-snap/unreachable-snap-positions-003.html`
- `external/wpt/css/css-scroll-snap/single-axis-001.html`
- `external/wpt/css/css-scroll-snap/resnap-on-layout-is-immediate.html`
- `external/wpt/css/css-scroll-snap/single-axis-006.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-001.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-margin-y-axis.html`
- `external/wpt/css/css-scroll-snap/snapevent-constructor.html`
- `external/wpt/css/css-scroll-snap/unreachable-snap-positions-004.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-001.html`
- `external/wpt/css/css-scroll-snap/overflowing-snap-areas.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type.html`
- `external/wpt/css/css-scroll-snap/snap-on-focus.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-unreachable.html`
- `external/wpt/css/css-scroll-snap/selection-target.html`
- `external/wpt/css/css-scroll-snap/scroll-padding-percentage.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-005.html`
- `external/wpt/css/css-scroll-snap/overscroll-snap.html`
- `external/wpt/css/css-scroll-snap/inheritance.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-y-axis.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-margin-x-axis.html`
- `external/wpt/css/css-scroll-snap/scroll-on-large-element-not-covering-snapport.html`
- `external/wpt/css/css-scroll-snap/multicol-001.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-both-pseudo.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-002.html`
- `external/wpt/css/css-scroll-snap/overflowing-snap-areas-nested.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-nested-snap-area-layout-changed.html`
- `external/wpt/css/css-scroll-snap/snap-to-empty-sized-element.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-001.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-dynamic-crash.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-003.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-001.html`
- `external/wpt/css/css-scroll-snap/unreachable-snap-positions-001.html`
- `external/wpt/css/css-scroll-snap/single-axis-002.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-002.html`
- `external/wpt/css/css-scroll-snap/scroll-padding-and-margin.html`
- `external/wpt/css/css-scroll-snap/single-axis-010.html`
- `external/wpt/css/css-scroll-snap/unreachable-snap-positions-002.html`
- `external/wpt/css/css-scroll-snap/snap-fling-in-large-area.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-006.html`
- `external/wpt/css/css-scroll-snap/scroll-target-snap-001.html`
- `external/wpt/css/css-scroll-snap/snap-fling-past-furthest-area.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-006.html`
- `external/wpt/css/css-scroll-snap/scroll-margin-visibility-check.html`
- `external/wpt/css/css-scroll-snap/snap-to-combination-of-two-elements-2.html`
- `external/wpt/css/css-scroll-snap/snap-intended-direction.html`
- `external/wpt/css/css-scroll-snap/snap-after-style-change-respects-scroll-behavior.html`
- `external/wpt/css/css-scroll-snap/resnap-on-snap-alignment-change-smooth.html`
- `external/wpt/css/css-scroll-snap/snap-to-visible-areas-margin-both.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-006.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-root-003.html`
- `external/wpt/css/css-scroll-snap/large-scroll-margin-001.html`
- `external/wpt/css/css-scroll-snap/nested-scrollIntoView-snaps.html`
- `external/wpt/css/css-scroll-snap/single-axis-005.html`
- `external/wpt/css/css-scroll-snap/scroll-margin-overflow-ancestor.html`
- `external/wpt/css/css-scroll-snap/unrelated-gesture-scroll-during-snap.html`
- `external/wpt/css/css-scroll-snap/single-axis-004.html`
- `external/wpt/css/css-scroll-snap/scroll-target-padding-003.html`
- `external/wpt/css/css-scroll-snap/snap-to-transformed-target.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-on-root-element.html`
- `external/wpt/css/css-scroll-snap/resnap-on-snap-alignment-change-smooth-advanced.html`
- `external/wpt/css/css-scroll-snap/scroll-margin-editable.html`
- `external/wpt/css/css-scroll-snap/resnap-on-snap-alignment-change.html`
- `external/wpt/css/css-scroll-snap/scroll-padding.html`
- `external/wpt/css/css-scroll-snap/scroll-target-padding-001.html`
- `external/wpt/css/css-scroll-snap/snap-at-user-scroll-end.html`
- `external/wpt/css/css-scroll-snap/ignore-snap-points-orthogonal-to-snap-axis.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-stop-002-nested.html`
- `external/wpt/css/css-scroll-snap/single-axis-003.html`
- `external/wpt/css/css-scroll-snap/scroll-snap-type-pair-003.html`
- `external/wpt/css/css-scroll-snap/single-axis-007.html`
- `external/wpt/css/css-scroll-snap/scroll-target-margin-004.html`
- `external/wpt/css/css-scroll-snap/snap-area-capturing-remove-scroll-container.html`
- `external/wpt/css/css-scroll-snap/snap-to-column-scroll-origin.html`
- `external/wpt/css/css-scroll-snap/scroll-target-align-002.html`
- `external/wpt/css/css-scroll-snap/snap-into-covering-area.html`
- `external/wpt/css/css-scroll-snap/scroll-padding-focus.html`
- `external/wpt/css/css-scroll-snap/no-snap-position.html`
- `external/wpt/css/css-scroll-snap/scrollTo-scrollBy-snaps.html`
- `fast/scroll-behavior/bordered-container-child-scroll.html`
- `fast/scroll-behavior/overflow-scroll-root-frame-animates.html`
- `fast/scroll-behavior/smooth-scroll-overflow-hidden.html`
- `fast/scroll-behavior/overflow-scroll-scrollLeft.html`
- `fast/scroll-behavior/overflow-scroll-animates.html`
- `fast/scroll-behavior/main-frame-scrollTo.html`
- `fast/scroll-behavior/overflow-hidden-scrollTo.html`
- `fast/scroll-behavior/smooth-scroll/ongoing-smooth-scroll-vertical-rl-anchors.html`
- `fast/scroll-behavior/smooth-scroll/keyboard-scroll.html`
- `fast/scroll-behavior/smooth-scroll/track-scroll.html`
- `fast/scroll-behavior/smooth-scroll/clamp-scroll-offset-if-size-changes-during-animation.html`
- `fast/scroll-behavior/smooth-scroll/mousewheel-scroll.html`
- `fast/scroll-behavior/smooth-scroll/scroll-during-selection.html`
- `fast/scroll-behavior/smooth-scroll/ongoing-smooth-scroll-anchors.html`
- `fast/scroll-behavior/main-frame-scroll.html`
- `fast/scroll-behavior/overscroll-behavior.html`
- `fast/scroll-behavior/subframe-element-scroll.html`
- `fast/scroll-behavior/overflow-scroll-scrollTo.html`
- `fast/scroll-behavior/overflow-hidden-scrollLeft.html`
- `fast/scroll-behavior/subframe-scrollTop.html`
- `fast/scroll-behavior/subframe-element-scrollBy.html`
- `fast/scroll-behavior/subframe-scrollLeft.html`
- `fast/scroll-behavior/scroll-padding-page-scrolling.html`
- `fast/scroll-behavior/no-erroneous-auto-scroll-pinch-zoom.html`
- `fast/scroll-behavior/middleclick-autoscroll-nested-elements.html`
- `fast/scroll-behavior/parse-scroll-behavior.html`
- `fast/scroll-behavior/main-frame-scrollLeft.html`
- `fast/scroll-behavior/scroll-iframe-into-view-twice.html`
- `fast/scroll-behavior/overflow-scroll-with-local-background-and-text.html`
- `fast/scroll-behavior/subframe-element-scrollTo.html`
- `fast/scroll-behavior/main-frame-scroll-in-quirks-mode.html`
- `fast/scroll-behavior/overflow-scroll-scrollBy.html`
- `fast/scroll-behavior/overflow-scroll-scroll.html`
- `fast/scroll-behavior/subframe-scrollBy.html`
- `fast/scroll-behavior/main-frame-scroll-in-standards-mode.html`
- `fast/scroll-behavior/scroll-into-view-scrolls-viewport.html`
- `fast/scroll-behavior/main-frame-scrollBy.html`
- `fast/scroll-behavior/scroll-element-without-overflow.html`
- `fast/scroll-behavior/overflow-hidden-scroll.html`
- `fast/scroll-behavior/main-frame-element-scroll.html`
- `fast/scroll-behavior/overflow-hidden-scrollBy.html`
- `fast/scroll-behavior/overflow-hidden-scrollTop.html`
- `fast/scroll-behavior/middleclick-autoscroll-use-count.html`
- `fast/scroll-behavior/main-frame-scrollTop.html`
- `fast/scroll-behavior/subframe-scrollTo.html`
- `fast/scroll-behavior/overflow-scroll-loses-composited-scrolling.html`
- `fast/scroll-behavior/overflow-scroll-scrollTop.html`
- `fast/scroll-behavior/main-frame-element-scrollBy.html`
- `fast/scroll-behavior/main-frame-pinch-scrolls-layout-viewport.html`
- `fast/scroll-behavior/subframe-scroll.html`
- `fast/scroll-behavior/main-frame-element-scrollTo.html`
- `fast/scroll-behavior/scroll-into-view-sticky.html`

</details>

### Security review: Passed

- Parsing uses the existing css_parsing_utils consumers (idents, dashed idents, comma lists, ConsumeNameScope), no hand-written bounds-sensitive parsing.
- Computed and serialized lists index Vectors with modulo of a non-empty size, and the serializer bails out when list lengths differ.
- No IPC, nothing cross-origin: candidates are only the scrollable areas of the source's own frame.
- Candidates are copied into a `HeapVector<Member<>>` before any scroll and each is re-checked (layout box, synced element, computed style) before use.
- Scrolling a target enqueues scroll events but runs no script synchronously; a static AutoReset guard prevents recursion.
- Float math is clamped; no integer arithmetic on untrusted values.
- Independent review (update to ac5984b): ok.
- Scroll Synchronization only scrolls scroll containers in the same document, tree scope and sync scope as the box that scrolled; it runs no script, can't reach across frames or origins, and a global synchronizing flag stops recursion.
- The review found no memory-safety problem, limited the joining step to once per rendering update so a page can't hang the renderer in the lifecycle loop, and made pages that don't use scroll-sync skip it entirely.
- The worst a hostile page can do is slow its own frames, for example with very many scrollers in one group.

Ran 2026-12-26 22:32 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 4 tests ran as expected, 2 didn't: New failures: wpt_internal/scroll-sync/scroll-sync-group-position.html, wpt_internal/scroll-sync/scroll-sync-computed.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/scroll-sync`.

Ran 2026-12-18 05:41 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

6 tests: 4 passed, 2 failed.

### Didn't pass or didn't run

- `wpt_internal/scroll-sync/scroll-sync-group-position.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a wheel scroll on a member stopped at its end moves the group by that distance
    assert_array_equals: the short pane stops at its end expected property 0 to be 400 but got 415 (expected array [400, 800] got [415, 800])
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/scroll-sync/scroll-sync-computed.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] scroll-sync-name is not inherited
    assert_equals: expected &quot;none&quot; but got &quot;--cols, --rows&quot;
  [FAIL] scroll-sync-axis is not inherited
    assert_equals: expected &quot;both&quot; but got &quot;x, block, y&quot;
  [FAIL] scroll-sync-mode is not inherited
    assert_equals: expected &quot;offset&quot; but got &quot;proportional, offset, proportional&quot;
  [FAIL] scroll-sync-scope is not inherited
    assert_equals: expected &quot;none&quot; but got &quot;--a, --b&quot;
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>4 passed</summary>

- `wpt_internal/scroll-sync/scroll-sync-parsing.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport.html`
- `wpt_internal/scroll-sync/edge-cases.html`
- `wpt_internal/scroll-sync/scroll-sync-groups.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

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

- Parsing uses the existing css_parsing_utils consumers (idents, dashed idents, comma lists, ConsumeNameScope), no hand-written bounds-sensitive parsing.
- Computed and serialized lists index Vectors with modulo of a non-empty size, and the serializer bails out when list lengths differ.
- No IPC, nothing cross-origin: candidates are only the scrollable areas of the source's own frame.
- Candidates are copied into a `HeapVector<Member<>>` before any scroll and each is re-checked (layout box, synced element, computed style) before use.
- Scrolling a target enqueues scroll events but runs no script synchronously; a static AutoReset guard prevents recursion.
- Float math is clamped; no integer arithmetic on untrusted values.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
