# Copying truncated text patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

14/40 proposal tests; web_tests: 2 tests ran as expected, 7 didn't: New failures: wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html, wpt_internal/truncated-text-copy/edge-cases.html, wpt_internal/truncated-text-copy/truncated-text-copy-highlight.html, wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-by-script.html, wpt_internal/truncated-text-copy/truncated-text-copy-hit-testing.tentative.html, wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-when-undrawn.html, wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html

Ran 2026-12-25 18:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

18 tests: 4 passed, 1 skipped, 13 failed.

#### Didn't pass or didn't run

- `truncated-text-copy/tests/truncated-text-copy-highlight-cleared-by-script.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like truncated-text-copy-highlight-cleared-ref.html
  20043 pixels differ, by up to 255 (allowed: 0-255 in 0-40 pixels).</pre>

  </details>
- `truncated-text-copy/tests/truncated-text-copy-highlight-cleared-when-undrawn.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like truncated-text-copy-highlight-cleared-ref.html
  20043 pixels differ, by up to 255 (allowed: 0-255 in 0-40 pixels).</pre>

  </details>
- `truncated-text-copy/tests/truncated-text-copy-highlight-gesture.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like truncated-text-copy-highlight-gesture-ref.html
  20223 pixels differ, by up to 255 (allowed: 0-255 in 0-40 pixels).</pre>

  </details>
- `truncated-text-copy/tests/truncated-text-copy-highlight.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  looks like truncated-text-copy-highlight-ref.html
  380 pixels differ, by up to 255 (allowed: 0-255 in 0-40 pixels).</pre>

  </details>
- `truncated-text-copy/tests/truncated-text-copy-hit-testing.tentative.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  caretPositionFromPoint() at any point over the ellipsis returns the truncation point
  assert_true: caretPositionFromPoint() at 80% across the ellipsis at the end of a line should be its truncation point: the marker occupies one position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  caretPositionFromPoint() over visible characters of a truncated line is unchanged
  assert_true: caretPositionFromPoint() at 80% across the ellipsis at the end of a line should be its truncation point: the marker occupies one position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false</pre>

  </details>
- `truncated-text-copy/tests/truncated-text-copy-selecting.https.html`: **failed** (3/23 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a drag that ends on any part of the ellipsis at the end of a line ends at the truncation point
  assert_true: a drag that ends on the right part of the ellipsis at the end of a line should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  a drag that ends on any part of the ellipsis at the start of a line ends at the truncation point
  assert_true: a drag that ends on the left part of the ellipsis at the start of a line should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot; beta |gamma &quot; but got &quot;a beta| gamma&quot; expected true got false
  FAIL  a drag that ends on any part of the ellipsis of a clamped box ends at the truncation point
  assert_true: a drag that ends on the right part of the ellipsis of a line-clamped box should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;defghi|jklmno&quot; but got &quot;efghij|klmnop&quot; expected true got false
  FAIL  in a block with several truncated lines, a drag onto each line&#39;s ellipsis ends at that line&#39;s truncation point
  assert_true: a drag that ends on the right part of the first line&#39;s ellipsis should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;/v2/or|ders?i&quot; but got &quot;v2/ord|ers?id&quot; expected true got false
  FAIL  a drag that ends on the ellipsis ends at the truncation point inside a link
  assert_true: a drag that ends on the right part of an ellipsis whose truncation point is inside a link should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;full s|pecifi&quot; but got &quot;ull sp|ecific&quot; expected true got false
  FAIL  a drag that starts on the ellipsis starts at the truncation point
  assert_true: a drag that starts on the right part of the ellipsis should start at the truncation point (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  Shift+Right steps over the ellipsis in one key press, and never stops inside the hidden run
  assert_false: after Shift+Right 3 time(s), the focus should never be inside the hidden run (19Γ&#199;&#244;47): the arrow keys step over the marker in one key press (#selecting); got offset 20 expected false got true
  FAIL  plain copy of a drag onto the ellipsis copies only the visible text, with one ordinary copy event
  assert_true: precondition: a drag that ends on the right part of the ellipsis ends at the truncation point (#endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  selecting the ellipsis doesn&#39;t show the hidden text, move, or scroll anything
  assert_true: precondition: a drag that ends on the right part of the ellipsis of &lt;div id=&quot;line&quot;&gt; should end at the truncation point, because a marker is one atomic position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  a triple click on a line whose ellipsis is selectable still selects and copies the whole text
  assert_true: precondition: a drag that ends on the right part of the ellipsis of &lt;div id=&quot;line&quot;&gt; should end at the truncation point, because a marker is one atomic position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  after a drag onto the ellipsis, a page&#39;s copy handler that calls preventDefault() still sets the clipboard
  assert_true: precondition: a drag that ends on the right part of the ellipsis of &lt;div id=&quot;line&quot;&gt; should end at the truncation point, because a marker is one atomic position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  a line that fits draws no marker to select, and a &quot;Γ&#199;&#170;&quot; typed in the text is ordinary text
  assert_true: precondition: a drag that ends on the right part of the ellipsis of &lt;div id=&quot;line&quot;&gt; should end at the truncation point, because a marker is one atomic position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  plain copy of a drag onto the ellipsis at the start of a line or of a clamped box copies only the visible text
  assert_true: precondition: a drag that ends on the right part of the ellipsis of &lt;div id=&quot;line&quot;&gt; should end at the truncation point, because a marker is one atomic position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  FAIL  a line of a clamped box that ends before the clamp has no ellipsis to select
  assert_true: precondition: a drag that ends on the right part of the ellipsis of &lt;div id=&quot;clamp&quot;&gt; should end at the truncation point, because a marker is one atomic position, the position of its hidden run (#selecting, #endpoint): expected &quot;defghi|jklmno&quot; but got &quot;efghij|klmnop&quot; expected true got false
  FAIL  Shift+Left from the end of a truncated line steps back over the ellipsis in one key press, and never stops inside the hidden run
  assert_false: after Shift+Left 1 time(s) from the end of the line, the focus should never be inside the hidden run: the arrow keys step over the marker in one key press (#selecting); got &quot;gal.pd|f&quot; expected false got true
  FAIL  in a block with several truncated lines, Shift+Right steps over each line&#39;s ellipsis and never lands past the end of that line&#39;s hidden run
  assert_false: after Shift+Right 3 time(s), the focus should never be inside the first line&#39;s hidden run (#selecting); got &quot;v2/ord|ers?id&quot; expected false got true
  FAIL  Shift+Right steps over the ellipsis of a clamped box in one key press, and never stops in the hidden lines
  assert_false: after Shift+Right 3 time(s), the focus should never be inside the clamp&#39;s hidden run, on a hidden line or the rest of the last line shown: one press steps over the marker (#selecting, #line-clamp); got &quot;efghij|klmnop&quot; expected false got true
  FAIL  a drag that ends on any part of a string marker ends at the truncation point
  assert_true: a drag that ends on the left part of a string marker should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;rongly| in th&quot; but got &quot;ngly i|n the &quot; expected true got false
  FAIL  plain copy of a drag onto a string marker copies only the visible text, without the string
  assert_true: precondition: a drag that ends on the right part of the string marker ends at the truncation point (#endpoint): expected &quot;rongly| in th&quot; but got &quot; in th|e thir&quot; expected true got false
  FAIL  drag and drop of a selection that ends on the ellipsis carries only the visible text
  assert_true: precondition: a drag that ends on the right part of the ellipsis of &lt;div id=&quot;line&quot;&gt; should end at the truncation point, because a marker is one atomic position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a drag that ends on any part of the ellipsis at the end of a line ends at the truncation point
    assert_true: a drag that ends on the right part of the ellipsis at the end of a line should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  [FAIL] a drag that ends on any part of the ellipsis at the start of a line ends at the truncation point
    assert_true: a drag that ends on the left part of the ellipsis at the start of a line should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot; beta |gamma &quot; but got &quot;a beta| gamma&quot; expected true got false
  [FAIL] in a block with several truncated lines, a drag onto each line&#39;s ellipsis ends at that line&#39;s truncation point
    assert_true: a drag that ends on the right part of the first line&#39;s ellipsis should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;/v2/or|ders?i&quot; but got &quot;v2/ord|ers?id&quot; expected true got false
  [FAIL] a drag that ends on the ellipsis ends at the truncation point inside a link
    assert_true: a drag that ends on the right part of an ellipsis whose truncation point is inside a link should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;full s|pecifi&quot; but got &quot;ull sp|ecific&quot; expected true got false
  [FAIL] a drag that starts on the ellipsis starts at the truncation point
    assert_true: a drag that starts on the right part of the ellipsis should start at the truncation point (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  [FAIL] Shift+Right steps over the ellipsis in one key press, and never stops inside the hidden run
    assert_false: after Shift+Right 3 time(s), the focus should never be inside the hidden run (19–47): the arrow keys step over the marker in one key press (#selecting); got offset 20 expected false got true
  [FAIL] plain copy of a drag onto the ellipsis copies only the visible text, with one ordinary copy event
    assert_true: precondition: a drag that ends on the right part of the ellipsis ends at the truncation point (#endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false</pre>

  </details>
- `wpt_internal/truncated-text-copy/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A double click on the ellipsis puts a caret at its truncation point
    assert_true: far: no text is selected expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000533C02109180 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-by-script.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000533C02110D80 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-hit-testing.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] caretPositionFromPoint() at any point over the ellipsis returns the truncation point
    assert_true: caretPositionFromPoint() at 80% across the ellipsis at the end of a line should be its truncation point: the marker occupies one position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  [FAIL] caretPositionFromPoint() over visible characters of a truncated line is unchanged
    assert_true: caretPositionFromPoint() at 80% across the ellipsis at the end of a line should be its truncation point: the marker occupies one position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-when-undrawn.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000533C0210B730 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000533C02113258 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>4 passed</summary>

- `truncated-text-copy/tests/truncated-text-copy-accessibility.html` (1/1 subtests)
- `truncated-text-copy/tests/truncated-text-copy-selection-api.https.html` (10/10 subtests)
- `wpt_internal/truncated-text-copy/truncated-text-copy-accessibility.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.https.html`

</details>

### Memory safety: Not passed

306 tests ran as expected, 16 didn't: 9 of them also fail without the feature. New failures: wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-when-undrawn.html, wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html, wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-by-script.html, wpt_internal/truncated-text-copy/truncated-text-copy-highlight.html, wpt_internal/truncated-text-copy/truncated-text-copy-hit-testing.tentative.html, wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html, wpt_internal/truncated-text-copy/edge-cases.html

Ran 2026-12-25 18:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

330 tests: 300 passed, 8 skipped, 3 expected failures, 9 known failures, 3 flaky, 7 failed.

#### Didn't pass or didn't run

- `wpt_internal/truncated-text-copy/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A double click on the ellipsis puts a caret at its truncation point
    assert_true: far: no text is selected expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-hit-testing.tentative.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] caretPositionFromPoint() at any point over the ellipsis returns the truncation point
    assert_true: caretPositionFromPoint() at 80% across the ellipsis at the end of a line should be its truncation point: the marker occupies one position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  [FAIL] caretPositionFromPoint() over visible characters of a truncated line is unchanged
    assert_true: caretPositionFromPoint() at 80% across the ellipsis at the end of a line should be its truncation point: the marker occupies one position, the position of its hidden run (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E94021039C8 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-by-script.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED4021130C0 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-selecting.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a drag that ends on any part of the ellipsis at the end of a line ends at the truncation point
    assert_true: a drag that ends on the right part of the ellipsis at the end of a line should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  [FAIL] a drag that ends on any part of the ellipsis at the start of a line ends at the truncation point
    assert_true: a drag that ends on the left part of the ellipsis at the start of a line should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot; beta |gamma &quot; but got &quot;a beta| gamma&quot; expected true got false
  [FAIL] in a block with several truncated lines, a drag onto each line&#39;s ellipsis ends at that line&#39;s truncation point
    assert_true: a drag that ends on the right part of the first line&#39;s ellipsis should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;/v2/or|ders?i&quot; but got &quot;v2/ord|ers?id&quot; expected true got false
  [FAIL] a drag that ends on the ellipsis ends at the truncation point inside a link
    assert_true: a drag that ends on the right part of an ellipsis whose truncation point is inside a link should end at its truncation point: a selection that reaches any part of the marker includes all of it, and an endpoint on a marker is the truncation point (#selecting, #endpoint): expected &quot;full s|pecifi&quot; but got &quot;ull sp|ecific&quot; expected true got false
  [FAIL] a drag that starts on the ellipsis starts at the truncation point
    assert_true: a drag that starts on the right part of the ellipsis should start at the truncation point (#selecting, #endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false
  [FAIL] Shift+Right steps over the ellipsis in one key press, and never stops inside the hidden run
    assert_false: after Shift+Right 3 time(s), the focus should never be inside the hidden run (19–47): the arrow keys step over the marker in one key press (#selecting); got offset 20 expected false got true
  [FAIL] plain copy of a drag onto the ellipsis copies only the visible text, with one ordinary copy event
    assert_true: precondition: a drag that ends on the right part of the ellipsis ends at the truncation point (#endpoint): expected &quot;ort-fi|nal-v3&quot; but got &quot;rt-fin|al-v3-&quot; expected true got false</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-cleared-when-undrawn.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED402103938 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-highlight-gesture.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007ED40210B520 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/clipboard-apis/async-write-image-read-image.https.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Verify write and read clipboard [image/png Blob]
    assert_equals: expected 1 but got 5
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-html-script-removal.https.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Verify write and read clipboard with scripts removed given text/html. The string &quot;&lt;script&gt;const a = 5;&lt;/script&gt;&quot; has been removed.
    assert_equals: expected 1 but got 3
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-write-blobs-read-blobs.https.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Verify write and read clipboard (multiple types)
    assert_equals: expected 2 but got 3
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-change-event.tentative.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] clipboardchange event is invoked even when only custom MIME types are set
    assert_equals: onclipboardchange attribute should be called exactly once expected 1 but got 0
  [FAIL] clipboardchange event listener behavior when adding, removing, and re-adding
    assert_equals: Event listener should be called exactly once after adding expected 1 but got 0
  [FAIL] clipboardchange event exposes all standard MIME types and filters non-standard ones
    assert_true: clipboardchange event should be invoked once expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-write-domstring.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,18],&quot;numberOfLiveResourceFetchers&quot;:[1,2]})</pre>

  </details>
- `editing/pasteboard/copy-standalone-oriented-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E84023916F0 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/5071074-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E840210F928 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/drag-image-to-contenteditable-in-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02E50D60 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/copy-standalone-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02E4BF60 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/paste-blockquote-after-blockquote.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02103610 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/paste-when-over-link.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test passes if middle mouse clicking on a link where the event handler
  focuses a textarea does not paste into the textarea.
  After middle click on link:
  |   &lt;shadow:root&gt;
  |     &lt;div&gt;
  |       aria-hidden=&quot;true&quot;
  |       id=&quot;clear-button&quot;
  |       pseudo=&quot;-internal-clear-icon&quot;
  |       shadow:pseudoId=&quot;-internal-clear-icon&quot;
  |     &lt;div&gt;
  |       &quot;Content&quot;</pre>

  </details>
- `editing/pasteboard/copy-image-with-alt-text.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests that image alt text makes it to the clipboard. This test requires DRT or WTR. The first two dumps should not include alt text and the third and forth dumps should include alt text.
  Dump of markup 1:
  |   &lt;shadow:root&gt;
  |     &lt;div&gt;
  |       aria-hidden=&quot;true&quot;
  |       id=&quot;clear-button&quot;
  |       pseudo=&quot;-internal-clear-icon&quot;
  |       shadow:pseudoId=&quot;-internal-clear-icon&quot;
  |     &lt;div&gt;
  |       &quot;Here is an emoticon [], some more text [], an empty alt tag [], no alt tag [] and two consecutive images [].&quot;
  |       &lt;br&gt;
  |       &lt;br&gt;
  |         id=&quot;textarea-placeholder-break&quot;
  Dump of markup 2:
  | &lt;div&gt;</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-write-multiple.tentative.https.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `editing/pasteboard/drag-files-to-editable-element.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  If we drag files onto an editable area, then the filenames should be inserted into the editable area.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  FAIL result should be &lt;div&gt;web_tests/editing/pasteboard/resources/drag-files-to-editable-element-fails&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/foo&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/bar&lt;/div&gt;. Was .
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-basics.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,18],&quot;numberOfLiveResourceFetchers&quot;:[1,2]})</pre>

  </details>
- `external/wpt/clipboard-apis/clipboard-file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/clipboard-apis/events/paste-event-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/clipboard-apis/events/cut-event-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-cntl-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-cntl-y-001.html [ Skip ]`)
- `editing/pasteboard/emacs-ctrl-k-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-y-001.html [ Skip ]`)
- `editing/pasteboard/emacs-ctrl-a-k-y.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-a-k-y.html [ Skip ]`)
- `wpt_internal/truncated-text-copy/truncated-text-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-ctrl-k-with-move.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-with-move.html [ Skip ]`)

<details markdown="1"><summary>300 passed</summary>

- `editing/pasteboard/paste-before-tab-span.html`
- `editing/pasteboard/pasting-word-in-div-extra-line.html`
- `editing/pasteboard/4947130.html`
- `editing/pasteboard/copy-element-with-conflicting-background-color-from-rule.html`
- `editing/pasteboard/copy-cut-paste-keyevent.html`
- `editing/pasteboard/paste-and-sanitize.html`
- `editing/pasteboard/paste_text_with_text_transform.html`
- `editing/pasteboard/copy-paste-white-space.html`
- `editing/pasteboard/paste-text-with-style-4.html`
- `editing/pasteboard/mixed_editability.html`
- `editing/pasteboard/drag-selected-image-to-contenteditable.html`
- `editing/pasteboard/selection-paste-crash.html`
- `editing/pasteboard/clipboardData-empty-types-is-not-null.html`
- `editing/pasteboard/crash-accessing-clipboardData-types.html`
- `editing/pasteboard/restore-collapsed-space-for-copy.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles.html`
- `editing/pasteboard/get-data-text-plain-paste.html`
- `editing/pasteboard/paste-pre-002.html`
- `editing/pasteboard/paste-text-016.html`
- `editing/pasteboard/merge-start-list.html`
- `editing/pasteboard/copy-paste-bidi.html`
- `editing/pasteboard/drag-drop-url-text.html`
- `editing/pasteboard/paste-unrendered-select.html`
- `editing/pasteboard/data-transfer-items-image-png.html`
- `editing/pasteboard/select-element-1.html`
- `editing/pasteboard/paste_line_endings.html`
- `editing/pasteboard/copy-display-none.html`
- `editing/pasteboard/merge-end-blockquote.html`
- `editing/pasteboard/drag-drop-url-with-style.html`
- `editing/pasteboard/cut-text-001.html`
- `editing/pasteboard/quirks-mode-br-1.html`
- `editing/pasteboard/19644-2.html`
- `editing/pasteboard/drop-text-events.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles-2.html`
- `editing/pasteboard/paste-text-017.html`
- `editing/pasteboard/copy-paste-float.html`
- `editing/pasteboard/drag-and-drop-svg-use-sanitize.html`
- `editing/pasteboard/text-selection.html`
- `editing/pasteboard/drop-text-events-sideeffect.html`
- `editing/pasteboard/newlines-around-floating-or-positioned.html`
- `editing/pasteboard/files-during-page-drags.html`
- `editing/pasteboard/copy-standalone-image-escaping.html`
- `editing/pasteboard/paste-text-with-style-6.html`
- `editing/pasteboard/paste-multiline-plain-text-into-table-cell.html`
- `editing/pasteboard/paste_text.html`
- `editing/pasteboard/block-wrappers-necessary.html`
- `editing/pasteboard/paste-from-excel.html`
- `editing/pasteboard/paste-as-plaintext-only-has-text.html`
- `editing/pasteboard/paste_div_with_style.html`
- `editing/pasteboard/paste-without-nesting.html`
- `editing/pasteboard/paste-pre-001.html`
- `editing/pasteboard/copy-text-with-backgroundcolor.html`
- `editing/pasteboard/smart-paste-in-text-control.html`
- `editing/pasteboard/5665299.html`
- `editing/pasteboard/set_data_typeof_return.html`
- `editing/pasteboard/paste-list-001.html`
- `editing/pasteboard/5521237.html`
- `editing/pasteboard/5761530-1.html`
- `editing/pasteboard/copy-cut-paste-supported.html`
- `editing/pasteboard/paste-with-display-inline-style.html`
- `editing/pasteboard/paste-table-with-empty-last-cell.html`
- `editing/pasteboard/paste-noplugin.html`
- `editing/pasteboard/5780697-2.html`
- `editing/pasteboard/insert-font-with-size-and-css.html`
- `editing/pasteboard/copy-without-common-block-crash.html`
- `editing/pasteboard/paste-text-with-style-3.html`
- `editing/pasteboard/paste-table-cells.html`
- `editing/pasteboard/paste-list-004.html`
- `editing/pasteboard/drag-drop-list.html`
- `editing/pasteboard/paste-blockquote-and-paragraph-break.html`
- `editing/pasteboard/copy-two-pasteboard-types-both-work.html`
- `editing/pasteboard/paste-double-nested-blockquote-before-blockquote.html`
- `editing/pasteboard/insert-font-weight.html`
- `editing/pasteboard/merge-start-blockquote.html`
- `editing/pasteboard/bad-placeholder.html`
- `editing/pasteboard/copy-backslash-with-euc.html`
- `editing/pasteboard/paste_match_style.html`
- `editing/pasteboard/paste-image-twice.html`
- `editing/pasteboard/paste-after-inline-style-element.html`
- `editing/pasteboard/paste-into-table-cell-2.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-3.html`
- `editing/pasteboard/paste-sanitize-crash-1.html`
- `editing/pasteboard/6018653.html`
- `editing/pasteboard/copy-paste-first-line-in-textarea.html`
- `editing/pasteboard/paste-list-002.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-4.html`
- `editing/pasteboard/data-transfer-items-drag-drop-file.html`
- `editing/pasteboard/cut-paste-formatting-tag.html`
- `editing/pasteboard/paste-text-with-style-2.html`
- `editing/pasteboard/drop-link.html`
- `editing/pasteboard/insert-font-weight2.html`
- `editing/pasteboard/paste-table-003.html`
- `editing/pasteboard/extend_table_selection_crash_test.html`
- `editing/pasteboard/input-with-visibility-hidden.html`
- `editing/pasteboard/paste-text-at-tabspan-002.html`
- `editing/pasteboard/drag-drop-url-to-textonly-editable-div.html`
- `editing/pasteboard/contenteditable-pre.html`
- `editing/pasteboard/copy_and_paste_with_anchor_text.html`
- `editing/pasteboard/copy-paste-underlined.html`
- `editing/pasteboard/4840662.html`
- `editing/pasteboard/input-field-1.html`
- `editing/pasteboard/onpaste-text-html-types.html`
- `editing/pasteboard/paste-4039777-fix.html`
- `editing/pasteboard/paste-plaintext-nowrap.html`
- `editing/pasteboard/paste-text-012.html`
- `editing/pasteboard/paste-text-with-style.html`
- `editing/pasteboard/cut-paste-entire-li-content.html`
- `editing/pasteboard/copy-in-password-field.html`
- `editing/pasteboard/pasting-empty-html-falls-back-to-text.html`
- `editing/pasteboard/5780697-1.html`
- `editing/pasteboard/copy_and_paste_with_block_style.html`
- `editing/pasteboard/pasting-tabs.html`
- `editing/pasteboard/copy_image_and_select.html`
- `editing/pasteboard/selectall-copy-list-with-block.html`
- `editing/pasteboard/pasting-object.html`
- `editing/pasteboard/paste_with_spaces.html`
- `editing/pasteboard/display-block-on-spans.html`
- `editing/pasteboard/drag-drop-input-in-svg.svg`
- `editing/pasteboard/paste-head-contents.html`
- `editing/pasteboard/drag-prioritizes-draggable-container-over-image.html`
- `editing/pasteboard/paste-blockquote-2.html`
- `editing/pasteboard/paste-text-events.html`
- `editing/pasteboard/normalize-nbsp-paste-and-match-style-crash.html`
- `editing/pasteboard/file-drag-to-editable.html`
- `editing/pasteboard/copy-resolves-urls.html`
- `editing/pasteboard/drag-image-in-about-blank-frame.html`
- `editing/pasteboard/paste-text-010.html`
- `editing/pasteboard/clipboard-customData.html`
- `editing/pasteboard/paste-code-in-pre.html`
- `editing/pasteboard/paste-drop-linebreak-into-text-input.html`
- `editing/pasteboard/copy_and_paste_with_colored_text.html`
- `editing/pasteboard/style-from-rules.html`
- `editing/pasteboard/paste-text-013.html`
- `editing/pasteboard/data-transfer-items.html`
- `editing/pasteboard/drag-drop-iframe-refresh-crash.html`
- `editing/pasteboard/paste-blockquote-into-blockquote.html`
- `editing/pasteboard/copy-paste-pre-line-content.html`
- `editing/pasteboard/paste-delete-insertion-position-skip-paragraph.html`
- `editing/pasteboard/drag-and-drop-image-contenteditable.html`
- `editing/pasteboard/copy-null-characters.html`
- `editing/pasteboard/paste-placeholder-input.html`
- `editing/pasteboard/innerText-inline-table.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-2.html`
- `editing/pasteboard/copy_and_paste_unselectable_elements.html`
- `editing/pasteboard/5006779.html`
- `editing/pasteboard/copy_crossing_editing_boundary.html`
- `editing/pasteboard/smart-paste-003-trailing-whitespace.html`
- `editing/pasteboard/preserve-line-break-at-end-of-pasted-content.html`
- `editing/pasteboard/paste-list-003.html`
- `editing/pasteboard/paste-noscript-svg.html`
- `editing/pasteboard/smart-drag-drop.html`
- `editing/pasteboard/contenteditable-pre-2.html`
- `editing/pasteboard/drop-text-events-sideeffect-crash.html`
- `editing/pasteboard/preserve-underline-color.html`
- `editing/pasteboard/clipboard-image-paste-types.html`
- `editing/pasteboard/paste_plain_text_in_list.html`
- `editing/pasteboard/drag-drop-modifies-page.html`
- `editing/pasteboard/drag-drop-copy-text.html`
- `editing/pasteboard/paste-xml.xhtml`
- `editing/pasteboard/paste-newline-in-all-selected-textarea.html`
- `editing/pasteboard/copy_and_paste_with_link.html`
- `editing/pasteboard/copy-summary-crash.html`
- `editing/pasteboard/4242293.html`
- `editing/pasteboard/paste-text-015.html`
- `editing/pasteboard/19644-1.html`
- `editing/pasteboard/5480736.html`
- `editing/pasteboard/pasting-into-p-should-not-nest-p.html`
- `editing/pasteboard/drag-and-drop-inputimage-contenteditable.html`
- `editing/pasteboard/paste-wrapped-blockquote-into-nonblockquote.html`
- `editing/pasteboard/paste-text-011.html`
- `editing/pasteboard/replacement-fragment-remove-unrendered-node-crash.html`
- `editing/pasteboard/paste-link-stylesheet.html`
- `editing/pasteboard/5078739.html`
- `editing/pasteboard/copy-paste-ruby-text-with-block.html`
- `editing/pasteboard/paste-unstyled-link.html`
- `editing/pasteboard/paste-event-target-outside-textarea.html`
- `editing/pasteboard/mathml-sanitizer-bypass.html`
- `editing/pasteboard/clipboard-event-targets-noneditable-focused-elements.html`
- `editing/pasteboard/smart-paste-008.html`
- `editing/pasteboard/file-input-files-access.html`
- `editing/pasteboard/subframe-dragndrop-1.html`
- `editing/pasteboard/paste-noscript.html`
- `editing/pasteboard/line-feed-between-br-and-b-should-not-reorder-pasted-content.html`
- `editing/pasteboard/can-read-in-dragstart-event.html`
- `editing/pasteboard/styled-element-markup.html`
- `editing/pasteboard/paste-text-014.html`
- `editing/pasteboard/dataTransfer-setData-getData.html`
- `editing/pasteboard/extended_table_selection.html`
- `editing/pasteboard/paste-text-with-style-5.html`
- `editing/pasteboard/can-read-in-copy-and-cut-events.html`
- `editing/pasteboard/data-transfer-items-image-png-details.html`
- `editing/pasteboard/clipboard-event-targets-visible-unfocused-selection.html`
- `editing/pasteboard/page-zoom.html`
- `editing/pasteboard/paste-text-at-tabspan-001.html`
- `editing/pasteboard/paste-sanitize-crash-2.html`
- `editing/pasteboard/copy-paste-ruby-text.html`
- `editing/pasteboard/paste_before_placeholder.html`
- `editing/pasteboard/paste-event-only-once.html`
- `editing/pasteboard/paste-table-001.html`
- `editing/pasteboard/smart_paste.html`
- `editing/pasteboard/paste-table-002.html`
- `editing/pasteboard/paste-blockquote-before-blockquote.html`
- `editing/pasteboard/paste-plaintext-user-select-none.html`
- `editing/pasteboard/no-clipboard-event-to-hidden-selection.html`
- `editing/pasteboard/5761530-2.html`
- `editing/pasteboard/input-with-display-none-div.html`
- `editing/pasteboard/avoid-copying-body-with-background.html`
- `editing/pasteboard/paste-text-at-tabspan-003.html`
- `editing/pasteboard/drag-drop-input-textarea.html`
- `editing/pasteboard/4922709.html`
- `editing/pasteboard/data-transfer-items-drag-drop-string.html`
- `editing/pasteboard/7955.html`
- `editing/pasteboard/paste-blockquote-3.html`
- `editing/pasteboard/drag-drop-to-data-url.html`
- `editing/pasteboard/copy-crash-with-extraneous-attribute.html`
- `editing/pasteboard/4744008.html`
- `editing/pasteboard/drop-inputtext-acquires-style.html`
- `editing/pasteboard/paste-into-table-cell.html`
- `editing/pasteboard/copy_ending_at_end_of_block.html`
- `editing/pasteboard/paste-at-end-of-node-followed-by-inline-element.html`
- `editing/pasteboard/drag-drop-dead-frame.html`
- `editing/pasteboard/undoable-fragment-removes.html`
- `editing/pasteboard/drag-list-item.html`
- `editing/pasteboard/paste_plain_text_to_newlines.html`
- `editing/pasteboard/paste-visible-script.html`
- `editing/pasteboard/paste-svg-use.html`
- `editing/pasteboard/drag-and-drop-objectimage-contenteditable.html`
- `editing/pasteboard/get-data-text-plain-drop.html`
- `editing/pasteboard/paste-blockquote-1.html`
- `editing/pasteboard/insert-u-with-text-decoration-none.html`
- `editing/pasteboard/pasteboard_with_unfocused_selection.html`
- `editing/pasteboard/copy-crash.html`
- `editing/pasteboard/data-transfer-items-drag-drop-entry.html`
- `editing/pasteboard/paste-removing-iframe.html`
- `editing/pasteboard/onpaste-text-html.html`
- `editing/pasteboard/paste-into-blockquote-with-document-font-color.html`
- `editing/pasteboard/block-stylesheet-import-rules.html`
- `editing/pasteboard/dragstart-contains-default-content.html`
- `editing/pasteboard/drop-text-without-selection.html`
- `editing/pasteboard/paste_line_endings_2.html`
- `editing/pasteboard/paste_select_element.html`
- `editing/pasteboard/drop-file-svg.html`
- `editing/pasteboard/cut-copy-contenteditable-false-boundary.html`
- `external/wpt/clipboard-apis/events/copy-event.html`
- `external/wpt/clipboard-apis/async-svg-read-write.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?21-30`
- `external/wpt/clipboard-apis/clipboard-item.https.html`
- `external/wpt/clipboard-apis/async-clipboard-read-unsanitized-null.https.html`
- `external/wpt/clipboard-apis/async-clipboard-cached-getType-reject.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read-without-web-prefix.tentative.https.html`
- `external/wpt/clipboard-apis/async-unsanitized-standard-html-read-fail.tentative.https.html`
- `external/wpt/clipboard-apis/dataTransfer-clearData.html`
- `external/wpt/clipboard-apis/async-navigator-clipboard-read-resource-load.https.html`
- `external/wpt/clipboard-apis/async-clipboard-stale-getType-reject.https.html`
- `external/wpt/clipboard-apis/detached-iframe/clipboard-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/read-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/writeText-readText-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/write-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/write-read-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/paste-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/async-navigator-clipboard-read-sanitize.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-style-opacity.tentative.https.html`
- `external/wpt/clipboard-apis/permissions/writeText-granted.https.html`
- `external/wpt/clipboard-apis/permissions/readText-denied.https.html`
- `external/wpt/clipboard-apis/permissions/writeText-denied.https.html`
- `external/wpt/clipboard-apis/permissions/readText-granted.https.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-disabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-on-self-origin-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-attribute-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-attribute-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-on-self-origin-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-attribute-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-attribute-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-disabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?1-10`
- `external/wpt/clipboard-apis/async-unsanitized-plaintext-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/async-unsanitized-html-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-write-readText.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-write-read.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-writeText-readText.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-writeText-read.https.html`
- `external/wpt/clipboard-apis/data-transfer-file-list-change-reference-updates.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?31-last`
- `external/wpt/clipboard-apis/drag-multiple-urls.html`
- `external/wpt/clipboard-apis/async-clipboard-cached-getType-permission-revocation.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read-web-prefix.tentative.https.html`
- `external/wpt/clipboard-apis/async-write-html-read-html.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-fail.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-events-synthetic.html`
- `external/wpt/clipboard-apis/downloadurl-list-custom-clipboard-data.tentative.https.html`
- `external/wpt/clipboard-apis/idlharness.https.window.html`
- `external/wpt/clipboard-apis/async-promise-write-blobs-read-blobs.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?11-20`
- `wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.https.html`
- `wpt_internal/truncated-text-copy/truncated-text-copy-accessibility.html`

</details>

### Regressions: Passed

304 tests ran as expected, 9 didn't: 9 of them also fail without the feature.

Ran 2026-12-25 18:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

320 tests: 298 passed, 7 skipped, 4 expected failures, 9 known failures, 2 flaky.

#### Didn't pass or didn't run

- `external/wpt/clipboard-apis/async-svg-read-write.tentative.https.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Verify read and write of some image/svg+xml content
    assert_equals: expected 1 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/clipboard-apis/async-write-html-read-html.https.html`: **flaky** (FAIL PASS). Passed on a retry: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Verify read and write of some text/html content
    assert_equals: expected 1 but got 2
  Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/copy-image-with-alt-text.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This tests that image alt text makes it to the clipboard. This test requires DRT or WTR. The first two dumps should not include alt text and the third and forth dumps should include alt text.
  Dump of markup 1:
  |   &lt;shadow:root&gt;
  |     &lt;div&gt;
  |       aria-hidden=&quot;true&quot;
  |       id=&quot;clear-button&quot;
  |       pseudo=&quot;-internal-clear-icon&quot;
  |       shadow:pseudoId=&quot;-internal-clear-icon&quot;
  |     &lt;div&gt;
  |       &quot;Here is an emoticon [], some more text [], an empty alt tag [], no alt tag [] and two consecutive images [].&quot;
  |       &lt;br&gt;
  |       &lt;br&gt;
  |         id=&quot;textarea-placeholder-break&quot;
  Dump of markup 2:
  | &lt;div&gt;</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-write-domstring.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,18],&quot;numberOfLiveResourceFetchers&quot;:[1,2]})</pre>

  </details>
- `editing/pasteboard/drag-image-to-contenteditable-in-iframe.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002A6C0210B768 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/paste-when-over-link.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This test passes if middle mouse clicking on a link where the event handler
  focuses a textarea does not paste into the textarea.
  After middle click on link:
  |   &lt;shadow:root&gt;
  |     &lt;div&gt;
  |       aria-hidden=&quot;true&quot;
  |       id=&quot;clear-button&quot;
  |       pseudo=&quot;-internal-clear-icon&quot;
  |       shadow:pseudoId=&quot;-internal-clear-icon&quot;
  |     &lt;div&gt;
  |       &quot;Content&quot;</pre>

  </details>
- `editing/pasteboard/copy-standalone-oriented-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CCC02253E08 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-change-event.tentative.https.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] clipboardchange event is invoked even when only custom MIME types are set
    assert_equals: onclipboardchange attribute should be called exactly once expected 1 but got 0
  [FAIL] clipboardchange event listener behavior when adding, removing, and re-adding
    assert_equals: Event listener should be called exactly once after adding expected 1 but got 0
  [FAIL] clipboardchange event exposes all standard MIME types and filters non-standard ones
    assert_true: clipboardchange event should be invoked once expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/copy-standalone-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CCC0210F9D8 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/paste-blockquote-after-blockquote.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00006F3C0C0ADA30 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/5071074-2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00002CCC02255708 URL: about:blank?reset-web-test</pre>

  </details>
- `editing/pasteboard/drag-files-to-editable-element.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  If we drag files onto an editable area, then the filenames should be inserted into the editable area.
  On success, you will see a series of &quot;PASS&quot; messages, followed by &quot;TEST COMPLETE&quot;.
  FAIL result should be &lt;div&gt;web_tests/editing/pasteboard/resources/drag-files-to-editable-element-fails&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/foo&lt;/div&gt;&lt;div&gt;web_tests/editing/pasteboard/resources/bar&lt;/div&gt;. Was .
  PASS successfullyParsed is true
  TEST COMPLETE</pre>

  </details>
- `external/wpt/clipboard-apis/async-navigator-clipboard-write-multiple.tentative.https.sub.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/clipboard-apis/async-navigator-clipboard-basics.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Leak log:
  ({&quot;numberOfLiveContextLifecycleStateObservers&quot;:[1,2],&quot;numberOfLiveDocuments&quot;:[1,2],&quot;numberOfLiveFrames&quot;:[1,2],&quot;numberOfLiveNodes&quot;:[4,18],&quot;numberOfLiveResourceFetchers&quot;:[1,2]})</pre>

  </details>
- `external/wpt/clipboard-apis/async-promise-write-blobs-read-blobs.https.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Verify write and read clipboard (multiple types) with promise to Blobs
    assert_equals: expected 2 but got 3
  Harness: the test ran to completion.</pre>

  </details>
- `editing/pasteboard/emacs-ctrl-k-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-y-001.html [ Skip ]`)
- `external/wpt/clipboard-apis/events/paste-event-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/clipboard-apis/events/cut-event-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/clipboard-apis/clipboard-file-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `editing/pasteboard/emacs-ctrl-k-with-move.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-k-with-move.html [ Skip ]`)
- `editing/pasteboard/emacs-cntl-y-001.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-cntl-y-001.html [ Skip ]`)
- `editing/pasteboard/emacs-ctrl-a-k-y.html`: **skipped**. Chromium's NeverFixTests skips it: Chrome Win/Linux/iOS doesn't support emacs key-bindings. (`[ Win ] editing/pasteboard/emacs-ctrl-a-k-y.html [ Skip ]`)

<details markdown="1"><summary>298 passed</summary>

- `editing/pasteboard/insert-font-weight.html`
- `editing/pasteboard/5078739.html`
- `editing/pasteboard/paste-blockquote-3.html`
- `editing/pasteboard/paste-into-blockquote-with-document-font-color.html`
- `editing/pasteboard/avoid-copying-body-with-background.html`
- `editing/pasteboard/copy-paste-pre-line-content.html`
- `editing/pasteboard/paste-plaintext-user-select-none.html`
- `editing/pasteboard/5480736.html`
- `editing/pasteboard/extended_table_selection.html`
- `editing/pasteboard/drag-drop-iframe-refresh-crash.html`
- `editing/pasteboard/pasting-into-p-should-not-nest-p.html`
- `editing/pasteboard/smart_paste.html`
- `editing/pasteboard/paste-table-001.html`
- `editing/pasteboard/paste-image-twice.html`
- `editing/pasteboard/insert-u-with-text-decoration-none.html`
- `editing/pasteboard/paste-unstyled-link.html`
- `editing/pasteboard/copy-resolves-urls.html`
- `editing/pasteboard/copy_and_paste_with_block_style.html`
- `editing/pasteboard/4744008.html`
- `editing/pasteboard/paste-text-010.html`
- `editing/pasteboard/paste-event-target-outside-textarea.html`
- `editing/pasteboard/smart-paste-008.html`
- `editing/pasteboard/cut-paste-entire-li-content.html`
- `editing/pasteboard/merge-start-list.html`
- `editing/pasteboard/pasting-word-in-div-extra-line.html`
- `editing/pasteboard/pasting-empty-html-falls-back-to-text.html`
- `editing/pasteboard/insert-font-weight2.html`
- `editing/pasteboard/merge-start-blockquote.html`
- `editing/pasteboard/block-stylesheet-import-rules.html`
- `editing/pasteboard/copy-two-pasteboard-types-both-work.html`
- `editing/pasteboard/paste-text-with-style-2.html`
- `editing/pasteboard/no-clipboard-event-to-hidden-selection.html`
- `editing/pasteboard/mixed_editability.html`
- `editing/pasteboard/copy-cut-paste-keyevent.html`
- `editing/pasteboard/paste-table-with-empty-last-cell.html`
- `editing/pasteboard/paste-at-end-of-node-followed-by-inline-element.html`
- `editing/pasteboard/page-zoom.html`
- `editing/pasteboard/copy_and_paste_with_colored_text.html`
- `editing/pasteboard/paste-noplugin.html`
- `editing/pasteboard/copy_and_paste_with_link.html`
- `editing/pasteboard/4947130.html`
- `editing/pasteboard/selection-paste-crash.html`
- `editing/pasteboard/paste-text-with-style-5.html`
- `editing/pasteboard/paste-code-in-pre.html`
- `editing/pasteboard/copy-paste-ruby-text-with-block.html`
- `editing/pasteboard/4242293.html`
- `editing/pasteboard/paste_match_style.html`
- `editing/pasteboard/paste_plain_text_to_newlines.html`
- `editing/pasteboard/paste_div_with_style.html`
- `editing/pasteboard/paste_before_placeholder.html`
- `editing/pasteboard/paste-list-003.html`
- `editing/pasteboard/data-transfer-items.html`
- `editing/pasteboard/4922709.html`
- `editing/pasteboard/paste-table-002.html`
- `editing/pasteboard/paste-text-013.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-2.html`
- `editing/pasteboard/paste_select_element.html`
- `editing/pasteboard/line-feed-between-br-and-b-should-not-reorder-pasted-content.html`
- `editing/pasteboard/paste-from-excel.html`
- `editing/pasteboard/file-input-files-access.html`
- `editing/pasteboard/paste-head-contents.html`
- `editing/pasteboard/bad-placeholder.html`
- `editing/pasteboard/paste-noscript.html`
- `editing/pasteboard/drop-file-svg.html`
- `editing/pasteboard/drag-and-drop-objectimage-contenteditable.html`
- `editing/pasteboard/paste-placeholder-input.html`
- `editing/pasteboard/paste-xml.xhtml`
- `editing/pasteboard/paste_text.html`
- `editing/pasteboard/paste-text-with-style-6.html`
- `editing/pasteboard/data-transfer-items-image-png-details.html`
- `editing/pasteboard/insert-font-with-size-and-css.html`
- `editing/pasteboard/files-during-page-drags.html`
- `editing/pasteboard/drag-drop-url-text.html`
- `editing/pasteboard/copy_and_paste_with_anchor_text.html`
- `editing/pasteboard/paste-text-016.html`
- `editing/pasteboard/paste-sanitize-crash-1.html`
- `editing/pasteboard/smart-paste-in-text-control.html`
- `editing/pasteboard/paste-after-inline-style-element.html`
- `editing/pasteboard/display-block-on-spans.html`
- `editing/pasteboard/paste-drop-linebreak-into-text-input.html`
- `editing/pasteboard/drag-drop-dead-frame.html`
- `editing/pasteboard/paste-table-cells.html`
- `editing/pasteboard/paste-multiline-plain-text-into-table-cell.html`
- `editing/pasteboard/copy-crash-with-extraneous-attribute.html`
- `editing/pasteboard/paste-text-at-tabspan-003.html`
- `editing/pasteboard/6018653.html`
- `editing/pasteboard/paste-list-002.html`
- `editing/pasteboard/contenteditable-pre-2.html`
- `editing/pasteboard/5521237.html`
- `editing/pasteboard/drag-prioritizes-draggable-container-over-image.html`
- `editing/pasteboard/drag-drop-modifies-page.html`
- `editing/pasteboard/drag-selected-image-to-contenteditable.html`
- `editing/pasteboard/copy-crash.html`
- `editing/pasteboard/newlines-around-floating-or-positioned.html`
- `editing/pasteboard/replacement-fragment-remove-unrendered-node-crash.html`
- `editing/pasteboard/paste-text-events.html`
- `editing/pasteboard/drag-and-drop-inputimage-contenteditable.html`
- `editing/pasteboard/copy-display-none.html`
- `editing/pasteboard/onpaste-text-html.html`
- `editing/pasteboard/paste-text-with-style.html`
- `editing/pasteboard/drop-inputtext-acquires-style.html`
- `editing/pasteboard/5780697-1.html`
- `editing/pasteboard/clipboardData-empty-types-is-not-null.html`
- `editing/pasteboard/copy-cut-paste-supported.html`
- `editing/pasteboard/input-with-visibility-hidden.html`
- `editing/pasteboard/paste-blockquote-2.html`
- `editing/pasteboard/restore-collapsed-space-for-copy.html`
- `editing/pasteboard/copy-standalone-image-escaping.html`
- `editing/pasteboard/paste-wrapped-blockquote-into-nonblockquote.html`
- `editing/pasteboard/paste-sanitize-crash-2.html`
- `editing/pasteboard/paste-text-014.html`
- `editing/pasteboard/paste-link-stylesheet.html`
- `editing/pasteboard/quirks-mode-br-1.html`
- `editing/pasteboard/copy-without-common-block-crash.html`
- `editing/pasteboard/paste-svg-use.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-3.html`
- `editing/pasteboard/copy-paste-white-space.html`
- `editing/pasteboard/paste-plaintext-nowrap.html`
- `editing/pasteboard/data-transfer-items-drag-drop-file.html`
- `editing/pasteboard/merge-end-blockquote.html`
- `editing/pasteboard/copy_and_paste_unselectable_elements.html`
- `editing/pasteboard/selectall-copy-list-with-block.html`
- `editing/pasteboard/contenteditable-pre.html`
- `editing/pasteboard/normalize-nbsp-paste-and-match-style-crash.html`
- `editing/pasteboard/onpaste-text-html-types.html`
- `editing/pasteboard/copy-null-characters.html`
- `editing/pasteboard/drag-drop-input-in-svg.svg`
- `editing/pasteboard/pasting-tabs.html`
- `editing/pasteboard/get-data-text-plain-drop.html`
- `editing/pasteboard/style-from-rules.html`
- `editing/pasteboard/select-element-1.html`
- `editing/pasteboard/copy-paste-ruby-text.html`
- `editing/pasteboard/copy-text-with-backgroundcolor.html`
- `editing/pasteboard/copy-summary-crash.html`
- `editing/pasteboard/preserve-line-break-at-end-of-pasted-content.html`
- `editing/pasteboard/paste-newline-in-all-selected-textarea.html`
- `editing/pasteboard/paste-without-nesting.html`
- `editing/pasteboard/7955.html`
- `editing/pasteboard/styled-element-markup.html`
- `editing/pasteboard/paste-into-table-cell.html`
- `editing/pasteboard/drop-text-without-selection.html`
- `editing/pasteboard/dataTransfer-setData-getData.html`
- `editing/pasteboard/paste-blockquote-before-blockquote.html`
- `editing/pasteboard/dragstart-contains-default-content.html`
- `editing/pasteboard/4840662.html`
- `editing/pasteboard/paste-list-004.html`
- `editing/pasteboard/drop-text-events-sideeffect.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles.html`
- `editing/pasteboard/paste-unrendered-select.html`
- `editing/pasteboard/paste_line_endings.html`
- `editing/pasteboard/drag-and-drop-image-contenteditable.html`
- `editing/pasteboard/do-not-copy-unnecessary-styles-2.html`
- `editing/pasteboard/paste-pre-001.html`
- `editing/pasteboard/paste-text-with-style-3.html`
- `editing/pasteboard/drop-text-events-sideeffect-crash.html`
- `editing/pasteboard/drag-drop-url-with-style.html`
- `editing/pasteboard/can-read-in-dragstart-event.html`
- `editing/pasteboard/copy-paste-bidi.html`
- `editing/pasteboard/paste-text-015.html`
- `editing/pasteboard/clipboard-customData.html`
- `editing/pasteboard/pasting-object.html`
- `editing/pasteboard/paste-text-012.html`
- `editing/pasteboard/5665299.html`
- `editing/pasteboard/copy_ending_at_end_of_block.html`
- `editing/pasteboard/paste_text_with_text_transform.html`
- `editing/pasteboard/paste-into-table-cell-2.html`
- `editing/pasteboard/innerText-inline-table.html`
- `editing/pasteboard/paste-removing-iframe.html`
- `editing/pasteboard/paste-visible-script.html`
- `editing/pasteboard/set_data_typeof_return.html`
- `editing/pasteboard/copy-paste-underlined.html`
- `editing/pasteboard/copy-paste-first-line-in-textarea.html`
- `editing/pasteboard/clipboard-event-targets-noneditable-focused-elements.html`
- `editing/pasteboard/copy-in-password-field.html`
- `editing/pasteboard/crash-accessing-clipboardData-types.html`
- `editing/pasteboard/undoable-fragment-removes.html`
- `editing/pasteboard/input-with-display-none-div.html`
- `editing/pasteboard/extend_table_selection_crash_test.html`
- `editing/pasteboard/paste-blockquote-1.html`
- `editing/pasteboard/paste-and-sanitize.html`
- `editing/pasteboard/paste-before-tab-span.html`
- `editing/pasteboard/paste-text-017.html`
- `editing/pasteboard/cut-paste-formatting-tag.html`
- `editing/pasteboard/text-selection.html`
- `editing/pasteboard/drag-drop-url-to-textonly-editable-div.html`
- `editing/pasteboard/paste-as-plaintext-only-has-text.html`
- `editing/pasteboard/5761530-2.html`
- `editing/pasteboard/drag-and-drop-svg-use-sanitize.html`
- `editing/pasteboard/cut-text-001.html`
- `editing/pasteboard/copy_image_and_select.html`
- `editing/pasteboard/drag-image-in-about-blank-frame.html`
- `editing/pasteboard/paste-event-only-once.html`
- `editing/pasteboard/file-drag-to-editable.html`
- `editing/pasteboard/preserve-underline-color.html`
- `editing/pasteboard/get-data-text-plain-paste.html`
- `editing/pasteboard/5006779.html`
- `editing/pasteboard/5780697-2.html`
- `editing/pasteboard/pasteboard_with_unfocused_selection.html`
- `editing/pasteboard/data-transfer-items-drag-drop-entry.html`
- `editing/pasteboard/drag-drop-list.html`
- `editing/pasteboard/input-field-1.html`
- `editing/pasteboard/paste-double-nested-blockquote-before-blockquote.html`
- `editing/pasteboard/smart-paste-003-trailing-whitespace.html`
- `editing/pasteboard/paste-blockquote-and-paragraph-break.html`
- `editing/pasteboard/drag-drop-copy-text.html`
- `editing/pasteboard/paste-4039777-fix.html`
- `editing/pasteboard/paste-list-001.html`
- `editing/pasteboard/paste-text-with-style-4.html`
- `editing/pasteboard/paste-pre-002.html`
- `editing/pasteboard/paste-blockquote-into-blockquote-4.html`
- `editing/pasteboard/drag-drop-input-textarea.html`
- `editing/pasteboard/paste-delete-insertion-position-skip-paragraph.html`
- `editing/pasteboard/data-transfer-items-drag-drop-string.html`
- `editing/pasteboard/19644-2.html`
- `editing/pasteboard/drag-drop-to-data-url.html`
- `editing/pasteboard/paste_plain_text_in_list.html`
- `editing/pasteboard/paste-table-003.html`
- `editing/pasteboard/subframe-dragndrop-1.html`
- `editing/pasteboard/drag-list-item.html`
- `editing/pasteboard/copy_crossing_editing_boundary.html`
- `editing/pasteboard/drop-text-events.html`
- `editing/pasteboard/paste_line_endings_2.html`
- `editing/pasteboard/smart-drag-drop.html`
- `editing/pasteboard/5761530-1.html`
- `editing/pasteboard/paste-noscript-svg.html`
- `editing/pasteboard/copy-element-with-conflicting-background-color-from-rule.html`
- `editing/pasteboard/block-wrappers-necessary.html`
- `editing/pasteboard/paste-with-display-inline-style.html`
- `editing/pasteboard/drop-link.html`
- `editing/pasteboard/copy-paste-float.html`
- `editing/pasteboard/cut-copy-contenteditable-false-boundary.html`
- `editing/pasteboard/paste-text-at-tabspan-002.html`
- `editing/pasteboard/paste-blockquote-into-blockquote.html`
- `editing/pasteboard/copy-backslash-with-euc.html`
- `editing/pasteboard/clipboard-image-paste-types.html`
- `editing/pasteboard/paste-text-011.html`
- `editing/pasteboard/clipboard-event-targets-visible-unfocused-selection.html`
- `editing/pasteboard/paste_with_spaces.html`
- `editing/pasteboard/can-read-in-copy-and-cut-events.html`
- `editing/pasteboard/mathml-sanitizer-bypass.html`
- `editing/pasteboard/19644-1.html`
- `editing/pasteboard/paste-text-at-tabspan-001.html`
- `editing/pasteboard/data-transfer-items-image-png.html`
- `external/wpt/clipboard-apis/events/copy-event.html`
- `external/wpt/clipboard-apis/detached-iframe/writeText-readText-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/paste-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/clipboard-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/write-read-on-detached-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/read-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/detached-iframe/write-on-detaching-iframe.https.html`
- `external/wpt/clipboard-apis/async-unsanitized-plaintext-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read-without-web-prefix.tentative.https.html`
- `external/wpt/clipboard-apis/async-navigator-clipboard-read-sanitize.https.html`
- `external/wpt/clipboard-apis/async-navigator-clipboard-read-resource-load.https.html`
- `external/wpt/clipboard-apis/async-clipboard-read-unsanitized-null.https.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-on-self-origin-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-attribute-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-attribute-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-enabled-by-permissions-policy-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-write/clipboard-write-disabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-attribute-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-on-self-origin-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-attribute-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-enabled-by-permissions-policy-cross-origin-tentative.https.sub.html`
- `external/wpt/clipboard-apis/permissions-policy/clipboard-read/clipboard-read-disabled-by-permissions-policy.tentative.https.sub.html`
- `external/wpt/clipboard-apis/async-unsanitized-html-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/permissions/writeText-denied.https.html`
- `external/wpt/clipboard-apis/permissions/readText-granted.https.html`
- `external/wpt/clipboard-apis/permissions/writeText-granted.https.html`
- `external/wpt/clipboard-apis/permissions/readText-denied.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-write-readText.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-writeText-readText.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-writeText-read.https.html`
- `external/wpt/clipboard-apis/text-write-read/async-write-read.https.html`
- `external/wpt/clipboard-apis/data-transfer-file-list-change-reference-updates.html`
- `external/wpt/clipboard-apis/async-write-image-read-image.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?21-30`
- `external/wpt/clipboard-apis/async-unsanitized-standard-html-read-fail.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-item.https.html`
- `external/wpt/clipboard-apis/async-clipboard-cached-getType-reject.https.html`
- `external/wpt/clipboard-apis/async-write-blobs-read-blobs.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read.tentative.https.html`
- `external/wpt/clipboard-apis/async-html-script-removal.https.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-read-web-prefix.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?11-20`
- `external/wpt/clipboard-apis/idlharness.https.window.html`
- `external/wpt/clipboard-apis/async-clipboard-cached-getType-permission-revocation.https.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?31-last`
- `external/wpt/clipboard-apis/dataTransfer-clearData.html`
- `external/wpt/clipboard-apis/drag-multiple-urls.html`
- `external/wpt/clipboard-apis/async-custom-formats-write-fail.tentative.https.html`
- `external/wpt/clipboard-apis/clipboard-events-synthetic.html`
- `external/wpt/clipboard-apis/clipboard-copy-selection-line-break.https.html?1-10`
- `external/wpt/clipboard-apis/clipboard-copy-selection-style-opacity.tentative.https.html`
- `external/wpt/clipboard-apis/downloadurl-list-custom-clipboard-data.tentative.https.html`
- `external/wpt/clipboard-apis/async-clipboard-stale-getType-reject.https.html`

</details>

### Security review: Passed

- No new IPC, no new web-exposed API: the command isn't supported from the DOM, so only the browser (or testRunner) can run it, on the user's request.
- It copies only text that is already in the document and that a select-all of the same block would copy.
- Serialization reuses the clipboard's own skip-unselectable behavior (user-select: none, display: none).
- It dispatches the existing copy event, so script runs only where plain copy already runs it.
- After that it re-runs layout and recomputes the range from scratch, so nothing held across the event can dangle.
- The range is computed from layout (InlineCursor, OffsetMapping) after UpdateStyleAndLayout, with null checks on every mapped position and parent.
- Positions are compared only after null checks.
- Text control selections are excluded.

Ran 2026-12-25 18:30 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): [1/1] wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html failed unexpectedly (asserts failed) New failures: wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/truncated-text-copy`.

Ran 2026-12-18 05:43 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

3 tests: 1 passed, 1 skipped, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/truncated-text-copy/truncated-text-copy-selection-api.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] plain copy of a selection that ends at the ellipsis copies the visible text, with one copy event
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;readText&#39;)&quot;
  [FAIL] plain copy of a selection that covers the whole line still copies the hidden text
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;readText&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/truncated-text-copy/truncated-text-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1 passed</summary>

- `wpt_internal/truncated-text-copy/edge-cases.html`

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

- No new IPC, no new web-exposed API: the command isn't supported from the DOM, so only the browser (or testRunner) can run it, on the user's request.
- It copies only text that is already in the document and that a select-all of the same block would copy.
- Serialization reuses the clipboard's own skip-unselectable behavior (user-select: none, display: none).
- It dispatches the existing copy event, so script runs only where plain copy already runs it.
- After that it re-runs layout and recomputes the range from scratch, so nothing held across the event can dangle.
- The range is computed from layout (InlineCursor, OffsetMapping) after UpdateStyleAndLayout, with null checks on every mapped position and parent.
- Positions are compared only after null checks.
- Text control selections are excluded.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
