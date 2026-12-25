# CSS Fit Priority patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

208/190 proposal tests; web_tests: 10 tests ran as expected, 5 didn't: New failures: wpt_internal/fit-priority/fit-priority-query.html, wpt_internal/fit-priority/fit-priority-intrinsic.html, wpt_internal/fit-priority/fit-priority-collapse.html, wpt_internal/fit-priority/fit-priority-focus.html, wpt_internal/fit-priority/fit-priority-algorithm.html

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

30 tests: 18 passed, 3 skipped, 9 failed.

#### Didn't pass or didn't run

- `fit-priority/tests/fit-priority-algorithm.html`: **failed** (32/33 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  text directly in the container is a candidate item
  assert_equals: text in the container is an anonymous flex item with the initial priority, 0, so it is hidden when it doesnΓ&#199;&#214;t fit (#algorithm) expected 0 but got 1</pre>

  </details>
- `fit-priority/tests/fit-priority-focus.html`: **failed** (12/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a focused item counts in the min-content size
  assert_equals: the focused item is Γ&#199;&#163;treated as alwaysΓ&#199;&#165;, so it counts in the min-content size too (#focus, #intrinsic) expected 150 but got 50</pre>

  </details>
- `fit-priority/tests/fit-priority-intrinsic.html`: **failed** (19/20 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the automatic minimum height of a column
  assert_equals: a column container in a 100px column shrinks to it: its min-content main size has only the always and indicator items (#intrinsic) expected 100 but got 120</pre>

  </details>
- `fit-priority/tests/fit-priority-query.html`: **failed** (19/20 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  only containers with container-type: fit-state answer
  assert_equals: a container without container-type: fit-state doesnΓ&#199;&#214;t answer, not even with 0 (#query) expected (string) &quot;none&quot; but got (number) 2</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-query.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] only containers with container-type: fit-state answer
    assert_equals: a container without container-type: fit-state doesn’t answer, not even with 0 (#query) expected (string) &quot;none&quot; but got (number) 2
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-intrinsic.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the automatic minimum height of a column
    assert_equals: a column container in a 100px column shrinks to it: its min-content main size has only the always and indicator items (#intrinsic) expected 100 but got 120
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-collapse.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [PRECONDITION_FAILED] a collapsed item takes no room and isn’t counted when everything fits
    flex items with visibility: collapse aren’t collapsed in this browser
  [PRECONDITION_FAILED] a collapsed item isn’t counted beside a hidden one
    flex items with visibility: collapse aren’t collapsed in this browser
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-focus.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a focused item counts in the min-content size
    assert_equals: the focused item is “treated as always”, so it counts in the min-content size too (#focus, #intrinsic) expected 150 but got 50
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-algorithm.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] text directly in the container is a candidate item
    assert_equals: text in the container is an anonymous flex item with the initial priority, 0, so it is hidden when it doesn’t fit (#algorithm) expected 0 but got 1
  Harness: the test ran to completion.</pre>

  </details>
- `fit-priority/tests/fit-priority-collapse.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  a collapsed item takes no room and isnΓ&#199;&#214;t counted when everything fits
  flex items with visibility: collapse arenΓ&#199;&#214;t collapsed in this browser
  PRECONDITION_FAILED  a collapsed item isnΓ&#199;&#214;t counted beside a hidden one
  flex items with visibility: collapse arenΓ&#199;&#214;t collapsed in this browser</pre>

  </details>
- `fit-priority/tests/fit-priority-sizes.html`: **skipped**. Couldn't run in Chrome here: every subtest's precondition failed.
  <details><summary>Log excerpt</summary>

  <pre>PRECONDITION_FAILED  the containerΓ&#199;&#214;s scrollbar isnΓ&#199;&#214;t room for items
  scrollbars that take up room</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>18 passed</summary>

- `fit-priority/tests/fit-priority-changes.html` (22/22 subtests)
- `fit-priority/tests/fit-priority-computed.html` (17/17 subtests)
- `fit-priority/tests/fit-priority-fit.html` (10/10 subtests)
- `fit-priority/tests/fit-priority-hidden-boxes.html` (10/10 subtests)
- `fit-priority/tests/fit-priority-hidden-items.html` (4/4 subtests)
- `fit-priority/tests/fit-priority-order.html` (13/13 subtests)
- `fit-priority/tests/fit-priority-paint.html` (1/1 subtests)
- `fit-priority/tests/fit-priority-parsing.html` (27/27 subtests)
- `wpt_internal/fit-priority/fit-priority-computed.html`
- `wpt_internal/fit-priority/edge-cases.html`
- `wpt_internal/fit-priority/fit-priority-fit.html`
- `wpt_internal/fit-priority/fit-priority-order.html`
- `wpt_internal/fit-priority/fit-priority-paint.html`
- `wpt_internal/fit-priority/fit-priority-changes.html`
- `wpt_internal/fit-priority/fit-priority-parsing.html`
- `wpt_internal/fit-priority/fit-priority-hidden-items.html`
- `wpt_internal/fit-priority/fit-priority-sizes.html`
- `wpt_internal/fit-priority/fit-priority-hidden-boxes.html`

</details>

### Memory safety: Not passed

427 tests ran as expected, 12 didn't: 7 of them also fail without the feature. New failures: wpt_internal/fit-priority/fit-priority-algorithm.html, wpt_internal/fit-priority/fit-priority-query.html, wpt_internal/fit-priority/fit-priority-collapse.html, wpt_internal/fit-priority/fit-priority-intrinsic.html, wpt_internal/fit-priority/fit-priority-focus.html

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

440 tests: 426 passed, 1 skipped, 1 expected failure, 7 known failures, 5 failed.

#### Didn't pass or didn't run

- `wpt_internal/fit-priority/fit-priority-algorithm.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] text directly in the container is a candidate item
    assert_equals: text in the container is an anonymous flex item with the initial priority, 0, so it is hidden when it doesn’t fit (#algorithm) expected 0 but got 1
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-query.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] only containers with container-type: fit-state answer
    assert_equals: a container without container-type: fit-state doesn’t answer, not even with 0 (#query) expected (string) &quot;none&quot; but got (number) 2
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-collapse.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [PRECONDITION_FAILED] a collapsed item takes no room and isn’t counted when everything fits
    flex items with visibility: collapse aren’t collapsed in this browser
  [PRECONDITION_FAILED] a collapsed item isn’t counted beside a hidden one
    flex items with visibility: collapse aren’t collapsed in this browser
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-intrinsic.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the automatic minimum height of a column
    assert_equals: a column container in a 100px column shrinks to it: its min-content main size has only the always and indicator items (#intrinsic) expected 100 but got 120
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-focus.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a focused item counts in the min-content size
    assert_equals: the focused item is “treated as always”, so it counts in the min-content size too (#focus, #intrinsic) expected 150 but got 50
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-container-size-unit-invalidation.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [25816:27820:1225/004209.952:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff79589cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff795899d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff79587ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-container-viewport-unit-invalidation.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [32044:27888:1225/004230.338:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff79589cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff795899d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff79587ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style-range-negative.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [31868:29588:1225/004243.995:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff79589cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff795899d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff79587ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [13572:15332:1225/004404.916:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff79589cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff795899d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff79587ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-dynamic.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [37676:37296:1225/004424.818:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff79589cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff795899d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff79587ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-var-in-function-change.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [30508:35916:1225/004516.796:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff79589cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff795899d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff79587ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/at-container-style-parsing.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [21220:24800:1225/004528.809:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff78acd5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff78acfae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff78af08583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff78af08076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff78af693dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff78af68268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff79589cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff795899d0c+86c]
  STDERR: 	content_shell!blink::ConditionalExpNodeOr::Evaluate [0x7ff79cb21090+130]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-style-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402113A08 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/fit-priority/fit-priority-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>426 passed</summary>

- `wpt_internal/fit-priority/fit-priority-computed.html`
- `wpt_internal/fit-priority/fit-priority-hidden-boxes.html`
- `wpt_internal/fit-priority/fit-priority-order.html`
- `wpt_internal/fit-priority/fit-priority-sizes.html`
- `wpt_internal/fit-priority/fit-priority-changes.html`
- `wpt_internal/fit-priority/fit-priority-paint.html`
- `wpt_internal/fit-priority/fit-priority-parsing.html`
- `wpt_internal/fit-priority/fit-priority-fit.html`
- `wpt_internal/fit-priority/fit-priority-hidden-items.html`
- `wpt_internal/fit-priority/edge-cases.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-animation.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation-after-load.html`
- `external/wpt/css/css-conditional/container-queries/container-size-shadow-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment.html`
- `external/wpt/css/css-conditional/container-queries/display-contents.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-346264227-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/reversed-ol-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-005-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/outdent-style-query-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-element-disconnect-skipped-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1429955-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-quotes-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/math-block-container-child-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-591937781-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-385317081-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-resource-in-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-query-nested-oof-invalidation-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-type-change-chrome-legacy-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-004-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/remove-dom-child-change-style.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-text-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-display-none-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/br-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1505250-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-372358471-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1346969-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-in-canvas-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-column-group-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/marker-gcs-after-disconnect-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-multicol-inside-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-439886903-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/focus-inside-content-visibility-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-491994185-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dirty-rowgroup-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-remove-insert-evaluator-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-placeholder-inline-size-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/canvas-as-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/size-change-during-transition-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-nested-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/force-sibling-style-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1362391-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/iframe-init-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/mathml-container-type-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-custom-highlight-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-589815788-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/orthogonal-replaced-crash.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-inside-multicol-with-table.html`
- `external/wpt/css/css-conditional/container-queries/container-size-nested-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-008.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-nested-name-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-content-box.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change.html`
- `external/wpt/css/css-conditional/container-queries/container-longhand-animation-type.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-none.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-arrow-key-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-home-end-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-snapped.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-writing-direction.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-mouse-drag-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-absolute-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wheel-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-snap-changing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-multiple-scrollers.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-001.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/multiple-scroll-state-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-spacebar-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-track-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-pu-pd-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-button-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-computed.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot-after-scroll.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-relative-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-scrollable.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-containment.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-user-touch-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-axis.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-stuck.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-hv.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-both.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-body.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-target-query-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-tainted.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-removed-initial.html`
- `external/wpt/css/css-conditional/container-queries/multiple-style-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/style-negation-with-container-name.html`
- `external/wpt/css/css-conditional/container-queries/multicol-inside-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-007.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-transition.html`
- `external/wpt/css/css-conditional/container-queries/iframe-in-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-change-svg.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-container-box-tree-changes.html`
- `external/wpt/css/css-conditional/container-queries/container-computed.html`
- `external/wpt/css/css-conditional/container-queries/animation-custom-property-style-query.html`
- `external/wpt/css/css-conditional/container-queries/size-container-writing-mode-change.html`
- `external/wpt/css/css-conditional/container-queries/ineligible-containment.html`
- `external/wpt/css/css-conditional/container-queries/multicol-container-001.html`
- `external/wpt/css/css-conditional/container-queries/counters-flex-circular.html`
- `external/wpt/css/css-conditional/container-queries/container-type-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/percentage-padding-orthogonal.html`
- `external/wpt/css/css-conditional/container-queries/grid-item-container.html`
- `external/wpt/css/css-conditional/container-queries/transition-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/container-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/sibling-layout-dependency.html`
- `external/wpt/css/css-conditional/container-queries/container-units-media-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-selection.html`
- `external/wpt/css/css-conditional/container-queries/container-ident-function.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-em-change.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-slotted-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/content-box-size-invalidation-border-box.html`
- `external/wpt/css/css-conditional/container-queries/container-name-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/custom-layout-container-001.https.html`
- `external/wpt/css/css-conditional/container-queries/svg-g-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-scroll.html`
- `external/wpt/css/css-conditional/container-queries/container-units-ineligible-container.html`
- `external/wpt/css/css-conditional/container-queries/size-container-auto-height.html`
- `external/wpt/css/css-conditional/container-queries/container-units-computational-independence.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/container-units-animation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-document-element.html`
- `external/wpt/css/css-conditional/container-queries/style-query-container-name-change.html`
- `external/wpt/css/css-conditional/container-queries/change-display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/deep-nested-inline-size-containers.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-001.html`
- `external/wpt/css/css-conditional/container-queries/container-type-computed.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-container-name-custom-change.html`
- `external/wpt/css/css-conditional/container-queries/orthogonal-wm-container-query.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-type-layout-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/first-letter-outside-size-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-005.html`
- `external/wpt/css/css-conditional/container-queries/iframe-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-type-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-type-parsing.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-multiline-var.html`
- `external/wpt/css/css-conditional/container-queries/size-container-with-quotes.html`
- `external/wpt/css/css-conditional/container-queries/collapsed-text-minmax-abspos-relayout.html`
- `external/wpt/css/css-conditional/container-queries/idlharness.html`
- `external/wpt/css/css-conditional/container-queries/fragmented-container-001.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-create.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/table-inside-container-changing-display.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-and-min-width.html`
- `external/wpt/css/css-conditional/container-queries/container-for-cue.html`
- `external/wpt/css/css-conditional/container-queries/size-container-popover-change.html`
- `external/wpt/css/css-conditional/container-queries/size-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/size-container-no-principal-box.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-004.html`
- `external/wpt/css/css-conditional/container-queries/container-units-svglength.html`
- `external/wpt/css/css-conditional/container-queries/svg-root-size-container.html`
- `external/wpt/css/css-conditional/container-queries/auto-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-type-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-change-in-container.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-nested-dialog.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-skip-invalid.html`
- `external/wpt/css/css-conditional/container-queries/resize-while-content-visibility-hidden.html`
- `external/wpt/css/css-conditional/container-queries/whitespace-update-after-removal.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-container.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-serialization.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-size.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-fractional.html`
- `external/wpt/css/css-conditional/container-queries/display-none.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event-002.html`
- `external/wpt/css/css-conditional/container-queries/container-units-shadow.html`
- `external/wpt/css/css-conditional/container-queries/container-units-typed-om.html`
- `external/wpt/css/css-conditional/container-queries/container-selection-unknown-features.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-003.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-calc-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog.html`
- `external/wpt/css/css-conditional/container-queries/container-units-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-inline.html`
- `external/wpt/css/css-conditional/container-queries/fieldset-legend-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-auto.html`
- `external/wpt/css/css-conditional/container-queries/query-content-box.html`
- `external/wpt/css/css-conditional/container-queries/container-name-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient.html`
- `external/wpt/css/css-conditional/container-queries/style-container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/get-animations.html`
- `external/wpt/css/css-conditional/container-queries/container-name-computed.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-002.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-change.html`
- `external/wpt/css/css-conditional/container-queries/conditional-container-status.html`
- `external/wpt/css/css-conditional/container-queries/reattach-container-with-dirty-child.html`
- `external/wpt/css/css-conditional/container-queries/inner-first-line-non-matching.html`
- `external/wpt/css/css-conditional/container-queries/aspect-ratio-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/flex-basis-with-container-type.html`
- `external/wpt/css/css-conditional/container-queries/container-units-small-viewport-fallback.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-005.html`
- `external/wpt/css/css-conditional/container-queries/container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/style-query-change-with-ancestor-zoom.html`
- `external/wpt/css/css-conditional/container-queries/var-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/inheritance-from-container.html`
- `external/wpt/css/css-conditional/container-queries/container-rule-cssom.html`
- `external/wpt/css/css-conditional/container-queries/style-container-invalidation-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/style-query-unset-on-root.html`
- `external/wpt/css/css-conditional/container-queries/position-sticky-crash.html`
- `external/wpt/css/css-conditional/container-queries/unsupported-axis.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-006.html`
- `external/wpt/css/css-conditional/container-queries/query-style-color-powerless.html`
- `external/wpt/css/css-conditional/container-queries/container-units-basic.html`
- `external/wpt/css/css-conditional/container-queries/never-match-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-012.html`
- `external/wpt/css/css-conditional/container-queries/registered-color-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-root-relative-units-change.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-style-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-dynamic-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/grid-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change-named-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-size-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-no-cycle.html`
- `external/wpt/css/css-conditional/container-queries/style-query-guaranteed-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/container-units-sharing-via-rule-node.html`
- `external/wpt/css/css-conditional/container-queries/column-spanner-in-container.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-004.html`
- `external/wpt/css/css-conditional/container-queries/chrome-legacy-skip-recalc.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment-vertical-rl.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-braces-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002b.html`
- `external/wpt/css/css-conditional/container-queries/backdrop-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name.html`
- `external/wpt/css/css-conditional/container-queries/multiple-size-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-name-parsing.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-fallback.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-baseline.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-block.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/layout-dependent-focus.html`
- `external/wpt/css/css-conditional/container-queries/container-units-rule-cache.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container.html`
- `external/wpt/css/css-conditional/container-queries/at-container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-001.html`
- `external/wpt/css/css-conditional/container-queries/nested-style-size-container.html`
- `external/wpt/css/css-conditional/container-queries/multiple-conditions-001.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-009.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-style-query-descendant-restyle.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`
- `external/wpt/css/css-conditional/container-queries/at-container-serialization.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-010.html`
- `external/wpt/css/css-conditional/container-queries/style-not-sharing-float.html`
- `external/wpt/css/css-conditional/container-queries/container-inner-at-rules.html`
- `external/wpt/css/css-conditional/container-queries/container-for-slot-descendants.html`
- `external/wpt/css/css-conditional/container-queries/container-nested.html`
- `external/wpt/css/css-conditional/container-queries/nested-query-containers.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-child-container.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-nested-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-003.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-011.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-006.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container.html`
- `external/wpt/css/css-conditional/container-queries/calc-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-bfc-floats.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-remove.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-subgrid-crash.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-unknown-width.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-013.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-wrap-reverse.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-005.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-006.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-reverse-abspos.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-overflow-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-flex-003.html`
- `external/wpt/css/css-flexbox/alignment/multiline-align-self.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-table-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-overflow-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-flex-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-overflow-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-column-vert-rl-rtl-wrap-reverse.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-fieldset-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-multicol-001.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-align-properties.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-flex-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-line-clamp-002.tentative.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-flex-004.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-table-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-grid-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-column-rtl-direction.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-justify-content.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-fieldset-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-007.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-reverse.html`
- `external/wpt/css/css-flexbox/alignment/flex-content-alignment-with-abspos-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-line-clamp-003.tentative.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-fieldset-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-column-vert-lr-rtl-wrap-reverse.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-multicol-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-multicol-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-table-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-grid-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-004.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-grid-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-line-clamp-001.tentative.html`
- `external/wpt/css/css-flexbox/flex-lines/multi-line-wrap-with-row-reverse.html`
- `external/wpt/css/css-flexbox/flex-lines/multi-line-wrap-reverse-row-reverse.html`
- `external/wpt/css/css-flexbox/flex-lines/multi-line-wrap-reverse-column-reverse.html`
- `external/wpt/css/css-flexbox/flex-lines/multi-line-wrap-with-column-reverse.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-009.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-007.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-003.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-dynamic.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-008.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-use-cases-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-004.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-negative-margin-hidden-grid-item-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-006.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-grid-item-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-005.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-baseline-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/percentage-gap-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-007.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-002.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-calc-size-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-008.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-013.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-012.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-011.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-002.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-016.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-014.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-percentage-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-crash.html`
- `external/wpt/css/css-flexbox/intrinsic-size/auto-min-size-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-010.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-018.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-010.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-004.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-003.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-015.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-wrap-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-wrap-002.tentative.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-017.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-019.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-005.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-flex-grow-negative-margin-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-006.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-compat-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-020.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-009.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-dynamic-002.html`

</details>

### Regressions: Passed

417 tests ran as expected, 7 didn't: 7 of them also fail without the feature.

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

424 tests: 416 passed, 1 expected failure, 7 known failures.

#### Didn't pass or didn't run

- `external/wpt/css/css-conditional/container-queries/style-container-size-unit-invalidation.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [30040:30044:1225/002934.420:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7ffb81b757ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7ffb81b74436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7ffb81b69079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7ffb8171ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/at-container-style-parsing.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: &lt;empty&gt;
  STDERR: [33176:4088:1225/002949.595:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7ffb81b757ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7ffb81b74436+316]
  STDERR: 	blink_core!blink::ConditionalExpNodeOr::Evaluate [0x7ffb81716a7f+8f]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7ffb81b69079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7ffb8171ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b68f+16f]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-var-in-function-change.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: &lt;empty&gt;
  STDERR: [32800:28940:1225/003015.620:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7ffb81b757ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7ffb81b74436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7ffb81b69079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7ffb8171ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-container-viewport-unit-invalidation.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [32404:26872:1225/003030.135:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7ffb81b757ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7ffb81b74436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7ffb81b69079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7ffb8171ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style-range-negative.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [25908:28744:1225/003044.871:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7ffb81b757ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7ffb81b74436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7ffb81b69079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7ffb8171ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-dynamic.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [23692:31452:1225/003056.224:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7ffb81b757ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7ffb81b74436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7ffb81b69079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7ffb8171ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [22592:19904:1225/003106.320:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ffc008d6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ffc008b0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ffc0070eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ffc0070ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ffc006d956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ffc006d8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7ffb81b757ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7ffb81b74436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7ffb81b69079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7ffb8171ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ffb8171b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-style-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003D7402107F60 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>416 passed</summary>

- `external/wpt/css/css-conditional/container-queries/container-type-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/auto-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/multiple-style-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/container-for-slot-descendants.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/math-block-container-child-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-type-change-chrome-legacy-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-591937781-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-491994185-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-resource-in-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-text-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/size-change-during-transition-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/outdent-style-query-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/remove-dom-child-change-style.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/orthogonal-replaced-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/br-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-query-nested-oof-invalidation-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/marker-gcs-after-disconnect-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/canvas-as-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-display-none-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1505250-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/focus-inside-content-visibility-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-372358471-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-nested-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dirty-rowgroup-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-quotes-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/force-sibling-style-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1346969-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-placeholder-inline-size-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-439886903-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-589815788-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1362391-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/iframe-init-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1429955-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-remove-insert-evaluator-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/mathml-container-type-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-385317081-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-346264227-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/reversed-ol-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-004-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-005-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-column-group-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-multicol-inside-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-element-disconnect-skipped-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-in-canvas-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-custom-highlight-crash.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-none.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-user-touch-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-hv.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-absolute-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-writing-direction.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-both.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot-after-scroll.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wheel-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-containment.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-snap-changing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-001.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-computed.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/multiple-scroll-state-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-multiple-scrollers.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-snapped.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-track-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-body.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-button-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-pu-pd-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-stuck.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-home-end-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-arrow-key-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-target-query-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-axis.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-mouse-drag-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-relative-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-scrollable.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-spacebar-scroll.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-fallback.html`
- `external/wpt/css/css-conditional/container-queries/flex-basis-with-container-type.html`
- `external/wpt/css/css-conditional/container-queries/iframe-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/size-container-no-principal-box.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-006.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-010.html`
- `external/wpt/css/css-conditional/container-queries/registered-color-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/nested-style-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-container.html`
- `external/wpt/css/css-conditional/container-queries/container-selection-unknown-features.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-bfc-floats.html`
- `external/wpt/css/css-conditional/container-queries/conditional-container-status.html`
- `external/wpt/css/css-conditional/container-queries/grid-container.html`
- `external/wpt/css/css-conditional/container-queries/multiple-conditions-001.html`
- `external/wpt/css/css-conditional/container-queries/container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment-vertical-rl.html`
- `external/wpt/css/css-conditional/container-queries/style-container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`
- `external/wpt/css/css-conditional/container-queries/svg-g-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/multiple-size-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/multicol-inside-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-nested-name-change.html`
- `external/wpt/css/css-conditional/container-queries/inheritance-from-container.html`
- `external/wpt/css/css-conditional/container-queries/container-size-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-004.html`
- `external/wpt/css/css-conditional/container-queries/whitespace-update-after-removal.html`
- `external/wpt/css/css-conditional/container-queries/inner-first-line-non-matching.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-baseline.html`
- `external/wpt/css/css-conditional/container-queries/style-not-sharing-float.html`
- `external/wpt/css/css-conditional/container-queries/container-size-nested-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-ident-function.html`
- `external/wpt/css/css-conditional/container-queries/style-query-unset-on-root.html`
- `external/wpt/css/css-conditional/container-queries/aspect-ratio-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/chrome-legacy-skip-recalc.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-removed-initial.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/container-units-typed-om.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-rule-cssom.html`
- `external/wpt/css/css-conditional/container-queries/change-display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/query-style-color-powerless.html`
- `external/wpt/css/css-conditional/container-queries/container-units-auto.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/ineligible-containment.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-inline.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-calc-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-nested-dialog.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event.html`
- `external/wpt/css/css-conditional/container-queries/container-units-shadow.html`
- `external/wpt/css/css-conditional/container-queries/style-query-change-with-ancestor-zoom.html`
- `external/wpt/css/css-conditional/container-queries/container-nested.html`
- `external/wpt/css/css-conditional/container-queries/fragmented-container-001.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-dynamic-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-serialization.html`
- `external/wpt/css/css-conditional/container-queries/iframe-in-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-inside-multicol-with-table.html`
- `external/wpt/css/css-conditional/container-queries/resize-while-content-visibility-hidden.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-change-svg.html`
- `external/wpt/css/css-conditional/container-queries/container-type-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-units-basic.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-change-in-container.html`
- `external/wpt/css/css-conditional/container-queries/at-container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-animation.html`
- `external/wpt/css/css-conditional/container-queries/animation-custom-property-style-query.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-container-name-custom-change.html`
- `external/wpt/css/css-conditional/container-queries/container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-unknown-width.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event-002.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-root-relative-units-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-003.html`
- `external/wpt/css/css-conditional/container-queries/percentage-padding-orthogonal.html`
- `external/wpt/css/css-conditional/container-queries/never-match-container.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002.html`
- `external/wpt/css/css-conditional/container-queries/container-units-media-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-computed.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-003.html`
- `external/wpt/css/css-conditional/container-queries/container-units-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-type-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-name-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-transition.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-001.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-nested-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/first-letter-outside-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-sharing-via-rule-node.html`
- `external/wpt/css/css-conditional/container-queries/container-selection.html`
- `external/wpt/css/css-conditional/container-queries/style-query-no-cycle.html`
- `external/wpt/css/css-conditional/container-queries/table-inside-container-changing-display.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-002.html`
- `external/wpt/css/css-conditional/container-queries/grid-item-container.html`
- `external/wpt/css/css-conditional/container-queries/style-negation-with-container-name.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-skip-invalid.html`
- `external/wpt/css/css-conditional/container-queries/style-container-invalidation-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-type-parsing.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-child-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-004.html`
- `external/wpt/css/css-conditional/container-queries/container-type-computed.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/container-name-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-005.html`
- `external/wpt/css/css-conditional/container-queries/display-contents.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/at-container-serialization.html`
- `external/wpt/css/css-conditional/container-queries/column-spanner-in-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-guaranteed-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/container-type-layout-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-document-element.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units.html`
- `external/wpt/css/css-conditional/container-queries/reattach-container-with-dirty-child.html`
- `external/wpt/css/css-conditional/container-queries/custom-layout-container-001.https.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-create.html`
- `external/wpt/css/css-conditional/container-queries/transition-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/size-container-auto-height.html`
- `external/wpt/css/css-conditional/container-queries/display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-remove.html`
- `external/wpt/css/css-conditional/container-queries/query-content-box.html`
- `external/wpt/css/css-conditional/container-queries/container-units-ineligible-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-container-name-change.html`
- `external/wpt/css/css-conditional/container-queries/get-animations.html`
- `external/wpt/css/css-conditional/container-queries/container-units-small-viewport-fallback.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-001.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change-named-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002b.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-size.html`
- `external/wpt/css/css-conditional/container-queries/svg-root-size-container.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-em-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-animation.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-longhand-animation-type.html`
- `external/wpt/css/css-conditional/container-queries/collapsed-text-minmax-abspos-relayout.html`
- `external/wpt/css/css-conditional/container-queries/size-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/nested-query-containers.html`
- `external/wpt/css/css-conditional/container-queries/display-none.html`
- `external/wpt/css/css-conditional/container-queries/size-container-writing-mode-change.html`
- `external/wpt/css/css-conditional/container-queries/calc-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/fieldset-legend-change.html`
- `external/wpt/css/css-conditional/container-queries/container-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-007.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-012.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-011.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-change.html`
- `external/wpt/css/css-conditional/container-queries/counters-flex-circular.html`
- `external/wpt/css/css-conditional/container-queries/var-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/sibling-layout-dependency.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-013.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos.html`
- `external/wpt/css/css-conditional/container-queries/container-inner-at-rules.html`
- `external/wpt/css/css-conditional/container-queries/deep-nested-inline-size-containers.html`
- `external/wpt/css/css-conditional/container-queries/multicol-container-001.html`
- `external/wpt/css/css-conditional/container-queries/container-name-computed.html`
- `external/wpt/css/css-conditional/container-queries/backdrop-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-scroll.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-slotted-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-subgrid-crash.html`
- `external/wpt/css/css-conditional/container-queries/container-units-rule-cache.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-style-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/unsupported-axis.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection.html`
- `external/wpt/css/css-conditional/container-queries/orthogonal-wm-container-query.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-block.html`
- `external/wpt/css/css-conditional/container-queries/idlharness.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-009.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-container-box-tree-changes.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-braces-change.html`
- `external/wpt/css/css-conditional/container-queries/layout-dependent-focus.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-style-query-descendant-restyle.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-multiline-var.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-tainted.html`
- `external/wpt/css/css-conditional/container-queries/content-box-size-invalidation-border-box.html`
- `external/wpt/css/css-conditional/container-queries/container-units-svglength.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos.html`
- `external/wpt/css/css-conditional/container-queries/container-for-cue.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation-after-load.html`
- `external/wpt/css/css-conditional/container-queries/container-units-content-box.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-006.html`
- `external/wpt/css/css-conditional/container-queries/size-container-popover-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-computational-independence.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-and-min-width.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-size-shadow-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/position-sticky-crash.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-fractional.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-008.html`
- `external/wpt/css/css-conditional/container-queries/container-name-parsing.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-005.html`
- `external/wpt/css/css-conditional/container-queries/size-container-with-quotes.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-flex-004.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-006.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-column-vert-lr-rtl-wrap-reverse.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-fieldset-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-005.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-line-clamp-001.tentative.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-table-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-multicol-001.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-reverse-abspos.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-overflow-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-line-clamp-002.tentative.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-line-clamp-003.tentative.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-table-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-multicol-003.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-align-properties.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-fieldset-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-content-alignment-with-abspos-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-column-rtl-direction.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-multicol-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-column-vert-rl-rtl-wrap-reverse.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-004.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-table-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-grid-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-flex-002.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-justify-content.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-fieldset-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-flex-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-grid-001.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-grid-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-002.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-overflow-003.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-flex-001.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-reverse.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-007.html`
- `external/wpt/css/css-flexbox/alignment/flex-align-baseline-overflow-001.html`
- `external/wpt/css/css-flexbox/alignment/flow-start-flow-end-wrap-reverse.html`
- `external/wpt/css/css-flexbox/alignment/multiline-align-self.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-003.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-calc-size-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-dynamic-002.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-005.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-002.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-012.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-003.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-008.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-004.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-dynamic.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-wrap-002.tentative.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-013.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-negative-margin-hidden-grid-item-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-baseline-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-002.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-019.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-005.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-008.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-use-cases-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-010.html`
- `external/wpt/css/css-flexbox/intrinsic-size/percentage-gap-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-007.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-grid-item-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-016.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-020.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-percentage-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-flex-grow-negative-margin-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-crash.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-006.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-014.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-007.html`
- `external/wpt/css/css-flexbox/intrinsic-size/auto-min-size-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-compat-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-006.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-009.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-017.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-wrap-001.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-015.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-018.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-010.html`
- `external/wpt/css/css-flexbox/intrinsic-size/row-009.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-004.html`
- `external/wpt/css/css-flexbox/intrinsic-size/col-wrap-011.html`
- `external/wpt/css/css-flexbox/flex-lines/multi-line-wrap-reverse-column-reverse.html`
- `external/wpt/css/css-flexbox/flex-lines/multi-line-wrap-with-row-reverse.html`
- `external/wpt/css/css-flexbox/flex-lines/multi-line-wrap-reverse-row-reverse.html`
- `external/wpt/css/css-flexbox/flex-lines/multi-line-wrap-with-column-reverse.html`

</details>

### Security review: Passed

- No new IPC, parsing of untrusted binary data, or raw memory.
- Snapshots hold `WeakMember<Element>` in a GC'd map; a posted accessibility task holds a `Persistent<Node>` only until it runs.
- Hidden items are still laid out (no fragment-less boxes), so the layout and pre-paint invariants hold.
- fit-state() exposes, to the page's own CSS, only how many of its own items don't fit, which the page can already measure; as with size queries, an autofill preview that changed an item's size could change the count, but form-control sizes don't depend on their previewed value.
- Hit-test, focus and AX checks walk ancestors only after an item was ever hidden in the process.
- Independent review: ok.
- Layout reruns the flex algorithm on copies of the items and never touches the DOM; its work is polynomial in the number of items and ends after at most one pass per item.
- The fit-state() snapshot holds its container and document only through weak references, is checked against the document it belongs to, and restyles at most once per frame, like scroll-state.
- Hidden items reuse line-clamp's hidden-due-to-layout paths for paint, hit testing, focus and accessibility, and these checks now run only in documents that use overflow-items: hide.
- Independent review of the 61a2369 room rule: ok after one fix (a column that keeps its max-height size now flexes its line in that size).
- The change only does layout arithmetic on values already computed in the same pass, plus one call to the cached intrinsic-size path.

Ran 2026-12-25 09:06 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/fit-priority`.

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
