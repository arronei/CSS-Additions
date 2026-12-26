# Note presentations patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-26 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

89/90 proposal tests; web_tests: 10 tests ran as expected, 1 didn't: New failures: wpt_internal/note-presentations/note-presentations-keyboard.html

Ran 2026-12-26 07:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

23 tests: 19 passed, 2 skipped, 2 failed.

#### Didn't pass or didn't run

- `note-presentations/tests/note-presentations-keyboard.html`: **failed** (8/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a sidenote&#39;s call scrolls to it, and its marker scrolls back
  assert_true: activating the call scrolls the sidenote&#39;s marker into view (#interaction; note element #focus-and-activation) expected true got false</pre>

  </details>
- `wpt_internal/note-presentations/note-presentations-keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the tab order goes through a popover note while it is shown, and past it while it is hidden
    assert_equals: a hidden note&#39;s marker and links are not rendered, so they aren&#39;t in the tab order (#popover-presentation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] showing and hiding a popover note leaves focus on its call
    assert_equals: &quot;focus is still on the call&quot; (#example-keyboard): the next Tab goes to what follows it expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] the marker of a popover note hides the note and goes back to the call
    assert_equals: it is the call that has focus: the next Tab goes to what follows it (#interaction; note element #focus-and-activation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] Escape inside a popover note hides it and goes back to the call
    assert_equals: precondition: focus is on the link in the shown note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s marker comes straight after its call in the tab order
    assert_equals: then what is in the note expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] Enter goes from a sidenote&#39;s call to its marker and back
    assert_equals: focus was on the marker: the next Tab goes into the note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s call scrolls to it, and its marker scrolls back
    assert_true: activating the call scrolls the sidenote&#39;s marker into view (#interaction; note element #focus-and-activation) expected true got false</pre>

  </details>
- `wpt_internal/note-presentations/note-presentations-print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-presentations/note-presentations-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>19 passed</summary>

- `note-presentations/tests/note-presentations-accessibility.html` (3/3 subtests)
- `note-presentations/tests/note-presentations-calls.html` (7/7 subtests)
- `note-presentations/tests/note-presentations-dynamic.html` (8/8 subtests)
- `note-presentations/tests/note-presentations-fragment.html` (2/2 subtests)
- `note-presentations/tests/note-presentations-parsing.html` (10/10 subtests)
- `note-presentations/tests/note-presentations-popover-position.html` (6/6 subtests)
- `note-presentations/tests/note-presentations-popover.html` (17/17 subtests)
- `note-presentations/tests/note-presentations-rendering.html` (4/4 subtests)
- `note-presentations/tests/note-presentations-sidenote.html` (24/24 subtests)
- `wpt_internal/note-presentations/note-presentations-sidenote.html`
- `wpt_internal/note-presentations/note-presentations-calls.html`
- `wpt_internal/note-presentations/note-presentations-dynamic.html`
- `wpt_internal/note-presentations/edge-cases.html`
- `wpt_internal/note-presentations/note-presentations-rendering.html`
- `wpt_internal/note-presentations/note-presentations-popover.html`
- `wpt_internal/note-presentations/note-presentations-accessibility.html`
- `wpt_internal/note-presentations/note-presentations-popover-position.html`
- `wpt_internal/note-presentations/note-presentations-fragment.html`
- `wpt_internal/note-presentations/note-presentations-parsing.html`

</details>

### Memory safety: Not passed

363 tests ran as expected, 10 didn't: 9 of them also fail without the feature. New failures: wpt_internal/note-presentations/note-presentations-keyboard.html

Ran 2026-12-26 07:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

379 tests: 351 passed, 6 skipped, 12 expected failures, 9 known failures, 1 failed.

#### Didn't pass or didn't run

- `wpt_internal/note-presentations/note-presentations-keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the tab order goes through a popover note while it is shown, and past it while it is hidden
    assert_equals: a hidden note&#39;s marker and links are not rendered, so they aren&#39;t in the tab order (#popover-presentation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] showing and hiding a popover note leaves focus on its call
    assert_equals: &quot;focus is still on the call&quot; (#example-keyboard): the next Tab goes to what follows it expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] the marker of a popover note hides the note and goes back to the call
    assert_equals: it is the call that has focus: the next Tab goes to what follows it (#interaction; note element #focus-and-activation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] Escape inside a popover note hides it and goes back to the call
    assert_equals: precondition: focus is on the link in the shown note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s marker comes straight after its call in the tab order
    assert_equals: then what is in the note expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] Enter goes from a sidenote&#39;s call to its marker and back
    assert_equals: focus was on the marker: the next Tab goes into the note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s call scrolls to it, and its marker scrolls back
    assert_true: activating the call scrolls the sidenote&#39;s marker into view (#interaction; note element #focus-and-activation) expected true got false</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/focus.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [27108:56428:1225/224931.167:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7e940214b168:[DESTROYED] LayoutBlockFlow	NOTE id=&quot;n&quot;
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7abe3866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7abe5d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7ac06af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7ac06aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7ac0cbd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7ac0cac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff7aeec21d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff7b4d5ae18+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff7aeebdeeb+3bb]</pre>

  </details>
- `wpt_internal/note-element/interface.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::footnote-call is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-call styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] ::footnote-marker is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-marker styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/rendering.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [51836:45932:1225/224919.935:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7ebc021440b8:[DESTROYED] LayoutTextFragment (anonymous) &quot;2&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7abe3866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7abe5d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7ac06af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7ac06aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7ac0cbd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7ac0cac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff7aeec21d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff7b4d5ae18+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff7aeebdeeb+3bb]</pre>

  </details>
- `wpt_internal/note-element/edge-cases.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [56412:3920:1225/224912.663:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7ecc02154cd8:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7abe3866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7abe5d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7ac06af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7ac06aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7ac0cbd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7ac0cac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff7aeec21d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff7b4d5ae18+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff7aeebdeeb+3bb]</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] hidePopover() hides a showing popover=auto once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=auto once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/dynamic.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [57100:53484:1225/224901.939:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7ebc02146498:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff7abe3866a+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff7abe5d80b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff7ac06af33+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff7ac06aa26+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff7ac0cbd8c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff7ac0cac18+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::LayoutObject::Destroy [0x7ff7aeec21d2+462]
  STDERR: 	content_shell!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ff7b4d5ae18+68]
  STDERR: 	content_shell!blink::LayoutObject::WillBeDestroyed [0x7ff7aeebdeeb+3bb]</pre>

  </details>
- `wpt_internal/note-element/calls.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the footnote counter has the note number in the call and in the marker, and authors can restyle both
    assert_approx_equals: in the marker, the footnote counter has the value of the note number: counter(footnote, ticks) &quot;.&quot; on the third note shows &quot;iii.&quot; (#calls-and-markers) expected 35 +/- 1.5 but got 33
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/keyboard.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the call goes to the footnote, and the marker comes back
    assert_true: Enter on the call scrolls to the note expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02103948 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-007.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02107B68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-009.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ECC02103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-006.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402111D00 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-008.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402103830 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402103948 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402112EC8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-9.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021125D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-006.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B3C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-8.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B4A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021076E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-7.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402112FA8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/note-element/manual/copying-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-presentations/note-presentations-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-presentations/note-presentations-print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/focus-ring-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>351 passed</summary>

- `wpt_internal/note-element/dom.html`
- `wpt_internal/note-element/accessibility.html`
- `wpt_internal/note-element/numbering.html`
- `wpt_internal/note-element/parsing.html`
- `wpt_internal/note-element/copying.https.html`
- `wpt_internal/note-element/nested.html`
- `wpt_internal/note-presentations/edge-cases.html`
- `wpt_internal/note-presentations/note-presentations-parsing.html`
- `wpt_internal/note-presentations/note-presentations-sidenote.html`
- `wpt_internal/note-presentations/note-presentations-rendering.html`
- `wpt_internal/note-presentations/note-presentations-fragment.html`
- `wpt_internal/note-presentations/note-presentations-accessibility.html`
- `wpt_internal/note-presentations/note-presentations-popover.html`
- `wpt_internal/note-presentations/note-presentations-calls.html`
- `wpt_internal/note-presentations/note-presentations-dynamic.html`
- `wpt_internal/note-presentations/note-presentations-popover-position.html`
- `external/wpt/css/CSS2/floats/zero-available-space-float-positioning.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-empty-margin-box.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-004.html`
- `external/wpt/css/CSS2/floats/table-sizing-with-adjacent-floats.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-formatting-context-root-dynamic.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-1.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1906768.html`
- `external/wpt/css/CSS2/floats/crashtests/float-append-child.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-6.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904421.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-7.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-1-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-2-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904419.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-5.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-3-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/huge-width-after-float.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-2.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-8.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904409.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-4.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904428.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-3.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001b.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-6.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref2.xht`
- `external/wpt/css/CSS2/floats/float-wider-than-line-inside-inline-with-block.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-005.html`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-001.xht`
- `external/wpt/css/CSS2/floats/float-after-block-with-collapsed-margin-inside-inline.html`
- `external/wpt/css/CSS2/floats/list-item-taller-than-opportunity-001.html`
- `external/wpt/css/CSS2/floats/float-nowrap-2.html`
- `external/wpt/css/CSS2/floats/floats-placement-003.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001c.xht`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-4.html`
- `external/wpt/css/CSS2/floats/float-in-self-painting-inline.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-001.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-006.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002l.xht`
- `external/wpt/css/CSS2/floats/overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-root.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001a.tentative.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-001.html`
- `external/wpt/css/CSS2/floats/floats-in-table-caption-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-table.xht`
- `external/wpt/css/CSS2/floats/float-no-content-beside-001.html`
- `external/wpt/css/CSS2/floats/float-in-inline-anonymous-block-with-overflow-hidden.html`
- `external/wpt/css/CSS2/floats/float-in-nested-multicol-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-003.tentative.html`
- `external/wpt/css/CSS2/floats/non-overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3-ref.html`
- `external/wpt/css/CSS2/floats/overflow-scroll-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-in-block-inside-inline-paint-order.html`
- `external/wpt/css/CSS2/floats/float-wider-than-containing-block-next-to-float-taking-no-room.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/line-pushed-by-floats-crash.html`
- `external/wpt/css/CSS2/floats/floats-placement-004.html`
- `external/wpt/css/CSS2/floats/float-paint-relayout.html`
- `external/wpt/css/CSS2/floats/floats-saturated-position-crash.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-008.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-002.html`
- `external/wpt/css/CSS2/floats/float-backface-visibility-change-overhanging.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-002.tentative.html`
- `external/wpt/css/CSS2/floats/negative-block-margin-pushing-float-out-of-block-formatting-context.html`
- `external/wpt/css/CSS2/floats/floats-placement-006.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-003.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-hyphen-rewind-1.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002l.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-010.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-table.xht`
- `external/wpt/css/CSS2/floats/float-below-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-004.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-007.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001l.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-001.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-005.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-007.xht`
- `external/wpt/css/CSS2/floats/computed-float-position-absolute.html`
- `external/wpt/css/CSS2/floats/floats-in-inline-content-intrinsic-size-001.html`
- `external/wpt/css/CSS2/floats/float-after-float-with-negative-margin-avoids-earlier-float.html`
- `external/wpt/css/CSS2/floats/floats-placement-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002r.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-005.html`
- `external/wpt/css/CSS2/floats/adjoining-floats-dynamic.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-table.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-012.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003r.xht`
- `external/wpt/css/CSS2/floats/hit-test-floats-004.html`
- `external/wpt/css/CSS2/floats/remove-float-in-first-line.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-008.html`
- `external/wpt/css/CSS2/floats/float-dynamic-formatting-context.html`
- `external/wpt/css/CSS2/floats/remove-block-between-inline-and-float.html`
- `external/wpt/css/CSS2/floats/new-fc-relayout.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-001.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-002.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-002.xht`
- `external/wpt/css/CSS2/floats/inheritance.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-position-001.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-001.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-005.xht`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-003.html`
- `external/wpt/css/CSS2/floats/float-in-inline-002.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-flex-grid-table-dynamic.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-011.html`
- `external/wpt/css/CSS2/floats/float-no-interpolation.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-003.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float.html`
- `external/wpt/css/CSS2/floats/intrinsic-size-float-and-line.html`
- `external/wpt/css/CSS2/floats/negative-margin-float-positioning.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-2.html`
- `external/wpt/css/CSS2/floats/float-in-inline-001.html`
- `external/wpt/css/CSS2/floats/float-after-wrapped-out-of-flow-box.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-overflow.xht`
- `external/wpt/css/CSS2/floats/float-under-flatten-under-preserve-3d.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin-rtl.html`
- `external/wpt/css/CSS2/floats/float-nowrap-4.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-004.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-outside-001.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003r.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-003.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-min-width.html`
- `external/wpt/css/CSS2/floats/block-in-inline-become-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001l.xht`
- `external/wpt/css/CSS2/floats/floats-placement-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-line-wrap-shifted-001.html`
- `external/wpt/css/CSS2/floats/float-table-align-left-quirk.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-009.html`
- `external/wpt/css/CSS2/floats/float-nowrap-5.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003l.xht`
- `external/wpt/css/CSS2/floats/remove-float-then-abspos-in-inline.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-table.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float-2.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-3.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-010.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3.html`
- `external/wpt/css/CSS2/floats/zero-width-floats-positioning.tentative.html`
- `external/wpt/css/CSS2/floats/float-with-absolutely-positioned-child-with-static-inset.html`
- `external/wpt/css/CSS2/floats/zero-width-floats.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-table.xht`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-004.html`
- `external/wpt/css/CSS2/floats/floated-table-wider-than-specified.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001a.xht`
- `external/wpt/css/CSS2/floats/floats-placement-007.html`
- `external/wpt/css/CSS2/floats/floats-placement-005.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-002.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-002.html`
- `external/wpt/css/CSS2/floats/float-nowrap-1.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`

</details>

### Regressions: Passed

353 tests ran as expected, 9 didn't: 9 of them also fail without the feature.

Ran 2026-12-26 07:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

366 tests: 341 passed, 4 skipped, 12 expected failures, 9 known failures.

#### Didn't pass or didn't run

- `external/wpt/html/semantics/popovers/popover-focus-source-contenteditable.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Focus navigation goes to popover after contenteditable source.
    assert_equals: Test with contenteditable source.: Step 4 expected Element node &lt;a href=&quot;#&quot; id=&quot;afterSource1&quot;&gt;after source1&lt;/a&gt; but got Element node &lt;div contenteditable=&quot;&quot; id=&quot;source1&quot;&gt;source1&lt;/div&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/calls.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the footnote counter has the note number in the call and in the marker, and authors can restyle both
    assert_approx_equals: in the marker, the footnote counter has the value of the note number: counter(footnote, ticks) &quot;.&quot; on the third note shows &quot;iii.&quot; (#calls-and-markers) expected 35 +/- 1.5 but got 33
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/interface.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] ::footnote-call is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-call styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  [FAIL] ::footnote-marker is a pseudo-element that author style sheets can select
    assert_equals: an author rule for note::footnote-marker styles the pseudo-element (#calls-and-markers, #example-call-styles) expected &quot;rgb(1, 2, 3)&quot; but got &quot;rgb(0, 0, 0)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/focus.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [51896:56936:1225/224210.794:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x68a40214b778:[DESTROYED] LayoutBlockFlow	NOTE id=&quot;n&quot;
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffefd186195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffefd160e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffefcfbeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffefcfbea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffefcf8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffefcf88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffec7930420+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ffec7944298+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7ffec792ef17+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ffec78ddbcb+6b]
  STDERR: 	blink_core!blink::LayoutBox::WillBeDestroyed [0x7ffec78b5f4c+ac]
  STDERR: 	blink_core!blink::LayoutBlock::WillBeDestroyed [0x7ffec78a9e8a+fa]</pre>

  </details>
- `wpt_internal/note-element/keyboard.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the call goes to the footnote, and the marker comes back
    assert_true: Enter on the call scrolls to the note expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/note-element/rendering.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [44416:29460:1225/224220.174:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x1c040214f7f0:[DESTROYED] LayoutTextFragment (anonymous) &quot;2&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffefd186195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffefd160e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffefcfbeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffefcfbea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffefcf8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffefcf88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffec7930420+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ffec7944298+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7ffec792ef17+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ffec78ddbcb+6b]
  STDERR: 	blink_core!blink::LayoutInline::WillBeDestroyed [0x7ffec790621a+11a]
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffec79303a8+138]</pre>

  </details>
- `wpt_internal/note-element/edge-cases.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [45392:55004:1225/224226.352:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x7bac023e90e8:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffefd186195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffefd160e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffefcfbeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffefcfbea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffefcf8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffefcf88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffec7930420+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ffec7944298+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7ffec792ef17+157]
  STDERR: 	blink_core!blink::LayoutBoxModelObject::WillBeDestroyed [0x7ffec78ddbcb+6b]
  STDERR: 	blink_core!blink::LayoutInline::WillBeDestroyed [0x7ffec790621a+11a]
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffec79303a8+138]</pre>

  </details>
- `wpt_internal/note-element/dynamic.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [43416:57548:1225/224230.649:FATAL:third_party\blink\renderer\core\layout\layout_object.cc:4895] DCHECK failed: !has_ax_object_. 0x46f40214bed0:[DESTROYED] LayoutTextFragment (anonymous) &quot;1&quot; 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffefd186195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffefd160e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffefcfbeb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffefcfbea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffefcf8956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffefcf88bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::LayoutObject::Destroy [0x7ffec7930420+1b0]
  STDERR: 	blink_core!blink::LayoutObjectChildList::DestroyLeftoverChildren [0x7ffec7944298+68]
  STDERR: 	blink_core!blink::LayoutObject::WillBeDestroyed [0x7ffec792ef17+157]</pre>

  </details>
- `external/wpt/html/semantics/popovers/popover-hide-inactive-document.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] hidePopover() hides a showing popover=auto once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=auto once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe is removed
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  [FAIL] hidePopover() hides a showing popover=manual once its iframe navigates away
    assert_array_equals: lengths differ, expected array [&quot;closed&quot;] length 1, got [] length 0
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-8.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000071040210EA58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-009.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000710402112B10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000071040210F030 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-7.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E402113458 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-007.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E40210EC10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E40210B150 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-006.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E40210EE10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-008.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E40210EB38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E402103900 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-rule7-outside-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E40210B458 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/float-nowrap-9.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-006.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000009E40210DB78 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/note-element/manual/copying-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/focus-ring-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/note-element/manual/print-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>341 passed</summary>

- `wpt_internal/note-element/parsing.html`
- `wpt_internal/note-element/accessibility.html`
- `wpt_internal/note-element/copying.https.html`
- `wpt_internal/note-element/nested.html`
- `wpt_internal/note-element/numbering.html`
- `wpt_internal/note-element/dom.html`
- `external/wpt/css/CSS2/floats/floats-placement-005.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-004.html`
- `external/wpt/css/CSS2/floats/floats-in-inline-content-intrinsic-size-001.html`
- `external/wpt/css/CSS2/floats/float-in-self-painting-inline.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904421.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-2.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904419.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-3.html`
- `external/wpt/css/CSS2/floats/crashtests/huge-width-after-float.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-8.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-7.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-2-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-3-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1906768.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-4.html`
- `external/wpt/css/CSS2/floats/crashtests/float-append-child.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-5.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904409.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-6.html`
- `external/wpt/css/CSS2/floats/crashtests/float-rewind-parallel-flow-1-crash.html`
- `external/wpt/css/CSS2/floats/crashtests/firefox-bug-1904428.html`
- `external/wpt/css/CSS2/floats/crashtests/float-dynamic-change-1.html`
- `external/wpt/css/CSS2/floats/zero-width-floats-positioning.tentative.html`
- `external/wpt/css/CSS2/floats/float-after-block-with-collapsed-margin-inside-inline.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001l.xht`
- `external/wpt/css/CSS2/floats/float-wider-than-line-inside-inline-with-block.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002r.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-005.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001b.xht`
- `external/wpt/css/CSS2/floats/zero-available-space-float-positioning.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-line-wrap-shifted-001.html`
- `external/wpt/css/CSS2/floats/remove-float-in-first-line.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-table.xht`
- `external/wpt/css/CSS2/floats/overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-001r.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-004.html`
- `external/wpt/css/CSS2/floats/float-table-align-left-quirk.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001c.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-anonymous-block-with-overflow-hidden.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-003.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-004.html`
- `external/wpt/css/CSS2/floats/overflow-scroll-float-paint-order.html`
- `external/wpt/css/CSS2/floats/float-in-inline-001.html`
- `external/wpt/css/CSS2/floats/list-item-taller-than-opportunity-001.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-008.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-001.html`
- `external/wpt/css/CSS2/floats/float-nowrap-6.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-003.html`
- `external/wpt/css/CSS2/floats/floated-table-wider-than-specified.html`
- `external/wpt/css/CSS2/floats/remove-block-between-inline-and-float.html`
- `external/wpt/css/CSS2/floats/floats-placement-004.html`
- `external/wpt/css/CSS2/floats/float-backface-visibility-change-overhanging.html`
- `external/wpt/css/CSS2/floats/float-root.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-2.html`
- `external/wpt/css/CSS2/floats/float-in-nested-multicol-001.html`
- `external/wpt/css/CSS2/floats/float-below-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-formatting-context-root-dynamic.html`
- `external/wpt/css/CSS2/floats/negative-margin-float-positioning.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float-2.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-002.html`
- `external/wpt/css/CSS2/floats/float-nowrap-3-ref.html`
- `external/wpt/css/CSS2/floats/float-nowrap-5.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003r.xht`
- `external/wpt/css/CSS2/floats/float-with-absolutely-positioned-child-with-static-inset.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001r.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-1.html`
- `external/wpt/css/CSS2/floats/floats-saturated-position-crash.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-004.xht`
- `external/wpt/css/CSS2/floats/new-fc-relayout.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-left-overflow.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-010.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-001a.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-overflow.xht`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-margin-rtl.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-002.tentative.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-empty-margin-box.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-4.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-005.xht`
- `external/wpt/css/CSS2/floats/adjoining-floats-dynamic.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float-3.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-007.xht`
- `external/wpt/css/CSS2/floats/float-in-inline-002.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-outside-001.xht`
- `external/wpt/css/CSS2/floats/float-paint-relayout.html`
- `external/wpt/css/CSS2/floats/float-after-wrapped-out-of-flow-box.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-005.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-left-table.xht`
- `external/wpt/css/CSS2/floats/float-wider-than-containing-block-next-to-float-taking-no-room.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-table.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-hyphen-rewind-1.html`
- `external/wpt/css/CSS2/floats/inheritance.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001a.tentative.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-009.html`
- `external/wpt/css/CSS2/floats/float-after-float-with-negative-margin-avoids-earlier-float.html`
- `external/wpt/css/CSS2/floats/floats-placement-001.html`
- `external/wpt/css/CSS2/floats/zero-space-between-floats-003.html`
- `external/wpt/css/CSS2/floats/float-avoider-next-to-float-with-fractional-height.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-002-right-overflow.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-4.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-float-with-min-width.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-005.html`
- `external/wpt/css/CSS2/floats/computed-float-position-absolute.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-001-right-overflow.xht`
- `external/wpt/css/CSS2/floats/line-pushed-by-floats-crash.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-001l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002r.xht`
- `external/wpt/css/CSS2/floats/floats-placement-002.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004.xht`
- `external/wpt/css/CSS2/floats/zero-width-floats.html`
- `external/wpt/css/CSS2/floats/floats-placement-006.html`
- `external/wpt/css/CSS2/floats/float-in-block-inside-inline-paint-order.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-010.html`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-right-001.xht`
- `external/wpt/css/CSS2/floats/block-in-inline-become-float.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-003l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-right-table.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-003.tentative.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-002l.xht`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-001.xht`
- `external/wpt/css/CSS2/floats/float-nowrap-2.html`
- `external/wpt/css/CSS2/floats/float-dynamic-formatting-context.html`
- `external/wpt/css/CSS2/floats/floats-placement-008.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-table.xht`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-004-ref2.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-bfc-003r.xht`
- `external/wpt/css/CSS2/floats/floats-rule3-outside-left-001.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-002.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-011.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-004.html`
- `external/wpt/css/CSS2/floats/intrinsic-size-float-and-line.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-001.html`
- `external/wpt/css/CSS2/floats/non-overhanging-float-paint-order.html`
- `external/wpt/css/CSS2/floats/new-fc-beside-adjoining-float.html`
- `external/wpt/css/CSS2/floats/floats-placement-003.html`
- `external/wpt/css/CSS2/floats/floats-in-table-caption-001.html`
- `external/wpt/css/CSS2/floats/float-stops-intruding-flex-grid-table-dynamic.html`
- `external/wpt/css/CSS2/floats/table-sizing-with-adjacent-floats.html`
- `external/wpt/css/CSS2/floats/floats-placement-007.html`
- `external/wpt/css/CSS2/floats/floats-wrap-top-below-inline-002l.xht`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-with-margin-001.html`
- `external/wpt/css/CSS2/floats/hit-test-floats-001.html`
- `external/wpt/css/CSS2/floats/float-in-block-in-inline-position-001.html`
- `external/wpt/css/CSS2/floats/float-no-content-beside-001.html`
- `external/wpt/css/CSS2/floats/negative-block-margin-pushing-float-out-of-block-formatting-context.html`
- `external/wpt/css/CSS2/floats/floats-placement-vertical-003.xht`
- `external/wpt/css/CSS2/floats/float-under-flatten-under-preserve-3d.html`
- `external/wpt/css/CSS2/floats/float-no-interpolation.html`
- `external/wpt/css/CSS2/floats/floats-wrap-bfc-003-left-overflow.xht`
- `external/wpt/css/CSS2/floats/remove-float-then-abspos-in-inline.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-008.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-012.html`
- `external/wpt/css/CSS2/floats/floats-zero-height-wrap-002.xht`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-006.html`
- `external/wpt/css/CSS2/floats/new-fc-separates-from-float.html`
- `external/wpt/css/CSS2/floats/float-avoids-float-with-margin-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/html/semantics/popovers/popovertarget-reflection.html`
- `external/wpt/html/semantics/popovers/popover-auto-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/button-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-anchor.tentative.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus-navigation.html`
- `external/wpt/html/semantics/popovers/popover-hint-crash.html`
- `external/wpt/html/semantics/popovers/popover-progress-backdrop.html`
- `external/wpt/html/semantics/popovers/imperative-invokers.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-combinations.html`
- `external/wpt/html/semantics/popovers/popover-focus-across-slot.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandfor`
- `external/wpt/html/semantics/popovers/popover-hidden-appearance.html`
- `external/wpt/html/semantics/popovers/togglePopover.html`
- `external/wpt/html/semantics/popovers/popover-target-element-disabled.html`
- `external/wpt/html/semantics/popovers/popover-hint-loseinterest-show-child.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test1`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-scroll-within.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display-2.html`
- `external/wpt/html/semantics/popovers/popover-stacking-context.html`
- `external/wpt/html/semantics/popovers/popover-manual-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-checkbox-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-remove-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command-edge-cases.html`
- `external/wpt/html/semantics/popovers/popover-removal-2.html`
- `external/wpt/html/semantics/popovers/popover-move-documents-during-hide.html`
- `external/wpt/html/semantics/popovers/popover-open-in-beforetoggle.html`
- `external/wpt/html/semantics/popovers/popover-dialog-appearance.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-text.html`
- `external/wpt/html/semantics/popovers/toggleevent-interface.html`
- `external/wpt/html/semantics/popovers/popover-appearance.html`
- `external/wpt/html/semantics/popovers/label-in-invoker.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-inside-popover.html`
- `external/wpt/html/semantics/popovers/popover-alignment-001.html`
- `external/wpt/html/semantics/popovers/popovertarget-disabled-fieldset.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nested-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hover-active-ancestors.html`
- `external/wpt/html/semantics/popovers/popover-active-document.html`
- `external/wpt/html/semantics/popovers/popover-stacking.html`
- `external/wpt/html/semantics/popovers/popover-focus-3.html`
- `external/wpt/html/semantics/popovers/popover-attribute-all-elements.html`
- `external/wpt/html/semantics/popovers/popover-attribute-basic.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-interactions.html`
- `external/wpt/html/semantics/popovers/popover-shadow-dom.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-disabled-button.html`
- `external/wpt/html/semantics/popovers/popover-manual-hide-does-not-close-auto.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-touch-scroll.html`
- `external/wpt/html/semantics/popovers/popover-focus-invoker-with-children.tentative.html`
- `external/wpt/html/semantics/popovers/popover-hint-hierarchy.html`
- `external/wpt/html/semantics/popovers/popover-focus-harness.html`
- `external/wpt/html/semantics/popovers/hide-other-popover-side-effects.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute-hint.html`
- `external/wpt/html/semantics/popovers/input-type-popovertarget.html`
- `external/wpt/html/semantics/popovers/popover-focus-form-control.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree-nested.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-during-focusing-steps.html`
- `external/wpt/html/semantics/popovers/popover-open-overflow-display.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test2`
- `external/wpt/html/semantics/popovers/popover-move-documents.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.html`
- `external/wpt/html/semantics/popovers/popover-undefined-remove-crash.html`
- `external/wpt/html/semantics/popovers/popover-open-display.html`
- `external/wpt/html/semantics/popovers/popover-anchor-nesting.tentative.html`
- `external/wpt/html/semantics/popovers/popover-self-invoke.html`
- `external/wpt/html/semantics/popovers/popover-removal.html`
- `external/wpt/html/semantics/popovers/popover-textarea-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-flat-tree.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-change-type-crash.html`
- `external/wpt/html/semantics/popovers/popover-dialog-hide-events.html`
- `external/wpt/html/semantics/popovers/popover-invoker-reset.html`
- `external/wpt/html/semantics/popovers/popover-types-with-hints.html`
- `external/wpt/html/semantics/popovers/popover-img-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-types.html`
- `external/wpt/html/semantics/popovers/popover-toggle-source.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss.html`
- `external/wpt/html/semantics/popovers/popover-toggle-event-reentrancy.html`
- `external/wpt/html/semantics/popovers/popover-events.html`
- `external/wpt/html/semantics/popovers/popover-alignment-002.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-command.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-hint.html`
- `external/wpt/html/semantics/popovers/popover-synthetic-keydown.html`
- `external/wpt/html/semantics/popovers/popover-slotted-host-removal-crash.html`
- `external/wpt/html/semantics/popovers/popover-root-crash.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-removes-dialog.html`
- `external/wpt/html/semantics/popovers/popover-inside-display-none.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-on-scroll.html`
- `external/wpt/html/semantics/popovers/popover-iframe-backdrop.html`
- `external/wpt/html/semantics/popovers/popover-focus-blur-crash.html`
- `external/wpt/html/semantics/popovers/popover-backdrop-appearance.html`
- `external/wpt/html/semantics/popovers/invoker-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-input-button.html`
- `external/wpt/html/semantics/popovers/popover-anchor-transition.tentative.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-2.html?test3`
- `external/wpt/html/semantics/popovers/popover-focus-inert-invoker.html`
- `external/wpt/html/semantics/popovers/light-dismiss-event-ordering.tentative.html`
- `external/wpt/html/semantics/popovers/popover-close-request.html`
- `external/wpt/html/semantics/popovers/popover-focus-previous-crash.html`
- `external/wpt/html/semantics/popovers/popover-light-dismiss-contextmenu.html`
- `external/wpt/html/semantics/popovers/popover-show-after-show-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-slotted.html`
- `external/wpt/html/semantics/popovers/popover-anchor-multicol-display.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?commandforelement`
- `external/wpt/html/semantics/popovers/popover-document-open.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?imperative`
- `external/wpt/html/semantics/popovers/popover-focus-tabindex.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting-hints.html`
- `external/wpt/html/semantics/popovers/popover-focus.html`
- `external/wpt/html/semantics/popovers/popover-overlay.html`
- `external/wpt/html/semantics/popovers/popover-shadowhost-focus.html`
- `external/wpt/html/semantics/popovers/popover-change-type.html`
- `external/wpt/html/semantics/popovers/popover-top-layer-nesting.html`
- `external/wpt/html/semantics/popovers/popover-nested-in-button.html`
- `external/wpt/html/semantics/popovers/popover-source-crash.html`
- `external/wpt/html/semantics/popovers/popover-focus-overflow-visible.html`
- `external/wpt/html/semantics/popovers/popover-and-svg.html`
- `external/wpt/html/semantics/popovers/popover-contain-paint-dynamic-z-order.html`
- `external/wpt/html/semantics/popovers/popover-not-keyboard-focusable.html`
- `external/wpt/html/semantics/popovers/popover-beforetoggle-opening-event.html`
- `external/wpt/html/semantics/popovers/popover-remove-attribute-adopt-during-beforetoggle-crash.html`
- `external/wpt/html/semantics/popovers/popover-hint-reentrant-crash.html`
- `external/wpt/html/semantics/popovers/popover-minimum-role.html`
- `external/wpt/html/semantics/popovers/chrome-392042073-crash.html`
- `external/wpt/html/semantics/popovers/popover-hidden-display.html`
- `external/wpt/html/semantics/popovers/popover-anchor-display-none.tentative.html`
- `external/wpt/html/semantics/popovers/popover-focus-4.html`
- `external/wpt/html/semantics/popovers/popover-focus-inside-slot.html`
- `external/wpt/html/semantics/popovers/popover-invoking-attribute.html`
- `external/wpt/html/semantics/popovers/popover-removal-hides.html`
- `external/wpt/html/semantics/popovers/popover-focus-5.html?popovertargetelement`
- `external/wpt/html/semantics/popovers/light-dismiss-remove-target.html`

</details>

### Security review: Passed

- No new parsing beyond two CSS keywords handled by the generated keyword tables.
- No IPC, no fetches, nothing cross-origin.
- Popover notes reuse HTMLElement's popover machinery (IsPopoverReady is checked before ShowPopoverInternal, HidePopoverInternal is safe with no exception state).
- Script never runs during style recalc or layout: hiding a note that leaves the popover presentation while shown is posted as a DOM-manipulation task holding a WeakPersistent to the note, and it re-checks the note's state after the hide events.
- Showing notes for a fragment runs where the existing code already dispatches beforematch, and the frame is checked for detachment right after.
- The call is used as the implicit anchor only through Element pointers owned by the note's rare data; the sidenote overlap list is a stack-scoped Vector of rects with no pointers.
- Events that script dispatches don't toggle a note (the activation path keeps the note element's isTrusted check).
- Independent review: ok.
- Popover notes run script only from trusted user activation, from fragment navigation (which checks afterwards that the frame is still there), or from a task bound with a weak reference.
- The style-recalc hook only creates or drops popover data, and doesn't run script or invalidate anything.
- The review fixed one null-pointer crash that script could cause, when a beforetoggle handler disposed of a note's marker during activation.
- The sidenote placement loop always ends, though in the worst case it can slow the page's own layout.

Ran 2026-12-26 07:00 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: 90/90 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: New failures: wpt_internal/note-presentations/note-presentations-keyboard.html. 10 of the patch's 11 own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/note-presentations`.

Ran 2026-12-26 05:35 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

11 tests: 10 passed, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/note-presentations/note-presentations-keyboard.html`: **failed** (FAIL). Subtests failed in Chromium's own test runner.
  <details><summary>Log excerpt</summary>

  <pre>[FAIL] the tab order goes through a popover note while it is shown, and past it while it is hidden
    assert_equals: a hidden note&#39;s marker and links are not rendered, so they aren&#39;t in the tab order (#popover-presentation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] showing and hiding a popover note leaves focus on its call
    assert_equals: &quot;focus is still on the call&quot; (#example-keyboard): the next Tab goes to what follows it expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] the marker of a popover note hides the note and goes back to the call
    assert_equals: it is the call that has focus: the next Tab goes to what follows it (#interaction; note element #focus-and-activation) expected &quot;#later&quot; but got &quot;#after&quot;
  [FAIL] Escape inside a popover note hides it and goes back to the call
    assert_equals: precondition: focus is on the link in the shown note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] a sidenote&#39;s marker comes straight after its call in the tab order
    assert_equals: then what is in the note expected &quot;#in&quot; but got &quot;#after&quot;
  [FAIL] Enter goes from a sidenote&#39;s call to its marker and back
    assert_equals: focus was on the marker: the next Tab goes into the note (#interaction) expected &quot;#in&quot; but got &quot;#after&quot;</pre>

  </details>

<details markdown="1"><summary>10 passed</summary>

- `note-presentations/tests/note-presentations-accessibility.html` (3/3 subtests)
- `note-presentations/tests/note-presentations-calls.html` (7/7 subtests)
- `note-presentations/tests/note-presentations-dynamic.html` (8/8 subtests)
- `note-presentations/tests/note-presentations-fragment.html` (2/2 subtests)
- `note-presentations/tests/note-presentations-keyboard.html` (9/9 subtests)
- `note-presentations/tests/note-presentations-parsing.html` (10/10 subtests)
- `note-presentations/tests/note-presentations-popover-position.html` (6/6 subtests)
- `note-presentations/tests/note-presentations-popover.html` (17/17 subtests)
- `note-presentations/tests/note-presentations-rendering.html` (4/4 subtests)
- `note-presentations/tests/note-presentations-sidenote.html` (24/24 subtests)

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

- No new parsing beyond two CSS keywords handled by the generated keyword tables.
- No IPC, no fetches, nothing cross-origin.
- Popover notes reuse HTMLElement's popover machinery (IsPopoverReady is checked before ShowPopoverInternal, HidePopoverInternal is safe with no exception state).
- Script never runs during style recalc or layout: hiding a note that leaves the popover presentation while shown is posted as a DOM-manipulation task holding a WeakPersistent to the note, and it re-checks the note's state after the hide events.
- Showing notes for a fragment runs where the existing code already dispatches beforematch, and the frame is checked for detachment right after.
- The call is used as the implicit anchor only through Element pointers owned by the note's rare data; the sidenote overlap list is a stack-scoped Vector of rects with no pointers.
- Events that script dispatches don't toggle a note (the activation path keeps the note element's isTrusted check).
- Independent review: ok.
- Popover notes run script only from trusted user activation, from fragment navigation (which checks afterwards that the frame is still there), or from a task bound with a weak reference.
- The style-recalc hook only creates or drops popover data, and doesn't run script or invalidate anything.
- The review fixed one null-pointer crash that script could cause, when a beforetoggle handler disposed of a note's marker during activation.
- The sidenote placement loop always ends, though in the worst case it can slow the page's own layout.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
