# CSS Event State patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

254/264 proposal tests; web_tests: 10 tests ran as expected, 3 didn't: New failures: wpt_internal/event-state/event-fire-dispatch.html, wpt_internal/event-state/event-fire-input.html, wpt_internal/event-state/event-fire-events.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

26 tests: 19 passed, 1 skipped, 6 failed.

#### Didn't pass or didn't run

- `event-state/tests/event-fire-dispatch.html`: **failed** (18/24 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the changes are collected before a capturing listener on the window runs
  assert_true: the styles were read before the first listener in the path, a capturing one on the window, changed them (#collecting): should have data-on expected true got false
  FAIL  the path from before the listeners ran is used
  assert_true: an element that was in the path when the event was dispatched (#collecting): should have data-on expected true got false
  FAIL  the name in event-attribute from before the listeners ran is used
  assert_true: event-attribute from before the listener ran (#collecting): should have data-first expected true got false
  FAIL  an outer element doesn&#39;t toggle when a listener removes the inner one
  assert_true: the outer one, clicked itself: should have data-on expected true got false
  FAIL  an event that is dispatched twice counts twice
  assert_true: the first dispatch: should have data-on expected true got false
  FAIL  an element in a subtree with display: none counts
  assert_true: an element doesn&#39;t need a box, in a subtree with display: none either (#collecting): should have data-on expected true got false</pre>

  </details>
- `event-state/tests/event-fire-events.html`: **failed** (10/11 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  pointerenter and pointerleave
  assert_true: the pointer entered: should have data-in expected true got false</pre>

  </details>
- `event-state/tests/event-fire-input.html`: **failed** (15/18 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  pointerenter and pointerleave when the pointer moves onto descendants
  assert_equals: the pointer is in the inner element expected &quot;data-in&quot; but got &quot;&quot;
  FAIL  a host toggles once when the pointer enters or leaves its shadow tree
  assert_array_equals: precondition: the pointer entered an element in the shadow tree too lengths differ, expected array [true] length 1, got [true, true] length 2
  FAIL  a change that moves the element away from the pointer doesn&#39;t block the page
  assert_greater_than_equal: precondition: the pointer entered the element, which moved it away expected a number greater than or equal to 1 but got 0</pre>

  </details>
- `wpt_internal/event-state/event-fire-dispatch.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the changes are collected before a capturing listener on the window runs
    assert_true: the styles were read before the first listener in the path, a capturing one on the window, changed them (#collecting): should have data-on expected true got false
  [FAIL] the path from before the listeners ran is used
    assert_true: an element that was in the path when the event was dispatched (#collecting): should have data-on expected true got false
  [FAIL] the name in event-attribute from before the listeners ran is used
    assert_true: event-attribute from before the listener ran (#collecting): should have data-first expected true got false
  [FAIL] an outer element doesn&#39;t toggle when a listener removes the inner one
    assert_true: the outer one, clicked itself: should have data-on expected true got false
  [FAIL] an event that is dispatched twice counts twice
    assert_true: the first dispatch: should have data-on expected true got false
  [FAIL] an element in a subtree with display: none counts
    assert_true: an element doesn&#39;t need a box, in a subtree with display: none either (#collecting): should have data-on expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/event-state/event-fire-input.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerenter and pointerleave when the pointer moves onto descendants
    assert_equals: the pointer is in the inner element expected &quot;data-in&quot; but got &quot;&quot;
  [FAIL] a host toggles once when the pointer enters or leaves its shadow tree
    assert_array_equals: precondition: the pointer entered an element in the shadow tree too lengths differ, expected array [true] length 1, got [true, true] length 2
  [FAIL] a change that moves the element away from the pointer doesn&#39;t block the page
    assert_greater_than_equal: precondition: the pointer entered the element, which moved it away expected a number greater than or equal to 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/event-state/event-fire-events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerenter and pointerleave
    assert_true: the pointer entered: should have data-in expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/event-state/event-fire-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>19 passed</summary>

- `event-state/tests/event-fire-actions.html` (14/14 subtests)
- `event-state/tests/event-fire-descendants.html` (26/26 subtests)
- `event-state/tests/event-fire-documents.html` (5/5 subtests)
- `event-state/tests/event-fire-escaped-names.html` (6/6 subtests)
- `event-state/tests/event-fire-limits.html` (26/26 subtests)
- `event-state/tests/event-fire-path.html` (34/34 subtests)
- `event-state/tests/event-fire-processing.html` (13/13 subtests)
- `event-state/tests/event-fire-values.html` (20/20 subtests)
- `event-state/tests/event-state-parsing.html` (67/67 subtests)
- `wpt_internal/event-state/event-fire-escaped-names.html`
- `wpt_internal/event-state/event-fire-limits.html`
- `wpt_internal/event-state/event-fire-descendants.html`
- `wpt_internal/event-state/event-fire-documents.html`
- `wpt_internal/event-state/event-fire-values.html`
- `wpt_internal/event-state/event-state-parsing.html`
- `wpt_internal/event-state/event-fire-actions.html`
- `wpt_internal/event-state/edge-cases.html`
- `wpt_internal/event-state/event-fire-processing.html`
- `wpt_internal/event-state/event-fire-path.html`

</details>

### Memory safety: Not passed

278 tests ran as expected, 19 didn't: 16 of them also fail without the feature. New failures: wpt_internal/event-state/event-fire-events.html, wpt_internal/event-state/event-fire-dispatch.html, wpt_internal/event-state/event-fire-input.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

301 tests: 256 passed, 4 skipped, 21 expected failures, 16 known failures, 1 flaky, 3 failed.

#### Didn't pass or didn't run

- `wpt_internal/event-state/event-fire-input.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerenter and pointerleave when the pointer moves onto descendants
    assert_equals: the pointer is in the inner element expected &quot;data-in&quot; but got &quot;&quot;
  [FAIL] a host toggles once when the pointer enters or leaves its shadow tree
    assert_array_equals: precondition: the pointer entered an element in the shadow tree too lengths differ, expected array [true] length 1, got [true, true] length 2
  [FAIL] a change that moves the element away from the pointer doesn&#39;t block the page
    assert_greater_than_equal: precondition: the pointer entered the element, which moved it away expected a number greater than or equal to 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/event-state/event-fire-events.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] pointerenter and pointerleave
    assert_true: the pointer entered: should have data-in expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/event-state/event-fire-dispatch.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the changes are collected before a capturing listener on the window runs
    assert_true: the styles were read before the first listener in the path, a capturing one on the window, changed them (#collecting): should have data-on expected true got false
  [FAIL] the path from before the listeners ran is used
    assert_true: an element that was in the path when the event was dispatched (#collecting): should have data-on expected true got false
  [FAIL] the name in event-attribute from before the listeners ran is used
    assert_true: event-attribute from before the listener ran (#collecting): should have data-first expected true got false
  [FAIL] an outer element doesn&#39;t toggle when a listener removes the inner one
    assert_true: the outer one, clicked itself: should have data-on expected true got false
  [FAIL] an event that is dispatched twice counts twice
    assert_true: the first dispatch: should have data-on expected true got false
  [FAIL] an element in a subtree with display: none counts
    assert_true: an element doesn&#39;t need a box, in a subtree with display: none either (#collecting): should have data-on expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/uievents/order-of-events/mouse-events/mouseevents-mousemove.htm`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Mousemove events
    assert_equals: Two mousemove events expected 2 but got 1
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
    assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/uievents/order-of-events/mouse-events/wheel-multiple-sources-deadlock.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Simultaneous wheel events in different directions should not deadlock.
    assert_approx_equals: Vertical delta from wheel1 must be processed. expected 50 +/- 0.1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after focusing different site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  [FAIL] Check focus event after focusing same site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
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
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/uievents/order-of-events/mouse-events/wheel-basic.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) Error: element event-dispatch intercepted error</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-true`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-multiple-action-chains.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=transaction-not-bound-to-scroll-frame`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-elements.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-false`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/scrollend-event-fires-on-visual-viewport.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=none`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-move.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=scroll-over-scrollable-child`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-removal.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=target-basic`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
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
- `external/wpt/uievents/order-of-events/mouse-events/mouseover-out.html`: **expected failure** (TIMEOUT (alone: FAIL)). Chromium's test expectations already expect it to fail: TIMEOUT PASS FAIL CRASH.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Mouseover/out events
    assert_equals: should have triggered a mouseover in the outer before expected 1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=contents`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/uievents/order-of-events/focus-events/legacy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/event-state/event-fire-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/dom/events/EventListener-incumbent-global-2.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/dom/events/EventListener-incumbent-global-1.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>256 passed</summary>

- `external/wpt/dom/events/Event-returnValue.html`
- `external/wpt/dom/events/event-global-replaceable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/synthetic-events-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/generic-events-stay-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/event-listener-not-fully-active-navigated.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent-returnvalue.html`
- `external/wpt/dom/events/Event-dispatch-on-disabled-elements.html`
- `external/wpt/dom/events/EventTarget-add-listener-platform-object.html`
- `external/wpt/dom/events/event-listener-not-fully-active-target.html`
- `external/wpt/dom/events/Event-dispatch-throwing-multiple-globals.html`
- `external/wpt/dom/events/shadow-relatedTarget.html`
- `external/wpt/dom/events/Body-FrameSet-Event-Handlers.html`
- `external/wpt/dom/events/Event-dispatch-redispatch.html`
- `external/wpt/dom/events/Event-constructors.any.html`
- `external/wpt/dom/events/Event-type-empty.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped-non-node.html`
- `external/wpt/dom/events/Event-dispatch-single-activation-behavior.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.html`
- `external/wpt/dom/events/keypress-dispatch-crash.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-sequence-of-scrolls.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-with-snap-on-fractional-offset.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-element-with-overscroll-behavior.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-for-repeat-key-ending-after-scroll-container-end-is-reached.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-snap.html`
- `external/wpt/dom/events/scrolling/scrollend-event-handler-content-attributes.html`
- `external/wpt/dom/events/scrolling/input-text-scroll-event-when-using-arrow-keys.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-after-removing-scroller.tentative.html`
- `external/wpt/dom/events/scrolling/save-iframe-scroll-offset-when-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scroll-cross-origin-iframes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-for-user-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-once-for-interrupted-smooth-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-on-no-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-fires-to-text-input.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scroll-events-fired-once-per-frame-across-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-instant-scroll-in-microtask.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/visibility-hidden-scrolls.html`
- `external/wpt/dom/events/scrolling/wheel-event-composed.html`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-element.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollIntoView-in-onscroll-to-sticky.html`
- `external/wpt/dom/events/scrolling/iframe-chains.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-iframe.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-to-iframe-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-document.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-layout-clamping.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=nested-scrollIntoView`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-mandatory-snap-point-after-load.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scroll-event-not-fired-on-ancestor-style-change.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-smooth`
- `external/wpt/dom/events/Event-timestamp-high-resolution.https.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.worker.html`
- `external/wpt/dom/events/webkit-animation-end-event.html`
- `external/wpt/dom/events/preventDefault-during-activation-behavior.html`
- `external/wpt/dom/events/Event-subclasses-constructors.html`
- `external/wpt/dom/events/webkit-transition-end-event.html`
- `external/wpt/dom/events/Event-dispatch-handlers-changed.html`
- `external/wpt/dom/events/CustomEvent.html`
- `external/wpt/dom/events/Event-timestamp-safe-resolution.html`
- `external/wpt/dom/events/EventListenerOptions-capture.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-true.html`
- `external/wpt/dom/events/event-listener-not-fully-active-callback.html`
- `external/wpt/dom/events/Event-initEvent.html`
- `external/wpt/dom/events/handler-count.html?document`
- `external/wpt/dom/events/Event-defaultPrevented-after-dispatch.html`
- `external/wpt/dom/events/event-global-event-targets.html`
- `external/wpt/dom/events/Event-constructors.any.worker.html`
- `external/wpt/dom/events/Event-dispatch-omitted-capture.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped.html`
- `external/wpt/dom/events/webkit-animation-iteration-event.html`
- `external/wpt/dom/events/event-global-extra.window.html`
- `external/wpt/dom/events/element-click.html`
- `external/wpt/dom/events/event-global-is-still-set-when-reporting-exception-onerror.html`
- `external/wpt/dom/events/Event-dispatch-multiple-stopPropagation.html`
- `external/wpt/dom/events/event-listener-not-fully-active-adopted-node.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.html`
- `external/wpt/dom/events/legacy-pre-activation-behavior.window.html`
- `external/wpt/dom/events/handler-count.html?window`
- `external/wpt/dom/events/event-global-is-still-set-when-coercing-beforeunload-result.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.worker.html`
- `external/wpt/dom/events/focus-event-document-move.html`
- `external/wpt/dom/events/Event-type.html`
- `external/wpt/dom/events/webkit-animation-start-event.html`
- `external/wpt/dom/events/Event-timestamp-cross-realm-getter.html`
- `external/wpt/dom/events/EventListener-handleEvent-not-callable-after-caught-exception.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.worker.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.html`
- `external/wpt/dom/events/event-src-element-nullable.html`
- `external/wpt/dom/events/EventListener-handleEvent-cross-realm.html`
- `external/wpt/dom/events/window-composed-path.html`
- `external/wpt/dom/events/EventTarget-window-constructor.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.html`
- `external/wpt/dom/events/remove-all-listeners.html`
- `external/wpt/dom/events/Event-init-while-dispatching.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent.html`
- `external/wpt/dom/events/EventTarget-constructible.any.html`
- `external/wpt/dom/events/no-focus-events-at-clicking-editable-content-in-link.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.html`
- `external/wpt/dom/events/EventListener-invoke-legacy.html`
- `external/wpt/dom/events/Event-cancelBubble.html`
- `external/wpt/dom/events/pointer-event-document-move.html`
- `external/wpt/dom/events/window-event-restored-after-throwing-onerror.html`
- `external/wpt/dom/events/Event-defaultPrevented.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.html`
- `external/wpt/dom/events/click-on-absolute-pseudo.html`
- `external/wpt/dom/events/Event-dispatch-reenter.html`
- `external/wpt/dom/events/Event-dispatch-target-moved.html`
- `external/wpt/dom/events/Event-isTrusted.any.html`
- `external/wpt/dom/events/Event-isTrusted.any.worker.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.worker.html`
- `external/wpt/dom/events/event-disabled-dynamic.html`
- `external/wpt/dom/events/Event-dispatch-bubble-canceled.html`
- `external/wpt/dom/events/Event-dispatch-target-removed.html`
- `external/wpt/dom/events/KeyEvent-initKeyEvent.html`
- `external/wpt/dom/events/EventListener-addEventListener.sub.window.html`
- `external/wpt/dom/events/Event-propagation.html`
- `external/wpt/dom/events/Event-dispatch-detached-click.html`
- `external/wpt/dom/events/EventListener-handleEvent.html`
- `external/wpt/dom/events/Event-dispatch-other-document.html`
- `external/wpt/dom/events/event-global-set-before-handleEvent-lookup.window.html`
- `external/wpt/dom/events/mouse-event-retarget.html`
- `external/wpt/dom/events/passive-by-default-non-node.html`
- `external/wpt/dom/events/event-global.worker.html`
- `external/wpt/dom/events/Event-dispatch-click.tentative.html`
- `external/wpt/dom/events/Event-stopImmediatePropagation.html`
- `external/wpt/dom/events/EventTarget-constructible.any.worker.html`
- `external/wpt/dom/events/relatedTarget.window.html`
- `external/wpt/dom/events/passive-by-default.html`
- `external/wpt/dom/events/event-handler-attribute-replace-preserves-passive.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.worker.html`
- `external/wpt/dom/events/Event-constants.html`
- `external/wpt/dom/events/Event-dispatch-detached-input-and-change.html`
- `external/wpt/dom/events/Event-dispatch-order.html`
- `external/wpt/dom/events/Event-dispatch-throwing.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-false.html`
- `external/wpt/dom/events/handler-count.html?element`
- `external/wpt/dom/events/Event-dispatch-listener-order.window.html`
- `external/wpt/dom/events/replace-event-listener-null-browsing-context-crash.html`
- `external/wpt/dom/events/Event-dispatch-multiple-cancelBubble.html`
- `external/wpt/dom/events/label-default-action.html`
- `external/wpt/dom/events/Event-dispatch-order-at-target.html`
- `external/wpt/dom/events/Event-dispatch-click.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.worker.html`
- `external/wpt/dom/events/event-global.html`
- `external/wpt/dom/events/EventTarget-this-of-listener.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-management-expectations.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-contained.html`
- `external/wpt/uievents/order-of-events/focus-events/focus.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-automated-blink-webkit.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-html.html`
- `external/wpt/uievents/order-of-events/mouse-events/mousemove-between.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-order.html`
- `external/wpt/uievents/order-of-events/mouse-events/wheel-scrolling.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-cancel.html`
- `external/wpt/uievents/order-of-events/mouse-events/mousemove-across.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-div.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-body.html`
- `external/wpt/uievents/click/dblclick_event_on_text_control_inputs.html`
- `external/wpt/uievents/click/click_event_target_child_parent.html`
- `external/wpt/uievents/click/dblclick_event_mouse.html`
- `external/wpt/uievents/click/click_event_target_siblings.html`
- `external/wpt/uievents/click/click_events_on_input.html`
- `external/wpt/uievents/click/auxclick_event.html`
- `external/wpt/uievents/click/contextmenu_event.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `wpt_internal/event-state/event-state-parsing.html`
- `wpt_internal/event-state/event-fire-path.html`
- `wpt_internal/event-state/event-fire-documents.html`
- `wpt_internal/event-state/event-fire-values.html`
- `wpt_internal/event-state/event-fire-descendants.html`
- `wpt_internal/event-state/event-fire-escaped-names.html`
- `wpt_internal/event-state/event-fire-actions.html`
- `wpt_internal/event-state/event-fire-processing.html`
- `wpt_internal/event-state/event-fire-limits.html`
- `wpt_internal/event-state/edge-cases.html`

</details>

### Regressions: Passed

267 tests ran as expected, 17 didn't: 16 of them also fail without the feature.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

287 tests: 248 passed, 3 skipped, 1 unexpected pass, 19 expected failures, 16 known failures.

#### Didn't pass or didn't run

- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
    assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check focus event after focusing different site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  [FAIL] Check focus event after focusing same site iframe
    assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check trailing events
    assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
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
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/uievents/order-of-events/mouse-events/wheel-multiple-sources-deadlock.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Simultaneous wheel events in different directions should not deadlock.
    assert_approx_equals: Vertical delta from wheel1 must be processed. expected 50 +/- 0.1 but got 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Check result
    assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-no-scroll-after-prevent-default.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-move.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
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
- `external/wpt/dom/events/scrolling/scrollend-event-fires-on-visual-viewport.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-false`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=none`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=scroll-over-scrollable-child`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-removal.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-elements.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) TypeError: action_sequence[0].actions should only have one action for the wheel input source</pre>

  </details>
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
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-display-change.html?include=contents`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-target-resize.html?include=passive-true`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=target-basic`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/uievents/order-of-events/mouse-events/wheel-basic.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) Error: element event-dispatch intercepted error</pre>

  </details>
- `external/wpt/dom/events/scrolling/wheel-event-transactions-basic.html?include=transaction-not-bound-to-scroll-frame`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/dom/events/scrolling/wheel-event-transactions-multiple-action-chains.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/uievents/order-of-events/focus-events/legacy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/dom/events/EventListener-incumbent-global-1.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/dom/events/EventListener-incumbent-global-2.sub.html`: **skipped**. Chromium's test expectations skip it on this platform.

<details markdown="1"><summary>248 passed</summary>

- `external/wpt/dom/events/Event-dispatch-omitted-capture.html`
- `external/wpt/dom/events/handler-count.html?element`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.worker.html`
- `external/wpt/dom/events/Event-isTrusted.any.worker.html`
- `external/wpt/dom/events/legacy-pre-activation-behavior.window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-body.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/synthetic-events-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-mousewheel-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchstart-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-mousewheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-wheel-event-listener-on-window.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchmove-event-listener-on-div.html`
- `external/wpt/dom/events/non-cancelable-when-passive/non-passive-touchmove-event-listener-on-root.html`
- `external/wpt/dom/events/non-cancelable-when-passive/generic-events-stay-cancelable.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-wheel-event-listener-on-document.html`
- `external/wpt/dom/events/non-cancelable-when-passive/passive-touchstart-event-listener-on-body.html`
- `external/wpt/dom/events/Event-type-empty.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-true.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.html`
- `external/wpt/dom/events/event-listener-not-fully-active-navigated.html`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.html`
- `external/wpt/dom/events/Event-subclasses-constructors.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.worker.html`
- `external/wpt/dom/events/mouse-event-retarget.html`
- `external/wpt/dom/events/replace-event-listener-null-browsing-context-crash.html`
- `external/wpt/dom/events/event-global-set-before-handleEvent-lookup.window.html`
- `external/wpt/dom/events/Event-constructors.any.worker.html`
- `external/wpt/dom/events/handler-count.html?document`
- `external/wpt/dom/events/AddEventListenerOptions-signal.any.worker.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.worker.html`
- `external/wpt/dom/events/event-global.html`
- `external/wpt/dom/events/Body-FrameSet-Event-Handlers.html`
- `external/wpt/dom/events/event-listener-not-fully-active-adopted-node.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.html`
- `external/wpt/dom/events/event-global-extra.window.html`
- `external/wpt/dom/events/Event-dispatch-throwing-multiple-globals.html`
- `external/wpt/dom/events/EventListener-handleEvent-not-callable-after-caught-exception.html`
- `external/wpt/dom/events/Event-timestamp-cross-realm-getter.html`
- `external/wpt/dom/events/AddEventListenerOptions-once.any.html`
- `external/wpt/dom/events/webkit-animation-iteration-event.html`
- `external/wpt/dom/events/event-handler-attribute-replace-preserves-passive.html`
- `external/wpt/dom/events/Event-dispatch-detached-click.html`
- `external/wpt/dom/events/KeyEvent-initKeyEvent.html`
- `external/wpt/dom/events/Event-returnValue.html`
- `external/wpt/dom/events/Event-constructors.any.html`
- `external/wpt/dom/events/Event-dispatch-multiple-cancelBubble.html`
- `external/wpt/dom/events/event-global.worker.html`
- `external/wpt/dom/events/Event-defaultPrevented-after-dispatch.html`
- `external/wpt/dom/events/Event-dispatch-reenter.html`
- `external/wpt/dom/events/Event-dispatch-click.html`
- `external/wpt/dom/events/Event-type.html`
- `external/wpt/dom/events/remove-all-listeners.html`
- `external/wpt/dom/events/EventTarget-add-remove-listener.any.html`
- `external/wpt/dom/events/EventTarget-constructible.any.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-once-for-interrupted-smooth-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-layout-clamping.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scroll-event-not-fired-on-ancestor-style-change.html`
- `external/wpt/dom/events/scrolling/scrollIntoView-in-onscroll-to-sticky.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-iframe.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-element-with-overscroll-behavior.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-instant-scroll-in-microtask.html`
- `external/wpt/dom/events/scrolling/wheel-event-composed.html`
- `external/wpt/dom/events/scrolling/visibility-hidden-scrolls.html`
- `external/wpt/dom/events/scrolling/scrollend-fires-to-text-input.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-to-iframe-window.html`
- `external/wpt/dom/events/scrolling/input-text-scroll-event-when-using-arrow-keys.html`
- `external/wpt/dom/events/scrolling/scroll-events-fired-once-per-frame-across-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-handler-content-attributes.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollTop-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-document.html`
- `external/wpt/dom/events/scrolling/iframe-chains.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-mandatory-snap-point-after-load.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollLeft-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-fires-for-repeat-key-ending-after-scroll-container-end-is-reached.html`
- `external/wpt/dom/events/scrolling/scrollend-event-for-user-scroll.html`
- `external/wpt/dom/events/scrolling/scroll-cross-origin-iframes.html`
- `external/wpt/dom/events/scrolling/scrollend-with-snap-on-fractional-offset.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=root-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-smooth`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-after-removing-scroller.tentative.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=subframe-scrollTop-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=root-inline-start-block-start-behavior-smooth`
- `external/wpt/dom/events/scrolling/scroll-event-fired-to-element.html`
- `external/wpt/dom/events/scrolling/save-iframe-scroll-offset-when-display-none.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-to-window.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scroll-attr-change.html?include=root-scrollLeft-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-snap.html`
- `external/wpt/dom/events/scrolling/scrollend-event-not-fired-on-no-scroll.html`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=subframe-inline-end-block-end-behavior-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollBy-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-programmatic-scroll.html?include=subframe-scrollTo-auto`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-for-scrollIntoView.html?include=nested-scrollIntoView`
- `external/wpt/dom/events/scrolling/scrollend-event-fired-after-sequence-of-scrolls.tentative.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped-non-node.html`
- `external/wpt/dom/events/EventTarget-add-listener-platform-object.html`
- `external/wpt/dom/events/Event-dispatch-target-moved.html`
- `external/wpt/dom/events/Event-cancelBubble.html`
- `external/wpt/dom/events/Event-dispatch-throwing.html`
- `external/wpt/dom/events/Event-propagation.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.https.html`
- `external/wpt/dom/events/window-composed-path.html`
- `external/wpt/dom/events/EventListener-invoke-legacy.html`
- `external/wpt/dom/events/event-global-replaceable.html`
- `external/wpt/dom/events/Event-dispatch-listener-order.window.html`
- `external/wpt/dom/events/preventDefault-during-activation-behavior.html`
- `external/wpt/dom/events/Event-dispatch-bubble-canceled.html`
- `external/wpt/dom/events/EventListener-addEventListener.sub.window.html`
- `external/wpt/dom/events/Event-dispatch-order-at-target.html`
- `external/wpt/dom/events/EventTarget-removeEventListener.any.worker.html`
- `external/wpt/dom/events/Event-stopImmediatePropagation.html`
- `external/wpt/dom/events/Event-dispatch-single-activation-behavior.html`
- `external/wpt/dom/events/EventListener-handleEvent.html`
- `external/wpt/dom/events/Event-dispatch-order.html`
- `external/wpt/dom/events/EventTarget-window-constructor.html`
- `external/wpt/dom/events/Event-constants.html`
- `external/wpt/dom/events/handler-count.html?window`
- `external/wpt/dom/events/passive-by-default.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent.html`
- `external/wpt/dom/events/passive-by-default-non-node.html`
- `external/wpt/dom/events/AddEventListenerOptions-passive.any.worker.html`
- `external/wpt/dom/events/EventListener-handleEvent-cross-realm.html`
- `external/wpt/dom/events/Event-dispatch-handlers-changed.html`
- `external/wpt/dom/events/keypress-dispatch-crash.html`
- `external/wpt/dom/events/EventListenerOptions-capture.html`
- `external/wpt/dom/events/event-disabled-dynamic.html`
- `external/wpt/dom/events/EventTarget-constructible.any.worker.html`
- `external/wpt/dom/events/focus-event-document-move.html`
- `external/wpt/dom/events/Event-dispatch-detached-input-and-change.html`
- `external/wpt/dom/events/Event-defaultPrevented.html`
- `external/wpt/dom/events/shadow-relatedTarget.html`
- `external/wpt/dom/events/Event-timestamp-safe-resolution.html`
- `external/wpt/dom/events/window-event-restored-after-throwing-onerror.html`
- `external/wpt/dom/events/webkit-animation-start-event.html`
- `external/wpt/dom/events/Event-dispatch-target-removed.html`
- `external/wpt/dom/events/Event-dispatch-multiple-stopPropagation.html`
- `external/wpt/dom/events/element-click.html`
- `external/wpt/dom/events/event-listener-not-fully-active-callback.html`
- `external/wpt/dom/events/event-listener-not-fully-active-target.html`
- `external/wpt/dom/events/Event-init-while-dispatching.html`
- `external/wpt/dom/events/Event-dispatch-other-document.html`
- `external/wpt/dom/events/event-global-event-targets.html`
- `external/wpt/dom/events/webkit-transition-end-event.html`
- `external/wpt/dom/events/Event-timestamp-high-resolution.html`
- `external/wpt/dom/events/EventTarget-this-of-listener.html`
- `external/wpt/dom/events/no-focus-events-at-clicking-editable-content-in-link.html`
- `external/wpt/dom/events/event-src-element-nullable.html`
- `external/wpt/dom/events/Event-dispatch-on-disabled-elements.html`
- `external/wpt/dom/events/EventTarget-dispatchEvent-returnvalue.html`
- `external/wpt/dom/events/click-on-absolute-pseudo.html`
- `external/wpt/dom/events/event-global-is-still-set-when-reporting-exception-onerror.html`
- `external/wpt/dom/events/Event-dispatch-propagation-stopped.html`
- `external/wpt/dom/events/Event-dispatch-redispatch.html`
- `external/wpt/dom/events/Event-dispatch-click.tentative.html`
- `external/wpt/dom/events/Event-isTrusted.any.html`
- `external/wpt/dom/events/label-default-action.html`
- `external/wpt/dom/events/CustomEvent.html`
- `external/wpt/dom/events/event-global-is-still-set-when-coercing-beforeunload-result.html`
- `external/wpt/dom/events/EventTarget-addEventListener.any.html`
- `external/wpt/dom/events/Event-initEvent.html`
- `external/wpt/dom/events/Event-dispatch-bubbles-false.html`
- `external/wpt/dom/events/webkit-animation-end-event.html`
- `external/wpt/dom/events/pointer-event-document-move.html`
- `external/wpt/dom/events/relatedTarget.window.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-management-expectations.html`
- `external/wpt/uievents/order-of-events/focus-events/focus.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-contained.html`
- `external/wpt/uievents/order-of-events/focus-events/focus-automated-blink-webkit.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-body.html`
- `external/wpt/uievents/order-of-events/mouse-events/mousemove-across.html`
- `external/wpt/uievents/order-of-events/mouse-events/mousemove-between.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-html.html`
- `external/wpt/uievents/order-of-events/mouse-events/mouseover-out.html`
- `external/wpt/uievents/order-of-events/mouse-events/wheel-scrolling.html`
- `external/wpt/uievents/order-of-events/mouse-events/mouseevents-mousemove.htm`
- `external/wpt/uievents/order-of-events/mouse-events/click-order.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-on-div.html`
- `external/wpt/uievents/order-of-events/mouse-events/click-cancel.html`
- `external/wpt/uievents/click/click_event_target_siblings.html`
- `external/wpt/uievents/click/contextmenu_event.html`
- `external/wpt/uievents/click/click_events_on_input.html`
- `external/wpt/uievents/click/click_event_target_child_parent.html`
- `external/wpt/uievents/click/dblclick_event_mouse.html`
- `external/wpt/uievents/click/dblclick_event_on_text_control_inputs.html`
- `external/wpt/uievents/click/auxclick_event.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`

</details>

### Security review: Passed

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

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/event-state`.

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
