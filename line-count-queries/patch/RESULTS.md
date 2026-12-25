# CSS Line Count Queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

220/222 proposal tests; web_tests: 9 tests ran as expected, 3 didn't: New failures: wpt_internal/line-count-queries/line-count-animations.html, wpt_internal/line-count-queries/line-count-changes.html, wpt_internal/line-count-queries/edge-cases.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

24 tests: 18 passed, 1 skipped, 5 failed.

#### Didn't pass or didn't run

- `line-count-queries/tests/line-count-animations.html`: **failed** (6/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an animation that script starts affects the count
  assert_equals: at 0ms of 1000ms: an animation that script starts runs in the base styles, and affects the count (#base) expected 2 but got 3</pre>

  </details>
- `line-count-queries/tests/line-count-changes.html`: **failed** (7/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  text that the queryΓ&#199;&#214;s rule hides is still counted, and comes back
  assert_equals: &quot;aaaa aaaaaa aaaaaaa&quot;: the text is counted although the queryΓ&#199;&#214;s own rule hides it (#base) expected 3 but got 2</pre>

  </details>
- `wpt_internal/line-count-queries/line-count-animations.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an animation that script starts affects the count
    assert_equals: at 0ms of 1000ms: an animation that script starts runs in the base styles, and affects the count (#base) expected 2 but got 3
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/line-count-queries/line-count-changes.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] text that the query’s rule hides is still counted, and comes back
    assert_equals: &quot;aaaa aaaaaa aaaaaaa&quot;: the text is counted although the query’s own rule hides it (#base) expected 3 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/line-count-queries/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = `test` invoked after `promise_setup`
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/line-count-queries/line-count-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>18 passed</summary>

- `line-count-queries/tests/line-count-base-queries.html` (40/40 subtests)
- `line-count-queries/tests/line-count-base.html` (7/7 subtests)
- `line-count-queries/tests/line-count-boxes.html` (45/45 subtests)
- `line-count-queries/tests/line-count-containment.html` (10/10 subtests)
- `line-count-queries/tests/line-count-counting.html` (22/22 subtests)
- `line-count-queries/tests/line-count-fragments.html` (3/3 subtests)
- `line-count-queries/tests/line-count-lines.html` (31/34 subtests)
- `line-count-queries/tests/line-count-parsing.html` (18/18 subtests)
- `line-count-queries/tests/line-count-query.html` (31/31 subtests)
- `wpt_internal/line-count-queries/line-count-containment.html`
- `wpt_internal/line-count-queries/line-count-boxes.html`
- `wpt_internal/line-count-queries/line-count-lines.html`
- `wpt_internal/line-count-queries/line-count-parsing.html`
- `wpt_internal/line-count-queries/line-count-fragments.html`
- `wpt_internal/line-count-queries/line-count-counting.html`
- `wpt_internal/line-count-queries/line-count-base-queries.html`
- `wpt_internal/line-count-queries/line-count-base.html`
- `wpt_internal/line-count-queries/line-count-query.html`

</details>

### Memory safety: Not passed

492 tests ran as expected, 12 didn't: 7 of them also fail without the feature. New failures: wpt_internal/line-count-queries/edge-cases.html, wpt_internal/line-count-queries/line-count-animations.html, wpt_internal/line-count-queries/line-count-changes.html Rechecked 2026-12-25: 7 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

560 tests: 489 passed, 56 skipped, 2 unexpected pass, 2 expected failures, 1 flaky, 10 failed.

#### Didn't pass or didn't run

- `wpt_internal/line-count-queries/line-count-changes.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] text that the query’s rule hides is still counted, and comes back
    assert_equals: &quot;aaaa aaaaaa aaaaaaa&quot;: the text is counted although the query’s own rule hides it (#base) expected 3 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [11904:40104:1224/225455.559:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff67a95ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-var-in-function-change.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [26656:19084:1224/225529.302:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff67a95ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-dynamic.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [23940:52756:1224/225618.889:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff67a95ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-container-size-unit-invalidation.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [13540:23164:1224/225632.115:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff67a95ed1e+2ee]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-container-viewport-unit-invalidation.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [41300:35700:1224/225657.414:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff67a95ed1e+2ee]</pre>

  </details>
- `wpt_internal/line-count-queries/line-count-animations.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] an animation that script starts affects the count
    assert_equals: at 0ms of 1000ms: an animation that script starts runs in the base styles, and affects the count (#base) expected 2 but got 3
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style-range-negative.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [28376:50452:1224/225808.582:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff67a95ed1e+2ee]</pre>

  </details>
- `wpt_internal/line-count-queries/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = `test` invoked after `promise_setup`
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/at-container-style-parsing.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [51460:11464:1224/225719.520:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::ConditionalExpNodeOr::Evaluate [0x7ff681c01090+130]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/container-for-cue.html`: **flaky** (TIMEOUT PASS). Passed on a retry: TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [11708:25948:1224/225832.544:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [11708:25948:1224/225832.544:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  [27432:15860:1224/225832.548:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [27432:19044:1224/225832.553:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-style-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210B7F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-transitions/properties-value-inherit-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 290 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] background-color color(rgba) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-color:2s&quot;
  [FAIL] background-position-x length(pt) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(pc) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(px) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(em) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(ex) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(mm) / events</pre>

  </details>
- `external/wpt/css/css-transitions/transitioncancel-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transition-events-with-document-change.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transition-property-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-033-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-017-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-036-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-030-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-023-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-042-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-034-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-012-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/line-count-queries/line-count-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-039-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-028-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-038-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-043-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-014-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-015-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-032-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-035-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-037-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-027-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-013-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-009-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-029-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-007-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-031-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-000-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-024-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-016-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-011-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-026-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-018-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-008-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-025-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>489 passed</summary>

- `external/wpt/css/css-transitions/non-rendered-element-002.html`
- `external/wpt/css/css-transitions/before-load-001.html`
- `external/wpt/css/css-transitions/transition-duration-shorthand.html`
- `external/wpt/css/css-transitions/all-interpolates-same-as-explicit-property.html`
- `external/wpt/css/css-transitions/inert-while-transitioning-to-display-none.html`
- `external/wpt/css/css-transitions/events-002.html`
- `external/wpt/css/css-transitions/inherit-background-color-transition.html`
- `external/wpt/css/css-transitions/animations/move-after-transition.html`
- `external/wpt/css/css-transitions/animations/text-shadow-interpolation.html`
- `external/wpt/css/css-transitions/animations/vertical-align-composition.html`
- `external/wpt/css/css-transitions/animations/transition-timing-function.html`
- `external/wpt/css/css-transitions/animations/z-index-interpolation.html`
- `external/wpt/css/css-transitions/animations/transition-end-event-shorthands.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix-variadic.html`
- `external/wpt/css/css-transitions/animations/color-transition-premultiplied.html`
- `external/wpt/css/css-transitions/animations/vertical-align-interpolation.html`
- `external/wpt/css/css-transitions/animations/text-shadow-composition.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix.html`
- `external/wpt/css/css-transitions/animations/change-duration-during-transition.html`
- `external/wpt/css/css-transitions/KeyframeEffect-target.tentative.html`
- `external/wpt/css/css-transitions/transition-base-response-001.html`
- `external/wpt/css/css-transitions/properties-value-001.html`
- `external/wpt/css/css-transitions/starting-style-rule-basic.html`
- `external/wpt/css/css-transitions/CSSTransition-ready.tentative.html`
- `external/wpt/css/css-transitions/changing-while-transition-003.html`
- `external/wpt/css/css-transitions/events-006.html`
- `external/wpt/css/css-transitions/crashtests/firefox-bug-1941855.html`
- `external/wpt/css/css-transitions/crashtests/delete-image-set.html`
- `external/wpt/css/css-transitions/crashtests/clear-duration-in-transitionend.html`
- `external/wpt/css/css-transitions/crashtests/size-container-transition-crash.html`
- `external/wpt/css/css-transitions/crashtests/retarget-overlay-anchor-reattach-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-transform-translate-calculated-length-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-shape-outside-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-large-word-spacing-001.html`
- `external/wpt/css/css-transitions/crashtests/transition-during-style-attr-mutation.html`
- `external/wpt/css/css-transitions/crashtests/transition-asan.html`
- `external/wpt/css/css-transitions/crashtests/interrupted-currentcolor-transition.html` (TIMEOUT TIMEOUT TIMEOUT TIMEOUT (alone: PASS))
- `external/wpt/css/css-transitions/crashtests/transition-var-gradient-crash.html`
- `external/wpt/css/css-transitions/properties-shorthand-001.html`
- `external/wpt/css/css-transitions/changing-while-transition-002.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-behavior.html`
- `external/wpt/css/css-transitions/parsing/starting-style-parsing.html`
- `external/wpt/css/css-transitions/parsing/transition-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-property-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-shorthand.html`
- `external/wpt/css/css-transitions/parsing/transition-property-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-valid.html`
- `external/wpt/css/css-transitions/transition-duration-001.html`
- `external/wpt/css/css-transitions/transition-test.html`
- `external/wpt/css/css-transitions/pseudo-elements-002.html`
- `external/wpt/css/css-transitions/transition-behavior-events.html`
- `external/wpt/css/css-transitions/non-rendered-element-004.tentative.html`
- `external/wpt/css/css-transitions/transition-duration-infinite-cancelation.html`
- `external/wpt/css/css-transitions/transition-cancel-elapsed-time-on-removal.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes.tentative.html`
- `external/wpt/css/css-transitions/root-color-transition.html`
- `external/wpt/css/css-transitions/ua-important-002.tentative.html`
- `external/wpt/css/css-transitions/starting-style-size-container.html`
- `external/wpt/css/css-transitions/ua-important-003.tentative.html`
- `external/wpt/css/css-transitions/render-blocking/no-transition-from-ua-to-blocking-stylesheet.html`
- `external/wpt/css/css-transitions/transitioncancel-003.html`
- `external/wpt/css/css-transitions/CSSTransition-effect.tentative.html`
- `external/wpt/css/css-transitions/CSSTransition-not-canceling.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes-width-and-height-transition.tentative.html`
- `external/wpt/css/css-transitions/display-none-cancels-finished-transition.tentative.html`
- `external/wpt/css/css-transitions/transition-delay-001.html`
- `external/wpt/css/css-transitions/events-004.html`
- `external/wpt/css/css-transitions/starting-style-rule-none.html`
- `external/wpt/css/css-transitions/CSSTransition-canceling.tentative.html`
- `external/wpt/css/css-transitions/properties-value-002.html`
- `external/wpt/css/css-transitions/events-008.html`
- `external/wpt/css/css-transitions/transition-zero-duration-with-delay.html`
- `external/wpt/css/css-transitions/CSSTransition-finished.tentative.html`
- `external/wpt/css/css-transitions/disconnected-element-001.html`
- `external/wpt/css/css-transitions/starting-style-name-defining-rules.html`
- `external/wpt/css/css-transitions/inheritance.html`
- `external/wpt/css/css-transitions/non-rendered-element-001.html`
- `external/wpt/css/css-transitions/CSSTransition-startTime.tentative.html`
- `external/wpt/css/css-transitions/events-005.html`
- `external/wpt/css/css-transitions/no-transition-from-css-animations.html`
- `external/wpt/css/css-transitions/CSSTransition-currentTime.tentative.html`
- `external/wpt/css/css-transitions/starting-style-first-letter-crash.html`
- `external/wpt/css/css-transitions/starting-of-transitions-001.html`
- `external/wpt/css/css-transitions/transition-base-response-003.html`
- `external/wpt/css/css-transitions/allow-discrete-auto-inset.html`
- `external/wpt/css/css-transitions/properties-value-inherit-002.html`
- `external/wpt/css/css-transitions/transition-in-iframe-001.html`
- `external/wpt/css/css-transitions/historical.html`
- `external/wpt/css/css-transitions/AnimationEffect-getComputedTiming.tentative.html`
- `external/wpt/css/css-transitions/transition-after-animation-001.html`
- `external/wpt/css/css-transitions/properties-value-003.html`
- `external/wpt/css/css-transitions/idlharness.html`
- `external/wpt/css/css-transitions/display-none-exit-transition-not-cancelled.tentative.html`
- `external/wpt/css/css-transitions/starting-style-adjustment.html`
- `external/wpt/css/css-transitions/inherit-height-transition.html`
- `external/wpt/css/css-transitions/Element-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/events-001.html`
- `external/wpt/css/css-transitions/display-none-no-animations.html`
- `external/wpt/css/css-transitions/transition-remove-and-change-immediate.html`
- `external/wpt/css/css-transitions/properties-value-implicit-001.html`
- `external/wpt/css/css-transitions/Document-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/custom-property-and-allow-discrete.html`
- `external/wpt/css/css-transitions/ua-important-001.tentative.html`
- `external/wpt/css/css-transitions/after-change-style-inherited-try-fallback.html`
- `external/wpt/css/css-transitions/no-transition-for-unchanged-pointer-valued-properties.html`
- `external/wpt/css/css-transitions/zero-duration-multiple-transition.html`
- `external/wpt/css/css-transitions/event-dispatch.tentative.html`
- `external/wpt/css/css-transitions/transition-background-position-with-edge-offset.html`
- `external/wpt/css/css-transitions/CSSTransition-transitionProperty.tentative.html`
- `external/wpt/css/css-transitions/currentcolor-interrupted-transition.html`
- `external/wpt/css/css-transitions/pseudo-elements-001.html`
- `external/wpt/css/css-transitions/transition-property-001.html`
- `external/wpt/css/css-transitions/changing-while-transition-004.html`
- `external/wpt/css/css-transitions/top-layer-image-transition-crash.html`
- `external/wpt/css/css-transitions/idlharness-2.html`
- `external/wpt/css/css-transitions/infinite-duration-crash.html`
- `external/wpt/css/css-transitions/transition-001.html`
- `external/wpt/css/css-transitions/transition-base-response-002.html`
- `external/wpt/css/css-transitions/transitions-retarget.html`
- `external/wpt/css/css-transitions/pseudo-element-transform.html`
- `external/wpt/css/css-transitions/transition-reparented.html`
- `external/wpt/css/css-transitions/events-003.html`
- `external/wpt/css/css-transitions/transition-property-002.html`
- `external/wpt/css/css-transitions/properties-value-inherit-003.html`
- `external/wpt/css/css-transitions/events-007.html`
- `external/wpt/css/css-transitions/transitioncancel-001.html`
- `external/wpt/css/css-transitions/shadow-root-insertion.html`
- `external/wpt/css/css-transitions/transition-important.html`
- `external/wpt/css/css-transitions/starting-style-revert-layer-cascade.html`
- `external/wpt/css/css-transitions/color-mix-interrupted-transition-serialization.tentative.html`
- `external/wpt/css/css-transitions/changing-while-transition-001.html`
- `external/wpt/css/css-transitions/retargetted-transition-with-box-sizing.html`
- `external/wpt/css/css-transitions/after-change-style-inherited.html`
- `external/wpt/css/css-transitions/unregistered-custom-property-transition.html`
- `external/wpt/css/css-transitions/currentcolor-animation-001.html`
- `external/wpt/css/css-transitions/transition-behavior.html`
- `external/wpt/css/css-transitions/dynamic-root-element.html`
- `external/wpt/css/css-transitions/transitionevent-interface.html`
- `external/wpt/css/css-transitions/display-none-transition-finished.html`
- `external/wpt/css/css-transitions/starting-style-rule-pseudo-elements.html`
- `external/wpt/css/css-transitions/starting-style-cascade.html`
- `external/wpt/css/css-transitions/KeyframeEffect-setKeyframes.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-block.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/size-change-during-transition-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-quotes-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-display-none-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/remove-dom-child-change-style.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/iframe-init-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-placeholder-inline-size-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/math-block-container-child-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-491994185-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-346264227-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1346969-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/canvas-as-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-query-nested-oof-invalidation-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-004-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-text-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-005-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/reversed-ol-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/focus-inside-content-visibility-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/force-sibling-style-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1505250-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-385317081-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dirty-rowgroup-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-589815788-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/mathml-container-type-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/orthogonal-replaced-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1362391-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-nested-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1429955-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-in-canvas-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-resource-in-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-439886903-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-multicol-inside-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-element-disconnect-skipped-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/outdent-style-query-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-372358471-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-remove-insert-evaluator-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-type-change-chrome-legacy-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/br-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-column-group-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-custom-highlight-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/marker-gcs-after-disconnect-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-591937781-crash.html`
- `external/wpt/css/css-conditional/container-queries/registered-color-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/size-container-writing-mode-change.html`
- `external/wpt/css/css-conditional/container-queries/container-name-computed.html`
- `external/wpt/css/css-conditional/container-queries/container-type-layout-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-baseline.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-none.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-snapped.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-body.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-track-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-001.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-stuck.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-both.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-spacebar-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-target-query-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-hv.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wheel-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-multiple-scrollers.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-relative-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-home-end-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-computed.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-containment.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-button-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-mouse-drag-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-pu-pd-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-user-touch-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/multiple-scroll-state-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-axis.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-snap-changing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-absolute-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-writing-direction.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot-after-scroll.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-scrollable.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-arrow-key-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-parsing.html`
- `external/wpt/css/css-conditional/container-queries/custom-layout-container-001.https.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/grid-container.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-transition.html`
- `external/wpt/css/css-conditional/container-queries/container-units-small-viewport-fallback.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-animation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-em-change.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-004.html`
- `external/wpt/css/css-conditional/container-queries/container-nested.html`
- `external/wpt/css/css-conditional/container-queries/whitespace-update-after-removal.html`
- `external/wpt/css/css-conditional/container-queries/aspect-ratio-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/nested-query-containers.html`
- `external/wpt/css/css-conditional/container-queries/container-name-parsing.html`
- `external/wpt/css/css-conditional/container-queries/change-display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-001.html`
- `external/wpt/css/css-conditional/container-queries/display-none.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change-named-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-unknown-width.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-container-name-custom-change.html`
- `external/wpt/css/css-conditional/container-queries/percentage-padding-orthogonal.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/position-sticky-crash.html`
- `external/wpt/css/css-conditional/container-queries/container-units-rule-cache.html`
- `external/wpt/css/css-conditional/container-queries/at-container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-002.html`
- `external/wpt/css/css-conditional/container-queries/conditional-container-status.html`
- `external/wpt/css/css-conditional/container-queries/container-size-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-fallback.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-003.html`
- `external/wpt/css/css-conditional/container-queries/orthogonal-wm-container-query.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-007.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-change.html`
- `external/wpt/css/css-conditional/container-queries/layout-dependent-focus.html`
- `external/wpt/css/css-conditional/container-queries/style-query-container-name-change.html`
- `external/wpt/css/css-conditional/container-queries/container-type-containment.html`
- `external/wpt/css/css-conditional/container-queries/nested-style-size-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-003.html`
- `external/wpt/css/css-conditional/container-queries/auto-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/multicol-inside-container.html`
- `external/wpt/css/css-conditional/container-queries/idlharness.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-skip-invalid.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002.html`
- `external/wpt/css/css-conditional/container-queries/display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/first-letter-outside-size-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-006.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-nested-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-nested-dialog.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-scroll.html`
- `external/wpt/css/css-conditional/container-queries/counters-flex-circular.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-removed-initial.html`
- `external/wpt/css/css-conditional/container-queries/container-units-sharing-via-rule-node.html`
- `external/wpt/css/css-conditional/container-queries/resize-while-content-visibility-hidden.html`
- `external/wpt/css/css-conditional/container-queries/iframe-in-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/multiple-size-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-selection-unknown-features.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-nested-name-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-braces-change.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-slotted-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-010.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-style-query-descendant-restyle.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-008.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-container-box-tree-changes.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-013.html`
- `external/wpt/css/css-conditional/container-queries/container-for-slot-descendants.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/get-animations.html`
- `external/wpt/css/css-conditional/container-queries/table-inside-container-changing-display.html`
- `external/wpt/css/css-conditional/container-queries/container-units-svglength.html`
- `external/wpt/css/css-conditional/container-queries/style-change-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-typed-om.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/transition-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-011.html`
- `external/wpt/css/css-conditional/container-queries/container-inside-multicol-with-table.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-005.html`
- `external/wpt/css/css-conditional/container-queries/query-style-color-powerless.html`
- `external/wpt/css/css-conditional/container-queries/container-type-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-container-invalidation-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/backdrop-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-size-shadow-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-001.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-size.html`
- `external/wpt/css/css-conditional/container-queries/container-name-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name.html`
- `external/wpt/css/css-conditional/container-queries/style-query-guaranteed-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/container-longhand-animation-type.html`
- `external/wpt/css/css-conditional/container-queries/container-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-serialization.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event-002.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation-after-load.html`
- `external/wpt/css/css-conditional/container-queries/style-not-sharing-float.html`
- `external/wpt/css/css-conditional/container-queries/never-match-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002b.html`
- `external/wpt/css/css-conditional/container-queries/calc-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/size-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/container-units-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/content-box-size-invalidation-border-box.html`
- `external/wpt/css/css-conditional/container-queries/multiple-conditions-001.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-009.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos.html`
- `external/wpt/css/css-conditional/container-queries/grid-item-container.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-remove.html`
- `external/wpt/css/css-conditional/container-queries/container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/style-query-change-with-ancestor-zoom.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-container.html`
- `external/wpt/css/css-conditional/container-queries/container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/container-units-ineligible-container.html`
- `external/wpt/css/css-conditional/container-queries/inner-first-line-non-matching.html`
- `external/wpt/css/css-conditional/container-queries/deep-nested-inline-size-containers.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-change-svg.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-fractional.html`
- `external/wpt/css/css-conditional/container-queries/container-rule-cssom.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/iframe-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/multicol-container-001.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/var-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-tainted.html`
- `external/wpt/css/css-conditional/container-queries/display-contents.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-004.html`
- `external/wpt/css/css-conditional/container-queries/container-units-shadow.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units.html`
- `external/wpt/css/css-conditional/container-queries/container-type-computed.html`
- `external/wpt/css/css-conditional/container-queries/container-computed.html`
- `external/wpt/css/css-conditional/container-queries/container-type-parsing.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`
- `external/wpt/css/css-conditional/container-queries/size-container-auto-height.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-content-box.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment-vertical-rl.html`
- `external/wpt/css/css-conditional/container-queries/container-units-computational-independence.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog.html`
- `external/wpt/css/css-conditional/container-queries/container-units-auto.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-005.html`
- `external/wpt/css/css-conditional/container-queries/container-selection.html`
- `external/wpt/css/css-conditional/container-queries/container-inner-at-rules.html`
- `external/wpt/css/css-conditional/container-queries/chrome-legacy-skip-recalc.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-ident-function.html`
- `external/wpt/css/css-conditional/container-queries/size-container-popover-change.html`
- `external/wpt/css/css-conditional/container-queries/fragmented-container-001.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-create.html`
- `external/wpt/css/css-conditional/container-queries/container-units-media-queries.html`
- `external/wpt/css/css-conditional/container-queries/style-query-document-element.html`
- `external/wpt/css/css-conditional/container-queries/svg-g-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/column-spanner-in-container.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-style-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-calc-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-child-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-root-relative-units-change.html`
- `external/wpt/css/css-conditional/container-queries/size-container-no-principal-box.html`
- `external/wpt/css/css-conditional/container-queries/container-units-basic.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-bfc-floats.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event.html`
- `external/wpt/css/css-conditional/container-queries/inheritance-from-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/ineligible-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-name-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/container-units-animation.html`
- `external/wpt/css/css-conditional/container-queries/reattach-container-with-dirty-child.html`
- `external/wpt/css/css-conditional/container-queries/collapsed-text-minmax-abspos-relayout.html`
- `external/wpt/css/css-conditional/container-queries/query-content-box.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-inline.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-subgrid-crash.html`
- `external/wpt/css/css-conditional/container-queries/fieldset-legend-change.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-type-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/unsupported-axis.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-006.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-multiline-var.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/flex-basis-with-container-type.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient.html`
- `external/wpt/css/css-conditional/container-queries/style-query-unset-on-root.html`
- `external/wpt/css/css-conditional/container-queries/svg-root-size-container.html`
- `external/wpt/css/css-conditional/container-queries/size-container-with-quotes.html`
- `external/wpt/css/css-conditional/container-queries/at-container-serialization.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-012.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-dynamic-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/multiple-style-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/sibling-layout-dependency.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-and-min-width.html`
- `external/wpt/css/css-conditional/container-queries/container-size-nested-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-no-cycle.html`
- `external/wpt/css/css-conditional/container-queries/style-negation-with-container-name.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/animation-custom-property-style-query.html`
- `wpt_internal/line-count-queries/line-count-base.html`
- `wpt_internal/line-count-queries/line-count-base-queries.html`
- `wpt_internal/line-count-queries/line-count-fragments.html`
- `wpt_internal/line-count-queries/line-count-query.html`
- `wpt_internal/line-count-queries/line-count-parsing.html`
- `wpt_internal/line-count-queries/line-count-boxes.html`
- `wpt_internal/line-count-queries/line-count-counting.html`
- `wpt_internal/line-count-queries/line-count-containment.html`
- `wpt_internal/line-count-queries/line-count-lines.html`

</details>

### Regressions: Not passed

483 tests ran as expected, 9 didn't: 7 of them also fail without the feature. Rechecked 2026-12-25: 7 of the failures excused as also failing without the feature pass once every proposal feature is off, so they are new failures in the combined build (this patch or another; the next build checks which).

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

547 tests: 481 passed, 55 skipped, 2 unexpected pass, 2 expected failures, 7 failed.

#### Didn't pass or didn't run

- `external/wpt/css/css-conditional/container-queries/query-evaluation-style.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [41876:1096:1224/222709.021:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7fffc9a8ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-container-size-unit-invalidation.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [27600:22200:1224/222702.873:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7fffc9a8ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/at-container-style-parsing.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [43616:54264:1224/222656.440:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::ConditionalExpNodeOr::Evaluate [0x7fffc9a86a7f+8f]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7fffc9a8ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b68f+16f]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-container-viewport-unit-invalidation.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [44552:49028:1224/222650.735:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7fffc9a8ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-var-in-function-change.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [27268:54736:1224/222637.223:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7fffc9a8ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style-range-negative.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [29240:26548:1224/222631.273:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7fffc9a8ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b030+2c0]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-dynamic.html`: **failed** (CRASH CRASH CRASH CRASH). Passes once every proposal feature is off (rechecked 2026-12-25 with HTMLAdditions and CSSAdditions off too), so a feature in the combined build causes it: this one or another. The next build checks which.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [46824:11472:1224/222615.723:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::Eval [0x7fffc9a8ca0d+13d]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b68f+16f]
  STDERR: 	blink_core!blink::ContainerQueryEvaluator::EvalAndAdd [0x7fffc9a8b030+2c0]</pre>

  </details>
- `external/wpt/css/css-transitions/properties-value-inherit-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 290 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] background-color color(rgba) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-color:2s&quot;
  [FAIL] background-position-x length(pt) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(pc) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(px) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(em) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(ex) / events
    assert_equals: Expected TransitionEnd events triggered on .transition expected &quot;&quot; but got &quot;background-position-x:2s&quot;
  [FAIL] background-position-x length(mm) / events</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-style-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006D3C02104040 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-transitions/transitioncancel-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transition-events-with-document-change.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/css/css-transitions/transition-delay-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-034-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-014-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-032-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-025-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-016-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-024-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-037-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-000-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-031-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-026-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-027-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-033-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-035-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-039-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-011-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-delay-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-028-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-012-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-017-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-009-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-008-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-030-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-013-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-042-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-007-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-010-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-duration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-023-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-043-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-038-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-015-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-018-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-006-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-036-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-timing-function-005-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-transitions/transition-property-029-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>481 passed</summary>

- `external/wpt/css/css-transitions/animations/change-duration-during-transition.html`
- `external/wpt/css/css-transitions/animations/transition-end-event-shorthands.html`
- `external/wpt/css/css-transitions/animations/color-transition-premultiplied.html`
- `external/wpt/css/css-transitions/animations/vertical-align-interpolation.html`
- `external/wpt/css/css-transitions/animations/text-shadow-composition.html`
- `external/wpt/css/css-transitions/animations/text-shadow-interpolation.html`
- `external/wpt/css/css-transitions/animations/move-after-transition.html`
- `external/wpt/css/css-transitions/animations/z-index-interpolation.html`
- `external/wpt/css/css-transitions/animations/vertical-align-composition.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix.html`
- `external/wpt/css/css-transitions/animations/animate-with-color-mix-variadic.html`
- `external/wpt/css/css-transitions/animations/transition-timing-function.html`
- `external/wpt/css/css-transitions/crashtests/transition-transform-translate-calculated-length-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-shape-outside-crash.html`
- `external/wpt/css/css-transitions/crashtests/transition-var-gradient-crash.html`
- `external/wpt/css/css-transitions/crashtests/delete-image-set.html`
- `external/wpt/css/css-transitions/crashtests/retarget-overlay-anchor-reattach-crash.html`
- `external/wpt/css/css-transitions/crashtests/clear-duration-in-transitionend.html`
- `external/wpt/css/css-transitions/crashtests/transition-during-style-attr-mutation.html`
- `external/wpt/css/css-transitions/crashtests/interrupted-currentcolor-transition.html`
- `external/wpt/css/css-transitions/crashtests/transition-large-word-spacing-001.html`
- `external/wpt/css/css-transitions/crashtests/transition-asan.html`
- `external/wpt/css/css-transitions/crashtests/firefox-bug-1941855.html`
- `external/wpt/css/css-transitions/crashtests/size-container-transition-crash.html`
- `external/wpt/css/css-transitions/color-mix-interrupted-transition-serialization.tentative.html`
- `external/wpt/css/css-transitions/root-color-transition.html`
- `external/wpt/css/css-transitions/Element-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/CSSTransition-ready.tentative.html`
- `external/wpt/css/css-transitions/parsing/transition-property-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-computed.html`
- `external/wpt/css/css-transitions/parsing/starting-style-parsing.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-property-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-delay-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-valid.html`
- `external/wpt/css/css-transitions/parsing/transition-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-property-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-shorthand.html`
- `external/wpt/css/css-transitions/parsing/transition-timing-function-invalid.html`
- `external/wpt/css/css-transitions/parsing/transition-duration-computed.html`
- `external/wpt/css/css-transitions/parsing/transition-behavior.html`
- `external/wpt/css/css-transitions/properties-value-001.html`
- `external/wpt/css/css-transitions/transition-property-001.html`
- `external/wpt/css/css-transitions/properties-value-inherit-003.html`
- `external/wpt/css/css-transitions/transition-duration-infinite-cancelation.html`
- `external/wpt/css/css-transitions/allow-discrete-auto-inset.html`
- `external/wpt/css/css-transitions/changing-while-transition-001.html`
- `external/wpt/css/css-transitions/transition-behavior.html`
- `external/wpt/css/css-transitions/transition-reparented.html`
- `external/wpt/css/css-transitions/ua-important-001.tentative.html`
- `external/wpt/css/css-transitions/after-change-style-inherited.html`
- `external/wpt/css/css-transitions/transition-duration-shorthand.html`
- `external/wpt/css/css-transitions/currentcolor-animation-001.html`
- `external/wpt/css/css-transitions/events-002.html`
- `external/wpt/css/css-transitions/idlharness.html`
- `external/wpt/css/css-transitions/starting-style-name-defining-rules.html`
- `external/wpt/css/css-transitions/render-blocking/no-transition-from-ua-to-blocking-stylesheet.html`
- `external/wpt/css/css-transitions/idlharness-2.html`
- `external/wpt/css/css-transitions/inherit-height-transition.html`
- `external/wpt/css/css-transitions/custom-property-and-allow-discrete.html`
- `external/wpt/css/css-transitions/KeyframeEffect-setKeyframes.tentative.html`
- `external/wpt/css/css-transitions/display-none-transition-finished.html`
- `external/wpt/css/css-transitions/display-none-no-animations.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes.tentative.html`
- `external/wpt/css/css-transitions/zero-duration-multiple-transition.html`
- `external/wpt/css/css-transitions/no-transition-from-css-animations.html`
- `external/wpt/css/css-transitions/changing-while-transition-004.html`
- `external/wpt/css/css-transitions/events-006.html`
- `external/wpt/css/css-transitions/inheritance.html`
- `external/wpt/css/css-transitions/events-005.html`
- `external/wpt/css/css-transitions/starting-style-rule-pseudo-elements.html`
- `external/wpt/css/css-transitions/properties-value-implicit-001.html`
- `external/wpt/css/css-transitions/changing-while-transition-002.html`
- `external/wpt/css/css-transitions/transition-in-iframe-001.html`
- `external/wpt/css/css-transitions/pseudo-elements-001.html`
- `external/wpt/css/css-transitions/events-001.html`
- `external/wpt/css/css-transitions/properties-shorthand-001.html`
- `external/wpt/css/css-transitions/CSSTransition-not-canceling.tentative.html`
- `external/wpt/css/css-transitions/currentcolor-interrupted-transition.html`
- `external/wpt/css/css-transitions/transition-zero-duration-with-delay.html`
- `external/wpt/css/css-transitions/transitioncancel-001.html`
- `external/wpt/css/css-transitions/CSSTransition-finished.tentative.html`
- `external/wpt/css/css-transitions/starting-style-first-letter-crash.html`
- `external/wpt/css/css-transitions/non-rendered-element-004.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-getKeyframes-width-and-height-transition.tentative.html`
- `external/wpt/css/css-transitions/transition-test.html`
- `external/wpt/css/css-transitions/starting-of-transitions-001.html`
- `external/wpt/css/css-transitions/changing-while-transition-003.html`
- `external/wpt/css/css-transitions/transition-cancel-elapsed-time-on-removal.html`
- `external/wpt/css/css-transitions/transition-base-response-001.html`
- `external/wpt/css/css-transitions/events-004.html`
- `external/wpt/css/css-transitions/display-none-cancels-finished-transition.tentative.html`
- `external/wpt/css/css-transitions/KeyframeEffect-target.tentative.html`
- `external/wpt/css/css-transitions/properties-value-003.html`
- `external/wpt/css/css-transitions/pseudo-elements-002.html`
- `external/wpt/css/css-transitions/dynamic-root-element.html`
- `external/wpt/css/css-transitions/pseudo-element-transform.html`
- `external/wpt/css/css-transitions/CSSTransition-transitionProperty.tentative.html`
- `external/wpt/css/css-transitions/events-008.html`
- `external/wpt/css/css-transitions/historical.html`
- `external/wpt/css/css-transitions/event-dispatch.tentative.html`
- `external/wpt/css/css-transitions/starting-style-adjustment.html`
- `external/wpt/css/css-transitions/transitionevent-interface.html`
- `external/wpt/css/css-transitions/transition-base-response-002.html`
- `external/wpt/css/css-transitions/starting-style-size-container.html`
- `external/wpt/css/css-transitions/no-transition-for-unchanged-pointer-valued-properties.html`
- `external/wpt/css/css-transitions/starting-style-rule-basic.html`
- `external/wpt/css/css-transitions/unregistered-custom-property-transition.html`
- `external/wpt/css/css-transitions/transitioncancel-003.html`
- `external/wpt/css/css-transitions/transition-background-position-with-edge-offset.html`
- `external/wpt/css/css-transitions/events-007.html`
- `external/wpt/css/css-transitions/AnimationEffect-getComputedTiming.tentative.html`
- `external/wpt/css/css-transitions/transition-001.html`
- `external/wpt/css/css-transitions/disconnected-element-001.html`
- `external/wpt/css/css-transitions/starting-style-cascade.html`
- `external/wpt/css/css-transitions/infinite-duration-crash.html`
- `external/wpt/css/css-transitions/transition-behavior-events.html`
- `external/wpt/css/css-transitions/ua-important-002.tentative.html`
- `external/wpt/css/css-transitions/display-none-exit-transition-not-cancelled.tentative.html`
- `external/wpt/css/css-transitions/after-change-style-inherited-try-fallback.html`
- `external/wpt/css/css-transitions/Document-getAnimations.tentative.html`
- `external/wpt/css/css-transitions/transition-after-animation-001.html`
- `external/wpt/css/css-transitions/transition-property-002.html`
- `external/wpt/css/css-transitions/non-rendered-element-001.html`
- `external/wpt/css/css-transitions/shadow-root-insertion.html`
- `external/wpt/css/css-transitions/retargetted-transition-with-box-sizing.html`
- `external/wpt/css/css-transitions/properties-value-002.html`
- `external/wpt/css/css-transitions/ua-important-003.tentative.html`
- `external/wpt/css/css-transitions/before-load-001.html`
- `external/wpt/css/css-transitions/events-003.html`
- `external/wpt/css/css-transitions/CSSTransition-currentTime.tentative.html`
- `external/wpt/css/css-transitions/inert-while-transitioning-to-display-none.html`
- `external/wpt/css/css-transitions/non-rendered-element-002.html`
- `external/wpt/css/css-transitions/CSSTransition-canceling.tentative.html`
- `external/wpt/css/css-transitions/inherit-background-color-transition.html`
- `external/wpt/css/css-transitions/transitions-retarget.html`
- `external/wpt/css/css-transitions/CSSTransition-startTime.tentative.html`
- `external/wpt/css/css-transitions/transition-base-response-003.html`
- `external/wpt/css/css-transitions/top-layer-image-transition-crash.html`
- `external/wpt/css/css-transitions/transition-remove-and-change-immediate.html`
- `external/wpt/css/css-transitions/transition-duration-001.html`
- `external/wpt/css/css-transitions/CSSTransition-effect.tentative.html`
- `external/wpt/css/css-transitions/properties-value-inherit-002.html`
- `external/wpt/css/css-transitions/transition-delay-001.html`
- `external/wpt/css/css-transitions/transition-important.html`
- `external/wpt/css/css-transitions/starting-style-rule-none.html`
- `external/wpt/css/css-transitions/starting-style-revert-layer-cascade.html`
- `external/wpt/css/css-transitions/all-interpolates-same-as-explicit-property.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/focus-inside-content-visibility-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/br-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/orthogonal-replaced-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-385317081-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-resource-in-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-346264227-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-591937781-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-element-disconnect-skipped-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-589815788-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1362391-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-multicol-inside-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/iframe-init-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/outdent-style-query-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-text-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1505250-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-nested-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-372358471-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-column-group-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-remove-insert-evaluator-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-type-change-chrome-legacy-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dirty-rowgroup-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-query-nested-oof-invalidation-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-004-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-439886903-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-custom-highlight-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/remove-dom-child-change-style.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1429955-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-in-canvas-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/force-sibling-style-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1346969-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/marker-gcs-after-disconnect-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/size-change-during-transition-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-placeholder-inline-size-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/reversed-ol-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-491994185-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/canvas-as-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-005-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/math-block-container-child-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-display-none-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-quotes-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/mathml-container-type-crash.html`
- `external/wpt/css/css-conditional/container-queries/container-selection-unknown-features.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-slotted-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/size-container-with-quotes.html`
- `external/wpt/css/css-conditional/container-queries/inner-first-line-non-matching.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-unknown-width.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-snapped.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-absolute-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-arrow-key-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-button-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-001.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/multiple-scroll-state-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-computed.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-home-end-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-hv.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-scrollable.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-containment.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-multiple-scrollers.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-pu-pd-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-snap-changing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-user-touch-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-track-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-mouse-drag-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-body.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-relative-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot-after-scroll.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wheel-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-target-query-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-writing-direction.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-axis.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-none.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-spacebar-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-stuck.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-both.html`
- `external/wpt/css/css-conditional/container-queries/flex-basis-with-container-type.html`
- `external/wpt/css/css-conditional/container-queries/container-units-auto.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-remove.html`
- `external/wpt/css/css-conditional/container-queries/style-query-unset-on-root.html`
- `external/wpt/css/css-conditional/container-queries/unsupported-axis.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-animation.html`
- `external/wpt/css/css-conditional/container-queries/idlharness.html`
- `external/wpt/css/css-conditional/container-queries/whitespace-update-after-removal.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-style-query-descendant-restyle.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-calc-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment-vertical-rl.html`
- `external/wpt/css/css-conditional/container-queries/ineligible-containment.html`
- `external/wpt/css/css-conditional/container-queries/style-container-invalidation-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name.html`
- `external/wpt/css/css-conditional/container-queries/container-inner-at-rules.html`
- `external/wpt/css/css-conditional/container-queries/conditional-container-status.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-removed-initial.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-root-relative-units-change.html`
- `external/wpt/css/css-conditional/container-queries/percentage-padding-orthogonal.html`
- `external/wpt/css/css-conditional/container-queries/container-units-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-ineligible-container.html`
- `external/wpt/css/css-conditional/container-queries/var-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/container-ident-function.html`
- `external/wpt/css/css-conditional/container-queries/counters-flex-circular.html`
- `external/wpt/css/css-conditional/container-queries/container-name-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event.html`
- `external/wpt/css/css-conditional/container-queries/container-inside-multicol-with-table.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/orthogonal-wm-container-query.html`
- `external/wpt/css/css-conditional/container-queries/container-units-animation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-010.html`
- `external/wpt/css/css-conditional/container-queries/container-type-layout-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change-named-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-fallback.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/style-query-change-with-ancestor-zoom.html`
- `external/wpt/css/css-conditional/container-queries/style-negation-with-container-name.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-bfc-floats.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-child-container.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-006.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-scroll.html`
- `external/wpt/css/css-conditional/container-queries/container-for-cue.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/get-animations.html`
- `external/wpt/css/css-conditional/container-queries/fieldset-legend-change.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units.html`
- `external/wpt/css/css-conditional/container-queries/multiple-size-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-nested-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/size-container-no-principal-box.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-003.html`
- `external/wpt/css/css-conditional/container-queries/container-units-small-viewport-fallback.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-style-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-longhand-animation-type.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event-002.html`
- `external/wpt/css/css-conditional/container-queries/container-units-computational-independence.html`
- `external/wpt/css/css-conditional/container-queries/container-units-media-queries.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/container-units-typed-om.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-001.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-006.html`
- `external/wpt/css/css-conditional/container-queries/multiple-style-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-nested-dialog.html`
- `external/wpt/css/css-conditional/container-queries/transition-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-change-svg.html`
- `external/wpt/css/css-conditional/container-queries/resize-while-content-visibility-hidden.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-skip-invalid.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-subgrid-crash.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-011.html`
- `external/wpt/css/css-conditional/container-queries/registered-color-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-selection.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-013.html`
- `external/wpt/css/css-conditional/container-queries/container-type-parsing.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-008.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-inline.html`
- `external/wpt/css/css-conditional/container-queries/auto-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-size.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-005.html`
- `external/wpt/css/css-conditional/container-queries/size-container-popover-change.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-block.html`
- `external/wpt/css/css-conditional/container-queries/container-size-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/query-style-color-powerless.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation-after-load.html`
- `external/wpt/css/css-conditional/container-queries/container-units-content-box.html`
- `external/wpt/css/css-conditional/container-queries/layout-dependent-focus.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-type-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-and-min-width.html`
- `external/wpt/css/css-conditional/container-queries/never-match-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-004.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection.html`
- `external/wpt/css/css-conditional/container-queries/container-type-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-container-name-custom-change.html`
- `external/wpt/css/css-conditional/container-queries/size-container-writing-mode-change.html`
- `external/wpt/css/css-conditional/container-queries/collapsed-text-minmax-abspos-relayout.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-tainted.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-serialization.html`
- `external/wpt/css/css-conditional/container-queries/style-container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos.html`
- `external/wpt/css/css-conditional/container-queries/multiple-conditions-001.html`
- `external/wpt/css/css-conditional/container-queries/aspect-ratio-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/custom-layout-container-001.https.html`
- `external/wpt/css/css-conditional/container-queries/container-for-slot-descendants.html`
- `external/wpt/css/css-conditional/container-queries/iframe-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/calc-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/size-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/container-units-rule-cache.html`
- `external/wpt/css/css-conditional/container-queries/container-size-nested-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/fragmented-container-001.html`
- `external/wpt/css/css-conditional/container-queries/deep-nested-inline-size-containers.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002.html`
- `external/wpt/css/css-conditional/container-queries/style-query-no-cycle.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/column-spanner-in-container.html`
- `external/wpt/css/css-conditional/container-queries/size-container-auto-height.html`
- `external/wpt/css/css-conditional/container-queries/grid-item-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-012.html`
- `external/wpt/css/css-conditional/container-queries/reattach-container-with-dirty-child.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-baseline.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-009.html`
- `external/wpt/css/css-conditional/container-queries/iframe-in-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/first-letter-outside-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-computed.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-001.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-container-box-tree-changes.html`
- `external/wpt/css/css-conditional/container-queries/nested-style-size-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-003.html`
- `external/wpt/css/css-conditional/container-queries/display-none.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-004.html`
- `external/wpt/css/css-conditional/container-queries/container-units-svglength.html`
- `external/wpt/css/css-conditional/container-queries/grid-container.html`
- `external/wpt/css/css-conditional/container-queries/style-not-sharing-float.html`
- `external/wpt/css/css-conditional/container-queries/change-display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/nested-query-containers.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-005.html`
- `external/wpt/css/css-conditional/container-queries/style-change-in-container.html`
- `external/wpt/css/css-conditional/container-queries/table-inside-container-changing-display.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002b.html`
- `external/wpt/css/css-conditional/container-queries/svg-root-size-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-document-element.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-007.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-transition.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-container.html`
- `external/wpt/css/css-conditional/container-queries/display-contents.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/sibling-layout-dependency.html`
- `external/wpt/css/css-conditional/container-queries/container-nested.html`
- `external/wpt/css/css-conditional/container-queries/position-sticky-crash.html`
- `external/wpt/css/css-conditional/container-queries/at-container-serialization.html`
- `external/wpt/css/css-conditional/container-queries/display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-sharing-via-rule-node.html`
- `external/wpt/css/css-conditional/container-queries/container-units-shadow.html`
- `external/wpt/css/css-conditional/container-queries/container-rule-cssom.html`
- `external/wpt/css/css-conditional/container-queries/multicol-inside-container.html`
- `external/wpt/css/css-conditional/container-queries/container-name-parsing.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units.html`
- `external/wpt/css/css-conditional/container-queries/container-units-basic.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-fractional.html`
- `external/wpt/css/css-conditional/container-queries/content-box-size-invalidation-border-box.html`
- `external/wpt/css/css-conditional/container-queries/query-content-box.html`
- `external/wpt/css/css-conditional/container-queries/container-type-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-type-computed.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-braces-change.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog.html`
- `external/wpt/css/css-conditional/container-queries/svg-g-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-002.html`
- `external/wpt/css/css-conditional/container-queries/animation-custom-property-style-query.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-multiline-var.html`
- `external/wpt/css/css-conditional/container-queries/at-container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/multicol-container-001.html`
- `external/wpt/css/css-conditional/container-queries/chrome-legacy-skip-recalc.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-dynamic-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-guaranteed-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/inheritance-from-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-container-name-change.html`
- `external/wpt/css/css-conditional/container-queries/backdrop-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-create.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/container-size-shadow-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-change.html`
- `external/wpt/css/css-conditional/container-queries/container-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/container-name-computed.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-em-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-nested-name-change.html`
- `external/wpt/css/css-conditional/container-queries/container-name-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/container-parsing.html`

</details>

### Security review: Passed

- No new IPC, nothing cross-origin, no script runs during style or layout (transition events are queued as usual), and the count is a wtf_size_t clamped to int for comparison.
- Unsure: the patch restyles and rebuilds the layout tree of a container's subtree *after* that subtree was laid out, inside the same BlockNode::Layout() call, then lays it out again.
- Size-container recalc does this only *before* the container's layout.
- LayoutObjects are garbage-collected, so fragments of the discarded base layout can't dangle, but code that walks the container's stored (base) fragments while children are destroyed in that restyle (FragmentItems::LayoutObjectWillBeDestroyed, inline dirtying) has not run in this order before.
- The container is marked NeedsLayout first so marking stops at it.
- Line counting recurses once per nested block, as layout itself does.
- Needs an ASan run of the tests, especially line-count-base-queries.html, line-count-changes.html and edge-cases.html.
- Independent review: ok.
- Restyling a line-count container's contents after its first layout is memory-safe: the restyle runs through the same interleaved container-query path size containers use, the container is marked dirty and its first result discarded before the second layout, and every LayoutObject and fragment is garbage-collected, so nothing up the stack can be left holding freed memory.
- The review fixed one compile error (a missing include).
- The remaining risk is availability, not memory safety: nested line-count containers multiply layout work (about 2^depth) and a page can hang its own renderer.
- The spec's nesting limit is now implemented: a container with four or more line-count container ancestors does no base pass or count, which caps the work at 16 layouts and closes that availability risk.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/line-count-queries`.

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
