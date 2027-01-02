# Copying truncated text patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 75/75 proposal tests; web_tests: All 11 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/truncated-text-copy`.

Ran 2027-01-02 10:44 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), on Windows.

22 tests: 21 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/truncated-text-copy/truncated-text-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>21 passed</summary>

- `truncated-text-copy/tests/truncated-text-copy-accessibility.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight-cleared-by-script.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight-cleared-when-undrawn.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight-gesture.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-highlight.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-hit-testing.tentative.html` (2/2 subtests)
- `truncated-text-copy/tests/truncated-text-copy-mixed-direction-hit-testing.tentative.html` (12/12 subtests)
- `truncated-text-copy/tests/truncated-text-copy-mixed-direction.https.html` (23/23 subtests)
- `truncated-text-copy/tests/truncated-text-copy-selecting.https.html` (23/23 subtests)
- `truncated-text-copy/tests/truncated-text-copy-selection-api.https.html` (10/10 subtests)
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-by-script.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html`
- `wpt_internal/truncated-text-copy/edge-cases.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-accessibility.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-when-undrawn.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-hit-testing.tentative.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-mixed-direction.https.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-mixed-direction-hit-testing.tentative.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.https.html`

</details>

## Memory safety

**Not passed**: 314 tests ran as expected (310 passed, 4 didn't), 10 didn't: 5 of them also fail without the feature. 1 is flaky in Chromium with or without the patch. Unsteady: external/wpt/clipboard-apis/async-svg-read-write.tentative.https.html, external/wpt/clipboard-apis/async-write-blobs-read-blobs.https.html, external/wpt/clipboard-apis/async-write-html-read-html.https.html. New failures: external/wpt/clipboard-apis/async-navigator-clipboard-basics.https.html, external/wpt/clipboard-apis/async-navigator-clipboard-write-domstring.https.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 15:50 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), on Windows, in 4.8 minutes.

332 tests: 310 passed, 8 skipped, 3 expected failures, 5 known failures, 1 flaky in Chromium, 1 unsteady, 2 less steady, 2 failed.

### Didn't pass or didn't run

- `external/wpt/clipboard-apis/async-navigator-clipboard-basics.https.html`: **failed** (FAIL). Leaked memory when repeated: 100 of 100 runs with the feature on, 100 of 100 with it off, 100 of 100 in plain Chromium. Chromium's own leak tests don't clearly show it: it failed in 0 of 1225 runs there in the last 14 days. Plain Chromium leaks too, but not shown to be as often and as much. Checked January 1, 2027.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,18],&quot;numberOfLiveResourceFetchers&quot;:[1,2]})</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-write-domstring.https.html`: **failed** (FAIL FAIL FAIL FAIL). Leaked memory when repeated: 100 of 100 runs with the feature on, 100 of 100 with it off, 100 of 100 in plain Chromium. Chromium's own leak tests don't clearly show it: it failed in 0 of 1225 runs there in the last 14 days. Plain Chromium leaks too, but not shown to be as often and as much. Checked January 1, 2027.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,18],&quot;numberOfLiveResourceFetchers&quot;:[1,2]})</pre>

  </details>
- `external/wpt/clipboard-apis/async-svg-read-write.tentative.https.html`: **less steady** (FAIL PASS). Fails more often with this patch, or in a different way: 64 of 100 runs with the feature on, 48 of 100 with it off, 59 of 100 in plain Chromium. Checked January 1, 2027. These runs had other tests before it in the same browser, as in the checks. On its own it never failed, in 300 runs with the feature on and 300 with it off.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Verify read and write of some image/svg+xml content
  +  assert_equals: expected 1 but got 3
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-write-html-read-html.https.html`: **less steady** (FAIL PASS). Fails more often with this patch, or in a different way: 83 of 100 runs with the feature on, 63 of 100 with it off, 59 of 100 in plain Chromium. Checked January 1, 2027. These runs had other tests before it in the same browser, as in the checks. On its own it never failed, in 300 runs with the feature on and 300 with it off.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Verify read and write of some text/html content
  +  assert_equals: expected 1 but got 4
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-write-blobs-read-blobs.https.html`: **unsteady** (FAIL PASS). Failed, then passed when run again. It didn't fail again: 0 of 300 runs with the feature on, 0 of 300 with it off, 0 of 300 in plain Chromium. It counts until the next full run passes. Checked January 1, 2027.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Verify write and read clipboard (multiple types)
  +  assert_equals: expected 2 but got 4
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-html-script-removal.https.html`: **flaky in Chromium** (FAIL PASS). Fails now and then with or without this patch: 58 of 100 runs with the feature on, 69 of 100 with it off, 64 of 100 in plain Chromium. Checked January 1, 2027. These runs had other tests before it in the same browser, as in the checks. On its own it never failed, in 300 runs with the feature on and 300 with it off.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Verify write and read clipboard with scripts removed given text/html. The string &quot;&lt;script&gt;const a = 5;&lt;/script&gt;&quot; has been removed.
  +  assert_equals: expected 1 but got 3
  +Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/copy-standalone-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C021185D0 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/5071074-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C022E54C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-change-event.tentative.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] clipboardchange event is invoked even when only custom MIME types are set
  +  assert_equals: onclipboardchange attribute should be called exactly once expected 1 but got 0
  +[FAIL] clipboardchange event listener behavior when adding, removing, and re-adding
  +  assert_equals: Event listener should be called exactly once after adding expected 1 but got 0
  +[FAIL] clipboardchange event exposes all standard MIME types and filters non-standard ones
  +  assert_true: clipboardchange event should be invoked once expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/paste-blockquote-after-blockquote.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EAC021133C8 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/copy-standalone-oriented-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C022F7880 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/clipboard-apis/async-promise-write-blobs-read-blobs.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Verify write and read clipboard (multiple types) with promise to Blobs
  +  assert_equals: expected 2 but got 5
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-write-multiple.tentative.https.sub.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `editing/pasteboard/drag-files-to-editable-element.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +FAIL result should be &lt;div&gt;web_tests/editing/pasteboard/resources/drag-files-to-editable-element-fails&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/foo&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/bar&lt;/div&gt;. Was .</pre>

  </details>
- `editing/pasteboard/emacs-ctrl-k-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-y-001.html [ Skip ]`)
- `external/wpt/clipboard-apis/events/cut-event-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-cntl-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-cntl-y-001.html [ Skip ]`)
- `editing/pasteboard/emacs-ctrl-k-with-move.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-with-move.html [ Skip ]`)
- `external/wpt/clipboard-apis/clipboard-file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/clipboard-apis/events/paste-event-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-ctrl-a-k-y.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-a-k-y.html [ Skip ]`)
- `wpt_internal/truncated-text-copy/truncated-text-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>310 passed</summary>

- `external/wpt/clipboard-apis/events/copy-event.html`
- `external/wpt/clipboard-apis/async-unsanitized-html-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/detached-iframe/write-read-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/write-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/clipboard-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/read-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/paste-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/writeText-readText-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/permissions/writeText-denied.https.html`
- `external/wpt/clipboard-apis/permissions/writeText-granted.https.html`
- `external/wpt/clipboard-apis/permissions/readText-denied.https.html`
- `external/wpt/clipboard-apis/permissions/readText-granted.https.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-disabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-attribute-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-attribute-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-on-self-origin-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-disabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-attribute-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-on-self-origin-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-attribute-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/async-write-image-read-image.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?31-last`
- `external/wpt/clipboard-apis/text-write-read/async-writeText-readText.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-write-read.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-write-readText.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-writeText-read.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-style-opacity.tentative.https.html`
- `external/wpt/clipboard-apis/async-clipboard-cached-getType-permission-revocation.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?21-30`
- `external/wpt/clipboard-apis/dataTransfer-clearData.html`
- `external/wpt/clipboard-apis/async-navigator-clipboard-read-sanitize.https.html`
- `external/wpt/clipboard-apis/drag-multiple-urls.html`
- `external/wpt/clipboard-apis/async-unsanitized-standard-html-read-fail.tentative.https.html`
- `external/wpt/clipboard-apis/async-clipboard-stale-getType-reject.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?1-10`
- `external/wpt/clipboard-apis/async-clipboard-read-unsanitized-null.https.html`
- `external/wpt/clipboard-apis/async-unsanitized-plaintext-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/idlharness.https.window.html`
- `external/wpt/clipboard-apis/clipboard-events-synthetic.html`
- `external/wpt/clipboard-apis/async-clipboard-cached-getType-reject.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?11-20`
- `external/wpt/clipboard-apis/downloadurl-list-custom-clipboard-data.tentative.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-fail.tentative.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read-without-web-prefix.tentative.https.html`
- `external/wpt/clipboard-apis/async-navigator-clipboard-read-resource-load.https.html`
- `external/wpt/clipboard-apis/data-transfer-file-list-change-reference-updates.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read-web-prefix.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-item.https.html`
- `editing/pasteboard/paste-without-nesting.html`
- `editing/pasteboard/avoid-copying-body-with-background.html`
- `editing/pasteboard/paste-as-plaintext-only-has-text.html`
- `editing/pasteboard/6018653.html`
- `editing/pasteboard/paste-xml.xhtml`
- `editing/pasteboard/text-selection.html`
- `editing/pasteboard/paste-text-016.html`
- `editing/pasteboard/clipboard-customData.html`
- `editing/pasteboard/page-zoom.html`
- `editing/pasteboard/paste-delete-insertion-position-skip-paragraph.html`
- `editing/pasteboard/copy-two-pasteboard-types-both-work.html`
- `editing/pasteboard/paste-text-012.html`
- `editing/pasteboard/clipboard-image-paste-types.html`
- `editing/pasteboard/drag-and-drop-image-contenteditable.html`
- `editing/pasteboard/drag-prioritizes-draggable-container-over-image.html`
- `editing/pasteboard/copy-without-common-block-crash.html`
- `editing/pasteboard/cut-paste-formatting-tag.html`
- `editing/pasteboard/paste-visible-script.html`
- `editing/pasteboard/pasteboard_with_unfocused_selection.html`
- `editing/pasteboard/paste-text-with-style.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles-2.html`
- `editing/pasteboard/copy-summary-crash.html`
- `editing/pasteboard/paste-text-with-style-2.html`
- `editing/pasteboard/paste_line_endings.html`
- `editing/pasteboard/get-data-text-plain-drop.html`
- `editing/pasteboard/crash-accessing-clipboardData-types.html`
- `editing/pasteboard/merge-start-list.html`
- `editing/pasteboard/paste-removing-iframe.html`
- `editing/pasteboard/copy_and_paste_unselectable_elements.html`
- `editing/pasteboard/copy-backslash-with-euc.html`
- `editing/pasteboard/clipboard-event-targets-visible-unfocused-selection.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-3.html`
- `editing/pasteboard/paste-into-table-cell-2.html`
- `editing/pasteboard/copy_and_paste_with_block_style.html`
- `editing/pasteboard/paste_div_with_style.html`
- `editing/pasteboard/paste-into-blockquote-with-document-font-color.html`
- `editing/pasteboard/paste-unstyled-link.html`
- `editing/pasteboard/drag-drop-url-text.html`
- `editing/pasteboard/no-clipboard-event-to-hidden-selection.html`
- `editing/pasteboard/drag-drop-url-to-textonly-editable-div.html`
- `editing/pasteboard/paste-when-over-link.html`
- `editing/pasteboard/4922709.html`
- `editing/pasteboard/smart_paste.html`
- `editing/pasteboard/innerText-inline-table.html`
- `editing/pasteboard/select-element-1.html`
- `editing/pasteboard/insert-font-weight.html`
- `editing/pasteboard/paste-text-at-tabspan-002.html`
- `editing/pasteboard/paste-text-015.html`
- `editing/pasteboard/drop-link.html`
- `editing/pasteboard/paste-table-cells.html`
- `editing/pasteboard/set_data_typeof_return.html`
- `editing/pasteboard/contenteditable-pre.html`
- `editing/pasteboard/paste-text-events.html`
- `editing/pasteboard/5761530-1.html`
- `editing/pasteboard/data-transfer-items-drag-drop-string.html`
- `editing/pasteboard/paste-event-only-once.html`
- `editing/pasteboard/drag-and-drop-objectimage-contenteditable.html`
- `editing/pasteboard/copy-paste-float.html`
- `editing/pasteboard/copy_image_and_select.html`
- `editing/pasteboard/paste-pre-002.html`
- `editing/pasteboard/paste-from-excel.html`
- `editing/pasteboard/normalize-nbsp-paste-and-match-style-crash.html`
- `editing/pasteboard/smart-paste-in-text-control.html`
- `editing/pasteboard/quirks-mode-br-1.html`
- `editing/pasteboard/paste_select_element.html`
- `editing/pasteboard/onpaste-text-html.html`
- `editing/pasteboard/copy-element-with-conflicting-background-color-from-rule.html`
- `editing/pasteboard/4947130.html`
- `editing/pasteboard/drag-image-to-contenteditable-in-iframe.html`
- `editing/pasteboard/clipboardData-empty-types-is-not-null.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles.html`
- `editing/pasteboard/paste-text-010.html`
- `editing/pasteboard/paste-blockquote-into-blockquote.html`
- `editing/pasteboard/pasting-into-p-should-not-nest-p.html`
- `editing/pasteboard/copy-paste-underlined.html`
- `editing/pasteboard/paste-noplugin.html`
- `editing/pasteboard/copy-paste-white-space.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-4.html`
- `editing/pasteboard/copy-in-password-field.html`
- `editing/pasteboard/newlines-around-floating-or-positioned.html`
- `editing/pasteboard/drag-and-drop-inputimage-contenteditable.html`
- `editing/pasteboard/insert-u-with-text-decoration-none.html`
- `editing/pasteboard/paste-double-nested-blockquote-before-blockquote.html`
- `editing/pasteboard/5006779.html`
- `editing/pasteboard/paste-head-contents.html`
- `editing/pasteboard/copy-crash.html`
- `editing/pasteboard/copy-cut-paste-keyevent.html`
- `editing/pasteboard/paste-event-target-outside-textarea.html`
- `editing/pasteboard/drag-image-in-about-blank-frame.html`
- `editing/pasteboard/5521237.html`
- `editing/pasteboard/copy-paste-ruby-text-with-block.html`
- `editing/pasteboard/drop-text-events-sideeffect-crash.html`
- `editing/pasteboard/copy-paste-pre-line-content.html`
- `editing/pasteboard/copy-text-with-backgroundcolor.html`
- `editing/pasteboard/drag-list-item.html`
- `editing/pasteboard/smart-paste-008.html`
- `editing/pasteboard/paste-placeholder-input.html`
- `editing/pasteboard/input-field-1.html`
- `editing/pasteboard/drop-file-svg.html`
- `editing/pasteboard/copy_and_paste_with_anchor_text.html`
- `editing/pasteboard/drag-drop-input-in-svg.svg`
- `editing/pasteboard/paste_text_with_text_transform.html`
- `editing/pasteboard/4840662.html`
- `editing/pasteboard/data-transfer-items-drag-drop-entry.html`
- `editing/pasteboard/paste-sanitize-crash-1.html`
- `editing/pasteboard/paste-with-display-inline-style.html`
- `editing/pasteboard/drag-drop-list.html`
- `editing/pasteboard/data-transfer-items.html`
- `editing/pasteboard/paste-plaintext-nowrap.html`
- `editing/pasteboard/display-block-on-spans.html`
- `editing/pasteboard/bad-placeholder.html`
- `editing/pasteboard/5761530-2.html`
- `editing/pasteboard/19644-2.html`
- `editing/pasteboard/copy-paste-bidi.html`
- `editing/pasteboard/drop-text-without-selection.html`
- `editing/pasteboard/copy-standalone-image-escaping.html`
- `editing/pasteboard/paste-table-003.html`
- `editing/pasteboard/drag-drop-input-textarea.html`
- `editing/pasteboard/drag-drop-to-data-url.html`
- `editing/pasteboard/drop-text-events-sideeffect.html`
- `editing/pasteboard/paste-table-001.html`
- `editing/pasteboard/insert-font-with-size-and-css.html`
- `editing/pasteboard/paste-table-002.html`
- `editing/pasteboard/4242293.html`
- `editing/pasteboard/5780697-1.html`
- `editing/pasteboard/file-drag-to-editable.html`
- `editing/pasteboard/extend_table_selection_crash_test.html`
- `editing/pasteboard/paste_plain_text_in_list.html`
- `editing/pasteboard/block-wrappers-necessary.html`
- `editing/pasteboard/5665299.html`
- `editing/pasteboard/paste-list-002.html`
- `editing/pasteboard/clipboard-event-targets-noneditable-focused-elements.html`
- `editing/pasteboard/can-read-in-dragstart-event.html`
- `editing/pasteboard/paste_line_endings_2.html`
- `editing/pasteboard/paste-blockquote-2.html`
- `editing/pasteboard/drag-and-drop-svg-use-sanitize.html`
- `editing/pasteboard/data-transfer-items-drag-drop-file.html`
- `editing/pasteboard/cut-text-001.html`
- `editing/pasteboard/paste_match_style.html`
- `editing/pasteboard/paste-at-end-of-node-followed-by-inline-element.html`
- `editing/pasteboard/paste_with_spaces.html`
- `editing/pasteboard/drag-drop-dead-frame.html`
- `editing/pasteboard/pasting-empty-html-falls-back-to-text.html`
- `editing/pasteboard/pasting-object.html`
- `editing/pasteboard/restore-collapsed-space-for-copy.html`
- `editing/pasteboard/drop-inputtext-acquires-style.html`
- `editing/pasteboard/drag-drop-iframe-refresh-crash.html`
- `editing/pasteboard/paste-text-013.html`
- `editing/pasteboard/selection-paste-crash.html`
- `editing/pasteboard/copy-cut-paste-supported.html`
- `editing/pasteboard/paste-and-sanitize.html`
- `editing/pasteboard/19644-1.html`
- `editing/pasteboard/paste-svg-use.html`
- `editing/pasteboard/paste-before-tab-span.html`
- `editing/pasteboard/data-transfer-items-image-png.html`
- `editing/pasteboard/paste-list-004.html`
- `editing/pasteboard/paste-noscript-svg.html`
- `editing/pasteboard/merge-start-blockquote.html`
- `editing/pasteboard/paste-text-at-tabspan-003.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-2.html`
- `editing/pasteboard/paste-text-011.html`
- `editing/pasteboard/contenteditable-pre-2.html`
- `editing/pasteboard/files-during-page-drags.html`
- `editing/pasteboard/replacement-fragment-remove-unrendered-node-crash.html`
- `editing/pasteboard/paste-code-in-pre.html`
- `editing/pasteboard/paste-blockquote-3.html`
- `editing/pasteboard/drag-drop-url-with-style.html`
- `editing/pasteboard/paste-plaintext-user-select-none.html`
- `editing/pasteboard/subframe-dragndrop-1.html`
- `editing/pasteboard/paste_text.html`
- `editing/pasteboard/line-feed-between-br-and-b-should-not-reorder-pasted-content.html`
- `editing/pasteboard/paste-link-stylesheet.html`
- `editing/pasteboard/copy_ending_at_end_of_block.html`
- `editing/pasteboard/copy-resolves-urls.html`
- `editing/pasteboard/paste-noscript.html`
- `editing/pasteboard/paste-list-001.html`
- `editing/pasteboard/paste-into-table-cell.html`
- `editing/pasteboard/paste-text-with-style-6.html`
- `editing/pasteboard/paste-text-at-tabspan-001.html`
- `editing/pasteboard/get-data-text-plain-paste.html`
- `editing/pasteboard/paste-text-014.html`
- `editing/pasteboard/undoable-fragment-removes.html`
- `editing/pasteboard/paste_plain_text_to_newlines.html`
- `editing/pasteboard/copy-null-characters.html`
- `editing/pasteboard/selectall-copy-list-with-block.html`
- `editing/pasteboard/dragstart-contains-default-content.html`
- `editing/pasteboard/pasting-word-in-div-extra-line.html`
- `editing/pasteboard/paste-blockquote-1.html`
- `editing/pasteboard/paste-blockquote-and-paragraph-break.html`
- `editing/pasteboard/input-with-visibility-hidden.html`
- `editing/pasteboard/paste-drop-linebreak-into-text-input.html`
- `editing/pasteboard/input-with-display-none-div.html`
- `editing/pasteboard/style-from-rules.html`
- `editing/pasteboard/merge-end-blockquote.html`
- `editing/pasteboard/copy_and_paste_with_link.html`
- `editing/pasteboard/extended_table_selection.html`
- `editing/pasteboard/file-input-files-access.html`
- `editing/pasteboard/onpaste-text-html-types.html`
- `editing/pasteboard/copy_and_paste_with_colored_text.html`
- `editing/pasteboard/copy-crash-with-extraneous-attribute.html`
- `editing/pasteboard/drag-selected-image-to-contenteditable.html`
- `editing/pasteboard/5480736.html`
- `editing/pasteboard/pasting-tabs.html`
- `editing/pasteboard/preserve-underline-color.html`
- `editing/pasteboard/paste-wrapped-blockquote-into-nonblockquote.html`
- `editing/pasteboard/cut-paste-entire-li-content.html`
- `editing/pasteboard/drag-drop-copy-text.html`
- `editing/pasteboard/paste_before_placeholder.html`
- `editing/pasteboard/paste-4039777-fix.html`
- `editing/pasteboard/paste-blockquote-before-blockquote.html`
- `editing/pasteboard/copy-display-none.html`
- `editing/pasteboard/copy-paste-first-line-in-textarea.html`
- `editing/pasteboard/paste-text-with-style-4.html`
- `editing/pasteboard/5780697-2.html`
- `editing/pasteboard/copy_crossing_editing_boundary.html`
- `editing/pasteboard/cut-copy-contenteditable-false-boundary.html`
- `editing/pasteboard/5078739.html`
- `editing/pasteboard/paste-multiline-plain-text-into-table-cell.html`
- `editing/pasteboard/7955.html`
- `editing/pasteboard/4744008.html`
- `editing/pasteboard/paste-sanitize-crash-2.html`
- `editing/pasteboard/paste-list-003.html`
- `editing/pasteboard/preserve-line-break-at-end-of-pasted-content.html`
- `editing/pasteboard/insert-font-weight2.html`
- `editing/pasteboard/paste-table-with-empty-last-cell.html`
- `editing/pasteboard/paste-text-with-style-3.html`
- `editing/pasteboard/dataTransfer-setData-getData.html`
- `editing/pasteboard/data-transfer-items-image-png-details.html`
- `editing/pasteboard/paste-text-with-style-5.html`
- `editing/pasteboard/paste-text-017.html`
- `editing/pasteboard/paste-after-inline-style-element.html`
- `editing/pasteboard/paste-unrendered-select.html`
- `editing/pasteboard/smart-paste-003-trailing-whitespace.html`
- `editing/pasteboard/paste-newline-in-all-selected-textarea.html`
- `editing/pasteboard/drag-drop-modifies-page.html`
- `editing/pasteboard/paste-image-twice.html`
- `editing/pasteboard/mixed_editability.html`
- `editing/pasteboard/copy-paste-ruby-text.html`
- `editing/pasteboard/drop-text-events.html`
- `editing/pasteboard/block-stylesheet-import-rules.html`
- `editing/pasteboard/can-read-in-copy-and-cut-events.html`
- `editing/pasteboard/styled-element-markup.html`
- `editing/pasteboard/mathml-sanitizer-bypass.html`
- `editing/pasteboard/copy-image-with-alt-text.html`
- `editing/pasteboard/paste-pre-001.html`
- `editing/pasteboard/smart-drag-drop.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-when-undrawn.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-mixed-direction-hit-testing.tentative.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-mixed-direction.https.html`
- `wpt_internal/truncated-text-copy/edge-cases.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-by-script.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-hit-testing.tentative.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.https.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-accessibility.html`

</details>

## Regressions

**Not passed**: 305 tests ran as expected (301 passed, 4 didn't), 8 didn't: 5 of them also fail without the feature. Unsteady: external/wpt/clipboard-apis/async-write-html-read-html.https.html, external/wpt/clipboard-apis/async-write-image-read-image.https.html. New failures: external/wpt/clipboard-apis/async-navigator-clipboard-write-domstring.https.html, external/wpt/clipboard-apis/async-navigator-clipboard-basics.https.html

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 15:53 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), on Windows, in 2.3 minutes.

320 tests: 301 passed, 7 skipped, 3 expected failures, 5 known failures, 1 unsteady, 1 less steady, 2 failed.

### Didn't pass or didn't run

- `external/wpt/clipboard-apis/async-navigator-clipboard-write-domstring.https.html`: **failed** (FAIL FAIL FAIL FAIL). Leaked memory when repeated: 100 of 100 runs with the feature on, 100 of 100 with it off, 100 of 100 in plain Chromium. Chromium's own leak tests don't clearly show it: it failed in 0 of 1225 runs there in the last 14 days. Plain Chromium leaks too, but not shown to be as often and as much. Checked January 1, 2027.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,18],&quot;numberOfLiveResourceFetchers&quot;:[1,2]})</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-basics.https.html`: **failed** (FAIL). Leaked memory when repeated: 100 of 100 runs with the feature on, 100 of 100 with it off, 100 of 100 in plain Chromium. Chromium's own leak tests don't clearly show it: it failed in 0 of 1225 runs there in the last 14 days. Plain Chromium leaks too, but not shown to be as often and as much. Checked January 1, 2027.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,18],&quot;numberOfLiveResourceFetchers&quot;:[1,2]})</pre>

  </details>
- `external/wpt/clipboard-apis/async-write-image-read-image.https.html`: **less steady** (FAIL PASS). Fails more often with this patch, or in a different way: 64 of 100 runs with the feature on, 51 of 100 with it off, 53 of 100 in plain Chromium. Checked January 1, 2027. These runs had other tests before it in the same browser, as in the checks. On its own it never failed, in 300 runs with the feature on and 300 with it off.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Verify write and read clipboard [image/png Blob]
  +  assert_equals: expected 1 but got 2
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-write-html-read-html.https.html`: **unsteady** (FAIL PASS). Failed, then passed when run again. It didn't fail again: 0 of 300 runs with the feature on, 0 of 300 with it off, 2 of 300 in plain Chromium. It counts until the next full run passes. Checked January 1, 2027.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Verify read and write of some text/html content
  +  assert_equals: expected 1 but got 4
  +Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/5071074-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CCC02115770 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/paste-blockquote-after-blockquote.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000173402E663D0 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/copy-standalone-oriented-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000025E4021081A0 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/copy-standalone-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000025E4021145C8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-change-event.tentative.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] clipboardchange event is invoked even when only custom MIME types are set
  +  assert_equals: onclipboardchange attribute should be called exactly once expected 1 but got 0
  +[FAIL] clipboardchange event listener behavior when adding, removing, and re-adding
  +  assert_equals: Event listener should be called exactly once after adding expected 1 but got 0
  +[FAIL] clipboardchange event exposes all standard MIME types and filters non-standard ones
  +  assert_true: clipboardchange event should be invoked once expected true got false
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-promise-write-blobs-read-blobs.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Verify write and read clipboard (multiple types) with promise to Blobs
  +  assert_equals: expected 2 but got 3
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-write-multiple.tentative.https.sub.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `editing/pasteboard/drag-files-to-editable-element.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +FAIL result should be &lt;div&gt;web_tests/editing/pasteboard/resources/drag-files-to-editable-element-fails&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/foo&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/bar&lt;/div&gt;. Was .</pre>

  </details>
- `editing/pasteboard/emacs-ctrl-k-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-y-001.html [ Skip ]`)
- `editing/pasteboard/emacs-ctrl-a-k-y.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-a-k-y.html [ Skip ]`)
- `editing/pasteboard/emacs-ctrl-k-with-move.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-with-move.html [ Skip ]`)
- `editing/pasteboard/emacs-cntl-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-cntl-y-001.html [ Skip ]`)
- `external/wpt/clipboard-apis/events/cut-event-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/clipboard-apis/events/paste-event-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/clipboard-apis/clipboard-file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>301 passed</summary>

- `external/wpt/clipboard-apis/events/copy-event.html`
- `external/wpt/clipboard-apis/async-html-script-removal.https.html`
- `external/wpt/clipboard-apis/detached-iframe/clipboard-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/write-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/read-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/writeText-readText-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/paste-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/write-read-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/permissions/writeText-denied.https.html`
- `external/wpt/clipboard-apis/permissions/writeText-granted.https.html`
- `external/wpt/clipboard-apis/permissions/readText-granted.https.html`
- `external/wpt/clipboard-apis/permissions/readText-denied.https.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-attribute-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-attribute-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-disabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-on-self-origin-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-on-self-origin-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-attribute-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-disabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-attribute-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/text-write-read/async-writeText-readText.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-write-readText.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-writeText-read.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-write-read.https.html`
- `external/wpt/clipboard-apis/async-clipboard-stale-getType-reject.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?31-last`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?1-10`
- `external/wpt/clipboard-apis/async-write-blobs-read-blobs.https.html`
- `external/wpt/clipboard-apis/async-navigator-clipboard-read-resource-load.https.html`
- `external/wpt/clipboard-apis/async-clipboard-cached-getType-permission-revocation.https.html`
- `external/wpt/clipboard-apis/data-transfer-file-list-change-reference-updates.html`
- `external/wpt/clipboard-apis/dataTransfer-clearData.html`
- `external/wpt/clipboard-apis/async-unsanitized-standard-html-read-fail.tentative.https.html`
- `external/wpt/clipboard-apis/async-unsanitized-plaintext-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-style-opacity.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?21-30`
- `external/wpt/clipboard-apis/downloadurl-list-custom-clipboard-data.tentative.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/async-clipboard-read-unsanitized-null.https.html`
- `external/wpt/clipboard-apis/clipboard-item.https.html`
- `external/wpt/clipboard-apis/async-unsanitized-html-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/idlharness.https.window.html`
- `external/wpt/clipboard-apis/async-svg-read-write.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?11-20`
- `external/wpt/clipboard-apis/async-custom-formats-write-read-web-prefix.tentative.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read-without-web-prefix.tentative.https.html`
- `external/wpt/clipboard-apis/async-navigator-clipboard-read-sanitize.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-fail.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-events-synthetic.html`
- `external/wpt/clipboard-apis/async-clipboard-cached-getType-reject.https.html`
- `external/wpt/clipboard-apis/drag-multiple-urls.html`
- `editing/pasteboard/merge-start-blockquote.html`
- `editing/pasteboard/4242293.html`
- `editing/pasteboard/file-drag-to-editable.html`
- `editing/pasteboard/paste-plaintext-user-select-none.html`
- `editing/pasteboard/subframe-dragndrop-1.html`
- `editing/pasteboard/paste-drop-linebreak-into-text-input.html`
- `editing/pasteboard/pasting-tabs.html`
- `editing/pasteboard/insert-font-weight.html`
- `editing/pasteboard/5761530-1.html`
- `editing/pasteboard/contenteditable-pre.html`
- `editing/pasteboard/paste-sanitize-crash-2.html`
- `editing/pasteboard/paste-xml.xhtml`
- `editing/pasteboard/paste-unrendered-select.html`
- `editing/pasteboard/clipboard-event-targets-visible-unfocused-selection.html`
- `editing/pasteboard/mathml-sanitizer-bypass.html`
- `editing/pasteboard/4947130.html`
- `editing/pasteboard/paste-at-end-of-node-followed-by-inline-element.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-3.html`
- `editing/pasteboard/drag-and-drop-svg-use-sanitize.html`
- `editing/pasteboard/set_data_typeof_return.html`
- `editing/pasteboard/preserve-line-break-at-end-of-pasted-content.html`
- `editing/pasteboard/selection-paste-crash.html`
- `editing/pasteboard/smart-paste-003-trailing-whitespace.html`
- `editing/pasteboard/drag-drop-input-in-svg.svg`
- `editing/pasteboard/data-transfer-items.html`
- `editing/pasteboard/paste-wrapped-blockquote-into-nonblockquote.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles.html`
- `editing/pasteboard/line-feed-between-br-and-b-should-not-reorder-pasted-content.html`
- `editing/pasteboard/copy-image-with-alt-text.html`
- `editing/pasteboard/paste-list-001.html`
- `editing/pasteboard/insert-font-with-size-and-css.html`
- `editing/pasteboard/can-read-in-dragstart-event.html`
- `editing/pasteboard/can-read-in-copy-and-cut-events.html`
- `editing/pasteboard/pasting-word-in-div-extra-line.html`
- `editing/pasteboard/smart-drag-drop.html`
- `editing/pasteboard/quirks-mode-br-1.html`
- `editing/pasteboard/paste-text-with-style.html`
- `editing/pasteboard/drag-selected-image-to-contenteditable.html`
- `editing/pasteboard/crash-accessing-clipboardData-types.html`
- `editing/pasteboard/paste-text-013.html`
- `editing/pasteboard/paste-link-stylesheet.html`
- `editing/pasteboard/paste-noscript-svg.html`
- `editing/pasteboard/5761530-2.html`
- `editing/pasteboard/select-element-1.html`
- `editing/pasteboard/copy_and_paste_with_colored_text.html`
- `editing/pasteboard/paste-noscript.html`
- `editing/pasteboard/data-transfer-items-drag-drop-entry.html`
- `editing/pasteboard/drag-and-drop-image-contenteditable.html`
- `editing/pasteboard/merge-end-blockquote.html`
- `editing/pasteboard/paste-text-with-style-6.html`
- `editing/pasteboard/data-transfer-items-image-png.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-4.html`
- `editing/pasteboard/copy-summary-crash.html`
- `editing/pasteboard/drop-text-events-sideeffect-crash.html`
- `editing/pasteboard/data-transfer-items-drag-drop-file.html`
- `editing/pasteboard/paste-svg-use.html`
- `editing/pasteboard/drag-drop-input-textarea.html`
- `editing/pasteboard/copy-paste-ruby-text.html`
- `editing/pasteboard/page-zoom.html`
- `editing/pasteboard/5780697-1.html`
- `editing/pasteboard/paste-multiline-plain-text-into-table-cell.html`
- `editing/pasteboard/copy-paste-underlined.html`
- `editing/pasteboard/paste-without-nesting.html`
- `editing/pasteboard/dataTransfer-setData-getData.html`
- `editing/pasteboard/replacement-fragment-remove-unrendered-node-crash.html`
- `editing/pasteboard/paste-text-with-style-4.html`
- `editing/pasteboard/paste-plaintext-nowrap.html`
- `editing/pasteboard/text-selection.html`
- `editing/pasteboard/5665299.html`
- `editing/pasteboard/copy-crash.html`
- `editing/pasteboard/paste-text-016.html`
- `editing/pasteboard/paste-event-target-outside-textarea.html`
- `editing/pasteboard/paste-image-twice.html`
- `editing/pasteboard/no-clipboard-event-to-hidden-selection.html`
- `editing/pasteboard/newlines-around-floating-or-positioned.html`
- `editing/pasteboard/cut-copy-contenteditable-false-boundary.html`
- `editing/pasteboard/7955.html`
- `editing/pasteboard/paste-and-sanitize.html`
- `editing/pasteboard/drop-text-without-selection.html`
- `editing/pasteboard/paste_text.html`
- `editing/pasteboard/6018653.html`
- `editing/pasteboard/copy-paste-ruby-text-with-block.html`
- `editing/pasteboard/paste-sanitize-crash-1.html`
- `editing/pasteboard/styled-element-markup.html`
- `editing/pasteboard/paste-table-003.html`
- `editing/pasteboard/5521237.html`
- `editing/pasteboard/copy-paste-pre-line-content.html`
- `editing/pasteboard/block-stylesheet-import-rules.html`
- `editing/pasteboard/paste-into-table-cell.html`
- `editing/pasteboard/undoable-fragment-removes.html`
- `editing/pasteboard/contenteditable-pre-2.html`
- `editing/pasteboard/paste_plain_text_in_list.html`
- `editing/pasteboard/drag-prioritizes-draggable-container-over-image.html`
- `editing/pasteboard/drag-image-to-contenteditable-in-iframe.html`
- `editing/pasteboard/4922709.html`
- `editing/pasteboard/drag-drop-modifies-page.html`
- `editing/pasteboard/mixed_editability.html`
- `editing/pasteboard/paste-text-012.html`
- `editing/pasteboard/pasting-object.html`
- `editing/pasteboard/paste_before_placeholder.html`
- `editing/pasteboard/insert-font-weight2.html`
- `editing/pasteboard/copy-crash-with-extraneous-attribute.html`
- `editing/pasteboard/paste-with-display-inline-style.html`
- `editing/pasteboard/clipboardData-empty-types-is-not-null.html`
- `editing/pasteboard/onpaste-text-html-types.html`
- `editing/pasteboard/copy_and_paste_with_anchor_text.html`
- `editing/pasteboard/copy_crossing_editing_boundary.html`
- `editing/pasteboard/copy_image_and_select.html`
- `editing/pasteboard/paste-blockquote-2.html`
- `editing/pasteboard/paste-list-002.html`
- `editing/pasteboard/paste_div_with_style.html`
- `editing/pasteboard/copy-cut-paste-keyevent.html`
- `editing/pasteboard/extended_table_selection.html`
- `editing/pasteboard/input-with-visibility-hidden.html`
- `editing/pasteboard/pasting-empty-html-falls-back-to-text.html`
- `editing/pasteboard/paste-table-001.html`
- `editing/pasteboard/4840662.html`
- `editing/pasteboard/5780697-2.html`
- `editing/pasteboard/drag-drop-url-with-style.html`
- `editing/pasteboard/preserve-underline-color.html`
- `editing/pasteboard/paste-placeholder-input.html`
- `editing/pasteboard/bad-placeholder.html`
- `editing/pasteboard/copy-two-pasteboard-types-both-work.html`
- `editing/pasteboard/paste-text-017.html`
- `editing/pasteboard/clipboard-customData.html`
- `editing/pasteboard/normalize-nbsp-paste-and-match-style-crash.html`
- `editing/pasteboard/onpaste-text-html.html`
- `editing/pasteboard/insert-u-with-text-decoration-none.html`
- `editing/pasteboard/clipboard-image-paste-types.html`
- `editing/pasteboard/paste-blockquote-3.html`
- `editing/pasteboard/copy_and_paste_unselectable_elements.html`
- `editing/pasteboard/paste-text-with-style-5.html`
- `editing/pasteboard/copy-paste-first-line-in-textarea.html`
- `editing/pasteboard/cut-paste-formatting-tag.html`
- `editing/pasteboard/paste-blockquote-before-blockquote.html`
- `editing/pasteboard/dragstart-contains-default-content.html`
- `editing/pasteboard/5480736.html`
- `editing/pasteboard/drag-drop-copy-text.html`
- `editing/pasteboard/paste-list-003.html`
- `editing/pasteboard/paste_line_endings.html`
- `editing/pasteboard/paste-from-excel.html`
- `editing/pasteboard/clipboard-event-targets-noneditable-focused-elements.html`
- `editing/pasteboard/input-with-display-none-div.html`
- `editing/pasteboard/paste-before-tab-span.html`
- `editing/pasteboard/5078739.html`
- `editing/pasteboard/avoid-copying-body-with-background.html`
- `editing/pasteboard/copy-standalone-image-escaping.html`
- `editing/pasteboard/drop-file-svg.html`
- `editing/pasteboard/paste-event-only-once.html`
- `editing/pasteboard/restore-collapsed-space-for-copy.html`
- `editing/pasteboard/paste-unstyled-link.html`
- `editing/pasteboard/paste-pre-001.html`
- `editing/pasteboard/get-data-text-plain-drop.html`
- `editing/pasteboard/files-during-page-drags.html`
- `editing/pasteboard/copy-paste-float.html`
- `editing/pasteboard/paste-when-over-link.html`
- `editing/pasteboard/paste-4039777-fix.html`
- `editing/pasteboard/paste-text-at-tabspan-003.html`
- `editing/pasteboard/get-data-text-plain-paste.html`
- `editing/pasteboard/copy-null-characters.html`
- `editing/pasteboard/paste-text-with-style-3.html`
- `editing/pasteboard/paste-delete-insertion-position-skip-paragraph.html`
- `editing/pasteboard/paste-table-cells.html`
- `editing/pasteboard/drag-drop-url-text.html`
- `editing/pasteboard/drag-and-drop-objectimage-contenteditable.html`
- `editing/pasteboard/5006779.html`
- `editing/pasteboard/paste-pre-002.html`
- `editing/pasteboard/smart_paste.html`
- `editing/pasteboard/drag-drop-dead-frame.html`
- `editing/pasteboard/copy-paste-bidi.html`
- `editing/pasteboard/pasteboard_with_unfocused_selection.html`
- `editing/pasteboard/paste-text-014.html`
- `editing/pasteboard/paste_match_style.html`
- `editing/pasteboard/paste-text-011.html`
- `editing/pasteboard/paste_select_element.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles-2.html`
- `editing/pasteboard/cut-paste-entire-li-content.html`
- `editing/pasteboard/block-wrappers-necessary.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-2.html`
- `editing/pasteboard/data-transfer-items-drag-drop-string.html`
- `editing/pasteboard/paste-into-blockquote-with-document-font-color.html`
- `editing/pasteboard/paste-text-010.html`
- `editing/pasteboard/paste-code-in-pre.html`
- `editing/pasteboard/paste-blockquote-into-blockquote.html`
- `editing/pasteboard/drag-drop-iframe-refresh-crash.html`
- `editing/pasteboard/display-block-on-spans.html`
- `editing/pasteboard/4744008.html`
- `editing/pasteboard/paste-noplugin.html`
- `editing/pasteboard/paste-text-at-tabspan-002.html`
- `editing/pasteboard/paste_line_endings_2.html`
- `editing/pasteboard/file-input-files-access.html`
- `editing/pasteboard/smart-paste-008.html`
- `editing/pasteboard/paste-newline-in-all-selected-textarea.html`
- `editing/pasteboard/innerText-inline-table.html`
- `editing/pasteboard/copy-backslash-with-euc.html`
- `editing/pasteboard/paste-text-at-tabspan-001.html`
- `editing/pasteboard/merge-start-list.html`
- `editing/pasteboard/copy-cut-paste-supported.html`
- `editing/pasteboard/paste-after-inline-style-element.html`
- `editing/pasteboard/paste-table-002.html`
- `editing/pasteboard/selectall-copy-list-with-block.html`
- `editing/pasteboard/drag-drop-list.html`
- `editing/pasteboard/paste-text-with-style-2.html`
- `editing/pasteboard/drag-drop-to-data-url.html`
- `editing/pasteboard/pasting-into-p-should-not-nest-p.html`
- `editing/pasteboard/paste-text-015.html`
- `editing/pasteboard/paste-head-contents.html`
- `editing/pasteboard/copy-in-password-field.html`
- `editing/pasteboard/copy-display-none.html`
- `editing/pasteboard/paste-into-table-cell-2.html`
- `editing/pasteboard/paste-as-plaintext-only-has-text.html`
- `editing/pasteboard/copy_and_paste_with_block_style.html`
- `editing/pasteboard/copy-text-with-backgroundcolor.html`
- `editing/pasteboard/paste-visible-script.html`
- `editing/pasteboard/copy-resolves-urls.html`
- `editing/pasteboard/paste_plain_text_to_newlines.html`
- `editing/pasteboard/drag-image-in-about-blank-frame.html`
- `editing/pasteboard/paste-text-events.html`
- `editing/pasteboard/19644-2.html`
- `editing/pasteboard/paste_with_spaces.html`
- `editing/pasteboard/style-from-rules.html`
- `editing/pasteboard/paste-list-004.html`
- `editing/pasteboard/drag-drop-url-to-textonly-editable-div.html`
- `editing/pasteboard/drop-inputtext-acquires-style.html`
- `editing/pasteboard/paste-blockquote-1.html`
- `editing/pasteboard/19644-1.html`
- `editing/pasteboard/input-field-1.html`
- `editing/pasteboard/paste-double-nested-blockquote-before-blockquote.html`
- `editing/pasteboard/cut-text-001.html`
- `editing/pasteboard/copy-element-with-conflicting-background-color-from-rule.html`
- `editing/pasteboard/drop-text-events.html`
- `editing/pasteboard/copy-without-common-block-crash.html`
- `editing/pasteboard/copy_ending_at_end_of_block.html`
- `editing/pasteboard/paste-table-with-empty-last-cell.html`
- `editing/pasteboard/smart-paste-in-text-control.html`
- `editing/pasteboard/copy_and_paste_with_link.html`
- `editing/pasteboard/paste-removing-iframe.html`
- `editing/pasteboard/paste_text_with_text_transform.html`
- `editing/pasteboard/drag-list-item.html`
- `editing/pasteboard/drop-link.html`
- `editing/pasteboard/copy-paste-white-space.html`
- `editing/pasteboard/drop-text-events-sideeffect.html`
- `editing/pasteboard/extend_table_selection_crash_test.html`
- `editing/pasteboard/drag-and-drop-inputimage-contenteditable.html`
- `editing/pasteboard/data-transfer-items-image-png-details.html`
- `editing/pasteboard/paste-blockquote-and-paragraph-break.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, no new web-exposed API: the command isn't supported from the DOM, so only the browser (or testRunner) can run it, on the user's request.
- It copies only text that is already in the document and that a select-all of the same block would copy.
- Serialization reuses the clipboard's own skip-unselectable behavior (user-select: none, display: none).
- It dispatches the existing copy event, so script runs only where plain copy already runs it.
- After that it re-runs layout and recomputes the range from scratch, so nothing held across the event can dangle.
- The range is computed from layout (InlineCursor, OffsetMapping) after UpdateStyleAndLayout, with null checks on every mapped position and parent.
- Positions are compared only after null checks.
- Text control selections are excluded.
- Update (arrow keys and highlight): no new IPC, parsing or script entry points.
- The marker flags are two booleans beside the selection, checked against the current layout before painting.
- The review found two compile errors and a way to skip visible text, all fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
