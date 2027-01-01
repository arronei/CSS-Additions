# `touch-action: pan-inline-axis` and `pan-block-axis` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 27/27 proposal tests; web_tests: All 3 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/touch-action-axes`.

Ran 2027-01-01 06:10 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

6 tests: 6 passed.

<details markdown="1"><summary>6 passed</summary>

- `touch-action-axes/tests/touch-action-axes-computed.html` (10/10 subtests)
- `touch-action-axes/tests/touch-action-axes-parsing.html` (11/11 subtests)
- `touch-action-axes/tests/touch-action-axes-touch.html` (6/6 subtests)
- `wpt_internal/touch-action-axes/touch-action-axes-touch.html`
- `wpt_internal/touch-action-axes/touch-action-axes-computed.html`
- `wpt_internal/touch-action-axes/touch-action-axes-parsing.html`

</details>

## Memory safety

**Passed**: 406 tests ran as expected, 27 didn't: 23 of them also fail without the feature. 1 is flaky in Chromium with or without the patch.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-30 06:48 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

441 tests: 389 passed, 8 skipped, 3 unexpected pass, 17 expected failures, 23 known failures, 1 flaky in Chromium.

### Didn't pass or didn't run

- `external/wpt/pointerevents/pointerevent_boundary_events_on_image_map.html`: **flaky in Chromium** (FAIL PASS). Fails now and then with or without this patch: 21 of 100 runs with the feature on, 22 of 100 with it off, 19 of 100 in plain Chromium. Checked December 30, 2026.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointer boundary events when the &lt;area&gt; is resized
    assert_equals: expected &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerover@img#img1, pointerenter@img#img1, pointerout@img#img1, pointerleave@img#img1, pointerleave@div#container]&quot; but got &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerleave@div#container]&quot;
  [FAIL] pointer boundary events when usemap is modified
    assert_equals: expected &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerover@area#area2-1, pointerenter@map#map2, pointerenter@area#area2-1, pointerout@area#area2-1, pointerleave@area#area2-1, pointerleave@map#map2, pointerleave@div#container]&quot; but got &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerleave@div#container]&quot;
  [FAIL] pointer boundary events when new &lt;area&gt; is available
    assert_equals: expected &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerover@area#area1-2, pointerenter@area#area1-2, pointerout@area#area1-2, pointerleave@area#area1-2, pointerleave@map#map1, pointerleave@div#container]&quot; but got &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerleave@div#container]&quot;
  [FAIL] pointer boundary events when new &lt;area&gt; is available and the &lt;img&gt; is resized
    assert_equals: expected &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerover@area#area1-2, pointerenter@area#area1-2, pointerout@area#area1-2, pointerleave@area#area1-2, pointerleave@map#map1, pointerleave@div#container]&quot; but got &quot;[]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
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
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Meta`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?pen`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Alt`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Shift`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=touchstart`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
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
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-x_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_equals: scroll y offset should be 0 in the end of the test expected 0 but got 45
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Control`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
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
- `external/wpt/pointerevents/pointerevent_multiple_pointerover_no_pointer_movement.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE WARNING: The key &quot;initial-scale:1&quot; is not recognized and ignored.
  CONSOLE ERROR: Uncaught (in promise) TypeError: for input type of mouse and pen, we only support one device</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerrawupdate event is fired
    assert_equals: events received expected &quot;pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot; but got &quot;pointerrawupdate,pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-y_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-auto-child-none_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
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
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=pointerdown`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `fast/events/touch/compositor-touch-hit-rects.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests verifies the hit test regions given to the compositor. It can only be run in DumpRenderTree. The outputted rects should cover the hit test regions of all the listed elements. Enable visualize mode to quickly validate graphically.
  normalFlow: layer(785x1530) has hit test rect (13,128 290x12)
  inlineOverflow: layer(785x1578) has hit test rect (13,145 17x1)
  inlineOverflow: layer(785x1578) has hit test rect (13,146 152x10)
  inlineOverflow: layer(785x1578) has hit test rect (13,156 41x10)
  inlineOverflow: layer(785x1578) has hit test rect (13,166 17x1)
  absoluteChildContainer: layer(785x1722) has hit test rect (13,172 290x12)
  absoluteChildContainer: layer(785x1722) has hit test rect (320,173 142x12)
  relativeChildContainer: layer(785x1802) has hit test rect (13,189 290x22)
  relativeChildContainer: layer(785x1802) has hit test rect (314,199 142x12)
  fixed: layer(52x12) has hit test rect (0,0 52x12)
  translate: layer(288x12) has hit test rect (0,0 288x12)
  translate: layer(785x1930) has hit test rect (13,216 290x14)
  transform2d: layer(785x2010) has hit test rect (16,236 284x20)
  overhangingContainer: layer(785x2058) has hit test rect (13,262 290x12)</pre>

  </details>
- `fast/events/touch/multi-touch-user-gesture.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test user gesture behavior during multi-finger touch events.
    assert_equals: expected &quot;touchstart@target1(false), touchstart@target2(false), touchmove@target1(false), touchmove@target2(false), touchend@target1(true), touchend@target2(true)&quot; but got &quot;touchstart@target1(true), touchstart@target2(true), touchmove@target1(true), touchmove@target2(true), touchend@target1(true), touchend@target2(true)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/touch/compositor-touch-hit-rects-list-translate.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  list: layer(800x600) has hit test rect (13,10 290x14)
  list: layer(800x600) has hit test rect (354,11 248x12)
  list: layer(800x600) has hit test rect (341,12 5x10)</pre>

  </details>
- `fast/events/touch/compositor-touch-hit-rects-continuation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests verifies the hit test regions given to the compositor specifically for continuation case. It can only be run in DumpRenderTree.
  continuation: layer(800x600) has hit test rect (14,80 100x10)
  continuation: layer(800x600) has hit test rect (13,90 290x12)
  continuation: layer(800x600) has hit test rect (13,102 120x10)</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_capture_mouse.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointermove received for captured element while out of it
    assert_true: pointermove received for captured element while out of it expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerrawupdate_in_pointerlock.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerrawupdate event received
    assert_true: Pointerrawupdate event should have been received before pointermove while in pointerlock mode. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/crashtests/longpress-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `external/wpt/pointerevents/compat/pointerevent_touch_target_after_pointerdown_target_removed.tentative.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/pointerevents/pointerevent_lostpointercapture_remove_setcapture_node.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/pointerevents/pointerevent_predicted_coalesced_targets-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerlock/pointerevent_getPredictedEvents_when_pointerlocked-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/persistentDeviceId/persistentdeviceid-is-unique-manual.tentative.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_pointerleave_pen-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_touch-action-rotated-divs_touch-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_subdoc_while_parent_doc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_multiple_primary_pointers_boundary_events-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_parent_doc_while_subdoc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>389 passed</summary>

- `external/wpt/pointerevents/pointerlock/pointerevent_getCoalescedEvents_when_pointerlocked.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_movementxy_with_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_coordinates_when_locked.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_in_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_after_pointercapture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_supercedes_capture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_on_chorded_mouse_button_when_locked.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-mouse-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/pointer-event-has-persistentdeviceid-from-pointer-event-init.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-event.tentative.html`
- `external/wpt/pointerevents/bugs/drag_on_added_range_input.html`
- `external/wpt/pointerevents/bugs/events_after_lostpointercapture_remove_setcapture_node.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-on-scrollbar.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-on-object.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?touch`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_slot_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_compat-mouse-events-when-removing-nodes.html`
- `external/wpt/pointerevents/compat/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?mouse`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_host_of_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault.html`
- `external/wpt/pointerevents/compat/pointerevent_touch-action_two-finger_interaction.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-updown-events.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault-passive.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_root_element_in_shadow_removed.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_is_first.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-auxclick`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=pointerdown`
- `external/wpt/pointerevents/pointerevent_touch-propagates-when-target-is-video_touch.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_before_pointerrawupdate.https.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=area`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?touch`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=`
- `external/wpt/pointerevents/pointerevent_pointerleave_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html`
- `external/wpt/pointerevents/parsing/touch-action-computed.html`
- `external/wpt/pointerevents/parsing/touch-action-valid.html`
- `external/wpt/pointerevents/parsing/touch-action-invalid.html`
- `external/wpt/pointerevents/pointerevent_touch-action-illegal.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_at_implicit_release_hoverable_pointers.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_remove_target.https.html`
- `external/wpt/pointerevents/pointerevent_root_hit_test.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_drag.html`
- `external/wpt/pointerevents/pointerevent-boundary-event-target-when-hover-generates-content-under-pointer.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?touch`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?touch`
- `external/wpt/pointerevents/pointerevent_on_event_handlers.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-none_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerenter_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-button-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?touch`
- `external/wpt/pointerevents/pointermove_after_pointerover_target_removed.tentative.html`
- `external/wpt/pointerevents/touch-action-with-swipe-dir-change.html?touch`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?pen`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-in-iframe.html`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_iframe-touch-action-none_touch.html`
- `external/wpt/pointerevents/pointerevent_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_pointerout_no_pointer_movement.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?touch`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_pointermove_on_chorded_mouse_button.html`
- `external/wpt/pointerevents/pointerevent_pointerout_after_pointercancel_touch.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_relatedtarget.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?mouse`
- `external/wpt/pointerevents/pointerevent_capture_mouse_and_release_and_capture_again.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_shadow_host.html`
- `external/wpt/pointerevents/pointerevent_bubble_ancestors_none.html`
- `external/wpt/pointerevents/pointerup_button_value_matches_corresponding_pointerdown.html`
- `external/wpt/pointerevents/touch-scroll-axis-lock-with-scroll-chain.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_after_target_removed_from_slot.html?mouse`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-shadow-dom.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?pen`
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_mouse_capture_change_hover.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-adjustment_click_target.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?mouse`
- `external/wpt/pointerevents/pointerevent_capture_touch_and_release_at_got_capture.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-visibility_touch.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_highest-parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-none-on-body-when-style-propagates-to-viewport_touch.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen-right`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_changes_pointer_capture.https.html`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_removing_last_over_element.html`
- `external/wpt/pointerevents/pointerevent_root_computed_style.html`
- `external/wpt/pointerevents/inheritance.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-left-css_touch.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerout_pen.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_touch-action-mouse.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-single-axis_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendants.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-y-css_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-down-css_touch.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-up-css_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerout_received_once.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-right-css_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-table-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_coalesced_movement.https.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?pen`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?touch`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?pen`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node_in_shadow_dom.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-none-css_touch.html`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?mouse`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-custom-element.html`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll_visible_descendant.html`
- `external/wpt/pointerevents/pointerevent_touch-action-overflow-hidden_touch.html`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_click.html`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_drag_mouse.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent-drag-interaction.html`
- `external/wpt/pointerevents/pointerevent_range_input.html?mouse`
- `external/wpt/pointerevents/mouse-pointer-boundary-events-for-shadowdom.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change.html`
- `external/wpt/pointerevents/pointerevent_constructor.html`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?mouse`
- `external/wpt/pointerevents/idlharness.https.window.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?mouse`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-modified_touch.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_disconnected.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?mouse`
- `external/wpt/pointerevents/pointerevent_mouse_pointercapture_inactivate_pointer.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerId_scope.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_child.https.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent_change-touch-action-onpointerdown_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_inactive_button_mouse.html`
- `external/wpt/pointerevents/pointerevent_touch-action-span-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?pen`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen-right`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_parent.https.html`
- `external/wpt/pointerevents/pointerevent_touch-action-auto-css_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?touch`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendant_over.html`
- `external/wpt/pointerevents/pointerevent_bubble_display_none.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?mouse`
- `external/wpt/pointerevents/pointerevent_multi_touch_pointerdown_prevented.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?touch`
- `external/wpt/pointerevents/pointerevent_movementxy.html?touch`
- `external/wpt/pointerevents/pointer_boundary_events_after_removing_last_over_element_through_innerhtml.html`
- `external/wpt/pointerevents/pointerevent_range_input.html?touch`
- `external/wpt/pointerevents/pointerevent_bubble_mousedown_mouseup_different_target.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?touch`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-keyboard.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?pen`
- `external/wpt/pointerevents/predicted_events_attributes.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?pen`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?mouse`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-not-lost-in-chorded-buttons.html`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_reappending_last_over_target.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_flush_pointercapture.https.html`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?touch`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-css_touch.html`
- `external/wpt/pointerevents/pointerevent_tiltX_tiltY_to_azimuth_altitude.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_document_same_origin.tentative.html`
- `external/wpt/pointerevents/pointerevent_pointermove.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?pen`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-click`
- `external/wpt/pointerevents/pointerevent_pointerleave_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?pen`
- `external/wpt/pointerevents/pointerevent_capture_suppressing_mouse.html`
- `external/wpt/pointerevents/pointerevent_constructor.https.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?mouse`
- `external/wpt/css/css-writing-modes/parsing/direction-valid.html`
- `external/wpt/css/css-writing-modes/parsing/writing-mode-valid.html`
- `external/wpt/css/css-writing-modes/parsing/text-combine-upright-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/text-orientation-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/direction-computed.html`
- `external/wpt/css/css-writing-modes/parsing/direction-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/text-orientation-valid.html`
- `external/wpt/css/css-writing-modes/parsing/unicode-bidi-valid.html`
- `external/wpt/css/css-writing-modes/parsing/writing-mode-computed.html`
- `external/wpt/css/css-writing-modes/parsing/unicode-bidi-computed.html`
- `external/wpt/css/css-writing-modes/parsing/text-orientation-computed.html`
- `external/wpt/css/css-writing-modes/parsing/writing-mode-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/unicode-bidi-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/text-combine-upright-valid.html`
- `external/wpt/css/css-writing-modes/parsing/text-combine-upright-computed.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-root.html`
- `fast/events/touch/touch-slider.html`
- `fast/events/touch/compositor-touch-hit-rects-svg.html`
- `fast/events/touch/touch-input-element-change-documents.html`
- `fast/events/touch/touch-latched-scroll-node-removed.html`
- `fast/events/touch/basic-multi-touch-events.html`
- `fast/events/touch/touch-over-hidden-iframe.html`
- `fast/events/touch/compositor-touch-hit-rects-non-composited-scroll.html`
- `fast/events/touch/touch-hit-test-crash.html`
- `fast/events/touch/multi-touch-timestamp.html`
- `fast/events/touch/touch-action-preventDefault.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-text.html`
- `fast/events/touch/touch-handler-assert-input-range.html`
- `fast/events/touch/touch-handler-iframe-plugin-assert.html`
- `fast/events/touch/compositor-touch-hit-rects-img-element.html`
- `fast/events/touch/compositor-touch-hit-rects-with-negative-child.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-container.html`
- `fast/events/touch/touch-rect-crash-on-unpromote-layer.html`
- `fast/events/touch/compositor-touch-hit-rects-iframe-disappears.html`
- `fast/events/touch/touch-target-limited.html`
- `fast/events/touch/compositor-touch-hit-rects-many.html`
- `fast/events/touch/touch-target-removed-crash.html`
- `fast/events/touch/empty-iframe-touch-hit-rects-crash.html`
- `fast/events/touch/multi-touch-partial-sequence.html`
- `fast/events/touch/touch-inside-iframe-scrolled.html`
- `fast/events/touch/compositor-touch-hit-rects-scroll.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-foreign-object.html`
- `fast/events/touch/touch-event-source-device-event-sender.html`
- `fast/events/touch/touch-target.html`
- `fast/events/touch/layout-triggers.html`
- `fast/events/touch/touch-user-gesture.html`
- `fast/events/touch/compositor-touch-hit-rects-global.html`
- `fast/events/touch/compositor-touch-hit-rects-list-no-translate.html`
- `fast/events/touch/scroll-without-mouse-lacks-mousemove-events.html`
- `fast/events/touch/touch-target-move-documents.html`
- `fast/events/touch/compositor-touch-hit-rects-update-svg.html`
- `fast/events/touch/send-oncancel-event.html`
- `fast/events/touch/touch-fractional-coordinates.html`
- `fast/events/touch/touch-event-target-crash.html`
- `fast/events/touch/touch-browser-zoom-scales-radius.html`
- `fast/events/touch/touch-slider-no-js-touch-listener.html`
- `fast/events/touch/compositor-touch-hit-rects-table.html`
- `fast/events/touch/compositor-touch-hit-rects-squashing.html`
- `fast/events/touch/touch-coords-in-zoom-and-scroll.html`
- `fast/events/touch/touch-handler-iframe-unload-assert.html`
- `fast/events/touch/touch-action-double-remove.html`
- `fast/events/touch/multi-touch-inside-nested-iframes.html`
- `fast/events/touch/gesture/double-tap-zoom-touch-action-none.html`
- `fast/events/touch/gesture/focus-selectionchange-on-tap.html`
- `fast/events/touch/gesture/long-press-on-link-triggers-drag.html`
- `fast/events/touch/gesture/double-tap-select-prevent-default.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-yhidden.html`
- `fast/events/touch/gesture/touch-gesture-scroll-multiply-nested-div-past-extent.html`
- `fast/events/touch/gesture/touch-gesture-fling-with-page-scale.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-in-nested-iframes-triggers-drag.html`
- `fast/events/touch/gesture/context-menu-on-long-press.html`
- `fast/events/touch/gesture/gesture-tap-result.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-xhidden.html`
- `fast/events/touch/gesture/gesture-tap-cancel-hover-state.html`
- `fast/events/touch/gesture/touch-gesture-fully-scrolled-iframe-propagates.html`
- `fast/events/touch/gesture/tap-target-matches-active.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div.html`
- `fast/events/touch/gesture/long-press-selects-word-when-touch-editing-enabled.html`
- `fast/events/touch/gesture/gesture-tap-frame-move.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-propagated.html`
- `fast/events/touch/gesture/gesture-tap-mouse-events-between-frames.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe-past-extent.html`
- `fast/events/touch/gesture/context-menu-on-two-finger-tap-iframe.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-iframe.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe-editable.html`
- `fast/events/touch/gesture/gesture-tap-scrolled.html`
- `fast/events/touch/gesture/long-press-focuses-frame.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-past-extent-diagonally.html`
- `fast/events/touch/gesture/gesture-tap-hover-clear.html`
- `fast/events/touch/gesture/gesture-scroll.html`
- `fast/events/touch/gesture/gesture-tap-active-state.html`
- `fast/events/touch/gesture/gesture-click-on-inline-continations.html`
- `fast/events/touch/gesture/gesture-tap-reset-selection-range.html`
- `fast/events/touch/gesture/gesture-scrollbar-touchpad-fling.html`
- `fast/events/touch/gesture/long-press-drag-drop-touch-editing-combined-in-iframe.html`
- `fast/events/touch/gesture/gesture-scroll-object-crash.html`
- `fast/events/touch/gesture/gesture-scrollbar-textarea.html`
- `fast/events/touch/gesture/touch-gesture-scroll-input-field.html`
- `fast/events/touch/gesture/gesture-tap-mouse-events.html`
- `fast/events/touch/gesture/gesture-tap-setrangetext-with-events.html`
- `fast/events/touch/gesture/no-context-menu-on-long-tap-alone.html`
- `fast/events/touch/gesture/gesture-scrollbar-mainframe.html`
- `fast/events/touch/gesture/gesture-tap-frame-overlap.html`
- `fast/events/touch/gesture/gesture-tap-active-state-hidden-iframe.html`
- `fast/events/touch/gesture/gesture-scroll-by-page.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-zoomed.html`
- `fast/events/touch/gesture/gesture-tap-hover-state-iframe.html`
- `fast/events/touch/gesture/gesture-dblclick.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page.html`
- `fast/events/touch/gesture/right-click-gestures-set-cursor-at-correct-position.html`
- `fast/events/touch/gesture/gesture-tap-frame-scrollbar.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-triggers-drag.html`
- `fast/events/touch/gesture/context-menu-on-two-finger-tap.html`
- `fast/events/touch/gesture/touch-gesture-scroll-listbox.html`
- `fast/events/touch/gesture/long-press-on-image-triggers-drag.html`
- `fast/events/touch/gesture/contextmenu-pointer-type-on-double-tap.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page-zoomed.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-in-iframe-triggers-drag.html`
- `fast/events/touch/gesture/gesture-scrollbar.html`
- `fast/events/touch/gesture/context-menu-on-long-tap.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-past-extent.html`
- `fast/events/touch/gesture/gesture-scrollbar-touchscreen-fling.html`
- `fast/events/touch/gesture/gesture-tap-near-iframe.html`
- `fast/events/touch/gesture/gesture-tap-click-common-ancestor.html`
- `fast/events/touch/gesture/gesture-tap-div-removed.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body.html`
- `fast/events/touch/gesture/long-press-drag-drop-touch-editing-combined.html`
- `fast/events/touch/gesture/gesture-tap-frame-removed.html`
- `fast/events/touch/gesture/gesture-tap-frame-scrolled.html`
- `fast/events/touch/gesture/gesture-tap-active-state-iframe.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page-past-extent.html`
- `fast/events/touch/gesture/gesture-click.html`
- `fast/events/touch/gesture/gesture-tap-on-hover-element.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe.html`
- `fast/events/touch/gesture/gesture-tap-paragraph-end.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-div.html`
- `fast/events/touch/gesture/gesture-tap-input-after-composition.html`
- `fast/events/touch/touch-stale-node-crash.html`
- `fast/events/touch/tap-highlight-color.html`
- `fast/events/touch/compositor-touch-hit-rects-trigger-commit.html`
- `fast/events/touch/page-scaled-touch-gesture-click.html`
- `fast/events/touch/touch-event-cancelable.html`
- `fast/events/touch/compositor-touch-hit-rects-non-composited-scroll-overflow-with-handler.html`
- `fast/events/touch/compositor-touch-hit-rects-visibility-hidden.html`
- `fast/events/touch/touch-inside-iframe.html`
- `fast/events/touch/basic-multi-touch-events-limited.html`
- `fast/events/touch/compositor-touch-hit-rects-animation.html`
- `fast/events/touch/touch-action-range-input.html`
- `fast/events/touch/compositor-touch-hit-rects-transform-changed-nolayout.html`
- `fast/events/touch/nested-document-with-touch-handler-detached-crash.html`
- `fast/events/touch/touch-action-range-input-crash.html`
- `fast/events/touch/compositor-touch-hit-rects-iframes.html`
- `fast/events/touch/touch-before-pressing-spin-button.html`
- `fast/events/touch/multi-touch-inside-iframes.html`
- `fast/events/touch/touch-rect-assert-first-layer-special.html`
- `fast/events/touch/touch-action-touch-handlers.html`
- `fast/events/touch/touch-scaled-scrolled.html`
- `fast/events/touch/touch-action-range-input-csp.html`
- `fast/events/touch/create-touch-event.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-image.html`
- `fast/events/touch/basic-single-touch-events.html`
- `fast/events/touch/multi-touch-grouped-targets.html`
- `wpt_internal/touch-action-axes/touch-action-axes-computed.html`
- `wpt_internal/touch-action-axes/touch-action-axes-touch.html`
- `wpt_internal/touch-action-axes/touch-action-axes-parsing.html`

</details>

## Regressions

**Passed**: 403 tests ran as expected, 27 didn't: 23 of them also fail without the feature. 1 is flaky in Chromium with or without the patch.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-30 06:48 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

438 tests: 388 passed, 8 skipped, 3 unexpected pass, 15 expected failures, 23 known failures, 1 flaky in Chromium.

### Didn't pass or didn't run

- `external/wpt/pointerevents/pointerevent_boundary_events_on_image_map.html`: **flaky in Chromium** (FAIL PASS). Fails now and then with or without this patch: 17 of 100 runs with the feature on, 20 of 100 with it off, 14 of 100 in plain Chromium. Checked December 30, 2026.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointer boundary events when the &lt;area&gt; is resized
    assert_equals: expected &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerover@img#img1, pointerenter@img#img1, pointerout@img#img1, pointerleave@img#img1, pointerleave@div#container]&quot; but got &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerleave@div#container]&quot;
  [FAIL] pointer boundary events when both &lt;area&gt; and &lt;img&gt; are resized
    assert_equals: expected &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerover@img#img1, pointerenter@img#img1, pointerout@img#img1, pointerleave@img#img1, pointerleave@div#container]&quot; but got &quot;[]&quot;
  [FAIL] pointer boundary events when usemap is modified
    assert_equals: expected &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerover@area#area2-1, pointerenter@map#map2, pointerenter@area#area2-1, pointerout@area#area2-1, pointerleave@area#area2-1, pointerleave@map#map2, pointerleave@div#container]&quot; but got &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerleave@div#container]&quot;
  [FAIL] pointer boundary events when new &lt;area&gt; is available
    assert_equals: expected &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerover@area#area1-2, pointerenter@area#area1-2, pointerout@area#area1-2, pointerleave@area#area1-2, pointerleave@map#map1, pointerleave@div#container]&quot; but got &quot;[pointerover@area#area1-1, pointerenter@div#container, pointerenter@map#map1, pointerenter@area#area1-1, pointermove@area#area1-1, pointerout@area#area1-1, pointerleave@area#area1-1, pointerleave@map#map1, pointerleave@div#container]&quot;
  Harness: the test ran to completion.</pre>

  </details>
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
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerrawupdate event is fired
    assert_equals: events received expected &quot;pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot; but got &quot;pointerrawupdate,pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Meta`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Control`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-auto-child-none_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=pointerdown`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Alt`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?pen`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-x_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_equals: scroll y offset should be 0 in the end of the test expected 0 but got 45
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
- `external/wpt/pointerevents/pointerevent_multiple_pointerover_no_pointer_movement.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE WARNING: The key &quot;initial-scale:1&quot; is not recognized and ignored.
  CONSOLE ERROR: Uncaught (in promise) TypeError: for input type of mouse and pen, we only support one device</pre>

  </details>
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
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=touchstart`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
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
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Shift`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `fast/events/touch/multi-touch-user-gesture.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test user gesture behavior during multi-finger touch events.
    assert_equals: expected &quot;touchstart@target1(false), touchstart@target2(false), touchmove@target1(false), touchmove@target2(false), touchend@target1(true), touchend@target2(true)&quot; but got &quot;touchstart@target1(true), touchstart@target2(true), touchmove@target1(true), touchmove@target2(true), touchend@target1(true), touchend@target2(true)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/events/touch/compositor-touch-hit-rects.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests verifies the hit test regions given to the compositor. It can only be run in DumpRenderTree. The outputted rects should cover the hit test regions of all the listed elements. Enable visualize mode to quickly validate graphically.
  normalFlow: layer(785x1530) has hit test rect (13,128 290x12)
  inlineOverflow: layer(785x1578) has hit test rect (13,145 17x1)
  inlineOverflow: layer(785x1578) has hit test rect (13,146 152x10)
  inlineOverflow: layer(785x1578) has hit test rect (13,156 41x10)
  inlineOverflow: layer(785x1578) has hit test rect (13,166 17x1)
  absoluteChildContainer: layer(785x1722) has hit test rect (13,172 290x12)
  absoluteChildContainer: layer(785x1722) has hit test rect (320,173 142x12)
  relativeChildContainer: layer(785x1802) has hit test rect (13,189 290x22)
  relativeChildContainer: layer(785x1802) has hit test rect (314,199 142x12)
  fixed: layer(52x12) has hit test rect (0,0 52x12)
  translate: layer(288x12) has hit test rect (0,0 288x12)
  translate: layer(785x1930) has hit test rect (13,216 290x14)
  transform2d: layer(785x2010) has hit test rect (16,236 284x20)
  overhangingContainer: layer(785x2058) has hit test rect (13,262 290x12)</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `fast/events/touch/compositor-touch-hit-rects-list-translate.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  list: layer(800x600) has hit test rect (13,10 290x14)
  list: layer(800x600) has hit test rect (354,11 248x12)
  list: layer(800x600) has hit test rect (341,12 5x10)</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `fast/events/touch/compositor-touch-hit-rects-continuation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests verifies the hit test regions given to the compositor specifically for continuation case. It can only be run in DumpRenderTree.
  continuation: layer(800x600) has hit test rect (14,80 100x10)
  continuation: layer(800x600) has hit test rect (13,90 290x12)
  continuation: layer(800x600) has hit test rect (13,102 120x10)</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/crashtests/longpress-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `external/wpt/pointerevents/pointerevent_lostpointercapture_remove_setcapture_node.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/pointerevents/compat/pointerevent_touch_target_after_pointerdown_target_removed.tentative.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/pointerevents/pointerevent_touch-action-rotated-divs_touch-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_predicted_coalesced_targets-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_subdoc_while_parent_doc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_multiple_primary_pointers_boundary_events-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_parent_doc_while_subdoc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_pointerleave_pen-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/persistentDeviceId/persistentdeviceid-is-unique-manual.tentative.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerlock/pointerevent_getPredictedEvents_when_pointerlocked-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>388 passed</summary>

- `external/wpt/pointerevents/pointerlock/pointerevent_pointerrawupdate_in_pointerlock.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_movementxy_with_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_after_pointercapture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_getCoalescedEvents_when_pointerlocked.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_supercedes_capture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_in_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_coordinates_when_locked.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_on_chorded_mouse_button_when_locked.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-mouse-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/pointer-event-has-persistentdeviceid-from-pointer-event-init.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-event.tentative.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-none_touch.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-on-object.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault-passive.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_root_element_in_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_touch-action_two-finger_interaction.html`
- `external/wpt/pointerevents/compat/pointerevent_compat-mouse-events-when-removing-nodes.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_slot_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?mouse`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-on-scrollbar.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-updown-events.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?touch`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_host_of_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault.html`
- `external/wpt/pointerevents/bugs/drag_on_added_range_input.html`
- `external/wpt/pointerevents/bugs/events_after_lostpointercapture_remove_setcapture_node.html`
- `external/wpt/pointerevents/parsing/touch-action-invalid.html`
- `external/wpt/pointerevents/parsing/touch-action-valid.html`
- `external/wpt/pointerevents/parsing/touch-action-computed.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_changes_pointer_capture.https.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_document_same_origin.tentative.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_parent.https.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-button-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_coalesced_movement.https.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?touch`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?mouse`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?touch`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_remove_target.https.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_flush_pointercapture.https.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_range_input.html?mouse`
- `external/wpt/pointerevents/pointerevent_root_hit_test.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?touch`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_drag.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_mouse_pointercapture_inactivate_pointer.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_at_implicit_release_hoverable_pointers.html`
- `external/wpt/pointerevents/pointerevent_touch-adjustment_click_target.html`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-auxclick`
- `external/wpt/pointerevents/pointerevent_change-touch-action-onpointerdown_touch.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_shadow_host.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_does_not_bubble.html`
- `external/wpt/pointerevents/idlharness.https.window.html`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?pen`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?pen`
- `external/wpt/pointerevents/pointermove_after_pointerover_target_removed.tentative.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_drag_mouse.html`
- `external/wpt/pointerevents/pointerevent_on_event_handlers.html`
- `external/wpt/pointerevents/pointerup_button_value_matches_corresponding_pointerdown.html`
- `external/wpt/pointerevents/pointerevent_touch-action-single-axis_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerout_received_once.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?pen`
- `external/wpt/pointerevents/pointerevent_setpointercapture_disconnected.html`
- `external/wpt/pointerevents/pointerevent_range_input.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?pen`
- `external/wpt/pointerevents/pointerevent_setpointercapture_relatedtarget.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-modified_touch.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-custom-element.html`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?touch`
- `external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html`
- `external/wpt/pointerevents/pointerevent_touch-action-none-on-body-when-style-propagates-to-viewport_touch.html`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen-right`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=pointerdown`
- `external/wpt/pointerevents/pointerevent_touch-action-illegal.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?touch`
- `external/wpt/pointerevents/inheritance.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?touch`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_is_first.html`
- `external/wpt/pointerevents/pointerevent_pointerout_pen.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?mouse`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen-right`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_click.html`
- `external/wpt/pointerevents/pointerevent_touch-action-span-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-mouse.html`
- `external/wpt/pointerevents/pointerevent_pointerout_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?pen`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-none-css_touch.html`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?pen`
- `external/wpt/pointerevents/predicted_events_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_inactive_button_mouse.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?pen`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?pen`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?pen`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?touch`
- `external/wpt/pointerevents/pointerevent_bubble_mousedown_mouseup_different_target.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?touch`
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_pointermove_on_chorded_mouse_button.html`
- `external/wpt/pointerevents/pointer_boundary_events_after_removing_last_over_element_through_innerhtml.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendants.html`
- `external/wpt/pointerevents/pointerevent_root_computed_style.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_highest-parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=area`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll.html`
- `external/wpt/pointerevents/pointerevent_touch-action-auto-css_touch.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?touch`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?touch`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-y-css_touch.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_touch-propagates-when-target-is-video_touch.html`
- `external/wpt/pointerevents/pointerevent-boundary-event-target-when-hover-generates-content-under-pointer.html`
- `external/wpt/pointerevents/pointerevent_capture_touch_and_release_at_got_capture.html`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-click`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll_visible_descendant.html`
- `external/wpt/pointerevents/pointerevent_constructor.html`
- `external/wpt/pointerevents/pointerevent_pointerId_scope.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-scrollbar.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?mouse`
- `external/wpt/pointerevents/pointerevent_mouse_capture_change_hover.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?touch`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_reappending_last_over_target.html`
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?mouse`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?touch`
- `external/wpt/pointerevents/pointerevent_movementxy.html?mouse`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?pen`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?pen`
- `external/wpt/pointerevents/pointerevent_tiltX_tiltY_to_azimuth_altitude.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node_in_shadow_dom.html`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_capture_suppressing_mouse.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?touch`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-up-css_touch.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_movementxy.html?pen`
- `external/wpt/pointerevents/pointerevent_setpointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent-drag-interaction.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?mouse`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-left-css_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_iframe-touch-action-none_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/touch-scroll-axis-lock-with-scroll-chain.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?touch`
- `external/wpt/pointerevents/pointerevent_capture_mouse.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?mouse`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_touch-action-keyboard.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_movementxy.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_child.https.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-down-css_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen`
- `external/wpt/pointerevents/mouse-pointer-boundary-events-for-shadowdom.html`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_removing_last_over_element.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-right-css_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-overflow-hidden_touch.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_before_pointerrawupdate.https.html`
- `external/wpt/pointerevents/pointerevent_after_target_removed_from_slot.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-css_touch.html`
- `external/wpt/pointerevents/pointerevent_bubble_ancestors_none.html`
- `external/wpt/pointerevents/pointerevent_capture_mouse_and_release_and_capture_again.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?pen`
- `external/wpt/pointerevents/pointerevent_constructor.https.html`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=`
- `external/wpt/pointerevents/pointerevent_multi_touch_pointerdown_prevented.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-shadow-dom.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerenter_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendant_over.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerout_no_pointer_movement.html`
- `external/wpt/pointerevents/pointerevent_touch-action-table-none-test_touch.html`
- `external/wpt/pointerevents/touch-action-with-swipe-dir-change.html?touch`
- `external/wpt/pointerevents/pointerevent_bubble_display_none.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?touch`
- `external/wpt/pointerevents/predicted_events_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_touch-action-visibility_touch.html`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointercapture-not-lost-in-chorded-buttons.html`
- `external/wpt/pointerevents/pointerevent_pointermove.html`
- `external/wpt/css/css-writing-modes/parsing/text-orientation-computed.html`
- `external/wpt/css/css-writing-modes/parsing/writing-mode-computed.html`
- `external/wpt/css/css-writing-modes/parsing/unicode-bidi-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/unicode-bidi-computed.html`
- `external/wpt/css/css-writing-modes/parsing/unicode-bidi-valid.html`
- `external/wpt/css/css-writing-modes/parsing/writing-mode-valid.html`
- `external/wpt/css/css-writing-modes/parsing/text-combine-upright-valid.html`
- `external/wpt/css/css-writing-modes/parsing/direction-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/text-orientation-valid.html`
- `external/wpt/css/css-writing-modes/parsing/writing-mode-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/direction-computed.html`
- `external/wpt/css/css-writing-modes/parsing/text-combine-upright-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/text-combine-upright-computed.html`
- `external/wpt/css/css-writing-modes/parsing/text-orientation-invalid.html`
- `external/wpt/css/css-writing-modes/parsing/direction-valid.html`
- `fast/events/touch/create-touch-event.html`
- `fast/events/touch/touch-handler-assert-input-range.html`
- `fast/events/touch/touch-slider.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-text.html`
- `fast/events/touch/multi-touch-inside-iframes.html`
- `fast/events/touch/touch-action-range-input.html`
- `fast/events/touch/layout-triggers.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-image.html`
- `fast/events/touch/touch-user-gesture.html`
- `fast/events/touch/compositor-touch-hit-rects-svg.html`
- `fast/events/touch/touch-hit-test-crash.html`
- `fast/events/touch/basic-single-touch-events.html`
- `fast/events/touch/touch-action-range-input-crash.html`
- `fast/events/touch/touch-handler-iframe-unload-assert.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-in-iframe-triggers-drag.html`
- `fast/events/touch/gesture/context-menu-on-long-tap.html`
- `fast/events/touch/gesture/gesture-click-on-inline-continations.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-div.html`
- `fast/events/touch/gesture/gesture-scrollbar-mainframe.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe-editable.html`
- `fast/events/touch/gesture/long-press-on-link-triggers-drag.html`
- `fast/events/touch/gesture/gesture-scrollbar.html`
- `fast/events/touch/gesture/gesture-tap-on-hover-element.html`
- `fast/events/touch/gesture/gesture-tap-hover-state-iframe.html`
- `fast/events/touch/gesture/gesture-tap-active-state-iframe.html`
- `fast/events/touch/gesture/double-tap-select-prevent-default.html`
- `fast/events/touch/gesture/gesture-tap-reset-selection-range.html`
- `fast/events/touch/gesture/gesture-scrollbar-touchpad-fling.html`
- `fast/events/touch/gesture/long-press-selects-word-when-touch-editing-enabled.html`
- `fast/events/touch/gesture/gesture-tap-result.html`
- `fast/events/touch/gesture/gesture-scrollbar-textarea.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-yhidden.html`
- `fast/events/touch/gesture/gesture-scroll.html`
- `fast/events/touch/gesture/gesture-click.html`
- `fast/events/touch/gesture/tap-target-matches-active.html`
- `fast/events/touch/gesture/gesture-dblclick.html`
- `fast/events/touch/gesture/gesture-tap-cancel-hover-state.html`
- `fast/events/touch/gesture/focus-selectionchange-on-tap.html`
- `fast/events/touch/gesture/touch-gesture-scroll-input-field.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-zoomed.html`
- `fast/events/touch/gesture/gesture-tap-setrangetext-with-events.html`
- `fast/events/touch/gesture/long-press-focuses-frame.html`
- `fast/events/touch/gesture/context-menu-on-two-finger-tap.html`
- `fast/events/touch/gesture/gesture-tap-hover-clear.html`
- `fast/events/touch/gesture/gesture-tap-mouse-events.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-iframe.html`
- `fast/events/touch/gesture/double-tap-zoom-touch-action-none.html`
- `fast/events/touch/gesture/gesture-tap-frame-scrolled.html`
- `fast/events/touch/gesture/long-press-drag-drop-touch-editing-combined-in-iframe.html`
- `fast/events/touch/gesture/gesture-tap-frame-move.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div.html`
- `fast/events/touch/gesture/gesture-tap-paragraph-end.html`
- `fast/events/touch/gesture/touch-gesture-scroll-multiply-nested-div-past-extent.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe-past-extent.html`
- `fast/events/touch/gesture/long-press-drag-drop-touch-editing-combined.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page-past-extent.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-past-extent-diagonally.html`
- `fast/events/touch/gesture/gesture-tap-click-common-ancestor.html`
- `fast/events/touch/gesture/touch-gesture-fling-with-page-scale.html`
- `fast/events/touch/gesture/touch-gesture-scroll-iframe.html`
- `fast/events/touch/gesture/long-press-on-image-triggers-drag.html`
- `fast/events/touch/gesture/gesture-tap-div-removed.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-in-nested-iframes-triggers-drag.html`
- `fast/events/touch/gesture/touch-gesture-fully-scrolled-iframe-propagates.html`
- `fast/events/touch/gesture/gesture-scroll-by-page.html`
- `fast/events/touch/gesture/gesture-tap-scrolled.html`
- `fast/events/touch/gesture/no-context-menu-on-long-tap-alone.html`
- `fast/events/touch/gesture/gesture-tap-input-after-composition.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-propagated.html`
- `fast/events/touch/gesture/long-press-on-draggable-element-triggers-drag.html`
- `fast/events/touch/gesture/right-click-gestures-set-cursor-at-correct-position.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body-xhidden.html`
- `fast/events/touch/gesture/gesture-tap-near-iframe.html`
- `fast/events/touch/gesture/contextmenu-pointer-type-on-double-tap.html`
- `fast/events/touch/gesture/gesture-tap-frame-removed.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page-zoomed.html`
- `fast/events/touch/gesture/gesture-tap-active-state-hidden-iframe.html`
- `fast/events/touch/gesture/gesture-tap-frame-scrollbar.html`
- `fast/events/touch/gesture/gesture-scroll-object-crash.html`
- `fast/events/touch/gesture/context-menu-on-long-press.html`
- `fast/events/touch/gesture/gesture-scrollbar-touchscreen-fling.html`
- `fast/events/touch/gesture/touch-gesture-scroll-div-past-extent.html`
- `fast/events/touch/gesture/gesture-tap-frame-overlap.html`
- `fast/events/touch/gesture/touch-gesture-scroll-page.html`
- `fast/events/touch/gesture/context-menu-on-two-finger-tap-iframe.html`
- `fast/events/touch/gesture/touch-gesture-noscroll-body.html`
- `fast/events/touch/gesture/touch-gesture-scroll-listbox.html`
- `fast/events/touch/gesture/gesture-tap-mouse-events-between-frames.html`
- `fast/events/touch/gesture/gesture-tap-active-state.html`
- `fast/events/touch/touch-latched-scroll-node-removed.html`
- `fast/events/touch/compositor-touch-hit-rects-visibility-hidden.html`
- `fast/events/touch/touch-action-preventDefault.html`
- `fast/events/touch/compositor-touch-hit-rects-img-element.html`
- `fast/events/touch/touch-event-source-device-event-sender.html`
- `fast/events/touch/multi-touch-partial-sequence.html`
- `fast/events/touch/compositor-touch-hit-rects-animation.html`
- `fast/events/touch/touch-target-move-documents.html`
- `fast/events/touch/tap-highlight-color.html`
- `fast/events/touch/compositor-touch-hit-rects-non-composited-scroll.html`
- `fast/events/touch/compositor-touch-hit-rects-with-negative-child.html`
- `fast/events/touch/basic-multi-touch-events.html`
- `fast/events/touch/compositor-touch-hit-rects-table.html`
- `fast/events/touch/touch-target.html`
- `fast/events/touch/compositor-touch-hit-rects-iframes.html`
- `fast/events/touch/touch-inside-iframe-scrolled.html`
- `fast/events/touch/touch-target-removed-crash.html`
- `fast/events/touch/touch-before-pressing-spin-button.html`
- `fast/events/touch/send-oncancel-event.html`
- `fast/events/touch/touch-action-touch-handlers.html`
- `fast/events/touch/compositor-touch-hit-rects-transform-changed-nolayout.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-foreign-object.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-root.html`
- `fast/events/touch/basic-multi-touch-events-limited.html`
- `fast/events/touch/touch-action-double-remove.html`
- `fast/events/touch/multi-touch-timestamp.html`
- `fast/events/touch/compositor-touch-hit-rects-squashing.html`
- `fast/events/touch/touch-inside-iframe.html`
- `fast/events/touch/scroll-without-mouse-lacks-mousemove-events.html`
- `fast/events/touch/compositor-touch-hit-rects-scroll.html`
- `fast/events/touch/compositor-touch-hit-rects-list-no-translate.html`
- `fast/events/touch/touch-scaled-scrolled.html`
- `fast/events/touch/touch-stale-node-crash.html`
- `fast/events/touch/compositor-touch-hit-rects-svg-container.html`
- `fast/events/touch/touch-event-target-crash.html`
- `fast/events/touch/touch-target-limited.html`
- `fast/events/touch/compositor-touch-hit-rects-global.html`
- `fast/events/touch/touch-rect-crash-on-unpromote-layer.html`
- `fast/events/touch/compositor-touch-hit-rects-trigger-commit.html`
- `fast/events/touch/multi-touch-grouped-targets.html`
- `fast/events/touch/compositor-touch-hit-rects-update-svg.html`
- `fast/events/touch/touch-fractional-coordinates.html`
- `fast/events/touch/page-scaled-touch-gesture-click.html`
- `fast/events/touch/touch-rect-assert-first-layer-special.html`
- `fast/events/touch/touch-browser-zoom-scales-radius.html`
- `fast/events/touch/empty-iframe-touch-hit-rects-crash.html`
- `fast/events/touch/compositor-touch-hit-rects-non-composited-scroll-overflow-with-handler.html`
- `fast/events/touch/touch-coords-in-zoom-and-scroll.html`
- `fast/events/touch/multi-touch-inside-nested-iframes.html`
- `fast/events/touch/compositor-touch-hit-rects-iframe-disappears.html`
- `fast/events/touch/touch-slider-no-js-touch-listener.html`
- `fast/events/touch/touch-handler-iframe-plugin-assert.html`
- `fast/events/touch/touch-over-hidden-iframe.html`
- `fast/events/touch/touch-event-cancelable.html`
- `fast/events/touch/touch-action-range-input-csp.html`
- `fast/events/touch/compositor-touch-hit-rects-many.html`
- `fast/events/touch/touch-input-element-change-documents.html`
- `fast/events/touch/nested-document-with-touch-handler-detached-crash.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

No new parsing beyond two keywords in the existing keyword table, gated on the runtime feature. They become `pan-x` or `pan-y` when the style is computed, so hit testing, the compositor, and the browser process see only values that they already know. No new allocations, pointers, IPC, or cross-origin behavior, and no script runs.

The patch had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
