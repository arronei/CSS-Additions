# CSS Hit Area patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

285/259 proposal tests; web_tests: 16 tests ran as expected, 1 didn't: New failures: wpt_internal/hit-area/hit-area-input.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

34 tests: 29 passed, 3 skipped, 2 failed.

#### Didn't pass or didn't run

- `hit-area/tests/hit-area-input.html`: **failed** (20/22 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>harness TIMEOUT: null
  FAIL  the wheel in the area of a scroller scrolls it
  assert_true: the wheel scrolls the element that is hit (#hit-testing, Γ&#199;&#163;used wherever the result of hit testing is usedΓ&#199;&#165;) expected true got false
  TIMEOUT  dragging over an ancestorΓ&#199;&#214;s text in the area selects it
  Test timed out</pre>

  </details>
- `wpt_internal/hit-area/hit-area-input.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the wheel in the area of a scroller scrolls it
    assert_true: the wheel scrolls the element that is hit (#hit-testing, “used wherever the result of hit testing is used”) expected true got false
  [FAIL] the area is a drop target
    assert_in_array: an element with an extended area is a larger drop target (#unchanged, Drops) value &quot;dragenter a&quot; not in array [&quot;dragstart source&quot;, &quot;dragenter stage&quot;]
  [FAIL] a drag that starts in the area drags the element
    assert_array_equals: a press in the area starts dragging the element (#hit-testing, drag events) lengths differ, expected array [&quot;dragstart a&quot;] length 1, got [] length 0
  [FAIL] the offset and position of an event left of and above the box
    assert_array_equals: offsets are from the padding edge of the box, so they can be negative or larger than it (#unchanged, CSSOM View) lengths differ, expected array [&quot;pointerdown -25 -20&quot;, &quot;mousedown -25 -20&quot;, &quot;click -25 -20&quot;] length 3, got [] length 0
  [FAIL] the offset and position of an event right of and below it
    assert_array_equals: offsets are from the padding edge of the box, so they can be negative or larger than it (#unchanged, CSSOM View) lengths differ, expected array [&quot;pointerdown 45 50&quot;, &quot;mousedown 45 50&quot;, &quot;click 45 50&quot;] length 3, got [] length 0
  [FAIL] dragging over an ancestor’s text in the area selects it
    assert_array_equals: beside the text the element is hit, and over the text its ancestor (#hit-testing, step 2) lengths differ, expected array [&quot;mousedown a&quot;, &quot;mousedown p&quot;] length 2, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `hit-area/tests/hit-area-clipping.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  the area doesnΓ&#199;&#214;t cover an ancestorΓ&#199;&#214;s scrollbar
  this subtest needs scrollbars that take space</pre>

  </details>
- `hit-area/tests/hit-area-touch.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  a tap in the area goes to the element
  this subtest needs a test runner that sends touches
  PRECONDITION_FAILED  touch-action: none applies in the area
  this subtest needs a test runner that sends touches
  PRECONDITION_FAILED  touch-action of an ancestor counts in the area too
  this subtest needs a test runner that sends touches</pre>

  </details>
- `wpt_internal/hit-area/hit-area-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>29 passed</summary>

- `hit-area/tests/hit-area-ancestors.html` (35/35 subtests)
- `hit-area/tests/hit-area-animation.html` (13/13 subtests)
- `hit-area/tests/hit-area-arbitration.html` (7/7 subtests)
- `hit-area/tests/hit-area-area.html` (46/46 subtests)
- `hit-area/tests/hit-area-events.html` (4/4 subtests)
- `hit-area/tests/hit-area-fragments.html` (4/4 subtests)
- `hit-area/tests/hit-area-nearest.html` (15/15 subtests)
- `hit-area/tests/hit-area-paint.html` (1/1 subtests)
- `hit-area/tests/hit-area-parsing.html` (25/25 subtests)
- `hit-area/tests/hit-area-size.html` (7/7 subtests)
- `hit-area/tests/hit-area-transforms.html` (14/14 subtests)
- `hit-area/tests/hit-area-unchanged.html` (6/6 subtests)
- `hit-area/tests/hit-area-values.html` (60/60 subtests)
- `wpt_internal/hit-area/hit-area-size.html`
- `wpt_internal/hit-area/hit-area-arbitration.html`
- `wpt_internal/hit-area/hit-area-ancestors.html`
- `wpt_internal/hit-area/hit-area-area.html`
- `wpt_internal/hit-area/hit-area-parsing.html`
- `wpt_internal/hit-area/hit-area-nearest.html`
- `wpt_internal/hit-area/hit-area-animation.html`
- `wpt_internal/hit-area/hit-area-clipping.html`
- `wpt_internal/hit-area/hit-area-values.html`
- `wpt_internal/hit-area/edge-cases.html`
- `wpt_internal/hit-area/hit-area-transforms.html`
- `wpt_internal/hit-area/hit-area-events.html`
- `wpt_internal/hit-area/hit-area-touch.html`
- `wpt_internal/hit-area/hit-area-unchanged.html`
- `wpt_internal/hit-area/hit-area-paint.html`
- `wpt_internal/hit-area/hit-area-fragments.html`

</details>

### Memory safety: Not passed

536 tests ran as expected, 28 didn't: 23 of them also fail without the feature. New failures: wpt_internal/hit-area/hit-area-input.html, external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

574 tests: 522 passed, 10 skipped, 3 unexpected pass, 12 expected failures, 23 known failures, 2 flaky, 2 failed.

#### Didn't pass or didn't run

- `wpt_internal/hit-area/hit-area-input.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the wheel in the area of a scroller scrolls it
    assert_true: the wheel scrolls the element that is hit (#hit-testing, “used wherever the result of hit testing is used”) expected true got false
  [FAIL] the area is a drop target
    assert_in_array: an element with an extended area is a larger drop target (#unchanged, Drops) value &quot;dragenter a&quot; not in array [&quot;dragstart source&quot;, &quot;dragenter stage&quot;]
  [FAIL] a drag that starts in the area drags the element
    assert_array_equals: a press in the area starts dragging the element (#hit-testing, drag events) lengths differ, expected array [&quot;dragstart a&quot;] length 1, got [] length 0
  [FAIL] the offset and position of an event left of and above the box
    assert_array_equals: offsets are from the padding edge of the box, so they can be negative or larger than it (#unchanged, CSSOM View) lengths differ, expected array [&quot;pointerdown -25 -20&quot;, &quot;mousedown -25 -20&quot;, &quot;click -25 -20&quot;] length 3, got [] length 0
  [FAIL] the offset and position of an event right of and below it
    assert_array_equals: offsets are from the padding edge of the box, so they can be negative or larger than it (#unchanged, CSSOM View) lengths differ, expected array [&quot;pointerdown 45 50&quot;, &quot;mousedown 45 50&quot;, &quot;click 45 50&quot;] length 3, got [] length 0
  [FAIL] dragging over an ancestor’s text in the area selects it
    assert_array_equals: beside the text the element is hit, and over the text its ancestor (#hit-testing, step 2) lengths differ, expected array [&quot;mousedown a&quot;, &quot;mousedown p&quot;] length 2, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Attributes of boundary events during dragging mouse
    assert_equals: Pointer boundary events should have the state of primary button pressed expected &quot;[{ type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}]&quot; but got &quot;[{ type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerout\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerleave\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerover\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}, { type: \\&quot;pointerenter\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: -1, buttons: 1, pointerId: 1, pointerType: \\&quot;mouse\\&quot;}]&quot;
  [FAIL] Attributes of boundary events during dragging mouse 1
    assert_equals: Mouse boundary events should have the state of primary button pressed expected &quot;[{ type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div2\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: 0, buttons: 1]&quot; but got &quot;[{ type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div0\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseout\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseleave\\&quot;, target: &lt;div id=\\&quot;div1\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div3\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div4\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseover\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: 0, buttons: 1, { type: \\&quot;mouseenter\\&quot;, target: &lt;div id=\\&quot;div5\\&quot;&gt;, button: 0, buttons: 1]&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_coalesced_movement.https.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointermove getCoalescedEvents movementX/Y should add up to main event&#39;s movementX/Y
    assert_array_equals: Coalesced event motion should add up to main event motion expected property 0 to be 0 but got 20 (expected array [0, 0] got [20, 20])
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerleave_does_not_bubble.html`: **flaky** (TIMEOUT PASS). Passed on a retry: TIMEOUT PASS.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Shift`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=touchstart`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_multiple_pointerover_no_pointer_movement.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE WARNING: The key &quot;initial-scale:1&quot; is not recognized and ignored.
  CONSOLE ERROR: Uncaught (in promise) TypeError: for input type of mouse and pen, we only support one device</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?pen`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_click_on_chorded_mouse_button.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Chorded button sequence L-down M-down M-up L-up
    assert_equals: received click-like events expected &quot;{type: auxclick, button: 1, buttons: 1},{type: click, button: 0, buttons: 0}&quot; but got &quot;{type: auxclick, button: 1, buttons: 1}&quot;
  [FAIL] Chorded button sequence M-down L-down L-up M-up
    assert_equals: received click-like events expected &quot;{type: click, button: 0, buttons: 4},{type: auxclick, button: 1, buttons: 0}&quot; but got &quot;{type: click, button: 0, buttons: 4}&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-y_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_fractional_coordinates_untrusted.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-auto-child-none_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Alt`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_touch-action-svg-none-test_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test in SVG
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointermove_after_pointerup_target_removed.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointermove after pointerup which deletes the overlay should not keep expanding selection
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] pointermove after pointerup which deletes the overlay and move focus to the button should not keep expanding selection
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=pointerdown`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Meta`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_origin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/pointerevents/compat/pointerevent_mouseevent_key_pressed.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Control`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerrawupdate event is fired
    assert_equals: events received expected &quot;pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot; but got &quot;pointerrawupdate,pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-x_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_equals: scroll y offset should be 0 in the end of the test expected 0 but got 45
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/css/cssom-view/scrollIntoView-fixed.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] [Box B] scrollIntoView from unscrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 100 +/- 20 but got 0
  [FAIL] [Box D] scrollIntoView from scrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 740 +/- 20 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/crashtests/longpress-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `external/wpt/pointerevents/compat/pointerevent_touch_target_after_pointerdown_target_removed.tentative.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/pointerevents/pointerevent_lostpointercapture_remove_setcapture_node.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/1289222 external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html [ Skip Timeout ]`)
- `external/wpt/pointerevents/pointerlock/pointerevent_getPredictedEvents_when_pointerlocked-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_predicted_coalesced_targets-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_multiple_primary_pointers_boundary_events-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_pointerleave_pen-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_subdoc_while_parent_doc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/persistentDeviceId/persistentdeviceid-is-unique-manual.tentative.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_touch-action-rotated-divs_touch-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_parent_doc_while_subdoc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/hit-area/hit-area-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>522 passed</summary>

- `wpt_internal/hit-area/edge-cases.html`
- `wpt_internal/hit-area/hit-area-size.html`
- `wpt_internal/hit-area/hit-area-ancestors.html`
- `wpt_internal/hit-area/hit-area-nearest.html`
- `wpt_internal/hit-area/hit-area-fragments.html`
- `wpt_internal/hit-area/hit-area-clipping.html`
- `wpt_internal/hit-area/hit-area-paint.html`
- `wpt_internal/hit-area/hit-area-area.html`
- `wpt_internal/hit-area/hit-area-transforms.html`
- `wpt_internal/hit-area/hit-area-parsing.html`
- `wpt_internal/hit-area/hit-area-arbitration.html`
- `wpt_internal/hit-area/hit-area-events.html`
- `wpt_internal/hit-area/hit-area-values.html`
- `wpt_internal/hit-area/hit-area-animation.html`
- `wpt_internal/hit-area/hit-area-touch.html`
- `wpt_internal/hit-area/hit-area-unchanged.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerrawupdate_in_pointerlock.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_after_pointercapture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_on_chorded_mouse_button_when_locked.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_in_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_movementxy_with_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_getCoalescedEvents_when_pointerlocked.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_supercedes_capture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_coordinates_when_locked.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-mouse-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/pointer-event-has-persistentdeviceid-from-pointer-event-init.tentative.html`
- `external/wpt/pointerevents/pointerevent_constructor.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendant_over.html`
- `external/wpt/pointerevents/bugs/events_after_lostpointercapture_remove_setcapture_node.html`
- `external/wpt/pointerevents/bugs/drag_on_added_range_input.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?touch`
- `external/wpt/pointerevents/compat/pointerevent_touch-action_two-finger_interaction.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-updown-events.html`
- `external/wpt/pointerevents/compat/pointerevent_compat-mouse-events-when-removing-nodes.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault-passive.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?touch`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_host_of_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?mouse`
- `external/wpt/pointerevents/compat/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-on-object.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_root_element_in_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_slot_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-on-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=`
- `external/wpt/pointerevents/pointerevent_touch-action-none-css_touch.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?pen`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-custom-element.html`
- `external/wpt/pointerevents/pointerevent_mouse_pointercapture_inactivate_pointer.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?pen`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendants.html`
- `external/wpt/pointerevents/pointerevent_touch-adjustment_click_target.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_flush_pointercapture.https.html`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent_change-touch-action-onpointerdown_touch.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?pen`
- `external/wpt/pointerevents/parsing/touch-action-computed.html`
- `external/wpt/pointerevents/parsing/touch-action-invalid.html`
- `external/wpt/pointerevents/parsing/touch-action-valid.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_document_same_origin.tentative.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?pen`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_relatedtarget.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_setpointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-shadow-dom.html`
- `external/wpt/pointerevents/pointerevent_pointerleave_after_pointercancel_touch.html`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerout_no_pointer_movement.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?mouse`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?pen`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse`
- `external/wpt/pointerevents/mouse-pointer-boundary-events-for-shadowdom.html`
- `external/wpt/pointerevents/pointerevent_touch-action-mouse.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-right-css_touch.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?pen`
- `external/wpt/pointerevents/pointerevent_multi_touch_pointerdown_prevented.html`
- `external/wpt/pointerevents/pointerevent_touch-propagates-when-target-is-video_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-none-on-body-when-style-propagates-to-viewport_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-span-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-table-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_bubble_display_none.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node.html`
- `external/wpt/pointerevents/pointerevent_pointerout_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.html`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_capture_suppressing_mouse.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-up-css_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen-right`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=pointerdown`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_drag_mouse.html`
- `external/wpt/pointerevents/pointerevent_pointerenter_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_mouse_capture_change_hover.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-modified_touch.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointermove_on_chorded_mouse_button.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-y-css_touch.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll_visible_descendant.html`
- `external/wpt/pointerevents/pointerevent_root_hit_test.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?pen`
- `external/wpt/pointerevents/pointerevent_capture_mouse_and_release_and_capture_again.html`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?pen`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-button-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_tiltX_tiltY_to_azimuth_altitude.html`
- `external/wpt/pointerevents/pointerevent_pointerout_received_once.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_iframe-touch-action-none_touch.html`
- `external/wpt/pointerevents/pointerevent_constructor.https.html`
- `external/wpt/pointerevents/pointerevent_on_event_handlers.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_before_pointerrawupdate.https.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-keyboard.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_boundary_events_at_implicit_release_hoverable_pointers.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_on_image_map.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?mouse`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?mouse`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_changes_pointer_capture.https.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?mouse`
- `external/wpt/pointerevents/touch-scroll-axis-lock-with-scroll-chain.html?touch`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?touch`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_reappending_last_over_target.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_is_first.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_disconnected.html`
- `external/wpt/pointerevents/pointerevent_capture_mouse.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?pen`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_click.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_remove_target.https.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-none_touch.html`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_range_input.html?mouse`
- `external/wpt/pointerevents/pointerevent_after_target_removed_from_slot.html?mouse`
- `external/wpt/pointerevents/touch-action-with-swipe-dir-change.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerout_pen.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?pen`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-auxclick`
- `external/wpt/pointerevents/pointerevent_bubble_mousedown_mouseup_different_target.html`
- `external/wpt/pointerevents/pointerevent_root_computed_style.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-single-axis_touch.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?touch`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_drag.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_child.https.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_parent.https.html`
- `external/wpt/pointerevents/pointermove_after_pointerover_target_removed.tentative.html`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-click`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-left-css_touch.html`
- `external/wpt/pointerevents/pointerevent_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-not-lost-in-chorded-buttons.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node_in_shadow_dom.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_highest-parent-none_touch.html`
- `external/wpt/pointerevents/inheritance.html`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?mouse`
- `external/wpt/pointerevents/pointerevent_capture_touch_and_release_at_got_capture.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?touch`
- `external/wpt/pointerevents/idlharness.https.window.html`
- `external/wpt/pointerevents/pointerevent_touch-action-visibility_touch.html`
- `external/wpt/pointerevents/pointerevent_pointermove.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-down-css_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-css_touch.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?pen`
- `external/wpt/pointerevents/predicted_events_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?mouse`
- `external/wpt/pointerevents/pointerevent_bubble_ancestors_none.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?touch`
- `external/wpt/pointerevents/pointerup_button_value_matches_corresponding_pointerdown.html`
- `external/wpt/pointerevents/pointer_boundary_events_after_removing_last_over_element_through_innerhtml.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_inactive_button_mouse.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_movementxy.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?mouse`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=area`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?touch`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?mouse`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen-right`
- `external/wpt/pointerevents/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_removing_last_over_element.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?pen`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?pen`
- `external/wpt/pointerevents/pointerevent-drag-interaction.html`
- `external/wpt/pointerevents/pointerevent_touch-action-overflow-hidden_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-illegal.html`
- `external/wpt/pointerevents/pointerevent-boundary-event-target-when-hover-generates-content-under-pointer.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_shadow_host.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?touch`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-auto-css_touch.html`
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_range_input.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerId_scope.html`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_parent-none_touch.html`
- `external/wpt/css/cssom-view/offsetTopLeft-border-box.html`
- `external/wpt/css/cssom-view/elementFromPoint-002.html`
- `external/wpt/css/cssom-view/Screen-pixelDepth-Screen-colorDepth001.html`
- `external/wpt/css/cssom-view/elementsFromPoint-iframes.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-computed.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-invalid.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-valid.html`
- `external/wpt/css/cssom-view/smooth-scroll-nonstop.html`
- `external/wpt/css/cssom-view/subpixel-sizes-and-offsets.tentative.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-scroll.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-ltr.html`
- `external/wpt/css/cssom-view/MediaQueryListEvent.html`
- `external/wpt/css/cssom-view/offsetTopLeft-table-caption.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple.html`
- `external/wpt/css/cssom-view/matchMedia-display-none-iframe.html`
- `external/wpt/css/cssom-view/elementFromPoint-ua-shadowroot-crash.html`
- `external/wpt/css/cssom-view/HTMLImageElement-x-and-y-ignore-transforms.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline-002.html`
- `external/wpt/css/cssom-view/window-screen-height-immutable.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-ltr.html`
- `external/wpt/css/cssom-view/table-with-border-client-width-height.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-connected-callback.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `external/wpt/css/cssom-view/focused-text-field-resize-does-not-scroll-viewport.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-with-zoom.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-flex-column-padding-001.html`
- `external/wpt/css/cssom-view/add-background-attachment-fixed-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-self-painting.html`
- `external/wpt/css/cssom-view/scroll-behavior-scrollintoview-nested.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframe-self-insertion-crash.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-002.html`
- `external/wpt/css/cssom-view/window-screen-width.html`
- `external/wpt/css/cssom-view/scrollParent-quirks-mode.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-align-scrollport-covering-child.html`
- `external/wpt/css/cssom-view/background-change-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/elementFromPoint-list-001.html`
- `external/wpt/css/cssom-view/elementFromPoint-dynamic-anon-box.html`
- `external/wpt/css/cssom-view/DOMRectList.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-visible-element.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-child-border-within-padding.tentative.html`
- `external/wpt/css/cssom-view/scrollTop-display-change.html`
- `external/wpt/css/cssom-view/user-scroll-interrupts-smooth-scroll.html`
- `external/wpt/css/cssom-view/client-props-inline-list-item.html`
- `external/wpt/css/cssom-view/elementsFromPoint-table.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg.html`
- `external/wpt/css/cssom-view/elementsFromPoint.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollPadding.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-partially-visible.html`
- `external/wpt/css/cssom-view/getClientRects-inline-inline-child.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple-nested.html`
- `external/wpt/css/cssom-view/offsetParent-body-and-html.html`
- `external/wpt/css/cssom-view/elementsFromPoint-simple.html`
- `external/wpt/css/cssom-view/negativeMargins.html`
- `external/wpt/css/cssom-view/scroll-no-layout-box.html`
- `external/wpt/css/cssom-view/scroll-behavior-default-css.html`
- `external/wpt/css/cssom-view/scrollLeftTop.html`
- `external/wpt/css/cssom-view/scrollWidthHeightWhenNotScrollable.xht`
- `external/wpt/css/cssom-view/resizeTo-negative.html`
- `external/wpt/css/cssom-view/scrollLeft-of-scroller-with-wider-scrollbar.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-container.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-002.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-lifecycle.html`
- `external/wpt/css/cssom-view/long_scroll_composited.html`
- `external/wpt/css/cssom-view/elementFromPoint-003.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-002.html`
- `external/wpt/css/cssom-view/window-scrollBy-display-change.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline-offset.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-handleEvent.html`
- `external/wpt/css/cssom-view/elementFromPoint-visibility-hidden-resizer.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode.html`
- `external/wpt/css/cssom-view/element-scroll-promises.html`
- `external/wpt/css/cssom-view/detached-element-geometry.window.html`
- `external/wpt/css/cssom-view/scrollParent-shadow-tree.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-rl-writing-mode.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-margin-collapsing.html`
- `external/wpt/css/cssom-view/Element-currentCSSZoom.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertQuadFromNode.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-not-scrollable-fractional-zoom.html`
- `external/wpt/css/cssom-view/scrolling-no-browsing-context.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-relative.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-getBoxQuads-options.html`
- `external/wpt/css/cssom-view/scrollIntoView-nested-scroller-partially-clipped-target.html`
- `external/wpt/css/cssom-view/overflow-hidden-smooth-scroll-crash.html`
- `external/wpt/css/cssom-view/screenLeftTop.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-window.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-oversized-element.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-cross-origin-path.https.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-window.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode.html`
- `external/wpt/css/cssom-view/scrollingElement.html`
- `external/wpt/css/cssom-view/scrollintoview-zero-height-item.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-table.html`
- `external/wpt/css/cssom-view/elementFromPoint-subpixel.html`
- `external/wpt/css/cssom-view/smooth-scroll-in-load-event.html`
- `external/wpt/css/cssom-view/getClientRects-inline.html`
- `external/wpt/css/cssom-view/position-sticky-root-scroller-with-scroll-behavior.html`
- `external/wpt/css/cssom-view/elementFromPosition.html`
- `external/wpt/css/cssom-view/window-screen-width-immutable.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-rtl.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-transforms.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-subpixel-position.tentative.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-smooth-fragment-scroll.html`
- `external/wpt/css/cssom-view/scrollParent.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-container.html`
- `external/wpt/css/cssom-view/elementScroll.html`
- `external/wpt/css/cssom-view/scrollIntoView-then-scrollBy.html`
- `external/wpt/css/cssom-view/client-props-root.html`
- `external/wpt/css/cssom-view/image-x-y-zoom.html`
- `external/wpt/css/cssom-view/scrollIntoView-stuck.tentative.html`
- `external/wpt/css/cssom-view/table-client-props.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-root.html`
- `external/wpt/css/cssom-view/inheritance.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-001.html`
- `external/wpt/css/cssom-view/scroll-position-root-child-ib-split-insertion.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-nested-text.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-fragmentation.html`
- `external/wpt/css/cssom-view/getClientRects-inline-atomic-child.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-shadow-dom.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-container.html`
- `external/wpt/css/cssom-view/element-scroll-arguments.html`
- `external/wpt/css/cssom-view/offsetParent-fixed.html`
- `external/wpt/css/cssom-view/mouseEvent-offsetXY-svg.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-negative-margins.html`
- `external/wpt/css/cssom-view/client-props-input.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/table-border-separate-client-width-height.html`
- `external/wpt/css/cssom-view/elementsFromPoint-invalid-cases.html`
- `external/wpt/css/cssom-view/window-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/scrolling-quirks-vs-nonquirks.html`
- `external/wpt/css/cssom-view/matchMedia.html`
- `external/wpt/css/cssom-view/client-props-root-display-none-crash.html`
- `external/wpt/css/cssom-view/range-client-rects-surrogate-indexing.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-shadow-dom.html`
- `external/wpt/css/cssom-view/scroll-zoom.html`
- `external/wpt/css/cssom-view/cssom-getClientRects-002.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-document-domain.html`
- `external/wpt/css/cssom-view/screen-detached-frame.html`
- `external/wpt/css/cssom-view/offsetTopLeft-leading-space-inline.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-unrelated-gesture-scroll.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-001.html`
- `external/wpt/css/cssom-view/outer-svg.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-contain-layout.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-rtl.html`
- `external/wpt/css/cssom-view/element-scroll-promise-after-removal.html`
- `external/wpt/css/cssom-view/cssom-view-img-attributes-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollMargin.html`
- `external/wpt/css/cssom-view/table-scroll-props.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-content-visibility-hidden.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline.html`
- `external/wpt/css/cssom-view/elementsFromPoint-shadowroot.html`
- `external/wpt/css/cssom-view/offsetParent_element_test.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-ltr.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-001.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-after-matches-read.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-001.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-rtl-ligature-split.html`
- `external/wpt/css/cssom-view/ttwf-js-cssomview-getclientrects-length.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-rtl.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-after-hiding-iframe.html`
- `external/wpt/css/cssom-view/scroll-back-to-initial-position.html`
- `external/wpt/css/cssom-view/window-scroll-arguments.html`
- `external/wpt/css/cssom-view/offsetTopLeftInScrollableParent.html`
- `external/wpt/css/cssom-view/scrollintoview-containingblock-chain.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-shape.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget-interop.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-vertical-rl.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-ltr.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-001.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertPointFromNode.html`
- `external/wpt/css/cssom-view/htmlelement-offset-width-001.html`
- `external/wpt/css/cssom-view/mouseEvent.html`
- `external/wpt/css/cssom-view/client-scroll-props-input.html`
- `external/wpt/css/cssom-view/CaretPosition-001.html`
- `external/wpt/css/cssom-view/elementFromPoint-001.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-shy.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-same-origin-iframe.html`
- `external/wpt/css/cssom-view/cssom-getClientRects.html`
- `external/wpt/css/cssom-view/scrollIntoView-root-overflow-clip.html`
- `external/wpt/css/cssom-view/scrollIntoView-should-treat-slot-as-scroll-container.html`
- `external/wpt/css/cssom-view/window-scroll-promises.html`
- `external/wpt/css/cssom-view/elementFromPoint-parameters.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget.html`
- `external/wpt/css/cssom-view/elementFromPoint-ellipsis-in-inline-box.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-003.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-positions.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-nested-offsetParents.html`
- `external/wpt/css/cssom-view/elementFromPoint-mixed-font-sizes.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-text.html`
- `external/wpt/css/cssom-view/elementFromPoint.html`
- `external/wpt/css/cssom-view/cssom-view-window-screen-interface.html`
- `external/wpt/css/cssom-view/window-screen-height.html`
- `external/wpt/css/cssom-view/elementScroll-002.html`
- `external/wpt/css/cssom-view/checkVisibility.html`
- `external/wpt/css/cssom-view/element-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode.html`
- `external/wpt/css/cssom-view/table-border-collapse-client-width-height.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-display-contents.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-box-with-large-border.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-ltr.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline-overflow-clip.html`
- `external/wpt/css/cssom-view/idlharness.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-zoom.html`
- `external/wpt/css/cssom-view/scroll-clamp-after-transform-shrinks-overflow.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframes.html`
- `external/wpt/css/cssom-view/getClientRects-inline-with-block-child.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-001.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-root.html`
- `external/wpt/css/cssom-view/scrollIntoView-shadow.html`
- `external/wpt/css/cssom-view/table-offset-props.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-002.html`
- `external/wpt/css/cssom-view/scroll-offsets-fractional-zoom.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertRectFromNode.html`
- `external/wpt/css/cssom-view/interrupt-hidden-smooth-scroll.html`
- `external/wpt/css/cssom-view/HTMLBody-ScrollArea_quirksmode.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-removeListener.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-002.html`
- `external/wpt/css/cssom-view/client-props-zoom.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-svg.html`
- `external/wpt/css/cssom-view/offsetParent-block-in-inline.html`
- `external/wpt/css/cssom-view/GetBoundingRect.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-ltr.html`
- `external/wpt/css/cssom-view/historical.html`
- `external/wpt/css/cssom-view/scrollTo-zoom.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-rtl.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-newline.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg-text.html`
- `external/wpt/css/cssom-view/scrollTo-after-focusing-text-field.html`
- `external/wpt/css/cssom-view/scrollWidthHeight.xht`
- `external/wpt/css/cssom-view/getClientRects-zoom.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-rtl.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-matches-value.html`
- `external/wpt/css/cssom-view/scroll-behavior-element.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-003.html`
- `external/wpt/css/cssom-view/scroll-target-into-view-fragment-in-same-origin-subframe.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-rtl.html`
- `external/wpt/css/cssom-view/devicePixelRatio-undisplayed-iframe.tentative.html`
- `external/wpt/css/cssom-view/scrollIntoView-smooth.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-nested.html`
- `external/wpt/css/cssom-view/scrollintoview.html`
- `external/wpt/css/cssom-view/dom-element-scroll.html`
- `external/wpt/css/cssom-view/scroll-width-with-over-constrained-block-in-inline.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-element-types.html`
- `external/wpt/css/cssom-view/scrollIntoView-fixed-outside-of-viewport.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-inline-image.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline-offsetParent.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-002.html`
- `external/wpt/css/cssom-view/offsetTopLeft-trailing-space-inline.html`
- `external/wpt/css/cssom-view/pt-to-px-width.html`
- `external/wpt/css/css-masking/hit-test/clip-path-attribute-local-url-with-base-001.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-objectboundingbox-002.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-pointer-events-bounding-box.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-objectboundingbox-001.html`
- `external/wpt/css/css-masking/hit-test/clip-path-shape-polygon-and-box-shadow.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-pointer-events-bounding-box-text.html`
- `external/wpt/css/css-masking/hit-test/clip-path-svg-geometry-box.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-userspaceonuse-001.html`
- `hittesting/inline-with-clip-path.html`
- `hittesting/image-with-clip-path.html`
- `hittesting/paint-containment-hittest.html`
- `hittesting/border-hittest-inlineFlowBox.html`
- `hittesting/text-overflow-inline-image.html`
- `hittesting/hittest-inline-block-with-abspos.html`
- `hittesting/touch-transformed-image-pseudo.html`
- `hittesting/hittest-overlapping-floats.html`
- `hittesting/border-hittest-with-image-fallback.html`
- `hittesting/border-radius-hittest.html`
- `hittesting/culled-inline.html`
- `hittesting/image-with-border-radius.html`
- `hittesting/border-hittest.html`
- `hittesting/culled-inline-crash.html`
- `hittesting/hittest-child-of-inlineblock.html`
- `hittesting/subframe_active_crash.html`
- `hittesting/inner-border-radius-hittest.html`

</details>

### Regressions: Passed

521 tests ran as expected, 26 didn't: 23 of them also fail without the feature.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

556 tests: 509 passed, 9 skipped, 3 unexpected pass, 12 expected failures, 23 known failures.

#### Didn't pass or didn't run

- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?pen`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Meta`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Control`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_touch-action-svg-none-test_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test in SVG
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-auto-child-none_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_origin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=touchstart`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointermove_after_pointerup_target_removed.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointermove after pointerup which deletes the overlay should not keep expanding selection
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  [FAIL] pointermove after pointerup which deletes the overlay and move focus to the button should not keep expanding selection
    promise_test: Unhandled rejection with value: object &quot;Error: element event-dispatch intercepted error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_on_chorded_mouse_button.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Chorded button sequence L-down M-down M-up L-up
    assert_equals: received click-like events expected &quot;{type: auxclick, button: 1, buttons: 1},{type: click, button: 0, buttons: 0}&quot; but got &quot;{type: auxclick, button: 1, buttons: 1}&quot;
  [FAIL] Chorded button sequence M-down L-down L-up M-up
    assert_equals: received click-like events expected &quot;{type: click, button: 0, buttons: 4},{type: auxclick, button: 1, buttons: 0}&quot; but got &quot;{type: click, button: 0, buttons: 4}&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=pointerdown`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerrawupdate event is fired
    assert_equals: events received expected &quot;pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot; but got &quot;pointerrawupdate,pointerrawupdate,pointermove,pointerdown,pointerrawupdate,pointermove,pointerrawupdate,pointermove,pointerup&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Shift`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?touch`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-y_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_true: scroll received while shouldn&#39;t expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_multiple_pointerover_no_pointer_movement.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE WARNING: The key &quot;initial-scale:1&quot; is not recognized and ignored.
  CONSOLE ERROR: Uncaught (in promise) TypeError: for input type of mouse and pen, we only support one device</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/compat/pointerevent_mouseevent_key_pressed.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/pointerevents/pointerevent_fractional_coordinates_untrusted.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=touch&preventDefault=`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_boundary_events_modifier_no_pointer_movement.html?Alt`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-pan-x-child-pan-x_touch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] touch-action attribute test
    assert_equals: scroll y offset should be 0 in the end of the test expected 0 but got 45
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_coalesced_events_attributes.https.html?mouse`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_pointercapture_in_frame.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/css/cssom-view/scrollIntoView-fixed.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: CRASH PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] [Box B] scrollIntoView from unscrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 100 +/- 20 but got 0
  [FAIL] [Box D] scrollIntoView from scrollable position:fixed in iframe
    assert_approx_equals: must scroll outer window [scrollX] expected 740 +/- 20 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?mouse`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended_interleaved.tentative.html?touch`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_after_target_removed_interleaved.tentative.html?pen`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/pointerevents/pointerevent_lostpointercapture_remove_setcapture_node.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/pointerevents/compat/pointerevent_touch_target_after_pointerdown_target_removed.tentative.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/pointerevents/crashtests/longpress-crash.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (CRASH).
- `external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/1289222 external/wpt/css/cssom-view/scroll-behavior-smooth-navigation.html [ Skip Timeout ]`)
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_subdoc_while_parent_doc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/persistentDeviceId/persistentdeviceid-is-unique-manual.tentative.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_capture_implicit_release_on_parent_doc_while_subdoc_captures-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_pointerleave_pen-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_touch-action-rotated-divs_touch-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_predicted_coalesced_targets-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerevent_multiple_primary_pointers_boundary_events-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/pointerevents/pointerlock/pointerevent_getPredictedEvents_when_pointerlocked-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>509 passed</summary>

- `external/wpt/pointerevents/pointerlock/pointerevent_getCoalescedEvents_when_pointerlocked.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerrawupdate_in_pointerlock.https.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_supercedes_capture.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_coordinates_when_locked.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_in_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointermove_on_chorded_mouse_button_when_locked.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_movementxy_with_pointerlock.html`
- `external/wpt/pointerevents/pointerlock/pointerevent_pointerlock_after_pointercapture.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/get-persistendeviceid-from-pointer-mouse-event.tentative.html`
- `external/wpt/pointerevents/persistentDeviceId/pointer-event-has-persistentdeviceid-from-pointer-event-init.tentative.html`
- `external/wpt/pointerevents/parsing/touch-action-invalid.html`
- `external/wpt/pointerevents/parsing/touch-action-valid.html`
- `external/wpt/pointerevents/parsing/touch-action-computed.html`
- `external/wpt/pointerevents/bugs/events_after_lostpointercapture_remove_setcapture_node.html`
- `external/wpt/pointerevents/bugs/drag_on_added_range_input.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?mouse`
- `external/wpt/pointerevents/compat/pointerevent_compat-mouse-events-when-removing-nodes.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-on-scrollbar.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault-passive.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-updown-events.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_host_of_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-pointer-preventdefault.html`
- `external/wpt/pointerevents/compat/pointerevent_touch-action_two-finger_interaction.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse-on-object.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_root_element_in_shadow_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_mouse_target_after_pointer_target_slot_removed.html`
- `external/wpt/pointerevents/compat/pointerevent_preventdefault_pointerdown_dblclick.html?touch`
- `external/wpt/pointerevents/compat/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?touch`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?pen`
- `external/wpt/pointerevents/pointerevent_pointermove.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerId_scope.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendants.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?pen`
- `external/wpt/pointerevents/idlharness.https.window.html`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_reappending_last_over_target.html`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerleave_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_pointerenter_does_not_bubble.html`
- `external/wpt/pointerevents/pointerevent_touch-action-none-css_touch.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_at_implicit_release_hoverable_pointers.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_setpointercapture_inactive_button_mouse.html`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-auxclick`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?mouse`
- `external/wpt/pointerevents/pointerevent_boundary_events_attributes_during_drag.html`
- `external/wpt/pointerevents/pointerevent_constructor.https.html`
- `external/wpt/pointerevents/pointerevent_touch-adjustment_click_target.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?touch`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?pen`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_parent-none_touch.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen-right`
- `external/wpt/pointerevents/predicted_events_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-propagates-when-target-is-video_touch.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_remove_target.https.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?mouse`
- `external/wpt/pointerevents/touch-scroll-axis-lock-with-scroll-chain.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-overflow-hidden_touch.html`
- `external/wpt/pointerevents/pointerevent_range_input.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_during_capture.html?mouse-click`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?pen`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerout_no_pointer_movement.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_shadow_host.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_iframe-touch-action-none_touch.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-mouse.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_disconnected.html`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_drag_mouse.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?touch`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?pen`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-scrollbar.html`
- `external/wpt/pointerevents/pointerevent_root_hit_test.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-down-css_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-table-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?mouse`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?mouse`
- `external/wpt/pointerevents/pointerevent_mouse_pointercapture_inactivate_pointer.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_child-none_touch.html`
- `external/wpt/pointerevents/pointerup_after_pointerdown_target_removed.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?touch`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change.html`
- `external/wpt/pointerevents/pointerevent_bubble_ancestors_none.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?pen`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?mouse`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?touch`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=pointerdown`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_onpointerup_mouse.html`
- `external/wpt/pointerevents/touch-action-with-swipe-dir-change.html?touch`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?touch`
- `external/wpt/pointerevents/pointerevent_root_computed_style.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?pen`
- `external/wpt/pointerevents/pointerevent_on_event_handlers.html`
- `external/wpt/pointerevents/pointer_boundary_events_after_removing_last_over_element_through_innerhtml.html`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=`
- `external/wpt/pointerevents/pointerevent_target_at_clicking_link_in_image_map.html?capture=area`
- `external/wpt/pointerevents/mouse-pointer-boundary-events-for-shadowdom.html`
- `external/wpt/pointerevents/predicted_events_attributes.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-auto-css_touch.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?mouse`
- `external/wpt/pointerevents/pointerevent_click_during_parent_capture.html?pointerType=mouse&preventDefault=`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_parent.https.html`
- `external/wpt/pointerevents/pointerevent_after_target_removed.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-verification.html`
- `external/wpt/pointerevents/pointerevent_contextmenu_is_a_pointerevent.html?mouse`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_release_right_after_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_range_input.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerleave_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_disabled_form_control.html?touch`
- `external/wpt/pointerevents/predicted_events_attributes.html?touch`
- `external/wpt/pointerevents/pointerevent_fractional_coordinates.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-pan-y_touch.html`
- `external/wpt/pointerevents/pointerevent_after_target_appended.html?mouse`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?pen`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-x-css_touch.html`
- `external/wpt/pointerevents/pointerevent-boundary-event-target-when-hover-generates-content-under-pointer.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_flush_pointercapture.https.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_to_same_element_twice.html?pen`
- `external/wpt/pointerevents/pointerevent_capture_touch_and_release_at_got_capture.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_relatedtarget.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_drag.html`
- `external/wpt/pointerevents/pointermove_after_pointerover_target_removed.tentative.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_cross_document_same_origin.tentative.html`
- `external/wpt/pointerevents/pointerevent_touch-action-keyboard.html`
- `external/wpt/pointerevents/pointerevent_to_slotted_target.html?pen`
- `external/wpt/pointerevents/pointerevent_touch-action-none-on-body-when-style-propagates-to-viewport_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-right-css_touch.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?touch`
- `external/wpt/pointerevents/pointerevent-drag-interaction.html`
- `external/wpt/pointerevents/coalesced_events_attributes_on_redispatch.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node_in_shadow_dom.html`
- `external/wpt/pointerevents/pointerevent_touch-action-illegal.html`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_after_adoption_from_child.https.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.html?pen-right`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?touch`
- `external/wpt/pointerevents/inheritance.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-not-lost-in-chorded-buttons.html`
- `external/wpt/pointerevents/pointerevent_bubble_mousedown_mouseup_different_target.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_for_disconnected_node.html`
- `external/wpt/pointerevents/coalesced_events_attributes_under_load.https.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerleave_descendant_over.html`
- `external/wpt/pointerevents/pointerevent_pointermove_on_chorded_mouse_button.html`
- `external/wpt/pointerevents/pointerevent_change-touch-action-onpointerdown_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?pen`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_mouse_capture_change_hover.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_pointerup_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_override_pending_capture_element.html?pen`
- `external/wpt/pointerevents/pointerevent_auxclick_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_capture_mouse.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?touch`
- `external/wpt/pointerevents/pointerevent_touch-action-visibility_touch.html`
- `external/wpt/pointerevents/pointerevent_movementxy.html?mouse`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?touch`
- `external/wpt/pointerevents/pointerevent_suppress_compat_events_on_click.html`
- `external/wpt/pointerevents/pointerevent_capture_mouse_and_release_and_capture_again.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_pointerup_mouse.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent.html?pen`
- `external/wpt/pointerevents/pointerevent_movementxy.html?pen`
- `external/wpt/pointerevents/pointerevent_boundary_events_in_capturing.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointerrawupdate_changes_pointer_capture.https.html`
- `external/wpt/pointerevents/pointerevent_lostpointercapture_is_first.html`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?mouse`
- `external/wpt/pointerevents/pointerevent_touch-action-button-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-up-css_touch.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?mouse`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse`
- `external/wpt/pointerevents/pointerevent_after_target_removed_from_slot.html?mouse`
- `external/wpt/pointerevents/pointerevent_tiltX_tiltY_to_azimuth_altitude.html`
- `external/wpt/pointerevents/pointerevent_coalesced_movement.https.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?touch`
- `external/wpt/pointerevents/pointerevent_pointerout_pen.html`
- `external/wpt/pointerevents/pointerup_button_value_matches_corresponding_pointerdown.html`
- `external/wpt/pointerevents/pointerevent_constructor.html`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-y-css_touch.html`
- `external/wpt/pointerevents/pointerevent_sequence_at_implicit_release_on_click.html?pen`
- `external/wpt/pointerevents/pointerevent_pointerout_after_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_bubble_display_none.html`
- `external/wpt/pointerevents/pointerevent_releasepointercapture_events_to_original_target.html?mouse`
- `external/wpt/pointerevents/capturing_boundary_event_handler_at_ua_shadowdom.html?touch`
- `external/wpt/pointerevents/pointerevent_capture_suppressing_mouse.html`
- `external/wpt/pointerevents/pointerevent_touch-action-span-none-test_touch.html`
- `external/wpt/pointerevents/pointerevent_setpointercapture_invalid_pointerid.html`
- `external/wpt/pointerevents/pointerevent_multi_touch_pointerdown_prevented.html`
- `external/wpt/pointerevents/pointerevent_pointerout_received_once.html`
- `external/wpt/pointerevents/pointerevent_pointercancel_touch.html`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll.html`
- `external/wpt/pointerevents/pointerevent_pointermove_isprimary_same_as_pointerdown.html?mouse`
- `external/wpt/pointerevents/pointerevent_boundary_events_before_pointerrawupdate.https.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-in-iframe.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?mouse-right`
- `external/wpt/pointerevents/pointerevent_touch-action-modified_touch.html`
- `external/wpt/pointerevents/pointerevent_touch-action-pan-left-css_touch.html`
- `external/wpt/pointerevents/pointerevent_element_haspointercapture_release_pending_capture.html?mouse`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-shadow-dom.html`
- `external/wpt/pointerevents/pointerevent_click_is_a_pointerevent_multiple_clicks.html?pen`
- `external/wpt/pointerevents/pointerevent_pointer_boundary_events_after_removing_last_over_element.html`
- `external/wpt/pointerevents/pointerevent_touch-action-single-axis_touch.html`
- `external/wpt/pointerevents/pointerevent_pointercapture-in-custom-element.html`
- `external/wpt/pointerevents/pointerevent_boundary_events_on_image_map.html`
- `external/wpt/pointerevents/pointerevent_touch-action-inherit_highest-parent-none_touch.html`
- `external/wpt/pointerevents/pointerevent_attributes.optional.html?touch`
- `external/wpt/pointerevents/pointerevent_hit_test_scroll_visible_descendant.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-scrollbar.html`
- `external/wpt/pointerevents/pointer-events-none-skip-scroll-will-change-in-iframe.html`
- `external/wpt/pointerevents/coalesced_events_attributes.https.html?touch`
- `external/wpt/pointerevents/pointerevent_attributes.html?mouse`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-invalid.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-computed.html`
- `external/wpt/css/cssom-view/parsing/scroll-behavior-valid.html`
- `external/wpt/css/cssom-view/elementFromPoint-parameters.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget.html`
- `external/wpt/css/cssom-view/pt-to-px-width.html`
- `external/wpt/css/cssom-view/window-screen-width-immutable.html`
- `external/wpt/css/cssom-view/idlharness.html`
- `external/wpt/css/cssom-view/scrollIntoView-inline-image.html`
- `external/wpt/css/cssom-view/elementsFromPoint-table.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-003.html`
- `external/wpt/css/cssom-view/window-scroll-arguments.html`
- `external/wpt/css/cssom-view/scrollWidthHeight.xht`
- `external/wpt/css/cssom-view/window-screen-height.html`
- `external/wpt/css/cssom-view/elementFromPoint-mixed-font-sizes.html`
- `external/wpt/css/cssom-view/scroll-no-layout-box.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-box-with-large-border.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-contain-layout.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-rtl.html`
- `external/wpt/css/cssom-view/GetBoundingRect.html`
- `external/wpt/css/cssom-view/user-scroll-interrupts-smooth-scroll.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-display-contents.html`
- `external/wpt/css/cssom-view/scrollIntoView-fixed-outside-of-viewport.html`
- `external/wpt/css/cssom-view/getClientRects-inline-atomic-child.html`
- `external/wpt/css/cssom-view/client-props-root-display-none-crash.html`
- `external/wpt/css/cssom-view/table-offset-props.html`
- `external/wpt/css/cssom-view/scrolling-no-browsing-context.html`
- `external/wpt/css/cssom-view/scrollTo-after-focusing-text-field.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-handleEvent.html`
- `external/wpt/css/cssom-view/MediaQueryList-addListener-removeListener.html`
- `external/wpt/css/cssom-view/scrollintoview-containingblock-chain.html`
- `external/wpt/css/cssom-view/MediaQueryList-extends-EventTarget-interop.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-fragmentation.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-element-types.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-vertical-rl.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-visible-element.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-ltr.html`
- `external/wpt/css/cssom-view/getClientRects-zoom.html`
- `external/wpt/css/cssom-view/smooth-scroll-in-load-event.html`
- `external/wpt/css/cssom-view/negativeMargins.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertQuadFromNode.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-001.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-rtl.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-connected-callback.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline-002.html`
- `external/wpt/css/cssom-view/scrollWidthHeightWhenNotScrollable.xht`
- `external/wpt/css/cssom-view/scrollIntoView-smooth.html`
- `external/wpt/css/cssom-view/range-client-rects-surrogate-indexing.html`
- `external/wpt/css/cssom-view/scrollintoview.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-after-matches-read.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-margin-collapsing.html`
- `external/wpt/css/cssom-view/getClientRects-inline-with-block-child.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-ltr.html`
- `external/wpt/css/cssom-view/scrollTo-zoom.html`
- `external/wpt/css/cssom-view/scrollIntoView-then-scrollBy.html`
- `external/wpt/css/cssom-view/element-scroll-arguments.html`
- `external/wpt/css/cssom-view/elementFromPoint-subpixel.html`
- `external/wpt/css/cssom-view/scroll-clamp-after-transform-shrinks-overflow.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-002.html`
- `external/wpt/css/cssom-view/elementsFromPoint.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-shape.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-zoom.html`
- `external/wpt/css/cssom-view/offsetTopLeft-table-caption.html`
- `external/wpt/css/cssom-view/scroll-target-into-view-fragment-in-same-origin-subframe.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-nested-offsetParents.html`
- `external/wpt/css/cssom-view/detached-element-geometry.window.html`
- `external/wpt/css/cssom-view/scrollParent.html`
- `external/wpt/css/cssom-view/getClientRects-inline-inline-child.html`
- `external/wpt/css/cssom-view/offsetTop-offsetLeft-with-zoom.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-002.html`
- `external/wpt/css/cssom-view/table-client-props.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-htb-ltr.html`
- `external/wpt/css/cssom-view/Element-currentCSSZoom.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-window.html`
- `external/wpt/css/cssom-view/scroll-behavior-element.html`
- `external/wpt/css/cssom-view/elementFromPoint-dynamic-anon-box.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-smooth-fragment-scroll.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-scroll.html`
- `external/wpt/css/cssom-view/elementFromPosition.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-newline.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode.html`
- `external/wpt/css/cssom-view/historical.html`
- `external/wpt/css/cssom-view/scrollIntoView-nearest-oversized-element.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-002.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-table.html`
- `external/wpt/css/cssom-view/smooth-scrollIntoView-with-unrelated-gesture-scroll.html`
- `external/wpt/css/cssom-view/scrollIntoView-shadow.html`
- `external/wpt/css/cssom-view/resizeTo-negative.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-negative-margin-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-svg-container.html`
- `external/wpt/css/cssom-view/window-scrollBy-display-change.html`
- `external/wpt/css/cssom-view/elementsFromPoint-iframes.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-002.html`
- `external/wpt/css/cssom-view/offsetTopLeftInScrollableParent.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-cross-origin-path.https.html`
- `external/wpt/css/cssom-view/scrollIntoView-multiple-nested.html`
- `external/wpt/css/cssom-view/scroll-behavior-default-css.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline-overflow-clip.html`
- `external/wpt/css/cssom-view/position-sticky-root-scroller-with-scroll-behavior.html`
- `external/wpt/css/cssom-view/elementsFromPoint-simple.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-nested-text.html`
- `external/wpt/css/cssom-view/scroll-behavior-scrollintoview-nested.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-rtl.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg-text.html`
- `external/wpt/css/cssom-view/mouseEvent.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-window.html`
- `external/wpt/css/cssom-view/scrollLeft-of-scroller-with-wider-scrollbar.html`
- `external/wpt/css/cssom-view/visual-scrollIntoView-001.html`
- `external/wpt/css/cssom-view/scroll-position-root-child-ib-split-insertion.html`
- `external/wpt/css/cssom-view/elementFromPoint-visibility-hidden-resizer.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-positions.html`
- `external/wpt/css/cssom-view/offsetTopLeft-trailing-space-inline.html`
- `external/wpt/css/cssom-view/MediaQueryList-change-event-matches-value.html`
- `external/wpt/css/cssom-view/inheritance.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-001.html`
- `external/wpt/css/cssom-view/elementFromPoint-001.html`
- `external/wpt/css/cssom-view/scrollintoview-zero-height-item.html`
- `external/wpt/css/cssom-view/Screen-pixelDepth-Screen-colorDepth001.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframes.html`
- `external/wpt/css/cssom-view/scrollParent-quirks-mode.html`
- `external/wpt/css/cssom-view/outer-svg.html`
- `external/wpt/css/cssom-view/client-props-zoom.html`
- `external/wpt/css/cssom-view/client-scroll-props-input.html`
- `external/wpt/css/cssom-view/getClientRects-br-vrl-rtl.html`
- `external/wpt/css/cssom-view/elementScroll-002.html`
- `external/wpt/css/cssom-view/table-scroll-props.html`
- `external/wpt/css/cssom-view/scrollIntoView-root-overflow-clip.html`
- `external/wpt/css/cssom-view/elementFromPoint-ellipsis-in-inline-box.html`
- `external/wpt/css/cssom-view/scrollTop-display-change.html`
- `external/wpt/css/cssom-view/scroll-back-to-initial-position.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-shy.html`
- `external/wpt/css/cssom-view/window-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/cssom-view-window-screen-interface.html`
- `external/wpt/css/cssom-view/cssom-getBoxQuads-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-container.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth-after-hiding-iframe.html`
- `external/wpt/css/cssom-view/background-change-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-child-border-within-padding.tentative.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-ltr.html`
- `external/wpt/css/cssom-view/HTMLBody-ScrollArea_quirksmode.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-text.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-subpixel-position.tentative.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertPointFromNode.html`
- `external/wpt/css/cssom-view/checkVisibility.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-same-origin-iframe.html`
- `external/wpt/css/cssom-view/scrollIntoView-iframe-self-insertion-crash.html`
- `external/wpt/css/cssom-view/DOMRectList.html`
- `external/wpt/css/cssom-view/offsetParent-body-and-html.html`
- `external/wpt/css/cssom-view/offsetTopLeft-border-box.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-flex-column-padding-001.html`
- `external/wpt/css/cssom-view/screenLeftTop.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-with-shadow-dom.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-document-domain.html`
- `external/wpt/css/cssom-view/scrollingElement-quirks-dynamic-002.html`
- `external/wpt/css/cssom-view/scrollIntoView-align-scrollport-covering-child.html`
- `external/wpt/css/cssom-view/subpixel-sizes-and-offsets.tentative.html`
- `external/wpt/css/cssom-view/devicePixelRatio-undisplayed-iframe.tentative.html`
- `external/wpt/css/cssom-view/ttwf-js-cssomview-getclientrects-length.html`
- `external/wpt/css/cssom-view/scrollIntoView-nested-scroller-partially-clipped-target.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-svg.html`
- `external/wpt/css/cssom-view/getClientRects-inline.html`
- `external/wpt/css/cssom-view/elementFromPoint-002.html`
- `external/wpt/css/cssom-view/long_scroll_composited.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-rl-writing-mode.html`
- `external/wpt/css/cssom-view/scrollIntoView-stuck.tentative.html`
- `external/wpt/css/cssom-view/htmlelement-offset-width-001.html`
- `external/wpt/css/cssom-view/elementsFromPoint-invalid-cases.html`
- `external/wpt/css/cssom-view/cssom-view-img-attributes-001.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-content-visibility-hidden.html`
- `external/wpt/css/cssom-view/screen-detached-frame.html`
- `external/wpt/css/cssom-view/offsetParent-fixed.html`
- `external/wpt/css/cssom-view/element-scroll-promises.html`
- `external/wpt/css/cssom-view/CaretPosition-001.html`
- `external/wpt/css/cssom-view/client-props-inline-list-item.html`
- `external/wpt/css/cssom-view/scroll-overflow-clip-quirks-001.html`
- `external/wpt/css/cssom-view/window-screen-width.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-overflow-visible-negative-margins.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vlr-rtl.html`
- `external/wpt/css/cssom-view/getClientRects-br-htb-rtl.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-tb-writing-mode.html`
- `external/wpt/css/cssom-view/scrollWidthHeight-not-scrollable-fractional-zoom.html`
- `external/wpt/css/cssom-view/range-bounding-client-rect-rtl-ligature-split.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-vrl-ltr.html`
- `external/wpt/css/cssom-view/MediaQueryListEvent.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-lifecycle.html`
- `external/wpt/css/cssom-view/HTMLImageElement-x-and-y-ignore-transforms.html`
- `external/wpt/css/cssom-view/elementFromPoint-float-in-relative.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/scroll-offsets-fractional-zoom.html`
- `external/wpt/css/cssom-view/cssom-getClientRects-002.html`
- `external/wpt/css/cssom-view/cssom-getBoundingClientRect-003.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollMargin.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-getBoxQuads-options.html`
- `external/wpt/css/cssom-view/offsetParent-block-in-inline.html`
- `external/wpt/css/cssom-view/scroll-behavior-smooth.html`
- `external/wpt/css/cssom-view/image-x-y-zoom.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode-and-rtl-direction.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-convertRectFromNode.html`
- `external/wpt/css/cssom-view/scrollIntoView-horizontal-partially-visible.html`
- `external/wpt/css/cssom-view/scrollLeftTop.html`
- `external/wpt/css/cssom-view/focused-text-field-resize-does-not-scroll-viewport.html`
- `external/wpt/css/cssom-view/window-scroll-promises.html`
- `external/wpt/css/cssom-view/elementFromPoint-negative-z-index-inline.html`
- `external/wpt/css/cssom-view/overflow-hidden-smooth-scroll-crash.html`
- `external/wpt/css/cssom-view/client-props-input.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-self-painting.html`
- `external/wpt/css/cssom-view/table-border-collapse-client-width-height.html`
- `external/wpt/css/cssom-view/scrollIntoView-vertical-lr-writing-mode.html`
- `external/wpt/css/cssom-view/mouseEvent-offsetXY-svg.html`
- `external/wpt/css/cssom-view/resize-event-on-initial-layout-001.html`
- `external/wpt/css/cssom-view/scrollIntoView-sideways-rl-writing-mode.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrolling-container.html`
- `external/wpt/css/cssom-view/scroll-width-with-over-constrained-block-in-inline.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline-offsetParent.html`
- `external/wpt/css/cssom-view/table-with-border-client-width-height.html`
- `external/wpt/css/cssom-view/elementsFromPoint-svg.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-transforms.html`
- `external/wpt/css/cssom-view/cssom-getClientRects.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline.html`
- `external/wpt/css/cssom-view/matchMedia.html`
- `external/wpt/css/cssom-view/element-scroll-promise-interruption.html`
- `external/wpt/css/cssom-view/smooth-scroll-nonstop.html`
- `external/wpt/css/cssom-view/scrollParent-shadow-tree.html`
- `external/wpt/css/cssom-view/matchMedia-display-none-iframe.html`
- `external/wpt/css/cssom-view/scrollingElement.html`
- `external/wpt/css/cssom-view/table-border-separate-client-width-height.html`
- `external/wpt/css/cssom-view/elementFromPoint-list-001.html`
- `external/wpt/css/cssom-view/offsetTopLeft-empty-inline-offset.html`
- `external/wpt/css/cssom-view/getClientRects-br-vlr-ltr.html`
- `external/wpt/css/cssom-view/interrupt-hidden-smooth-scroll.html`
- `external/wpt/css/cssom-view/offsetTopLeft-leading-space-inline.html`
- `external/wpt/css/cssom-view/elementFromPoint-003.html`
- `external/wpt/css/cssom-view/elementFromPoint-ua-shadowroot-crash.html`
- `external/wpt/css/cssom-view/offsetParent_element_test.html`
- `external/wpt/css/cssom-view/dom-element-scroll.html`
- `external/wpt/css/cssom-view/elementScroll.html`
- `external/wpt/css/cssom-view/elementsFromPoint-inline-nested.html`
- `external/wpt/css/cssom-view/cssom-geometryutils-shadow-dom.html`
- `external/wpt/css/cssom-view/elementFromPoint.html`
- `external/wpt/css/cssom-view/offsetTopLeft-inline.html`
- `external/wpt/css/cssom-view/scrollIntoView-should-treat-slot-as-scroll-container.html`
- `external/wpt/css/cssom-view/window-screen-height-immutable.html`
- `external/wpt/css/cssom-view/scrolling-quirks-vs-nonquirks.html`
- `external/wpt/css/cssom-view/elementsFromPoint-shadowroot.html`
- `external/wpt/css/cssom-view/scrollIntoView-scrollPadding.html`
- `external/wpt/css/cssom-view/getBoundingClientRect-empty-inline.html`
- `external/wpt/css/cssom-view/scroll-behavior-subframe-root.html`
- `external/wpt/css/cssom-view/add-background-attachment-fixed-during-smooth-scroll.html`
- `external/wpt/css/cssom-view/element-scroll-promise-after-removal.html`
- `external/wpt/css/cssom-view/scroll-behavior-main-frame-root.html`
- `external/wpt/css/cssom-view/scroll-zoom.html`
- `external/wpt/css/cssom-view/client-props-root.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-pointer-events-bounding-box.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-userspaceonuse-001.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-pointer-events-bounding-box-text.html`
- `external/wpt/css/css-masking/hit-test/clip-path-attribute-local-url-with-base-001.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-objectboundingbox-002.html`
- `external/wpt/css/css-masking/hit-test/clip-path-shape-polygon-and-box-shadow.html`
- `external/wpt/css/css-masking/hit-test/clip-path-element-objectboundingbox-001.html`
- `external/wpt/css/css-masking/hit-test/clip-path-svg-geometry-box.html`
- `hittesting/culled-inline.html`
- `hittesting/border-radius-hittest.html`
- `hittesting/inline-with-clip-path.html`
- `hittesting/hittest-inline-block-with-abspos.html`
- `hittesting/subframe_active_crash.html`
- `hittesting/border-hittest-inlineFlowBox.html`
- `hittesting/inner-border-radius-hittest.html`
- `hittesting/text-overflow-inline-image.html`
- `hittesting/hittest-child-of-inlineblock.html`
- `hittesting/border-hittest.html`
- `hittesting/touch-transformed-image-pseudo.html`
- `hittesting/culled-inline-crash.html`
- `hittesting/image-with-border-radius.html`
- `hittesting/border-hittest-with-image-fallback.html`
- `hittesting/image-with-clip-path.html`
- `hittesting/hittest-overlapping-floats.html`
- `hittesting/paint-containment-hittest.html`

</details>

### Security review: Passed

- No new IPC, nothing cross-origin, no script during style, layout or hit testing (a style change only sets the frame root's hover-dirty flag).
- Parsing is bounded: at most two at-least lengths and four outset() lengths, with ConsumeLength and a RestoringBlockGuard; no indexing of raw buffers (std::array only).
- Computed lengths are clamped to [0, LayoutUnit::Max()] (NaN to 0), and the geometry is in floats, so infinite calc() values can't overflow.
- The per-view set holds Members (no dangling pointers); objects are removed in LayoutObject::WillBeDestroyed(), and the hit-test step also skips any object that is no longer its element's layout object.
- An extended area only takes hits from the element's own flat-tree ancestors in its own document: a result inside a child frame, a replaced element (iframe, img) and a scrollbar keep their hits, and the area is clipped by the frame's viewport and the frames around it, so a page can't take clicks from a frame or a frame from its parent.
- Independent review: ok.
- The set of elements with an extended area is a garbage-collected, traced set, emptied when layout objects are destroyed.
- The step only runs when ordinary hit testing has already found a target in the same document, and it can only pass the hit to that target's descendants, clipped by every ancestor and frame clip.
- One thing to know: an iframe given a hit-area lets a same-process child frame receive wheel events, with their coordinates, from just outside its box; only the embedding page can opt into this.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/hit-area`.

This check is still running, or hasn't run yet for this version of the patch.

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

**Pending**

The patch writer's review against Chromium's security guidelines.

This check is still running, or hasn't run yet for this version of the patch.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
