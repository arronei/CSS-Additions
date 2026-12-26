# CSS Event State patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 264/264 proposal tests; web_tests: All 13 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/event-state`.

Ran 2026-12-26 23:36 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

26 tests: 25 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/event-state/event-fire-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>25 passed</summary>

- `event-state/tests/event-fire-actions.html` (14/14 subtests)
- `event-state/tests/event-fire-descendants.html` (26/26 subtests)
- `event-state/tests/event-fire-dispatch.html` (24/24 subtests)
- `event-state/tests/event-fire-documents.html` (5/5 subtests)
- `event-state/tests/event-fire-escaped-names.html` (6/6 subtests)
- `event-state/tests/event-fire-events.html` (11/11 subtests)
- `event-state/tests/event-fire-input.html` (18/18 subtests)
- `event-state/tests/event-fire-limits.html` (26/26 subtests)
- `event-state/tests/event-fire-path.html` (34/34 subtests)
- `event-state/tests/event-fire-processing.html` (13/13 subtests)
- `event-state/tests/event-fire-values.html` (20/20 subtests)
- `event-state/tests/event-state-parsing.html` (67/67 subtests)
- `wpt_internal/event-state/event-fire-events.html`
- `wpt_internal/event-state/event-fire-input.html`
- `wpt_internal/event-state/event-fire-path.html`
- `wpt_internal/event-state/event-fire-documents.html`
- `wpt_internal/event-state/event-fire-processing.html`
- `wpt_internal/event-state/edge-cases.html`
- `wpt_internal/event-state/event-fire-values.html`
- `wpt_internal/event-state/event-state-parsing.html`
- `wpt_internal/event-state/event-fire-descendants.html`
- `wpt_internal/event-state/event-fire-escaped-names.html`
- `wpt_internal/event-state/event-fire-limits.html`
- `wpt_internal/event-state/event-fire-actions.html`
- `wpt_internal/event-state/event-fire-dispatch.html`

</details>

## Memory safety

**Not passed**: 517 tests ran as expected, 44 didn't: 39 of them also fail without the feature. Unsteady: external/wpt/pointerevents/pointerevent_pointerId_scope.html, external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

Ran 2026-12-26 23:36 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

573 tests: 485 passed, 12 skipped, 3 unexpected pass, 32 expected failures, 39 known failures, 2 unsteady.

### Didn't pass or didn't run

- `external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html`: **unsteady** (FAIL PASS). Failed, then passed when run again (FAIL PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Attributes of boundary events during dragging mouse
    assert_equals: Pointer boundary events should have the state of primary button pressed expected &quot;[{ type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}]&quot; but got &quot;[{ type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}]&quot;
  [FAIL] Attributes of boundary events during dragging mouse 1
    assert_equals: Mouse boundary events should have the state of primary button pressed expected &quot;[{ type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: 0, buttons: 1]&quot; but got &quot;[{ type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: 0, buttons: 1]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerId_scope.html`: **unsteady** (FAIL PASS). Failed, then passed when run again (FAIL PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerId of an active pointer is the same across same origin frames
    assert_equals: Missing events for outer target expected 5 but got 3
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?pen`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Alt`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerrawupdate event is fired
    assert_equals: events received expected &quot;pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot; but got &quot;pointerrawupdate,pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-auto-child-none_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_on_chorded_mouse_button.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Chorded button sequence L-down M-down M-up L-up
    assert_equals: received click-like events expected &quot;{type: auxclick, button: 1, buttons: 1},{type: click, button: 0, buttons: 0}&quot; but got &quot;{type: auxclick, button: 1, buttons: 1}&quot;
  [FAIL] Chorded button sequence M-down L-down L-up M-up
    assert_equals: received click-like events expected &quot;{type: click, button: 0, buttons: 4},{type: auxclick, button: 1, buttons: 0}&quot; but got &quot;{type: click, button: 0, buttons: 4}&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointermove_after_pointerup_target_removed.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointermove after pointerup which deletes the overlay should not keep expanding selection
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] pointermove after pointerup which deletes the overlay and move focus to the button should not keep expanding selection
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-y_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_touch-action-svg-none-test_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test in SVG
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-x_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_equals: scroll y offset should be 0 in the end of the test expected 0 but got 45
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=touchstart`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=pointerdown`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_origin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Parent to iframe: relatedTarget in outer document is iframe, inner document is null
    assert_equals: receivedMessages should match expected child events expected &quot;[{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true}]&quot; but got &quot;[]&quot;
  [FAIL] Iframe to parent: relatedTarget in inner document is null, outer document is iframe
    assert_equals: receivedMessages should match expected child events expected &quot;[{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true}]&quot; but got &quot;[]&quot;
  [FAIL] Sibling iframes: relatedTarget is null for both documents
    assert_equals: receivedMessages should match expected sibling events expected &quot;[{\\&quot;frameId\\&quot;:\\&quot;sib1\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib1\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib1\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib1\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib2\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib2\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib2\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib2\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true}]&quot; but got &quot;[]&quot;
  [FAIL] Nested iframes: relatedTarget in outer document is outermost iframe, inner document is null
    assert_equals: receivedMessages should match expected deep child events expected &quot;[{\\&quot;frameId\\&quot;:\\&quot;deep\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;deep\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;deep\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;deep\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true}]&quot; but got &quot;[]&quot;
  [FAIL] Iframe to parent with iframe removed: relatedTarget in outer document is null
    assert_equals: expected &quot;pointerover (null: true),pointerenter (null: true)&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_fractional_coordinates_untrusted.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 114 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] 0.5 - 1.0: PointerEvent.click.offsetX
    assert_equals: expected 0 but got 1
  [FAIL] 0.5 - 1.0: PointerEvent.click.offsetY
    assert_equals: expected 0 but got 1
  [FAIL] -0.5 - 0.0: PointerEvent.click.offsetX
    assert_equals: expected -1 but got -0
  [FAIL] -0.5 - 0.0: PointerEvent.click.offsetY
    assert_equals: expected -1 but got -0
  [FAIL] -1.5 - -1.0: PointerEvent.click.offsetX
    assert_equals: expected -2 but got -1
  [FAIL] -1.5 - -1.0: PointerEvent.click.offsetY
    assert_equals: expected -2 but got -1
  [FAIL] 0.5 - 1.0: PointerEvent.auxclick.offsetX</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Shift`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/compat/pointerevent_mouseevent_key_pressed.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Pointer events correctly show Alt pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Pointer events correctly show Control pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Pointer events correctly show Meta pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Pointer events correctly show Shift pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Pointer events correctly show Alt,Control,Meta,Shift pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after same site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  [FAIL] Check focus event after different site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  [FAIL] Check focus event after innermost different site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:middlelog:innerlog:willfocuswindow,didfocuswindow,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Control`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Meta`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after focusing different site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  [FAIL] Check focus event after focusing same site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/uievents/order-of-events/mouse-events/wheel-multiple-sources-deadlock.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Simultaneous wheel events in different directions should not deadlock.
    assert_approx_equals: Vertical delta from wheel1 must be processed. expected 50 +/- 0.1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_multiple_pointerover_no_pointer_movement.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE WARNING: The key &quot;initial-scale:1&quot; is not recognized and ignored.
  CONSOLE ERROR: Uncaught (in promise) TypeError: for input type of mouse and pen, we only support one device</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
    assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Tests for all frames are in same origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for middle frame and inner frame are in same origin and outer frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for outer frame and middle frame are in same origin and inner frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for outer frame and inner frame are in same origin and middle frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for all frames are in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/scrollend-event-fires-on-visual-viewport.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=none`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-move.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=contents`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=scroll-over-scrollable-child`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/iframe-activeelement-after-focusing-out-iframes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check iframe activeElement after focusing out different site iframe
    assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  [FAIL] Check iframe activeElement after focusing out same site iframe
    assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/uievents/order-of-events/mouse-events/wheel-basic.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) Error: element event-dispatch intercepted error</pre>

  </details>
- `external/wpt/dom/events/Event-stopPropagation-cancel-bubbling.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] stopPropagation in a capture handler on EventTarget cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on Window cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on MessagePort cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture message handler on Window cancels bubble message handlers for postMessage()
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-elements.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=target-basic`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-multiple-action-chains.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-false`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerrawupdate_in_pointerlock.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerrawupdate event received
    assert_true: Pointerrawupdate event should have been received before pointermove while in pointerlock mode. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-true`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-removal.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=transaction-not-bound-to-scroll-frame`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/pointerevent_lostpointercapture_remove_setcapture_node.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/pointerevents/crashtests/longpress-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `external/wpt/pointerevents/compat/pointerevent_touch_target_after_pointerdown_target_removed.tentative.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/pointerevents/pointerevent_multiple_primary_pointers_boundary_events-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/dom/events/EventListener-incumbent-global-1.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/dom/events/EventListener-incumbent-global-2.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/pointerevents/pointerevent_touch-action-rotated-divs_touch-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_parent_doc_while_subdoc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_subdoc_while_parent_doc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerlock/pointerevent_getPredictedEvents_when_pointerlocked-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_pointerleave_pen-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_predicted_coalesced_targets-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/persistentDeviceId/persistentdeviceid-is-unique-manual.tentative.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/uievents/order-of-events/focus-events/legacy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/event-state/event-fire-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>485 passed</summary>

- `external/wpt/pointerevents/persistentDeviceId/pointer-event-has-persistentdeviceid-from-pointer-event-init.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-mouse-event.tentative.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_in_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_on_chorded_mouse_button_when_locked.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_after_pointercapture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_getCoalescedEvents_when_pointerlocked.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_coordinates_when_locked.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_supercedes_capture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_movementxy_with_pointerlock.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?touch`
- `external/wpt/pointerevents/compat/pointerevent_touch-action_two-finger_interaction.html`
- `external/wpt/pointerevents/compat/pointerevent_compat-mouse-events-when-removing-nodes.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_host_of_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-updown-events.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-on-scrollbar.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault.html`
- `external/wpt/pointerevents/compat/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-on-object.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_root_element_in_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault-passive.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?mouse`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?touch`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_slot_removed.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_changes_pointer_capture.https.html`
- `external/wpt/pointerevents/pointerevent_bubble_mousedown_mouseup_different_target.html`
- `external/wpt/pointerevents/bugs/events_after_lostpointercapture_remove_setcapture_node.html`
- `external/wpt/pointerevents/bugs/drag_on_added_range_input.html`
- `external/wpt/pointerevents/pointerevent_touch-action-button-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?pen`
- `external/wpt/pointerevents/pointerevent_setpointercapture_relatedtarget.html`
- `external/wpt/pointerevents/parsing/touch-action-computed.html`
- `external/wpt/pointerevents/parsing/touch-action-invalid.html`
- `external/wpt/pointerevents/parsing/touch-action-valid.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?pen`
- `external/wpt/pointerevents/pointerevent_boundary_events_at_implicit_release_hoverable_pointers.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse-right`
- `external/wpt/pointerevents/predicted_events_attributes.html?mouse`
- `external/wpt/pointerevents/mouse-pointer-boundary-events-for-shadowdom.html`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_removing_last_over_element.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?pen`
- `external/wpt/pointerevents/pointerevent_multi_touch_pointerdown_prevented.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?mouse`
- `external/wpt/pointerevents/idlharness.https.window.html`
- `external/wpt/pointerevents/touch-action-with-swipe-dir-change.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-illegal.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-visibility_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?touch`
- `external/wpt/pointerevents/pointerevent_pointermove_on_chorded_mouse_button.html`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?mouse`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_pointercapture-not-lost-in-chorded-buttons.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_parent.https.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-custom-element.html`
- `external/wpt/pointerevents/pointerevent_touch-adjustment_click_target.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendant_over.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=pointerdown`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?pen`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?pen`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node.html`
- `external/wpt/pointerevents/pointer_boundary_events_after_removing_last_over_element_through_innerhtml.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?touch`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_touch-action-mouse.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_click.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerout_no_pointer_movement.html`
- `external/wpt/pointerevents/pointerevent_touch-action-span-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-auxclick`
- `external/wpt/pointerevents/pointerevent_pointerleave_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerout_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?mouse`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?touch`
- `external/wpt/pointerevents/pointerup_button_value_matches_corresponding_pointerdown.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?touch`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll.html`
- `external/wpt/pointerevents/pointerevent_constructor.https.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_highest-parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?mouse`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-css_touch.html`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-click`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_child.https.html`
- `external/wpt/pointerevents/inheritance.html`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_iframe-touch-action-none_touch.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?touch`
- `external/wpt/pointerevents/pointerevent_movementxy.html?pen`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_remove_target.https.html`
- `external/wpt/pointerevents/pointerevent_touch-action-none-css_touch.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-none_touch.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll_visible_descendant.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node_in_shadow_dom.html`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-y-css_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_disconnected.html`
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointermove.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerout_pen.html`
- `external/wpt/pointerevents/pointerevent_mouse_pointercapture_inactivate_pointer.html`
- `external/wpt/pointerevents/pointerevent_coalesced_movement.https.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_before_pointerrawupdate.https.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?pen`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent-boundary-event-target-when-hover-generates-content-under-pointer.html`
- `external/wpt/pointerevents/pointerevent_capture_touch_and_release_at_got_capture.html`
- `external/wpt/pointerevents/pointerevent_capture_mouse.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?touch`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?touch`
- `external/wpt/pointerevents/pointerevent_after_target_removed_from_slot.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_range_input.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-left-css_touch.html`
- `external/wpt/pointerevents/pointermove_after_pointerover_target_removed.tentative.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_bubble_display_none.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-shadow-dom.html`
- `external/wpt/pointerevents/pointerevent_root_hit_test.html`
- `external/wpt/pointerevents/pointerevent_capture_mouse_and_release_and_capture_again.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_drag.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-right-css_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-propagates-when-target-is-video_touch.html`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=area`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_flush_pointercapture.https.html`
- `external/wpt/pointerevents/pointerevent_bubble_ancestors_none.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendants.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?mouse`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_is_first.html`
- `external/wpt/pointerevents/pointerevent_constructor.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_boundary_events_on_image_map.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?pen`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_inactive_button_mouse.html`
- `external/wpt/pointerevents/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/pointerevent_root_computed_style.html`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?pen`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?mouse`
- `external/wpt/pointerevents/pointerevent-drag-interaction.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?pen`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?touch`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_shadow_host.html`
- `external/wpt/pointerevents/pointerevent_touch-action-overflow-hidden_touch.html`
- `external/wpt/pointerevents/pointerevent_range_input.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen-right`
- `external/wpt/pointerevents/pointerevent_touch-action-none-on-body-when-style-propagates-to-viewport_touch.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_document_same_origin.tentative.html`
- `external/wpt/pointerevents/pointerevent_mouse_capture_change_hover.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_does_not_bubble.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_pointerout_received_once.html`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=`
- `external/wpt/pointerevents/pointerevent_change-touch-action-onpointerdown_touch.html`
- `external/wpt/pointerevents/pointerevent_tiltX_tiltY_to_azimuth_altitude.html`
- `external/wpt/pointerevents/pointerevent_pointerenter_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_reappending_last_over_target.html`
- `external/wpt/pointerevents/pointerevent_touch-action-table-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?mouse`
- `external/wpt/pointerevents/touch-scroll-axis-lock-with-scroll-chain.html?touch`
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-down-css_touch.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-modified_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-single-axis_touch.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?pen`
- `external/wpt/pointerevents/pointerevent_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen-right`
- `external/wpt/pointerevents/pointerevent_on_event_handlers.html`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_drag_mouse.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?pen`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?mouse`
- `external/wpt/pointerevents/pointerevent_capture_suppressing_mouse.html`
- `external/wpt/pointerevents/pointerevent_touch-action-keyboard.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-up-css_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-auto-css_touch.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped-non-node.html`
- `external/wpt/dom/events/Event-dispatch-click.tentative.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/generic-events-stay-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/synthetic-events-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/event-global-is-still-set-when-reporting-exception-onerror.html`
- `external/wpt/dom/events/Event-defaultPrevented-after-dispatch.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.html`
- `external/wpt/dom/events/event-listener-not-fully-active-navigated.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.html`
- `external/wpt/dom/events/element-click.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent-returnvalue.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped.html`
- `external/wpt/dom/events/EventTarget-constructible.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-target-moved.html`
- `external/wpt/dom/events/preventDefault-during-activation-behavior.html`
- `external/wpt/dom/events/mouse-event-retarget.html`
- `external/wpt/dom/events/event-listener-not-fully-active-callback.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.html`
- `external/wpt/dom/events/handler-count.html?element`
- `external/wpt/dom/events/EventListener-handleEvent.html`
- `external/wpt/dom/events/event-global-set-before-handleEvent-lookup.window.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.worker.html`
- `external/wpt/dom/events/Body-FrameSet-Event-Handlers.html`
- `external/wpt/dom/events/handler-count.html?window`
- `external/wpt/dom/events/Event-dispatch-order.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.worker.html`
- `external/wpt/dom/events/scrolling/input-text-scroll-event-when-using-arrow-keys.html`
- `external/wpt/dom/events/scrolling/scroll-cross-origin-iframes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-element-with-overscroll-behavior.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scroll-event-not-fired-on-ancestor-style-change.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=nested-scrollIntoView`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-mandatory-snap-point-after-load.html`
- `external/wpt/dom/events/scrolling/visibility-hidden-scrolls.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollIntoView-in-onscroll-to-sticky.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-sequence-of-scrolls.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-document.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-layout-clamping.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-after-removing-scroller.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-to-iframe-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-instant-scroll-in-microtask.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-on-no-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scroll-events-fired-once-per-frame-across-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-with-snap-on-fractional-offset.html`
- `external/wpt/dom/events/scrolling/wheel-event-composed.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-element.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-snap.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-for-repeat-key-ending-after-scroll-container-end-is-reached.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-once-for-interrupted-smooth-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-fires-to-text-input.html`
- `external/wpt/dom/events/scrolling/iframe-chains.html`
- `external/wpt/dom/events/scrolling/save-iframe-scroll-offset-when-display-none.html`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-iframe.html`
- `external/wpt/dom/events/scrolling/scrollend-event-for-user-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-handler-content-attributes.html`
- `external/wpt/dom/events/Event-dispatch-omitted-capture.html`
- `external/wpt/dom/events/keypress-dispatch-crash.html`
- `external/wpt/dom/events/Event-dispatch-other-document.html`
- `external/wpt/dom/events/EventListener-handleEvent-cross-realm.html`
- `external/wpt/dom/events/Event-defaultPrevented.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.worker.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.html`
- `external/wpt/dom/events/Event-returnValue.html`
- `external/wpt/dom/events/Event-propagation.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.html`
- `external/wpt/dom/events/Event-dispatch-handlers-changed.html`
- `external/wpt/dom/events/window-event-restored-after-throwing-onerror.html`
- `external/wpt/dom/events/event-global-event-targets.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.worker.html`
- `external/wpt/dom/events/webkit-animation-start-event.html`
- `external/wpt/dom/events/Event-initEvent.html`
- `external/wpt/dom/events/event-handler-attribute-replace-preserves-passive.html`
- `external/wpt/dom/events/Event-type.html`
- `external/wpt/dom/events/Event-dispatch-on-disabled-elements.html`
- `external/wpt/dom/events/EventTarget-add-listener-platform-object.html`
- `external/wpt/dom/events/remove-all-listeners.html`
- `external/wpt/dom/events/Event-dispatch-order-at-target.html`
- `external/wpt/dom/events/Event-dispatch-throwing-multiple-globals.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.https.html`
- `external/wpt/dom/events/label-default-action.html`
- `external/wpt/dom/events/Event-dispatch-multiple-stopPropagation.html`
- `external/wpt/dom/events/Event-dispatch-multiple-cancelBubble.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-false.html`
- `external/wpt/dom/events/event-src-element-nullable.html`
- `external/wpt/dom/events/Event-isTrusted.any.worker.html`
- `external/wpt/dom/events/EventTarget-constructible.any.html`
- `external/wpt/dom/events/no-focus-events-at-clicking-editable-content-in-link.html`
- `external/wpt/dom/events/click-on-absolute-pseudo.html`
- `external/wpt/dom/events/Event-dispatch-detached-click.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.worker.html`
- `external/wpt/dom/events/Event-init-while-dispatching.html`
- `external/wpt/dom/events/event-global-is-still-set-when-coercing-beforeunload-result.html`
- `external/wpt/dom/events/passive-by-default-non-node.html`
- `external/wpt/dom/events/CustomEvent.html`
- `external/wpt/dom/events/webkit-transition-end-event.html`
- `external/wpt/dom/events/EventListener-invoke-legacy.html`
- `external/wpt/dom/events/event-global-replaceable.html`
- `external/wpt/dom/events/window-composed-path.html`
- `external/wpt/dom/events/focus-event-document-move.html`
- `external/wpt/dom/events/event-listener-not-fully-active-target.html`
- `external/wpt/dom/events/Event-dispatch-reenter.html`
- `external/wpt/dom/events/relatedTarget.window.html`
- `external/wpt/dom/events/event-global-extra.window.html`
- `external/wpt/dom/events/Event-timestamp-safe-resolution.html`
- `external/wpt/dom/events/Event-constructors.any.worker.html`
- `external/wpt/dom/events/Event-constants.html`
- `external/wpt/dom/events/event-global.worker.html`
- `external/wpt/dom/events/shadow-relatedTarget.html`
- `external/wpt/dom/events/pointer-event-document-move.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent.html`
- `external/wpt/dom/events/EventTarget-window-constructor.html`
- `external/wpt/dom/events/Event-dispatch-throwing.html`
- `external/wpt/dom/events/event-listener-not-fully-active-adopted-node.html`
- `external/wpt/dom/events/Event-dispatch-redispatch.html`
- `external/wpt/dom/events/event-disabled-dynamic.html`
- `external/wpt/dom/events/webkit-animation-end-event.html`
- `external/wpt/dom/events/replace-event-listener-null-browsing-context-crash.html`
- `external/wpt/dom/events/Event-dispatch-bubble-canceled.html`
- `external/wpt/dom/events/Event-dispatch-target-removed.html`
- `external/wpt/dom/events/EventListener-addEventListener.sub.window.html`
- `external/wpt/dom/events/Event-constructors.any.html`
- `external/wpt/dom/events/event-global.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-true.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.worker.html`
- `external/wpt/dom/events/EventTarget-this-of-listener.html`
- `external/wpt/dom/events/handler-count.html?document`
- `external/wpt/dom/events/Event-dispatch-click.html`
- `external/wpt/dom/events/Event-timestamp-cross-realm-getter.html`
- `external/wpt/dom/events/KeyEvent-initKeyEvent.html`
- `external/wpt/dom/events/EventListenerOptions-capture.html`
- `external/wpt/dom/events/Event-subclasses-constructors.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.html`
- `external/wpt/dom/events/Event-stopImmediatePropagation.html`
- `external/wpt/dom/events/Event-dispatch-single-activation-behavior.html`
- `external/wpt/dom/events/EventListener-handleEvent-not-callable-after-caught-exception.html`
- `external/wpt/dom/events/Event-dispatch-listener-order.window.html`
- `external/wpt/dom/events/Event-isTrusted.any.html`
- `external/wpt/dom/events/Event-type-empty.html`
- `external/wpt/dom/events/legacy-pre-activation-behavior.window.html`
- `external/wpt/dom/events/passive-by-default.html`
- `external/wpt/dom/events/Event-dispatch-detached-input-and-change.html`
- `external/wpt/dom/events/Event-cancelBubble.html`
- `external/wpt/dom/events/webkit-animation-iteration-event.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-management-expectations.html`
- `external/wpt/uievents/order-of-events/focus-events/focus.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-automated-blink-webkit.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-contained.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-html.html`
- `external/wpt/uievents/order-of-events/mouse-events/mousemove-across.html`
- `external/wpt/uievents/order-of-events/mouse-events/mousemove-between.html`
- `external/wpt/uievents/order-of-events/mouse-events/mouseover-out.html`
- `external/wpt/uievents/order-of-events/mouse-events/wheel-scrolling.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-order.html`
- `external/wpt/uievents/order-of-events/mouse-events/mouseevents-mousemove.htm`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-body.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-div.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-cancel.html`
- `external/wpt/uievents/click/click_event_target_siblings.html`
- `external/wpt/uievents/click/dblclick_event_mouse.html`
- `external/wpt/uievents/click/click_events_on_input.html`
- `external/wpt/uievents/click/auxclick_event.html`
- `external/wpt/uievents/click/click_event_target_child_parent.html`
- `external/wpt/uievents/click/contextmenu_event.html`
- `external/wpt/uievents/click/dblclick_event_on_text_control_inputs.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/anchor-remove-href.html`
- `wpt_internal/event-state/event-fire-actions.html`
- `wpt_internal/event-state/event-fire-events.html`
- `wpt_internal/event-state/event-fire-limits.html`
- `wpt_internal/event-state/event-fire-input.html`
- `wpt_internal/event-state/event-fire-dispatch.html`
- `wpt_internal/event-state/event-fire-processing.html`
- `wpt_internal/event-state/event-fire-descendants.html`
- `wpt_internal/event-state/event-fire-documents.html`
- `wpt_internal/event-state/event-fire-escaped-names.html`
- `wpt_internal/event-state/edge-cases.html`
- `wpt_internal/event-state/event-state-parsing.html`
- `wpt_internal/event-state/event-fire-values.html`
- `wpt_internal/event-state/event-fire-path.html`

</details>

## Regressions

**Passed**: 505 tests ran as expected, 43 didn't: 39 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-26 23:36 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

559 tests: 475 passed, 11 skipped, 4 unexpected pass, 30 expected failures, 39 known failures.

### Didn't pass or didn't run

- `external/wpt/pointerevents/pointerevent_pointermove_after_pointerup_target_removed.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointermove after pointerup which deletes the overlay should not keep expanding selection
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] pointermove after pointerup which deletes the overlay and move focus to the button should not keep expanding selection
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Shift`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-x_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_equals: scroll y offset should be 0 in the end of the test expected 0 but got 45
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Meta`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-auto-child-none_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-y_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerrawupdate event is fired
    assert_equals: events received expected &quot;pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot; but got &quot;pointerrawupdate,pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Control`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after focusing different site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  [FAIL] Check focus event after focusing same site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?pen`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/uievents/order-of-events/mouse-events/wheel-multiple-sources-deadlock.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Simultaneous wheel events in different directions should not deadlock.
    assert_approx_equals: Vertical delta from wheel1 must be processed. expected 50 +/- 0.1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Tests for all frames are in same origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for middle frame and inner frame are in same origin and outer frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for outer frame and middle frame are in same origin and inner frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for outer frame and inner frame are in same origin and middle frame is in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  [FAIL] Tests for all frames are in different origin
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
    assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after same site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  [FAIL] Check focus event after different site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  [FAIL] Check focus event after innermost different site iframe gets focus
    assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:middlelog:innerlog:willfocuswindow,didfocuswindow,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_multiple_pointerover_no_pointer_movement.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE WARNING: The key &quot;initial-scale:1&quot; is not recognized and ignored.
  CONSOLE ERROR: Uncaught (in promise) TypeError: for input type of mouse and pen, we only support one device</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_origin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Parent to iframe: relatedTarget in outer document is iframe, inner document is null
    assert_equals: receivedMessages should match expected child events expected &quot;[{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true}]&quot; but got &quot;[]&quot;
  [FAIL] Iframe to parent: relatedTarget in inner document is null, outer document is iframe
    assert_equals: receivedMessages should match expected child events expected &quot;[{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;child\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true}]&quot; but got &quot;[]&quot;
  [FAIL] Sibling iframes: relatedTarget is null for both documents
    assert_equals: receivedMessages should match expected sibling events expected &quot;[{\\&quot;frameId\\&quot;:\\&quot;sib1\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib1\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib1\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib1\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib2\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib2\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib2\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;sib2\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true}]&quot; but got &quot;[]&quot;
  [FAIL] Nested iframes: relatedTarget in outer document is outermost iframe, inner document is null
    assert_equals: receivedMessages should match expected deep child events expected &quot;[{\\&quot;frameId\\&quot;:\\&quot;deep\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerover\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;deep\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerenter\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;deep\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerout\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true},{\\&quot;frameId\\&quot;:\\&quot;deep\\&quot;,\\&quot;type\\&quot;:\\&quot;pointerleave\\&quot;,\\&quot;relatedTargetIsNull\\&quot;:true}]&quot; but got &quot;[]&quot;
  [FAIL] Iframe to parent with iframe removed: relatedTarget in outer document is null
    assert_equals: expected &quot;pointerover (null: true),pointerenter (null: true)&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=pointerdown`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_touch-action-svg-none-test_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test in SVG
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=touchstart`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/compat/pointerevent_mouseevent_key_pressed.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Pointer events correctly show Alt pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Pointer events correctly show Control pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Pointer events correctly show Meta pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Pointer events correctly show Shift pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Pointer events correctly show Alt,Control,Meta,Shift pressed
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_on_chorded_mouse_button.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Chorded button sequence L-down M-down M-up L-up
    assert_equals: received click-like events expected &quot;{type: auxclick, button: 1, buttons: 1},{type: click, button: 0, buttons: 0}&quot; but got &quot;{type: auxclick, button: 1, buttons: 1}&quot;
  [FAIL] Chorded button sequence M-down L-down L-up M-up
    assert_equals: received click-like events expected &quot;{type: click, button: 0, buttons: 4},{type: auxclick, button: 1, buttons: 0}&quot; but got &quot;{type: click, button: 0, buttons: 4}&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Alt`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_fractional_coordinates_untrusted.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 114 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] 0.5 - 1.0: PointerEvent.click.offsetX
    assert_equals: expected 0 but got 1
  [FAIL] 0.5 - 1.0: PointerEvent.click.offsetY
    assert_equals: expected 0 but got 1
  [FAIL] -0.5 - 0.0: PointerEvent.click.offsetX
    assert_equals: expected -1 but got -0
  [FAIL] -0.5 - 0.0: PointerEvent.click.offsetY
    assert_equals: expected -1 but got -0
  [FAIL] -1.5 - -1.0: PointerEvent.click.offsetX
    assert_equals: expected -2 but got -1
  [FAIL] -1.5 - -1.0: PointerEvent.click.offsetY
    assert_equals: expected -2 but got -1
  [FAIL] 0.5 - 1.0: PointerEvent.auxclick.offsetX</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-removal.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-true`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-elements.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-false`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=transaction-not-bound-to-scroll-frame`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/uievents/order-of-events/mouse-events/wheel-basic.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) Error: element event-dispatch intercepted error</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH TIMEOUT.
- `external/wpt/dom/events/Event-stopPropagation-cancel-bubbling.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] stopPropagation in a capture handler on EventTarget cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on Window cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture handler on MessagePort cancels bubble handlers on the same target
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  [FAIL] stopPropagation in a capture message handler on Window cancels bubble message handlers for postMessage()
    assert_unreached: stopPropagation in the capture handler should have canceled this bubble handler. Reached unreachable code
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/dom/events/scrolling/scrollend-event-fires-on-visual-viewport.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=target-basic`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-move.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=contents`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/iframe-activeelement-after-focusing-out-iframes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check iframe activeElement after focusing out different site iframe
    assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  [FAIL] Check iframe activeElement after focusing out same site iframe
    assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=none`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=scroll-over-scrollable-child`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/pointerevents/compat/pointerevent_touch_target_after_pointerdown_target_removed.tentative.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/dom/events/scrolling/wheel-event-transactions-multiple-action-chains.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/pointerevents/pointerevent_lostpointercapture_remove_setcapture_node.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/pointerevents/crashtests/longpress-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `external/wpt/uievents/order-of-events/focus-events/legacy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerlock/pointerevent_getPredictedEvents_when_pointerlocked-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/dom/events/EventListener-incumbent-global-1.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/pointerevents/pointerevent_touch-action-rotated-divs_touch-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/persistentDeviceId/persistentdeviceid-is-unique-manual.tentative.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_pointerleave_pen-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_multiple_primary_pointers_boundary_events-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/dom/events/EventListener-incumbent-global-2.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/pointerevents/pointerevent_predicted_coalesced_targets-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_subdoc_while_parent_doc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_parent_doc_while_subdoc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>475 passed</summary>

- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-mouse-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/pointer-event-has-persistentdeviceid-from-pointer-event-init.tentative.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_movementxy_with_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_coordinates_when_locked.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerrawupdate_in_pointerlock.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_getCoalescedEvents_when_pointerlocked.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_after_pointercapture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_in_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_supercedes_capture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_on_chorded_mouse_button_when_locked.html`
- `external/wpt/pointerevents/bugs/events_after_lostpointercapture_remove_setcapture_node.html`
- `external/wpt/pointerevents/bugs/drag_on_added_range_input.html`
- `external/wpt/pointerevents/pointerup_button_value_matches_corresponding_pointerdown.html`
- `external/wpt/pointerevents/compat/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-on-object.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-updown-events.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault-passive.html`
- `external/wpt/pointerevents/compat/pointerevent_touch-action_two-finger_interaction.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_slot_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_host_of_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_root_element_in_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?touch`
- `external/wpt/pointerevents/compat/pointerevent_compat-mouse-events-when-removing-nodes.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?mouse`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-on-scrollbar.html`
- `external/wpt/pointerevents/parsing/touch-action-computed.html`
- `external/wpt/pointerevents/parsing/touch-action-valid.html`
- `external/wpt/pointerevents/parsing/touch-action-invalid.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?pen`
- `external/wpt/pointerevents/mouse-pointer-boundary-events-for-shadowdom.html`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?pen`
- `external/wpt/pointerevents/pointerevent_boundary_events_before_pointerrawupdate.https.html`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_click.html`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-adjustment_click_target.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_relatedtarget.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_is_first.html`
- `external/wpt/pointerevents/pointerevent_multi_touch_pointerdown_prevented.html`
- `external/wpt/pointerevents/pointerevent_pointerId_scope.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointercapture-not-lost-in-chorded-buttons.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?touch`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?pen`
- `external/wpt/pointerevents/pointerevent_coalesced_movement.https.html`
- `external/wpt/pointerevents/pointerevent_iframe-touch-action-none_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-none_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-mouse.html`
- `external/wpt/pointerevents/pointerevent_change-touch-action-onpointerdown_touch.html`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=`
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_document_same_origin.tentative.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-single-axis_touch.html`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_drag_mouse.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?pen`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-custom-element.html`
- `external/wpt/pointerevents/pointerevent_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerout_received_once.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node.html`
- `external/wpt/pointerevents/pointerevent_touch-action-overflow-hidden_touch.html`
- `external/wpt/pointerevents/pointerevent_mouse_capture_change_hover.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?touch`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/predicted_events_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_parent.https.html`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_reappending_last_over_target.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?pen`
- `external/wpt/pointerevents/pointerevent_tiltX_tiltY_to_azimuth_altitude.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?touch`
- `external/wpt/pointerevents/pointerevent_boundary_events_at_implicit_release_hoverable_pointers.html`
- `external/wpt/pointerevents/pointerevent_pointermove_on_chorded_mouse_button.html`
- `external/wpt/pointerevents/pointerevent_after_target_removed_from_slot.html?mouse`
- `external/wpt/pointerevents/pointerevent-boundary-event-target-when-hover-generates-content-under-pointer.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-css_touch.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerleave_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_range_input.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse-right`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-up-css_touch.html`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll_visible_descendant.html`
- `external/wpt/pointerevents/pointerevent_touch-propagates-when-target-is-video_touch.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_changes_pointer_capture.https.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?touch`
- `external/wpt/pointerevents/inheritance.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?touch`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node_in_shadow_dom.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-right-css_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerout_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-left-css_touch.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?pen`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendant_over.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_disconnected.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?pen`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?touch`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=pointerdown`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.html`
- `external/wpt/pointerevents/pointerevent_touch-action-illegal.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-button-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_capture_suppressing_mouse.html`
- `external/wpt/pointerevents/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_on_image_map.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?mouse`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-auxclick`
- `external/wpt/pointerevents/pointerevent_capture_mouse.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_remove_target.https.html`
- `external/wpt/pointerevents/pointerevent_constructor.https.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen-right`
- `external/wpt/pointerevents/pointerevent_mouse_pointercapture_inactivate_pointer.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_pointerenter_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_bubble_ancestors_none.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen-right`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_shadow_host.html`
- `external/wpt/pointerevents/pointermove_after_pointerover_target_removed.tentative.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-in-iframe.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?mouse`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_range_input.html?mouse`
- `external/wpt/pointerevents/pointerevent-drag-interaction.html`
- `external/wpt/pointerevents/pointerevent_touch-action-span-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-click`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_highest-parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-keyboard.html`
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-y-css_touch.html`
- `external/wpt/pointerevents/pointerevent_pointermove.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_inactive_button_mouse.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?pen`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerout_pen.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendants.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-down-css_touch.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?mouse`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?touch`
- `external/wpt/pointerevents/pointerevent_bubble_display_none.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?touch`
- `external/wpt/pointerevents/predicted_events_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-visibility_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-none-on-body-when-style-propagates-to-viewport_touch.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerout_no_pointer_movement.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-shadow-dom.html`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?pen`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?pen`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_flush_pointercapture.https.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?mouse`
- `external/wpt/pointerevents/pointerevent_capture_mouse_and_release_and_capture_again.html`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-auto-css_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?mouse`
- `external/wpt/pointerevents/pointer_boundary_events_after_removing_last_over_element_through_innerhtml.html`
- `external/wpt/pointerevents/pointerevent_on_event_handlers.html`
- `external/wpt/pointerevents/idlharness.https.window.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_drag.html`
- `external/wpt/pointerevents/touch-scroll-axis-lock-with-scroll-chain.html?touch`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?mouse`
- `external/wpt/pointerevents/pointerevent_movementxy.html?touch`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?touch`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_removing_last_over_element.html`
- `external/wpt/pointerevents/pointerevent_root_computed_style.html`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_child.https.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?touch`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=area`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_constructor.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?pen`
- `external/wpt/pointerevents/touch-action-with-swipe-dir-change.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-table-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-modified_touch.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_touch-action-none-css_touch.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?touch`
- `external/wpt/pointerevents/pointerevent_bubble_mousedown_mouseup_different_target.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_root_hit_test.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?mouse`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_capture_touch_and_release_at_got_capture.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/input-text-scroll-event-when-using-arrow-keys.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-once-for-interrupted-smooth-scroll.html`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-iframe.html`
- `external/wpt/dom/events/scrolling/save-iframe-scroll-offset-when-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-document.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-for-repeat-key-ending-after-scroll-container-end-is-reached.html`
- `external/wpt/dom/events/scrolling/wheel-event-composed.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=nested-scrollIntoView`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-element.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-sequence-of-scrolls.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-window.html`
- `external/wpt/dom/events/scrolling/scroll-event-not-fired-on-ancestor-style-change.html`
- `external/wpt/dom/events/scrolling/iframe-chains.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-element-with-overscroll-behavior.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-snap.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-instant-scroll-in-microtask.html`
- `external/wpt/dom/events/scrolling/scrollend-with-snap-on-fractional-offset.html`
- `external/wpt/dom/events/scrolling/scrollend-event-for-user-scroll.html`
- `external/wpt/dom/events/scrolling/scroll-events-fired-once-per-frame-across-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-on-no-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/visibility-hidden-scrolls.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-to-iframe-window.html`
- `external/wpt/dom/events/scrolling/scrollIntoView-in-onscroll-to-sticky.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-fires-to-text-input.html`
- `external/wpt/dom/events/scrolling/scroll-cross-origin-iframes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-mandatory-snap-point-after-load.html`
- `external/wpt/dom/events/scrolling/scrollend-event-handler-content-attributes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-layout-clamping.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-after-removing-scroller.tentative.html`
- `external/wpt/dom/events/CustomEvent.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/generic-events-stay-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/synthetic-events-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped.html`
- `external/wpt/dom/events/Event-dispatch-order.html`
- `external/wpt/dom/events/pointer-event-document-move.html`
- `external/wpt/dom/events/event-src-element-nullable.html`
- `external/wpt/dom/events/shadow-relatedTarget.html`
- `external/wpt/dom/events/Event-dispatch-target-removed.html`
- `external/wpt/dom/events/Event-subclasses-constructors.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-true.html`
- `external/wpt/dom/events/event-global-replaceable.html`
- `external/wpt/dom/events/EventTarget-this-of-listener.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.worker.html`
- `external/wpt/dom/events/EventTarget-constructible.any.worker.html`
- `external/wpt/dom/events/click-on-absolute-pseudo.html`
- `external/wpt/dom/events/Event-returnValue.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.html`
- `external/wpt/dom/events/Event-init-while-dispatching.html`
- `external/wpt/dom/events/Event-dispatch-click.tentative.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.worker.html`
- `external/wpt/dom/events/label-default-action.html`
- `external/wpt/dom/events/Event-dispatch-bubble-canceled.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.worker.html`
- `external/wpt/dom/events/Body-FrameSet-Event-Handlers.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.html`
- `external/wpt/dom/events/handler-count.html?document`
- `external/wpt/dom/events/Event-timestamp-safe-resolution.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-false.html`
- `external/wpt/dom/events/legacy-pre-activation-behavior.window.html`
- `external/wpt/dom/events/replace-event-listener-null-browsing-context-crash.html`
- `external/wpt/dom/events/handler-count.html?element`
- `external/wpt/dom/events/Event-type.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-omitted-capture.html`
- `external/wpt/dom/events/Event-isTrusted.any.worker.html`
- `external/wpt/dom/events/event-global-extra.window.html`
- `external/wpt/dom/events/Event-type-empty.html`
- `external/wpt/dom/events/event-disabled-dynamic.html`
- `external/wpt/dom/events/Event-constructors.any.html`
- `external/wpt/dom/events/Event-dispatch-order-at-target.html`
- `external/wpt/dom/events/Event-dispatch-throwing.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.html`
- `external/wpt/dom/events/EventTarget-window-constructor.html`
- `external/wpt/dom/events/Event-dispatch-single-activation-behavior.html`
- `external/wpt/dom/events/EventListenerOptions-capture.html`
- `external/wpt/dom/events/event-global-event-targets.html`
- `external/wpt/dom/events/Event-propagation.html`
- `external/wpt/dom/events/focus-event-document-move.html`
- `external/wpt/dom/events/remove-all-listeners.html`
- `external/wpt/dom/events/Event-dispatch-throwing-multiple-globals.html`
- `external/wpt/dom/events/Event-cancelBubble.html`
- `external/wpt/dom/events/EventListener-handleEvent.html`
- `external/wpt/dom/events/passive-by-default.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.html`
- `external/wpt/dom/events/keypress-dispatch-crash.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent-returnvalue.html`
- `external/wpt/dom/events/event-handler-attribute-replace-preserves-passive.html`
- `external/wpt/dom/events/window-event-restored-after-throwing-onerror.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped-non-node.html`
- `external/wpt/dom/events/no-focus-events-at-clicking-editable-content-in-link.html`
- `external/wpt/dom/events/event-listener-not-fully-active-target.html`
- `external/wpt/dom/events/Event-isTrusted.any.html`
- `external/wpt/dom/events/Event-constants.html`
- `external/wpt/dom/events/Event-dispatch-listener-order.window.html`
- `external/wpt/dom/events/event-listener-not-fully-active-adopted-node.html`
- `external/wpt/dom/events/event-global-is-still-set-when-reporting-exception-onerror.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent.html`
- `external/wpt/dom/events/Event-dispatch-multiple-stopPropagation.html`
- `external/wpt/dom/events/Event-defaultPrevented.html`
- `external/wpt/dom/events/Event-defaultPrevented-after-dispatch.html`
- `external/wpt/dom/events/EventListener-handleEvent-not-callable-after-caught-exception.html`
- `external/wpt/dom/events/element-click.html`
- `external/wpt/dom/events/mouse-event-retarget.html`
- `external/wpt/dom/events/event-global-is-still-set-when-coercing-beforeunload-result.html`
- `external/wpt/dom/events/webkit-transition-end-event.html`
- `external/wpt/dom/events/webkit-animation-iteration-event.html`
- `external/wpt/dom/events/Event-dispatch-handlers-changed.html`
- `external/wpt/dom/events/Event-stopImmediatePropagation.html`
- `external/wpt/dom/events/Event-constructors.any.worker.html`
- `external/wpt/dom/events/EventTarget-add-listener-platform-object.html`
- `external/wpt/dom/events/Event-dispatch-on-disabled-elements.html`
- `external/wpt/dom/events/EventTarget-constructible.any.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.https.html`
- `external/wpt/dom/events/event-listener-not-fully-active-callback.html`
- `external/wpt/dom/events/EventListener-handleEvent-cross-realm.html`
- `external/wpt/dom/events/Event-dispatch-target-moved.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.worker.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.html`
- `external/wpt/dom/events/passive-by-default-non-node.html`
- `external/wpt/dom/events/Event-timestamp-cross-realm-getter.html`
- `external/wpt/dom/events/event-global-set-before-handleEvent-lookup.window.html`
- `external/wpt/dom/events/Event-dispatch-reenter.html`
- `external/wpt/dom/events/EventListener-addEventListener.sub.window.html`
- `external/wpt/dom/events/Event-dispatch-other-document.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.html`
- `external/wpt/dom/events/Event-dispatch-redispatch.html`
- `external/wpt/dom/events/relatedTarget.window.html`
- `external/wpt/dom/events/Event-initEvent.html`
- `external/wpt/dom/events/webkit-animation-end-event.html`
- `external/wpt/dom/events/Event-dispatch-detached-input-and-change.html`
- `external/wpt/dom/events/preventDefault-during-activation-behavior.html`
- `external/wpt/dom/events/event-listener-not-fully-active-navigated.html`
- `external/wpt/dom/events/EventListener-invoke-legacy.html`
- `external/wpt/dom/events/KeyEvent-initKeyEvent.html`
- `external/wpt/dom/events/window-composed-path.html`
- `external/wpt/dom/events/event-global.html`
- `external/wpt/dom/events/event-global.worker.html`
- `external/wpt/dom/events/handler-count.html?window`
- `external/wpt/dom/events/Event-dispatch-multiple-cancelBubble.html`
- `external/wpt/dom/events/webkit-animation-start-event.html`
- `external/wpt/dom/events/Event-dispatch-click.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-detached-click.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-automated-blink-webkit.html`
- `external/wpt/uievents/order-of-events/focus-events/focus.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-management-expectations.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-contained.html`
- `external/wpt/uievents/order-of-events/mouse-events/wheel-scrolling.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-html.html`
- `external/wpt/uievents/order-of-events/mouse-events/mouseover-out.html`
- `external/wpt/uievents/order-of-events/mouse-events/mousemove-between.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-body.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-div.html`
- `external/wpt/uievents/order-of-events/mouse-events/mousemove-across.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-cancel.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-order.html`
- `external/wpt/uievents/order-of-events/mouse-events/mouseevents-mousemove.htm`
- `external/wpt/uievents/click/auxclick_event.html`
- `external/wpt/uievents/click/dblclick_event_on_text_control_inputs.html`
- `external/wpt/uievents/click/click_event_target_child_parent.html`
- `external/wpt/uievents/click/contextmenu_event.html`
- `external/wpt/uievents/click/click_events_on_input.html`
- `external/wpt/uievents/click/dblclick_event_mouse.html`
- `external/wpt/uievents/click/click_event_target_siblings.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- Untrusted input is CSS text, parsed with the token stream (no raw buffers): names must start with lowercase data-, are checked for whitespace, NUL, /, = and >, and are checked again for the data- prefix before the DOM is changed, so a style sheet can't reach sandbox, disabled, on* or any attribute with an effect of its own.
- Item values are read with DynamicTo and their length checked, so an unexpected CSSValue shape is skipped, not cast.
- Attributes are set with Element::setAttribute(QualifiedName) with no namespace and an empty value, or removed; names can hold characters such as quotation marks and &lt; (the spec and tests ask for it), which the HTML serializer writes in an attribute name as it would for one set through the DOM.
- Collected elements are held in a HeapVector of Member on the stack for one dispatch, and are rechecked for being connected after the listeners, so there are no dangling pointers.
- No script runs during style or layout: style is brought up to date (as getComputedStyle() does) inside event dispatch, only when script isn't forbidden and the lifecycle allows DOM changes; the DOM changes are made after the listeners, and custom element callbacks and mutation records are queued as for any DOM change.
- No IPC, nothing cross-origin: an event's path doesn't leave its document, and a document that isn't fully active is skipped.
- No arithmetic on sizes.
- Privacy: keys that type text aren't in the grammar, as the spec requires.
- The per-document mark is a Document supplement set on the main thread only (the parser checks IsMainThread() and a Document context); it holds no data and only lets later events collect.
- Independent review: ok.
- The properties let a style sheet add or remove empty-valued data-* attributes on elements in an event's path, after the listeners and only if the event wasn't canceled, so CSS injection or a compromised third-party style sheet gets a narrow DOM-write primitive that page script may act on.
- Names are limited to data-* (checked again before the change), values are always empty, and nothing runs script synchronously.
- The review made collection skip any lifecycle or intersection phase and user-agent shadow trees (so author rules can't write data-* on UA internals).
- Elements are held as traced Members for one dispatch and checked for being connected before each change.
- Rules that match only because a link was visited can't carry event-attribute or event-fire: Blink's cascade link filter drops properties without a visited counterpart, and two tests check it.

Config: [confirmed flaky tests](https://github.com/arronei/project-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
