# CSS Grid Decoration patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Pending

Couldn't run: no test results

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

### Memory safety: Not passed

384 tests ran as expected, 35 didn't: New failures: wpt_internal/grid-decoration/grid-decoration-areas.html, wpt_internal/grid-decoration/grid-decoration-syntax.html, wpt_internal/grid-decoration/grid-decoration-inset.html, wpt_internal/grid-decoration/grid-decoration-display.html, wpt_internal/grid-decoration/grid-decoration-fragmentation.html, wpt_internal/grid-decoration/edge-cases.html, wpt_internal/grid-decoration/grid-decoration-collapsed.html, wpt_internal/grid-decoration/grid-decoration-fragmentation-moved.html, wpt_internal/grid-decoration/grid-decoration-paint-groups.html, wpt_internal/grid-decoration/grid-decoration-gap-rules.html, wpt_internal/grid-decoration/grid-decoration-animation.html, wpt_internal/grid-decoration/grid-decoration-unaffected.html, wpt_internal/grid-decoration/grid-decoration-cssom.html, wpt_internal/grid-decoration/grid-decoration-paint-order.html, wpt_internal/grid-decoration/grid-decoration-boxes.html, wpt_internal/grid-decoration/grid-decoration-cascade.html, wpt_internal/grid-decoration/grid-decoration-repaint.html, wpt_internal/grid-decoration/grid-decoration-layout.html, wpt_internal/grid-decoration/grid-decoration-lanes.html, wpt_internal/grid-decoration/grid-decoration-subgrid.html, wpt_internal/grid-decoration/grid-decoration-scroll.html, wpt_internal/grid-decoration/grid-decoration-alignment.html, wpt_internal/grid-decoration/grid-decoration-writing-modes.html, wpt_internal/grid-decoration/grid-decoration-tracks.html, wpt_internal/grid-decoration/grid-decoration-paint-atomic.html, wpt_internal/grid-decoration/grid-decoration-matching.html, wpt_internal/grid-decoration/grid-decoration-once.html, wpt_internal/grid-decoration/grid-decoration-subpixel.html, wpt_internal/grid-decoration/grid-decoration-properties.html, wpt_internal/grid-decoration/grid-decoration-area-boxes.html, wpt_internal/grid-decoration/grid-decoration-paint-tracks.html, wpt_internal/grid-decoration/grid-decoration-clip.html, wpt_internal/grid-decoration/grid-decoration-ignored-properties.html, wpt_internal/grid-decoration/grid-decoration-paint-around.html, wpt_internal/grid-decoration/grid-decoration-hosts.html

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

421 tests: 382 passed, 2 skipped, 2 expected failures, 35 failed.

#### Didn't pass or didn't run

- `wpt_internal/grid-decoration/grid-decoration-cascade.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [30700:32672:1225/115837.254:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-layout.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [38012:34512:1225/115851.973:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4aca2b+516b]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-lanes.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02105398 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-subgrid.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [29484:3924:1225/115900.671:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-scroll.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [33860:38364:1225/115906.937:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-alignment.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [19140:32816:1225/115914.534:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-writing-modes.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [21068:4092:1225/115921.475:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-tracks.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [29388:38012:1225/115928.347:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-repaint.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [23280:28348:1225/115844.437:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-paint-atomic.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [27040:9784:1225/115935.282:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-once.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [27744:36704:1225/115950.469:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-subpixel.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [30776:40692:1225/115957.698:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-properties.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: &lt;empty&gt;
  STDERR: [27628:12740:1225/120005.116:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4aca2b+516b]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4a948a+1bca]
  STDERR: 	content_shell!blink::BoxPaintInvalidator::ComputeBackgroundInvalidation [0x7ff6e5c5fa2f+ef]
  STDERR: 	content_shell!blink::BoxPaintInvalidator::InvalidateBackground [0x7ff6e5c607d7+e7]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-area-boxes.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [19800:15504:1225/120014.797:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4acd89+54c9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-paint-tracks.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [42944:36980:1225/120021.636:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-clip.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000012BC02105620 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-ignored-properties.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [43072:38672:1225/120031.007:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4aca2b+516b]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-matching.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [15432:32024:1225/115942.643:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-paint-around.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [35092:33036:1225/120038.301:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-hosts.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [26156:15132:1225/120045.256:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-paint-order.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [13768:29872:1225/115823.423:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-areas.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [37284:28872:1225/115657.290:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4acd89+54c9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-syntax.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [41552:8892:1225/115704.946:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-inset.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [22472:17976:1225/115712.056:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4aca2b+516b]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-display.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [42200:33952:1225/115719.678:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4aca2b+516b]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-boxes.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [22320:30388:1225/115830.368:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/edge-cases.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [37444:35132:1225/115729.460:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-fragmentation.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02105350 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-fragmentation-moved.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EA402105350 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-paint-groups.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [26720:20736:1225/115747.861:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-gap-rules.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [37488:29104:1225/115754.567:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4a948a+1bca]
  STDERR: 	content_shell!blink::BoxPaintInvalidator::ComputeBackgroundInvalidation [0x7ff6e5c5fa2f+ef]
  STDERR: 	content_shell!blink::BoxPaintInvalidator::InvalidateBackground [0x7ff6e5c607d7+e7]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-animation.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [31948:17284:1225/115801.363:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac799+4ed9]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-unaffected.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [5764:15748:1225/115807.871:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-cssom.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [24956:8280:1225/115816.387:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-collapsed.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [32580:44028:1225/115738.956:FATAL:third_party\blink\renderer\core\style\computed_style.cc:2910] DCHECK failed: HasVisualOverflowingEffect(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff6dc7d79ea+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff6dc7fcb8b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff6dca0a2b3+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff6dca09da6+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6dca6b10c+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff6dca69f98+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::ComputedStyle::BoxDecorationOutsets [0x7ff6e49d29e5+155]
  STDERR: 	content_shell!cppgc::TraceTrait&lt;blink::HeapVectorBacking&lt;cppgc::internal::BasicMember&lt;blink::ComputedStyle const ,cppgc::internal::StrongMemberTag,cppgc::internal::DijkstraWriteBarrierPolicy,cppgc::internal::DisabledCheckingPolicy,cppgc::internal::CompressedPointer&gt;,bl [0x7ff6ed4b22fd+1ced]
  STDERR: 	content_shell!blink::GridDecorationPainter::UpdateDecorations [0x7ff6ed4ac626+4d66]</pre>

  </details>
- `external/wpt/css/css-grid/subgrid/subgrid-item-with-margin-left-auto.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402107B40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-grid/subgrid/independent-formatting-context-fieldset.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402113410 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/grid-decoration/grid-decoration-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-grid/subgrid/nested-grid-subgrid-resize.html`: **skipped**. Chromium's TestExpectations skips it: Subgrid side effects (`crbug.com/575916165 external/wpt/css/css-grid/subgrid/nested-grid-subgrid-resize.html [ Skip Timeout ]`)

<details markdown="1"><summary>382 passed</summary>

- `external/wpt/css/css-grid/subgrid/line-names-004.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-006.html`
- `external/wpt/css/css-grid/subgrid/scrollbar-gutter-002.html`
- `external/wpt/css/css-grid/subgrid/grid-template-invalid.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-006.html`
- `external/wpt/css/css-grid/subgrid/subgrid-paint-containment-change-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-subgrids-track-sizing-recursion-004.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-subgrids-track-sizing-recursion-003.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-locked-major-axis-overflowing-span-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-rows-locked-major-axis-overflowing-span-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgridded-axis-auto-repeater-001.html`
- `external/wpt/css/css-grid/subgrid/crashtests/contain-strict-nested-subgrid.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-subgrids-track-sizing-recursion-001.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-reflow-root.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-subgrids-track-sizing-recursion-002.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgridded-axis-auto-repeater-002.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-with-atuo-repeat-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-row-subgrids-intrinsic-sizing.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-auto-placed-overflowing-span-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/contain-strict-subgrid.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-rows-auto-placed-overflowing-span-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgridded-axis-auto-repeater-003.html`
- `external/wpt/css/css-grid/subgrid/alignment-in-subgridded-axes-002.html`
- `external/wpt/css/css-grid/subgrid/grid-template-computed-invalid-subgrid.html`
- `external/wpt/css/css-grid/subgrid/subgridded-axis-content-distribution-001.html`
- `external/wpt/css/css-grid/subgrid/scrollbar-gutter-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-017.html`
- `external/wpt/css/css-grid/subgrid/placement-invalidation-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-014.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-001.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-002.html`
- `external/wpt/css/css-grid/subgrid/contribution-size-flex-tracks-001.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-009.html`
- `external/wpt/css/css-grid/subgrid/line-names-002.html`
- `external/wpt/css/css-grid/subgrid/alignment-in-subgridded-axes-001.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-002.html`
- `external/wpt/css/css-grid/subgrid/line-names-006.html`
- `external/wpt/css/css-grid/subgrid/row-subgrid-intrinsic-size-transfer-002.html`
- `external/wpt/css/css-grid/subgrid/parent-repeat-auto-fit-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-011.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-008.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-007.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-007.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-009.html`
- `external/wpt/css/css-grid/subgrid/line-names-parent-auto-repeat-002.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-002.html`
- `external/wpt/css/css-grid/subgrid/line-names-015.html`
- `external/wpt/css/css-grid/subgrid/abs-pos-002.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-008.html`
- `external/wpt/css/css-grid/subgrid/subgrid-stretch.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-larger-001.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-010.html`
- `external/wpt/css/css-grid/subgrid/writing-directions-001.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-002.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-004.html`
- `external/wpt/css/css-grid/subgrid/sibling-nested-subgrids-overflow-hidden-contribution.html`
- `external/wpt/css/css-grid/subgrid/line-names-008.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-007.html`
- `external/wpt/css/css-grid/subgrid/line-names-013.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-smaller-001.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-012.html`
- `external/wpt/css/css-grid/subgrid/abs-pos-001.html`
- `external/wpt/css/css-grid/subgrid/dynamic-subgridded-item-height.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-011.html`
- `external/wpt/css/css-grid/subgrid/dynamic-min-content-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-parent-auto-repeat-001.html`
- `external/wpt/css/css-grid/subgrid/percentage-track-sizing.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-005.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-006.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-006.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-007.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-003.html`
- `external/wpt/css/css-grid/subgrid/independent-formatting-context.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-008.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-012.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-011.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-005.html`
- `external/wpt/css/css-grid/subgrid/subgrid-own-column-gap-does-not-inflate-intrinsic-width.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-010.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-012.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-002.html`
- `external/wpt/css/css-grid/subgrid/line-names-005.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-009.html`
- `external/wpt/css/css-grid/subgrid/auto-track-sizing-002.html`
- `external/wpt/css/css-grid/subgrid/auto-track-sizing-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-003.html`
- `external/wpt/css/css-grid/subgrid/row-subgrid-intrinsic-size-transfer-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-scroller-auto-height-padding.html`
- `external/wpt/css/css-grid/subgrid/overflow-hidden-does-not-prohibit-subgrid.html`
- `external/wpt/css/css-grid/subgrid/subgrid-item-aspect-ratio-001.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-006.html`
- `external/wpt/css/css-grid/subgrid/writing-directions-002.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-005.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-larger-002.html`
- `external/wpt/css/css-grid/subgrid/auto-track-sizing-003.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-003.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-013.html`
- `external/wpt/css/css-grid/subgrid/independent-tracks-from-parent-grid.html`
- `external/wpt/css/css-grid/subgrid/subgrid-no-items-on-edges-002.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-004.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-001.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-003.html`
- `external/wpt/css/css-grid/subgrid/subgrid-item-block-size-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-004.html`
- `external/wpt/css/css-grid/subgrid/row-subgrid-intrinsic-size-transfer-003.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-008.html`
- `external/wpt/css/css-grid/subgrid/sticky-subgrid-item.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-009.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-005.html`
- `external/wpt/css/css-grid/subgrid/dynamic-min-content-002.html`
- `external/wpt/css/css-grid/subgrid/subgrid-button.html`
- `external/wpt/css/css-grid/subgrid/line-names-003.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-016.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-004.html`
- `external/wpt/css/css-grid/subgrid/placement-implicit-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-001.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-004.html`
- `external/wpt/css/css-grid/subgrid/subgrid-no-items-on-edges-001.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-001.html`
- `external/wpt/css/css-grid/subgrid/writing-directions-003.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-013.html`
- `external/wpt/css/css-grid/subgrid/parent-repeat-auto-fit-002.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-003.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-011.html`
- `external/wpt/css/css-grid/subgrid/item-percentage-height-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-010.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-005.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-015.html`
- `external/wpt/css/css-grid/subgrid/auto-track-sizing-004.html`
- `external/wpt/css/css-grid/subgrid/grid-template-computed-nogrid.html`
- `external/wpt/css/css-grid/subgrid/line-names-012.html`
- `external/wpt/css/css-grid/subgrid/baseline-001.html`
- `external/wpt/css/css-grid/subgrid/placement-implicit-area-line-name-suffix.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-normal-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-007.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-010.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-018.html`
- `external/wpt/css/css-grid/subgrid/align-self-baseline-with-subgrid-mbp.html`
- `external/wpt/css/css-grid/subgrid/grid-template-valid.html`
- `external/wpt/css/css-grid/subgrid/dynamic-min-content-003.html`
- `external/wpt/css/css-grid/subgrid/line-names-014.html`
- `external/wpt/css/css-grid/placement/grid-placement-unknown-named-grid-line-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-named-grid-area-resolution-001.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-implicit-tracks-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-007.html`
- `external/wpt/css/css-grid/placement/grid-implicit-track-placement-001.html`
- `external/wpt/css/css-grid/placement/grid-auto-flow-dynamic-change-001.html`
- `external/wpt/css/css-grid/placement/grid-implicit-columns-for-items-locked-to-row-001.html`
- `external/wpt/css/css-grid/placement/grid-negative-line-placement-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-004.html`
- `external/wpt/css/css-grid/placement/grid-placement-unknown-named-area-001.html`
- `external/wpt/css/css-grid/placement/grid-layout-lines-shorthands.html`
- `external/wpt/css/css-grid/placement/grid-auto-flow-sparse-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-negative-position-resolution-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-005.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-definite-span-001.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-item-addition-001.html`
- `external/wpt/css/css-grid/placement/grid-layout-placement-shorthands.html`
- `external/wpt/css/css-grid/placement/grid-placement-named-lines-and-areas-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-invalid-double-span-001.html`
- `external/wpt/css/css-grid/placement/grid-layout-lines.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-fixed-row-column-001.html`
- `external/wpt/css/css-grid/placement/grid-template-areas-media-query-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-002.html`
- `external/wpt/css/css-grid/placement/grid-placement-dynamic-change-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-items-spanning-multiple-rows-002.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-item-removal-001.html`
- `external/wpt/css/css-grid/placement/grid-container-change-grid-tracks-recompute-child-positions-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-003.html`
- `external/wpt/css/css-grid/placement/grid-container-change-named-grid-recompute-child-positions-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-negative-integer-explicit-grid-001.html`
- `external/wpt/css/css-grid/placement/grid-layout-grid-span.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-009.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-automatic-span-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-008.html`
- `external/wpt/css/css-grid/placement/grid-auto-flow-resolution-001.html`
- `external/wpt/css/css-grid/placement/grid-template-areas-must-keep-named-columns-order-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-huge-negative-indexes-001.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-order-change-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-items-spanning-multiple-rows-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-006.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-034.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-031.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-016.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-062.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-044-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-064.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-054.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-024.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-065.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-051.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-repaint-on-item-span-change.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-repaint-on-child-resize.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-082.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-005.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-004.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-018-crash.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-003.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-026.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-027.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-038-crash.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-025.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-039.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-041.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-015.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-007.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-032.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-029.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-023.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-031.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-009.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-010.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-004.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-014.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-037.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-028.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-002.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-016.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-030.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-017.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-001.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-022.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-021.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-038.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-040.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-024.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-019-crash.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-overlap-join.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-008.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-011.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-005.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-020.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-012.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-006.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-036.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-013.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-033.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-019.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-036.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-visited-alpha-clamp.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-023.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-080.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-012.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-023.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-014.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-008.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-016.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-007.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-001.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-011.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-002.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-009.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-021.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-010.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-018.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-013.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-025.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-006.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-004.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-005.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-015.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-024.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-002.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-013.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-005.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-011.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-004.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-020.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-009.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-018.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-001.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-014.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-003.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-007.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-012.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-015.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-021.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-019.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-017.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-010.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-016.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-008.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-022.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-006.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-017.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-003.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-022.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-019.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-020.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-043-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-direction-inset.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-trailing-auto-fit.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-leading-spanner.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-017.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-090.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-028.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-076.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-037.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-048.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-018.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-014.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-059-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-032.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-047.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-075.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-063.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-multi-value-writing-mode.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-079.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-multi-value-direction.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-column-rule-between-spanning-items.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-001.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-057.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-040.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-039.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-middle-spanner.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-trailing-spanner.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-052.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-013.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-069.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-041-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-011.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-026.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-055.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-022.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-008.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-072.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-053.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-092.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-067.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-077.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-leading-auto-fit.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-029.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-010.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-042.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-046.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-021.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-070.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-049.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-058-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-writing-mode.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-020.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-009.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-038.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-066.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-081.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-045.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-071.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-002.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-all-auto-fit.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-050.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-012.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-073.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-027.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-middle-auto-fit.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-003.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-035.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-061.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-091.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-015.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-068.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-060-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-033.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-056.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-025.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-030.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-074.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-006.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-078.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-007.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-repaint-on-item-position-change.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `wpt_internal/grid-decoration/grid-decoration-numbers.html`
- `wpt_internal/grid-decoration/grid-decoration-parsing.html`
- `wpt_internal/grid-decoration/grid-decoration-changes.html`
- `wpt_internal/grid-decoration/grid-decoration-paint-contents.html`

</details>

### Regressions: Passed

All 380 tests ran as expected.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

381 tests: 378 passed, 1 skipped, 2 expected failures.

#### Didn't pass or didn't run

- `external/wpt/css/css-grid/subgrid/subgrid-item-with-margin-left-auto.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004D0C021077C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-grid/subgrid/independent-formatting-context-fieldset.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004D0C02103BC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-grid/subgrid/nested-grid-subgrid-resize.html`: **skipped**. Chromium's TestExpectations skips it: Subgrid side effects (`crbug.com/575916165 external/wpt/css/css-grid/subgrid/nested-grid-subgrid-resize.html [ Skip Timeout ]`)

<details markdown="1"><summary>378 passed</summary>

- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-rows-auto-placed-overflowing-span-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-subgrids-track-sizing-recursion-004.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-subgrids-track-sizing-recursion-001.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-auto-placed-overflowing-span-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-row-subgrids-intrinsic-sizing.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgridded-axis-auto-repeater-002.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-locked-major-axis-overflowing-span-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-subgrids-track-sizing-recursion-002.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgridded-axis-auto-repeater-003.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-reflow-root.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-with-atuo-repeat-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/nested-subgrids-track-sizing-recursion-003.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgrid-rows-locked-major-axis-overflowing-span-crash.html`
- `external/wpt/css/css-grid/subgrid/crashtests/subgridded-axis-auto-repeater-001.html`
- `external/wpt/css/css-grid/subgrid/crashtests/contain-strict-nested-subgrid.html`
- `external/wpt/css/css-grid/subgrid/crashtests/contain-strict-subgrid.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-larger-001.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-007.html`
- `external/wpt/css/css-grid/subgrid/auto-track-sizing-003.html`
- `external/wpt/css/css-grid/subgrid/auto-track-sizing-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-011.html`
- `external/wpt/css/css-grid/subgrid/dynamic-min-content-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-016.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-006.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-013.html`
- `external/wpt/css/css-grid/subgrid/item-percentage-height-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-009.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-011.html`
- `external/wpt/css/css-grid/subgrid/line-names-parent-auto-repeat-002.html`
- `external/wpt/css/css-grid/subgrid/placement-implicit-area-line-name-suffix.html`
- `external/wpt/css/css-grid/subgrid/baseline-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-013.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-012.html`
- `external/wpt/css/css-grid/subgrid/abs-pos-002.html`
- `external/wpt/css/css-grid/subgrid/row-subgrid-intrinsic-size-transfer-001.html`
- `external/wpt/css/css-grid/subgrid/auto-track-sizing-002.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-002.html`
- `external/wpt/css/css-grid/subgrid/scrollbar-gutter-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-012.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-009.html`
- `external/wpt/css/css-grid/subgrid/contribution-size-flex-tracks-001.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-012.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-005.html`
- `external/wpt/css/css-grid/subgrid/scrollbar-gutter-002.html`
- `external/wpt/css/css-grid/subgrid/line-names-015.html`
- `external/wpt/css/css-grid/subgrid/line-names-014.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-002.html`
- `external/wpt/css/css-grid/subgrid/subgrid-own-column-gap-does-not-inflate-intrinsic-width.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-009.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-003.html`
- `external/wpt/css/css-grid/subgrid/placement-implicit-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-005.html`
- `external/wpt/css/css-grid/subgrid/subgrid-no-items-on-edges-002.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-014.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-008.html`
- `external/wpt/css/css-grid/subgrid/independent-formatting-context.html`
- `external/wpt/css/css-grid/subgrid/subgrid-item-block-size-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-012.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-003.html`
- `external/wpt/css/css-grid/subgrid/subgrid-item-aspect-ratio-001.html`
- `external/wpt/css/css-grid/subgrid/row-subgrid-intrinsic-size-transfer-003.html`
- `external/wpt/css/css-grid/subgrid/line-names-009.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-005.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-002.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-004.html`
- `external/wpt/css/css-grid/subgrid/line-names-007.html`
- `external/wpt/css/css-grid/subgrid/parent-repeat-auto-fit-002.html`
- `external/wpt/css/css-grid/subgrid/line-names-parent-auto-repeat-001.html`
- `external/wpt/css/css-grid/subgrid/grid-template-invalid.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-008.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-004.html`
- `external/wpt/css/css-grid/subgrid/percentage-track-sizing.html`
- `external/wpt/css/css-grid/subgrid/independent-tracks-from-parent-grid.html`
- `external/wpt/css/css-grid/subgrid/abs-pos-001.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-larger-002.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-011.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-007.html`
- `external/wpt/css/css-grid/subgrid/auto-track-sizing-004.html`
- `external/wpt/css/css-grid/subgrid/grid-template-computed-nogrid.html`
- `external/wpt/css/css-grid/subgrid/dynamic-min-content-003.html`
- `external/wpt/css/css-grid/subgrid/writing-directions-003.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-004.html`
- `external/wpt/css/css-grid/subgrid/sticky-subgrid-item.html`
- `external/wpt/css/css-grid/subgrid/line-names-013.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-002.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-007.html`
- `external/wpt/css/css-grid/subgrid/subgrid-scroller-auto-height-padding.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-005.html`
- `external/wpt/css/css-grid/subgrid/overflow-hidden-does-not-prohibit-subgrid.html`
- `external/wpt/css/css-grid/subgrid/grid-template-computed-invalid-subgrid.html`
- `external/wpt/css/css-grid/subgrid/dynamic-min-content-002.html`
- `external/wpt/css/css-grid/subgrid/subgrid-stretch.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-008.html`
- `external/wpt/css/css-grid/subgrid/writing-directions-001.html`
- `external/wpt/css/css-grid/subgrid/dynamic-subgridded-item-height.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-018.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-001.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-006.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-006.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-017.html`
- `external/wpt/css/css-grid/subgrid/subgrid-button.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-001.html`
- `external/wpt/css/css-grid/subgrid/line-names-003.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-005.html`
- `external/wpt/css/css-grid/subgrid/line-names-006.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-normal-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-007.html`
- `external/wpt/css/css-grid/subgrid/grid-template-valid.html`
- `external/wpt/css/css-grid/subgrid/subgrid-paint-containment-change-crash.html`
- `external/wpt/css/css-grid/subgrid/alignment-in-subgridded-axes-002.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-010.html`
- `external/wpt/css/css-grid/subgrid/sibling-nested-subgrids-overflow-hidden-contribution.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-005.html`
- `external/wpt/css/css-grid/subgrid/parent-repeat-auto-fit-001.html`
- `external/wpt/css/css-grid/subgrid/row-subgrid-intrinsic-size-transfer-002.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-003.html`
- `external/wpt/css/css-grid/subgrid/line-names-010.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-002.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-006.html`
- `external/wpt/css/css-grid/subgrid/repeat-auto-fill-002.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-003.html`
- `external/wpt/css/css-grid/subgrid/line-names-001.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-010.html`
- `external/wpt/css/css-grid/subgrid/subgrid-no-items-on-edges-001.html`
- `external/wpt/css/css-grid/subgrid/subgridded-axis-content-distribution-001.html`
- `external/wpt/css/css-grid/subgrid/align-self-baseline-with-subgrid-mbp.html`
- `external/wpt/css/css-grid/subgrid/alignment-in-subgridded-axes-001.html`
- `external/wpt/css/css-grid/subgrid/orthogonal-writing-mode-004.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-004.html`
- `external/wpt/css/css-grid/subgrid/placement-invalidation-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-011.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-003.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-010.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-001.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-006.html`
- `external/wpt/css/css-grid/subgrid/writing-directions-002.html`
- `external/wpt/css/css-grid/subgrid/subgrid-baseline-015.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-smaller-001.html`
- `external/wpt/css/css-grid/subgrid/standalone-axis-size-008.html`
- `external/wpt/css/css-grid/subgrid/grid-gap-008.html`
- `external/wpt/css/css-grid/subgrid/line-names-004.html`
- `external/wpt/css/css-grid/placement/grid-implicit-track-placement-001.html`
- `external/wpt/css/css-grid/placement/grid-auto-flow-dynamic-change-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-003.html`
- `external/wpt/css/css-grid/placement/grid-placement-unknown-named-area-001.html`
- `external/wpt/css/css-grid/placement/grid-container-change-grid-tracks-recompute-child-positions-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-huge-negative-indexes-001.html`
- `external/wpt/css/css-grid/placement/grid-layout-lines-shorthands.html`
- `external/wpt/css/css-grid/placement/grid-auto-flow-resolution-001.html`
- `external/wpt/css/css-grid/placement/grid-implicit-columns-for-items-locked-to-row-001.html`
- `external/wpt/css/css-grid/placement/grid-template-areas-must-keep-named-columns-order-001.html`
- `external/wpt/css/css-grid/placement/grid-layout-grid-span.html`
- `external/wpt/css/css-grid/placement/grid-placement-named-grid-area-resolution-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-007.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-automatic-span-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-negative-position-resolution-001.html`
- `external/wpt/css/css-grid/placement/grid-container-change-named-grid-recompute-child-positions-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-006.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-005.html`
- `external/wpt/css/css-grid/placement/grid-placement-invalid-double-span-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-004.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-definite-span-001.html`
- `external/wpt/css/css-grid/placement/grid-layout-placement-shorthands.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-items-spanning-multiple-rows-002.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-item-addition-001.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-implicit-tracks-001.html`
- `external/wpt/css/css-grid/placement/grid-negative-line-placement-001.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-item-removal-001.html`
- `external/wpt/css/css-grid/placement/grid-layout-lines.html`
- `external/wpt/css/css-grid/placement/grid-placement-negative-integer-explicit-grid-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-items-spanning-multiple-rows-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-named-lines-and-areas-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-002.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-order-change-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-unknown-named-grid-line-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-dynamic-change-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-009.html`
- `external/wpt/css/css-grid/placement/grid-template-areas-media-query-001.html`
- `external/wpt/css/css-grid/placement/grid-placement-using-named-grid-lines-008.html`
- `external/wpt/css/css-grid/placement/grid-auto-placement-fixed-row-column-001.html`
- `external/wpt/css/css-grid/placement/grid-auto-flow-sparse-001.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-024.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-056.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-013.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-039.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-008.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-010.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-020.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-022.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-040.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-038-crash.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-029.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-026.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-013.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-036.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-030.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-038.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-041.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-028.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-027.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-015.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-019-crash.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-024.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-016.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-007.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-004.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-018-crash.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-overlap-join.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-032.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-011.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-001.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-014.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-002.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-017.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-031.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-005.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-021.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-006.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-009.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-012.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-037.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-003.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-023.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-033.html`
- `external/wpt/css/css-gaps/grid/fragmentation/grid-gap-decorations-fragmentation-025.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-repaint-on-item-span-change.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-006.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-061.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-073.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-001.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-013.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-010.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-012.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-015.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-007.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-006.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-014.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-008.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-002.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-005.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-018.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-022.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-020.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-019.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-011.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-009.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-016.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-021.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-017.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-004.html`
- `external/wpt/css/css-gaps/grid/subgrid/fragmentation/subgrid-gap-decorations-fragmentation-003.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-012.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-003.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-002.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-001.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-018.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-009.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-022.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-011.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-021.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-014.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-006.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-016.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-010.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-025.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-023.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-024.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-008.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-007.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-015.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-017.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-019.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-004.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-005.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-013.html`
- `external/wpt/css/css-gaps/grid/subgrid/subgrid-gap-decorations-020.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-046.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-092.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-008.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-leading-spanner.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-direction-inset.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-007.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-012.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-017.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-058-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-repaint-on-child-resize.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-069.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-019.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-003.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-026.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-001.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-082.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-021.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-042.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-034.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-077.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-writing-mode.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-078.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-multi-value-writing-mode.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-multi-value-direction.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-trailing-auto-fit.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-062.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-036.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-091.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-035.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-041-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-031.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-065.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-014.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-074.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-050.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-075.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-middle-auto-fit.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-070.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-048.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-071.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-027.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-016.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-049.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-063.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-028.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-middle-spanner.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-043-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-column-rule-between-spanning-items.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-045.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-054.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-037.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-023.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-033.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-018.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-064.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-all-auto-fit.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-044-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-059-crash.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-057.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-trailing-spanner.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-022.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-066.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-011.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-repaint-on-item-position-change.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-010.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-002.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-068.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-076.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-040.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-052.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-004.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-005.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-051.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-020.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-080.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-081.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-032.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-053.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-072.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-collapsed-leading-auto-fit.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-029.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-030.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-038.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-visited-alpha-clamp.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-009.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-067.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-055.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-039.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-047.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-090.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-079.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-025.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-015.html`
- `external/wpt/css/css-gaps/grid/grid-gap-decorations-060-crash.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`

</details>

### Security review: Passed

- Renderer only, with no IPC or new script entry points.
- Selector arguments are parsed from tokens into a short ASCII encoding and decoded with bounds-checked splitting and strict integer parsing, and all track, cell and area indexes are range-checked.
- Independent review: ok after a redesign.
- Decoration styles are now resolved after layout, during pre-paint and getComputedStyle(), into a weak-keyed side table that paint only reads; no images are loaded and no animations started.
- Work per grid is capped at 1000 tracks per axis, 10000 cells and 1000 areas.
- The patch also widens ComputedStyle's StyleType field to 7 bits, because the stacked patches together add more PseudoIds than 6 bits hold.

Ran 2026-12-25 20:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/grid-decoration`.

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
