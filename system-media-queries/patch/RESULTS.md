# System media queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 846/846 proposal tests; web_tests: 62 tests ran as expected, 1 didn't:

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/system-media-queries`.

Ran 2027-01-01 23:01 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 1.2 minutes.

142 tests: 123 passed, 19 skipped.

### Didn't pass or didn't run

- `wpt_internal/system-media-queries/keyboard/virtual-keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/window-focus/window-focus-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-battery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-sharing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-private-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/network-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>123 passed</summary>

- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-contexts.html` (30/30 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-frames.html` (11/11 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-policy-header.html` (3/3 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-policy.html` (2/2 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-protected-paint.html` (1/1 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-protected.html` (13/13 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences-syntax.html` (6/6 subtests)
- `system-media-queries/accessibility-preferences/tests/accessibility-preferences.html` (74/74 subtests)
- `system-media-queries/form-factor/tests/form-factor-contexts.html` (6/6 subtests)
- `system-media-queries/form-factor/tests/form-factor-frames.https.html` (14/14 subtests)
- `system-media-queries/form-factor/tests/form-factor-hint.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-insecure-context.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header-delegates.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header-self.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-policy-header.https.html` (2/2 subtests)
- `system-media-queries/form-factor/tests/form-factor-syntax.html` (16/16 subtests)
- `system-media-queries/form-factor/tests/form-factor.https.html` (24/24 subtests)
- `system-media-queries/keyboard/tests/keyboard-computer.html` (6/6 subtests)
- `system-media-queries/keyboard/tests/keyboard-contexts.html` (12/12 subtests)
- `system-media-queries/keyboard/tests/keyboard-frames.html` (15/15 subtests)
- `system-media-queries/keyboard/tests/keyboard-policy-header.html` (3/3 subtests)
- `system-media-queries/keyboard/tests/keyboard-policy.html` (5/5 subtests)
- `system-media-queries/keyboard/tests/keyboard-syntax.html` (12/12 subtests)
- `system-media-queries/keyboard/tests/keyboard.html` (31/31 subtests)
- `system-media-queries/network/tests/network-contexts.html` (13/13 subtests)
- `system-media-queries/network/tests/network-frames.html` (10/10 subtests)
- `system-media-queries/network/tests/network-syntax.html` (12/12 subtests)
- `system-media-queries/network/tests/network.html` (30/30 subtests)
- `system-media-queries/platform/tests/platform-contexts.html` (6/6 subtests)
- `system-media-queries/platform/tests/platform-frames.https.html` (7/7 subtests)
- `system-media-queries/platform/tests/platform-insecure-context.html` (2/2 subtests)
- `system-media-queries/platform/tests/platform-syntax.html` (15/15 subtests)
- `system-media-queries/platform/tests/platform.https.html` (22/22 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-contexts.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-frames.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power-syntax.html` (6/6 subtests)
- `system-media-queries/power-saver/tests/prefers-reduced-power.html` (15/15 subtests)
- `system-media-queries/privacy-protections/tests/protected-evaluation-capture.https.html` (19/19 subtests)
- `system-media-queries/privacy-protections/tests/protected-evaluation-painted.https.html` (120/120 subtests)
- `system-media-queries/privacy-protections/tests/protected-evaluation.html` (18/18 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-contexts.html` (5/5 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-emulated-locale.html` (23/23 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-locale.html` (11/11 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences-syntax.html` (15/15 subtests)
- `system-media-queries/regional-preferences/tests/regional-preferences.html` (66/66 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-contexts.html` (7/7 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-display-media.https.html` (1/1 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-frames.html` (9/9 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-painted.https.html` (8/8 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-screenshot.html` (1/1 subtests)
- `system-media-queries/screen-capture/tests/screen-capture-syntax.html` (9/9 subtests)
- `system-media-queries/screen-capture/tests/screen-capture.html` (18/18 subtests)
- `system-media-queries/window-focus/tests/window-focus-changes.html` (5/5 subtests)
- `system-media-queries/window-focus/tests/window-focus-contexts.html` (5/5 subtests)
- `system-media-queries/window-focus/tests/window-focus-frames.html` (18/18 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header-delegates.html` (3/3 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header-self.html` (2/2 subtests)
- `system-media-queries/window-focus/tests/window-focus-policy-header.html` (4/4 subtests)
- `system-media-queries/window-focus/tests/window-focus-syntax.html` (15/15 subtests)
- `system-media-queries/window-focus/tests/window-focus-windows.html` (2/2 subtests)
- `system-media-queries/window-focus/tests/window-focus.html` (18/18 subtests)
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`
- `wpt_internal/system-media-queries/keyboard/keyboard.html`
- `wpt_internal/system-media-queries/network/network-frames.html`
- `wpt_internal/system-media-queries/network/network-syntax.html`
- `wpt_internal/system-media-queries/network/network-contexts.html`
- `wpt_internal/system-media-queries/network/network.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected-paint.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-screenshot.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`
- `wpt_internal/system-media-queries/platform/platform-syntax.html`
- `wpt_internal/system-media-queries/platform/platform-contexts.html`
- `wpt_internal/system-media-queries/platform/platform.https.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`
- `wpt_internal/system-media-queries/window-focus/window-focus.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`
- `wpt_internal/system-media-queries/privacy-protections/painted-paint-servers.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`
- `wpt_internal/system-media-queries/edge-cases.html`

</details>

## Memory safety

**Not passed**: 2583 tests ran as expected, 115 didn't: 95 of them also fail without the feature. New failures: external/wpt/mediacapture-streams/MediaStreamTrack-transfer-to-shared-and-service-workers.https.html, external/wpt/intersection-observer/cross-origin-tall-iframe-rendering.sub.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-02 10:21 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), on Windows.

Passed on Linux. Still counts until it passes on Windows.

2794 tests: 2497 passed, 96 skipped, 18 unexpected pass, 86 expected failures, 95 known failures, 2 failed.

### Didn't pass or didn't run

- `external/wpt/intersection-observer/cross-origin-tall-iframe-rendering.sub.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210AE18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-to-shared-and-service-workers.https.html`: **failed** (CRASH PASS). Crashed or leaked memory on one attempt (CRASH PASS). A retry that passes doesn't clear that.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: #CRASHED - renderer
  STDERR: #EOF
  STDERR: [54820:28568:0102/005542.325:WARNING:components\discardable_memory\service\discardable_shared_memory_manager.cc:466] Some MojoDiscardableSharedMemoryManagerImpls are still alive. They will be leaked.</pre>

  </details>
- `svg/custom/text-rotated-gradient.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02107BD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event after focusing different site iframe
  +  assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  +[FAIL] Check focus event after focusing same site iframe
  +  assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
  +  assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210F630 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [28116:42260:0102/005203.043:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [28116:42260:0102/005203.043:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007EF40210D108 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210B650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021074B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check trailing events
  +  assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Tests for all frames are in same origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for middle frame and inner frame are in same origin and outer frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for outer frame and middle frame are in same origin and inner frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for outer frame and inner frame are in same origin and middle frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for all frames are in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check trailing events
  +  assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/svg/painting/svg-with-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02112BA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/reftests/text-shadow-01.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event after same site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +[FAIL] Check focus event after different site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +[FAIL] Check focus event after innermost different site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:middlelog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003d.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210B530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003g.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210F710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/font-face-cascade-order.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC021036F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02103710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402112C28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107788 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107590 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210AC18 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-path.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402108498 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210CF10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107DB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003f.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107500 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210B0F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402113230 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/mediacapture-streams/GUM-permissions-query.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] camera is granted after getUserMedia, according to permissions.query()
  +  assert_equals: initial camera state is prompt expected &quot;prompt&quot; but got &quot;denied&quot;
  +[FAIL] microphone is granted after getUserMedia, according to permissions.query()
  +  assert_equals: initial microphone state is prompt expected &quot;prompt&quot; but got &quot;denied&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-001-cross-origin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Scroll such that target is just out of view, target is not visible
  -  assert_false: expected false got true
  +[FAIL] Target is initially visible
  +  assert_true: expected true got false</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402109C18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210B4A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003e.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210B4A0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/inline-svg-in-xhtml.xml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210C0A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `svg/custom/percentage-of-html-parent.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84021036F8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/embedding-external-svgs.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210FD90 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/hit-test-path.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402105958 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/stroke-fallback.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103668 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/gradient-cycle-detection.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02103620 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-text.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021071A0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-whitespace-handling.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02103AF8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/svg-fonts-in-html.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210B8B0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/no-inherited-dashed-stroke.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402110BF8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/svg-float-border-padding.xml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC021071B8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pattern-deep-referencing.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02103860 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-mask.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107D18 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-match-highlight.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02112C78 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/fill-fallback.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02103668 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/gradient-deep-referencing.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC021038F0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-transform.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02114650 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-gradient.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02112EB8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/image-parent-translation.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107518 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/stroke-width-large.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210E758 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/hit-test-path-stroke.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402112780 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/marker-default-width-height.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402103948 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-symbol.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210B780 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/image-with-transform-clip-filter.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210AB18 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-rect.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210B408 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pattern-incorrect-tiling.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402103590 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-filter.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02112798 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-text.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02107328 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-pattern.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02110558 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-clip.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402112488 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-use.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210F2A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003c.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021133E0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-x-dy-lists.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402116B58 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-image.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02111438 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/svg-fonts-word-spacing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210FFA0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-g-containing-use.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210F9C0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pattern-cycle-detection.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02107140 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/invalid-fill-hex.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210EC60 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/invalid-stroke-hex.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-clippath.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02111B40 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-filter.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103548 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/marker-orient-auto.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8402113CF8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/image-rescale-scroll.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103868 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-text-css-transform.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021160B0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/getsvgdocument.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021072D0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-image-css-transform.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02109960 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-g.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103968 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-linking.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E940210B0A8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/zoomed-background-alignment.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021035A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004e.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210F098 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/media/mq-color-gamut-picture.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot set properties of null (setting &#39;innerHTML&#39;)</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210FC18 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021076F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/iframe-activeelement-after-focusing-out-iframes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check iframe activeElement after focusing out different site iframe
  +  assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  +[FAIL] Check iframe activeElement after focusing out same site iframe
  +  assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107B30 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/reftests/marker-path-023.svg`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC0210F030 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107E40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/marker-006.svg`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02107C38 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/marker-005.svg`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02105678 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402113A08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/reftests/display-none-mask.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT CRASH PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02104AC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-padding.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021101F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-string-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4021078A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC40210F908 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/pservers/reftests/pattern-opacity-01.svg`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402107320 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/lch-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02107428 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/mediaqueries/at-custom-media-basic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210F088 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/intersection-observer/same-origin-grand-child-iframe.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] rootBounds in a same-origin iframe in the case where there is a cross-origin iframe in between the top document and the same origin iframe
  +  assert_equals: expected 800 but got 300
  +Harness: the test ran to completion.</pre>

  </details>
- `svg/custom/svg-root-with-opacity.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402103B48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/intersection-observer/scroll-margin-propagation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Scroll margin is applied to iframe 2, because it&#39;s same-origin-domain with iframe 3
  +  assert_true: Target is fully visible and intersecting expected true got false
  +[FAIL] Scroll margin is not applied to iframe 1, because it&#39;s cross-origin-domain with iframe 3
  +  assert_true: Target is fully visible expected true got false
  +[FAIL] Scroll margin is not applied to top page, because scroll margin doesn&#39;t propagate past cross-origin-domain iframe 1
  +  assert_true: Target is fully visible expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/intersection-observer/transformed-iframe-003-cross-origin.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Target is not visible as it&#39;s rotated perpendicularly to viewport
  -  assert_false: expected false got true</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-004-cross-origin.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Target is not visible as it&#39;s rotated perpendicularly to viewport
  -  assert_false: expected false got true</pre>

  </details>
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-srcObject.https.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [41504:43404:0102/012331.671:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [41504:43404:0102/012331.671:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID</pre>

  </details>
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-per-origin-ids.sub.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] enumerateDevices has stable deviceIds across same-origin iframe
  +  assert_true: deviceIds stay the same when loaded in same origin expected true got false
  +[FAIL] enumerateDevices rotates deviceId after clearing site data
  +  assert_false: deviceIds are not kept after clearing site data expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/mediaqueries/mq-non-matching-lazy-load.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Ensure browser renders the page without waiting for non matching @import style
  +  assert_less_than: expected a number less than 1000 but got 1013.5
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/css/css-color/hsl-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107970 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/oklch-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C021037E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/border-color-currentcolor.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02112CD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/lch-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02107350 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/at-color-profile-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210B2F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/css/css-color/hsl-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC0210EF78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/currentcolor-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EEC02103A28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/oklch-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC0210F0E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/color-layers-no-blend-mode.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC4020F2BB8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/intersection-observer/cross-origin-iframe.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] topDocument.scrollingElement.scrollTop = 200
  +  assert_equals: expected 1 but got 0
  +[FAIL] iframeDocument.scrollingElement.scrollTop = 250
  +  assert_equals: expected 2 but got 3
  +[FAIL] topDocument.scrollingElement.scrollTop = 100
  +  assert_equals: expected 3 but got 0
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402107500 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-marked-text-gap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210F440 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103680 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02112DF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210C6E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210F3B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402112C90 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [8244:11284:0102/005323.816:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [8244:11284:0102/005323.816:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 00007EAC02105450 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210FEE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-underline-position-auto-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210FB20 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021079C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210D198 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402107AA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210F7A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-3.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402114088 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021077D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210B800 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402113E48 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001z.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402113FB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-shape-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402109508 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004f.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021072C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02103EE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107BC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-filled-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02111718 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02113308 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004g.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC021037A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210B530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02103998 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC021131A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210F4C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210F248 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402107350 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-open-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC021150D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210EEE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210B4A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210BDE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC0210F488 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02114780 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC02107668 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-2.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004d.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/svg/painting/reftests/marker-path-022.svg`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-016.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-ruby-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-007.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-010.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-021.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-color-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-012.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004c.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-decoration-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-offset-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-074-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-014.xht`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/css/css-text-decor/text-decoration-line-014.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-line-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-thickness-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-073-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-075-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-071-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-072-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-076-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/intersection-observer/clip-path-animation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/mediacapture-streams/MediaStreamTrack-iframe-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-iframe-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/GUM-echoCancellation-all.https.html`: **skipped**. Chromium's NeverFixTests skips it: EchoCancellation mode "all" is not supported on Linux (`[ Linux ] external/wpt/mediacapture-streams/GUM-echoCancellation-all.https.html [ Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-end-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-video.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-transfer-video.https.html [ Failure Skip ]`)
- `external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-2-c.xht`: **skipped**. Chromium's NeverFixTests skips it: so these may also be incorrect tests, but probably some real issues too. (`external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-2-c.xht [ Skip ]`)
- `external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-1-c.xht`: **skipped**. Chromium's NeverFixTests skips it: so these may also be incorrect tests, but probably some real issues too. (`external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-1-c.xht [ Skip ]`)
- `external/wpt/css/css-cascade/important-transition-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/mediaqueries/viewport-script-dynamic.html`: **skipped**. Chromium's NeverFixTests skips it: Tests that require support for `<meta name="viewport">` (`crbug.com/1343368 external/wpt/css/mediaqueries/viewport-script-dynamic.html [ Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-iframe-audio-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-iframe-audio-transfer.https.html [ Failure Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-line-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-battery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: **skipped**. Couldn't be checked in Chrome here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/window-focus/window-focus-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/virtual-keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/keyboard/keyboard-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/network-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-private-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-sharing-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>2497 passed</summary>

- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-zero.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-019.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-018.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-non-inherit.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-009.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cf.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-004.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-005.html`
- `external/wpt/css/css-text-decor/text-emphasis-unrepresentable-characters.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004.html`
- `external/wpt/css/css-text-decor/text-decoration-underline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-overline.html`
- `external/wpt/css/css-text-decor/animations/text-underline-offset-interpolation.html`
- `external/wpt/css/css-text-decor/animations/text-decoration-thickness-interpolation.html`
- `external/wpt/css/css-text-decor/animations/discrete-no-interpolation.html`
- `external/wpt/css/css-text-decor/text-underline-offset-invalid.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline-vertical.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-animation-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-layer-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-child-display-none-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/pseudo-element-text-decoration-under-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-empty-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-multi-crash.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005c.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-025.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-005.html`
- `external/wpt/css/css-text-decor/decorating-box/text-decoration-decorating-box-thickness-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-one-value.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-002.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-001.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-double.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-wavy.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-dashed.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-thickness.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-solid.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-inset-invalidation.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-005.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-010.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002a.html`
- `external/wpt/css/css-text-decor/text-decoration-overline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-017.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-004.html`
- `external/wpt/css/css-text-decor/text-decoration-line-through-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/ruby-text-decoration-01.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-recalc.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-shorthand.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed-vertical-lr.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-multiline.html`
- `external/wpt/css/css-text-decor/text-underline-offset-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006c.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-022.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single2.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-propagated.html`
- `external/wpt/css/css-text-decor/text-decoration-line-010.xht`
- `external/wpt/css/css-text-decor/text-shadow/padding-decoration.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke-dasharray.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-near-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/textindent.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-1.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/quirks-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/lineoverflow.html`
- `external/wpt/css/css-text-decor/text-shadow/basic.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur-2.html`
- `external/wpt/css/css-text-decor/text-shadow/blur.html`
- `external/wpt/css/css-text-decor/text-shadow/decorations-multiple-zorder.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-2.html`
- `external/wpt/css/css-text-decor/text-shadow/multiple-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/text-shadow-emoji-transparent.html`
- `external/wpt/css/css-text-decor/text-shadow/currentcolor.html`
- `external/wpt/css/css-text-decor/text-shadow/color-inherit.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-negcoord.html`
- `external/wpt/css/css-text-decor/text-shadow/color-parserorder.html`
- `external/wpt/css/css-text-decor/text-shadow/dynamic-blur.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-none.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-computed.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-invalid.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-026.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-01.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-grow.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-007.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001b.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016a.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-011.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-024.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-001-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-style-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-bidi-seam.html`
- `external/wpt/css/css-text-decor/text-decoration-color-selection-pseudo-01.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006f.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-ink-skip-dilation.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cc.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-021.html`
- `external/wpt/css/css-text-decor/text-decoration-line-grammar-error-color-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-1.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-underline-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-orthogonal-block-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006e.html`
- `external/wpt/css/css-text-decor/text-underline-offset-percentage.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-wavy-phase-across-elements-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012a.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-007.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-equivalence.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-computed.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005d.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-020.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-not-inherited.html`
- `external/wpt/css/css-text-decor/text-underline-offset-initial.html`
- `external/wpt/css/css-text-decor/text-underline-offset-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-028.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-003.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-dynamic-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002c.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents.html`
- `external/wpt/css/css-text-decor/text-decoration-line.html`
- `external/wpt/css/css-text-decor/text-underline-offset-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006d.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005e.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-004.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal2.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-percent-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-006.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-002.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-003.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-color-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-none-001.xht`
- `external/wpt/css/css-text-decor/text-underline-offset-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-012.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-zero-sized-font.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-04.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zl.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical.html`
- `external/wpt/css/css-text-decor/text-underline-offset-decorating-element.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-008.html`
- `external/wpt/css/css-text-decor/text-underline-position-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-015.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-001.html`
- `external/wpt/css/css-text-decor/inheritance.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006a.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-006.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zs.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001a.html`
- `external/wpt/css/css-text-decor/text-underline-position-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zp.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice-multiline.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-012.xht`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-002.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-004.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-014.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-auto.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005g.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005f.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-default-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004a.html`
- `external/wpt/css/css-text-decor/line-through-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-001.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-027.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-023.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical-ja.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-03.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-trims-underline.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-030.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-shadow.html`
- `external/wpt/css/css-text-decor/text-underline-offset-zero-position.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-002.html`
- `external/wpt/css/css-text-decor/text-underline-offset-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-clone.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-013.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-009.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-scroll-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-incremental.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-line-through.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006g.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-atomic-inline-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-029.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002b.html`
- `external/wpt/css/css-text-decor/text-underline-offset-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-propagated-ink-overflow.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cn.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-004.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003b.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-05.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-002.html`
- `external/wpt/css/css-text-decor/text-decoration-lines-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-011.xht`
- `external/wpt/css/css-text-decor/text-decoration-line-013.xht`
- `external/wpt/css/css-text-decor/text-decoration-subelements-003.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-008.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-initial.html`
- `external/wpt/css/css-text-decor/text-combine-emphasis.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-scroll-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-016.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-001.html`
- `external/wpt/css/css-text-decor/text-underline-position-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-fixed.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-layer.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-repaint.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005a.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-min-val.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-02.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001c.html`
- `external/wpt/css/css-text-decor/text-decoration-style-multiple.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-002.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-005.html`
- `external/wpt/css/mediaqueries/negation-001.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-001.html`
- `external/wpt/css/mediaqueries/mq-gamut-001.html`
- `external/wpt/css/mediaqueries/relative-units-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-004.html`
- `external/wpt/css/mediaqueries/match-media-parsing.html`
- `external/wpt/css/mediaqueries/prefers-bold-text.html`
- `external/wpt/css/mediaqueries/scripting-print-script.html`
- `external/wpt/css/mediaqueries/mq-gamut-005.html`
- `external/wpt/css/mediaqueries/resizable.tentative.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-001.html`
- `external/wpt/css/mediaqueries/display-state.tentative.html`
- `external/wpt/css/mediaqueries/scripting-print-noscript.html`
- `external/wpt/css/mediaqueries/prefers-reduced-transparency.html`
- `external/wpt/css/mediaqueries/mq-negative-range-001.html`
- `external/wpt/css/mediaqueries/nested-media-queries.html`
- `external/wpt/css/mediaqueries/test_media_queries.html`
- `external/wpt/css/mediaqueries/style-media-attribute-change-in-iframe.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-004.html`
- `external/wpt/css/mediaqueries/preferences-contrast.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-negative-range-002.html`
- `external/wpt/css/mediaqueries/mq-dynamic-empty-children.html`
- `external/wpt/css/mediaqueries/update-media-feature.html`
- `external/wpt/css/mediaqueries/mq-deprecated-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/mq-calc-resolution.html`
- `external/wpt/css/mediaqueries/relative-units-004.html`
- `external/wpt/css/mediaqueries/preferences-reducedTransparency.tentative.https.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-dark.html`
- `external/wpt/css/mediaqueries/mq-gamut-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-005.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image.html`
- `external/wpt/css/mediaqueries/relative-units-002.html`
- `external/wpt/css/mediaqueries/duplicate-media-stylesheet-crash.html`
- `external/wpt/css/mediaqueries/negation-002.html`
- `external/wpt/css/mediaqueries/navigation-controls.tentative.html`
- `external/wpt/css/mediaqueries/display-mode.tentative.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/mq-gamut-003.html`
- `external/wpt/css/mediaqueries/mq-calc-001.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-002.html`
- `external/wpt/css/mediaqueries/prefers-reduced-motion.html`
- `external/wpt/css/mediaqueries/relative-units-005.html`
- `external/wpt/css/mediaqueries/aspect-ratio-001.html`
- `external/wpt/css/mediaqueries/mq-calc-004.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-003.html`
- `external/wpt/css/mediaqueries/forced-colors.html`
- `external/wpt/css/mediaqueries/mq-range-001.html`
- `external/wpt/css/mediaqueries/at-custom-media-cssom.html`
- `external/wpt/css/mediaqueries/min-width-001.xht`
- `external/wpt/css/mediaqueries/aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/dynamic-range.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-006.html`
- `external/wpt/css/mediaqueries/preferences-reducedData.tentative.https.html`
- `external/wpt/css/mediaqueries/preferences-reducedMotion.tentative.https.html`
- `external/wpt/css/mediaqueries/relative-units-003.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/mq-calc-007.html`
- `external/wpt/css/mediaqueries/mq-case-insensitive-001.html`
- `external/wpt/css/mediaqueries/aspect-ratio-serialization.html`
- `external/wpt/css/mediaqueries/mq-calc-003.html`
- `external/wpt/css/mediaqueries/mq-calc-005.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-002.html`
- `external/wpt/css/mediaqueries/mq-calc-002.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-as-image.html`
- `external/wpt/css/mediaqueries/display-mode.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-003.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-light.html`
- `external/wpt/css/mediaqueries/aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/min-width-tables-001.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-002.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-005.html`
- `external/wpt/css/mediaqueries/overflow-media-features.html`
- `external/wpt/css/mediaqueries/prefers-contrast.html`
- `external/wpt/css/mediaqueries/media-query-matches-in-iframe.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme.html`
- `external/wpt/css/mediaqueries/mq-calc-006.html`
- `external/wpt/css/mediaqueries/mq-calc-008.html`
- `external/wpt/css/mediaqueries/mq-gamut-004.html`
- `external/wpt/css/mediaqueries/scripting.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-006.html`
- `external/wpt/css/mediaqueries/mq-unknown-feature-custom-property.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-005.html`
- `external/wpt/css/mediaqueries/inverted-colors.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-001.html`
- `external/wpt/css/mediaqueries/mq-escaped-serialization.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/at-custom-media-parsing.html`
- `external/wpt/css/mediaqueries/preferences-colorScheme.tentative.https.html`
- `external/wpt/css/mediaqueries/aspect-ratio-calc-negative.html`
- `external/wpt/css/mediaqueries/prefers-reduced-data.html`
- `external/wpt/css/css-cascade/scope-implicit-sibling-mutations.html`
- `external/wpt/css/css-cascade/scope-implicit.html`
- `external/wpt/css/css-cascade/layer-media-query.html`
- `external/wpt/css/css-cascade/scope-insert-rule.html`
- `external/wpt/css/css-cascade/scope-nested-declarations-invalidation-crash.html`
- `external/wpt/css/css-cascade/scope-start-mixed-case-type-selector.html`
- `external/wpt/css/css-cascade/scope-ua-shadow-host.html`
- `external/wpt/css/css-cascade/duplicate-stylesheets.html`
- `external/wpt/css/css-cascade/revert-rule-shadow.html`
- `external/wpt/css/css-cascade/scope-import-scope-end.html`
- `external/wpt/css/css-cascade/revert-val-009.html`
- `external/wpt/css/css-cascade/revert-val-006.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse-at-property.html`
- `external/wpt/css/css-cascade/scope-layer.html`
- `external/wpt/css/css-cascade/revert-layer-015.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=0`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=3`
- `external/wpt/css/css-cascade/revert-val-008.html`
- `external/wpt/css/css-cascade/parsing/layer-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/supports-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/layer.html`
- `external/wpt/css/css-cascade/parsing/all-invalid.html`
- `external/wpt/css/css-cascade/parsing/all-valid.html`
- `external/wpt/css/css-cascade/scope-style-sharing-002.html`
- `external/wpt/css/css-cascade/layer-media-toggle.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=5`
- `external/wpt/css/css-cascade/scope-slotted.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=4`
- `external/wpt/css/css-cascade/layer-rule-invalid-name.html`
- `external/wpt/css/css-cascade/layer-stylesheet-multi-adoption.html`
- `external/wpt/css/css-cascade/revert-val-001.html`
- `external/wpt/css/css-cascade/scope-evaluation.html`
- `external/wpt/css/css-cascade/all-prop-002.html`
- `external/wpt/css/css-cascade/revert-rule-custom-property.html`
- `external/wpt/css/css-cascade/revert-rule-cycle.tentative.html`
- `external/wpt/css/css-cascade/revert-val-002.html`
- `external/wpt/css/css-cascade/revert-layer-011.html`
- `external/wpt/css/css-cascade/revert-val-005.html`
- `external/wpt/css/css-cascade/layer-replaceSync-clears-stale.html`
- `external/wpt/css/css-cascade/revert-layer-009.html`
- `external/wpt/css/css-cascade/layer-slotted-rule.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=3`
- `external/wpt/css/css-cascade/scope-declarations.html`
- `external/wpt/css/css-cascade/revert-layer-010.html`
- `external/wpt/css/css-cascade/scope-implicit-crash-print.html`
- `external/wpt/css/css-cascade/scope-placeholder.html`
- `external/wpt/css/css-cascade/revert-layer-003.html`
- `external/wpt/css/css-cascade/scope-cssom.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=7`
- `external/wpt/css/css-cascade/important-vs-inline-001.html`
- `external/wpt/css/css-cascade/scope-declaration-list-crash.html`
- `external/wpt/css/css-cascade/scope-pseudo-element.html`
- `external/wpt/css/css-cascade/scope-focus.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse.html`
- `external/wpt/css/css-cascade/import-mime-type-quirks.html`
- `external/wpt/css/css-cascade/all-prop-initial-color.html`
- `external/wpt/css/css-cascade/revert-val-003.html`
- `external/wpt/css/css-cascade/all-prop-initial-visited.html`
- `external/wpt/css/css-cascade/scope-supports.html`
- `external/wpt/css/css-cascade/scope-inner-pseudo-scope-crash.html`
- `external/wpt/css/css-cascade/scope-import-parent-pseudo.html`
- `external/wpt/css/css-cascade/all-prop-revert-visited.html`
- `external/wpt/css/css-cascade/scope-implicit-003-print.html`
- `external/wpt/css/css-cascade/inherit-initial.html`
- `external/wpt/css/css-cascade/revert-val-011.html`
- `external/wpt/css/css-cascade/scope-deep.html`
- `external/wpt/css/css-cascade/scope-has-inner-crash.html`
- `external/wpt/css/css-cascade/scope-visited.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing-important.html`
- `external/wpt/css/css-cascade/important-prop.html`
- `external/wpt/css/css-cascade/revert-rule-important.html`
- `external/wpt/css/css-cascade/scope-implicit-remove-sheet.html`
- `external/wpt/css/css-cascade/scope-sheet-invalidation.html`
- `external/wpt/css/css-cascade/scope-implicit-external.html`
- `external/wpt/css/css-cascade/scope-proximity.html`
- `external/wpt/css/css-cascade/scope-invalidation.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=6`
- `external/wpt/css/css-cascade/revert-rule-basic.html`
- `external/wpt/css/css-cascade/scope-nesting.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=1`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=6`
- `external/wpt/css/css-cascade/all-prop-revert-layer.html`
- `external/wpt/css/css-cascade/scope-specificity.html`
- `external/wpt/css/css-cascade/scope-visited-cssom.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=2`
- `external/wpt/css/css-cascade/layer-basic.html`
- `external/wpt/css/css-cascade/scope-has-crash.html`
- `external/wpt/css/css-cascade/scope-featureless.html`
- `external/wpt/css/css-cascade/revert-layer-001.html`
- `external/wpt/css/css-cascade/layer-cssom-insert-after-style.html`
- `external/wpt/css/css-cascade/presentational-hints-cascade.html`
- `external/wpt/css/css-cascade/layer-font-face-override.html`
- `external/wpt/css/css-cascade/all-prop-inherit-color.html`
- `external/wpt/css/css-cascade/all-prop-unset-color.html`
- `external/wpt/css/css-cascade/revert-rule-revert-layer.html`
- `external/wpt/css/css-cascade/revert-val-010.html`
- `external/wpt/css/css-cascade/layers-basic.html`
- `external/wpt/css/css-cascade/revert-layer-002.html`
- `external/wpt/css/css-cascade/scope-style-sharing-001.html`
- `external/wpt/css/css-cascade/scope-import-inner-scope.html`
- `external/wpt/css/css-cascade/scope-implicit-004-print.xhtml`
- `external/wpt/css/css-cascade/import-removal.html`
- `external/wpt/css/css-cascade/scope-implicit-constructed-document.html`
- `external/wpt/css/css-cascade/scope-import-implicit.html`
- `external/wpt/css/css-cascade/at-scope-relative-syntax.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=2`
- `external/wpt/css/css-cascade/scope-implicit-002-print.html`
- `external/wpt/css/css-cascade/import-conditional-002.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=1`
- `external/wpt/css/css-cascade/revert-val-007.html`
- `external/wpt/css/css-cascade/scope-implicit-006-print.html`
- `external/wpt/css/css-cascade/unset-value-storage.html`
- `external/wpt/css/css-cascade/scope-container.html`
- `external/wpt/css/css-cascade/layer-property-override.html`
- `external/wpt/css/css-cascade/initial-background-color.html`
- `external/wpt/css/css-cascade/unset-val-002.html`
- `external/wpt/css/css-cascade/scope-rule-attr-with-colons.html`
- `external/wpt/css/css-cascade/revert-layer-008.html`
- `external/wpt/css/css-cascade/import-conditional-001.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=5`
- `external/wpt/css/css-cascade/unset-val-001.html`
- `external/wpt/css/css-cascade/presentational-hints-rollback.html`
- `external/wpt/css/css-cascade/tons-of-declarations-crash.html`
- `external/wpt/css/css-cascade/layer-important.html`
- `external/wpt/css/css-cascade/all-prop-unset-visited.html`
- `external/wpt/css/css-cascade/revert-layer-012.html`
- `external/wpt/css/css-cascade/revert-val-004.html`
- `external/wpt/css/css-cascade/layer-order-invalidation-shadow-dom.html`
- `external/wpt/css/css-cascade/layer-keyframes-override.html`
- `external/wpt/css/css-cascade/revert-layer-007.html`
- `external/wpt/css/css-cascade/revert-layer-005.html`
- `external/wpt/css/css-cascade/inline-style-background.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=7`
- `external/wpt/css/css-cascade/scope-implicit-001-print.html`
- `external/wpt/css/css-cascade/scope-implicit-005-print.html`
- `external/wpt/css/css-cascade/revert-layer-014.html`
- `external/wpt/css/css-cascade/revert-layer-013.html`
- `external/wpt/css/css-cascade/scope-media.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=0`
- `external/wpt/css/css-cascade/all-prop-001.html`
- `external/wpt/css/css-cascade/revert-rule-layer.html`
- `external/wpt/css/css-cascade/declaration-context.html`
- `external/wpt/css/css-cascade/inline-style-revert-layer-crash.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing.html`
- `external/wpt/css/css-cascade/scope-name-defining-rules.html`
- `external/wpt/css/css-cascade/all-prop-initial-xml.html`
- `external/wpt/css/css-cascade/scope-shadow-host-outer-and-inner-scope.html`
- `external/wpt/css/css-cascade/important-vs-inline-002.html`
- `external/wpt/css/css-cascade/layer-vs-inline-style.html`
- `external/wpt/css/css-cascade/scope-import-scope-pseudo.html`
- `external/wpt/css/css-cascade/at-scope-parsing.html`
- `external/wpt/css/css-cascade/scope-shadow-sharing.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=4`
- `external/wpt/css/css-cascade/scope-pseudo-element-matching.html`
- `external/wpt/css/css-cascade/important-vs-inline-003.html`
- `external/wpt/css/css-cascade/initial-color-background-001.html`
- `external/wpt/css/css-cascade/scope-hover.html`
- `external/wpt/css/css-cascade/revert-layer-006.html`
- `external/wpt/css/css-cascade/scope-import-scope-start.html`
- `external/wpt/css/css-cascade/idlharness.html`
- `external/wpt/css/css-cascade/revert-layer-004.html`
- `external/wpt/css/css-cascade/all-prop-revert-color.html`
- `external/wpt/css/css-cascade/import-conditions.html`
- `external/wpt/css/css-cascade/layer-counter-style-override.html`
- `external/wpt/css/css-cascade/scope-import-multiple.html`
- `external/wpt/css/css-cascade/layer-rules-cssom.html`
- `external/wpt/css/css-cascade/layer-statement-before-import.html`
- `external/wpt/css/css-cascade/scope-starting-style.html`
- `external/wpt/css/css-cascade/layer-import.html`
- `external/wpt/css/css-cascade/scope-overlapping-has.html`
- `external/wpt/css/css-cascade/scope-part.html`
- `external/wpt/css/css-cascade/layer-statement-copy-crash.html`
- `external/wpt/css/css-cascade/scope-shadow.html`
- `external/wpt/css/css-cascade/layer-namespace-sandwich-crash.html`
- `external/wpt/css/css-color/xyz-004.html`
- `external/wpt/css/css-color/t424-hsl-parsing-f.xht`
- `external/wpt/css/css-color/relative-currentcolor-lch-01.html`
- `external/wpt/css/css-color/display-p3-004.html`
- `external/wpt/css/css-color/predefined-012.html`
- `external/wpt/css/css-color/oklab-l-almost-1.html`
- `external/wpt/css/css-color/t422-rgba-clip-outside-device-gamut-b.xht`
- `external/wpt/css/css-color/deprecated-sameas-009.html`
- `external/wpt/css/css-color/computed-color.html`
- `external/wpt/css/css-color/xyz-d50-005.html`
- `external/wpt/css/css-color/color-mix-currentcolor-002.html`
- `external/wpt/css/css-color/relative-currentcolor-hsl-01.html`
- `external/wpt/css/css-color/predefined-002.html`
- `external/wpt/css/css-color/oklch-l-over-1-2.html`
- `external/wpt/css/css-color/relative-currentcolor-rgb-01.html`
- `external/wpt/css/css-color/deprecated-sameas-003.html`
- `external/wpt/css/css-color/display-p3-linear-005.html`
- `external/wpt/css/css-color/deprecated-sameas-021.html`
- `external/wpt/css/css-color/predefined-009.html`
- `external/wpt/css/css-color/rgb-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-7.html`
- `external/wpt/css/css-color/system-color-hightlights-vs-getSelection-001.html`
- `external/wpt/css/css-color/lch-008.html`
- `external/wpt/css/css-color/deprecated-sameas-022.html`
- `external/wpt/css/css-color/border-bottom-color.xht`
- `external/wpt/css/css-color/hsl-003.html`
- `external/wpt/css/css-color/clip-opacity-out-of-flow.html`
- `external/wpt/css/css-color/t422-rgba-func-int-a.xht`
- `external/wpt/css/css-color/hsla-007.html`
- `external/wpt/css/css-color/xyz-d65-005.html`
- `external/wpt/css/css-color/rec2020-gamma-003.html`
- `external/wpt/css/css-color/t421-rgb-func-pct-a.xht`
- `external/wpt/css/css-color/t32-opacity-basic-1.0-a.xht`
- `external/wpt/css/css-color/oklch-006.html`
- `external/wpt/css/css-color/display-p3-003.html`
- `external/wpt/css/css-color/oklch-002.html`
- `external/wpt/css/css-color/oklab-009.html`
- `external/wpt/css/css-color/canvas-srgb-gamut-mapping.html`
- `external/wpt/css/css-color/rec2020-gamma-002.html`
- `external/wpt/css/css-color/t424-hsl-values-b-2.html`
- `external/wpt/css/css-color/background-color-rgb-001.html`
- `external/wpt/css/css-color/oklab-005.html`
- `external/wpt/css/css-color/color-mix-variadic-computed-integration.html`
- `external/wpt/css/css-color/predefined-011.html`
- `external/wpt/css/css-color/lch-007.html`
- `external/wpt/css/css-color/relative-currentcolor-hwb-01.html`
- `external/wpt/css/css-color/rgb-003.html`
- `external/wpt/css/css-color/canvas-change-opacity.html`
- `external/wpt/css/css-color/rec2020-gamma-006.html`
- `external/wpt/css/css-color/predefined-005.html`
- `external/wpt/css/css-color/t32-opacity-zorder-c.xht`
- `external/wpt/css/css-color/t31-color-currentColor-b.xht`
- `external/wpt/css/css-color/hsla-008.html`
- `external/wpt/css/css-color/t422-rgba-func-whitespace-b.xht`
- `external/wpt/css/css-color/lch-005.html`
- `external/wpt/css/css-color/display-p3-005.html`
- `external/wpt/css/css-color/rgba-005.html`
- `external/wpt/css/css-color/hsla-005.html`
- `external/wpt/css/css-color/light-dark-image-none.html`
- `external/wpt/css/css-color/deprecated-sameas-012.html`
- `external/wpt/css/css-color/hsl-008.html`
- `external/wpt/css/css-color/a98rgb-003.html`
- `external/wpt/css/css-color/system-color-compute.html`
- `external/wpt/css/css-color/t32-opacity-offscreen-with-alpha-c.xht`
- `external/wpt/css/css-color/color-mix-currentcolor-003.html`
- `external/wpt/css/css-color/oklab-004.html`
- `external/wpt/css/css-color/t41-html4-keywords-a.xht`
- `external/wpt/css/css-color/display-p3-linear-001.html`
- `external/wpt/css/css-color/xyz-d65-004.html`
- `external/wpt/css/css-color/rec2020-gamma-001.html`
- `external/wpt/css/css-color/prophoto-rgb-005.html`
- `external/wpt/css/css-color/oklab-007.html`
- `external/wpt/css/css-color/t32-opacity-clamping-0.0-b.xht`
- `external/wpt/css/css-color/xyz-d50-004.html`
- `external/wpt/css/css-color/hex-002.html`
- `external/wpt/css/css-color/lab-005.html`
- `external/wpt/css/css-color/canvas-display-p3-gamut-mapping.html`
- `external/wpt/css/css-color/xyz-d65-001.html`
- `external/wpt/css/css-color/currentcolor-004.html`
- `external/wpt/css/css-color/lab-007.html`
- `external/wpt/css/css-color/currentcolor-001.html`
- `external/wpt/css/css-color/lab-l-over-100-1.html`
- `external/wpt/css/css-color/relative-currentcolor-hsl-02.html`
- `external/wpt/css/css-color/hsla-003.html`
- `external/wpt/css/css-color/rec2020-003.html`
- `external/wpt/css/css-color/hex-001.html`
- `external/wpt/css/css-color/predefined-007.html`
- `external/wpt/css/css-color/body-opacity-0-to-1-stacking-context.html`
- `external/wpt/css/css-color/lch-006.html`
- `external/wpt/css/css-color/lab-002.html`
- `external/wpt/css/css-color/prophoto-rgb-001.html`
- `external/wpt/css/css-color/hex-004.html`
- `external/wpt/css/css-color/t423-transparent-1-a.xht`
- `external/wpt/css/css-color/rec2020-gamma-008.html`
- `external/wpt/css/css-color/system-color-hightlights-vs-getSelection-002.html`
- `external/wpt/css/css-color/hsl-011.html`
- `external/wpt/css/css-color/named-001.html`
- `external/wpt/css/css-color/t424-hsl-h-rotating-b.xht`
- `external/wpt/css/css-color/hwb-001.html`
- `external/wpt/css/css-color/relative-color-with-system-color.html`
- `external/wpt/css/css-color/hsl-007.html`
- `external/wpt/css/css-color/relative-currentcolor-xyzd50-01.html`
- `external/wpt/css/css-color/t425-hsla-parsing-f.xht`
- `external/wpt/css/css-color/predefined-008.html`
- `external/wpt/css/css-color/hwb-003.html`
- `external/wpt/css/css-color/t422-rgba-a0.0-a.xht`
- `external/wpt/css/css-color/deprecated-sameas-013.html`
- `external/wpt/css/css-color/hex-003.html`
- `external/wpt/css/css-color/deprecated-sameas-010.html`
- `external/wpt/css/css-color/prophoto-rgb-003.html`
- `external/wpt/css/css-color/border-left-color.xht`
- `external/wpt/css/css-color/lch-002.html`
- `external/wpt/css/css-color/tagged-images-003.html`
- `external/wpt/css/css-color/xyz-d50-003.html`
- `external/wpt/css/css-color/hsla-001.html`
- `external/wpt/css/css-color/none-components-treated-as-zero.html`
- `external/wpt/css/css-color/color-mix-percents-01.html`
- `external/wpt/css/css-color/background-color-hsl-002.html`
- `external/wpt/css/css-color/t424-hsl-values-b-12.html`
- `external/wpt/css/css-color/oklch-008.html`
- `external/wpt/css/css-color/hsl-004.html`
- `external/wpt/css/css-color/color-003.html`
- `external/wpt/css/css-color/rec2020-005.html`
- `external/wpt/css/css-color/currentcolor-visited-fallback.html`
- `external/wpt/css/css-color/t422-rgba-func-no-mixed-f.xht`
- `external/wpt/css/css-color/t424-hsl-basic-a.xht`
- `external/wpt/css/css-color/deprecated-sameas-017.html`
- `external/wpt/css/css-color/relative-currentcolor-rec2020-01.html`
- `external/wpt/css/css-color/nested-color-mix-with-currentcolor.html`
- `external/wpt/css/css-color/lab-001.html`
- `external/wpt/css/css-color/animation/opacity-animation-ending-correctly-001.html`
- `external/wpt/css/css-color/animation/opacity-auto-keyframe.tentative.html`
- `external/wpt/css/css-color/animation/contrast-color-interpolation.html`
- `external/wpt/css/css-color/animation/color-composition.html`
- `external/wpt/css/css-color/animation/opacity-animation-ending-correctly-002.html`
- `external/wpt/css/css-color/animation/opacity-interpolation.html`
- `external/wpt/css/css-color/animation/color-interpolation.html`
- `external/wpt/css/css-color/contrast-color-currentcolor-inherited.html`
- `external/wpt/css/css-color/deprecated-sameas-004.html`
- `external/wpt/css/css-color/t421-rgb-hex3-a.xht`
- `external/wpt/css/css-color/background-color-hsl-001.html`
- `external/wpt/css/css-color/color-mix-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/css/css-color/rgba-003.html`
- `external/wpt/css/css-color/display-p3-linear-003.html`
- `external/wpt/css/css-color/crashtests/firefox-bug-2072488.html`
- `external/wpt/css/css-color/crashtests/light-dark-animation-crash.html`
- `external/wpt/css/css-color/crashtests/stop-color-invalid-rgb.html`
- `external/wpt/css/css-color/display-p3-linear-006.html`
- `external/wpt/css/css-color/parsing/relative-color-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-computed-hwb.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-valid.html`
- `external/wpt/css/css-color/parsing/opacity-invalid.html`
- `external/wpt/css/css-color/parsing/color-invalid-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/opacity-auto-valid.tentative.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-system-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-function.html`
- `external/wpt/css/css-color/parsing/color-computed-relative-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-hsl.html`
- `external/wpt/css/css-color/parsing/color-valid-rgb.html`
- `external/wpt/css/css-color/parsing/color-valid-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-invalid.html`
- `external/wpt/css/css-color/parsing/opacity-valid.html`
- `external/wpt/css/css-color/parsing/color-valid.html`
- `external/wpt/css/css-color/parsing/color-valid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-computed-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-lab.html`
- `external/wpt/css/css-color/parsing/contrast-color-function-calc-container.html`
- `external/wpt/css/css-color/parsing/color-computed-powerless.html`
- `external/wpt/css/css-color/parsing/color-computed-rgb.html`
- `external/wpt/css/css-color/parsing/color-computed-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-relative-color.html`
- `external/wpt/css/css-color/parsing/opacity-computed.html`
- `external/wpt/css/css-color/parsing/color-invalid-hwb.html`
- `external/wpt/css/css-color/parsing/color-computed-hsl.html`
- `external/wpt/css/css-color/parsing/opacity-auto-computed.tentative.html`
- `external/wpt/css/css-color/parsing/color-computed-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-named-color.html`
- `external/wpt/css/css-color/parsing/color-computed-none.html`
- `external/wpt/css/css-color/parsing/color-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color-opaque-alpha.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-valid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-named-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-valid-hwb.html`
- `external/wpt/css/css-color/parsing/color-invalid-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-hsl.html`
- `external/wpt/css/css-color/parsing/color-computed-color-function.html`
- `external/wpt/css/css-color/parsing/alpha-color-computed.html`
- `external/wpt/css/css-color/parsing/color-computed.html`
- `external/wpt/css/css-color/parsing/color-mix-out-of-gamut.html`
- `external/wpt/css/css-color/deprecated-sameas-007.html`
- `external/wpt/css/css-color/oklch-l-almost-1.html`
- `external/wpt/css/css-color/t424-hsl-values-b-6.html`
- `external/wpt/css/css-color/t424-hsl-values-b-1.html`
- `external/wpt/css/css-color/display-p3-linear-002.html`
- `external/wpt/css/css-color/deprecated-sameas-006.html`
- `external/wpt/css/css-color/srgb-linear-004.html`
- `external/wpt/css/css-color/oklab-l-almost-0.html`
- `external/wpt/css/css-color/hsl-001.html`
- `external/wpt/css/css-color/predefined-001.html`
- `external/wpt/css/css-color/deprecated-sameas-002.html`
- `external/wpt/css/css-color/light-dark-currentcolor-in-color.html`
- `external/wpt/css/css-color/t421-rgb-func-int-a.xht`
- `external/wpt/css/css-color/t32-opacity-offscreen-b.xht`
- `external/wpt/css/css-color/color-mix-missing-components.html`
- `external/wpt/css/css-color/rgb-008.html`
- `external/wpt/css/css-color/hsl-clamp-negative-saturation.html`
- `external/wpt/css/css-color/oklab-003.html`
- `external/wpt/css/css-color/hwb-004.html`
- `external/wpt/css/css-color/oklch-011.html`
- `external/wpt/css/css-color/system-color-support.html`
- `external/wpt/css/css-color/xyz-d50-001.html`
- `external/wpt/css/css-color/xyz-d50-002.html`
- `external/wpt/css/css-color/display-p3-002.html`
- `external/wpt/css/css-color/deprecated-sameas-020.html`
- `external/wpt/css/css-color/light-dark-inheritance.html`
- `external/wpt/css/css-color/srgb-linear-001.html`
- `external/wpt/css/css-color/t421-rgb-hex-parsing-f.xht`
- `external/wpt/css/css-color/rgba-001.html`
- `external/wpt/css/css-color/untagged-images-001.html`
- `external/wpt/css/css-color/oklch-003.html`
- `external/wpt/css/css-color/xyz-d65-002.html`
- `external/wpt/css/css-color/system-color-consistency.html`
- `external/wpt/css/css-color/color-mix-currentcolor-visited.html`
- `external/wpt/css/css-color/composited-filters-under-opacity.html`
- `external/wpt/css/css-color/background-color-rgb-002.html`
- `external/wpt/css/css-color/border-top-color.xht`
- `external/wpt/css/css-color/t32-opacity-basic-0.6-a.xht`
- `external/wpt/css/css-color/rec2020-004.html`
- `external/wpt/css/css-color/t422-rgba-func-pct-a.xht`
- `external/wpt/css/css-color/rgb-007.html`
- `external/wpt/css/css-color/display-p3-001.html`
- `external/wpt/css/css-color/rec2020-gamma-005.html`
- `external/wpt/css/css-color/background-color-rgb-003.html`
- `external/wpt/css/css-color/background-color-hsl-004.html`
- `external/wpt/css/css-color/rgba-002.html`
- `external/wpt/css/css-color/t424-hsl-values-b-5.html`
- `external/wpt/css/css-color/tagged-images-002.html`
- `external/wpt/css/css-color/border-right-color.xht`
- `external/wpt/css/css-color/lch-001.html`
- `external/wpt/css/css-color/color-mix-basic-001.html`
- `external/wpt/css/css-color/xyz-005.html`
- `external/wpt/css/css-color/oklab-006.html`
- `external/wpt/css/css-color/rec2020-gamma-007.html`
- `external/wpt/css/css-color/t422-rgba-values-meaning-b.xht`
- `external/wpt/css/css-color/t425-hsla-values-b.xht`
- `external/wpt/css/css-color/t424-hsl-values-b-8.html`
- `external/wpt/css/css-color/inheritance.html`
- `external/wpt/css/css-color/deprecated-sameas-023.html`
- `external/wpt/css/css-color/currentcolor-005.html`
- `external/wpt/css/css-color/color-mix-variadic-invalidation.html`
- `external/wpt/css/css-color/hsl-005.html`
- `external/wpt/css/css-color/light-dark-image.html`
- `external/wpt/css/css-color/t424-hsl-values-b-3.html`
- `external/wpt/css/css-color/lab-006.html`
- `external/wpt/css/css-color/t424-hsl-values-b-4.html`
- `external/wpt/css/css-color/a98rgb-001.html`
- `external/wpt/css/css-color/color-mix-non-srgb-001.html`
- `external/wpt/css/css-color/hsla-004.html`
- `external/wpt/css/css-color/color-002.html`
- `external/wpt/css/css-color/t44-currentcolor-border-b.xht`
- `external/wpt/css/css-color/t44-currentcolor-inherited-c.xht`
- `external/wpt/css/css-color/deprecated-sameas-001.html`
- `external/wpt/css/css-color/t44-currentcolor-background-b.xht`
- `external/wpt/css/css-color/lch-003.html`
- `external/wpt/css/css-color/light-dark-currentcolor.html`
- `external/wpt/css/css-color/prophoto-rgb-004.html`
- `external/wpt/css/css-color/deprecated-sameas-015.html`
- `external/wpt/css/css-color/rgb-004.html`
- `external/wpt/css/css-color/t421-rgb-hex6-a.xht`
- `external/wpt/css/css-color/xyz-001.html`
- `external/wpt/css/css-color/a98rgb-004.html`
- `external/wpt/css/css-color/display-p3-006.html`
- `external/wpt/css/css-color/t421-rgb-hex3-expand-b.xht`
- `external/wpt/css/css-color/t32-opacity-clamping-1.0-b.xht`
- `external/wpt/css/css-color/lab-003.html`
- `external/wpt/css/css-color/predefined-006.html`
- `external/wpt/css/css-color/relative-currentcolor-lab-01.html`
- `external/wpt/css/css-color/hwb-002.html`
- `external/wpt/css/css-color/rgb-002.html`
- `external/wpt/css/css-color/t423-transparent-2-a.xht`
- `external/wpt/css/css-color/relative-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/css/css-color/hsla-006.html`
- `external/wpt/css/css-color/xyz-002.html`
- `external/wpt/css/css-color/color-mix-currentcolor-nested-for-color-property.html`
- `external/wpt/css/css-color/oklch-004.html`
- `external/wpt/css/css-color/lch-l-over-100-2.html`
- `external/wpt/css/css-color/t421-rgb-func-whitespace-b.xht`
- `external/wpt/css/css-color/opacity-overlapping-letters.html`
- `external/wpt/css/css-color/t31-color-text-a.xht`
- `external/wpt/css/css-color/relative-currentcolor-rec2020-02.html`
- `external/wpt/css/css-color/color-initial-canvastext.html`
- `external/wpt/css/css-color/deprecated-sameas-019.html`
- `external/wpt/css/css-color/xyz-d65-003.html`
- `external/wpt/css/css-color/t424-hsl-values-b-13.html`
- `external/wpt/css/css-color/t43-svg-keywords-a.xht`
- `external/wpt/css/css-color/hsla-clamp-negative-saturation.html`
- `external/wpt/css/css-color/rec2020-001.html`
- `external/wpt/css/css-color/t422-rgba-clamping-a0.0-b.xht`
- `external/wpt/css/css-color/rec2020-002.html`
- `external/wpt/css/css-color/color-svg-visited.html`
- `external/wpt/css/css-color/t421-rgb-func-no-mixed-f.xht`
- `external/wpt/css/css-color/t422-rgba-a0.6-a.xht`
- `external/wpt/css/css-color/t424-hsl-values-b-15.html`
- `external/wpt/css/css-color/t32-opacity-basic-0.0-a.xht`
- `external/wpt/css/css-color/predefined-016.html`
- `external/wpt/css/css-color/inline-opacity-float-child.html`
- `external/wpt/css/css-color/t421-rgb-clip-outside-gamut-b.xht`
- `external/wpt/css/css-color/relative-currentcolor-a98rgb-01.html`
- `external/wpt/css/css-color/contrast-color-style-query.html`
- `external/wpt/css/css-color/a98rgb-002.html`
- `external/wpt/css/css-color/oklch-l-over-1-1.html`
- `external/wpt/css/css-color/oklab-001.html`
- `external/wpt/css/css-color/xyz-003.html`
- `external/wpt/css/css-color/deprecated-sameas-008.html`
- `external/wpt/css/css-color/hsl-002.html`
- `external/wpt/css/css-color/contrast-color-001.html`
- `external/wpt/css/css-color/rgba-004.html`
- `external/wpt/css/css-color/color-mix-currentcolor-parent-change.html`
- `external/wpt/css/css-color/rgb-006.html`
- `external/wpt/css/css-color/t422-rgba-clamping-a1.0-b.xht`
- `external/wpt/css/css-color/currentcolor-002.html`
- `external/wpt/css/css-color/oklab-l-over-1-2.html`
- `external/wpt/css/css-color/hwb-005.html`
- `external/wpt/css/css-color/rgb-005.html`
- `external/wpt/css/css-color/predefined-010.html`
- `external/wpt/css/css-color/hsla-002.html`
- `external/wpt/css/css-color/t425-hsla-h-rotating-b.xht`
- `external/wpt/css/css-color/deprecated-sameas-011.html`
- `external/wpt/css/css-color/t425-hsla-basic-a.xht`
- `external/wpt/css/css-color/background-color-hsl-003.html`
- `external/wpt/css/css-color/rgba-008.html`
- `external/wpt/css/css-color/prophoto-rgb-002.html`
- `external/wpt/css/css-color/relative-currentcolor-displayp3-01.html`
- `external/wpt/css/css-color/t424-hsl-values-b-14.html`
- `external/wpt/css/css-color/relative-currentcolor-xyzd65-01.html`
- `external/wpt/css/css-color/t422-rgba-a1.0-a.xht`
- `external/wpt/css/css-color/rgba-006.html`
- `external/wpt/css/css-color/oklch-007.html`
- `external/wpt/css/css-color/lch-l-over-100-1.html`
- `external/wpt/css/css-color/t421-rgb-values-meaning-b.xht`
- `external/wpt/css/css-color/deprecated-sameas-014.html`
- `external/wpt/css/css-color/oklab-008.html`
- `external/wpt/css/css-color/light-dark-image-none-interpolation.html`
- `external/wpt/css/css-color/light-dark-basic.html`
- `external/wpt/css/css-color/srgb-linear-003.html`
- `external/wpt/css/css-color/color-mix-percents-02.html`
- `external/wpt/css/css-color/tagged-images-001.html`
- `external/wpt/css/css-color/lch-004.html`
- `external/wpt/css/css-color/rgba-007.html`
- `external/wpt/css/css-color/oklch-l-almost-0.html`
- `external/wpt/css/css-color/relative-currentcolor-prophoto-01.html`
- `external/wpt/css/css-color/relative-currentcolor-rgb-02.html`
- `external/wpt/css/css-color/deprecated-sameas-018.html`
- `external/wpt/css/css-color/out-of-gamut-legacy-rgb.html`
- `external/wpt/css/css-color/srgb-linear-002.html`
- `external/wpt/css/css-color/t424-hsl-values-b-11.html`
- `external/wpt/css/css-color/color-mix-currentcolor-001.html`
- `external/wpt/css/css-color/oklab-002.html`
- `external/wpt/css/css-color/lab-004.html`
- `external/wpt/css/css-color/oklch-005.html`
- `external/wpt/css/css-color/oklch-001.html`
- `external/wpt/css/css-color/oklab-l-over-1-1.html`
- `external/wpt/css/css-color/t424-hsl-values-b-9.html`
- `external/wpt/css/css-color/t424-hsl-values-b-10.html`
- `external/wpt/css/css-color/rec2020-gamma-009.html`
- `external/wpt/css/css-color/rec2020-gamma-010.html`
- `external/wpt/css/css-color/hsl-006.html`
- `external/wpt/css/css-color/lab-l-over-100-2.html`
- `external/wpt/css/css-color/filters-under-will-change-opacity.html`
- `external/wpt/css/css-color/deprecated-sameas-005.html`
- `external/wpt/css/css-color/relative-currentcolor-oklab-01.html`
- `external/wpt/css/css-color/display-p3-linear-004.html`
- `external/wpt/css/css-color/relative-currentcolor-oklch-01.html`
- `external/wpt/css/css-color/deprecated-sameas-016.html`
- `external/wpt/css/css-color/tagged-images-004.html`
- `external/wpt/css/css-color/relative-color-with-zoom.html`
- `external/wpt/css/css-color/color-001.html`
- `external/wpt/css/css-color/lab-008.html`
- `external/wpt/css/css-color/rec2020-gamma-004.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-scheme-dynamic-3.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-003.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-scheme-dynamic-2.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-002.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-005.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-009.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-003.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-003.html`
- `external/wpt/css/css-scrollbars/webkit-scrollbar-svg-image-in-container-query-crash.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-parsing.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-006.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-011.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-008.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-004.html`
- `external/wpt/css/css-scrollbars/viewport-scrollbar.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-5.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-013.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-1.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-001.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-002.html`
- `external/wpt/css/css-scrollbars/inheritance.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-002.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-scheme-dynamic-1.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-005.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-011.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-8.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-012.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-3.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-005.html`
- `external/wpt/css/css-scrollbars/viewport-scrollbar-body.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-006.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-012.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-010.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-009.html`
- `external/wpt/css/css-scrollbars/input-scrollbar-color.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-016.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-004.html`
- `external/wpt/css/css-scrollbars/textarea-scrollbar-width-none.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-scheme-dynamic-4.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-008.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-7.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-001.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-6.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-parsing.html`
- `external/wpt/css/css-scrollbars/transparent-on-root.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-2.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-004.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-keywords.html`
- `external/wpt/css/css-scrollbars/invalid-needs-layout-crash.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-006.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-007.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-015.html`
- `external/wpt/css/css-scrollbars/scrollbar-after-remove-resize.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-001.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-4.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-010.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-007.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-014.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-persistent-permission.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getCapabilities.https.html`
- `external/wpt/mediacapture-streams/MediaStream-supported-by-permissions-policy.html`
- `external/wpt/mediacapture-streams/MediaDevices-after-discard.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getConstraints.https.html`
- `external/wpt/mediacapture-streams/MediaStream-id.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-not-allowed-mic.https.html`
- `external/wpt/mediacapture-streams/GUM-trivial-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaStream-add-audio-track.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-getSupportedConstraints.https.html`
- `external/wpt/mediacapture-streams/BrowserCaptureMediaStreamTrack-cropTo.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-getUserMedia.https.html`
- `external/wpt/mediacapture-streams/MediaStream-audio-only.https.html`
- `external/wpt/mediacapture-streams/MediaStream-finished-add.https.html`
- `external/wpt/mediacapture-streams/GUM-empty-option-param.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-cross-agent-cluster.https.html`
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-firstframe.https.html`
- `external/wpt/mediacapture-streams/MediaStream-default-permissions-policy.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-applyConstraints.https.html`
- `external/wpt/mediacapture-streams/GUM-echoCancellation-remote-only.https.html`
- `external/wpt/mediacapture-streams/crashtests/enumerateDevices-after-discard-1.https.html`
- `external/wpt/mediacapture-streams/GUM-deny.https.html`
- `external/wpt/mediacapture-streams/GUM-non-applicable-constraint.https.html`
- `external/wpt/mediacapture-streams/GUM-invalid-facing-mode.https.html`
- `external/wpt/mediacapture-streams/GUM-impossible-constraint.https.html`
- `external/wpt/mediacapture-streams/enumerateDevices-with-navigation.https.html`
- `external/wpt/mediacapture-streams/MediaStream-clone.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrackEvent-constructor.https.html`
- `external/wpt/mediacapture-streams/BrowserCaptureMediaStreamTrack-restrictTo.https.html`
- `external/wpt/mediacapture-streams/MediaStream-gettrackid.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-SecureContext.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-MediaElement-disabled-audio-is-silence.https.html`
- `external/wpt/mediacapture-streams/parallel-capture-requests.https.html`
- `external/wpt/mediacapture-streams/MediaStream-video-only.https.html`
- `external/wpt/mediacapture-streams/GUM-echoCancellation-boolean.https.html`
- `external/wpt/mediacapture-streams/overconstrained_error.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getSettings-ended.https.html`
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-preload-none.https.html`
- `external/wpt/mediacapture-streams/historical.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getSettings.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-MediaElement-disabled-video-is-black.https.html`
- `external/wpt/mediacapture-streams/MediaStream-removetrack.https.html`
- `external/wpt/mediacapture-streams/GUM-unknownkey-option-param.https.html`
- `external/wpt/mediacapture-streams/idlharness.https.window.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-not-allowed-camera.https.html`
- `external/wpt/mediacapture-streams/GUM-api.https.html`
- `external/wpt/mediacapture-streams/MediaStream-idl.https.html`
- `external/wpt/mediacapture-streams/GUM-required-constraint-with-ideal-value.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-returned-objects.https.html`
- `external/wpt/mediacapture-streams/GUM-optional-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-id.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-init.https.html`
- `external/wpt/intersection-observer/shadow-content.html`
- `external/wpt/intersection-observer/target-in-detached-document.html`
- `external/wpt/intersection-observer/scroll-margin-nested.html`
- `external/wpt/intersection-observer/callback-cross-realm-report-exception.html`
- `external/wpt/intersection-observer/svg-rect-target.html`
- `external/wpt/intersection-observer/target-is-root.html`
- `external/wpt/intersection-observer/padding-clip.html`
- `external/wpt/intersection-observer/zero-area-element-visible.html`
- `external/wpt/intersection-observer/isIntersecting-change-events.html`
- `external/wpt/intersection-observer/hidden-iframe-target-crash.html`
- `external/wpt/intersection-observer/containing-block.html`
- `external/wpt/intersection-observer/target-in-different-window.html`
- `external/wpt/intersection-observer/root-margin.html`
- `external/wpt/intersection-observer/observer-exceptions.html`
- `external/wpt/intersection-observer/offset-iframe-cross-origin.html`
- `external/wpt/intersection-observer/transformed-iframe-002-cross-origin.html`
- `external/wpt/intersection-observer/svg-transformed-rect-target.html`
- `external/wpt/intersection-observer/svg-container-element.html`
- `external/wpt/intersection-observer/cross-document-root.html`
- `external/wpt/intersection-observer/same-document-with-document-root.html`
- `external/wpt/intersection-observer/slotted-target.html`
- `external/wpt/intersection-observer/cross-origin-tall-iframe.sub.html`
- `external/wpt/intersection-observer/offset-iframe-same-origin.html`
- `external/wpt/intersection-observer/scroll-margin.html`
- `external/wpt/intersection-observer/img-lazy-loading-not-blocked-by-img-outside-viewport.html`
- `external/wpt/intersection-observer/root-margin-rounding.html`
- `external/wpt/intersection-observer/scroll-margin-iframe.html`
- `external/wpt/intersection-observer/scroll-margin-explicit-root-nested-scroller.html`
- `external/wpt/intersection-observer/intersection-ratio-ib-split.html`
- `external/wpt/intersection-observer/initial-observation-with-threshold.html`
- `external/wpt/intersection-observer/fixed-position-child-scroll.html`
- `external/wpt/intersection-observer/same-document-root.html`
- `external/wpt/intersection-observer/same-document-zero-size-target.html`
- `external/wpt/intersection-observer/svg-intersection-with-fractional-bounds.html`
- `external/wpt/intersection-observer/multiple-thresholds.html`
- `external/wpt/intersection-observer/scroll-margin-zero.html`
- `external/wpt/intersection-observer/transformed-iframe-004-same-origin.html`
- `external/wpt/intersection-observer/text-target.html`
- `external/wpt/intersection-observer/clip-path.html`
- `external/wpt/intersection-observer/scroll-and-root-margin.html`
- `external/wpt/intersection-observer/root-margin-in-same-origin-iframe.html`
- `external/wpt/intersection-observer/same-document-no-root.html`
- `external/wpt/intersection-observer/iframe-no-root.html`
- `external/wpt/intersection-observer/scroll-margin-percent.html`
- `external/wpt/intersection-observer/disconnect.html`
- `external/wpt/intersection-observer/nested-cross-origin-iframe.sub.html`
- `external/wpt/intersection-observer/empty-root-margin.html`
- `external/wpt/intersection-observer/grow-height-and-scrolled.html`
- `external/wpt/intersection-observer/zero-area-element-hidden.html`
- `external/wpt/intersection-observer/client-rect.html`
- `external/wpt/intersection-observer/explicit-root-different-document.html`
- `external/wpt/intersection-observer/observer-callback-arguments.html`
- `external/wpt/intersection-observer/observe-after-unobserve.html`
- `external/wpt/intersection-observer/scroll-margin-dynamic.html`
- `external/wpt/intersection-observer/display-contents.html`
- `external/wpt/intersection-observer/iframe-root-with-overflow-propagation.html`
- `external/wpt/intersection-observer/svg-stroke-change.html`
- `external/wpt/intersection-observer/animating.html`
- `external/wpt/intersection-observer/display-none.html`
- `external/wpt/intersection-observer/transformed-iframe-001-same-origin.html`
- `external/wpt/intersection-observer/fixed-position-iframe-scroll.html`
- `external/wpt/intersection-observer/transform-animation.html`
- `external/wpt/intersection-observer/scroll-margin-not-contained.html`
- `external/wpt/intersection-observer/inline-client-rect.html`
- `external/wpt/intersection-observer/scroll-margin-with-border-outline.html`
- `external/wpt/intersection-observer/root-is-table-with-overflow-scroll.html`
- `external/wpt/intersection-observer/transformed-non-invertible-iframe-same-origin-crash.html`
- `external/wpt/intersection-observer/reinsert-element.html`
- `external/wpt/intersection-observer/svg-intersection-with-fractional-bounds-2.html`
- `external/wpt/intersection-observer/fixed-position-scroll.html`
- `external/wpt/intersection-observer/thresholds-frozen-array.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds-2.html`
- `external/wpt/intersection-observer/transformed-non-invertible-iframe-cross-origin-crash.sub.html`
- `external/wpt/intersection-observer/svg-group-target.html`
- `external/wpt/intersection-observer/observer-attributes.html`
- `external/wpt/intersection-observer/observer-without-js-reference.html`
- `external/wpt/intersection-observer/svg-target-changes-position.html`
- `external/wpt/intersection-observer/not-in-containing-block-chain.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds-in-iframe.html`
- `external/wpt/intersection-observer/document-scrolling-element-root.html`
- `external/wpt/intersection-observer/inline-with-block-child-client-rect.html`
- `external/wpt/intersection-observer/svg-overflow-clip-margin-iframe.sub.html`
- `external/wpt/intersection-observer/edge-inclusive-intersection.html`
- `external/wpt/intersection-observer/timestamp.html`
- `external/wpt/intersection-observer/multiple-targets.html`
- `external/wpt/intersection-observer/scroll-margin-nested-3.html`
- `external/wpt/intersection-observer/visibility-hidden.html`
- `external/wpt/intersection-observer/bounding-box.html`
- `external/wpt/intersection-observer/root-vertical-rl.html`
- `external/wpt/intersection-observer/multicol-2.html`
- `external/wpt/intersection-observer/scroll-margin-clip-path.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds.html`
- `external/wpt/intersection-observer/multicol.html`
- `external/wpt/intersection-observer/remove-element.html`
- `external/wpt/intersection-observer/root-margin-scroll-margin-units.html`
- `external/wpt/intersection-observer/zoom-scaled-target.html`
- `external/wpt/intersection-observer/isIntersecting-threshold.html`
- `external/wpt/intersection-observer/idlharness.window.html`
- `external/wpt/intersection-observer/svg-clipped-rect-target.html`
- `external/wpt/intersection-observer/unclipped-root.html`
- `external/wpt/intersection-observer/iframe-no-root-with-wrapping-scroller.html`
- `external/wpt/intersection-observer/scroll-margin-horizontal.html`
- `external/wpt/intersection-observer/transformed-iframe-002-same-origin.html`
- `external/wpt/intersection-observer/rtl-clipped-root.html`
- `external/wpt/intersection-observer/scroll-margin-4-val.html`
- `external/wpt/intersection-observer/scroll-margin-no-intersect.html`
- `external/wpt/intersection-observer/scroll-margin-non-scrolling-root.html`
- `external/wpt/intersection-observer/transformed-iframe-003-same-origin.html`
- `external/wpt/intersection-observer/root-margin-root-element.html`
- `external/wpt/intersection-observer/scroll-margin-nested-2.html`
- `external/wpt/intersection-observer/svg-image.html`
- `external/wpt/intersection-observer/svg-viewbox.html`
- `external/wpt/intersection-observer/v2/fragmented-occluder.html`
- `external/wpt/intersection-observer/v2/3d-transform-z-order-occlusion.html`
- `external/wpt/intersection-observer/v2/drop-shadow-filter-vertical-rl.html`
- `external/wpt/intersection-observer/v2/animated-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-drop-shadow-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-foreign-object-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/border-shape-dynamic-relevant-side-occlusion.html`
- `external/wpt/intersection-observer/v2/cross-origin-occlusion.sub.html`
- `external/wpt/intersection-observer/v2/first-line-occlusion.html`
- `external/wpt/intersection-observer/v2/position-absolute-overflow-visible-and-not-visible.html`
- `external/wpt/intersection-observer/v2/text-shadow.html`
- `external/wpt/intersection-observer/v2/svg-shape-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/inline-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-flattened-preserve-3d-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-occlusion-2.html`
- `external/wpt/intersection-observer/v2/3d-transform-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-negative-margin-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-image-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/scaled-target.html`
- `external/wpt/intersection-observer/v2/content-visibility-changes.html`
- `external/wpt/intersection-observer/v2/iframe-target.html`
- `external/wpt/intersection-observer/v2/border-shape-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-overlap-inset-occlusion.html`
- `external/wpt/intersection-observer/v2/z-index-changes.html`
- `external/wpt/intersection-observer/v2/delay-test.html`
- `external/wpt/intersection-observer/v2/simple-occlusion.html`
- `external/wpt/intersection-observer/v2/position-relative.html`
- `external/wpt/intersection-observer/v2/svg-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/box-reflect.html`
- `external/wpt/intersection-observer/v2/border-radius-shadow-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-text-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-dynamic-occlusion.html`
- `external/wpt/intersection-observer/v2/simple-occlusion-svg-foreign-object.html`
- `external/wpt/intersection-observer/v2/3d-transform-overflow-control-occlusion.html`
- `external/wpt/intersection-observer/v2/blur-filter.html`
- `external/wpt/intersection-observer/v2/box-shadow.html`
- `external/wpt/intersection-observer/v2/delay-without-track-visibility.html`
- `external/wpt/intersection-observer/v2/border-shape-occlusion.html`
- `external/wpt/intersection-observer/v2/text-editor-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-foreign-object-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/cross-origin-effects.sub.html`
- `external/wpt/intersection-observer/v2/nested-cross-origin.sub.html`
- `external/wpt/intersection-observer/v2/simple-effects.html`
- `external/wpt/intersection-observer/v2/video-poster-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/shared-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/border-radius-shadow-occlusion-replaced.html`
- `external/wpt/intersection-observer/v2/svg-group-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-root-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/animated-opacity.html`
- `external/wpt/intersection-observer/v2/gap-decorations-interior-cap-inset-occlusion.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/focus-element-crash.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/svg/painting/currentColor-override-pserver-fallback.svg`
- `external/wpt/svg/painting/marker-002.svg`
- `external/wpt/svg/painting/inner-outer-svg-overflow-auto.html`
- `external/wpt/svg/painting/inline-svg-resize-viewport-dependent-mask.html`
- `external/wpt/svg/painting/foreignObject-overflow.html`
- `external/wpt/svg/painting/negative-dashoffset-odd-dasharray.html`
- `external/wpt/svg/painting/marker-009.svg`
- `external/wpt/svg/painting/foreignObject-visible-overflow-negative-position.html`
- `external/wpt/svg/painting/svg-percent-stroke-width-viewbox-update.html`
- `external/wpt/svg/painting/color-mix-currentcolor-fill-stroke-repaint.html`
- `external/wpt/svg/painting/animated-dashoffset-odd-dasharray.html`
- `external/wpt/svg/painting/marker-008.svg`
- `external/wpt/svg/painting/text-mask-transform.html`
- `external/wpt/svg/painting/currentColor-override-pserver-stroke.svg`
- `external/wpt/svg/painting/marker-007.svg`
- `external/wpt/svg/painting/will-change-under-mask.html`
- `external/wpt/svg/painting/marker-orient-001.svg`
- `external/wpt/svg/painting/mask-containing-image-with-clip-path.svg`
- `external/wpt/svg/painting/fill-rule-no-interpolation.html`
- `external/wpt/svg/painting/paint-stroke.html`
- `external/wpt/svg/painting/color-interpolation-animation.html`
- `external/wpt/svg/painting/marker-with-mask-cycle-crash.html`
- `external/wpt/svg/painting/clip-path-use-dynamic-update-line.html`
- `external/wpt/svg/painting/svg-child-will-change-transform-invalidation.html`
- `external/wpt/svg/painting/clip-path-non-scaling-stroke-shrink.html`
- `external/wpt/svg/painting/currentColor-override-pserver-fill.svg`
- `external/wpt/svg/painting/marker-004.svg`
- `external/wpt/svg/painting/inheritance.svg`
- `external/wpt/svg/painting/text-clip-path-transform.html`
- `external/wpt/svg/painting/subpixel-clip-path-transform.html`
- `external/wpt/svg/painting/animations/stroke-width-composition.html`
- `external/wpt/svg/painting/animations/stroke-dasharray-composition.html`
- `external/wpt/svg/painting/animations/stroke-dashoffset-composition.html`
- `external/wpt/svg/painting/marker-001.svg`
- `external/wpt/svg/painting/marker-003.svg`
- `external/wpt/svg/painting/parsing/marker-start-computed.svg`
- `external/wpt/svg/painting/parsing/image-rendering-computed.svg`
- `external/wpt/svg/painting/parsing/text-rendering-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-width-invalid.svg`
- `external/wpt/svg/painting/parsing/text-rendering-valid.svg`
- `external/wpt/svg/painting/parsing/marker-invalid.svg`
- `external/wpt/svg/painting/parsing/shape-rendering-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-miterlimit-valid.svg`
- `external/wpt/svg/painting/parsing/marker-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-linecap-invalid.svg`
- `external/wpt/svg/painting/parsing/marker-start-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-linecap-valid.svg`
- `external/wpt/svg/painting/parsing/paint-order-valid.svg`
- `external/wpt/svg/painting/parsing/fill-opacity-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-dasharray-invalid.svg`
- `external/wpt/svg/painting/parsing/marker-shorthand.svg`
- `external/wpt/svg/painting/parsing/stroke-linecap-computed.svg`
- `external/wpt/svg/painting/parsing/fill-rule-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-miterlimit-computed.svg`
- `external/wpt/svg/painting/parsing/fill-rule-invalid.svg`
- `external/wpt/svg/painting/parsing/marker-mid-computed.svg`
- `external/wpt/svg/painting/parsing/fill-opacity-valid.svg`
- `external/wpt/svg/painting/parsing/image-rendering-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-dashoffset-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-width-valid.svg`
- `external/wpt/svg/painting/parsing/fill-rule-computed.svg`
- `external/wpt/svg/painting/parsing/marker-end-invalid.svg`
- `external/wpt/svg/painting/parsing/image-rendering-invalid.svg`
- `external/wpt/svg/painting/parsing/marker-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-dasharray-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-computed.svg`
- `external/wpt/svg/painting/parsing/marker-end-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-linejoin-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-linejoin-invalid.svg`
- `external/wpt/svg/painting/parsing/paint-order-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-miterlimit-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-opacity-invalid.svg`
- `external/wpt/svg/painting/parsing/color-interpolation-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-dashoffset-valid.svg`
- `external/wpt/svg/painting/parsing/fill-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-opacity-valid.svg`
- `external/wpt/svg/painting/parsing/fill-opacity-computed.svg`
- `external/wpt/svg/painting/parsing/color-interpolation-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-width-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-dashoffset-computed.svg`
- `external/wpt/svg/painting/parsing/shape-rendering-valid.svg`
- `external/wpt/svg/painting/parsing/marker-mid-invalid.svg`
- `external/wpt/svg/painting/parsing/fill-valid.svg`
- `external/wpt/svg/painting/parsing/paint-order-computed.svg`
- `external/wpt/svg/painting/parsing/color-interpolation-valid.svg`
- `external/wpt/svg/painting/parsing/marker-start-invalid.svg`
- `external/wpt/svg/painting/parsing/fill-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-linejoin-valid.svg`
- `external/wpt/svg/painting/parsing/text-rendering-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-opacity-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-dasharray-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-valid.svg`
- `external/wpt/svg/painting/parsing/marker-mid-valid.svg`
- `external/wpt/svg/painting/parsing/shape-rendering-computed.svg`
- `external/wpt/svg/painting/parsing/marker-end-valid.svg`
- `external/wpt/svg/painting/clip-path-use-dynamic-update.html`
- `external/wpt/svg/painting/currentcolor-fill-stroke-repaint.html`
- `external/wpt/svg/painting/color-interpolation-001.svg`
- `external/wpt/svg/painting/marker-with-clip-path-cycle-crash.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-a98-rgb.svg`
- `external/wpt/svg/painting/reftests/paint-fill-srgb-linear.svg`
- `external/wpt/svg/painting/reftests/mask-print.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-hsl-legacy.svg`
- `external/wpt/svg/painting/reftests/open-subpath-ends-meet-square-cap.tentative.html`
- `external/wpt/svg/painting/reftests/paint-fill-rgb-modern.svg`
- `external/wpt/svg/painting/reftests/paint-fill-a98-rgb.svg`
- `external/wpt/svg/painting/reftests/paint-order-001.svg`
- `external/wpt/svg/painting/reftests/text-shadow-02.html`
- `external/wpt/svg/painting/reftests/paint-fill-hwb.svg`
- `external/wpt/svg/painting/reftests/mask-percentage.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rgb-modern.svg`
- `external/wpt/svg/painting/reftests/paint-fill-hsl-legacy.svg`
- `external/wpt/svg/painting/reftests/paint-order-text-decorations.svg`
- `external/wpt/svg/painting/reftests/small-nested-viewbox.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rec2020.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-paint-server-transform.html`
- `external/wpt/svg/painting/reftests/paint-context-008.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-005.html`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-with-none-preserve-aspect-ratio.html`
- `external/wpt/svg/painting/reftests/marker-units-userspaceonuse-non-scaling-stroke.svg`
- `external/wpt/svg/painting/reftests/paint-fill-hex.svg`
- `external/wpt/svg/painting/reftests/visibility-collapse-001.html`
- `external/wpt/svg/painting/reftests/marker-units-strokewidth-non-scaling-stroke-bounds.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-display-p3.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-srgb.svg`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dashoffset-path-viewbox-update.html`
- `external/wpt/svg/painting/reftests/fill-change-leaves-other-shapes-in-place.svg`
- `external/wpt/svg/painting/reftests/paint-order-002.svg`
- `external/wpt/svg/painting/reftests/marker-units-strokewidth-non-scaling-stroke.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-006.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-oklab.svg`
- `external/wpt/svg/painting/reftests/pattern-external-reference.svg`
- `external/wpt/svg/painting/reftests/zero-scale-svg-transform-inside-g-tag.html`
- `external/wpt/svg/painting/reftests/symbol-in-mask.html`
- `external/wpt/svg/painting/reftests/marker-path-021.svg`
- `external/wpt/svg/painting/reftests/fallback-001.svg`
- `external/wpt/svg/painting/reftests/markers-orient-001.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-text-css-transform.html`
- `external/wpt/svg/painting/reftests/marker-implicit-subpaths.html`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dasharray-line-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-context-004.svg`
- `external/wpt/svg/painting/reftests/marker-path-003.svg`
- `external/wpt/svg/painting/reftests/percentage-attribute.svg`
- `external/wpt/svg/painting/reftests/paint-fill-rgb-legacy.svg`
- `external/wpt/svg/painting/reftests/paint-fill-display-p3.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-004.html`
- `external/wpt/svg/painting/reftests/markers-orient-002.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-xyz.svg`
- `external/wpt/svg/painting/reftests/marker-path-001.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-002.html`
- `external/wpt/svg/painting/reftests/marker-path-002.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-non-uniform-scale.html`
- `external/wpt/svg/painting/reftests/paint-fill-xyz.svg`
- `external/wpt/svg/painting/reftests/percentage.svg`
- `external/wpt/svg/painting/reftests/paint-fill-xyz-d50.svg`
- `external/wpt/svg/painting/reftests/fallback-002.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-010.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-hwb.svg`
- `external/wpt/svg/painting/reftests/large-transform-001.html`
- `external/wpt/svg/painting/reftests/paint-fill-rgb-legacy-percent.svg`
- `external/wpt/svg/painting/reftests/paint-fill-rec2020.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-lch.svg`
- `external/wpt/svg/painting/reftests/paint-fill-xyz-d65.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-outer-svg-transform.html`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-007.html`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dasharray-rect-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rgb-legacy.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-srgb-linear.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-oklch.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-009.html`
- `external/wpt/svg/painting/reftests/path-fill-after-many-edges.html`
- `external/wpt/svg/painting/reftests/open-subpath-ends-meet-round-cap.tentative.html`
- `external/wpt/svg/painting/reftests/paint-fill-prophoto-rgb.svg`
- `external/wpt/svg/painting/reftests/paint-fill-hsl.svg`
- `external/wpt/svg/painting/reftests/text-shadow-03.html`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dasharray-path-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-context-006.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-xyz-d50.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-001.html`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-003.html`
- `external/wpt/svg/painting/reftests/fill-local-url-with-base-001.html`
- `external/wpt/svg/painting/reftests/marker-path-012.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rgb-percent-rounding.svg`
- `external/wpt/svg/painting/reftests/paint-fill-lch.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-hex.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-hsl.svg`
- `external/wpt/svg/painting/reftests/paint-context-005.svg`
- `external/wpt/svg/painting/reftests/gradient-external-reference.svg`
- `external/wpt/svg/painting/reftests/paint-context-007.svg`
- `external/wpt/svg/painting/reftests/paint-fill-oklab.svg`
- `external/wpt/svg/painting/reftests/paint-order-003.svg`
- `external/wpt/svg/painting/reftests/paint-context-001.svg`
- `external/wpt/svg/painting/reftests/marker-external-reference.svg`
- `external/wpt/svg/painting/reftests/marker-context-fill-transform.html`
- `external/wpt/svg/painting/reftests/closed-subpath-join.html`
- `external/wpt/svg/painting/reftests/marker-orient-auto-closepath.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-prophoto-rgb.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-lab.svg`
- `external/wpt/svg/painting/reftests/paint-fill-srgb.svg`
- `external/wpt/svg/painting/reftests/paint-context-002.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rgb-legacy-percent.svg`
- `external/wpt/svg/painting/reftests/open-subpath-ends-meet-butt-cap.tentative.html`
- `external/wpt/svg/painting/reftests/paint-fill-oklch.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-xyz-d65.svg`
- `external/wpt/svg/painting/reftests/marker-data-uri-reference.svg`
- `external/wpt/svg/painting/reftests/paint-context-003.svg`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dashoffset-rect-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-fill-rgb-percent-rounding.svg`
- `external/wpt/svg/painting/reftests/marker-path-011.svg`
- `external/wpt/svg/painting/reftests/marker-path-013.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-precision-loss.html`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dashoffset-line-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-fill-lab.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-008.html`
- `external/wpt/svg/painting/scripted/marker-element-added.html`
- `external/wpt/svg/painting/scripted/SVGMarkerElement-orientType-synchronization.html`
- `external/wpt/svg/painting/scripted/paint-order-computed-value-01.svg`
- `external/wpt/svg/pservers/pattern-with-invalid-base-cloned-thcrash.html`
- `external/wpt/svg/pservers/inheritance.svg`
- `external/wpt/svg/pservers/radial-gradient-undefined-fx-fy.html`
- `external/wpt/svg/pservers/parsing/stop-opacity-invalid.svg`
- `external/wpt/svg/pservers/parsing/stop-color-computed.svg`
- `external/wpt/svg/pservers/parsing/stop-opacity-valid.svg`
- `external/wpt/svg/pservers/parsing/stop-color-valid.svg`
- `external/wpt/svg/pservers/parsing/stop-color-invalid.svg`
- `external/wpt/svg/pservers/parsing/stop-opacity-computed.svg`
- `external/wpt/svg/pservers/reftests/linear-gradient-transform-empty-attr.svg`
- `external/wpt/svg/pservers/reftests/gradient-transform-03.svg`
- `external/wpt/svg/pservers/reftests/gradient-color-interpolation.svg`
- `external/wpt/svg/pservers/reftests/pattern-inheritance-template-pattern-removed.svg`
- `external/wpt/svg/pservers/reftests/gradient-on-use-context-fill-after-font-size-change.html`
- `external/wpt/svg/pservers/reftests/css-color-visited-currentcolor-svg-fill.html`
- `external/wpt/svg/pservers/reftests/gradient-on-tspan-after-font-size-change.html`
- `external/wpt/svg/pservers/reftests/fill-fallback-none-1.svg`
- `external/wpt/svg/pservers/reftests/radialgradient-basic-003.svg`
- `external/wpt/svg/pservers/reftests/pattern-ancestor-transform-scale-change.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-01.svg`
- `external/wpt/svg/pservers/reftests/stop-color-currentcolor-dynamic-001.svg`
- `external/wpt/svg/pservers/reftests/pattern-text-01.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-none-3.svg`
- `external/wpt/svg/pservers/reftests/gradient-transform-02.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-none-2.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-invalid-uri.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-03.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-template-inheritance.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-currentcolor-2.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-currentcolor-1.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-02.svg`
- `external/wpt/svg/pservers/reftests/radialgradient-fully-overlapping.svg`
- `external/wpt/svg/pservers/reftests/percent-encoded-fragment-fill-stroke.html`
- `external/wpt/svg/pservers/reftests/stroke-fallback-invalid-uri.svg`
- `external/wpt/svg/pservers/reftests/pattern-target-bbox-change.svg`
- `external/wpt/svg/pservers/reftests/gradient-objectBoundingBox-absolute-units.svg`
- `external/wpt/svg/pservers/reftests/radial-gradient-transform-empty-attr.svg`
- `external/wpt/svg/pservers/reftests/pattern-viewbox-01.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-empty-attr.svg`
- `external/wpt/svg/pservers/reftests/percent-encoded-fragment-refs.html`
- `external/wpt/svg/pservers/reftests/radialgradient-basic-002.svg`
- `external/wpt/svg/pservers/reftests/gradient-transform-template-inheritance.svg`
- `external/wpt/svg/pservers/reftests/pattern-nested-different-scales.svg`
- `external/wpt/svg/pservers/reftests/gradient-transform-01.svg`
- `external/wpt/svg/pservers/scripted/svg-fill-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/svg/pservers/scripted/linear-gradient-transform-clear.svg`
- `external/wpt/svg/pservers/scripted/pattern-transform-clear.svg`
- `external/wpt/svg/pservers/scripted/radial-gradient-transform-clear.svg`
- `external/wpt/svg/pservers/scripted/stop-color-inheritance-currentcolor.svg`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected-paint.html`
- `wpt_internal/system-media-queries/network/network-contexts.html`
- `wpt_internal/system-media-queries/network/network-syntax.html`
- `wpt_internal/system-media-queries/network/network-frames.html`
- `wpt_internal/system-media-queries/network/network.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`
- `wpt_internal/system-media-queries/keyboard/keyboard.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`
- `wpt_internal/system-media-queries/keyboard/keyboard-policy.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-screenshot.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`
- `wpt_internal/system-media-queries/screen-capture/screen-capture-display-media.https.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`
- `wpt_internal/system-media-queries/window-focus/window-focus.html`
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`
- `wpt_internal/system-media-queries/privacy-protections/painted-paint-servers.https.html`
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`
- `wpt_internal/system-media-queries/platform/platform-contexts.html`
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`
- `wpt_internal/system-media-queries/platform/platform-syntax.html`
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`
- `wpt_internal/system-media-queries/platform/platform.https.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`
- `wpt_internal/system-media-queries/edge-cases.html`
- `fast/media/mq-valueless.html`
- `fast/media/mq-color-index-01.html`
- `fast/media/mq-relative-constraints-10.html`
- `fast/media/import-media-01.html`
- `fast/media/mq-display-mode-fullscreen.html`
- `fast/media/media-svg-crash.html`
- `fast/media/mq-invalid-syntax-05.html`
- `fast/media/mq-simple-neg-query-05.html`
- `fast/media/mq-aspect-ratio-overflow.html`
- `fast/media/mq-max-pixel-ratio.html`
- `fast/media/mq-relative-constraints-04.html`
- `fast/media/mq-simple-neg-query-03.html`
- `fast/media/mq-invalid-media-type.html`
- `fast/media/mq-resolution-dpi-dpcm-warning.html`
- `fast/media/mq-size-include-scrollbars.html`
- `fast/media/media-query-list-dom-events.html`
- `fast/media/mq-pixel-ratio.html`
- `fast/media/mq-js-media-except-03.html`
- `fast/media/mq-compound-query-03.html`
- `fast/media/mq-unknown-ident-values.html`
- `fast/media/mq-width-on-zoom.html`
- `fast/media/readystate-update-in-detached-context.html`
- `fast/media/mq-simple-query-02.html`
- `fast/media/mq-invalid-media-feature-01.html`
- `fast/media/media-query-list-missing-arguments.html`
- `fast/media/empty-media-rule.html`
- `fast/media/mq-pixel-ratio-print.html`
- `fast/media/mq-aspect-ratio.html`
- `fast/media/mq-scan-02.html`
- `fast/media/media-type-syntax-01.html`
- `fast/media/mq-compound-query-02.html`
- `fast/media/move-video-to-new-document-crash.html`
- `fast/media/invalid-lengths.html`
- `fast/media/mq-js-media-except-01.html`
- `fast/media/implicit-media-all.html`
- `fast/media/mq-simple-query-03.html`
- `fast/media/mq-display-mode.html`
- `fast/media/mq-width-absolute-01.html`
- `fast/media/mq-relative-constraints-05.html`
- `fast/media/lifetime.html`
- `fast/media/mq-simple-neg-query-01.html`
- `fast/media/mq-parsing.html`
- `fast/media/mq-invalid-syntax-02.html`
- `fast/media/media-descriptor-syntax-05.html`
- `fast/media/mq-invalid-syntax-03.html`
- `fast/media/media-query-list-01.html`
- `fast/media/mq-simple-query-04.html`
- `fast/media/mq-transform-02.html`
- `fast/media/mq-width-absolute-04.html`
- `fast/media/media-query-overflow-value.html`
- `fast/media/mq-compound-query-01.html`
- `fast/media/viewport-media-query-synchronous.html`
- `fast/media/mq-resolution-pagezoom.html`
- `fast/media/media-query-invalid-value.html`
- `fast/media/mq-width-pagezoom.html`
- `fast/media/media-descriptor-syntax-03.html`
- `fast/media/mq-simple-neg-query-04.html`
- `fast/media/mq-relative-constraints-07.html`
- `fast/media/media-feature-monochrome.html`
- `fast/media/mq-invalid-syntax-04.html`
- `fast/media/mq-relative-constraints-09.html`
- `fast/media/mq-pointer.html`
- `fast/media/mq-orientation.html`
- `fast/media/media-descriptor-syntax-04.html`
- `fast/media/media-query-listener-gc.html`
- `fast/media/update-media-query-css-parser.html`
- `fast/media/mq-viewport-units.html`
- `fast/media/mq-width-absolute-02.html`
- `fast/media/mq-js-stylesheet-media-03.html`
- `fast/media/media-query-list-callback.html`
- `fast/media/mq-hover.html`
- `fast/media/mq-simple-neg-query-02.html`
- `fast/media/media-query-and.html`
- `fast/media/media-query-list-detached-document.html`
- `fast/media/mq-compound-query-04.html`
- `fast/media/mq-min-constraint.html`
- `fast/media/mq-js-stylesheet-media-02.html`
- `fast/media/mq-color-gamut-api.html`
- `fast/media/mq-invalid-media-feature-04.html`
- `fast/media/mq-color-index-02.html`
- `fast/media/content-visibility-video-insert-crash.html`
- `fast/media/mq-relative-constraints-06.html`
- `fast/media/mq-grid-01.html`
- `fast/media/media-descriptor-syntax-06.html`
- `fast/media/mq-with-screen-size-in-physical-pixels-quirk.html`
- `fast/media/mq-compound-query-05.html`
- `fast/media/mq-relative-constraints-02.html`
- `fast/media/mq-scan-01.html`
- `fast/media/media-query-list-listener.html`
- `fast/media/media-query-list-syntax.html`
- `fast/media/media-query-list-listener-ordering.html`
- `fast/media/matchmedium-query-api.html`
- `fast/media/color-does-not-include-alpha.html`
- `fast/media/mq-resolution.html`
- `fast/media/media-descriptor-syntax-01.html`
- `fast/media/mq-min-pixel-ratio.html`
- `fast/media/mq-relative-constraints-03.html`
- `fast/media/HTMLMediaElement-construction-in-detached-document.html`
- `fast/media/media-element-move-to-new-document-crash.html`
- `fast/media/media-descriptor-syntax-02.html`
- `fast/media/mq-relative-constraints-08.html`
- `fast/media/mq-js-media-forward-syntax.html`
- `fast/media/mq-grid-02.html`
- `fast/media/viewport-media-query.html`
- `fast/media/mq-simple-query-05.html`
- `fast/media/mq-invalid-syntax-01.html`
- `fast/media/print-restores-previous-mediatype.html`
- `fast/media/mq-invalid-media-feature-02.html`
- `fast/media/mq-invalid-media-feature-03.html`
- `fast/media/mq-width-absolute-03.html`
- `fast/media/mq-js-stylesheet-media-04.html`
- `fast/media/mq-js-stylesheet-media-01.html`
- `fast/media/mq-append-delete.html`
- `fast/media/media-type-syntax-02.html`
- `fast/media/mq-js-update-media.html`
- `fast/media/resolution-change-on-page-zoom.html`
- `fast/media/mq-simple-query-01.html`
- `fast/media/monochrome.html`
- `fast/media/mq-js-media-except-02.html`
- `inspector-protocol/emulation/restore-emulated-media-on-disconnect.js`
- `inspector-protocol/emulation/set-css-media-feature-override.js`
- `inspector-protocol/emulation/system-media-queries-developer-tools.js`
- `svg/custom/use-invalid-style.svg`
- `svg/custom/object-sizing-explicit-height.xhtml`
- `svg/custom/clipped-outline.svg`
- `svg/custom/getBBox-perpendicular-polyline.svg`
- `svg/custom/elementTimeControl-nan-crash.html`
- `svg/custom/pattern-userSpaceOnUse-userToBaseTransform.xhtml`
- `svg/custom/object-current-scale.html`
- `svg/custom/use-nested-missing-target-added.svg`
- `svg/custom/manually-parsed-svg-allowed-in-dashboard.html`
- `svg/custom/textPath-path-change2-pattern.svg`
- `svg/custom/use-event-handler-on-referenced-element-addEventListener.svg`
- `svg/custom/bug78700.svg`
- `svg/custom/viewport-resource-inval.svg`
- `svg/custom/path-textPath-simulation.svg`
- `svg/custom/missing-xlink.svg`
- `svg/custom/textPath-change-reference.svg`
- `svg/custom/color-stop-traversal.svg`
- `svg/custom/non-scaling-stroke.svg`
- `svg/custom/text-dom-01-f.svg`
- `svg/custom/svg-parse-overflow-3.html`
- `svg/custom/visibility-override-mask.svg`
- `svg/custom/gradient-stop-outside-gradient.html`
- `svg/custom/non-scaling-stroke-update.svg`
- `svg/custom/textPath-change-id2.svg`
- `svg/custom/use-crash-pending-resource.svg`
- `svg/custom/use-on-disallowed-foreign-object-4.svg`
- `svg/custom/fragment-navigation-01.html`
- `svg/custom/circular-marker-reference-2.svg`
- `svg/custom/text-tref-03-b-dynamic.svg`
- `svg/custom/mask-on-multiple-objects.svg`
- `svg/custom/svg-fonts-unloaded-segment.html`
- `svg/custom/shadow-dom-resource-reference-2.html`
- `svg/custom/zoomed-letter-spacing.html`
- `svg/custom/display-table-caption-text.svg`
- `svg/custom/use-href-null-ns-precedence-dynamic.html`
- `svg/custom/font-platformDestroy-crash.svg`
- `svg/custom/struct-use-09-b.svg`
- `svg/custom/foreignobject-crash-with-absolute-positioned-children.svg`
- `svg/custom/use-crash-in-non-wellformed-document.svg`
- `svg/custom/use-shadow-root-parent-removal.svg`
- `svg/custom/js-update-image-and-display.svg`
- `svg/custom/mask-excessive-malloc.svg`
- `svg/custom/disallowed-text-content-rendering.svg`
- `svg/custom/text-tref-03-b-dynamic2.svg`
- `svg/custom/use-crash-when-href-change.svg`
- `svg/custom/getBoundingClientRect.xhtml`
- `svg/custom/object-no-size-attributes.xhtml`
- `svg/custom/svg-image-initial-size.html`
- `svg/custom/use-attribute-invalidations.html`
- `svg/custom/empty-mask.svg`
- `svg/custom/use-rebuild-resources-crash.svg`
- `svg/custom/svg-length-rem-crash.html`
- `svg/custom/masking-clipping-hidpi.svg`
- `svg/custom/embedded-svg-allowed-in-dashboard.xml`
- `svg/custom/clone-node.html`
- `svg/custom/clip-path-referencing-use.svg`
- `svg/custom/pattern-scaling.svg`
- `svg/custom/use-nested-disallowed-target.svg`
- `svg/custom/textPath-remove-path.svg`
- `svg/custom/getscreenctm-in-mixed-content.xhtml`
- `svg/custom/resources-svgdom-invalidation-crash.svg`
- `svg/custom/favicon-link.svg`
- `svg/custom/smil-in-shadow-tree-crash.html`
- `svg/custom/use-on-non-svg-namespaced-element.svg`
- `svg/custom/use-transfer-width-height-properties-to-svg2.svg`
- `svg/custom/use-cycle-with-attr-eventhandler.html`
- `svg/custom/feComponentTransfer-Linear.svg`
- `svg/custom/invalid-transforms.svg`
- `svg/custom/js-update-image-and-display3.svg`
- `svg/custom/svg-use-style-float-crash.svg`
- `svg/custom/pattern-3-step-cycle.html`
- `svg/custom/text-ctm.svg`
- `svg/custom/use-css-no-effect-on-shadow-tree.svg`
- `svg/custom/pointer-events-invalid-fill.svg`
- `svg/custom/use-href-change-local-to-invalid-remote.html`
- `svg/custom/marker-opacity.svg`
- `svg/custom/inline-svg-use-available-width.html`
- `svg/custom/animate-motion-crash.svg`
- `svg/custom/pattern-y-offset.svg`
- `svg/custom/path-getTotalLength.svg`
- `svg/custom/baseval-animval-equality.svg`
- `svg/custom/load-svgfragments-inserted-after-docload.html`
- `svg/custom/pattern-within-other-pattern.html`
- `svg/custom/display-table-caption-foreignObject.svg`
- `svg/custom/pan-direction.svg`
- `svg/custom/pattern-size-bigger-than-target-size.svg`
- `svg/custom/pointer-events-on-svg-with-pointer.xhtml`
- `svg/custom/svg-fixed-position.svg`
- `svg/custom/svgdom-manipulation-of-svg-root-width-before-attach.html`
- `svg/custom/gradient-rgba-stop-color-w-opacity-3.svg`
- `svg/custom/object-sizing-no-width-height.xhtml`
- `svg/custom/draw-image-crash.html`
- `svg/custom/duplicate-ids-addition.html`
- `svg/custom/svgsvgelement-ctm5.xhtml`
- `svg/custom/zoomed-mixed-scripts.html`
- `svg/custom/use-href-null-ns-precedence.html`
- `svg/custom/resource-nesting-layout-cycle-2.html`
- `svg/custom/preserve-aspect-ratio-syntax.svg`
- `svg/custom/use-shadow-tree-inline-event-handler-use-counter.html`
- `svg/custom/display-none-a-does-not-stop-focus-navigation.html`
- `svg/custom/transform-with-ending-space.svg`
- `svg/custom/clip-synthetic-node.html`
- `svg/custom/svg-root-padding-left.html`
- `svg/custom/getsvgdocument-null.html`
- `svg/custom/inline-style-overrides-markers.svg`
- `svg/custom/duplicate-ids.html`
- `svg/custom/use-event-retargeting.html`
- `svg/custom/non-opaque-filters.svg`
- `svg/custom/radialGradient-focal-radius.svg`
- `svg/custom/use-dynamic-append.svg`
- `svg/custom/feComponentTransfer-Table.svg`
- `svg/custom/use-on-g-containing-foreignObject-and-image.svg`
- `svg/custom/transformedMaskFails.svg`
- `svg/custom/use-dynamic-attribute-setting.html`
- `svg/custom/rounded-rects.svg`
- `svg/custom/grayscale-gradient-mask.svg`
- `svg/custom/use-href-attr-removal-crash.html`
- `svg/custom/use-transfer-width-height-properties-to-svg1.svg`
- `svg/custom/recursive-use.svg`
- `svg/custom/mouse-move-on-svg-container-standalone.svg`
- `svg/custom/text-gradient-no-content.svg`
- `svg/custom/use-nested-sibling-symbols.html`
- `svg/custom/subpaths-moveto-only-rendering.svg`
- `svg/custom/gradient-stop-display-none-crash.svg`
- `svg/custom/dasharrayOrigin.svg`
- `svg/custom/textPath-assert.svg`
- `svg/custom/use-transfer-width-height-properties-to-symbol.svg`
- `svg/custom/use-recalcStyle-crash.svg`
- `svg/custom/createImageElement2.xhtml`
- `svg/custom/animate-pause-resume.html`
- `svg/custom/dynamic-empty-path.svg`
- `svg/custom/default-font-settings.svg`
- `svg/custom/text-x-override-in-tspan-child.svg`
- `svg/custom/feDisplacementMap-invalid-selector.svg`
- `svg/custom/filter-css-transform-resolution.html`
- `svg/custom/transform-scale-parse.svg`
- `svg/custom/xml-stylesheet.svg`
- `svg/custom/assert-on-node-removal.html`
- `svg/custom/marker-referencePoint.svg`
- `svg/custom/pending-resource-leak.svg`
- `svg/custom/linking-a-03-b-all.svg`
- `svg/custom/use-xy-property-mutation.html`
- `svg/custom/use-referencing-animation-crash.html`
- `svg/custom/large-bounding-box-percents.svg`
- `svg/custom/marker-degenerate-cubic-segment.html`
- `svg/custom/pointer-events-on-svg-without-pointer.xhtml`
- `svg/custom/use-listener-append-crash.html`
- `svg/custom/resource-invalidation-crash.svg`
- `svg/custom/create-metadata-element.svg`
- `svg/custom/linking-a-03-b-transform.svg`
- `svg/custom/xlink-custom-namespace.svg`
- `svg/custom/pattern-no-pixelation.svg`
- `svg/custom/load-image-removed-in-onload.html`
- `svg/custom/use-display-none.svg`
- `svg/custom/use-nested-children.svg`
- `svg/custom/getscreenctm-in-scrollable-div-area-nested.xhtml`
- `svg/custom/use-nested-notarget.svg`
- `svg/custom/mask-changes.svg`
- `svg/custom/pattern-false-resource-cycle.html`
- `svg/custom/pattern-empty-bbox-1.html`
- `svg/custom/fractional-rects.svg`
- `svg/custom/createelement.svg`
- `svg/custom/empty-className-baseVal-crash.html`
- `svg/custom/use-on-disallowed-foreign-object-1.svg`
- `svg/custom/svg-root-padding-border-margin.html`
- `svg/custom/root-container-opacity-clip-viewBox.svg`
- `svg/custom/symbol-zoom.html`
- `svg/custom/attribute-default-value-after-removal.html`
- `svg/custom/path-update.svg`
- `svg/custom/pattern-with-transformation.svg`
- `svg/custom/filter-on-svgimage.svg`
- `svg/custom/svg-createsvgtransform-type.html`
- `svg/custom/use-nested-disallowed-target-on-inner.svg`
- `svg/custom/textPath-modify-child-pattern.svg`
- `svg/custom/focus-ring.svg`
- `svg/custom/gradient-stop-corner-cases.svg`
- `svg/custom/use-remove-referenced.html`
- `svg/custom/zoomed-ex-em-font-sizes.html`
- `svg/custom/use-recursion-4.svg`
- `svg/custom/SVGNumber-interface.svg`
- `svg/custom/use-transfer-width-height-properties-to-symbol2.svg`
- `svg/custom/keySplines-parsing-error.html`
- `svg/custom/textPath-change-id-pattern.svg`
- `svg/custom/dominant-baseline-hanging.svg`
- `svg/custom/webkit-transform-crash.html`
- `svg/custom/a-focus-by-tab-offscreen.html`
- `svg/custom/clip-path-document-change-assert.html`
- `svg/custom/document-all-includes-svg.html`
- `svg/custom/display-table-caption-inherit-foreignObject.xhtml`
- `svg/custom/painting-marker-07-f-inherit.svg`
- `svg/custom/hover-default-fill.svg`
- `svg/custom/use-move-to-offset.svg`
- `svg/custom/viewBox-empty.html`
- `svg/custom/svg-image-par-none-zero-intrinsic-size.html`
- `svg/custom/use-forward-refs.svg`
- `svg/custom/use-recursion-2.svg`
- `svg/custom/attribute-namespace-check.svg`
- `svg/custom/textPath-set-id.svg`
- `svg/custom/clamped-masking-clipping.svg`
- `svg/custom/large-image-pattern-crash.html`
- `svg/custom/multiple-resource-cycles.html`
- `svg/custom/use-referencing-style-crash.svg`
- `svg/custom/polyline-invalid-points.svg`
- `svg/custom/invalid-ctm.svg`
- `svg/custom/boundingBox.html`
- `svg/custom/use-on-disallowed-foreign-object-3.svg`
- `svg/custom/svg-fonts-no-latin-glyph.html`
- `svg/custom/viewport-clippath-invalidation.html`
- `svg/custom/invisible-text-after-scrolling.xhtml`
- `svg/custom/marker-degenerate-quadratic-segment.html`
- `svg/custom/use-transfer-width-height-properties-to-svg.svg`
- `svg/custom/fill-fallback-after-reattach-and-removal.html`
- `svg/custom/pattern-3-step-cycle-dynamic-3.html`
- `svg/custom/transformed-pattern-clamp-svg-root.svg`
- `svg/custom/non-scaling-stroke-on-empty-shapes.html`
- `svg/custom/tiling-regular-hexagonal-crash.svg`
- `svg/custom/svg-pending-twice.html`
- `svg/custom/use-href-update-crash.svg`
- `svg/custom/svg-modify-currentTranslate.html`
- `svg/custom/textPath-change-reference-using-baseval-pattern.svg`
- `svg/custom/image-clipped-hit.svg`
- `svg/custom/svg2-loadevents-normal.svg`
- `svg/custom/textPath-path-change-pattern.svg`
- `svg/custom/linking-a-03-b-zoomAndPan.svg`
- `svg/custom/pointer-events-with-linecaps-and-miterlimits.xhtml`
- `svg/custom/opacity-overflow.svg`
- `svg/custom/text-image-opacity.svg`
- `svg/custom/mutation-text-transform-crash.html`
- `svg/custom/grayscale-gradient-mask-2.svg`
- `svg/custom/a-focus-by-tab.html`
- `svg/custom/svg-xml-dom-sync.html`
- `svg/custom/visibility-override-filter.svg`
- `svg/custom/non-circular-marker-reference.svg`
- `svg/custom/use-tref-crash.svg`
- `svg/custom/use-nested-missing-target.svg`
- `svg/custom/xlink-prefix-in-attributes.html`
- `svg/custom/SVGMatrix-interface.svg`
- `svg/custom/textPath-change-reference2-pattern.svg`
- `svg/custom/pattern-rotate-gaps.svg`
- `svg/custom/display-none.svg`
- `svg/custom/svg-allowed-in-dashboard-object.html`
- `svg/custom/image-small-width-height.svg`
- `svg/custom/use-external-local-fill.html`
- `svg/custom/text-zoom.xhtml`
- `svg/custom/shadow-dom-resource-reference.html`
- `svg/custom/text-letter-spacing.svg`
- `svg/custom/use-nested-external-href.html`
- `svg/custom/g-outside-svg.html`
- `svg/custom/svg-image-par-none-no-intrinsic-size.html`
- `svg/custom/animate-reference-crash.html`
- `svg/custom/textPath-change-id.svg`
- `svg/custom/animate-disallowed-use-element.svg`
- `svg/custom/use-extern-href.svg`
- `svg/custom/animate-disallowed-mask-element.svg`
- `svg/custom/getscreenctm-in-scrollable-svg-area.xhtml`
- `svg/custom/pointer-events-on-rounded-rect.xhtml`
- `svg/custom/empty-viewbox-attr.svg`
- `svg/custom/gradient-transform-invalid.svg`
- `svg/custom/pattern-3-step-cycle-dynamic-2.html`
- `svg/custom/click-overflowing-element.html`
- `svg/custom/resources-css-scaled.html`
- `svg/custom/size-follows-container-size.html`
- `svg/custom/clip-path-with-css-transform-1.svg`
- `svg/custom/mask-with-all-units.svg`
- `svg/custom/pattern-skew-transformed.svg`
- `svg/custom/js-svg-constructors.svg`
- `svg/custom/pending-resource-leak-2.svg`
- `svg/custom/polyline-hittest.svg`
- `svg/custom/baseuri-href.html`
- `svg/custom/use-invalidate-click-crash.xhtml`
- `svg/custom/getSubStringLength.html`
- `svg/custom/inner-svg-hit-test.svg`
- `svg/custom/no-fixed-in-svg-assert.html`
- `svg/custom/pattern-directly-and-indirectly-referenced.svg`
- `svg/custom/invalid-dasharray.svg`
- `svg/custom/use-event-handler-on-referenced-element.svg`
- `svg/custom/convolution-crash.svg`
- `svg/custom/multiple-title-elements.svg`
- `svg/custom/use-modify-target-symbol.svg`
- `svg/custom/marker-changes.svg`
- `svg/custom/textPath-change-reference-using-baseval.svg`
- `svg/custom/linking-uri-01-b.svg`
- `svg/custom/viewport-update.svg`
- `svg/custom/pattern-in-defs.svg`
- `svg/custom/foreignObject-font-size-on-zoom.html`
- `svg/custom/use-href-null-ns.html`
- `svg/custom/path-arc-invalid.html`
- `svg/custom/zero-path-square-cap-rendering.svg`
- `svg/custom/css-pixels-dpi.svg`
- `svg/custom/style-attribute-font-size.svg`
- `svg/custom/duplicate-ids-addition-before.html`
- `svg/custom/use-recursion-1.svg`
- `svg/custom/image-with-attr-change-after-delete-crash.html`
- `svg/custom/svg2-loadevents-capturing.svg`
- `svg/custom/massive-coordinates.svg`
- `svg/custom/pattern-content-cycle-w-resourceless-container.html`
- `svg/custom/visibility-enable-on-svg-element-contained-viewport-size.html`
- `svg/custom/use-nested-transform.svg`
- `svg/custom/use-in-symbol-with-offset.svg`
- `svg/custom/coords-relative-units-transforms.svg`
- `svg/custom/getscreenctm-in-mixed-content2.xhtml`
- `svg/custom/font-face-move.svg`
- `svg/custom/html-document-set-title.html`
- `svg/custom/getBBox-perpendicular-polygon.svg`
- `svg/custom/transform-removeAttributeNS.svg`
- `svg/custom/stroked-pattern.svg`
- `svg/custom/dynamic-viewBox.svg`
- `svg/custom/unattached-pattern-crash.svg`
- `svg/custom/text-rotation.svg`
- `svg/custom/SVGRect-without-rx-or-ry.svg`
- `svg/custom/getBBox-empty-container.html`
- `svg/custom/symbol-viewport-element-crash.svg`
- `svg/custom/focus-event-handling-keyboard.xhtml`
- `svg/custom/invalid-filter-reference-and-opacity-crash.html`
- `svg/custom/use-on-g-containing-symbol.html`
- `svg/custom/tref-clone-crash.html`
- `svg/custom/rootmost-svg-xy-attrs.xhtml`
- `svg/custom/tearoffs-with-tearoffs.html`
- `svg/custom/resource-nesting-layout-cycle-1.svg`
- `svg/custom/animateMotion-path-change-crash.svg`
- `svg/custom/use-crash-using-children-before-destroy.svg`
- `svg/custom/container-opacity-clip-viewBox.svg`
- `svg/custom/use-animation-in-fill.html`
- `svg/custom/svgsvgelement-ctm4.xhtml`
- `svg/custom/pattern-referencing-preserve-aspect-ratio.svg`
- `svg/custom/crash-textPath-attributes.html`
- `svg/custom/radial-gradient-with-outstanding-focalPoint.svg`
- `svg/custom/small-rect-scale.svg`
- `svg/custom/path-multiple-movetos.svg`
- `svg/custom/use-cycle-detection.html`
- `svg/custom/bad-attributeName-crash.html`
- `svg/custom/svg-image-container-size.html`
- `svg/custom/marker-empty-path.svg`
- `svg/custom/image-rescale.svg`
- `svg/custom/duplicate-ids-style-change.html`
- `svg/custom/dominant-baseline-modes.svg`
- `svg/custom/font-face-name-without-name-attr.svg`
- `svg/custom/fill-update.svg`
- `svg/custom/sheet-title.svg`
- `svg/custom/visibility-enable-on-svg-element-contained-border-radius.html`
- `svg/custom/use-referencing-indirectly-itself.svg`
- `svg/custom/percent-size-zoom.svg`
- `svg/custom/visibility-enable-on-svg-element.html`
- `svg/custom/load-non-wellformed.svg`
- `svg/custom/broken-internal-references.svg`
- `svg/custom/duplicate-ids-removal.html`
- `svg/custom/image-clip-taints-state.html`
- `svg/custom/evt-onload.svg`
- `svg/custom/pattern-3-step-cycle-dynamic-1.html`
- `svg/custom/manually-parsed-embedded-svg-allowed-in-dashboard.html`
- `svg/custom/gradient-in-symbol.svg`
- `svg/custom/svg-parse-overflow-1.html`
- `svg/custom/gradient-attr-update.svg`
- `svg/custom/transformed-text-pattern.html`
- `svg/custom/gradient-userSpaceOnUse-with-percentage.svg`
- `svg/custom/crash-inline-container-client.html`
- `svg/custom/gradient-with-1d-boundingbox.svg`
- `svg/custom/svg-self-closing-use.html`
- `svg/custom/poly-identify.svg`
- `svg/custom/object-sizing.xhtml`
- `svg/custom/feComponentTransfer-Discrete.svg`
- `svg/custom/textPath-insert-path.svg`
- `svg/custom/use-event-handler-on-referenced-element-hierarchy.svg`
- `svg/custom/use-symbol-overflow.svg`
- `svg/custom/reference-cycle.svg`
- `svg/custom/textPath-change-reference2.svg`
- `svg/custom/use-xy-presentation-attributes.html`
- `svg/custom/linking-a-03-b-viewTarget.svg`
- `svg/custom/textPath-change-id2-pattern.svg`
- `svg/custom/system-language-crash.html`
- `svg/custom/circle-update-to-empty.html`
- `svg/custom/shape-rendering.svg`
- `svg/custom/transform-ignore-after-invalid.svg`
- `svg/custom/path-bbox-update.html`
- `svg/custom/mask-inside-defs.svg`
- `svg/custom/nested-svg-load-events.svg`
- `svg/custom/createImageElement.svg`
- `svg/custom/text-xy-updates.svg`
- `svg/custom/focus-ring-vrl.svg`
- `svg/custom/viewport-update2.svg`
- `svg/custom/svg-viewBox-dynamic.html`
- `svg/custom/control-points-for-S-and-T.svg`
- `svg/custom/zoomed-word-spacing.html`
- `svg/custom/textPath-change-reference-pattern.svg`
- `svg/custom/path-moveto-only-rendering.svg`
- `svg/custom/textPath-change-reference2-using-baseval-pattern.svg`
- `svg/custom/feComponentTransfer-Gamma.svg`
- `svg/custom/use-on-disallowed-foreign-object-5.svg`
- `svg/custom/use-nested-missing-target-removed.svg`
- `svg/custom/image-href.html`
- `svg/custom/svg-length-value-crash.svg`
- `svg/custom/inline-text-zero-length.svg`
- `svg/custom/invalid-text-content.svg`
- `svg/custom/use-css-events.svg`
- `svg/custom/textPath-change-reference2-using-baseval.svg`
- `svg/custom/use-multiple-pending-resources.svg`
- `svg/custom/text-x-dx-lists.svg`
- `svg/custom/svg-features.html`
- `svg/custom/svg-image-par-none-viewbox-no-intrinsic-size.html`
- `svg/custom/use-nested-symbol-viewport.html`
- `svg/custom/linking-a-03-b-viewBox-transform.svg`
- `svg/custom/use-on-use-with-child.svg`
- `svg/custom/svgpolyparser-extra-space.svg`
- `svg/custom/bug78807.svg`
- `svg/custom/clip-path-with-transform.svg`
- `svg/custom/getClientRects.html`
- `svg/custom/circular-marker-reference-4.svg`
- `svg/custom/oversized-pattern-scale.svg`
- `svg/custom/title-assertion.html`
- `svg/custom/animate-svgsvgelement.html`
- `svg/custom/inline-style-overrides-clipPath.svg`
- `svg/custom/focus-ring-2.svg`
- `svg/custom/width-full-percentage.svg`
- `svg/custom/use-external-dynamic-base-change.html`
- `svg/custom/stf-container-with-intrinsic-ratio-svg.html`
- `svg/custom/animation-currentColor.svg`
- `svg/custom/pattern-reference.svg`
- `svg/custom/circular-clip-path-references-crash.svg`
- `svg/custom/circular-marker-reference-1.svg`
- `svg/custom/use-child-change-by-parser.html`
- `svg/custom/path-getTotalLength-on-big-segment-crash.svg`
- `svg/custom/dominant-baseline-inherit.svg`
- `svg/custom/mouse-move-on-svg-root-standalone.svg`
- `svg/custom/scroll-to-anchor-in-symbol.svg`
- `svg/custom/use-referencing-itself.svg`
- `svg/custom/mouse-move-on-svg-root.xhtml`
- `svg/custom/use-invalid-html.xhtml`
- `svg/custom/svg-fonts-in-text-controls.html`
- `svg/custom/dominant-baseline-propagation-crash.html`
- `svg/custom/nested-pattern-boundingBoxModeContent.svg`
- `svg/custom/SVGRect-interface.svg`
- `svg/custom/use-multiple-on-nested-disallowed-font.html`
- `svg/custom/svg-parse-overflow-2.html`
- `svg/custom/textPath-path-change2.svg`
- `svg/custom/svgsvgelement-ctm2.xhtml`
- `svg/custom/viewBox-hit.svg`
- `svg/custom/object-sizing-explicit-width-height.xhtml`
- `svg/custom/simpleCDF.xml`
- `svg/custom/image-svgload-after-docload.html`
- `svg/custom/viewbox-syntax.svg`
- `svg/custom/pattern-inherit-remove-and-reattach.html`
- `svg/custom/click-internal-anchor-with-use-crash.xhtml`
- `svg/custom/disallow-non-lengths-in-attrs.html`
- `svg/custom/element-instance-held-by-js-crash.svg`
- `svg/custom/inner-percent.svg`
- `svg/custom/svg-fonts-with-no-element-reference.html`
- `svg/custom/poly-points-attribute-changes.svg`
- `svg/custom/pattern-3-step-cycle-dynamic-4.html`
- `svg/custom/SVGException.html`
- `svg/custom/use-href-percent-encoding.html`
- `svg/custom/window-named-item-lookup.html`
- `svg/custom/mixed-percent-size-zoom.svg`
- `svg/custom/image-rescale-clip.html`
- `svg/custom/outline-stacking.svg`
- `svg/custom/use-image-in-g.svg`
- `svg/custom/fill-opacity-rgba.svg`
- `svg/custom/rgba-color-outline.svg`
- `svg/custom/svgsvgelement-ctm3.xhtml`
- `svg/custom/fill-opacity-hsl.svg`
- `svg/custom/getBBox-use.html`
- `svg/custom/junk-data.svg`
- `svg/custom/polyline-points-crash.html`
- `svg/custom/textPath-startoffset.svg`
- `svg/custom/conditional-processing-outside-switch.svg`
- `svg/custom/svgsvgelement-ctm.xhtml`
- `svg/custom/touch-events.html`
- `svg/custom/class-baseValue.svg`
- `svg/custom/use-font-face-crash.svg`
- `svg/custom/foreign-object-skew.svg`
- `svg/custom/use-recursion-3.svg`
- `svg/custom/global-constructors.html`
- `svg/custom/use-cycle-with-attr-eventhandler-nested.html`
- `svg/custom/visibility-override-clip.svg`
- `svg/custom/currentColor-on-color.html`
- `svg/custom/use-non-existing-symbol-crash.svg`
- `svg/custom/viewport-clip.svg`
- `svg/custom/acid3-test-77.html`
- `svg/custom/gradient-rgba-stop-color-w-opacity-2.svg`
- `svg/custom/new-image-is-html-element.svg`
- `svg/custom/crash-text-in-textpath.svg`
- `svg/custom/textPath-remove-path-pattern.svg`
- `svg/custom/transform-invalid.svg`
- `svg/custom/load-image-reparented-in-onload.html`
- `svg/custom/getscreenctm-in-scrollable-div-area.xhtml`
- `svg/custom/svg2-loadevents-normal-displaynone.svg`
- `svg/custom/crisp-edges-leak.svg`
- `svg/custom/tabindex-order.html`
- `svg/custom/use-nested.svg`
- `svg/custom/mask-colorspace.svg`
- `svg/custom/use-property-changes-through-svg-dom.svg`
- `svg/custom/SVGRect-without-rx-or-ry-in-css-style.svg`
- `svg/custom/events-in-shadow-tree.html`
- `svg/custom/image-large-bitmap-unclosed.svg`
- `svg/custom/textPath-modify-child.svg`
- `svg/custom/rect-calc-corner-radii.svg`
- `svg/custom/detached-outermost-svg-crash.html`
- `svg/custom/svg-overflow-types.svg`
- `svg/custom/glyph-transformation-with-hkern.svg`
- `svg/custom/shapes-supporting-markers.svg`
- `svg/custom/image-with-aspect-ratio-stretch.svg`
- `svg/custom/clip-mask-negative-scale.svg`
- `svg/custom/use-invalid-pattern.svg`
- `svg/custom/viewport-em.svg`
- `svg/custom/use-referencing-nonexisting-symbol.svg`
- `svg/custom/gradient-rgba-stop-color-w-opacity-4.svg`
- `svg/custom/svg-getelementid.xhtml`
- `svg/custom/feDisplacementMap-01.svg`
- `svg/custom/alignment-baseline-modes.svg`
- `svg/custom/dynamic-svg-document-creation.svg`
- `svg/custom/svg-parse-overflow-4.html`
- `svg/custom/absolute-sized-svg-in-xhtml.xhtml`
- `svg/custom/absolute-root-position-masking.xhtml`
- `svg/custom/calc-expression-with-zoom.html`
- `svg/custom/percent-height.svg`
- `svg/custom/bug45331.svg`
- `svg/custom/xhtml-no-svg-renderer.xhtml`
- `svg/custom/clip-path-referencing-use2.svg`
- `svg/custom/text-use-click-crash.xhtml`
- `svg/custom/getBBox-path.svg`
- `svg/custom/rootelement.svg`
- `svg/custom/clone-element-with-animated-svg-properties.html`
- `svg/custom/use-external-crash.svg`
- `svg/custom/focus-ring-text.svg`
- `svg/custom/gradient-containing-disallow-elements.svg`
- `svg/custom/textPath-insert-path-pattern.svg`
- `svg/custom/group-opacity.svg`
- `svg/custom/bug86119.html`
- `svg/custom/invalid-paint-shape-mask.svg`
- `svg/custom/pattern-rotate.svg`
- `svg/custom/gradient-rgba-stop-color-w-opacity-1.svg`
- `svg/custom/use-on-use-with-child-and-empty-target.svg`
- `svg/custom/use-mutation-crash.xhtml`
- `svg/custom/gradient-rotated-bbox.svg`
- `svg/custom/font-face-not-in-document.svg`
- `svg/custom/mouse-move-on-svg-container.xhtml`
- `svg/custom/image-with-preserveAspectRatio-none.html`
- `svg/custom/svg-parse-overflow-5.html`
- `svg/custom/pattern-content-inheritance-cycle.html`
- `svg/custom/getBBox-js.svg`
- `svg/custom/stop-crash.svg`
- `svg/custom/transformed-outlines.svg`
- `svg/custom/focus-event-handling.xhtml`
- `svg/custom/text-decoration-visibility.svg`
- `svg/custom/visibility-collapse.html`
- `svg/custom/linking-a-03-b-viewBox.svg`
- `svg/custom/svg-image-par-none-viewbox-percentage-size.html`
- `svg/custom/pattern-scaled-pattern-space.svg`
- `svg/custom/clip-path-with-css-transform-2.svg`
- `svg/custom/use-on-symbol-inside-pattern.svg`
- `svg/custom/invalid-length-units.html`
- `svg/custom/use-on-clip-path-with-transformation.svg`
- `svg/custom/invalid-gradient-with-xlink.svg`
- `svg/custom/object-sizing-zero-intrinsic-width-height.html`
- `svg/custom/uri-reference-handling.svg`
- `svg/custom/gradient-rgba-stop-color.svg`
- `svg/custom/use-empty-reference.svg`
- `svg/custom/zero-path-square-cap-rendering2.svg`
- `svg/custom/SVGRect-explicit-zero-rounding-radius.svg`
- `svg/custom/stateful-fill-opacity.html`
- `svg/custom/duplicate-ids-remove-first.html`
- `svg/custom/inline-style-overrides-mask.svg`
- `svg/custom/visibility-override.svg`
- `svg/custom/percentage-rect.svg`
- `svg/custom/getBBox-perpendicular-path.svg`
- `svg/custom/use-modify-container-in-target.svg`
- `svg/custom/textPath-startoffset-pattern.svg`
- `svg/custom/use-on-disallowed-foreign-object-2.svg`
- `svg/custom/frame-getSVGDocument.html`
- `svg/custom/use-on-disallowed-foreign-object-6.svg`
- `svg/custom/fill-url-percent-encoding.html`
- `svg/custom/text-node-in-text-invalidated.svg`
- `svg/custom/scroll-to-svg-element-assertion.html`
- `svg/custom/anchor-on-use.svg`
- `svg/custom/zoomed-baseline-shift.html`
- `svg/custom/zoomed-alignment-baseline.html`
- `svg/custom/assert-empty-layout-attributes.svg`
- `svg/custom/js-update-image-and-display2.svg`
- `svg/custom/SVGPoint-interface.svg`
- `svg/custom/rect-negative-corner-radii.svg`
- `svg/custom/empty-clip-path.svg`
- `svg/custom/display-table-caption-inherit-text.xhtml`
- `svg/custom/image-reinsert.html`
- `svg/custom/use-clipped-transform.svg`
- `svg/custom/use-referencing-an-image.svg`
- `svg/custom/use-property-synchronization-crash.svg`
- `svg/custom/pattern-empty-bbox-2.html`
- `svg/custom/invalid-css.svg`
- `svg/custom/stroke-width-click.svg`
- `svg/custom/animate-initial-pause-unpause.html`
- `svg/custom/animate-use-crash.xhtml`
- `svg/custom/external-paintserver-reference.svg`
- `svg/custom/use-property-changes-through-dom.svg`
- `svg/custom/pattern-excessive-malloc.svg`
- `svg/custom/marker-getPropertyValue.svg`
- `svg/custom/use-transfer-width-height-properties-to-symbol1.svg`
- `svg/custom/marker-layout-invalidation.html`
- `svg/custom/root-size-attribute-changes.html`
- `svg/custom/use-instanceRoot-event-listener-liveness.xhtml`
- `svg/custom/gradient-stroke-width.svg`
- `svg/custom/class-selector.svg`
- `svg/custom/mask-with-default-value.svg`
- `svg/custom/duplicate-ids-id-mutation.html`
- `svg/custom/circular-marker-reference-3.svg`
- `svg/custom/SVGEllipse-without-rx-or-ry.svg`
- `svg/custom/local-url-references.html`
- `svg/custom/use-target-removed.svg`
- `svg/custom/percentage-rect2.svg`
- `svg/custom/use-on-use-with-child-2.svg`
- `svg/custom/selectSubString.html`
- `svg/custom/textPath-path-change.svg`
- `svg/custom/rounded-rect-update-to-empty.html`
- `svg/custom/poly-parsing-error.html`
- `svg/custom/use-shadow-tree-event-listener-use-counter.html`
- `svg/custom/text-hit-test.svg`
- `svg/custom/path-zero-strokewidth.svg`
- `svg/custom/inline-style-overrides-filter.svg`
- `svg/custom/fragment-navigation-02.html`
- `svg/custom/removed-from-animation-crash.html`
- `svg/custom/empty-merge.svg`
- `svg/custom/visited-link-color.svg`
- `svg/custom/pending-resource-leak-3.svg`
- `svg/custom/tref-with-progress-tag-setpseudo-assert.html`
- `svg/custom/inline-svg-use-available-width-in-stf.html`
- `svg/custom/lazy-attach-use.html`
- `svg/custom/recursive-use2.svg`
- `svg/custom/invalid-lengthlist.svg`
- `svg/custom/local-url-reference-srcdoc.html`
- `svg/custom/polyline-setattribute-points-null.svg`
- `svg/custom/keyTimes-parsing-error.html`
- `svg/custom/use-modify-target-container.svg`
- `svg/custom/use-events-crash.svg`
- `svg/custom/linking-a-03-b-preserveAspectRatio.svg`
- `svg/custom/use-nested-extern-href-non-existent-crash.html`
- `svg/custom/svg-image-layers-crash.html`
- `svg/custom/object-sizing-explicit-width.xhtml`
- `svg/custom/second-inline-text.xhtml`
- `svg/custom/svg-length-empty-string.html`
- `svg/custom/svg-root-padding-top.html`
- `svg/custom/duplicate-ids-id-mutation-2.html`
- `svg/custom/marker-overflow-clip.svg`
- `svg/custom/marker-zero-length-linecaps.svg`
- `svg/custom/path-bad-data.svg`
- `svg/custom/use-external-base-change-assert.html`
- `svg/custom/viewport-no-width-height.svg`
- `svg/custom/cross-referenced-resources.html`
- `svg/custom/use-invalid-font-face.svg`
- `svg/custom/object-data-href.html`
- `svg/custom/svg-width-intrinsic-crash.html`
- `svg/custom/image-with-zoom-and-no-intrinsic-dims.html`
- `svg/filters/feImage-reference-svg-primitive.svg`
- `svg/filters/feColorMatrix-subregion.html`
- `svg/filters/color-space-conversion.svg`
- `svg/filters/feConvolveMatrix-error-handling.html`
- `svg/filters/svg-transform-blur-crash.svg`
- `svg/filters/feComposite-arithmetic-invalid-rgba.svg`
- `svg/filters/fecomposite-two-regions.svg`
- `svg/filters/svg-filter-child-box-reflect.html`
- `svg/filters/filter-after-transform-crash.svg`
- `svg/filters/in-attribute-error-handling.html`
- `svg/filters/feDisplacementMap.svg`
- `svg/filters/feBlend-invalid-mode.xhtml`
- `svg/filters/filter-empty-g.svg`
- `svg/filters/filter-empty-bbox-obb-filterunits.html`
- `svg/filters/feBlend-all-modes.html`
- `svg/filters/feComponentTransfer-subregion.svg`
- `svg/filters/subRegion-two-effects.svg`
- `svg/filters/filter-source-position.svg`
- `svg/filters/feDisplacementMap-color-interpolation-filters.svg`
- `svg/filters/feImage-zero-size-crash.svg`
- `svg/filters/feImage-subregions-preseveAspectRatio-none.svg`
- `svg/filters/feComponentTransfer-style-crash.xhtml`
- `svg/filters/fePointLight-primitiveUnits-objectBoundingBox-mutation.html`
- `svg/filters/feMorphology-invalid-radius.svg`
- `svg/filters/feTurbulence-scale.svg`
- `svg/filters/feDistantLight-rendering-crash.svg`
- `svg/filters/subRegion-one-effect.svg`
- `svg/filters/feColorMatrix-invalid-animation.svg`
- `svg/filters/filter-cycle.html`
- `svg/filters/feDisplacementMap-negative-scale.html`
- `svg/filters/feFlood-rgba-flood-color-w-opacity-4.svg`
- `svg/filters/parent-children-with-same-filter.svg`
- `svg/filters/feMorphology-zero-radius.svg`
- `svg/filters/big-sized-filter-2.svg`
- `svg/filters/feDiffuseLighting-no-light.html`
- `svg/filters/feConvolveFilter-y-bounds.svg`
- `svg/filters/feConvolveMatrix-negative-orderX.svg`
- `svg/filters/feDisplacementMap-crash-test.xhtml`
- `svg/filters/feImage-filterUnits-userSpaceOnUse-primitiveUnits-userSpaceOnUse.svg`
- `svg/filters/container-with-filters.svg`
- `svg/filters/feColorMatrix-values.svg`
- `svg/filters/feDropShadow-subregion.svg`
- `svg/filters/feTurbulence-primitiveUnits.svg`
- `svg/filters/filter-reference-crash.html`
- `svg/filters/filter-on-tspan.svg`
- `svg/filters/feTile.svg`
- `svg/filters/feImage-self-referencing.html`
- `svg/filters/big-height-filter.svg`
- `svg/filters/color-clear-input.svg`
- `svg/filters/feimage-invalid-image.svg`
- `svg/filters/filter-rounding-issues.svg`
- `svg/filters/feSpecularLight-premultiplied.svg`
- `svg/filters/feImage-preserveAspectratio.svg`
- `svg/filters/filter-reference-rename.html`
- `svg/filters/feComposite.svg`
- `svg/filters/filteredImage.svg`
- `svg/filters/feImage-filterUnits-objectBoundingBox-primitiveUnits-objectBoundingBox.svg`
- `svg/filters/fePointLight-primitiveUnits-objectBoundingBox-animated.html`
- `svg/filters/filter-detach-crash.html`
- `svg/filters/feDropShadow.svg`
- `svg/filters/feColorMatrix-setAttribute-crash1.html`
- `svg/filters/feTurbulence-bad-seeds.html`
- `svg/filters/feFlood-rgba-flood-color-w-opacity-1.svg`
- `svg/filters/filter-repaint.html`
- `svg/filters/feImage-filterUnits-userSpaceOnUse-primitiveUnits-objectBoundingBox.svg`
- `svg/filters/filter-source-outside-viewport.html`
- `svg/filters/display-none-filter-primitive.html`
- `svg/filters/feConvolveMatrix-non-integral-order.svg`
- `svg/filters/feDropShadow-flood-opacity-1.svg`
- `svg/filters/feLight-non-lighting-parent-crash.html`
- `svg/filters/feOffset.svg`
- `svg/filters/feImage-subregions-preseveAspectRatio-none-with-viewBox.svg`
- `svg/filters/filter-on-svg-root-w-layer.html`
- `svg/filters/filter-placement-issue.svg`
- `svg/filters/feGaussianBlur-subregion.svg`
- `svg/filters/feSpecularLight-linearrgb-lighting-color.svg`
- `svg/filters/sourceAlpha.svg`
- `svg/filters/feConvolveMatrix-order-error-reporting.html`
- `svg/filters/feFlood-rgba-flood-color-w-opacity-2.svg`
- `svg/filters/feColorMatrix-setAttribute-crash2.html`
- `svg/filters/feImage-filterUnits-objectBoundingBox-primitiveUnits-userSpaceOnUse.svg`
- `svg/filters/feConvolveMatrix-invalid-targetY.svg`
- `svg/filters/feFlood-rgba-flood-color.svg`
- `svg/filters/feflood-currentcolor.html`
- `svg/filters/feColorMatrix-offset.svg`
- `svg/filters/big-width-filter.svg`
- `svg/filters/fecomposite-region.svg`
- `svg/filters/feColorMatrix-invalid-value.svg`
- `svg/filters/feMorphology-negative-radius.html`
- `svg/filters/feImage-position.svg`
- `svg/filters/feFlood-rgba-flood-color-w-opacity-3.svg`
- `svg/filters/felighting-currentcolor.html`
- `svg/filters/feMerge.svg`
- `svg/filters/filter-on-filter-for-text.svg`
- `svg/filters/feGaussianBlur.svg`
- `svg/filters/reparent-animated-filter-target.html`
- `svg/filters/big-viewbox.svg`
- `svg/filters/feOffset-nonuniform-scale.svg`
- `svg/filters/feColorMatrix-default-type.svg`
- `svg/filters/feSpotLight-primitiveUnits-objectBoundingBox.html`
- `svg/filters/feImage-remove-duplicate-id-no-crash.html`
- `svg/filters/feImage-scaled-viewport.svg`
- `svg/filters/feFlood-color-interpolation.svg`
- `svg/filters/feConvolveMatrix-invalid-targetX.svg`
- `svg/filters/feDisplacementMap-turbulence.svg`
- `svg/filters/feDropShadow-flood-opacity-2.svg`
- `svg/filters/feImage-preserveAspectRatio-all.svg`
- `svg/filters/feColorMatrix-saturate.svg`
- `svg/filters/feLighting-crash.svg`
- `svg/filters/feDropShadow-zero-deviation.svg`
- `svg/filters/feConvolveMatrix-negative-orderY.svg`
- `svg/filters/feDisplacementMap-filterUnits.svg`
- `svg/filters/feSpecularLight-no-light.html`
- `svg/filters/subRegion-in-userSpace.svg`
- `svg/filters/color-interpolation-filters-style-update.html`
- `svg/filters/fePointLight-primitiveUnits-objectBoundingBox.html`
- `svg/filters/feMerge-wrong-input.svg`
- `svg/filters/feSpotLight-primitiveUnits-objectBoundingBox-animated.html`
- `svg/filters/feImage-late-indirect-update.svg`
- `svg/filters/feGaussianBlur-negative-deviation.svg`
- `svg/filters/feImage-self-and-other-referencing.html`
- `svg/filters/feGaussianBlur-zero-deviation.svg`
- `svg/filters/color-interpolation-filters.svg`
- `svg/filters/feDropShadow-linearrgb-flood-color.svg`
- `svg/filters/svg-filter-root-box-reflect.html`
- `svg/filters/big-sized-filter.svg`
- `svg/filters/feImage-subregions.svg`
- `svg/filters/filter-huge-clamping.svg`
- `svg/filters/filter-clip.svg`
- `svg/filters/feTurbulence-tiled.svg`
- `svg/filters/feComposite-operator-lighter.svg`
- `svg/filters/svg-element-invalid-filter.html`
- `svg/filters/filter-hidden-content.svg`
- `svg/filters/innershadow.svg`
- `svg/filters/feComposite-empty-input-rect.svg`
- `svg/filters/feImage-failed-load-crash.html`
- `svg/filters/feTurbulence-negative-basefreq.html`
- `svg/filters/feDiffuseLighting-linearrgb-lighting-color.svg`
- `svg/filters/feDropShadow-negative-deviation.svg`
- `svg/masking/mask-type-not-set.svg`
- `svg/masking/mask-within-feimage-filter-on-root-crash.html`
- `svg/masking/mask-with-visibility-hidden-group.html`
- `svg/masking/css-mask-of-root.html`
- `svg/masking/mask-type-alpha.svg`
- `svg/masking/mask-type-luminance.svg`
- `svg/masking/mask-valid-reference-wrong-element-type-crash.html`
- `svg/masking/mask-of-root.html`

</details>

## Regressions

**Not passed**: 2521 tests ran as expected, 115 didn't: 95 of them also fail without the feature. Unsteady: external/wpt/intersection-observer/v2/content-visibility-changes.html, external/wpt/focus/focus-element-crash.html.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-02 10:21 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), on Windows.

Still counts until it passes on Linux and Windows.

2713 tests: 2435 passed, 77 skipped, 18 unexpected pass, 86 expected failures, 95 known failures, 2 unsteady.

### Didn't pass or didn't run

- `external/wpt/focus/focus-element-crash.html`: **unsteady** (TIMEOUT PASS). Failed, then passed when run again (TIMEOUT PASS). Not yet compared with the feature off.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [20416:59160:0101/234302.105:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5882] SetError: {code=4, message=&quot;MEDIA_ELEMENT_ERROR: Empty src attribute&quot;}
  There are 1 documents currently alive:
  - Document 00004C6402109000 URL: about:blank?reset-web-test
  #EOF</pre>

  </details>
- `external/wpt/intersection-observer/v2/content-visibility-changes.html`: **unsteady** (TIMEOUT PASS). Failed, then passed when run again (TIMEOUT PASS). Not yet compared with the feature off.
- `svg/custom/invalid-fill-hex.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000426402107280 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402113188 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402107530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002804021079B0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003d.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210B398 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003c.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02107698 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210CA60 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyfocus,innerbodyblur,&quot; but got &quot;outeronload,activeElement:BODY,willfocusiframe,didfocusiframe,activeElement:IFRAME,willbluriframe,didbluriframe,activeElement:BODY,willspineventloop,innerbodyblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-then-immediately-focusing-back.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event and active element after focusing different site iframe then immediately focusing back
  +  assert_equals: expected &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,inputfocus,didfocusinput,innerlog:windowfocus,windowblur,&quot; but got &quot;outerlog:willfocusiframe,didfocusiframe,willfocusinput,didfocusinput,innerlog:windowblur,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-different-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/iframe-contentwindow-focus-with-different-site-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-calling-window-focus.sub.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Tests for all frames are in same origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for middle frame and inner frame are in same origin and outer frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for outer frame and middle frame are in same origin and inner frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for outer frame and inner frame are in same origin and middle frame is in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +[FAIL] Tests for all frames are in different origin
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:windowfocus,INPUT,&quot; but got &quot;outerlog:middlelog:innerlog:INPUT,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-same-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check trailing events
  +  assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-event-after-focusing-iframes.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event after focusing different site iframe
  +  assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  +[FAIL] Check focus event after focusing same site iframe
  +  assert_equals: expected &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:windowfocus,&quot; but got &quot;outerlog:willfocusiframe,windowblur,didfocusiframe,innerlog:&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/hasfocus-same-site.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check result expected &quot;PASS&quot; but got &quot;FAIL: did not have initial focus&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/svg/painting/reftests/text-shadow-01.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000282C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/svg-with-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000148C0210AFF0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-event-after-iframe-gets-focus.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check focus event after same site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +[FAIL] Check focus event after different site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +[FAIL] Check focus event after innermost different site iframe gets focus
  +  assert_equals: expected &quot;outerlog:windowblur,middlelog:innerlog:willfocuswindow,windowfocus,didfocuswindow,&quot; but got &quot;outerlog:middlelog:innerlog:willfocuswindow,didfocuswindow,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002804021133C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/iframe-focus-with-same-as-top-intermediate-frame.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check result
  +  assert_equals: Check log expected &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;innerfocus;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot; but got &quot;outeronload;outeractivelement:body;starttest;middleactivelement:body;callfocus;middleactivelement:iframe;middletimer;middleactivelement:iframe;outeractivelement:iframe;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/activeelement-after-focusing-different-site-iframe-contentwindow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check trailing events
  +  assert_false: Should have gotten innerbodyfocus after willspineventloop expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003f.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C0210B2C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/image-with-transform-clip-filter.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000426402110380 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003e.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C021076E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-018.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C0210AE88 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [51592:50096:0101/234357.899:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [51592:50096:0101/234357.900:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 0000150C02105348 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003g.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C021100D8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/marker-orient-auto.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000519402110538 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210B548 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-013b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C021074E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/mediacapture-streams/GUM-permissions-query.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] camera is granted after getUserMedia, according to permissions.query()
  +  assert_equals: initial camera state is prompt expected &quot;prompt&quot; but got &quot;denied&quot;
  +[FAIL] microphone is granted after getUserMedia, according to permissions.query()
  +  assert_equals: initial microphone state is prompt expected &quot;prompt&quot; but got &quot;denied&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402111EB0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-011.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-002.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002804021073C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-001-cross-origin.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Scroll such that target is just out of view, target is not visible
  -  assert_false: expected false got true
  +[FAIL] Target is initially visible
  +  assert_true: expected true got false</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402112B10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015b.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210F008 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-003a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402107140 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-020.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/hit-test-path.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000519402109340 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-019a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210B428 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-symbol.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000051940210CEC0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/font-face-cascade-order.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022D4021036B0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/hit-test-path-stroke.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022D40210CE60 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/embedding-external-svgs.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000058DC02116C68 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-g-containing-use.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000058DC02107A98 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/no-inherited-dashed-stroke.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000058DC0210B5D0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/image-rescale-scroll.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000058DC02113EF0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-x-dy-lists.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000058DC0210D5D0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/image-parent-translation.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004EDC0210BC18 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-text.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004EDC02103770 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pattern-incorrect-tiling.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004EDC02106F60 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-rect.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000519402103698 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/gradient-cycle-detection.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004EDC02106FA8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-linking.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004EDC0210EB38 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-clip.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004EDC0210E9C8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-rotated-gradient.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004EDC0210CC38 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-mask.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C021138B8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-path.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C02117AE8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/stroke-width-large.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C0210B178 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/invalid-stroke-hex.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C0210EEF0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-image-css-transform.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C02109900 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-filter.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C02103500 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-pattern.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C021086D8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/svg-float-border-padding.xml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C021037D0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-gradient.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C02103C08 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/fill-fallback.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004264021052A0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-clippath.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022D40210CCD0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/gradient-deep-referencing.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000522C02107288 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-015a.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02112CC0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-text.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000522C02115330 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-transform.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000519402112978 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-whitespace-handling.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00005194021123D0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/svg-fonts-in-html.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000522C0210F5B8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pattern-cycle-detection.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000037840210ADF0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-g.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000051940210ADF8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/svg-fonts-word-spacing.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000378402107868 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/recursive-filter.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000037840210B1D0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/marker-default-width-height.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003784021076C0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/getsvgdocument.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000378402107228 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/inline-svg-in-xhtml.xml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000037840210B488 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pattern-deep-referencing.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000378402103818 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-image.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000519402109A38 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/pointer-events-text-css-transform.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000522C02112CE8 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/use-on-use.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000378402107498 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/percentage-of-html-parent.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000522C0210EDB0 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/text-match-highlight.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000522C0210B518 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/stroke-fallback.svg`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000522C02103620 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000070E402108418 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/media/mq-color-gamut-picture.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught TypeError: Cannot set properties of null (setting &#39;innerHTML&#39;)</pre>

  </details>
- `external/wpt/svg/painting/marker-006.svg`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000148C021079E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-underline-position-auto-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02107920 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C021130F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/pservers/reftests/pattern-opacity-01.svg`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000003B4021052E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C0210B4B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02107410 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-open-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02109AD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C0210BA58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/marker-005.svg`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000148C021090A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02103908 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C021075C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/reftests/display-none-mask.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL CRASH TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000282C02108490 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001z.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C021074C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C0210EDC8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C021142F8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/reftests/marker-path-023.svg`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000282C02110B20 URL: about:blank?reset-web-test</pre>

  </details>
- `svg/custom/zoomed-background-alignment.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002B0C0210B150 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/border-color-currentcolor.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006F140210D5E0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/at-color-profile-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000561C021037E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `svg/custom/svg-root-with-opacity.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000022D40210AF40 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/focus-already-focused-iframe-deep-different-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/focus/iframe-activeelement-after-focusing-out-iframes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Check iframe activeElement after focusing out different site iframe
  +  assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  +[FAIL] Check iframe activeElement after focusing out same site iframe
  +  assert_equals: expected &quot;outerlog:willfocusinput,windowfocus,didfocusinput,innerlog:willfocusinput,windowfocus,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot; but got &quot;outerlog:willfocusinput,didfocusinput,innerlog:willfocusinput,didfocusinput,activeElement:INPUT,windowblur,activeElement:BODY,&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/focus/focus-already-focused-iframe-deep-same-site.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT CRASH.
- `external/wpt/intersection-observer/cross-origin-iframe.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] topDocument.scrollingElement.scrollTop = 200
  +  assert_equals: expected 1 but got 0
  +[FAIL] iframeDocument.scrollingElement.scrollTop = 250
  +  assert_equals: expected 2 but got 3
  +[FAIL] topDocument.scrollingElement.scrollTop = 100
  +  assert_equals: expected 3 but got 0
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-003-cross-origin.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Target is not visible as it&#39;s rotated perpendicularly to viewport
  -  assert_false: expected false got true</pre>

  </details>
- `external/wpt/intersection-observer/scroll-margin-propagation.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Scroll margin is applied to iframe 2, because it&#39;s same-origin-domain with iframe 3
  +  assert_true: Target is fully visible and intersecting expected true got false
  +[FAIL] Scroll margin is not applied to iframe 1, because it&#39;s cross-origin-domain with iframe 3
  +  assert_true: Target is fully visible expected true got false
  +[FAIL] Scroll margin is not applied to top page, because scroll margin doesn&#39;t propagate past cross-origin-domain iframe 1
  +  assert_true: Target is fully visible expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/same-origin-grand-child-iframe.sub.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] rootBounds in a same-origin iframe in the case where there is a cross-origin iframe in between the top document and the same origin iframe
  +  assert_equals: expected 800 but got 300
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-color/color-layers-no-blend-mode.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000561C021135C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/focus/focus-event-after-switching-iframes.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-srcObject.https.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [52080:38748:0101/235319.325:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [52080:38748:0101/235319.325:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  [47540:35228:0101/235319.435:ERROR:content\browser\renderer_host\embedded_frame_sink_provider_impl.cc:120] No EmbeddedFrameSinkImpl for FrameSinkId(5, 2147483648)
  [47540:35228:0101/235319.435:ERROR:content\browser\renderer_host\embedded_frame_sink_provider_impl.cc:155] No EmbeddedFrameSinkImpl for FrameSinkId(5, 2147483648)</pre>

  </details>
- `external/wpt/css/mediaqueries/mq-non-matching-lazy-load.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Ensure browser renders the page without waiting for non matching @import style
  +  assert_less_than: expected a number less than 1000 but got 1009.6999999284744
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/mediaqueries/at-custom-media-basic.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002D2C02107378 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/lch-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006CD402112BD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/oklch-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003CE40214ED80 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/hsl-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006F1402107410 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/hsl-010.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000561C0210B158 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/oklch-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000561C021073C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/lch-009.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000561C02111408 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-color/currentcolor-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000561C0210C820 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-per-origin-ids.sub.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] enumerateDevices has stable deviceIds across same-origin iframe
  +  assert_true: deviceIds stay the same when loaded in same origin expected true got false
  +[FAIL] enumerateDevices rotates deviceId after clearing site data
  +  assert_false: deviceIds are not kept after clearing site data expected false got true
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/intersection-observer/transformed-iframe-004-cross-origin.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  -[FAIL] Target is not visible as it&#39;s rotated perpendicularly to viewport
  -  assert_false: expected false got true</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-005.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02107260 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-filled-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C02116718 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210ECA8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-008.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210F8C0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210FA68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-001a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210C270 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103EA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-shape-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02110E60 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210F170 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-003.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402112B10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402113218 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210B470 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-line-height-003d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210B1E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-padding.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402113D10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210EF78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-ruby-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402113770 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004d.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000028040210F2D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002804021040A0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000280402107530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004e.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [43892:56508:0101/234232.030:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [43892:56508:0101/234232.030:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 0000280402109120 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000055640210E870 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-014.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001A4C0210F2D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103A70 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-inset-marked-text-gap.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103710 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004g.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [5648:16216:0101/234326.827:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:17] ..\..\third_party\skia\src\ports\SkTypeface_win_dw.cpp(325) : error 0x80004002: 
  [5648:16216:0101/234326.827:ERROR:third_party\skia\src\utils\win\SkHRESULT.cpp:34] No such interface supported
  There are 1 documents currently alive:
  - Document 0000110C021053D8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-string-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103E10 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004f.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C021073C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-upright-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000150C0210F1B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02110530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004b.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210B080 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-property-004c.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210F440 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-style-property-017a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02103758 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-decoration-dotted-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210F950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-3.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210C868 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-001.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210BAE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-right-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02113C68 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-property-003a.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C0210C108 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-text-decor/text-emphasis-position-over-left-002.xht`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000110C02107D98 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/svg/painting/reftests/marker-path-022.svg`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-ruby-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-021.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-2.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-010.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-016.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-left-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002a.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-002.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-position-under-right-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-012.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-color-001.xht`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004c.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-style-007.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-002b.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-emphasis-line-height-004d.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-text-decor/text-decoration-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-004-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-074-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-075-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-096-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-072-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-071-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-022-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-offset-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-019-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-003-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-096a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-021-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-thickness-nesting-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-076-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-092a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/intersection-observer/clip-path-animation.html`: **skipped**. Chromium's test expectations skip it on this platform.
- `external/wpt/mediacapture-streams/GUM-echoCancellation-all.https.html`: **skipped**. Chromium's NeverFixTests skips it: EchoCancellation mode "all" is not supported on Linux (`[ Linux ] external/wpt/mediacapture-streams/GUM-echoCancellation-all.https.html [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-line-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/mediacapture-streams/MediaStreamTrack-iframe-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-iframe-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-end-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-transfer.https.html [ Failure Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-iframe-audio-transfer.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-iframe-audio-transfer.https.html [ Failure Skip ]`)
- `external/wpt/css/css-cascade/important-transition-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/mediaqueries/viewport-script-dynamic.html`: **skipped**. Chromium's NeverFixTests skips it: Tests that require support for `<meta name="viewport">` (`crbug.com/1343368 external/wpt/css/mediaqueries/viewport-script-dynamic.html [ Skip ]`)
- `external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-1-c.xht`: **skipped**. Chromium's NeverFixTests skips it: so these may also be incorrect tests, but probably some real issues too. (`external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-1-c.xht [ Skip ]`)
- `external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-2-c.xht`: **skipped**. Chromium's NeverFixTests skips it: so these may also be incorrect tests, but probably some real issues too. (`external/wpt/css/css-color/t32-opacity-offscreen-multiple-boxes-2-c.xht [ Skip ]`)
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-video.https.html`: **skipped**. Chromium's TestExpectations skips it: Temp disable MST transfer tests until Browser feature can be enabled in tests (`crbug.com/1288839 external/wpt/mediacapture-streams/MediaStreamTrack-transfer-video.https.html [ Failure Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-044-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-073-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-085-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-001-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-014.xht`: **skipped**. Chromium's NeverFixTests skips it (`external/wpt/css/css-text-decor/text-decoration-line-014.xht [ Skip ]`)
- `external/wpt/css/css-text-decor/text-decoration-046a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-049-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-045-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-040a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-091a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-082-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-048-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-041-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-095a-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-097-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-002-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-decoration-line-090-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/css/css-text-decor/text-underline-position-020-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>2435 passed</summary>

- `external/wpt/css/css-text-decor/text-emphasis-property-004a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-001.html`
- `external/wpt/css/css-text-decor/animations/discrete-no-interpolation.html`
- `external/wpt/css/css-text-decor/animations/text-underline-offset-interpolation.html`
- `external/wpt/css/css-text-decor/animations/text-decoration-thickness-interpolation.html`
- `external/wpt/css/css-text-decor/text-decoration-style-multiple.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-fixed.html`
- `external/wpt/css/css-text-decor/crashtests/pseudo-element-text-decoration-under-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-multi-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-empty-first-line-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-animation-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-layer-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-first-line-child-display-none-crash.html`
- `external/wpt/css/css-text-decor/crashtests/text-decoration-on-pseudo-first-line-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-incremental.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-013.html`
- `external/wpt/css/css-text-decor/decorating-box/text-decoration-decorating-box-thickness-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-scroll-001.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-dashed.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-wavy.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-thickness.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-002.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-double.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-invalidation-solid.html`
- `external/wpt/css/css-text-decor/invalidation/text-decoration-inset-invalidation.html`
- `external/wpt/css/css-text-decor/invalidation/selection-pseudo-with-decoration-invalidation-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-005.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-valid.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-computed.html`
- `external/wpt/css/css-text-decor/text-shadow/parsing/text-shadow-invalid.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/multiple-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/textindent.html`
- `external/wpt/css/css-text-decor/text-shadow/lineoverflow.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-negcoord.html`
- `external/wpt/css/css-text-decor/text-shadow/text-shadow-emoji-transparent.html`
- `external/wpt/css/css-text-decor/text-shadow/currentcolor.html`
- `external/wpt/css/css-text-decor/text-shadow/color-parserorder.html`
- `external/wpt/css/css-text-decor/text-shadow/dynamic-blur.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity.html`
- `external/wpt/css/css-text-decor/text-shadow/color-inherit.html`
- `external/wpt/css/css-text-decor/text-shadow/decorations-multiple-zorder.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/padding-decoration.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-1.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-stroke-dasharray.html`
- `external/wpt/css/css-text-decor/text-shadow/basic-opacity-near-zero.html`
- `external/wpt/css/css-text-decor/text-shadow/svg-fill-none.html`
- `external/wpt/css/css-text-decor/text-shadow/basic.html`
- `external/wpt/css/css-text-decor/text-shadow/overflow-not-scrollable-2.html`
- `external/wpt/css/css-text-decor/text-shadow/quirks-decor-noblur.html`
- `external/wpt/css/css-text-decor/text-shadow/blur.html`
- `external/wpt/css/css-text-decor/text-shadow/standards-decor-noblur-2.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-shorthand.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-inset-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed-vertical-lr.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-position-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-underline-position-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-style-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-spaces-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-skip-ink-valid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-color-invalid.html`
- `external/wpt/css/css-text-decor/parsing/text-decoration-line-computed.html`
- `external/wpt/css/css-text-decor/parsing/text-emphasis-style-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-atomic-inline-crash.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-zero-sized-font.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cf.html`
- `external/wpt/css/css-text-decor/text-underline-offset-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-orthogonal-block-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-024.html`
- `external/wpt/css/css-text-decor/inheritance.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016a.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-none-001.xht`
- `external/wpt/css/css-text-decor/text-decoration-inset-003.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-004.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002c.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-auto.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-equivalence.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-007.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001.html`
- `external/wpt/css/css-text-decor/text-underline-position-001b.html`
- `external/wpt/css/css-text-decor/text-underline-offset-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-not-inherited.html`
- `external/wpt/css/css-text-decor/text-underline-offset-decorating-element.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005c.html`
- `external/wpt/css/css-text-decor/text-underline-offset-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line-grammar-error-color-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-non-inherit.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-019.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-004.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-one-value.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-001.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-05.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-color-001.html`
- `external/wpt/css/css-text-decor/text-underline-offset-percentage.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-zero.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-vertical-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003b.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-shadow.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-023.html`
- `external/wpt/css/css-text-decor/text-underline-offset-initial.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005g.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-029.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-004.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-valid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-clone.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-calc.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zs.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-svg-fragment-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-003.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-004.html`
- `external/wpt/css/css-text-decor/text-decoration-line-spelling-error-001-crash.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-unrepresentable-characters.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-021.html`
- `external/wpt/css/css-text-decor/text-underline-position-horizontal2.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-grow.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-negative.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical-ja.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006b.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cc.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-007.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-04.html`
- `external/wpt/css/css-text-decor/text-underline-position-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-underline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-022.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-002.html`
- `external/wpt/css/css-text-decor/text-underline-position-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005e.html`
- `external/wpt/css/css-text-decor/text-decoration-lines-001.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-006.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-repaint.html`
- `external/wpt/css/css-text-decor/text-decoration-shorthands-002.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-030.html`
- `external/wpt/css/css-text-decor/text-decoration-line-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-010.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-min-val.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-03.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-006.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-002.html`
- `external/wpt/css/css-text-decor/text-decoration-wavy-phase-across-elements-001.html`
- `external/wpt/css/css-text-decor/line-through-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-008.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006e.html`
- `external/wpt/css/css-text-decor/text-decoration-line-010.xht`
- `external/wpt/css/css-text-decor/text-decoration-subelements-004.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-017.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-percent-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-line-through.html`
- `external/wpt/css/css-text-decor/text-underline-position-001a.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-026.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline-vertical.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-001a.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-default-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006a.html`
- `external/wpt/css/css-text-decor/text-underline-offset-computed.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001b.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-underline-001.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-005.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-ink-skip-dilation.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-027.html`
- `external/wpt/css/css-text-decor/text-decoration-subelements-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-016.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-009.html`
- `external/wpt/css/css-text-decor/text-underline-offset-negative.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-004.html`
- `external/wpt/css/css-text-decor/text-decoration-line-011.xht`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-003.html`
- `external/wpt/css/css-text-decor/text-emphasis-punctuation-1.html`
- `external/wpt/css/css-text-decor/text-decoration-line-012.xht`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents.html`
- `external/wpt/css/css-text-decor/text-decoration-style-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-005.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-018.html`
- `external/wpt/css/css-text-decor/text-decoration-propagated-ink-overflow.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-008.html`
- `external/wpt/css/css-text-decor/text-decoration-decorating-box-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-computed.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-02.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-001c.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012b.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-dynamic-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-012.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006f.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-trims-underline.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-scroll-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-015.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-invalid.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-propagated.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-vertical-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-005.html`
- `external/wpt/css/css-text-decor/text-combine-emphasis.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-layer.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006g.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-003.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-001.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-001.html`
- `external/wpt/css/css-text-decor/text-decoration-line.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-initial.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012a.html`
- `external/wpt/css/css-text-decor/text-underline-offset-zero-position.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-display-contents-003.html`
- `external/wpt/css/css-text-decor/text-underline-offset-overline.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006d.html`
- `external/wpt/css/css-text-decor/text-decoration-line-through-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-overline.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zp.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Cn.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewayslr-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005d.html`
- `external/wpt/css/css-text-decor/text-underline-offset-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-025.html`
- `external/wpt/css/css-text-decor/text-underline-offset-calc.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005b.html`
- `external/wpt/css/css-text-decor/text-decoration-color-recalc.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-linethrough-descendant-003.html`
- `external/wpt/css/css-text-decor/text-underline-offset-vertical-002.html`
- `external/wpt/css/css-text-decor/ruby-text-decoration-01.html`
- `external/wpt/css/css-text-decor/text-decoration-propagation-01.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005a.html`
- `external/wpt/css/css-text-decor/text-emphasis-property-003.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-slice-multiline.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-011.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-auto-002.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-sidewaysrl-001.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-single2.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-length-rounding-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-color-property-002.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-overline-block-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-006c.html`
- `external/wpt/css/css-text-decor/text-decoration-thickness-from-font-variable.html`
- `external/wpt/css/css-text-decor/text-decoration-skip-ink-002.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002b.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-028.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-012.html`
- `external/wpt/css/css-text-decor/text-decoration-color-selection-pseudo-01.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-014.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-016.html`
- `external/wpt/css/css-text-decor/text-decoration-line-013.xht`
- `external/wpt/css/css-text-decor/text-decoration-skip-spaces-009.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-percentage-negative-multiline.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-001.html`
- `external/wpt/css/css-text-decor/text-emphasis-style-property-010Zl.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-bidi-seam.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-002a.html`
- `external/wpt/css/css-text-decor/text-decoration-overline-wavy-covers-whole-line-length-001.html`
- `external/wpt/css/css-text-decor/text-decoration-inset-020.html`
- `external/wpt/css/css-text-decor/text-emphasis-position-property-005f.html`
- `external/wpt/css/css-color/animation/color-interpolation.html`
- `external/wpt/css/css-color/animation/opacity-animation-ending-correctly-002.html`
- `external/wpt/css/css-color/animation/opacity-auto-keyframe.tentative.html`
- `external/wpt/css/css-color/animation/opacity-interpolation.html`
- `external/wpt/css/css-color/animation/color-composition.html`
- `external/wpt/css/css-color/animation/opacity-animation-ending-correctly-001.html`
- `external/wpt/css/css-color/animation/contrast-color-interpolation.html`
- `external/wpt/css/css-color/t44-currentcolor-background-b.xht`
- `external/wpt/css/css-color/background-color-rgb-002.html`
- `external/wpt/css/css-color/t32-opacity-offscreen-b.xht`
- `external/wpt/css/css-color/rec2020-001.html`
- `external/wpt/css/css-color/rec2020-002.html`
- `external/wpt/css/css-color/hwb-001.html`
- `external/wpt/css/css-color/hex-002.html`
- `external/wpt/css/css-color/srgb-linear-002.html`
- `external/wpt/css/css-color/crashtests/light-dark-animation-crash.html`
- `external/wpt/css/css-color/crashtests/stop-color-invalid-rgb.html`
- `external/wpt/css/css-color/crashtests/firefox-bug-2072488.html`
- `external/wpt/css/css-color/display-p3-003.html`
- `external/wpt/css/css-color/hwb-002.html`
- `external/wpt/css/css-color/rgba-004.html`
- `external/wpt/css/css-color/parsing/color-computed-named-color.html`
- `external/wpt/css/css-color/parsing/color-invalid-rgb.html`
- `external/wpt/css/css-color/parsing/opacity-valid.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-invalid.html`
- `external/wpt/css/css-color/parsing/color-invalid-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-rgb.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-computed-powerless.html`
- `external/wpt/css/css-color/parsing/color-mix-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-hwb.html`
- `external/wpt/css/css-color/parsing/color-invalid.html`
- `external/wpt/css/css-color/parsing/color-invalid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-lab.html`
- `external/wpt/css/css-color/parsing/color-computed-hwb.html`
- `external/wpt/css/css-color/parsing/opacity-auto-computed.tentative.html`
- `external/wpt/css/css-color/parsing/color-invalid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-named-color.html`
- `external/wpt/css/css-color/parsing/color-computed-color-mix-function.html`
- `external/wpt/css/css-color/parsing/color-computed.html`
- `external/wpt/css/css-color/parsing/color-invalid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-valid-hsl.html`
- `external/wpt/css/css-color/parsing/alpha-color-parsing-valid.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color-opaque-alpha.html`
- `external/wpt/css/css-color/parsing/relative-color-out-of-gamut.html`
- `external/wpt/css/css-color/parsing/color-computed-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-rgb.html`
- `external/wpt/css/css-color/parsing/alpha-color-computed.html`
- `external/wpt/css/css-color/parsing/color-computed-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/opacity-computed.html`
- `external/wpt/css/css-color/parsing/contrast-color-function-calc-container.html`
- `external/wpt/css/css-color/parsing/color-valid-hwb.html`
- `external/wpt/css/css-color/parsing/color-valid-lab.html`
- `external/wpt/css/css-color/parsing/color-valid-color-mix-function.html`
- `external/wpt/css/css-color/parsing/opacity-auto-valid.tentative.html`
- `external/wpt/css/css-color/parsing/color-computed-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-color-function.html`
- `external/wpt/css/css-color/parsing/opacity-invalid.html`
- `external/wpt/css/css-color/parsing/color-valid-relative-color.html`
- `external/wpt/css/css-color/parsing/color-computed-hsl.html`
- `external/wpt/css/css-color/parsing/color-valid.html`
- `external/wpt/css/css-color/parsing/color-invalid-hex-color.html`
- `external/wpt/css/css-color/parsing/color-valid-contrast-color-function.html`
- `external/wpt/css/css-color/parsing/color-valid-color-layers-function.html`
- `external/wpt/css/css-color/parsing/color-invalid-hsl.html`
- `external/wpt/css/css-color/parsing/color-valid-system-color.html`
- `external/wpt/css/css-color/parsing/color-computed-none.html`
- `external/wpt/css/css-color/xyz-d50-005.html`
- `external/wpt/css/css-color/deprecated-sameas-020.html`
- `external/wpt/css/css-color/color-initial-canvastext.html`
- `external/wpt/css/css-color/xyz-d65-002.html`
- `external/wpt/css/css-color/oklab-001.html`
- `external/wpt/css/css-color/lch-002.html`
- `external/wpt/css/css-color/rec2020-003.html`
- `external/wpt/css/css-color/background-color-hsl-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-8.html`
- `external/wpt/css/css-color/t424-hsl-values-b-5.html`
- `external/wpt/css/css-color/relative-currentcolor-lch-01.html`
- `external/wpt/css/css-color/t421-rgb-hex-parsing-f.xht`
- `external/wpt/css/css-color/t424-hsl-values-b-4.html`
- `external/wpt/css/css-color/deprecated-sameas-002.html`
- `external/wpt/css/css-color/xyz-d65-001.html`
- `external/wpt/css/css-color/border-top-color.xht`
- `external/wpt/css/css-color/t425-hsla-h-rotating-b.xht`
- `external/wpt/css/css-color/color-svg-visited.html`
- `external/wpt/css/css-color/deprecated-sameas-021.html`
- `external/wpt/css/css-color/lab-001.html`
- `external/wpt/css/css-color/out-of-gamut-legacy-rgb.html`
- `external/wpt/css/css-color/oklch-004.html`
- `external/wpt/css/css-color/hex-004.html`
- `external/wpt/css/css-color/inheritance.html`
- `external/wpt/css/css-color/deprecated-sameas-014.html`
- `external/wpt/css/css-color/display-p3-linear-005.html`
- `external/wpt/css/css-color/rec2020-gamma-006.html`
- `external/wpt/css/css-color/tagged-images-003.html`
- `external/wpt/css/css-color/color-001.html`
- `external/wpt/css/css-color/contrast-color-001.html`
- `external/wpt/css/css-color/oklab-003.html`
- `external/wpt/css/css-color/hsl-006.html`
- `external/wpt/css/css-color/currentcolor-005.html`
- `external/wpt/css/css-color/xyz-d65-005.html`
- `external/wpt/css/css-color/relative-currentcolor-hsl-02.html`
- `external/wpt/css/css-color/tagged-images-004.html`
- `external/wpt/css/css-color/background-color-hsl-004.html`
- `external/wpt/css/css-color/t424-hsl-values-b-2.html`
- `external/wpt/css/css-color/t422-rgba-clamping-a1.0-b.xht`
- `external/wpt/css/css-color/oklch-008.html`
- `external/wpt/css/css-color/relative-currentcolor-displayp3-01.html`
- `external/wpt/css/css-color/t424-hsl-values-b-14.html`
- `external/wpt/css/css-color/rgba-006.html`
- `external/wpt/css/css-color/t422-rgba-a0.6-a.xht`
- `external/wpt/css/css-color/hsla-001.html`
- `external/wpt/css/css-color/relative-currentcolor-hsl-01.html`
- `external/wpt/css/css-color/srgb-linear-003.html`
- `external/wpt/css/css-color/composited-filters-under-opacity.html`
- `external/wpt/css/css-color/oklch-002.html`
- `external/wpt/css/css-color/a98rgb-002.html`
- `external/wpt/css/css-color/deprecated-sameas-015.html`
- `external/wpt/css/css-color/t422-rgba-func-pct-a.xht`
- `external/wpt/css/css-color/t421-rgb-func-no-mixed-f.xht`
- `external/wpt/css/css-color/display-p3-linear-004.html`
- `external/wpt/css/css-color/t425-hsla-basic-a.xht`
- `external/wpt/css/css-color/t422-rgba-values-meaning-b.xht`
- `external/wpt/css/css-color/hsl-007.html`
- `external/wpt/css/css-color/xyz-d50-004.html`
- `external/wpt/css/css-color/deprecated-sameas-018.html`
- `external/wpt/css/css-color/lch-005.html`
- `external/wpt/css/css-color/filters-under-will-change-opacity.html`
- `external/wpt/css/css-color/display-p3-005.html`
- `external/wpt/css/css-color/color-mix-missing-components.html`
- `external/wpt/css/css-color/untagged-images-001.html`
- `external/wpt/css/css-color/rgb-005.html`
- `external/wpt/css/css-color/rec2020-gamma-003.html`
- `external/wpt/css/css-color/none-components-treated-as-zero.html`
- `external/wpt/css/css-color/lab-004.html`
- `external/wpt/css/css-color/t422-rgba-clamping-a0.0-b.xht`
- `external/wpt/css/css-color/t422-rgba-a0.0-a.xht`
- `external/wpt/css/css-color/deprecated-sameas-023.html`
- `external/wpt/css/css-color/body-opacity-0-to-1-stacking-context.html`
- `external/wpt/css/css-color/rgba-001.html`
- `external/wpt/css/css-color/t421-rgb-func-pct-a.xht`
- `external/wpt/css/css-color/lab-007.html`
- `external/wpt/css/css-color/rec2020-gamma-009.html`
- `external/wpt/css/css-color/t421-rgb-clip-outside-gamut-b.xht`
- `external/wpt/css/css-color/prophoto-rgb-004.html`
- `external/wpt/css/css-color/predefined-010.html`
- `external/wpt/css/css-color/oklch-l-almost-1.html`
- `external/wpt/css/css-color/xyz-001.html`
- `external/wpt/css/css-color/rgb-001.html`
- `external/wpt/css/css-color/display-p3-002.html`
- `external/wpt/css/css-color/t32-opacity-zorder-c.xht`
- `external/wpt/css/css-color/hsla-002.html`
- `external/wpt/css/css-color/deprecated-sameas-013.html`
- `external/wpt/css/css-color/t421-rgb-hex3-expand-b.xht`
- `external/wpt/css/css-color/srgb-linear-001.html`
- `external/wpt/css/css-color/rgb-003.html`
- `external/wpt/css/css-color/hsl-004.html`
- `external/wpt/css/css-color/predefined-009.html`
- `external/wpt/css/css-color/deprecated-sameas-022.html`
- `external/wpt/css/css-color/t424-hsl-values-b-15.html`
- `external/wpt/css/css-color/t424-hsl-values-b-13.html`
- `external/wpt/css/css-color/display-p3-linear-001.html`
- `external/wpt/css/css-color/lch-008.html`
- `external/wpt/css/css-color/t422-rgba-func-whitespace-b.xht`
- `external/wpt/css/css-color/oklab-005.html`
- `external/wpt/css/css-color/t421-rgb-func-whitespace-b.xht`
- `external/wpt/css/css-color/t422-rgba-func-int-a.xht`
- `external/wpt/css/css-color/deprecated-sameas-006.html`
- `external/wpt/css/css-color/contrast-color-currentcolor-inherited.html`
- `external/wpt/css/css-color/oklab-l-over-1-1.html`
- `external/wpt/css/css-color/t424-hsl-values-b-10.html`
- `external/wpt/css/css-color/hsl-005.html`
- `external/wpt/css/css-color/background-color-hsl-003.html`
- `external/wpt/css/css-color/background-color-rgb-003.html`
- `external/wpt/css/css-color/deprecated-sameas-009.html`
- `external/wpt/css/css-color/prophoto-rgb-005.html`
- `external/wpt/css/css-color/t424-hsl-values-b-6.html`
- `external/wpt/css/css-color/relative-color-with-zoom.html`
- `external/wpt/css/css-color/display-p3-001.html`
- `external/wpt/css/css-color/rgba-003.html`
- `external/wpt/css/css-color/rgb-006.html`
- `external/wpt/css/css-color/rgba-007.html`
- `external/wpt/css/css-color/system-color-hightlights-vs-getSelection-001.html`
- `external/wpt/css/css-color/rgb-008.html`
- `external/wpt/css/css-color/t32-opacity-clamping-0.0-b.xht`
- `external/wpt/css/css-color/oklab-l-over-1-2.html`
- `external/wpt/css/css-color/oklch-001.html`
- `external/wpt/css/css-color/hsla-006.html`
- `external/wpt/css/css-color/t32-opacity-offscreen-with-alpha-c.xht`
- `external/wpt/css/css-color/t32-opacity-basic-0.6-a.xht`
- `external/wpt/css/css-color/relative-currentcolor-prophoto-01.html`
- `external/wpt/css/css-color/currentcolor-004.html`
- `external/wpt/css/css-color/xyz-d50-003.html`
- `external/wpt/css/css-color/hsla-003.html`
- `external/wpt/css/css-color/border-bottom-color.xht`
- `external/wpt/css/css-color/rec2020-gamma-004.html`
- `external/wpt/css/css-color/lch-007.html`
- `external/wpt/css/css-color/t44-currentcolor-inherited-c.xht`
- `external/wpt/css/css-color/deprecated-sameas-004.html`
- `external/wpt/css/css-color/inline-opacity-float-child.html`
- `external/wpt/css/css-color/oklch-l-over-1-2.html`
- `external/wpt/css/css-color/oklch-003.html`
- `external/wpt/css/css-color/hsl-008.html`
- `external/wpt/css/css-color/named-001.html`
- `external/wpt/css/css-color/light-dark-image-none.html`
- `external/wpt/css/css-color/canvas-srgb-gamut-mapping.html`
- `external/wpt/css/css-color/rec2020-005.html`
- `external/wpt/css/css-color/deprecated-sameas-012.html`
- `external/wpt/css/css-color/rec2020-gamma-005.html`
- `external/wpt/css/css-color/t424-hsl-h-rotating-b.xht`
- `external/wpt/css/css-color/lab-006.html`
- `external/wpt/css/css-color/color-mix-percents-01.html`
- `external/wpt/css/css-color/lch-001.html`
- `external/wpt/css/css-color/light-dark-image.html`
- `external/wpt/css/css-color/display-p3-linear-002.html`
- `external/wpt/css/css-color/oklch-011.html`
- `external/wpt/css/css-color/rgba-005.html`
- `external/wpt/css/css-color/t423-transparent-2-a.xht`
- `external/wpt/css/css-color/predefined-007.html`
- `external/wpt/css/css-color/lch-004.html`
- `external/wpt/css/css-color/relative-currentcolor-oklab-01.html`
- `external/wpt/css/css-color/hsl-003.html`
- `external/wpt/css/css-color/deprecated-sameas-001.html`
- `external/wpt/css/css-color/t424-hsl-parsing-f.xht`
- `external/wpt/css/css-color/hsla-clamp-negative-saturation.html`
- `external/wpt/css/css-color/rgb-002.html`
- `external/wpt/css/css-color/hex-001.html`
- `external/wpt/css/css-color/hsl-clamp-negative-saturation.html`
- `external/wpt/css/css-color/color-mix-currentcolor-nested-for-color-property.html`
- `external/wpt/css/css-color/oklab-006.html`
- `external/wpt/css/css-color/color-mix-currentcolor-002.html`
- `external/wpt/css/css-color/hsl-001.html`
- `external/wpt/css/css-color/oklab-004.html`
- `external/wpt/css/css-color/hsla-004.html`
- `external/wpt/css/css-color/computed-color.html`
- `external/wpt/css/css-color/color-003.html`
- `external/wpt/css/css-color/oklab-009.html`
- `external/wpt/css/css-color/nested-color-mix-with-currentcolor.html`
- `external/wpt/css/css-color/color-mix-currentcolor-001.html`
- `external/wpt/css/css-color/t422-rgba-clip-outside-device-gamut-b.xht`
- `external/wpt/css/css-color/predefined-012.html`
- `external/wpt/css/css-color/t425-hsla-parsing-f.xht`
- `external/wpt/css/css-color/rgba-008.html`
- `external/wpt/css/css-color/t421-rgb-hex6-a.xht`
- `external/wpt/css/css-color/lch-006.html`
- `external/wpt/css/css-color/deprecated-sameas-011.html`
- `external/wpt/css/css-color/background-color-hsl-002.html`
- `external/wpt/css/css-color/predefined-016.html`
- `external/wpt/css/css-color/tagged-images-001.html`
- `external/wpt/css/css-color/background-color-rgb-001.html`
- `external/wpt/css/css-color/rec2020-gamma-007.html`
- `external/wpt/css/css-color/light-dark-basic.html`
- `external/wpt/css/css-color/color-mix-variadic-invalidation.html`
- `external/wpt/css/css-color/color-mix-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/css/css-color/clip-opacity-out-of-flow.html`
- `external/wpt/css/css-color/rgba-002.html`
- `external/wpt/css/css-color/deprecated-sameas-005.html`
- `external/wpt/css/css-color/t421-rgb-values-meaning-b.xht`
- `external/wpt/css/css-color/deprecated-sameas-003.html`
- `external/wpt/css/css-color/hwb-003.html`
- `external/wpt/css/css-color/t421-rgb-func-int-a.xht`
- `external/wpt/css/css-color/display-p3-004.html`
- `external/wpt/css/css-color/t424-hsl-values-b-1.html`
- `external/wpt/css/css-color/hsl-011.html`
- `external/wpt/css/css-color/currentcolor-visited-fallback.html`
- `external/wpt/css/css-color/predefined-008.html`
- `external/wpt/css/css-color/color-mix-currentcolor-003.html`
- `external/wpt/css/css-color/light-dark-inheritance.html`
- `external/wpt/css/css-color/t423-transparent-1-a.xht`
- `external/wpt/css/css-color/border-right-color.xht`
- `external/wpt/css/css-color/xyz-d50-002.html`
- `external/wpt/css/css-color/canvas-display-p3-gamut-mapping.html`
- `external/wpt/css/css-color/t424-hsl-values-b-12.html`
- `external/wpt/css/css-color/t32-opacity-basic-1.0-a.xht`
- `external/wpt/css/css-color/hsla-008.html`
- `external/wpt/css/css-color/t421-rgb-hex3-a.xht`
- `external/wpt/css/css-color/xyz-d65-003.html`
- `external/wpt/css/css-color/xyz-d65-004.html`
- `external/wpt/css/css-color/xyz-002.html`
- `external/wpt/css/css-color/relative-currentcolor-rec2020-02.html`
- `external/wpt/css/css-color/predefined-001.html`
- `external/wpt/css/css-color/t424-hsl-values-b-7.html`
- `external/wpt/css/css-color/hex-003.html`
- `external/wpt/css/css-color/deprecated-sameas-007.html`
- `external/wpt/css/css-color/t424-hsl-basic-a.xht`
- `external/wpt/css/css-color/hsla-005.html`
- `external/wpt/css/css-color/lab-l-over-100-1.html`
- `external/wpt/css/css-color/prophoto-rgb-003.html`
- `external/wpt/css/css-color/rgb-007.html`
- `external/wpt/css/css-color/color-mix-percents-02.html`
- `external/wpt/css/css-color/relative-currentcolor-oklch-01.html`
- `external/wpt/css/css-color/t425-hsla-values-b.xht`
- `external/wpt/css/css-color/oklab-008.html`
- `external/wpt/css/css-color/t424-hsl-values-b-11.html`
- `external/wpt/css/css-color/hwb-004.html`
- `external/wpt/css/css-color/tagged-images-002.html`
- `external/wpt/css/css-color/color-mix-currentcolor-parent-change.html`
- `external/wpt/css/css-color/display-p3-linear-006.html`
- `external/wpt/css/css-color/xyz-003.html`
- `external/wpt/css/css-color/prophoto-rgb-001.html`
- `external/wpt/css/css-color/deprecated-sameas-019.html`
- `external/wpt/css/css-color/light-dark-currentcolor.html`
- `external/wpt/css/css-color/rec2020-004.html`
- `external/wpt/css/css-color/system-color-consistency.html`
- `external/wpt/css/css-color/oklab-l-almost-0.html`
- `external/wpt/css/css-color/predefined-005.html`
- `external/wpt/css/css-color/oklch-l-over-1-1.html`
- `external/wpt/css/css-color/system-color-compute.html`
- `external/wpt/css/css-color/system-color-support.html`
- `external/wpt/css/css-color/light-dark-image-none-interpolation.html`
- `external/wpt/css/css-color/color-mix-variadic-computed-integration.html`
- `external/wpt/css/css-color/lab-002.html`
- `external/wpt/css/css-color/a98rgb-004.html`
- `external/wpt/css/css-color/color-002.html`
- `external/wpt/css/css-color/lab-008.html`
- `external/wpt/css/css-color/t422-rgba-a1.0-a.xht`
- `external/wpt/css/css-color/deprecated-sameas-010.html`
- `external/wpt/css/css-color/t44-currentcolor-border-b.xht`
- `external/wpt/css/css-color/deprecated-sameas-008.html`
- `external/wpt/css/css-color/lab-003.html`
- `external/wpt/css/css-color/lch-l-over-100-2.html`
- `external/wpt/css/css-color/t424-hsl-values-b-9.html`
- `external/wpt/css/css-color/relative-currentcolor-rec2020-01.html`
- `external/wpt/css/css-color/predefined-002.html`
- `external/wpt/css/css-color/relative-currentcolor-hwb-01.html`
- `external/wpt/css/css-color/oklch-006.html`
- `external/wpt/css/css-color/currentcolor-002.html`
- `external/wpt/css/css-color/rec2020-gamma-001.html`
- `external/wpt/css/css-color/relative-currentcolor-lab-01.html`
- `external/wpt/css/css-color/color-mix-currentcolor-visited.html`
- `external/wpt/css/css-color/t31-color-currentColor-b.xht`
- `external/wpt/css/css-color/a98rgb-001.html`
- `external/wpt/css/css-color/xyz-004.html`
- `external/wpt/css/css-color/relative-currentcolor-xyzd65-01.html`
- `external/wpt/css/css-color/contrast-color-style-query.html`
- `external/wpt/css/css-color/oklab-002.html`
- `external/wpt/css/css-color/display-p3-linear-003.html`
- `external/wpt/css/css-color/relative-currentcolor-rgb-01.html`
- `external/wpt/css/css-color/predefined-011.html`
- `external/wpt/css/css-color/a98rgb-003.html`
- `external/wpt/css/css-color/relative-currentcolor-xyzd50-01.html`
- `external/wpt/css/css-color/oklch-007.html`
- `external/wpt/css/css-color/currentcolor-001.html`
- `external/wpt/css/css-color/deprecated-sameas-016.html`
- `external/wpt/css/css-color/hsl-002.html`
- `external/wpt/css/css-color/t424-hsl-values-b-3.html`
- `external/wpt/css/css-color/lab-005.html`
- `external/wpt/css/css-color/border-left-color.xht`
- `external/wpt/css/css-color/lch-003.html`
- `external/wpt/css/css-color/srgb-linear-004.html`
- `external/wpt/css/css-color/oklab-l-almost-1.html`
- `external/wpt/css/css-color/relative-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/css/css-color/predefined-006.html`
- `external/wpt/css/css-color/oklch-l-almost-0.html`
- `external/wpt/css/css-color/canvas-change-opacity.html`
- `external/wpt/css/css-color/xyz-005.html`
- `external/wpt/css/css-color/oklab-007.html`
- `external/wpt/css/css-color/prophoto-rgb-002.html`
- `external/wpt/css/css-color/hwb-005.html`
- `external/wpt/css/css-color/opacity-overlapping-letters.html`
- `external/wpt/css/css-color/relative-currentcolor-a98rgb-01.html`
- `external/wpt/css/css-color/rec2020-gamma-002.html`
- `external/wpt/css/css-color/t41-html4-keywords-a.xht`
- `external/wpt/css/css-color/color-mix-basic-001.html`
- `external/wpt/css/css-color/t32-opacity-clamping-1.0-b.xht`
- `external/wpt/css/css-color/color-mix-non-srgb-001.html`
- `external/wpt/css/css-color/t32-opacity-basic-0.0-a.xht`
- `external/wpt/css/css-color/oklch-005.html`
- `external/wpt/css/css-color/rgb-004.html`
- `external/wpt/css/css-color/xyz-d50-001.html`
- `external/wpt/css/css-color/rec2020-gamma-010.html`
- `external/wpt/css/css-color/relative-color-with-system-color.html`
- `external/wpt/css/css-color/hsla-007.html`
- `external/wpt/css/css-color/t43-svg-keywords-a.xht`
- `external/wpt/css/css-color/lch-l-over-100-1.html`
- `external/wpt/css/css-color/t422-rgba-func-no-mixed-f.xht`
- `external/wpt/css/css-color/light-dark-currentcolor-in-color.html`
- `external/wpt/css/css-color/rec2020-gamma-008.html`
- `external/wpt/css/css-color/deprecated-sameas-017.html`
- `external/wpt/css/css-color/lab-l-over-100-2.html`
- `external/wpt/css/css-color/display-p3-006.html`
- `external/wpt/css/css-color/relative-currentcolor-rgb-02.html`
- `external/wpt/css/css-color/t31-color-text-a.xht`
- `external/wpt/css/css-color/system-color-hightlights-vs-getSelection-002.html`
- `external/wpt/css/mediaqueries/resizable.tentative.html`
- `external/wpt/css/mediaqueries/prefers-contrast.html`
- `external/wpt/css/mediaqueries/preferences-reducedTransparency.tentative.https.html`
- `external/wpt/css/mediaqueries/relative-units-003.html`
- `external/wpt/css/mediaqueries/aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/preferences-reducedData.tentative.https.html`
- `external/wpt/css/mediaqueries/overflow-media-features.html`
- `external/wpt/css/mediaqueries/mq-calc-001.html`
- `external/wpt/css/mediaqueries/dynamic-range.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-002.html`
- `external/wpt/css/mediaqueries/prefers-reduced-motion.html`
- `external/wpt/css/mediaqueries/aspect-ratio-calc-negative.html`
- `external/wpt/css/mediaqueries/mq-dynamic-empty-children.html`
- `external/wpt/css/mediaqueries/mq-gamut-004.html`
- `external/wpt/css/mediaqueries/prefers-reduced-data.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image.html`
- `external/wpt/css/mediaqueries/negation-001.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-001.html`
- `external/wpt/css/mediaqueries/inverted-colors.html`
- `external/wpt/css/mediaqueries/display-mode.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-dark.html`
- `external/wpt/css/mediaqueries/forced-colors.html`
- `external/wpt/css/mediaqueries/mq-calc-002.html`
- `external/wpt/css/mediaqueries/mq-unknown-feature-custom-property.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal-with-meta-light.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-003.html`
- `external/wpt/css/mediaqueries/at-custom-media-parsing.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-004.html`
- `external/wpt/css/mediaqueries/mq-calc-008.html`
- `external/wpt/css/mediaqueries/preferences-colorScheme.tentative.https.html`
- `external/wpt/css/mediaqueries/navigation-controls.tentative.html`
- `external/wpt/css/mediaqueries/prefers-reduced-transparency.html`
- `external/wpt/css/mediaqueries/mq-range-001.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-001.html`
- `external/wpt/css/mediaqueries/mq-negative-range-001.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/mq-calc-007.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-004.html`
- `external/wpt/css/mediaqueries/display-mode.tentative.html`
- `external/wpt/css/mediaqueries/mq-calc-006.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-006.html`
- `external/wpt/css/mediaqueries/display-state.tentative.html`
- `external/wpt/css/mediaqueries/relative-units-004.html`
- `external/wpt/css/mediaqueries/scripting-print-script.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/mq-gamut-005.html`
- `external/wpt/css/mediaqueries/test_media_queries.html`
- `external/wpt/css/mediaqueries/match-media-parsing.html`
- `external/wpt/css/mediaqueries/prefers-bold-text.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme.html`
- `external/wpt/css/mediaqueries/mq-gamut-002.html`
- `external/wpt/css/mediaqueries/min-width-001.xht`
- `external/wpt/css/mediaqueries/mq-case-insensitive-001.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-002.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-006.html`
- `external/wpt/css/mediaqueries/min-width-tables-001.html`
- `external/wpt/css/mediaqueries/preferences-reducedMotion.tentative.https.html`
- `external/wpt/css/mediaqueries/mq-escaped-serialization.html`
- `external/wpt/css/mediaqueries/mq-calc-004.html`
- `external/wpt/css/mediaqueries/negation-002.html`
- `external/wpt/css/mediaqueries/aspect-ratio-002.html`
- `external/wpt/css/mediaqueries/relative-units-002.html`
- `external/wpt/css/mediaqueries/device-aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/mq-calc-005.html`
- `external/wpt/css/mediaqueries/style-media-attribute-change-in-iframe.html`
- `external/wpt/css/mediaqueries/aspect-ratio-006.html`
- `external/wpt/css/mediaqueries/scripting.html`
- `external/wpt/css/mediaqueries/duplicate-media-stylesheet-crash.html`
- `external/wpt/css/mediaqueries/mq-calc-resolution.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-003.html`
- `external/wpt/css/mediaqueries/relative-units-001.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-004.html`
- `external/wpt/css/mediaqueries/mq-gamut-001.html`
- `external/wpt/css/mediaqueries/relative-units-005.html`
- `external/wpt/css/mediaqueries/nested-media-queries.html`
- `external/wpt/css/mediaqueries/mq-calc-003.html`
- `external/wpt/css/mediaqueries/preferences-contrast.tentative.https.html`
- `external/wpt/css/mediaqueries/update-media-feature.html`
- `external/wpt/css/mediaqueries/mq-negative-range-002.html`
- `external/wpt/css/mediaqueries/scripting-print-noscript.html`
- `external/wpt/css/mediaqueries/at-custom-media-cssom.html`
- `external/wpt/css/mediaqueries/media-query-matches-in-iframe.html`
- `external/wpt/css/mediaqueries/aspect-ratio-005.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-001.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-005.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-image-normal.html`
- `external/wpt/css/mediaqueries/prefers-color-scheme-svg-as-image.html`
- `external/wpt/css/mediaqueries/mq-calc-sign-function-005.html`
- `external/wpt/css/mediaqueries/aspect-ratio-001.html`
- `external/wpt/css/mediaqueries/mq-deprecated-001.html`
- `external/wpt/css/mediaqueries/mq-gamut-003.html`
- `external/wpt/css/mediaqueries/aspect-ratio-003.html`
- `external/wpt/css/mediaqueries/aspect-ratio-serialization.html`
- `external/wpt/css/mediaqueries/mq-invalid-media-type-layer-002.html`
- `external/wpt/css/css-cascade/revert-val-011.html`
- `external/wpt/css/css-cascade/parsing/all-invalid.html`
- `external/wpt/css/css-cascade/parsing/layer.html`
- `external/wpt/css/css-cascade/parsing/supports-import-parsing.html`
- `external/wpt/css/css-cascade/parsing/all-valid.html`
- `external/wpt/css/css-cascade/parsing/layer-import-parsing.html`
- `external/wpt/css/css-cascade/unset-val-001.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=2`
- `external/wpt/css/css-cascade/all-prop-revert-visited.html`
- `external/wpt/css/css-cascade/revert-layer-010.html`
- `external/wpt/css/css-cascade/revert-val-001.html`
- `external/wpt/css/css-cascade/at-scope-relative-syntax.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=5`
- `external/wpt/css/css-cascade/scope-import-scope-end.html`
- `external/wpt/css/css-cascade/layer-keyframes-override.html`
- `external/wpt/css/css-cascade/layer-replaceSync-clears-stale.html`
- `external/wpt/css/css-cascade/scope-has-crash.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=7`
- `external/wpt/css/css-cascade/scope-starting-style.html`
- `external/wpt/css/css-cascade/revert-rule-basic.html`
- `external/wpt/css/css-cascade/revert-rule-layer.html`
- `external/wpt/css/css-cascade/scope-implicit.html`
- `external/wpt/css/css-cascade/scope-specificity.html`
- `external/wpt/css/css-cascade/scope-shadow-sharing.html`
- `external/wpt/css/css-cascade/revert-rule-shadow.html`
- `external/wpt/css/css-cascade/scope-media.html`
- `external/wpt/css/css-cascade/revert-rule-revert-layer.html`
- `external/wpt/css/css-cascade/revert-rule-cycle.tentative.html`
- `external/wpt/css/css-cascade/scope-hover.html`
- `external/wpt/css/css-cascade/all-prop-initial-xml.html`
- `external/wpt/css/css-cascade/revert-layer-006.html`
- `external/wpt/css/css-cascade/unset-val-002.html`
- `external/wpt/css/css-cascade/revert-layer-009.html`
- `external/wpt/css/css-cascade/scope-shadow.html`
- `external/wpt/css/css-cascade/layer-rule-invalid-name.html`
- `external/wpt/css/css-cascade/scope-sheet-invalidation.html`
- `external/wpt/css/css-cascade/revert-val-005.html`
- `external/wpt/css/css-cascade/scope-slotted.html`
- `external/wpt/css/css-cascade/all-prop-unset-color.html`
- `external/wpt/css/css-cascade/all-prop-unset-visited.html`
- `external/wpt/css/css-cascade/revert-rule-important.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=0`
- `external/wpt/css/css-cascade/scope-implicit-006-print.html`
- `external/wpt/css/css-cascade/scope-pseudo-element.html`
- `external/wpt/css/css-cascade/scope-declarations.html`
- `external/wpt/css/css-cascade/scope-overlapping-has.html`
- `external/wpt/css/css-cascade/revert-layer-004.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=7`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=6`
- `external/wpt/css/css-cascade/layers-basic.html`
- `external/wpt/css/css-cascade/scope-implicit-002-print.html`
- `external/wpt/css/css-cascade/inline-style-revert-layer-crash.html`
- `external/wpt/css/css-cascade/revert-val-006.html`
- `external/wpt/css/css-cascade/scope-placeholder.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer.html`
- `external/wpt/css/css-cascade/important-vs-inline-001.html`
- `external/wpt/css/css-cascade/scope-featureless.html`
- `external/wpt/css/css-cascade/scope-implicit-remove-sheet.html`
- `external/wpt/css/css-cascade/unset-value-storage.html`
- `external/wpt/css/css-cascade/presentational-hints-cascade.html`
- `external/wpt/css/css-cascade/revert-layer-007.html`
- `external/wpt/css/css-cascade/scope-visited-cssom.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=5`
- `external/wpt/css/css-cascade/layer-statement-before-import.html`
- `external/wpt/css/css-cascade/import-conditional-001.html`
- `external/wpt/css/css-cascade/layer-font-face-override.html`
- `external/wpt/css/css-cascade/declaration-context.html`
- `external/wpt/css/css-cascade/inline-style-background.html`
- `external/wpt/css/css-cascade/revert-layer-013.html`
- `external/wpt/css/css-cascade/scope-rule-attr-with-colons.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse-at-property.html`
- `external/wpt/css/css-cascade/layer-media-query.html`
- `external/wpt/css/css-cascade/important-vs-inline-002.html`
- `external/wpt/css/css-cascade/all-prop-initial-visited.html`
- `external/wpt/css/css-cascade/scope-visited.html`
- `external/wpt/css/css-cascade/scope-evaluation.html`
- `external/wpt/css/css-cascade/layer-order-invalidation-shadow-dom.html`
- `external/wpt/css/css-cascade/scope-implicit-003-print.html`
- `external/wpt/css/css-cascade/initial-color-background-001.html`
- `external/wpt/css/css-cascade/scope-focus.html`
- `external/wpt/css/css-cascade/scope-implicit-external.html`
- `external/wpt/css/css-cascade/scope-name-defining-rules.html`
- `external/wpt/css/css-cascade/revert-layer-001.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=4`
- `external/wpt/css/css-cascade/scope-layer.html`
- `external/wpt/css/css-cascade/scope-has-inner-crash.html`
- `external/wpt/css/css-cascade/revert-val-009.html`
- `external/wpt/css/css-cascade/layer-cssom-order-reverse.html`
- `external/wpt/css/css-cascade/revert-layer-005.html`
- `external/wpt/css/css-cascade/scope-implicit-constructed-document.html`
- `external/wpt/css/css-cascade/revert-val-008.html`
- `external/wpt/css/css-cascade/scope-pseudo-element-matching.html`
- `external/wpt/css/css-cascade/all-prop-inherit-color.html`
- `external/wpt/css/css-cascade/scope-implicit-sibling-mutations.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=1`
- `external/wpt/css/css-cascade/layer-stylesheet-multi-adoption.html`
- `external/wpt/css/css-cascade/scope-implicit-crash-print.html`
- `external/wpt/css/css-cascade/scope-implicit-001-print.html`
- `external/wpt/css/css-cascade/revert-val-010.html`
- `external/wpt/css/css-cascade/initial-background-color.html`
- `external/wpt/css/css-cascade/at-scope-parsing.html`
- `external/wpt/css/css-cascade/scope-import-multiple.html`
- `external/wpt/css/css-cascade/layer-counter-style-override.html`
- `external/wpt/css/css-cascade/scope-nested-declarations-invalidation-crash.html`
- `external/wpt/css/css-cascade/scope-inner-pseudo-scope-crash.html`
- `external/wpt/css/css-cascade/layer-cssom-insert-after-style.html`
- `external/wpt/css/css-cascade/important-prop.html`
- `external/wpt/css/css-cascade/layer-statement-copy-crash.html`
- `external/wpt/css/css-cascade/scope-import-parent-pseudo.html`
- `external/wpt/css/css-cascade/import-mime-type-quirks.html`
- `external/wpt/css/css-cascade/all-prop-revert-color.html`
- `external/wpt/css/css-cascade/revert-layer-003.html`
- `external/wpt/css/css-cascade/scope-import-scope-start.html`
- `external/wpt/css/css-cascade/scope-import-implicit.html`
- `external/wpt/css/css-cascade/import-removal.html`
- `external/wpt/css/css-cascade/layer-rules-cssom.html`
- `external/wpt/css/css-cascade/inherit-initial.html`
- `external/wpt/css/css-cascade/layer-media-toggle.html`
- `external/wpt/css/css-cascade/revert-layer-011.html`
- `external/wpt/css/css-cascade/scope-proximity.html`
- `external/wpt/css/css-cascade/scope-implicit-005-print.html`
- `external/wpt/css/css-cascade/layer-vs-inline-style.html`
- `external/wpt/css/css-cascade/all-prop-initial-color.html`
- `external/wpt/css/css-cascade/scope-cssom.html`
- `external/wpt/css/css-cascade/layer-slotted-rule.html`
- `external/wpt/css/css-cascade/scope-implicit-004-print.xhtml`
- `external/wpt/css/css-cascade/layer-namespace-sandwich-crash.html`
- `external/wpt/css/css-cascade/revert-val-003.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=0`
- `external/wpt/css/css-cascade/scope-supports.html`
- `external/wpt/css/css-cascade/layer-basic.html`
- `external/wpt/css/css-cascade/import-conditional-002.html`
- `external/wpt/css/css-cascade/layer-import.html`
- `external/wpt/css/css-cascade/revert-val-004.html`
- `external/wpt/css/css-cascade/scope-declaration-list-crash.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=2`
- `external/wpt/css/css-cascade/all-prop-001.html`
- `external/wpt/css/css-cascade/scope-container.html`
- `external/wpt/css/css-cascade/scope-part.html`
- `external/wpt/css/css-cascade/all-prop-002.html`
- `external/wpt/css/css-cascade/idlharness.html`
- `external/wpt/css/css-cascade/revert-layer-002.html`
- `external/wpt/css/css-cascade/scope-import-scope-pseudo.html`
- `external/wpt/css/css-cascade/revert-val-007.html`
- `external/wpt/css/css-cascade/revert-val-002.html`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=4`
- `external/wpt/css/css-cascade/scope-ua-shadow-host.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=3`
- `external/wpt/css/css-cascade/scope-style-sharing-001.html`
- `external/wpt/css/css-cascade/presentational-hints-rollback.html`
- `external/wpt/css/css-cascade/layer-stylesheet-sharing-important.html`
- `external/wpt/css/css-cascade/important-vs-inline-003.html`
- `external/wpt/css/css-cascade/tons-of-declarations-crash.html`
- `external/wpt/css/css-cascade/scope-shadow-host-outer-and-inner-scope.html`
- `external/wpt/css/css-cascade/layer-property-override.html`
- `external/wpt/css/css-cascade/revert-layer-015.html`
- `external/wpt/css/css-cascade/scope-import-inner-scope.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=1`
- `external/wpt/css/css-cascade/all-prop-revert-noop.html?include=3`
- `external/wpt/css/css-cascade/revert-layer-012.html`
- `external/wpt/css/css-cascade/scope-invalidation.html`
- `external/wpt/css/css-cascade/scope-style-sharing-002.html`
- `external/wpt/css/css-cascade/scope-nesting.html`
- `external/wpt/css/css-cascade/scope-deep.html`
- `external/wpt/css/css-cascade/scope-start-mixed-case-type-selector.html`
- `external/wpt/css/css-cascade/scope-insert-rule.html`
- `external/wpt/css/css-cascade/revert-layer-008.html`
- `external/wpt/css/css-cascade/layer-important.html`
- `external/wpt/css/css-cascade/duplicate-stylesheets.html`
- `external/wpt/css/css-cascade/revert-rule-custom-property.html`
- `external/wpt/css/css-cascade/import-conditions.html`
- `external/wpt/css/css-cascade/all-prop-revert-layer-noop.html?include=6`
- `external/wpt/css/css-cascade/revert-layer-014.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-010.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-004.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-3.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-007.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-004.html`
- `external/wpt/css/css-scrollbars/textarea-scrollbar-width-none.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-005.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-scheme-dynamic-4.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-2.html`
- `external/wpt/css/css-scrollbars/webkit-scrollbar-svg-image-in-container-query-crash.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-012.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-004.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-keywords.html`
- `external/wpt/css/css-scrollbars/scrollbar-after-remove-resize.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-003.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-scheme-dynamic-1.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-015.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-parsing.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-009.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-5.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-014.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-006.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-008.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-7.html`
- `external/wpt/css/css-scrollbars/invalid-needs-layout-crash.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-001.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-006.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-003.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-scheme-dynamic-3.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-002.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-011.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-006.html`
- `external/wpt/css/css-scrollbars/transparent-on-root.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-005.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-010.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-001.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-001.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-6.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-012.html`
- `external/wpt/css/css-scrollbars/viewport-scrollbar-body.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-008.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-1.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-scheme-dynamic-2.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-002.html`
- `external/wpt/css/css-scrollbars/inheritance.html`
- `external/wpt/css/css-scrollbars/input-scrollbar-color.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-009.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-003.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-016.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-parsing.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-8.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-007.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-paint-005.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-dynamic-4.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-011.html`
- `external/wpt/css/css-scrollbars/scrollbar-color-002.html`
- `external/wpt/css/css-scrollbars/viewport-scrollbar.html`
- `external/wpt/css/css-scrollbars/scrollbar-width-013.html`
- `external/wpt/mediacapture-streams/crashtests/enumerateDevices-after-discard-1.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-to-shared-and-service-workers.https.html`
- `external/wpt/mediacapture-streams/MediaStream-clone.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getConstraints.https.html`
- `external/wpt/mediacapture-streams/GUM-required-constraint-with-ideal-value.https.html`
- `external/wpt/mediacapture-streams/MediaStream-video-only.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-transfer-cross-agent-cluster.https.html`
- `external/wpt/mediacapture-streams/GUM-echoCancellation-boolean.https.html`
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-preload-none.https.html`
- `external/wpt/mediacapture-streams/MediaStream-id.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-persistent-permission.https.html`
- `external/wpt/mediacapture-streams/GUM-optional-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaStream-MediaElement-firstframe.https.html`
- `external/wpt/mediacapture-streams/BrowserCaptureMediaStreamTrack-cropTo.https.html`
- `external/wpt/mediacapture-streams/MediaStream-removetrack.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-not-allowed-camera.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-id.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-after-discard.https.html`
- `external/wpt/mediacapture-streams/BrowserCaptureMediaStreamTrack-restrictTo.https.html`
- `external/wpt/mediacapture-streams/idlharness.https.window.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getSettings.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrackEvent-constructor.https.html`
- `external/wpt/mediacapture-streams/GUM-impossible-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaStream-add-audio-track.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-getUserMedia.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-not-allowed-mic.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-init.https.html`
- `external/wpt/mediacapture-streams/MediaStream-supported-by-permissions-policy.html`
- `external/wpt/mediacapture-streams/GUM-api.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-applyConstraints.https.html`
- `external/wpt/mediacapture-streams/historical.https.html`
- `external/wpt/mediacapture-streams/MediaStream-default-permissions-policy.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices-returned-objects.https.html`
- `external/wpt/mediacapture-streams/GUM-invalid-facing-mode.https.html`
- `external/wpt/mediacapture-streams/GUM-trivial-constraint.https.html`
- `external/wpt/mediacapture-streams/GUM-echoCancellation-remote-only.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-enumerateDevices.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-SecureContext.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getCapabilities.https.html`
- `external/wpt/mediacapture-streams/enumerateDevices-with-navigation.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-getSettings-ended.https.html`
- `external/wpt/mediacapture-streams/overconstrained_error.https.html`
- `external/wpt/mediacapture-streams/MediaStream-gettrackid.https.html`
- `external/wpt/mediacapture-streams/MediaStream-finished-add.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-MediaElement-disabled-video-is-black.https.html`
- `external/wpt/mediacapture-streams/GUM-empty-option-param.https.html`
- `external/wpt/mediacapture-streams/GUM-unknownkey-option-param.https.html`
- `external/wpt/mediacapture-streams/GUM-deny.https.html`
- `external/wpt/mediacapture-streams/MediaStreamTrack-MediaElement-disabled-audio-is-silence.https.html`
- `external/wpt/mediacapture-streams/MediaStream-idl.https.html`
- `external/wpt/mediacapture-streams/MediaStream-audio-only.https.html`
- `external/wpt/mediacapture-streams/parallel-capture-requests.https.html`
- `external/wpt/mediacapture-streams/GUM-non-applicable-constraint.https.html`
- `external/wpt/mediacapture-streams/MediaDevices-getSupportedConstraints.https.html`
- `external/wpt/intersection-observer/svg-clipped-rect-target.html`
- `external/wpt/intersection-observer/zero-area-element-hidden.html`
- `external/wpt/intersection-observer/scroll-margin-zero.html`
- `external/wpt/intersection-observer/offset-iframe-cross-origin.html`
- `external/wpt/intersection-observer/scroll-margin-horizontal.html`
- `external/wpt/intersection-observer/scroll-margin-percent.html`
- `external/wpt/intersection-observer/transformed-iframe-003-same-origin.html`
- `external/wpt/intersection-observer/transformed-iframe-004-same-origin.html`
- `external/wpt/intersection-observer/scroll-margin-not-contained.html`
- `external/wpt/intersection-observer/svg-intersection-with-fractional-bounds-2.html`
- `external/wpt/intersection-observer/scroll-margin-no-intersect.html`
- `external/wpt/intersection-observer/inline-with-block-child-client-rect.html`
- `external/wpt/intersection-observer/root-margin-in-same-origin-iframe.html`
- `external/wpt/intersection-observer/intersection-ratio-ib-split.html`
- `external/wpt/intersection-observer/multiple-targets.html`
- `external/wpt/intersection-observer/v2/svg-root-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/border-shape-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-negative-margin-occlusion.html`
- `external/wpt/intersection-observer/v2/z-index-changes.html`
- `external/wpt/intersection-observer/v2/border-radius-shadow-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-group-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/delay-test.html`
- `external/wpt/intersection-observer/v2/svg-foreign-object-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/first-line-occlusion.html`
- `external/wpt/intersection-observer/v2/cross-origin-occlusion.sub.html`
- `external/wpt/intersection-observer/v2/blur-filter.html`
- `external/wpt/intersection-observer/v2/text-shadow.html`
- `external/wpt/intersection-observer/v2/position-relative.html`
- `external/wpt/intersection-observer/v2/svg-shape-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/text-editor-occlusion.html`
- `external/wpt/intersection-observer/v2/nested-cross-origin.sub.html`
- `external/wpt/intersection-observer/v2/3d-transform-flattened-preserve-3d-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/drop-shadow-filter-vertical-rl.html`
- `external/wpt/intersection-observer/v2/simple-effects.html`
- `external/wpt/intersection-observer/v2/svg-text-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/border-shape-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-z-order-occlusion.html`
- `external/wpt/intersection-observer/v2/cross-origin-effects.sub.html`
- `external/wpt/intersection-observer/v2/svg-drop-shadow-occlusion.html`
- `external/wpt/intersection-observer/v2/inline-occlusion.html`
- `external/wpt/intersection-observer/v2/3d-transform-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-foreign-object-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/box-reflect.html`
- `external/wpt/intersection-observer/v2/animated-opacity.html`
- `external/wpt/intersection-observer/v2/simple-occlusion.html`
- `external/wpt/intersection-observer/v2/fragmented-occluder.html`
- `external/wpt/intersection-observer/v2/3d-transform-overflow-control-occlusion.html`
- `external/wpt/intersection-observer/v2/shared-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/simple-occlusion-svg-foreign-object.html`
- `external/wpt/intersection-observer/v2/3d-transform-occlusion-2.html`
- `external/wpt/intersection-observer/v2/animated-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-overlap-inset-occlusion.html`
- `external/wpt/intersection-observer/v2/iframe-target.html`
- `external/wpt/intersection-observer/v2/svg-reference-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/border-radius-shadow-occlusion-replaced.html`
- `external/wpt/intersection-observer/v2/border-shape-dynamic-relevant-side-occlusion.html`
- `external/wpt/intersection-observer/v2/video-poster-overflow-occlusion.html`
- `external/wpt/intersection-observer/v2/gap-decorations-interior-cap-inset-occlusion.html`
- `external/wpt/intersection-observer/v2/svg-image-filter-occlusion.html`
- `external/wpt/intersection-observer/v2/delay-without-track-visibility.html`
- `external/wpt/intersection-observer/v2/position-absolute-overflow-visible-and-not-visible.html`
- `external/wpt/intersection-observer/v2/box-shadow.html`
- `external/wpt/intersection-observer/v2/scaled-target.html`
- `external/wpt/intersection-observer/v2/gap-decorations-dynamic-occlusion.html`
- `external/wpt/intersection-observer/animating.html`
- `external/wpt/intersection-observer/hidden-iframe-target-crash.html`
- `external/wpt/intersection-observer/reinsert-element.html`
- `external/wpt/intersection-observer/zero-area-element-visible.html`
- `external/wpt/intersection-observer/multicol-2.html`
- `external/wpt/intersection-observer/svg-overflow-clip-margin-iframe.sub.html`
- `external/wpt/intersection-observer/scroll-margin-nested-2.html`
- `external/wpt/intersection-observer/grow-height-and-scrolled.html`
- `external/wpt/intersection-observer/root-is-table-with-overflow-scroll.html`
- `external/wpt/intersection-observer/root-margin-scroll-margin-units.html`
- `external/wpt/intersection-observer/client-rect.html`
- `external/wpt/intersection-observer/slotted-target.html`
- `external/wpt/intersection-observer/disconnect.html`
- `external/wpt/intersection-observer/target-in-different-window.html`
- `external/wpt/intersection-observer/isIntersecting-threshold.html`
- `external/wpt/intersection-observer/rtl-clipped-root.html`
- `external/wpt/intersection-observer/same-document-root.html`
- `external/wpt/intersection-observer/fixed-position-iframe-scroll.html`
- `external/wpt/intersection-observer/target-in-detached-document.html`
- `external/wpt/intersection-observer/cross-origin-tall-iframe-rendering.sub.html`
- `external/wpt/intersection-observer/remove-element.html`
- `external/wpt/intersection-observer/fixed-position-scroll.html`
- `external/wpt/intersection-observer/scroll-and-root-margin.html`
- `external/wpt/intersection-observer/transformed-iframe-002-same-origin.html`
- `external/wpt/intersection-observer/callback-cross-realm-report-exception.html`
- `external/wpt/intersection-observer/scroll-margin-with-border-outline.html`
- `external/wpt/intersection-observer/transformed-iframe-002-cross-origin.html`
- `external/wpt/intersection-observer/scroll-margin-4-val.html`
- `external/wpt/intersection-observer/display-contents.html`
- `external/wpt/intersection-observer/zoom-scaled-target.html`
- `external/wpt/intersection-observer/explicit-root-different-document.html`
- `external/wpt/intersection-observer/iframe-no-root-with-wrapping-scroller.html`
- `external/wpt/intersection-observer/scroll-margin-nested.html`
- `external/wpt/intersection-observer/svg-container-element.html`
- `external/wpt/intersection-observer/img-lazy-loading-not-blocked-by-img-outside-viewport.html`
- `external/wpt/intersection-observer/timestamp.html`
- `external/wpt/intersection-observer/scroll-margin-non-scrolling-root.html`
- `external/wpt/intersection-observer/observer-attributes.html`
- `external/wpt/intersection-observer/empty-root-margin.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds.html`
- `external/wpt/intersection-observer/cross-document-root.html`
- `external/wpt/intersection-observer/scroll-margin-explicit-root-nested-scroller.html`
- `external/wpt/intersection-observer/transformed-non-invertible-iframe-cross-origin-crash.sub.html`
- `external/wpt/intersection-observer/root-margin-root-element.html`
- `external/wpt/intersection-observer/target-is-root.html`
- `external/wpt/intersection-observer/scroll-margin-nested-3.html`
- `external/wpt/intersection-observer/idlharness.window.html`
- `external/wpt/intersection-observer/same-document-zero-size-target.html`
- `external/wpt/intersection-observer/transform-animation.html`
- `external/wpt/intersection-observer/root-margin-rounding.html`
- `external/wpt/intersection-observer/svg-intersection-with-fractional-bounds.html`
- `external/wpt/intersection-observer/clip-path.html`
- `external/wpt/intersection-observer/thresholds-frozen-array.html`
- `external/wpt/intersection-observer/nested-cross-origin-iframe.sub.html`
- `external/wpt/intersection-observer/svg-viewbox.html`
- `external/wpt/intersection-observer/visibility-hidden.html`
- `external/wpt/intersection-observer/multiple-thresholds.html`
- `external/wpt/intersection-observer/observer-without-js-reference.html`
- `external/wpt/intersection-observer/same-document-with-document-root.html`
- `external/wpt/intersection-observer/inline-client-rect.html`
- `external/wpt/intersection-observer/initial-observation-with-threshold.html`
- `external/wpt/intersection-observer/root-margin.html`
- `external/wpt/intersection-observer/containing-block.html`
- `external/wpt/intersection-observer/shadow-content.html`
- `external/wpt/intersection-observer/same-document-no-root.html`
- `external/wpt/intersection-observer/edge-inclusive-intersection.html`
- `external/wpt/intersection-observer/iframe-no-root.html`
- `external/wpt/intersection-observer/text-target.html`
- `external/wpt/intersection-observer/transformed-non-invertible-iframe-same-origin-crash.html`
- `external/wpt/intersection-observer/isIntersecting-change-events.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds-in-iframe.html`
- `external/wpt/intersection-observer/scroll-margin-dynamic.html`
- `external/wpt/intersection-observer/svg-rect-target.html`
- `external/wpt/intersection-observer/iframe-root-with-overflow-propagation.html`
- `external/wpt/intersection-observer/scroll-margin.html`
- `external/wpt/intersection-observer/document-scrolling-element-root.html`
- `external/wpt/intersection-observer/not-in-containing-block-chain.html`
- `external/wpt/intersection-observer/scroll-margin-clip-path.html`
- `external/wpt/intersection-observer/intersection-ratio-with-fractional-bounds-2.html`
- `external/wpt/intersection-observer/fixed-position-child-scroll.html`
- `external/wpt/intersection-observer/bounding-box.html`
- `external/wpt/intersection-observer/transformed-iframe-001-same-origin.html`
- `external/wpt/intersection-observer/svg-group-target.html`
- `external/wpt/intersection-observer/multicol.html`
- `external/wpt/intersection-observer/svg-transformed-rect-target.html`
- `external/wpt/intersection-observer/padding-clip.html`
- `external/wpt/intersection-observer/svg-stroke-change.html`
- `external/wpt/intersection-observer/cross-origin-tall-iframe.sub.html`
- `external/wpt/intersection-observer/observe-after-unobserve.html`
- `external/wpt/intersection-observer/unclipped-root.html`
- `external/wpt/intersection-observer/observer-exceptions.html`
- `external/wpt/intersection-observer/display-none.html`
- `external/wpt/intersection-observer/scroll-margin-iframe.html`
- `external/wpt/intersection-observer/svg-target-changes-position.html`
- `external/wpt/intersection-observer/svg-image.html`
- `external/wpt/intersection-observer/root-vertical-rl.html`
- `external/wpt/intersection-observer/offset-iframe-same-origin.html`
- `external/wpt/intersection-observer/observer-callback-arguments.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes.html`
- `external/wpt/focus/synthetic-focus-event-crash.html`
- `external/wpt/focus/focus-centers-element.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe-contentwindow.html`
- `external/wpt/focus/iframe-focuses-parent-same-site.html`
- `external/wpt/focus/focus-restoration-in-different-site-iframes-window.html`
- `external/wpt/focus/scroll-matches-focus.html`
- `external/wpt/focus/focus-large-element-in-overflow-hidden-container.html`
- `external/wpt/focus/focus-sync-when-blur.html`
- `external/wpt/focus/nested-focus-within-iframe-focus-event.html`
- `external/wpt/focus/anchor-remove-href.html`
- `external/wpt/focus/focus-restoration-in-same-site-iframes-window.html`
- `external/wpt/focus/focus-visible-element-in-overflow-hidden-container.html`
- `external/wpt/focus/ancestor-activeelement-after-child-lose-focus.html`
- `external/wpt/focus/activeelement-after-nested-loses-focus.html`
- `external/wpt/focus/cross-origin-ancestor-activeelement-after-child-lose-focus.sub.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-same-site-iframe-contentwindow.html`
- `external/wpt/focus/activeelement-after-immediately-focusing-different-site-iframe.html`
- `external/wpt/focus/focus-double-sync-calls.html`
- `external/wpt/focus/iframe-focuses-parent-different-site.html`
- `external/wpt/focus/focus-contenteditable-element-in-iframe-scroll-into-view.html`
- `external/wpt/svg/painting/marker-with-clip-path-cycle-crash.html`
- `external/wpt/svg/painting/marker-orient-001.svg`
- `external/wpt/svg/painting/animations/stroke-dashoffset-composition.html`
- `external/wpt/svg/painting/animations/stroke-dasharray-composition.html`
- `external/wpt/svg/painting/animations/stroke-width-composition.html`
- `external/wpt/svg/painting/foreignObject-overflow.html`
- `external/wpt/svg/painting/color-interpolation-animation.html`
- `external/wpt/svg/painting/parsing/marker-start-computed.svg`
- `external/wpt/svg/painting/parsing/fill-opacity-computed.svg`
- `external/wpt/svg/painting/parsing/marker-start-valid.svg`
- `external/wpt/svg/painting/parsing/fill-rule-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-width-computed.svg`
- `external/wpt/svg/painting/parsing/fill-valid.svg`
- `external/wpt/svg/painting/parsing/color-interpolation-valid.svg`
- `external/wpt/svg/painting/parsing/marker-mid-invalid.svg`
- `external/wpt/svg/painting/parsing/shape-rendering-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-miterlimit-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-linecap-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-dashoffset-valid.svg`
- `external/wpt/svg/painting/parsing/fill-rule-computed.svg`
- `external/wpt/svg/painting/parsing/image-rendering-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-opacity-invalid.svg`
- `external/wpt/svg/painting/parsing/fill-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-linecap-invalid.svg`
- `external/wpt/svg/painting/parsing/fill-rule-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-opacity-computed.svg`
- `external/wpt/svg/painting/parsing/marker-mid-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-width-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-opacity-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-dashoffset-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-dasharray-invalid.svg`
- `external/wpt/svg/painting/parsing/shape-rendering-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-computed.svg`
- `external/wpt/svg/painting/parsing/paint-order-computed.svg`
- `external/wpt/svg/painting/parsing/shape-rendering-computed.svg`
- `external/wpt/svg/painting/parsing/marker-computed.svg`
- `external/wpt/svg/painting/parsing/color-interpolation-computed.svg`
- `external/wpt/svg/painting/parsing/marker-shorthand.svg`
- `external/wpt/svg/painting/parsing/stroke-miterlimit-invalid.svg`
- `external/wpt/svg/painting/parsing/marker-valid.svg`
- `external/wpt/svg/painting/parsing/marker-end-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-linejoin-valid.svg`
- `external/wpt/svg/painting/parsing/color-interpolation-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-width-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-dashoffset-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-linecap-valid.svg`
- `external/wpt/svg/painting/parsing/paint-order-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-linejoin-computed.svg`
- `external/wpt/svg/painting/parsing/image-rendering-valid.svg`
- `external/wpt/svg/painting/parsing/image-rendering-computed.svg`
- `external/wpt/svg/painting/parsing/stroke-invalid.svg`
- `external/wpt/svg/painting/parsing/fill-opacity-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-valid.svg`
- `external/wpt/svg/painting/parsing/marker-end-computed.svg`
- `external/wpt/svg/painting/parsing/marker-end-valid.svg`
- `external/wpt/svg/painting/parsing/marker-start-invalid.svg`
- `external/wpt/svg/painting/parsing/paint-order-invalid.svg`
- `external/wpt/svg/painting/parsing/marker-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-dasharray-computed.svg`
- `external/wpt/svg/painting/parsing/text-rendering-computed.svg`
- `external/wpt/svg/painting/parsing/text-rendering-valid.svg`
- `external/wpt/svg/painting/parsing/fill-computed.svg`
- `external/wpt/svg/painting/parsing/marker-mid-computed.svg`
- `external/wpt/svg/painting/parsing/fill-opacity-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-dasharray-valid.svg`
- `external/wpt/svg/painting/parsing/text-rendering-invalid.svg`
- `external/wpt/svg/painting/parsing/stroke-miterlimit-valid.svg`
- `external/wpt/svg/painting/parsing/stroke-linejoin-invalid.svg`
- `external/wpt/svg/painting/reftests/marker-path-021.svg`
- `external/wpt/svg/painting/reftests/paint-context-002.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-srgb.svg`
- `external/wpt/svg/painting/reftests/marker-units-userspaceonuse-non-scaling-stroke.svg`
- `external/wpt/svg/painting/reftests/fallback-002.svg`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dasharray-path-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-fill-xyz.svg`
- `external/wpt/svg/painting/reftests/large-transform-001.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rgb-modern.svg`
- `external/wpt/svg/painting/reftests/open-subpath-ends-meet-butt-cap.tentative.html`
- `external/wpt/svg/painting/reftests/marker-units-strokewidth-non-scaling-stroke-bounds.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-001.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-hwb.svg`
- `external/wpt/svg/painting/reftests/paint-context-008.svg`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dasharray-rect-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-fill-rgb-legacy-percent.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-xyz-d65.svg`
- `external/wpt/svg/painting/reftests/paint-fill-rgb-modern.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rec2020.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-xyz-d50.svg`
- `external/wpt/svg/painting/reftests/marker-path-002.svg`
- `external/wpt/svg/painting/reftests/paint-fill-oklch.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-007.html`
- `external/wpt/svg/painting/reftests/paint-fill-rgb-legacy.svg`
- `external/wpt/svg/painting/reftests/gradient-external-reference.svg`
- `external/wpt/svg/painting/reftests/paint-context-005.svg`
- `external/wpt/svg/painting/reftests/paint-fill-oklab.svg`
- `external/wpt/svg/painting/reftests/open-subpath-ends-meet-square-cap.tentative.html`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-003.html`
- `external/wpt/svg/painting/reftests/paint-context-006.svg`
- `external/wpt/svg/painting/reftests/markers-orient-002.svg`
- `external/wpt/svg/painting/reftests/paint-fill-xyz-d50.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-008.html`
- `external/wpt/svg/painting/reftests/closed-subpath-join.html`
- `external/wpt/svg/painting/reftests/markers-orient-001.svg`
- `external/wpt/svg/painting/reftests/paint-context-003.svg`
- `external/wpt/svg/painting/reftests/fill-local-url-with-base-001.html`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dasharray-line-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-fill-lab.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-009.html`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-005.html`
- `external/wpt/svg/painting/reftests/paint-fill-xyz-d65.svg`
- `external/wpt/svg/painting/reftests/paint-fill-hsl.svg`
- `external/wpt/svg/painting/reftests/percentage-attribute.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rgb-percent-rounding.svg`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dashoffset-line-viewbox-update.html`
- `external/wpt/svg/painting/reftests/small-nested-viewbox.html`
- `external/wpt/svg/painting/reftests/paint-fill-a98-rgb.svg`
- `external/wpt/svg/painting/reftests/paint-fill-rgb-percent-rounding.svg`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dashoffset-path-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-hsl-legacy.svg`
- `external/wpt/svg/painting/reftests/paint-fill-srgb-linear.svg`
- `external/wpt/svg/painting/reftests/marker-implicit-subpaths.html`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-text-css-transform.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rgb-legacy.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-with-none-preserve-aspect-ratio.html`
- `external/wpt/svg/painting/reftests/marker-path-001.svg`
- `external/wpt/svg/painting/reftests/marker-path-012.svg`
- `external/wpt/svg/painting/reftests/paint-fill-display-p3.svg`
- `external/wpt/svg/painting/reftests/pattern-external-reference.svg`
- `external/wpt/svg/painting/reftests/symbol-in-mask.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-hsl.svg`
- `external/wpt/svg/painting/reftests/marker-context-fill-transform.html`
- `external/wpt/svg/painting/reftests/fill-change-leaves-other-shapes-in-place.svg`
- `external/wpt/svg/painting/reftests/marker-units-strokewidth-non-scaling-stroke.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-srgb-linear.svg`
- `external/wpt/svg/painting/reftests/paint-order-003.svg`
- `external/wpt/svg/painting/reftests/mask-percentage.html`
- `external/wpt/svg/painting/reftests/marker-path-013.svg`
- `external/wpt/svg/painting/reftests/marker-path-003.svg`
- `external/wpt/svg/painting/reftests/paint-order-001.svg`
- `external/wpt/svg/painting/reftests/paint-context-004.svg`
- `external/wpt/svg/painting/reftests/paint-fill-srgb.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-rgb-legacy-percent.svg`
- `external/wpt/svg/painting/reftests/marker-data-uri-reference.svg`
- `external/wpt/svg/painting/reftests/paint-fill-lch.svg`
- `external/wpt/svg/painting/reftests/paint-order-002.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-precision-loss.html`
- `external/wpt/svg/painting/reftests/svg-percent-stroke-dashoffset-rect-viewbox-update.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-oklch.svg`
- `external/wpt/svg/painting/reftests/zero-scale-svg-transform-inside-g-tag.html`
- `external/wpt/svg/painting/reftests/paint-fill-attr-a98-rgb.svg`
- `external/wpt/svg/painting/reftests/marker-orient-auto-closepath.svg`
- `external/wpt/svg/painting/reftests/open-subpath-ends-meet-round-cap.tentative.html`
- `external/wpt/svg/painting/reftests/mask-print.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-010.html`
- `external/wpt/svg/painting/reftests/path-fill-after-many-edges.html`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-non-uniform-scale.html`
- `external/wpt/svg/painting/reftests/text-shadow-02.html`
- `external/wpt/svg/painting/reftests/marker-path-011.svg`
- `external/wpt/svg/painting/reftests/fallback-001.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-lch.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-006.html`
- `external/wpt/svg/painting/reftests/percentage.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-002.html`
- `external/wpt/svg/painting/reftests/visibility-collapse-001.html`
- `external/wpt/svg/painting/reftests/paint-fill-hex.svg`
- `external/wpt/svg/painting/reftests/paint-fill-prophoto-rgb.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-outer-svg-transform.html`
- `external/wpt/svg/painting/reftests/marker-external-reference.svg`
- `external/wpt/svg/painting/reftests/paint-order-text-decorations.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-display-p3.svg`
- `external/wpt/svg/painting/reftests/text-shadow-03.html`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-004.html`
- `external/wpt/svg/painting/reftests/paint-fill-rec2020.svg`
- `external/wpt/svg/painting/reftests/paint-context-001.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-prophoto-rgb.svg`
- `external/wpt/svg/painting/reftests/paint-fill-hsl-legacy.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-lab.svg`
- `external/wpt/svg/painting/reftests/paint-fill-hwb.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-hex.svg`
- `external/wpt/svg/painting/reftests/paint-context-007.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-oklab.svg`
- `external/wpt/svg/painting/reftests/paint-fill-attr-xyz.svg`
- `external/wpt/svg/painting/reftests/non-scaling-stroke-paint-server-transform.html`
- `external/wpt/svg/painting/inheritance.svg`
- `external/wpt/svg/painting/inner-outer-svg-overflow-auto.html`
- `external/wpt/svg/painting/marker-008.svg`
- `external/wpt/svg/painting/marker-009.svg`
- `external/wpt/svg/painting/color-mix-currentcolor-fill-stroke-repaint.html`
- `external/wpt/svg/painting/marker-002.svg`
- `external/wpt/svg/painting/paint-stroke.html`
- `external/wpt/svg/painting/animated-dashoffset-odd-dasharray.html`
- `external/wpt/svg/painting/currentColor-override-pserver-fallback.svg`
- `external/wpt/svg/painting/marker-001.svg`
- `external/wpt/svg/painting/scripted/marker-element-added.html`
- `external/wpt/svg/painting/scripted/paint-order-computed-value-01.svg`
- `external/wpt/svg/painting/scripted/SVGMarkerElement-orientType-synchronization.html`
- `external/wpt/svg/painting/marker-007.svg`
- `external/wpt/svg/painting/text-clip-path-transform.html`
- `external/wpt/svg/painting/mask-containing-image-with-clip-path.svg`
- `external/wpt/svg/painting/currentColor-override-pserver-fill.svg`
- `external/wpt/svg/painting/foreignObject-visible-overflow-negative-position.html`
- `external/wpt/svg/painting/svg-percent-stroke-width-viewbox-update.html`
- `external/wpt/svg/painting/will-change-under-mask.html`
- `external/wpt/svg/painting/clip-path-use-dynamic-update-line.html`
- `external/wpt/svg/painting/color-interpolation-001.svg`
- `external/wpt/svg/painting/marker-003.svg`
- `external/wpt/svg/painting/currentColor-override-pserver-stroke.svg`
- `external/wpt/svg/painting/clip-path-non-scaling-stroke-shrink.html`
- `external/wpt/svg/painting/text-mask-transform.html`
- `external/wpt/svg/painting/subpixel-clip-path-transform.html`
- `external/wpt/svg/painting/negative-dashoffset-odd-dasharray.html`
- `external/wpt/svg/painting/clip-path-use-dynamic-update.html`
- `external/wpt/svg/painting/inline-svg-resize-viewport-dependent-mask.html`
- `external/wpt/svg/painting/currentcolor-fill-stroke-repaint.html`
- `external/wpt/svg/painting/marker-004.svg`
- `external/wpt/svg/painting/marker-with-mask-cycle-crash.html`
- `external/wpt/svg/painting/fill-rule-no-interpolation.html`
- `external/wpt/svg/painting/svg-child-will-change-transform-invalidation.html`
- `external/wpt/svg/pservers/inheritance.svg`
- `external/wpt/svg/pservers/pattern-with-invalid-base-cloned-thcrash.html`
- `external/wpt/svg/pservers/radial-gradient-undefined-fx-fy.html`
- `external/wpt/svg/pservers/scripted/stop-color-inheritance-currentcolor.svg`
- `external/wpt/svg/pservers/scripted/radial-gradient-transform-clear.svg`
- `external/wpt/svg/pservers/scripted/pattern-transform-clear.svg`
- `external/wpt/svg/pservers/scripted/svg-fill-currentcolor-visited-getcomputedstyle.html`
- `external/wpt/svg/pservers/scripted/linear-gradient-transform-clear.svg`
- `external/wpt/svg/pservers/parsing/stop-color-invalid.svg`
- `external/wpt/svg/pservers/parsing/stop-color-valid.svg`
- `external/wpt/svg/pservers/parsing/stop-opacity-invalid.svg`
- `external/wpt/svg/pservers/parsing/stop-opacity-valid.svg`
- `external/wpt/svg/pservers/parsing/stop-opacity-computed.svg`
- `external/wpt/svg/pservers/parsing/stop-color-computed.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-invalid-uri.svg`
- `external/wpt/svg/pservers/reftests/gradient-transform-template-inheritance.svg`
- `external/wpt/svg/pservers/reftests/percent-encoded-fragment-fill-stroke.html`
- `external/wpt/svg/pservers/reftests/radialgradient-basic-003.svg`
- `external/wpt/svg/pservers/reftests/gradient-objectBoundingBox-absolute-units.svg`
- `external/wpt/svg/pservers/reftests/pattern-viewbox-01.svg`
- `external/wpt/svg/pservers/reftests/linear-gradient-transform-empty-attr.svg`
- `external/wpt/svg/pservers/reftests/pattern-nested-different-scales.svg`
- `external/wpt/svg/pservers/reftests/pattern-text-01.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-02.svg`
- `external/wpt/svg/pservers/reftests/radialgradient-basic-002.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-currentcolor-2.svg`
- `external/wpt/svg/pservers/reftests/stop-color-currentcolor-dynamic-001.svg`
- `external/wpt/svg/pservers/reftests/radialgradient-fully-overlapping.svg`
- `external/wpt/svg/pservers/reftests/css-color-visited-currentcolor-svg-fill.html`
- `external/wpt/svg/pservers/reftests/percent-encoded-fragment-refs.html`
- `external/wpt/svg/pservers/reftests/gradient-color-interpolation.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-none-3.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-01.svg`
- `external/wpt/svg/pservers/reftests/gradient-on-use-context-fill-after-font-size-change.html`
- `external/wpt/svg/pservers/reftests/gradient-on-tspan-after-font-size-change.html`
- `external/wpt/svg/pservers/reftests/fill-fallback-currentcolor-1.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-none-2.svg`
- `external/wpt/svg/pservers/reftests/pattern-target-bbox-change.svg`
- `external/wpt/svg/pservers/reftests/pattern-ancestor-transform-scale-change.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-template-inheritance.svg`
- `external/wpt/svg/pservers/reftests/gradient-transform-03.svg`
- `external/wpt/svg/pservers/reftests/stroke-fallback-invalid-uri.svg`
- `external/wpt/svg/pservers/reftests/fill-fallback-none-1.svg`
- `external/wpt/svg/pservers/reftests/gradient-transform-01.svg`
- `external/wpt/svg/pservers/reftests/radial-gradient-transform-empty-attr.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-03.svg`
- `external/wpt/svg/pservers/reftests/gradient-transform-02.svg`
- `external/wpt/svg/pservers/reftests/pattern-inheritance-template-pattern-removed.svg`
- `external/wpt/svg/pservers/reftests/pattern-transform-empty-attr.svg`
- `fast/media/mq-compound-query-02.html`
- `fast/media/lifetime.html`
- `fast/media/matchmedium-query-api.html`
- `fast/media/media-query-list-01.html`
- `fast/media/mq-resolution-dpi-dpcm-warning.html`
- `fast/media/media-svg-crash.html`
- `fast/media/mq-relative-constraints-06.html`
- `fast/media/mq-invalid-syntax-04.html`
- `fast/media/mq-hover.html`
- `fast/media/mq-relative-constraints-08.html`
- `fast/media/media-descriptor-syntax-05.html`
- `fast/media/media-query-and.html`
- `fast/media/mq-parsing.html`
- `fast/media/mq-max-pixel-ratio.html`
- `fast/media/mq-width-absolute-04.html`
- `fast/media/media-type-syntax-01.html`
- `fast/media/mq-resolution-pagezoom.html`
- `fast/media/mq-js-update-media.html`
- `fast/media/mq-invalid-syntax-05.html`
- `fast/media/media-query-overflow-value.html`
- `fast/media/media-query-list-syntax.html`
- `fast/media/mq-min-pixel-ratio.html`
- `fast/media/color-does-not-include-alpha.html`
- `fast/media/mq-display-mode.html`
- `fast/media/mq-width-absolute-03.html`
- `fast/media/move-video-to-new-document-crash.html`
- `fast/media/mq-simple-query-05.html`
- `fast/media/mq-pixel-ratio-print.html`
- `fast/media/media-query-list-callback.html`
- `fast/media/mq-grid-02.html`
- `fast/media/mq-pointer.html`
- `fast/media/mq-transform-02.html`
- `fast/media/mq-orientation.html`
- `fast/media/media-descriptor-syntax-04.html`
- `fast/media/mq-relative-constraints-05.html`
- `fast/media/media-element-move-to-new-document-crash.html`
- `fast/media/readystate-update-in-detached-context.html`
- `fast/media/mq-grid-01.html`
- `fast/media/mq-simple-neg-query-02.html`
- `fast/media/mq-scan-02.html`
- `fast/media/mq-valueless.html`
- `fast/media/mq-invalid-syntax-01.html`
- `fast/media/mq-width-pagezoom.html`
- `fast/media/update-media-query-css-parser.html`
- `fast/media/mq-invalid-media-type.html`
- `fast/media/mq-relative-constraints-10.html`
- `fast/media/mq-relative-constraints-09.html`
- `fast/media/mq-display-mode-fullscreen.html`
- `fast/media/viewport-media-query-synchronous.html`
- `fast/media/mq-invalid-media-feature-03.html`
- `fast/media/mq-min-constraint.html`
- `fast/media/mq-size-include-scrollbars.html`
- `fast/media/media-query-list-missing-arguments.html`
- `fast/media/mq-aspect-ratio-overflow.html`
- `fast/media/mq-width-absolute-02.html`
- `fast/media/mq-simple-neg-query-05.html`
- `fast/media/mq-relative-constraints-07.html`
- `fast/media/mq-compound-query-05.html`
- `fast/media/mq-invalid-syntax-02.html`
- `fast/media/mq-simple-query-02.html`
- `fast/media/mq-js-media-except-02.html`
- `fast/media/mq-append-delete.html`
- `fast/media/implicit-media-all.html`
- `fast/media/media-descriptor-syntax-02.html`
- `fast/media/mq-simple-neg-query-01.html`
- `fast/media/mq-invalid-media-feature-04.html`
- `fast/media/media-query-listener-gc.html`
- `fast/media/mq-width-on-zoom.html`
- `fast/media/content-visibility-video-insert-crash.html`
- `fast/media/mq-resolution.html`
- `fast/media/media-query-list-dom-events.html`
- `fast/media/mq-js-stylesheet-media-03.html`
- `fast/media/mq-invalid-media-feature-01.html`
- `fast/media/resolution-change-on-page-zoom.html`
- `fast/media/mq-width-absolute-01.html`
- `fast/media/mq-color-gamut-api.html`
- `fast/media/mq-compound-query-04.html`
- `fast/media/mq-simple-query-01.html`
- `fast/media/media-feature-monochrome.html`
- `fast/media/mq-unknown-ident-values.html`
- `fast/media/mq-pixel-ratio.html`
- `fast/media/mq-invalid-media-feature-02.html`
- `fast/media/viewport-media-query.html`
- `fast/media/empty-media-rule.html`
- `fast/media/mq-invalid-syntax-03.html`
- `fast/media/media-query-list-detached-document.html`
- `fast/media/monochrome.html`
- `fast/media/mq-color-index-02.html`
- `fast/media/mq-relative-constraints-03.html`
- `fast/media/mq-simple-neg-query-04.html`
- `fast/media/mq-simple-neg-query-03.html`
- `fast/media/mq-js-stylesheet-media-04.html`
- `fast/media/media-descriptor-syntax-06.html`
- `fast/media/mq-js-stylesheet-media-02.html`
- `fast/media/media-descriptor-syntax-03.html`
- `fast/media/media-query-list-listener.html`
- `fast/media/import-media-01.html`
- `fast/media/mq-js-media-forward-syntax.html`
- `fast/media/mq-scan-01.html`
- `fast/media/mq-viewport-units.html`
- `fast/media/mq-simple-query-04.html`
- `fast/media/mq-compound-query-03.html`
- `fast/media/mq-aspect-ratio.html`
- `fast/media/mq-relative-constraints-02.html`
- `fast/media/mq-color-index-01.html`
- `fast/media/print-restores-previous-mediatype.html`
- `fast/media/media-query-list-listener-ordering.html`
- `fast/media/mq-with-screen-size-in-physical-pixels-quirk.html`
- `fast/media/media-type-syntax-02.html`
- `fast/media/mq-compound-query-01.html`
- `fast/media/mq-js-stylesheet-media-01.html`
- `fast/media/invalid-lengths.html`
- `fast/media/mq-js-media-except-01.html`
- `fast/media/mq-simple-query-03.html`
- `fast/media/media-query-invalid-value.html`
- `fast/media/mq-js-media-except-03.html`
- `fast/media/media-descriptor-syntax-01.html`
- `fast/media/mq-relative-constraints-04.html`
- `fast/media/HTMLMediaElement-construction-in-detached-document.html`
- `inspector-protocol/emulation/restore-emulated-media-on-disconnect.js`
- `inspector-protocol/emulation/system-media-queries-developer-tools.js`
- `inspector-protocol/emulation/set-css-media-feature-override.js`
- `svg/masking/mask-type-alpha.svg`
- `svg/masking/mask-with-visibility-hidden-group.html`
- `svg/masking/mask-type-luminance.svg`
- `svg/masking/mask-within-feimage-filter-on-root-crash.html`
- `svg/masking/css-mask-of-root.html`
- `svg/masking/mask-valid-reference-wrong-element-type-crash.html`
- `svg/masking/mask-type-not-set.svg`
- `svg/masking/mask-of-root.html`
- `svg/custom/textPath-change-reference2-using-baseval-pattern.svg`
- `svg/custom/mask-colorspace.svg`
- `svg/custom/assert-empty-layout-attributes.svg`
- `svg/custom/pending-resource-leak-3.svg`
- `svg/custom/tabindex-order.html`
- `svg/custom/fill-update.svg`
- `svg/custom/preserve-aspect-ratio-syntax.svg`
- `svg/custom/percent-height.svg`
- `svg/custom/pattern-referencing-preserve-aspect-ratio.svg`
- `svg/custom/empty-merge.svg`
- `svg/custom/keyTimes-parsing-error.html`
- `svg/custom/use-image-in-g.svg`
- `svg/custom/pattern-userSpaceOnUse-userToBaseTransform.xhtml`
- `svg/custom/viewport-update.svg`
- `svg/custom/inline-style-overrides-filter.svg`
- `svg/custom/use-recursion-1.svg`
- `svg/custom/use-invalid-pattern.svg`
- `svg/custom/image-rescale-clip.html`
- `svg/custom/pattern-size-bigger-than-target-size.svg`
- `svg/custom/attribute-namespace-check.svg`
- `svg/custom/invalid-text-content.svg`
- `svg/custom/use-on-disallowed-foreign-object-3.svg`
- `svg/custom/textPath-assert.svg`
- `svg/custom/use-child-change-by-parser.html`
- `svg/custom/click-internal-anchor-with-use-crash.xhtml`
- `svg/custom/invalid-transforms.svg`
- `svg/custom/path-bad-data.svg`
- `svg/custom/transform-removeAttributeNS.svg`
- `svg/custom/animate-disallowed-use-element.svg`
- `svg/custom/circular-clip-path-references-crash.svg`
- `svg/custom/foreignobject-crash-with-absolute-positioned-children.svg`
- `svg/custom/visibility-enable-on-svg-element-contained-viewport-size.html`
- `svg/custom/gradient-stroke-width.svg`
- `svg/custom/control-points-for-S-and-T.svg`
- `svg/custom/getBBox-empty-container.html`
- `svg/custom/feDisplacementMap-01.svg`
- `svg/custom/elementTimeControl-nan-crash.html`
- `svg/custom/textPath-modify-child.svg`
- `svg/custom/image-large-bitmap-unclosed.svg`
- `svg/custom/svg-getelementid.xhtml`
- `svg/custom/linking-a-03-b-all.svg`
- `svg/custom/svgdom-manipulation-of-svg-root-width-before-attach.html`
- `svg/custom/gradient-rgba-stop-color-w-opacity-3.svg`
- `svg/custom/dominant-baseline-hanging.svg`
- `svg/custom/focus-ring.svg`
- `svg/custom/use-referencing-nonexisting-symbol.svg`
- `svg/custom/pattern-skew-transformed.svg`
- `svg/custom/path-update.svg`
- `svg/custom/create-metadata-element.svg`
- `svg/custom/textPath-path-change2.svg`
- `svg/custom/js-update-image-and-display3.svg`
- `svg/custom/pattern-directly-and-indirectly-referenced.svg`
- `svg/custom/gradient-with-1d-boundingbox.svg`
- `svg/custom/invalid-gradient-with-xlink.svg`
- `svg/custom/use-transfer-width-height-properties-to-symbol2.svg`
- `svg/custom/pending-resource-leak.svg`
- `svg/custom/opacity-overflow.svg`
- `svg/custom/svg-fonts-with-no-element-reference.html`
- `svg/custom/scroll-to-anchor-in-symbol.svg`
- `svg/custom/empty-clip-path.svg`
- `svg/custom/attribute-default-value-after-removal.html`
- `svg/custom/image-with-aspect-ratio-stretch.svg`
- `svg/custom/transform-scale-parse.svg`
- `svg/custom/rootelement.svg`
- `svg/custom/circle-update-to-empty.html`
- `svg/custom/empty-viewbox-attr.svg`
- `svg/custom/recursive-use2.svg`
- `svg/custom/visibility-override-filter.svg`
- `svg/custom/alignment-baseline-modes.svg`
- `svg/custom/circular-marker-reference-1.svg`
- `svg/custom/recursive-use.svg`
- `svg/custom/size-follows-container-size.html`
- `svg/custom/pattern-with-transformation.svg`
- `svg/custom/foreignObject-font-size-on-zoom.html`
- `svg/custom/tiling-regular-hexagonal-crash.svg`
- `svg/custom/use-dynamic-attribute-setting.html`
- `svg/custom/use-on-g-containing-foreignObject-and-image.svg`
- `svg/custom/pattern-scaling.svg`
- `svg/custom/svg-image-par-none-zero-intrinsic-size.html`
- `svg/custom/visibility-override-clip.svg`
- `svg/custom/use-transfer-width-height-properties-to-svg2.svg`
- `svg/custom/mask-excessive-malloc.svg`
- `svg/custom/feComponentTransfer-Discrete.svg`
- `svg/custom/stroked-pattern.svg`
- `svg/custom/SVGMatrix-interface.svg`
- `svg/custom/use-font-face-crash.svg`
- `svg/custom/crash-textPath-attributes.html`
- `svg/custom/boundingBox.html`
- `svg/custom/zero-path-square-cap-rendering.svg`
- `svg/custom/container-opacity-clip-viewBox.svg`
- `svg/custom/use-nested-external-href.html`
- `svg/custom/viewBox-empty.html`
- `svg/custom/svg-image-container-size.html`
- `svg/custom/use-event-handler-on-referenced-element.svg`
- `svg/custom/SVGException.html`
- `svg/custom/mask-with-all-units.svg`
- `svg/custom/gradient-stop-display-none-crash.svg`
- `svg/custom/bug45331.svg`
- `svg/custom/text-gradient-no-content.svg`
- `svg/custom/resources-css-scaled.html`
- `svg/custom/textPath-insert-path-pattern.svg`
- `svg/custom/object-sizing-zero-intrinsic-width-height.html`
- `svg/custom/bad-attributeName-crash.html`
- `svg/custom/pattern-content-cycle-w-resourceless-container.html`
- `svg/custom/pattern-3-step-cycle-dynamic-3.html`
- `svg/custom/dominant-baseline-inherit.svg`
- `svg/custom/marker-opacity.svg`
- `svg/custom/SVGRect-explicit-zero-rounding-radius.svg`
- `svg/custom/getBBox-perpendicular-polyline.svg`
- `svg/custom/animate-motion-crash.svg`
- `svg/custom/textPath-change-id-pattern.svg`
- `svg/custom/painting-marker-07-f-inherit.svg`
- `svg/custom/use-xy-property-mutation.html`
- `svg/custom/use-transfer-width-height-properties-to-symbol.svg`
- `svg/custom/duplicate-ids-id-mutation.html`
- `svg/custom/g-outside-svg.html`
- `svg/custom/pointer-events-on-svg-with-pointer.xhtml`
- `svg/custom/textPath-path-change.svg`
- `svg/custom/path-multiple-movetos.svg`
- `svg/custom/use-recursion-3.svg`
- `svg/custom/path-zero-strokewidth.svg`
- `svg/custom/keySplines-parsing-error.html`
- `svg/custom/mixed-percent-size-zoom.svg`
- `svg/custom/polyline-invalid-points.svg`
- `svg/custom/textPath-startoffset-pattern.svg`
- `svg/custom/dynamic-empty-path.svg`
- `svg/custom/use-event-retargeting.html`
- `svg/custom/gradient-stop-outside-gradient.html`
- `svg/custom/no-fixed-in-svg-assert.html`
- `svg/custom/js-update-image-and-display.svg`
- `svg/custom/gradient-rotated-bbox.svg`
- `svg/custom/embedded-svg-allowed-in-dashboard.xml`
- `svg/custom/global-constructors.html`
- `svg/custom/default-font-settings.svg`
- `svg/custom/duplicate-ids-removal.html`
- `svg/custom/crash-text-in-textpath.svg`
- `svg/custom/textPath-change-reference2.svg`
- `svg/custom/dominant-baseline-modes.svg`
- `svg/custom/animate-disallowed-mask-element.svg`
- `svg/custom/use-property-changes-through-svg-dom.svg`
- `svg/custom/bug78807.svg`
- `svg/custom/svg-fonts-unloaded-segment.html`
- `svg/custom/a-focus-by-tab-offscreen.html`
- `svg/custom/svg-width-intrinsic-crash.html`
- `svg/custom/gradient-containing-disallow-elements.svg`
- `svg/custom/use-referencing-itself.svg`
- `svg/custom/use-nested-disallowed-target-on-inner.svg`
- `svg/custom/document-all-includes-svg.html`
- `svg/custom/object-sizing-explicit-height.xhtml`
- `svg/custom/percentage-rect.svg`
- `svg/custom/path-moveto-only-rendering.svg`
- `svg/custom/pattern-rotate-gaps.svg`
- `svg/custom/textPath-path-change2-pattern.svg`
- `svg/custom/use-in-symbol-with-offset.svg`
- `svg/custom/svgpolyparser-extra-space.svg`
- `svg/custom/calc-expression-with-zoom.html`
- `svg/custom/use-instanceRoot-event-listener-liveness.xhtml`
- `svg/custom/svg-length-value-crash.svg`
- `svg/custom/marker-zero-length-linecaps.svg`
- `svg/custom/image-href.html`
- `svg/custom/text-x-dx-lists.svg`
- `svg/custom/root-size-attribute-changes.html`
- `svg/custom/use-cycle-with-attr-eventhandler-nested.html`
- `svg/custom/assert-on-node-removal.html`
- `svg/custom/text-use-click-crash.xhtml`
- `svg/custom/display-table-caption-inherit-text.xhtml`
- `svg/custom/use-on-disallowed-foreign-object-6.svg`
- `svg/custom/use-external-local-fill.html`
- `svg/custom/use-extern-href.svg`
- `svg/custom/textPath-change-id2-pattern.svg`
- `svg/custom/polyline-points-crash.html`
- `svg/custom/object-sizing.xhtml`
- `svg/custom/inline-svg-use-available-width-in-stf.html`
- `svg/custom/marker-overflow-clip.svg`
- `svg/custom/shadow-dom-resource-reference-2.html`
- `svg/custom/text-node-in-text-invalidated.svg`
- `svg/custom/textPath-startoffset.svg`
- `svg/custom/use-on-disallowed-foreign-object-5.svg`
- `svg/custom/empty-className-baseVal-crash.html`
- `svg/custom/load-image-removed-in-onload.html`
- `svg/custom/clip-synthetic-node.html`
- `svg/custom/marker-layout-invalidation.html`
- `svg/custom/use-nested-sibling-symbols.html`
- `svg/custom/use-recalcStyle-crash.svg`
- `svg/custom/uri-reference-handling.svg`
- `svg/custom/radialGradient-focal-radius.svg`
- `svg/custom/local-url-reference-srcdoc.html`
- `svg/custom/dynamic-viewBox.svg`
- `svg/custom/SVGRect-without-rx-or-ry.svg`
- `svg/custom/dynamic-svg-document-creation.svg`
- `svg/custom/text-tref-03-b-dynamic2.svg`
- `svg/custom/use-nested-extern-href-non-existent-crash.html`
- `svg/custom/object-sizing-no-width-height.xhtml`
- `svg/custom/poly-identify.svg`
- `svg/custom/resource-nesting-layout-cycle-1.svg`
- `svg/custom/stateful-fill-opacity.html`
- `svg/custom/marker-referencePoint.svg`
- `svg/custom/symbol-viewport-element-crash.svg`
- `svg/custom/use-animation-in-fill.html`
- `svg/custom/marker-getPropertyValue.svg`
- `svg/custom/rootmost-svg-xy-attrs.xhtml`
- `svg/custom/pattern-3-step-cycle-dynamic-1.html`
- `svg/custom/use-on-non-svg-namespaced-element.svg`
- `svg/custom/pattern-no-pixelation.svg`
- `svg/custom/non-scaling-stroke-on-empty-shapes.html`
- `svg/custom/use-nested-symbol-viewport.html`
- `svg/custom/svg-viewBox-dynamic.html`
- `svg/custom/inline-style-overrides-markers.svg`
- `svg/custom/svg-root-padding-top.html`
- `svg/custom/linking-a-03-b-viewTarget.svg`
- `svg/custom/text-decoration-visibility.svg`
- `svg/custom/SVGRect-without-rx-or-ry-in-css-style.svg`
- `svg/custom/root-container-opacity-clip-viewBox.svg`
- `svg/custom/non-opaque-filters.svg`
- `svg/custom/resources-svgdom-invalidation-crash.svg`
- `svg/custom/fill-fallback-after-reattach-and-removal.html`
- `svg/custom/poly-parsing-error.html`
- `svg/custom/textPath-remove-path.svg`
- `svg/custom/gradient-stop-corner-cases.svg`
- `svg/custom/use-empty-reference.svg`
- `svg/custom/pattern-inherit-remove-and-reattach.html`
- `svg/custom/polyline-setattribute-points-null.svg`
- `svg/custom/use-target-removed.svg`
- `svg/custom/use-listener-append-crash.html`
- `svg/custom/svg-modify-currentTranslate.html`
- `svg/custom/svg-image-par-none-no-intrinsic-size.html`
- `svg/custom/use-event-handler-on-referenced-element-hierarchy.svg`
- `svg/custom/display-table-caption-foreignObject.svg`
- `svg/custom/svg-pending-twice.html`
- `svg/custom/svg-createsvgtransform-type.html`
- `svg/custom/pattern-3-step-cycle-dynamic-4.html`
- `svg/custom/getscreenctm-in-scrollable-div-area.xhtml`
- `svg/custom/use-recursion-2.svg`
- `svg/custom/use-href-change-local-to-invalid-remote.html`
- `svg/custom/resource-invalidation-crash.svg`
- `svg/custom/svgsvgelement-ctm2.xhtml`
- `svg/custom/massive-coordinates.svg`
- `svg/custom/focus-event-handling-keyboard.xhtml`
- `svg/custom/svg-features.html`
- `svg/custom/linking-a-03-b-transform.svg`
- `svg/custom/rounded-rects.svg`
- `svg/custom/use-css-no-effect-on-shadow-tree.svg`
- `svg/custom/dasharrayOrigin.svg`
- `svg/custom/js-svg-constructors.svg`
- `svg/custom/pattern-rotate.svg`
- `svg/custom/width-full-percentage.svg`
- `svg/custom/svg2-loadevents-normal-displaynone.svg`
- `svg/custom/object-data-href.html`
- `svg/custom/getscreenctm-in-mixed-content2.xhtml`
- `svg/custom/use-invalid-style.svg`
- `svg/custom/webkit-transform-crash.html`
- `svg/custom/use-on-disallowed-foreign-object-1.svg`
- `svg/custom/svg-parse-overflow-5.html`
- `svg/custom/use-on-use-with-child-and-empty-target.svg`
- `svg/custom/xlink-custom-namespace.svg`
- `svg/custom/absolute-sized-svg-in-xhtml.xhtml`
- `svg/custom/path-bbox-update.html`
- `svg/custom/element-instance-held-by-js-crash.svg`
- `svg/custom/circular-marker-reference-3.svg`
- `svg/custom/clip-path-document-change-assert.html`
- `svg/custom/animate-svgsvgelement.html`
- `svg/custom/image-with-attr-change-after-delete-crash.html`
- `svg/custom/load-non-wellformed.svg`
- `svg/custom/click-overflowing-element.html`
- `svg/custom/foreign-object-skew.svg`
- `svg/custom/animate-use-crash.xhtml`
- `svg/custom/textPath-insert-path.svg`
- `svg/custom/font-platformDestroy-crash.svg`
- `svg/custom/svg-use-style-float-crash.svg`
- `svg/custom/use-href-update-crash.svg`
- `svg/custom/bug86119.html`
- `svg/custom/pattern-in-defs.svg`
- `svg/custom/xml-stylesheet.svg`
- `svg/custom/image-clipped-hit.svg`
- `svg/custom/svg-root-padding-left.html`
- `svg/custom/local-url-references.html`
- `svg/custom/getsvgdocument-null.html`
- `svg/custom/manually-parsed-svg-allowed-in-dashboard.html`
- `svg/custom/use-href-percent-encoding.html`
- `svg/custom/masking-clipping-hidpi.svg`
- `svg/custom/use-event-handler-on-referenced-element-addEventListener.svg`
- `svg/custom/js-update-image-and-display2.svg`
- `svg/custom/css-pixels-dpi.svg`
- `svg/custom/textPath-change-reference-using-baseval.svg`
- `svg/custom/use-invalidate-click-crash.xhtml`
- `svg/custom/marker-empty-path.svg`
- `svg/custom/pattern-scaled-pattern-space.svg`
- `svg/custom/SVGNumber-interface.svg`
- `svg/custom/invalid-length-units.html`
- `svg/custom/zoomed-word-spacing.html`
- `svg/custom/textPath-change-reference2-pattern.svg`
- `svg/custom/viewport-resource-inval.svg`
- `svg/custom/use-nested-children.svg`
- `svg/custom/percent-size-zoom.svg`
- `svg/custom/getBoundingClientRect.xhtml`
- `svg/custom/filter-on-svgimage.svg`
- `svg/custom/subpaths-moveto-only-rendering.svg`
- `svg/custom/poly-points-attribute-changes.svg`
- `svg/custom/use-cycle-detection.html`
- `svg/custom/font-face-name-without-name-attr.svg`
- `svg/custom/viewport-clip.svg`
- `svg/custom/text-tref-03-b-dynamic.svg`
- `svg/custom/image-svgload-after-docload.html`
- `svg/custom/use-referencing-an-image.svg`
- `svg/custom/visited-link-color.svg`
- `svg/custom/load-image-reparented-in-onload.html`
- `svg/custom/gradient-rgba-stop-color-w-opacity-1.svg`
- `svg/custom/pan-direction.svg`
- `svg/custom/focus-ring-2.svg`
- `svg/custom/svg-parse-overflow-1.html`
- `svg/custom/use-cycle-with-attr-eventhandler.html`
- `svg/custom/cross-referenced-resources.html`
- `svg/custom/use-on-g-containing-symbol.html`
- `svg/custom/zoomed-alignment-baseline.html`
- `svg/custom/pattern-3-step-cycle.html`
- `svg/custom/invalid-paint-shape-mask.svg`
- `svg/custom/use-display-none.svg`
- `svg/custom/use-invalid-html.xhtml`
- `svg/custom/disallowed-text-content-rendering.svg`
- `svg/custom/small-rect-scale.svg`
- `svg/custom/display-table-caption-text.svg`
- `svg/custom/viewBox-hit.svg`
- `svg/custom/marker-degenerate-cubic-segment.html`
- `svg/custom/use-crash-using-children-before-destroy.svg`
- `svg/custom/use-multiple-pending-resources.svg`
- `svg/custom/use-referencing-animation-crash.html`
- `svg/custom/gradient-transform-invalid.svg`
- `svg/custom/feComponentTransfer-Table.svg`
- `svg/custom/color-stop-traversal.svg`
- `svg/custom/detached-outermost-svg-crash.html`
- `svg/custom/draw-image-crash.html`
- `svg/custom/transformedMaskFails.svg`
- `svg/custom/pattern-false-resource-cycle.html`
- `svg/custom/clip-path-with-css-transform-2.svg`
- `svg/custom/getBBox-perpendicular-polygon.svg`
- `svg/custom/use-symbol-overflow.svg`
- `svg/custom/getBBox-use.html`
- `svg/custom/missing-xlink.svg`
- `svg/custom/object-sizing-explicit-width-height.xhtml`
- `svg/custom/visibility-enable-on-svg-element-contained-border-radius.html`
- `svg/custom/textPath-change-id2.svg`
- `svg/custom/text-hit-test.svg`
- `svg/custom/external-paintserver-reference.svg`
- `svg/custom/use-href-null-ns-precedence-dynamic.html`
- `svg/custom/baseval-animval-equality.svg`
- `svg/custom/use-shadow-tree-inline-event-handler-use-counter.html`
- `svg/custom/selectSubString.html`
- `svg/custom/radial-gradient-with-outstanding-focalPoint.svg`
- `svg/custom/textPath-change-reference-pattern.svg`
- `svg/custom/svg-image-initial-size.html`
- `svg/custom/use-modify-target-symbol.svg`
- `svg/custom/text-xy-updates.svg`
- `svg/custom/group-opacity.svg`
- `svg/custom/use-mutation-crash.xhtml`
- `svg/custom/transformed-outlines.svg`
- `svg/custom/SVGEllipse-without-rx-or-ry.svg`
- `svg/custom/use-modify-container-in-target.svg`
- `svg/custom/use-on-symbol-inside-pattern.svg`
- `svg/custom/class-selector.svg`
- `svg/custom/use-external-crash.svg`
- `svg/custom/resource-nesting-layout-cycle-2.html`
- `svg/custom/getBBox-js.svg`
- `svg/custom/use-external-base-change-assert.html`
- `svg/custom/createImageElement2.xhtml`
- `svg/custom/use-referencing-indirectly-itself.svg`
- `svg/custom/path-getTotalLength.svg`
- `svg/custom/getscreenctm-in-scrollable-svg-area.xhtml`
- `svg/custom/crash-inline-container-client.html`
- `svg/custom/visibility-collapse.html`
- `svg/custom/gradient-in-symbol.svg`
- `svg/custom/linking-a-03-b-zoomAndPan.svg`
- `svg/custom/favicon-link.svg`
- `svg/custom/animate-pause-resume.html`
- `svg/custom/zoomed-mixed-scripts.html`
- `svg/custom/absolute-root-position-masking.xhtml`
- `svg/custom/glyph-transformation-with-hkern.svg`
- `svg/custom/textPath-change-reference2-using-baseval.svg`
- `svg/custom/stop-crash.svg`
- `svg/custom/fragment-navigation-01.html`
- `svg/custom/use-property-synchronization-crash.svg`
- `svg/custom/svg-length-empty-string.html`
- `svg/custom/svg-fonts-no-latin-glyph.html`
- `svg/custom/nested-svg-load-events.svg`
- `svg/custom/polyline-hittest.svg`
- `svg/custom/use-href-null-ns-precedence.html`
- `svg/custom/use-invalid-font-face.svg`
- `svg/custom/fragment-navigation-02.html`
- `svg/custom/use-on-clip-path-with-transformation.svg`
- `svg/custom/use-nested-missing-target-added.svg`
- `svg/custom/inline-svg-use-available-width.html`
- `svg/custom/linking-a-03-b-viewBox-transform.svg`
- `svg/custom/svg-fonts-in-text-controls.html`
- `svg/custom/tref-with-progress-tag-setpseudo-assert.html`
- `svg/custom/mutation-text-transform-crash.html`
- `svg/custom/baseuri-href.html`
- `svg/custom/invalid-filter-reference-and-opacity-crash.html`
- `svg/custom/invisible-text-after-scrolling.xhtml`
- `svg/custom/pattern-empty-bbox-1.html`
- `svg/custom/use-shadow-root-parent-removal.svg`
- `svg/custom/inline-style-overrides-mask.svg`
- `svg/custom/viewport-no-width-height.svg`
- `svg/custom/mask-with-default-value.svg`
- `svg/custom/viewport-clippath-invalidation.html`
- `svg/custom/display-table-caption-inherit-foreignObject.xhtml`
- `svg/custom/use-recursion-4.svg`
- `svg/custom/getClientRects.html`
- `svg/custom/clamped-masking-clipping.svg`
- `svg/custom/use-dynamic-append.svg`
- `svg/custom/use-css-events.svg`
- `svg/custom/xlink-prefix-in-attributes.html`
- `svg/custom/use-xy-presentation-attributes.html`
- `svg/custom/struct-use-09-b.svg`
- `svg/custom/use-transfer-width-height-properties-to-symbol1.svg`
- `svg/custom/shape-rendering.svg`
- `svg/custom/textPath-modify-child-pattern.svg`
- `svg/custom/font-face-move.svg`
- `svg/custom/acid3-test-77.html`
- `svg/custom/use-move-to-offset.svg`
- `svg/custom/lazy-attach-use.html`
- `svg/custom/text-ctm.svg`
- `svg/custom/large-image-pattern-crash.html`
- `svg/custom/tearoffs-with-tearoffs.html`
- `svg/custom/textPath-change-reference.svg`
- `svg/custom/use-transfer-width-height-properties-to-svg.svg`
- `svg/custom/getscreenctm-in-mixed-content.xhtml`
- `svg/custom/mouse-move-on-svg-root.xhtml`
- `svg/custom/evt-onload.svg`
- `svg/custom/use-attribute-invalidations.html`
- `svg/custom/visibility-enable-on-svg-element.html`
- `svg/custom/transformed-pattern-clamp-svg-root.svg`
- `svg/custom/zoomed-ex-em-font-sizes.html`
- `svg/custom/nested-pattern-boundingBoxModeContent.svg`
- `svg/custom/fill-url-percent-encoding.html`
- `svg/custom/non-circular-marker-reference.svg`
- `svg/custom/a-focus-by-tab.html`
- `svg/custom/pointer-events-on-svg-without-pointer.xhtml`
- `svg/custom/gradient-attr-update.svg`
- `svg/custom/display-none.svg`
- `svg/custom/svg-xml-dom-sync.html`
- `svg/custom/linking-uri-01-b.svg`
- `svg/custom/linking-a-03-b-viewBox.svg`
- `svg/custom/anchor-on-use.svg`
- `svg/custom/text-zoom.xhtml`
- `svg/custom/manually-parsed-embedded-svg-allowed-in-dashboard.html`
- `svg/custom/feComponentTransfer-Linear.svg`
- `svg/custom/hover-default-fill.svg`
- `svg/custom/pattern-y-offset.svg`
- `svg/custom/animation-currentColor.svg`
- `svg/custom/path-arc-invalid.html`
- `svg/custom/use-nested-missing-target.svg`
- `svg/custom/use-property-changes-through-dom.svg`
- `svg/custom/empty-mask.svg`
- `svg/custom/focus-ring-text.svg`
- `svg/custom/use-events-crash.svg`
- `svg/custom/viewport-update2.svg`
- `svg/custom/inline-style-overrides-clipPath.svg`
- `svg/custom/percentage-rect2.svg`
- `svg/custom/focus-ring-vrl.svg`
- `svg/custom/use-crash-pending-resource.svg`
- `svg/custom/linking-a-03-b-preserveAspectRatio.svg`
- `svg/custom/zero-path-square-cap-rendering2.svg`
- `svg/custom/multiple-title-elements.svg`
- `svg/custom/createImageElement.svg`
- `svg/custom/clipped-outline.svg`
- `svg/custom/convolution-crash.svg`
- `svg/custom/animate-reference-crash.html`
- `svg/custom/use-clipped-transform.svg`
- `svg/custom/use-href-null-ns.html`
- `svg/custom/svg-image-layers-crash.html`
- `svg/custom/disallow-non-lengths-in-attrs.html`
- `svg/custom/svg2-loadevents-normal.svg`
- `svg/custom/load-svgfragments-inserted-after-docload.html`
- `svg/custom/text-dom-01-f.svg`
- `svg/custom/visibility-override-mask.svg`
- `svg/custom/bug78700.svg`
- `svg/custom/frame-getSVGDocument.html`
- `svg/custom/svg-image-par-none-viewbox-no-intrinsic-size.html`
- `svg/custom/use-forward-refs.svg`
- `svg/custom/image-reinsert.html`
- `svg/custom/pointer-events-invalid-fill.svg`
- `svg/custom/svg-image-par-none-viewbox-percentage-size.html`
- `svg/custom/getBBox-perpendicular-path.svg`
- `svg/custom/tref-clone-crash.html`
- `svg/custom/svg-fixed-position.svg`
- `svg/custom/svg-root-padding-border-margin.html`
- `svg/custom/textPath-remove-path-pattern.svg`
- `svg/custom/pattern-excessive-malloc.svg`
- `svg/custom/marker-changes.svg`
- `svg/custom/svg-parse-overflow-3.html`
- `svg/custom/circular-marker-reference-4.svg`
- `svg/custom/use-multiple-on-nested-disallowed-font.html`
- `svg/custom/SVGPoint-interface.svg`
- `svg/custom/duplicate-ids-id-mutation-2.html`
- `svg/custom/xhtml-no-svg-renderer.xhtml`
- `svg/custom/coords-relative-units-transforms.svg`
- `svg/custom/use-remove-referenced.html`
- `svg/custom/pattern-3-step-cycle-dynamic-2.html`
- `svg/custom/path-textPath-simulation.svg`
- `svg/custom/grayscale-gradient-mask.svg`
- `svg/custom/events-in-shadow-tree.html`
- `svg/custom/text-image-opacity.svg`
- `svg/custom/oversized-pattern-scale.svg`
- `svg/custom/dominant-baseline-propagation-crash.html`
- `svg/custom/feDisplacementMap-invalid-selector.svg`
- `svg/custom/crisp-edges-leak.svg`
- `svg/custom/svgsvgelement-ctm5.xhtml`
- `svg/custom/image-with-zoom-and-no-intrinsic-dims.html`
- `svg/custom/textPath-path-change-pattern.svg`
- `svg/custom/title-assertion.html`
- `svg/custom/use-on-use-with-child-2.svg`
- `svg/custom/svgsvgelement-ctm.xhtml`
- `svg/custom/unattached-pattern-crash.svg`
- `svg/custom/non-scaling-stroke.svg`
- `svg/custom/inner-svg-hit-test.svg`
- `svg/custom/feComponentTransfer-Gamma.svg`
- `svg/custom/viewbox-syntax.svg`
- `svg/custom/use-nested-missing-target-removed.svg`
- `svg/custom/broken-internal-references.svg`
- `svg/custom/non-scaling-stroke-update.svg`
- `svg/custom/text-x-override-in-tspan-child.svg`
- `svg/custom/sheet-title.svg`
- `svg/custom/duplicate-ids-style-change.html`
- `svg/custom/use-nested.svg`
- `svg/custom/object-current-scale.html`
- `svg/custom/image-rescale.svg`
- `svg/custom/animate-initial-pause-unpause.html`
- `svg/custom/smil-in-shadow-tree-crash.html`
- `svg/custom/svg-parse-overflow-4.html`
- `svg/custom/use-referencing-style-crash.svg`
- `svg/custom/system-language-crash.html`
- `svg/custom/mask-on-multiple-objects.svg`
- `svg/custom/use-crash-when-href-change.svg`
- `svg/custom/object-no-size-attributes.xhtml`
- `svg/custom/textPath-change-id.svg`
- `svg/custom/use-href-attr-removal-crash.html`
- `svg/custom/fill-opacity-hsl.svg`
- `svg/custom/duplicate-ids.html`
- `svg/custom/transform-invalid.svg`
- `svg/custom/rect-calc-corner-radii.svg`
- `svg/custom/use-nested-transform.svg`
- `svg/custom/svg2-loadevents-capturing.svg`
- `svg/custom/gradient-rgba-stop-color-w-opacity-4.svg`
- `svg/custom/use-modify-target-container.svg`
- `svg/custom/invalid-css.svg`
- `svg/custom/use-on-disallowed-foreign-object-4.svg`
- `svg/custom/svg-length-rem-crash.html`
- `svg/custom/mask-changes.svg`
- `svg/custom/filter-css-transform-resolution.html`
- `svg/custom/SVGRect-interface.svg`
- `svg/custom/grayscale-gradient-mask-2.svg`
- `svg/custom/mask-inside-defs.svg`
- `svg/custom/removed-from-animation-crash.html`
- `svg/custom/svg-allowed-in-dashboard-object.html`
- `svg/custom/mouse-move-on-svg-container.xhtml`
- `svg/custom/pattern-within-other-pattern.html`
- `svg/custom/transform-ignore-after-invalid.svg`
- `svg/custom/zoomed-letter-spacing.html`
- `svg/custom/svg-self-closing-use.html`
- `svg/custom/svgsvgelement-ctm4.xhtml`
- `svg/custom/animateMotion-path-change-crash.svg`
- `svg/custom/clip-mask-negative-scale.svg`
- `svg/custom/textPath-set-id.svg`
- `svg/custom/rounded-rect-update-to-empty.html`
- `svg/custom/use-rebuild-resources-crash.svg`
- `svg/custom/invalid-dasharray.svg`
- `svg/custom/pointer-events-with-linecaps-and-miterlimits.xhtml`
- `svg/custom/text-rotation.svg`
- `svg/custom/clip-path-referencing-use2.svg`
- `svg/custom/junk-data.svg`
- `svg/custom/transformed-text-pattern.html`
- `svg/custom/gradient-rgba-stop-color-w-opacity-2.svg`
- `svg/custom/clone-element-with-animated-svg-properties.html`
- `svg/custom/mouse-move-on-svg-root-standalone.svg`
- `svg/custom/symbol-zoom.html`
- `svg/custom/class-baseValue.svg`
- `svg/custom/duplicate-ids-remove-first.html`
- `svg/custom/font-face-not-in-document.svg`
- `svg/custom/gradient-rgba-stop-color.svg`
- `svg/custom/clone-node.html`
- `svg/custom/object-sizing-explicit-width.xhtml`
- `svg/custom/rect-negative-corner-radii.svg`
- `svg/custom/circular-marker-reference-2.svg`
- `svg/custom/second-inline-text.xhtml`
- `svg/custom/svgsvgelement-ctm3.xhtml`
- `svg/custom/shapes-supporting-markers.svg`
- `svg/custom/new-image-is-html-element.svg`
- `svg/custom/textPath-change-reference-using-baseval-pattern.svg`
- `svg/custom/createelement.svg`
- `svg/custom/inner-percent.svg`
- `svg/custom/invalid-ctm.svg`
- `svg/custom/gradient-userSpaceOnUse-with-percentage.svg`
- `svg/custom/svg-overflow-types.svg`
- `svg/custom/invalid-lengthlist.svg`
- `svg/custom/use-tref-crash.svg`
- `svg/custom/getscreenctm-in-scrollable-div-area-nested.xhtml`
- `svg/custom/duplicate-ids-addition.html`
- `svg/custom/use-transfer-width-height-properties-to-svg1.svg`
- `svg/custom/pointer-events-on-rounded-rect.xhtml`
- `svg/custom/pattern-reference.svg`
- `svg/custom/use-nested-notarget.svg`
- `svg/custom/inline-text-zero-length.svg`
- `svg/custom/clip-path-referencing-use.svg`
- `svg/custom/path-getTotalLength-on-big-segment-crash.svg`
- `svg/custom/mouse-move-on-svg-container-standalone.svg`
- `svg/custom/clip-path-with-css-transform-1.svg`
- `svg/custom/pending-resource-leak-2.svg`
- `svg/custom/pattern-empty-bbox-2.html`
- `svg/custom/use-on-disallowed-foreign-object-2.svg`
- `svg/custom/use-nested-disallowed-target.svg`
- `svg/custom/focus-event-handling.xhtml`
- `svg/custom/stf-container-with-intrinsic-ratio-svg.html`
- `svg/custom/viewport-em.svg`
- `svg/custom/fill-opacity-rgba.svg`
- `svg/custom/marker-degenerate-quadratic-segment.html`
- `svg/custom/window-named-item-lookup.html`
- `svg/custom/zoomed-baseline-shift.html`
- `svg/custom/fractional-rects.svg`
- `svg/custom/simpleCDF.xml`
- `svg/custom/transform-with-ending-space.svg`
- `svg/custom/use-non-existing-symbol-crash.svg`
- `svg/custom/conditional-processing-outside-switch.svg`
- `svg/custom/visibility-override.svg`
- `svg/custom/use-shadow-tree-event-listener-use-counter.html`
- `svg/custom/use-crash-in-non-wellformed-document.svg`
- `svg/custom/multiple-resource-cycles.html`
- `svg/custom/currentColor-on-color.html`
- `svg/custom/use-on-use-with-child.svg`
- `svg/custom/svg-parse-overflow-2.html`
- `svg/custom/scroll-to-svg-element-assertion.html`
- `svg/custom/image-small-width-height.svg`
- `svg/custom/pattern-content-inheritance-cycle.html`
- `svg/custom/touch-events.html`
- `svg/custom/use-external-dynamic-base-change.html`
- `svg/custom/getSubStringLength.html`
- `svg/custom/text-letter-spacing.svg`
- `svg/custom/getBBox-path.svg`
- `svg/custom/outline-stacking.svg`
- `svg/custom/shadow-dom-resource-reference.html`
- `svg/custom/stroke-width-click.svg`
- `svg/custom/image-clip-taints-state.html`
- `svg/custom/style-attribute-font-size.svg`
- `svg/custom/display-none-a-does-not-stop-focus-navigation.html`
- `svg/custom/html-document-set-title.html`
- `svg/custom/image-with-preserveAspectRatio-none.html`
- `svg/custom/rgba-color-outline.svg`
- `svg/custom/clip-path-with-transform.svg`
- `svg/custom/large-bounding-box-percents.svg`
- `svg/custom/duplicate-ids-addition-before.html`
- `svg/custom/reference-cycle.svg`
- `svg/filters/fecomposite-region.svg`
- `svg/filters/feGaussianBlur-subregion.svg`
- `svg/filters/color-space-conversion.svg`
- `svg/filters/feImage-preserveAspectratio.svg`
- `svg/filters/feDropShadow.svg`
- `svg/filters/svg-filter-root-box-reflect.html`
- `svg/filters/filter-cycle.html`
- `svg/filters/feTurbulence-negative-basefreq.html`
- `svg/filters/feGaussianBlur-negative-deviation.svg`
- `svg/filters/feComposite-operator-lighter.svg`
- `svg/filters/sourceAlpha.svg`
- `svg/filters/feConvolveMatrix-invalid-targetX.svg`
- `svg/filters/feDisplacementMap-filterUnits.svg`
- `svg/filters/feComposite-arithmetic-invalid-rgba.svg`
- `svg/filters/feTurbulence-bad-seeds.html`
- `svg/filters/feFlood-rgba-flood-color-w-opacity-3.svg`
- `svg/filters/feDropShadow-subregion.svg`
- `svg/filters/reparent-animated-filter-target.html`
- `svg/filters/filter-source-outside-viewport.html`
- `svg/filters/feMorphology-zero-radius.svg`
- `svg/filters/feImage-late-indirect-update.svg`
- `svg/filters/feDisplacementMap-turbulence.svg`
- `svg/filters/filter-on-filter-for-text.svg`
- `svg/filters/feFlood-rgba-flood-color-w-opacity-4.svg`
- `svg/filters/fePointLight-primitiveUnits-objectBoundingBox-mutation.html`
- `svg/filters/feDisplacementMap-negative-scale.html`
- `svg/filters/feImage-failed-load-crash.html`
- `svg/filters/feConvolveMatrix-negative-orderY.svg`
- `svg/filters/feImage-filterUnits-objectBoundingBox-primitiveUnits-objectBoundingBox.svg`
- `svg/filters/feConvolveMatrix-invalid-targetY.svg`
- `svg/filters/feImage-self-and-other-referencing.html`
- `svg/filters/filter-hidden-content.svg`
- `svg/filters/feMorphology-negative-radius.html`
- `svg/filters/feImage-subregions-preseveAspectRatio-none.svg`
- `svg/filters/feSpecularLight-premultiplied.svg`
- `svg/filters/feColorMatrix-values.svg`
- `svg/filters/feImage-scaled-viewport.svg`
- `svg/filters/feColorMatrix-default-type.svg`
- `svg/filters/feTurbulence-scale.svg`
- `svg/filters/filter-on-tspan.svg`
- `svg/filters/feDisplacementMap.svg`
- `svg/filters/filter-reference-rename.html`
- `svg/filters/fePointLight-primitiveUnits-objectBoundingBox-animated.html`
- `svg/filters/feComponentTransfer-style-crash.xhtml`
- `svg/filters/svg-transform-blur-crash.svg`
- `svg/filters/feImage-position.svg`
- `svg/filters/filter-empty-g.svg`
- `svg/filters/feFlood-rgba-flood-color-w-opacity-2.svg`
- `svg/filters/big-viewbox.svg`
- `svg/filters/feDiffuseLighting-linearrgb-lighting-color.svg`
- `svg/filters/filter-detach-crash.html`
- `svg/filters/feDisplacementMap-color-interpolation-filters.svg`
- `svg/filters/feBlend-invalid-mode.xhtml`
- `svg/filters/feDropShadow-flood-opacity-1.svg`
- `svg/filters/feSpecularLight-no-light.html`
- `svg/filters/big-width-filter.svg`
- `svg/filters/feConvolveMatrix-non-integral-order.svg`
- `svg/filters/subRegion-two-effects.svg`
- `svg/filters/feDropShadow-linearrgb-flood-color.svg`
- `svg/filters/feConvolveFilter-y-bounds.svg`
- `svg/filters/filter-repaint.html`
- `svg/filters/big-sized-filter.svg`
- `svg/filters/feGaussianBlur.svg`
- `svg/filters/fePointLight-primitiveUnits-objectBoundingBox.html`
- `svg/filters/filter-empty-bbox-obb-filterunits.html`
- `svg/filters/feImage-self-referencing.html`
- `svg/filters/feMerge.svg`
- `svg/filters/filter-reference-crash.html`
- `svg/filters/big-sized-filter-2.svg`
- `svg/filters/subRegion-in-userSpace.svg`
- `svg/filters/feimage-invalid-image.svg`
- `svg/filters/feBlend-all-modes.html`
- `svg/filters/feImage-subregions.svg`
- `svg/filters/feColorMatrix-setAttribute-crash2.html`
- `svg/filters/feDropShadow-negative-deviation.svg`
- `svg/filters/filter-placement-issue.svg`
- `svg/filters/feImage-remove-duplicate-id-no-crash.html`
- `svg/filters/feFlood-rgba-flood-color.svg`
- `svg/filters/feDropShadow-flood-opacity-2.svg`
- `svg/filters/feComposite.svg`
- `svg/filters/feComposite-empty-input-rect.svg`
- `svg/filters/svg-filter-child-box-reflect.html`
- `svg/filters/filter-on-svg-root-w-layer.html`
- `svg/filters/filter-clip.svg`
- `svg/filters/feDropShadow-zero-deviation.svg`
- `svg/filters/feOffset.svg`
- `svg/filters/filter-rounding-issues.svg`
- `svg/filters/color-clear-input.svg`
- `svg/filters/feMorphology-invalid-radius.svg`
- `svg/filters/feImage-zero-size-crash.svg`
- `svg/filters/container-with-filters.svg`
- `svg/filters/feDiffuseLighting-no-light.html`
- `svg/filters/in-attribute-error-handling.html`
- `svg/filters/filter-source-position.svg`
- `svg/filters/feColorMatrix-invalid-value.svg`
- `svg/filters/feFlood-color-interpolation.svg`
- `svg/filters/filter-after-transform-crash.svg`
- `svg/filters/innershadow.svg`
- `svg/filters/feTurbulence-tiled.svg`
- `svg/filters/color-interpolation-filters-style-update.html`
- `svg/filters/feLight-non-lighting-parent-crash.html`
- `svg/filters/feFlood-rgba-flood-color-w-opacity-1.svg`
- `svg/filters/display-none-filter-primitive.html`
- `svg/filters/felighting-currentcolor.html`
- `svg/filters/feSpotLight-primitiveUnits-objectBoundingBox-animated.html`
- `svg/filters/feComponentTransfer-subregion.svg`
- `svg/filters/feDistantLight-rendering-crash.svg`
- `svg/filters/feSpotLight-primitiveUnits-objectBoundingBox.html`
- `svg/filters/feConvolveMatrix-negative-orderX.svg`
- `svg/filters/feDisplacementMap-crash-test.xhtml`
- `svg/filters/feOffset-nonuniform-scale.svg`
- `svg/filters/feTile.svg`
- `svg/filters/filteredImage.svg`
- `svg/filters/feGaussianBlur-zero-deviation.svg`
- `svg/filters/feflood-currentcolor.html`
- `svg/filters/feSpecularLight-linearrgb-lighting-color.svg`
- `svg/filters/feImage-filterUnits-userSpaceOnUse-primitiveUnits-objectBoundingBox.svg`
- `svg/filters/parent-children-with-same-filter.svg`
- `svg/filters/big-height-filter.svg`
- `svg/filters/feImage-reference-svg-primitive.svg`
- `svg/filters/feConvolveMatrix-error-handling.html`
- `svg/filters/feLighting-crash.svg`
- `svg/filters/feImage-subregions-preseveAspectRatio-none-with-viewBox.svg`
- `svg/filters/feColorMatrix-setAttribute-crash1.html`
- `svg/filters/color-interpolation-filters.svg`
- `svg/filters/feImage-preserveAspectRatio-all.svg`
- `svg/filters/fecomposite-two-regions.svg`
- `svg/filters/svg-element-invalid-filter.html`
- `svg/filters/feTurbulence-primitiveUnits.svg`
- `svg/filters/feImage-filterUnits-userSpaceOnUse-primitiveUnits-userSpaceOnUse.svg`
- `svg/filters/feImage-filterUnits-objectBoundingBox-primitiveUnits-userSpaceOnUse.svg`
- `svg/filters/feColorMatrix-subregion.html`
- `svg/filters/feMerge-wrong-input.svg`
- `svg/filters/feColorMatrix-offset.svg`
- `svg/filters/feConvolveMatrix-order-error-reporting.html`
- `svg/filters/feColorMatrix-saturate.svg`
- `svg/filters/subRegion-one-effect.svg`
- `svg/filters/feColorMatrix-invalid-animation.svg`
- `svg/filters/filter-huge-clamping.svg`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- One new bit goes from the browser to the renderer: page_is_captured in WebPreferences.
- Nothing new goes from the renderer to the browser, and there is no new parsing of binary data.
- A compromised renderer would learn that its tab is captured.
- Media feature values are matched against fixed keyword lists.
- window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences are new permissions policy features: their header and allow attribute are parsed by the existing permissions policy parsers, which only gain names, and their policies reach out-of-process frames through the existing replication; whether a document is allowed is fixed when it is created.
- The User-Agent token scan uses bounds-checked WTF::String indexing, and the Accept-Language tag goes to ICU's Locale::forLanguageTag, which accepts untrusted input; regional locales are kept as ICU locale IDs that ICU produced.
- Cross-origin:
  - window-focus in a document that isn't allowed reads only that document's own document.hasFocus().
  - virtual-keyboard in a document that isn't allowed is visible only while the keyboard types into that document itself (a WeakMember to the typing document, compared by identity), so a cross-origin frame doesn't learn when the user types into the page around it.
  - keyboard there is the platform default.
  - the accessibility preferences there use protected evaluation (no-preference).
- form-factor reads the parent's permissions policy (the replicated one for an out-of-process parent) only to ask whether it enables ch-ua-form-factors for this document's own origin.
- Delayed delivery is now per page, as the spec requires, so all frames of a page in one process, cross-origin ones included, learn of a change at the same moment; the spec says this tells them nothing new, because they can already tell they are together, and it stops a page from learning of a change early by creating many frames.
- A window opened by script copies its opener's delivered values; user navigations take the actual value, script and history navigations don't, so script can't reload to learn a change early.
- Per-document state is a `Supplement<Document>` and per-page state a `Supplement<Page>`; delayed deliveries are cancellable tasks on the page's agent group scheduler bound with WrapWeakPersistent, and check that the page is still open and visible.
- The new hooks (WebFrameWidgetImpl::UpdateVisualProperties, LocalFrame::SetVirtualKeyboardOverlayGeometry, WebViewImpl::UpdateRendererPreferences, and the existing focus, network and battery saver hooks) only read state and call Document::MediaQueryAffectingValueChanged on active documents, which marks style dirty and queues MediaQueryList change events asynchronously, so no script runs during style, layout, the visual properties update or the focus controller's own bookkeeping.
- Reading whether the focused element is editable (IsEditable) is done only on active documents.
- Evaluating a delayed feature during style can only post a task.
- Random delays use base::RandTimeDeltaUpTo, which needs no cryptographic strength.
- Making prefers-bold-text protected while Chromium's own PrefersBoldText is on reduces exposure.
- Limitations: a page with frames in several renderer processes has one delivery state per process, so its out-of-process frames can learn of a change at a different moment than the main frame.
- Second independent review (one delay per page, keyboard, accessibility preferences): ok.
- No memory-safety, lifetime or lifecycle problems: delayed deliveries hold only weak references, and restyling runs from tasks or IPC handlers, never inside style or layout.
- Cross-origin frames without virtual-keyboard-state see only their own keyboard state, and a script-opened window takes only its opener page's delivered values.
- Residual privacy risk: the delay is per page and per renderer process, so a fresh cross-site iframe or window in another process, or a cross-site self-navigation, starts from the actual value; several windows in one process also narrow the delay.
- Third independent review (painted styles and capture signal): the review by reading found one failed debug check and three places where a page could have noticed a capture (occlusion in IntersectionObserver, performance entries, animations on the compositor).
- All are fixed.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor.https.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform.https.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus.html`: Script src ../../../support/media-queries.js changed to ../support/media-queries.js, with the helper copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-frames.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-insecure-context.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/platform-user-agent-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/platform/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-device-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-frames.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-hint.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-insecure-context.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-delegates.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header-self.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-policy-header.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/form-factor-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/form-factor/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/connection-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/network/network-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/power-saver/prefers-reduced-power-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-changes.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-delegates.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header-self.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/window-focus-windows.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-emulated-locale.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-locale.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/regional-preferences-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/window-focus/support/report-policy.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/regional-preferences/support/report.html`: Script src ../../../../support/ changed to ../../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `webexposed/feature-policy-features-expected.txt`: Added window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `virtual/remote-client-data-json-policy/webexposed/feature-policy-features-expected.txt`: Added window-focus-state, keyboard-state, virtual-keyboard-state and accessibility-preferences.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `wpt_internal/isolated-permissions-policy/permissions_policy.https.html`: Added 'window-focus-state', 'keyboard-state', 'virtual-keyboard-state' and 'accessibility-preferences' to non_isolated_policies.
  - Why: Chromium's listing of policy-controlled features must name every feature that is on in web tests (services/network/public/cpp/permissions_policy/README.md, step 4); SystemMediaQueries is experimental, so window-focus-state is listed.
- `wpt_internal/system-media-queries/keyboard/keyboard-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-computer.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/keyboard-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-change-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-frames.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy-header.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-policy.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-protected.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/accessibility-preferences-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/keyboard/support/helpers.js`: The frame URL '../../../support/evaluate-frame.html', which is resolved against the test page's location, changed to '../support/evaluate-frame.html', with the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/accessibility-preferences/support/helpers.js`: The frame URL '../../../support/evaluate-frame.html', which is resolved against the test page's location, changed to '../support/evaluate-frame.html', with the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/REQUIREMENTS.md`: The link ../../../support/delayed-delivery.js changed to ../support/delayed-delivery.js, with the script copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/delayed-change-delivery-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-capture.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-painted.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation-preferences-manual.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/privacy-protections/protected-evaluation.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-contexts.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-frames.html`: Script src ../../../support/ and the frame URL '../../../support/evaluate-frame.html' changed to ../support/, with the helpers and the page copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-manual.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-painted.https.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.
- `wpt_internal/system-media-queries/screen-capture/screen-capture-syntax.html`: Script src ../../../support/ changed to ../support/, with the helpers copied to wpt_internal/system-media-queries/support/.
  - Why: Harness path: the proposal repo's shared support folder doesn't exist under wpt_internal.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
