# `visibility: visually-hidden` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

71/82 proposal tests; web_tests: 7 tests ran as expected, 5 didn't: New failures: wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html, wpt_internal/visibility-visually-hidden/edge-cases.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html

Ran 2026-12-25 00:17 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 0.7 minutes.

25 tests: 15 passed, 2 skipped, 8 failed.

#### Didn't pass or didn't run

- `visibility-visually-hidden/tests/visibility-visually-hidden-accessibility.html`: **failed** (7/8 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  under an ancestor with visibility: force-hidden, visually hidden content is invisible
  assert_implements: this subtest needs visibility: force-hidden (css-display-4), which this browser doesn&#39;t support undefined</pre>

  </details>
- `visibility-visually-hidden/tests/visibility-visually-hidden-layout.html`: **failed** (24/31 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  visually hidden table parts keep their place in the table and take up no space
  assert_less_than: a structural root&#39;s contents take up no space, so the hidden header shouldn&#39;t widen its column (#layout) expected a number less than 40 but got 195.9375
  FAIL  the root element, which has no parent element, can be a visually hidden root
  assert_equals: the root element has no parent element, so with visibility: visually-hidden it is a visually hidden root (#the-value) and should compute to position: absolute (#layout) expected &quot;absolute&quot; but got &quot;static&quot;
  FAIL  a visually hidden header cell keeps its place in its row and column, and its padding and border add nothing
  assert_equals: a visually hidden caption takes up no space, so the first row should start right below the block before the table (#layout) expected 20 but got 40
  FAIL  visually hidden column groups, columns and row groups keep their display and take up no space
  assert_equals: a visually hidden header row group takes up no space, so the first body row should start at the top of the table (#layout) expected 20 but got 42
  FAIL  a visually hidden cell&#39;s contents are laid out out of the flow at their max-content size
  assert_approx_equals: the contents should start at the cell&#39;s static position, its start edge (#layout) expected 0 +/- 0.5 but got 1
  FAIL  the children of a visually hidden display: contents element take up no space
  assert_equals: each box the children of a display: contents root generate is treated as a root for layout, so they take up no space (#layout) expected 65.984375 but got 142.96875
  FAIL  a visually hidden ruby annotation keeps its place and takes up no space
  assert_equals: the hidden annotation&#39;s contents take up no space, so the ruby should be as wide as its base (#layout) expected 43.984375 but got 619.3125</pre>

  </details>
- `visibility-visually-hidden/tests/visibility-visually-hidden-other-features.html`: **failed** (10/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  visibility animates from visible to visually-hidden discretely, visible until the end, and position changes with it
  assert_equals: at 500ms of 1000ms, between visible and visually-hidden the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;
  FAIL  visibility animates from visually-hidden to visible discretely, visible as soon as it starts
  assert_equals: at 1ms of 1000ms, after the start, the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;
  FAIL  a CSS animation of visibility to visually-hidden is visible until the end
  assert_equals: halfway through @keyframes from visible to visually-hidden, the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] visibility animates from visible to visually-hidden discretely, visible until the end, and position changes with it
    assert_equals: at 500ms of 1000ms, between visible and visually-hidden the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;
  [FAIL] visibility animates from visually-hidden to visible discretely, visible as soon as it starts
    assert_equals: at 1ms of 1000ms, after the start, the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;
  [FAIL] a CSS animation of visibility to visually-hidden is visible until the end
    assert_equals: halfway through @keyframes from visible to visually-hidden, the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] under an ancestor with visibility: force-hidden, visually hidden content is invisible
    assert_implements: this subtest needs visibility: force-hidden (css-display-4), which this browser doesn&#39;t support undefined
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] visually hidden elements keep their places in the tab order, in both directions
    assert_equals: Shift+Tab should go back to the previous visually hidden element (#visually-hidden-boxes) expected Element node &lt;button id=&quot;inner&quot; style=&quot;visibility: visible&quot;&gt;Inner&lt;/but... but got Element node &lt;button id=&quot;first&quot;&gt;First&lt;/button&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the max-content inline size of a root, and when it doesn&#39;t apply
    assert_less_than: with an inline inset set, the usual fit-content size applies expected a number less than 216 but got 216
  [FAIL] structural roots keep their place; display: contents passes rootness to its children
    assert_equals: a child of a display: contents root is laid out as a root expected &quot;absolute&quot; but got &quot;static&quot;
  [FAIL] unusual elements lay out without crashing
    assert_equals: td expected &quot;absolute&quot; but got &quot;static&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] visually hidden table parts keep their place in the table and take up no space
    assert_less_than: a structural root&#39;s contents take up no space, so the hidden header shouldn&#39;t widen its column (#layout) expected a number less than 40 but got 212
  [FAIL] the root element, which has no parent element, can be a visually hidden root
    assert_equals: the root element has no parent element, so with visibility: visually-hidden it is a visually hidden root (#the-value) and should compute to position: absolute (#layout) expected &quot;absolute&quot; but got &quot;static&quot;
  [FAIL] a visually hidden header cell keeps its place in its row and column, and its padding and border add nothing
    assert_equals: a visually hidden caption takes up no space, so the first row should start right below the block before the table (#layout) expected 20 but got 40
  [FAIL] visually hidden column groups, columns and row groups keep their display and take up no space
    assert_equals: a visually hidden header row group takes up no space, so the first body row should start at the top of the table (#layout) expected 20 but got 42
  [FAIL] a visually hidden cell&#39;s contents are laid out out of the flow at their max-content size
    assert_approx_equals: the contents should start at the cell&#39;s static position, its start edge (#layout) expected 0 +/- 0.5 but got 1
  [FAIL] the children of a visually hidden display: contents element take up no space
    assert_equals: each box the children of a display: contents root generate is treated as a root for layout, so they take up no space (#layout) expected 72 but got 156
  [FAIL] a visually hidden ruby annotation keeps its place and takes up no space
    assert_equals: the hidden annotation&#39;s contents take up no space, so the ruby should be as wide as its base (#layout) expected 48 but got 674</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>15 passed</summary>

- `visibility-visually-hidden/tests/visibility-visually-hidden-copy.https.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-find-in-page.tentative.html` (2/2 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-interaction.html` (10/10 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-author-rules.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-content.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-selection.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-parsing.html` (13/13 subtests)
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-parsing.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-selection.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page.tentative.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-copy.https.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-content.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-author-rules.html`

</details>

### Memory safety: Not passed

627 tests ran as expected (617 passed, 10 didn't), 7 didn't: New failures: wpt_internal/visibility-visually-hidden/edge-cases.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html, wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html

Ran 2026-12-25 00:17 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 3.8 minutes.

636 tests: 617 passed, 2 skipped, 2 unexpected pass, 10 expected failures, 5 failed.

#### Didn't pass or didn't run

- `wpt_internal/visibility-visually-hidden/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the max-content inline size of a root, and when it doesn&#39;t apply
    assert_less_than: with an inline inset set, the usual fit-content size applies expected a number less than 216 but got 216
  [FAIL] structural roots keep their place; display: contents passes rootness to its children
    assert_equals: a child of a display: contents root is laid out as a root expected &quot;absolute&quot; but got &quot;static&quot;
  [FAIL] unusual elements lay out without crashing
    assert_equals: td expected &quot;absolute&quot; but got &quot;static&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] under an ancestor with visibility: force-hidden, visually hidden content is invisible
    assert_implements: this subtest needs visibility: force-hidden (css-display-4), which this browser doesn&#39;t support undefined
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] visually hidden table parts keep their place in the table and take up no space
    assert_less_than: a structural root&#39;s contents take up no space, so the hidden header shouldn&#39;t widen its column (#layout) expected a number less than 40 but got 212
  [FAIL] the root element, which has no parent element, can be a visually hidden root
    assert_equals: the root element has no parent element, so with visibility: visually-hidden it is a visually hidden root (#the-value) and should compute to position: absolute (#layout) expected &quot;absolute&quot; but got &quot;static&quot;
  [FAIL] a visually hidden header cell keeps its place in its row and column, and its padding and border add nothing
    assert_equals: a visually hidden caption takes up no space, so the first row should start right below the block before the table (#layout) expected 20 but got 40
  [FAIL] visually hidden column groups, columns and row groups keep their display and take up no space
    assert_equals: a visually hidden header row group takes up no space, so the first body row should start at the top of the table (#layout) expected 20 but got 42
  [FAIL] a visually hidden cell&#39;s contents are laid out out of the flow at their max-content size
    assert_approx_equals: the contents should start at the cell&#39;s static position, its start edge (#layout) expected 0 +/- 0.5 but got 1
  [FAIL] the children of a visually hidden display: contents element take up no space
    assert_equals: each box the children of a display: contents root generate is treated as a root for layout, so they take up no space (#layout) expected 72 but got 156
  [FAIL] a visually hidden ruby annotation keeps its place and takes up no space
    assert_equals: the hidden annotation&#39;s contents take up no space, so the ruby should be as wide as its base (#layout) expected 48 but got 674</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] visually hidden elements keep their places in the tab order, in both directions
    assert_equals: Shift+Tab should go back to the previous visually hidden element (#visually-hidden-boxes) expected Element node &lt;button id=&quot;inner&quot; style=&quot;visibility: visible&quot;&gt;Inner&lt;/but... but got Element node &lt;button id=&quot;first&quot;&gt;First&lt;/button&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] visibility animates from visible to visually-hidden discretely, visible until the end, and position changes with it
    assert_equals: at 500ms of 1000ms, between visible and visually-hidden the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;
  [FAIL] visibility animates from visually-hidden to visible discretely, visible as soon as it starts
    assert_equals: at 1ms of 1000ms, after the start, the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;
  [FAIL] a CSS animation of visibility to visually-hidden is visible until the end
    assert_equals: halfway through @keyframes from visible to visually-hidden, the value should be visible (#other-features, Animations and transitions) expected &quot;visible, static&quot; but got &quot;visually-hidden, absolute&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EFC02110BA0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-003.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [15584:42240:1224/161259.664:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [15584:42240:1224/161301.049:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [15584:42240:1224/161302.417:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [15584:42240:1224/161302.685:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw</pre>

  </details>
- `external/wpt/css/css-display/display-contents-svg-tspan-text-fill.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402113FC8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-inline-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210B400 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height-quirks.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A short line-height on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 60 but got 4
  [FAIL] A small font on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 40 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02107AF8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-writing-modes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; left: 0&#39;
    assert_approx_equals: bottom edge expected 1567 +/- 0.5 but got 1627
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 1867 +/- 0.5 but got 1927
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 2167 +/- 0.5 but got 2227
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 6367 +/- 0.5 but got 6427
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 6667 +/- 0.5 but got 6727
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 6967 +/- 0.5 but got 7027
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 3967 +/- 0.5 but got 4027
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 4267 +/- 0.5 but got 4327
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 4567 +/- 0.5 but got 4627
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_content_visibility.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Label: HTML heading element under content-visibility auto condition
    assert_equals: &lt;h2 class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;heading&quot; data-testname=&quot;HTML heading element under content-visibility auto condition&quot;&gt;test heading&lt;/h2&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test heading&quot;
  [FAIL] Label: HTML button element under content-visibility auto condition
    assert_equals: &lt;button class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;button&quot; data-testname=&quot;HTML button element under content-visibility auto condition&quot;&gt;test button&lt;/button&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test button&quot;
  [FAIL] Label: HTML link element under content-visibility auto condition
    assert_equals: &lt;a class=&quot;ex ex-label-only ex-role-only&quot; href=&quot;#&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;link&quot; data-testname=&quot;HTML link element under content-visibility auto condition&quot;&gt;test link&lt;/a&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test link&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_name_from_content.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] heading name from content with text-transform:full-size-kana
    assert_equals: &lt;h3 lang=&quot;ja&quot; data-expectedlabel=&quot;びょういんのかんじゃサービス&quot; data-testname=&quot;heading name from content with text-transform:full-size-kana&quot; class=&quot;ex&quot; style=&quot;text-transform:full-size-kana;&quot;&gt;びょういんのかんじゃサービス&lt;/h3&gt; expected &quot;びょういんのかんじゃサービス&quot; but got &quot;びよういんのかんじやサービス&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/out-of-flow-in-inline-content-intrinsic-size-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-display/invisibility/visibility-collapse-invalidation-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-assistive-technology-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>617 passed</summary>

- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-content.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-selection.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-author-rules.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-copy.https.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-parsing.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page.tentative.html`
- `external/wpt/accname/aria-owns.html`
- `external/wpt/accname/name/comp_name_from_pseudo_content_marker.tentative.html`
- `external/wpt/accname/name/shadowdom/slot.html`
- `external/wpt/accname/name/shadowdom/basic.html`
- `external/wpt/accname/name/comp_labelledby.html`
- `external/wpt/accname/name/comp_text_node.html`
- `external/wpt/accname/name/comp_host_language_label.tentative.html`
- `external/wpt/accname/name/comp_labeledby_non_standard.html`
- `external/wpt/accname/name/comp_labelledby_hidden_nodes.html`
- `external/wpt/accname/name/comp_tooltip.html`
- `external/wpt/accname/name/comp_name_from_content_display_contents.html`
- `external/wpt/accname/name/comp_name_from_heading.tentative.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_invalidation.html`
- `external/wpt/accname/name/comp_host_language_label.html`
- `external/wpt/accname/name/comp_embedded_control.html`
- `external/wpt/accname/name/comp_hidden_not_referenced.html`
- `external/wpt/accname/name/comp_label.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_multi_instance.html`
- `external/wpt/accname/name/comp_tooltip.tentative.html`
- `external/wpt/accname/basic.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-computed.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-inheritance.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-computation.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-invalid.html`
- `external/wpt/css/css-display/animations/display-interpolation-none.html`
- `external/wpt/css/css-display/animations/display-interpolation.html`
- `external/wpt/css/css-display/focus/display-contents-focus.html`
- `external/wpt/css/css-display/accessibility/display-contents-role-and-label.html`
- `external/wpt/css/css-display/accessibility/display-contents-widget-container-roles.html`
- `external/wpt/css/css-display/display-contents-dynamic-pseudo-insertion-001.html`
- `external/wpt/css/css-display/parsing/tentative/display-valid.html`
- `external/wpt/css/css-display/parsing/tentative/display-computed.html`
- `external/wpt/css/css-display/parsing/display-valid.html`
- `external/wpt/css/css-display/parsing/display-invalid.html`
- `external/wpt/css/css-display/parsing/display-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/display-contents-svg-elements.html`
- `external/wpt/css/css-display/display-none-inline-img.html`
- `external/wpt/css/css-display/display-contents-svg-switch-child.html`
- `external/wpt/css/css-display/display-contents-alignment-001.html`
- `external/wpt/css/css-display/display-with-float-dynamic.html`
- `external/wpt/css/css-display/display-contents-whitespace-inside-inline.html`
- `external/wpt/css/css-display/display-contents-computed-style.html`
- `external/wpt/css/css-display/display-contents-inline-001.html`
- `external/wpt/css/css-display/display-contents-before-oof-float-recalc-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-details-001.html`
- `external/wpt/css/css-display/display-contents-blockify-dynamic.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-inline.html`
- `external/wpt/css/css-display/display-contents-text-inherit.html`
- `external/wpt/css/css-display/display-contents-fieldset.html`
- `external/wpt/css/css-display/display-contents-shadow-dom-1.html`
- `external/wpt/css/css-display/display-contents-multicol-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-none.html`
- `external/wpt/css/css-display/display-change-object-iframe.html`
- `external/wpt/css/css-display/display-contents-first-letter-001.html`
- `external/wpt/css/css-display/display-first-line-001.html`
- `external/wpt/css/css-display/display-contents-unusual-html-elements-none.html`
- `external/wpt/css/css-display/display-flow-root-dynamic.html`
- `external/wpt/css/css-display/display-contents-block-001.html`
- `external/wpt/css/css-display/display-contents-text-inherit-002.html`
- `external/wpt/css/css-display/display-contents-fieldset-002.html`
- `external/wpt/css/css-display/empty-text-baseline-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-fieldset-legend-001.html`
- `external/wpt/css/css-display/display-contents-flex-003.html`
- `external/wpt/css/css-display/textarea-display.html`
- `external/wpt/css/css-display/display-contents-button.html`
- `external/wpt/css/css-display/display-contents-svg-pseudo-crash.html`
- `external/wpt/css/css-display/display-table-cell-dynamic-replaced.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-001-crash.html`
- `external/wpt/css/css-display/order-dynamic.html`
- `external/wpt/css/css-display/display-contents-slot-attach-whitespace.html`
- `external/wpt/css/css-display/display-contents-before-after-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-inline.html`
- `external/wpt/css/css-display/display-contents-table-002.html`
- `external/wpt/css/css-display/display-contents-table-001.html`
- `external/wpt/css/css-display/display-contents-replaced-content.html`
- `external/wpt/css/css-display/display-contents-sharing-001.html`
- `external/wpt/css/css-display/display-contents-parsing-001.html`
- `external/wpt/css/css-display/display-on-svg-text-content-element.html`
- `external/wpt/css/css-display/display-contents-table-003.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-none.html`
- `external/wpt/css/css-display/display-contents-td-001.html`
- `external/wpt/css/css-display/display-first-line-002.html`
- `external/wpt/css/css-display/display-contents-before-after-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-text-inserted.html`
- `external/wpt/css/css-display/display-inline-on-block-container.html`
- `external/wpt/css/css-display/display-contents-focusable-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-inline.html`
- `external/wpt/css/css-display/display-contents-before-after-003.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-none.html`
- `external/wpt/css/css-display/display-contents-oof-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-parent-style.html`
- `external/wpt/css/css-display/display-contents-pseudo-click-target.html`
- `external/wpt/css/css-display/display-contents-float-001.html`
- `external/wpt/css/css-display/empty-text-baseline-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-none.html`
- `external/wpt/css/css-display/display-flow-root-list-item-001.html`
- `external/wpt/css/css-display/display-contents-oof-001.html`
- `external/wpt/css/css-display/inheritance.html`
- `external/wpt/css/css-display/display-contents-inline-flex-001.html`
- `external/wpt/css/css-display/display-contents-tr-001.html`
- `external/wpt/css/css-display/display-inline-dynamic-001.html`
- `external/wpt/css/css-display/display-table-cell-on-button.html`
- `external/wpt/css/css-display/display-contents-alignment-002.html`
- `external/wpt/css/css-display/display-change-iframe.html`
- `external/wpt/css/css-display/display-contents-shadow-host-whitespace.html`
- `external/wpt/css/css-display/display-contents-suppression-dynamic-001.html`
- `external/wpt/css/css-display/display-contents-text-only-content-properties.html`
- `external/wpt/css/css-display/display-contents-flex-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-none.html`
- `external/wpt/css/css-display/display-contents-block-002.html`
- `external/wpt/css/css-display/display-math-on-non-mathml-elements.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-display-changed.html`
- `external/wpt/css/css-display/display-contents-dynamic-generated-content-fieldset-001.html`
- `external/wpt/css/css-display/display-contents-list-001.html`
- `external/wpt/css/css-display/display-flow-root-001.html`
- `external/wpt/css/css-display/display-initial.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-none.html`
- `external/wpt/css/css-display/display-contents-first-line-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-none.html`
- `external/wpt/css/css-display/display-contents-root-background.html`
- `external/wpt/css/css-display/select-4-option-optgroup-display-none.html`
- `external/wpt/css/css-display/display-contents-slot-reassignment.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-002.html`
- `external/wpt/css/css-display/display-contents-first-letter-002.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-inline.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-removed.html`
- `external/wpt/css/css-display/display-contents-fieldset-nested-legend.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-001.html`
- `external/wpt/css/css-display/display-list-item-height-after-dom-change.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-inline.html`
- `external/wpt/css/css-display/display-contents-svg-anchor-child.html`
- `external/wpt/css/css-display/display-contents-flex-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-none.html`
- `external/wpt/css/css-display/display-contents-details.html`
- `external/wpt/css/css-display/display-contents-text-only-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-baseline-shift.html`
- `external/wpt/css/css-display/display-contents-line-height.html`
- `external/wpt/css/css-display/display-first-letter-001.html`
- `external/wpt/css/css-display/display-flow-root-002.html`
- `external/wpt/css/css-display/display-contents-state-change-001.html`
- `external/wpt/css/css-display/table-display-on-fieldset.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-character-positions.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-first-letter-001.html`
- `external/wpt/css/css-display/display-none-root-hit-test-crash.html`
- `external/wpt/css/css-display/display-with-float.html`
- `external/wpt/css/css-display/display-contents-first-line-002.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-001.html`
- `external/wpt/css/css-position/crashtests/top-layer-dialog-crash.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-adopt-crash.html`
- `external/wpt/css/css-position/crashtests/position-absolute-crash-014.html`
- `external/wpt/css/css-position/crashtests/abspos-move-removes-scrollbar.html`
- `external/wpt/css/css-position/crashtests/content-visibility-abspos-continuations-crash.html`
- `external/wpt/css/css-position/crashtests/nested-scroll-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-002.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-crash.html`
- `external/wpt/css/css-position/crashtests/scroll-tree-parent-construction.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-3.html`
- `external/wpt/css/css-position/crashtests/dynamic-fixed-in-nested-absolutes-crash.html`
- `external/wpt/css/css-position/crashtests/sticky-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-002.html`
- `external/wpt/css/css-position/crashtests/dynamic-change-inset-svg-text-subtree.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-2.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-delete-continuations-001.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-remove-crash.html`
- `external/wpt/css/css-position/crashtests/sticky-in-transform-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-002.html`
- `external/wpt/css/css-position/animations/top-interpolation.html`
- `external/wpt/css/css-position/animations/right-interpolation.html`
- `external/wpt/css/css-position/animations/left-composition.html`
- `external/wpt/css/css-position/animations/position-interpolation.html`
- `external/wpt/css/css-position/animations/right-composition.html`
- `external/wpt/css/css-position/animations/top-composition.html`
- `external/wpt/css/css-position/animations/left-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-composition.html`
- `external/wpt/css/css-position/animations/bottom-interpolation.html`
- `external/wpt/css/css-position/position-absolute-dynamic-auto-overflow.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/position-relative-table-thead-top-absolute-child.html`
- `external/wpt/css/css-position/overlay/overlay-user-agent-rules.html`
- `external/wpt/css/css-position/overlay/backdrop-outside-top-layer.html`
- `external/wpt/css/css-position/overlay/overlay-transition-in-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-transition-finished.html`
- `external/wpt/css/css-position/overlay/overlay-invalid.html`
- `external/wpt/css/css-position/overlay/overlay-transition-out-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop-entry.html`
- `external/wpt/css/css-position/overlay/overlay-transition.html`
- `external/wpt/css/css-position/overlay/overlay-transition-property.html`
- `external/wpt/css/css-position/overlay/animation/overlay-interpolation.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop.html`
- `external/wpt/css/css-position/overlay/overlay-popover-backdrop-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-dialog.html`
- `external/wpt/css/css-position/overlay/overlay-button-appearance.html`
- `external/wpt/css/css-position/overlay/overlay-valid.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal.html`
- `external/wpt/css/css-position/overlay/overlay-computed.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal-in-svg-crash.html`
- `external/wpt/css/css-position/position-absolute-in-inline-001.html`
- `external/wpt/css/css-position/position-absolute-root-element-flex.html`
- `external/wpt/css/css-position/position-absolute-multicol-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-formatting-context.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-001.html`
- `external/wpt/css/css-position/position-fixed-at-bottom-right-on-viewport.html`
- `external/wpt/css/css-position/position-absolute-percentage-height.html`
- `external/wpt/css/css-position/parsing/left-computed.html`
- `external/wpt/css/css-position/parsing/position-invalid.html`
- `external/wpt/css/css-position/parsing/z-index-computed.html`
- `external/wpt/css/css-position/parsing/right-valid.html`
- `external/wpt/css/css-position/parsing/bottom-valid.html`
- `external/wpt/css/css-position/parsing/bottom-computed.html`
- `external/wpt/css/css-position/parsing/inset-computed.html`
- `external/wpt/css/css-position/parsing/z-index-invalid.html`
- `external/wpt/css/css-position/parsing/right-computed.html`
- `external/wpt/css/css-position/parsing/z-index-positioned-computed.html`
- `external/wpt/css/css-position/parsing/top-valid.html`
- `external/wpt/css/css-position/parsing/inset-valid.html`
- `external/wpt/css/css-position/parsing/left-invalid.html`
- `external/wpt/css/css-position/parsing/top-computed.html`
- `external/wpt/css/css-position/parsing/top-invalid.html`
- `external/wpt/css/css-position/parsing/position-valid.html`
- `external/wpt/css/css-position/parsing/right-invalid.html`
- `external/wpt/css/css-position/parsing/left-valid.html`
- `external/wpt/css/css-position/parsing/position-computed.html`
- `external/wpt/css/css-position/parsing/z-index-valid.html`
- `external/wpt/css/css-position/parsing/bottom-invalid.html`
- `external/wpt/css/css-position/parsing/inset-invalid.html`
- `external/wpt/css/css-position/sticky/position-sticky-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-basic.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context.html`
- `external/wpt/css/css-position/sticky/position-sticky-rtl.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-007.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-child-multicolumn.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-overflow.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-pixel-rounding.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-and-right-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-hidden.html`
- `external/wpt/css/css-position/sticky/position-sticky-flexbox.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-parsing.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-parts.html`
- `external/wpt/css/css-position/sticky/position-sticky-in-fixed-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-column-reverse-flex.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-padding.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-iframe.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-thead-th.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-clip-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-hyperlink.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-rendering.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-grid.html`
- `external/wpt/css/css-position/sticky/position-sticky-change-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-get-bounding-client-rect.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins.html`
- `external/wpt/css/css-position/sticky/position-sticky-details-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling.html`
- `external/wpt/css/css-position/sticky/position-sticky-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-nested.html`
- `external/wpt/css/css-position/sticky/sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-execcommand-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-thead-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-reposition.html`
- `external/wpt/css/css-position/sticky/position-sticky-fractional-offset.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms-translate.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-writing-modes.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-with-clip-and-abspos.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-used-values.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-top-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-root-scroller.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic-axis-change-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-subpixel-zoom.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-float-clearance-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-contained-by-display-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tfoot-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrollIntoView.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top-2.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-001-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-input-box-gets-focused-after-scroll.html`
- `external/wpt/css/css-position/sticky/sticky-after-input.html`
- `external/wpt/css/css-position/sticky/position-sticky-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-horizontal-rtl-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-offset-clamp-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-on-minimum-scale.html`
- `external/wpt/css/css-position/sticky/position-sticky-inflow-position.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms.html`
- `external/wpt/css/css-position/change-insets-inside-strict-containment-nested.html`
- `external/wpt/css/css-position/position-fixed-dynamic-containing-block.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-002.html`
- `external/wpt/css/css-position/nested-inline-abspos-child-with-siblings.html`
- `external/wpt/css/css-position/position-absolute-root-element-dynamic-height.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-006.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-button.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-001.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top.html`
- `external/wpt/css/css-position/backdrop-inherit-rendered.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-parent.html`
- `external/wpt/css/css-position/position-absolute-center-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-007.html`
- `external/wpt/css/css-position/position-fixed-dynamic-transformed-sibling.html`
- `external/wpt/css/css-position/position-relative-table-tr-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-009.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-004.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-003.html`
- `external/wpt/css/css-position/position-change-in-nested-containing-blocks.html`
- `external/wpt/css/css-position/position-relative-002.html`
- `external/wpt/css/css-position/position-change-after-width-change.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-input.html`
- `external/wpt/css/css-position/position-relative-014.html`
- `external/wpt/css/css-position/position-fixed-video-controls-print.html`
- `external/wpt/css/css-position/z-index-blend-will-change-overlapping-layers.html`
- `external/wpt/css/css-position/position-relative-008.html`
- `external/wpt/css/css-position/position-absolute-large-negative-inset.html`
- `external/wpt/css/css-position/position-absolute-replaced-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/absolute-pos-box-inside-fixed-pos-box-with-changing-height.html`
- `external/wpt/css/css-position/position-relative-table-thead-left.html`
- `external/wpt/css/css-position/position-absolute-abspos-table-dynamic.html`
- `external/wpt/css/css-position/position-relative-004.html`
- `external/wpt/css/css-position/position-absolute-fit-content-auto-margin.html`
- `external/wpt/css/css-position/position-change.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-002.html`
- `external/wpt/css/css-position/block-axis-constraint-changes-for-out-of-flow-box.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-inline.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-008.html`
- `external/wpt/css/css-position/position-relative-011.html`
- `external/wpt/css/css-position/position-relative-table-td-left.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-002.html`
- `external/wpt/css/css-position/backdrop-tree-abiding-slotted.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed-z-order.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-013.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left.html`
- `external/wpt/css/css-position/containing-block-change-button.html`
- `external/wpt/css/css-position/position-relative-table-tr-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-with-negative-sized-imcb.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-001.html`
- `external/wpt/css/css-position/position-change-after-display-change.html`
- `external/wpt/css/css-position/nested-inline-abspos-child.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top.html`
- `external/wpt/css/css-position/position-relative-012.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-other.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-007.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-001.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-002.sub.html`
- `external/wpt/css/css-position/position-sticky-dynamic-ancestor-001.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-003.html`
- `external/wpt/css/css-position/position-absolute-center-004.html`
- `external/wpt/css/css-position/position-absolute-under-non-containing-stacking-context.html`
- `external/wpt/css/css-position/position-fixed-scroll-overlap.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-009.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-fit-content.html`
- `external/wpt/css/css-position/position-relative-009.html`
- `external/wpt/css/css-position/position-relative-007.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007a.html`
- `external/wpt/css/css-position/position-relative-010.html`
- `external/wpt/css/css-position/position-relative-table-td-top.html`
- `external/wpt/css/css-position/position-absolute-fieldset.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-010.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-zero.html`
- `external/wpt/css/css-position/position-absolute-padding-percentage.html`
- `external/wpt/css/css-position/backdrop-inherit-computed.html`
- `external/wpt/css/css-position/position-relative-table-caption.html`
- `external/wpt/css/css-position/position-absolute-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-table-001.html`
- `external/wpt/css/css-position/position-absolute-center-003.html`
- `external/wpt/css/css-position/sticky-dialog.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-001.html`
- `external/wpt/css/css-position/invalidate-opacity-negative-z-index.html`
- `external/wpt/css/css-position/position-relative-001.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-list-marker.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-002.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-005.html`
- `external/wpt/css/css-position/position-absolute-in-inline-012.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left.html`
- `external/wpt/css/css-position/position-absolute-in-inline-010.html`
- `external/wpt/css/css-position/position-absolute-replaced-no-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-fixed-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-center-002.html`
- `external/wpt/css/css-position/position-relative-013.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-003.html`
- `external/wpt/css/css-position/position-absolute-in-inline-margin-top.html`
- `external/wpt/css/css-position/inheritance.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-011.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-012.html`
- `external/wpt/css/css-position/position-relative-table-thead-left-absolute-child.html`
- `external/wpt/css/css-position/position-relative-root-percentage-top.html`
- `external/wpt/css/css-position/position-absolute-replaced-minmax.html`
- `external/wpt/css/css-position/position-absolute-in-inline-011.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007b.html`
- `external/wpt/css/css-position/position-absolute-dynamic-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-004.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-viewport.html`
- `external/wpt/css/css-position/position-relative-015.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic.html`
- `external/wpt/css/css-position/position-absolute-fit-content.html`
- `external/wpt/css/css-position/position-absolute-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-center-006.html`
- `external/wpt/css/css-position/position-relative-table-tr-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-static-position-opposite-direction.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-001.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-replaced-with-display-table.html`
- `external/wpt/css/css-position/position-relative-table-tr-left.html`
- `external/wpt/css/css-position/backdrop-ua-style.html`
- `external/wpt/css/css-position/position-absolute-in-inline-003.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-005.html`
- `external/wpt/css/css-position/position-relative-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-002.html`
- `external/wpt/css/css-position/position-relative-016.html`
- `external/wpt/css/css-position/position-relative-table-thead-top.html`
- `external/wpt/css/css-position/position-static-001.html`
- `external/wpt/css/css-position/nested-positions-crash.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-004.html`
- `external/wpt/css/css-position/position-absolute-in-inline-002.html`
- `external/wpt/css/css-position/containing-block-change-scrollframe.html`
- `external/wpt/css/css-position/position-relative-empty-inline.html`
- `external/wpt/css/css-position/position-relative-005.html`
- `external/wpt/css/css-position/position-relative-float-clearance-dynamic.html`
- `external/wpt/css/css-position/position-fixed-root-element-flex.html`
- `external/wpt/css/css-position/position-absolute-in-inline-crash.html`
- `external/wpt/css/css-position/position-relative-dynamic-percentage-inset-auto-height.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-table-cell.html`
- `external/wpt/css/css-position/position-absolute-in-inline-dynamic.html`
- `external/wpt/css/css-position/position-absolute-in-inline-005.html`
- `external/wpt/css/css-position/position-absolute-center-007.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008b.html`
- `external/wpt/css/css-position/replaced-object-backdrop.html`
- `external/wpt/css/css-position/fixed-z-index-blend.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-flex.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-003.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008a.html`
- `external/wpt/css/css-position/position-absolute-in-inline-004.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-001.sub.html`
- `external/wpt/css/css-position/position-fixed-overflow-print.html`
- `external/wpt/css/css-position/box-insets-top-right-bottom-left.html`
- `external/wpt/css/css-position/position-relative-006.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-zero-size-svg.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-svg-never-rendered.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/editing/focus/focus-management/active-element.html`
- `external/wpt/html/editing/focus/focus-management/focus-on-all-elements.html`
- `external/wpt/html/editing/focus/focus-management/focusing-disconnected-noop.html`
- `external/wpt/html/editing/focus/focus-management/focusing-focused-noop.html`
- `external/wpt/html/editing/focus/focus-management/focus-blur.html`
- `external/wpt/html/editing/focus/focus-management/focused-area-removal.html`
- `external/wpt/html/editing/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-event.html`

</details>

### Regressions: Passed

620 tests ran as expected (611 passed, 9 didn't), 2 didn't:

Ran 2026-12-25 00:17 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 1.2 minutes.

622 tests: 611 passed, 2 unexpected pass, 9 expected failures.

#### Didn't pass or didn't run

- `external/wpt/accname/name/comp_name_from_content.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] heading name from content with text-transform:full-size-kana
    assert_equals: &lt;h3 lang=&quot;ja&quot; data-expectedlabel=&quot;びょういんのかんじゃサービス&quot; data-testname=&quot;heading name from content with text-transform:full-size-kana&quot; class=&quot;ex&quot; style=&quot;text-transform:full-size-kana;&quot;&gt;びょういんのかんじゃサービス&lt;/h3&gt; expected &quot;びょういんのかんじゃサービス&quot; but got &quot;びよういんのかんじやサービス&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_content_visibility.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Label: HTML heading element under content-visibility auto condition
    assert_equals: &lt;h2 class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;heading&quot; data-testname=&quot;HTML heading element under content-visibility auto condition&quot;&gt;test heading&lt;/h2&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test heading&quot;
  [FAIL] Label: HTML button element under content-visibility auto condition
    assert_equals: &lt;button class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;button&quot; data-testname=&quot;HTML button element under content-visibility auto condition&quot;&gt;test button&lt;/button&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test button&quot;
  [FAIL] Label: HTML link element under content-visibility auto condition
    assert_equals: &lt;a class=&quot;ex ex-label-only ex-role-only&quot; href=&quot;#&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;link&quot; data-testname=&quot;HTML link element under content-visibility auto condition&quot;&gt;test link&lt;/a&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test link&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003D940210CD28 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-inline-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007BDC0210F2F0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height-quirks.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A short line-height on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 60 but got 4
  [FAIL] A small font on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 40 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007BDC02113AB8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-svg-tspan-text-fill.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007BDC02107780 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-writing-modes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; left: 0&#39;
    assert_approx_equals: bottom edge expected 1567 +/- 0.5 but got 1627
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 1867 +/- 0.5 but got 1927
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 2167 +/- 0.5 but got 2227
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 6367 +/- 0.5 but got 6427
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 6667 +/- 0.5 but got 6727
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 6967 +/- 0.5 but got 7027
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 3967 +/- 0.5 but got 4027
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 4267 +/- 0.5 but got 4327
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 4567 +/- 0.5 but got 4627
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/invisibility/visibility-collapse-invalidation-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-position/out-of-flow-in-inline-content-intrinsic-size-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).

<details markdown="1"><summary>611 passed</summary>

- `external/wpt/accname/basic.html`
- `external/wpt/accname/aria-owns.html`
- `external/wpt/accname/name/comp_hidden_not_referenced.html`
- `external/wpt/accname/name/shadowdom/basic.html`
- `external/wpt/accname/name/shadowdom/slot.html`
- `external/wpt/accname/name/comp_text_node.html`
- `external/wpt/accname/name/comp_host_language_label.html`
- `external/wpt/accname/name/comp_name_from_pseudo_content_marker.tentative.html`
- `external/wpt/accname/name/comp_tooltip.tentative.html`
- `external/wpt/accname/name/comp_labelledby.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_multi_instance.html`
- `external/wpt/accname/name/comp_tooltip.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_invalidation.html`
- `external/wpt/accname/name/comp_labeledby_non_standard.html`
- `external/wpt/accname/name/comp_host_language_label.tentative.html`
- `external/wpt/accname/name/comp_name_from_heading.tentative.html`
- `external/wpt/accname/name/comp_label.html`
- `external/wpt/accname/name/comp_labelledby_hidden_nodes.html`
- `external/wpt/accname/name/comp_name_from_content_display_contents.html`
- `external/wpt/accname/name/comp_embedded_control.html`
- `external/wpt/css/css-display/display-contents-before-after-003.html`
- `external/wpt/css/css-display/display-contents-flex-001.html`
- `external/wpt/css/css-display/display-contents-inline-flex-001.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/display-contents-focusable-001.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-inheritance.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-computation.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-computed.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-invalid.html`
- `external/wpt/css/css-display/parsing/tentative/display-valid.html`
- `external/wpt/css/css-display/parsing/tentative/display-computed.html`
- `external/wpt/css/css-display/parsing/display-computed.html`
- `external/wpt/css/css-display/parsing/display-invalid.html`
- `external/wpt/css/css-display/parsing/display-valid.html`
- `external/wpt/css/css-display/display-contents-alignment-002.html`
- `external/wpt/css/css-display/display-flow-root-list-item-001.html`
- `external/wpt/css/css-display/display-contents-unusual-html-elements-none.html`
- `external/wpt/css/css-display/animations/display-interpolation.html`
- `external/wpt/css/css-display/animations/display-interpolation-none.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-none.html`
- `external/wpt/css/css-display/accessibility/display-contents-role-and-label.html`
- `external/wpt/css/css-display/accessibility/display-contents-widget-container-roles.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-parent-style.html`
- `external/wpt/css/css-display/display-contents-before-oof-float-recalc-crash.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-generated-content-fieldset-001.html`
- `external/wpt/css/css-display/display-contents-text-only-001.html`
- `external/wpt/css/css-display/display-contents-slot-attach-whitespace.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-character-positions.html`
- `external/wpt/css/css-display/display-contents-fieldset-nested-legend.html`
- `external/wpt/css/css-display/display-contents-oof-001.html`
- `external/wpt/css/css-display/display-contents-whitespace-inside-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-computed-style.html`
- `external/wpt/css/css-display/focus/display-contents-focus.html`
- `external/wpt/css/css-display/display-first-line-002.html`
- `external/wpt/css/css-display/display-contents-list-001.html`
- `external/wpt/css/css-display/display-contents-first-line-002.html`
- `external/wpt/css/css-display/display-contents-text-inherit-002.html`
- `external/wpt/css/css-display/table-display-on-fieldset.html`
- `external/wpt/css/css-display/display-inline-on-block-container.html`
- `external/wpt/css/css-display/display-contents-replaced-content.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-text-inserted.html`
- `external/wpt/css/css-display/display-contents-fieldset-002.html`
- `external/wpt/css/css-display/display-contents-block-002.html`
- `external/wpt/css/css-display/display-none-root-hit-test-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-inline.html`
- `external/wpt/css/css-display/display-contents-state-change-001.html`
- `external/wpt/css/css-display/display-contents-first-letter-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-inline.html`
- `external/wpt/css/css-display/display-contents-svg-elements.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-002.html`
- `external/wpt/css/css-display/display-contents-blockify-dynamic.html`
- `external/wpt/css/css-display/display-change-iframe.html`
- `external/wpt/css/css-display/display-contents-text-only-content-properties.html`
- `external/wpt/css/css-display/display-contents-001-crash.html`
- `external/wpt/css/css-display/display-contents-parsing-001.html`
- `external/wpt/css/css-display/order-dynamic.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-none.html`
- `external/wpt/css/css-display/display-contents-suppression-dynamic-001.html`
- `external/wpt/css/css-display/display-flow-root-001.html`
- `external/wpt/css/css-display/display-contents-first-line-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-none.html`
- `external/wpt/css/css-display/display-contents-dynamic-pseudo-insertion-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-none.html`
- `external/wpt/css/css-display/empty-text-baseline-002.html`
- `external/wpt/css/css-display/display-contents-svg-switch-child.html`
- `external/wpt/css/css-display/display-contents-table-001.html`
- `external/wpt/css/css-display/display-table-cell-dynamic-replaced.html`
- `external/wpt/css/css-display/display-contents-dynamic-fieldset-legend-001.html`
- `external/wpt/css/css-display/display-inline-dynamic-001.html`
- `external/wpt/css/css-display/inheritance.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-inline.html`
- `external/wpt/css/css-display/display-contents-line-height.html`
- `external/wpt/css/css-display/display-contents-button.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-sharing-001.html`
- `external/wpt/css/css-display/display-contents-tr-001.html`
- `external/wpt/css/css-display/display-with-float.html`
- `external/wpt/css/css-display/display-contents-table-003.html`
- `external/wpt/css/css-display/display-contents-table-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-inline.html`
- `external/wpt/css/css-display/display-contents-before-after-002.html`
- `external/wpt/css/css-display/display-contents-slot-reassignment.html`
- `external/wpt/css/css-display/display-contents-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-none.html`
- `external/wpt/css/css-display/display-table-cell-on-button.html`
- `external/wpt/css/css-display/display-first-line-001.html`
- `external/wpt/css/css-display/select-4-option-optgroup-display-none.html`
- `external/wpt/css/css-display/display-contents-details-001.html`
- `external/wpt/css/css-display/display-flow-root-dynamic.html`
- `external/wpt/css/css-display/empty-text-baseline-001.html`
- `external/wpt/css/css-display/display-with-float-dynamic.html`
- `external/wpt/css/css-display/display-contents-shadow-host-whitespace.html`
- `external/wpt/css/css-display/display-contents-multicol-001.html`
- `external/wpt/css/css-display/textarea-display.html`
- `external/wpt/css/css-display/display-initial.html`
- `external/wpt/css/css-display/display-contents-root-background.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-none.html`
- `external/wpt/css/css-display/display-flow-root-002.html`
- `external/wpt/css/css-display/display-first-letter-001.html`
- `external/wpt/css/css-display/display-none-inline-img.html`
- `external/wpt/css/css-display/display-contents-text-inherit.html`
- `external/wpt/css/css-display/display-contents-pseudo-click-target.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-display-changed.html`
- `external/wpt/css/css-display/display-contents-td-001.html`
- `external/wpt/css/css-display/display-contents-inline-001.html`
- `external/wpt/css/css-display/display-on-svg-text-content-element.html`
- `external/wpt/css/css-display/display-contents-flex-003.html`
- `external/wpt/css/css-display/display-contents-oof-002.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-baseline-shift.html`
- `external/wpt/css/css-display/display-contents-shadow-dom-1.html`
- `external/wpt/css/css-display/display-contents-flex-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-none.html`
- `external/wpt/css/css-display/display-contents-details.html`
- `external/wpt/css/css-display/display-contents-alignment-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-inline.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-removed.html`
- `external/wpt/css/css-display/display-contents-fieldset.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-none.html`
- `external/wpt/css/css-display/display-contents-svg-pseudo-crash.html`
- `external/wpt/css/css-display/display-contents-block-001.html`
- `external/wpt/css/css-display/display-change-object-iframe.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-first-letter-001.html`
- `external/wpt/css/css-display/display-list-item-height-after-dom-change.html`
- `external/wpt/css/css-display/display-contents-before-after-001.html`
- `external/wpt/css/css-display/display-contents-svg-anchor-child.html`
- `external/wpt/css/css-display/display-contents-float-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-001.html`
- `external/wpt/css/css-display/display-math-on-non-mathml-elements.html`
- `external/wpt/css/css-position/nested-positions-crash.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-002.html`
- `external/wpt/css/css-position/crashtests/top-layer-dialog-crash.html`
- `external/wpt/css/css-position/crashtests/sticky-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/abspos-move-removes-scrollbar.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-002.html`
- `external/wpt/css/css-position/crashtests/scroll-tree-parent-construction.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-delete-continuations-001.html`
- `external/wpt/css/css-position/crashtests/position-absolute-crash-014.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-003.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-crash.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-001.html`
- `external/wpt/css/css-position/crashtests/dynamic-change-inset-svg-text-subtree.html`
- `external/wpt/css/css-position/crashtests/content-visibility-abspos-continuations-crash.html`
- `external/wpt/css/css-position/crashtests/sticky-in-transform-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-2.html`
- `external/wpt/css/css-position/crashtests/dynamic-fixed-in-nested-absolutes-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-001.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change.html`
- `external/wpt/css/css-position/crashtests/nested-scroll-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-3.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-adopt-crash.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-remove-crash.html`
- `external/wpt/css/css-position/position-absolute-in-inline-009.html`
- `external/wpt/css/css-position/position-relative-table-td-top.html`
- `external/wpt/css/css-position/overlay/overlay-popover-backdrop-crash.html`
- `external/wpt/css/css-position/overlay/overlay-button-appearance.html`
- `external/wpt/css/css-position/overlay/backdrop-outside-top-layer.html`
- `external/wpt/css/css-position/overlay/overlay-computed.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal.html`
- `external/wpt/css/css-position/overlay/overlay-transition.html`
- `external/wpt/css/css-position/overlay/overlay-transition-dialog.html`
- `external/wpt/css/css-position/overlay/overlay-transition-in-rendering.html`
- `external/wpt/css/css-position/overlay/animation/overlay-interpolation.html`
- `external/wpt/css/css-position/overlay/overlay-transition-out-rendering.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal-in-svg-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop-entry.html`
- `external/wpt/css/css-position/overlay/overlay-valid.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop.html`
- `external/wpt/css/css-position/overlay/overlay-transition-finished.html`
- `external/wpt/css/css-position/overlay/overlay-transition-property.html`
- `external/wpt/css/css-position/overlay/overlay-user-agent-rules.html`
- `external/wpt/css/css-position/overlay/overlay-invalid.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-003.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-pixel-rounding.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrollIntoView.html`
- `external/wpt/css/css-position/sticky/position-sticky-on-minimum-scale.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-hidden.html`
- `external/wpt/css/css-position/sticky/position-sticky-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms-translate.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-get-bounding-client-rect.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tfoot-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-writing-modes.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-007.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-thead-th.html`
- `external/wpt/css/css-position/sticky/position-sticky-horizontal-rtl-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-top-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-nested.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-overflow.html`
- `external/wpt/css/css-position/sticky/position-sticky-hyperlink.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-input-box-gets-focused-after-scroll.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-offset-clamp-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-root-scroller.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-column-reverse-flex.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-contained-by-display-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-change-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-parsing.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-in-fixed-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic-axis-change-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-clip-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-float-clearance-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top-2.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context.html`
- `external/wpt/css/css-position/sticky/sticky-after-input.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-iframe.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-rendering.html`
- `external/wpt/css/css-position/sticky/position-sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-rtl.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-and-right-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-grid.html`
- `external/wpt/css/css-position/sticky/position-sticky-flexbox.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-child-multicolumn.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-001-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-execcommand-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-used-values.html`
- `external/wpt/css/css-position/sticky/sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-reposition.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-with-clip-and-abspos.html`
- `external/wpt/css/css-position/sticky/position-sticky-fractional-offset.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-padding.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-inflow-position.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-thead-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-basic.html`
- `external/wpt/css/css-position/sticky/position-sticky-details-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-parts.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-subpixel-zoom.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-003.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-002.html`
- `external/wpt/css/css-position/animations/left-composition.html`
- `external/wpt/css/css-position/animations/right-interpolation.html`
- `external/wpt/css/css-position/animations/left-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-composition.html`
- `external/wpt/css/css-position/animations/position-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-interpolation.html`
- `external/wpt/css/css-position/animations/top-interpolation.html`
- `external/wpt/css/css-position/animations/right-composition.html`
- `external/wpt/css/css-position/animations/top-composition.html`
- `external/wpt/css/css-position/replaced-object-backdrop.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-list-marker.html`
- `external/wpt/css/css-position/position-absolute-multicol-001.html`
- `external/wpt/css/css-position/parsing/left-valid.html`
- `external/wpt/css/css-position/parsing/bottom-computed.html`
- `external/wpt/css/css-position/parsing/right-invalid.html`
- `external/wpt/css/css-position/parsing/inset-invalid.html`
- `external/wpt/css/css-position/parsing/inset-valid.html`
- `external/wpt/css/css-position/parsing/z-index-invalid.html`
- `external/wpt/css/css-position/parsing/right-computed.html`
- `external/wpt/css/css-position/parsing/z-index-valid.html`
- `external/wpt/css/css-position/parsing/top-invalid.html`
- `external/wpt/css/css-position/parsing/inset-computed.html`
- `external/wpt/css/css-position/parsing/z-index-positioned-computed.html`
- `external/wpt/css/css-position/parsing/position-valid.html`
- `external/wpt/css/css-position/parsing/right-valid.html`
- `external/wpt/css/css-position/parsing/left-invalid.html`
- `external/wpt/css/css-position/parsing/position-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-invalid.html`
- `external/wpt/css/css-position/parsing/top-valid.html`
- `external/wpt/css/css-position/parsing/bottom-valid.html`
- `external/wpt/css/css-position/parsing/position-computed.html`
- `external/wpt/css/css-position/parsing/z-index-computed.html`
- `external/wpt/css/css-position/parsing/top-computed.html`
- `external/wpt/css/css-position/parsing/left-computed.html`
- `external/wpt/css/css-position/position-relative-table-tr-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-percentage-height.html`
- `external/wpt/css/css-position/position-absolute-in-inline-006.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008a.html`
- `external/wpt/css/css-position/position-relative-table-thead-left.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-007.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-003.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/position-absolute-under-non-containing-stacking-context.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-008.html`
- `external/wpt/css/css-position/position-relative-013.html`
- `external/wpt/css/css-position/position-static-001.html`
- `external/wpt/css/css-position/absolute-pos-box-inside-fixed-pos-box-with-changing-height.html`
- `external/wpt/css/css-position/position-absolute-in-inline-dynamic.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-004.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-zero.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-002.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-viewport.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic.html`
- `external/wpt/css/css-position/position-relative-table-tr-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-root-element-dynamic-height.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-static-position-opposite-direction.html`
- `external/wpt/css/css-position/fixed-z-index-blend.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-input.html`
- `external/wpt/css/css-position/position-relative-004.html`
- `external/wpt/css/css-position/position-absolute-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-001.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-002.html`
- `external/wpt/css/css-position/position-relative-015.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-013.html`
- `external/wpt/css/css-position/position-fixed-dynamic-transformed-sibling.html`
- `external/wpt/css/css-position/containing-block-change-button.html`
- `external/wpt/css/css-position/position-absolute-center-004.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-001.html`
- `external/wpt/css/css-position/position-absolute-fit-content.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-004.html`
- `external/wpt/css/css-position/position-relative-table-thead-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007a.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-005.html`
- `external/wpt/css/css-position/position-absolute-dynamic-formatting-context.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-006.html`
- `external/wpt/css/css-position/position-absolute-large-negative-inset.html`
- `external/wpt/css/css-position/position-relative-table-caption.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-007.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top.html`
- `external/wpt/css/css-position/position-change-after-width-change.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-001.html`
- `external/wpt/css/css-position/backdrop-tree-abiding-slotted.html`
- `external/wpt/css/css-position/position-relative-float-clearance-dynamic.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-012.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-002.html`
- `external/wpt/css/css-position/position-relative-empty-inline.html`
- `external/wpt/css/css-position/position-fixed-scroll-overlap.html`
- `external/wpt/css/css-position/position-absolute-in-inline-003.html`
- `external/wpt/css/css-position/position-change-after-display-change.html`
- `external/wpt/css/css-position/position-relative-001.html`
- `external/wpt/css/css-position/position-absolute-table-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-012.html`
- `external/wpt/css/css-position/position-absolute-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-005.html`
- `external/wpt/css/css-position/block-axis-constraint-changes-for-out-of-flow-box.html`
- `external/wpt/css/css-position/backdrop-ua-style.html`
- `external/wpt/css/css-position/position-absolute-root-element-flex.html`
- `external/wpt/css/css-position/position-absolute-center-002.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-010.html`
- `external/wpt/css/css-position/position-absolute-center-007.html`
- `external/wpt/css/css-position/position-fixed-overflow-print.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-004.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left-absolute-child.html`
- `external/wpt/css/css-position/position-relative-table-tr-left.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-006.html`
- `external/wpt/css/css-position/position-fixed-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-abspos-table-dynamic.html`
- `external/wpt/css/css-position/position-absolute-with-negative-sized-imcb.html`
- `external/wpt/css/css-position/backdrop-inherit-computed.html`
- `external/wpt/css/css-position/position-absolute-replaced-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-other.html`
- `external/wpt/css/css-position/position-relative-005.html`
- `external/wpt/css/css-position/position-relative-root-percentage-top.html`
- `external/wpt/css/css-position/position-absolute-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-in-inline-crash.html`
- `external/wpt/css/css-position/position-absolute-dynamic-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-table-cell.html`
- `external/wpt/css/css-position/position-absolute-in-inline-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-004.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic-002.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top.html`
- `external/wpt/css/css-position/position-fixed-at-bottom-right-on-viewport.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-flex.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007b.html`
- `external/wpt/css/css-position/sticky-dialog.html`
- `external/wpt/css/css-position/position-absolute-padding-percentage.html`
- `external/wpt/css/css-position/position-relative-table-td-left.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-001.html`
- `external/wpt/css/css-position/position-relative-008.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-002.sub.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008b.html`
- `external/wpt/css/css-position/nested-inline-abspos-child-with-siblings.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-014.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-002.html`
- `external/wpt/css/css-position/position-absolute-fieldset.html`
- `external/wpt/css/css-position/position-absolute-in-inline-010.html`
- `external/wpt/css/css-position/position-fixed-video-controls-print.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-002.html`
- `external/wpt/css/css-position/position-relative-016.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-inline.html`
- `external/wpt/css/css-position/position-relative-table-thead-top.html`
- `external/wpt/css/css-position/position-relative-table-thead-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position.html`
- `external/wpt/css/css-position/position-sticky-dynamic-ancestor-001.html`
- `external/wpt/css/css-position/containing-block-change-scrollframe.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left-absolute-child.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left.html`
- `external/wpt/css/css-position/position-relative-002.html`
- `external/wpt/css/css-position/position-absolute-fit-content-auto-margin.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-button.html`
- `external/wpt/css/css-position/position-fixed-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-dynamic-auto-overflow.html`
- `external/wpt/css/css-position/position-relative-006.html`
- `external/wpt/css/css-position/position-absolute-in-inline-005.html`
- `external/wpt/css/css-position/position-relative-003.html`
- `external/wpt/css/css-position/position-absolute-replaced-with-display-table.html`
- `external/wpt/css/css-position/nested-inline-abspos-child.html`
- `external/wpt/css/css-position/inheritance.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-011.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed-z-order.html`
- `external/wpt/css/css-position/box-insets-top-right-bottom-left.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-001.sub.html`
- `external/wpt/css/css-position/position-absolute-in-inline-margin-top.html`
- `external/wpt/css/css-position/position-relative-007.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-001.html`
- `external/wpt/css/css-position/z-index-blend-will-change-overlapping-layers.html`
- `external/wpt/css/css-position/position-change-in-nested-containing-blocks.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-002.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-parent.html`
- `external/wpt/css/css-position/position-fixed-root-element-flex.html`
- `external/wpt/css/css-position/position-absolute-in-inline-002.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left.html`
- `external/wpt/css/css-position/change-insets-inside-strict-containment-nested.html`
- `external/wpt/css/css-position/position-absolute-in-inline-011.html`
- `external/wpt/css/css-position/position-absolute-replaced-no-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-002.html`
- `external/wpt/css/css-position/invalidate-opacity-negative-z-index.html`
- `external/wpt/css/css-position/position-absolute-center-006.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed.html`
- `external/wpt/css/css-position/position-relative-table-tr-top.html`
- `external/wpt/css/css-position/position-absolute-center-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-009.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-fit-content.html`
- `external/wpt/css/css-position/position-relative-dynamic-percentage-inset-auto-height.html`
- `external/wpt/css/css-position/backdrop-inherit-rendered.html`
- `external/wpt/css/css-position/position-absolute-replaced-minmax.html`
- `external/wpt/css/css-position/position-relative-012.html`
- `external/wpt/css/css-position/position-relative-009.html`
- `external/wpt/css/css-position/position-change.html`
- `external/wpt/css/css-position/position-absolute-center-003.html`
- `external/wpt/css/css-position/position-relative-010.html`
- `external/wpt/css/css-position/position-relative-011.html`
- `external/wpt/html/editing/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-event.html`
- `external/wpt/html/editing/focus/focus-management/focus-on-all-elements.html`
- `external/wpt/html/editing/focus/focus-management/focusing-focused-noop.html`
- `external/wpt/html/editing/focus/focus-management/active-element.html`
- `external/wpt/html/editing/focus/focus-management/focused-area-removal.html`
- `external/wpt/html/editing/focus/focus-management/focusing-disconnected-noop.html`
- `external/wpt/html/editing/focus/focus-management/focus-blur.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-svg-never-rendered.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-zero-size-svg.html`

</details>

### Security review: Passed

- No new parsing beyond one keyword in the existing keyword table, gated on the runtime feature.
- No new allocations, pointers, IPC or cross-origin behavior.
- The style adjuster reads the parent's computed visibility and may set position to absolute and visibility to visually-hidden on the style being built, the same kinds of adjustment it already makes for the top layer.
- Paint and hit testing already skip any box whose visibility isn't visible.
- Focus, accessibility, innerText and the text iterator treat the new value like visible through one helper, ComputedStyle::IsVisibleOrVisuallyHidden().
- Scrollable overflow skips visually hidden boxes.
- No script runs during style or layout.

Ran 2026-12-25 00:17 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: web_tests (the proposal's tests and the patch's own): All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/visibility-visually-hidden`.

Ran 2026-12-17 01:38 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.3 minutes.

6 tests: 6 passed.

<details markdown="1"><summary>6 passed</summary>

- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-parsing.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`
- `wpt_internal/visibility-visually-hidden/edge-cases.html`

</details>

## Memory safety

**Passed**: 618 tests ran as expected (608 passed, 10 didn't), 2 didn't:

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-17 23:19 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.9 minutes.

620 tests: 608 passed, 2 unexpected pass, 10 expected failures.

### Didn't pass or didn't run

- `external/wpt/accname/name/comp_content_visibility.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Label: HTML heading element under content-visibility auto condition
    assert_equals: &lt;h2 class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;heading&quot; data-testname=&quot;HTML heading element under content-visibility auto condition&quot;&gt;test heading&lt;/h2&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test heading&quot;
  [FAIL] Label: HTML button element under content-visibility auto condition
    assert_equals: &lt;button class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;button&quot; data-testname=&quot;HTML button element under content-visibility auto condition&quot;&gt;test button&lt;/button&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test button&quot;
  [FAIL] Label: HTML link element under content-visibility auto condition
    assert_equals: &lt;a class=&quot;ex ex-label-only ex-role-only&quot; href=&quot;#&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;link&quot; data-testname=&quot;HTML link element under content-visibility auto condition&quot;&gt;test link&lt;/a&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test link&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_name_from_content.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] heading name from content with text-transform:full-size-kana
    assert_equals: &lt;h3 lang=&quot;ja&quot; data-expectedlabel=&quot;びょういんのかんじゃサービス&quot; data-testname=&quot;heading name from content with text-transform:full-size-kana&quot; class=&quot;ex&quot; style=&quot;text-transform:full-size-kana;&quot;&gt;びょういんのかんじゃサービス&lt;/h3&gt; expected &quot;びょういんのかんじゃサービス&quot; but got &quot;びよういんのかんじやサービス&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E8C02105280 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height-quirks.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A short line-height on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 60 but got 4
  [FAIL] A small font on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 40 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-contents-svg-tspan-text-fill.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE402103650 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-inline-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210ECD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE4021141D0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-003.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: PASS TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [24148:24988:1216/234837.203:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [24148:24988:1216/234838.521:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [24148:24988:1216/234839.693:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [24148:24988:1216/234839.956:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 3967 +/- 0.5 but got 4027
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 4267 +/- 0.5 but got 4327
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 4567 +/- 0.5 but got 4627
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-writing-modes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; left: 0&#39;
    assert_approx_equals: bottom edge expected 1567 +/- 0.5 but got 1627
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 1867 +/- 0.5 but got 1927
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 2167 +/- 0.5 but got 2227
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 6367 +/- 0.5 but got 6427
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 6667 +/- 0.5 but got 6727
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 6967 +/- 0.5 but got 7027
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/invisibility/visibility-collapse-invalidation-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
- `external/wpt/css/css-position/out-of-flow-in-inline-content-intrinsic-size-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).

<details markdown="1"><summary>608 passed</summary>

- `external/wpt/accname/basic.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_multi_instance.html`
- `external/wpt/accname/name/shadowdom/basic.html`
- `external/wpt/accname/name/shadowdom/slot.html`
- `external/wpt/accname/name/comp_hidden_not_referenced.html`
- `external/wpt/accname/name/comp_label.html`
- `external/wpt/accname/name/comp_tooltip.tentative.html`
- `external/wpt/accname/name/comp_name_from_heading.tentative.html`
- `external/wpt/accname/name/comp_embedded_control.html`
- `external/wpt/accname/name/comp_labelledby_hidden_nodes.html`
- `external/wpt/accname/name/comp_tooltip.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_invalidation.html`
- `external/wpt/accname/name/comp_host_language_label.html`
- `external/wpt/accname/name/comp_text_node.html`
- `external/wpt/accname/name/comp_labelledby.html`
- `external/wpt/accname/name/comp_labeledby_non_standard.html`
- `external/wpt/accname/name/comp_host_language_label.tentative.html`
- `external/wpt/accname/name/comp_name_from_pseudo_content_marker.tentative.html`
- `external/wpt/accname/name/comp_name_from_content_display_contents.html`
- `external/wpt/accname/aria-owns.html`
- `external/wpt/css/css-display/animations/display-interpolation.html`
- `external/wpt/css/css-display/animations/display-interpolation-none.html`
- `external/wpt/css/css-display/focus/display-contents-focus.html`
- `external/wpt/css/css-display/accessibility/display-contents-role-and-label.html`
- `external/wpt/css/css-display/accessibility/display-contents-widget-container-roles.html`
- `external/wpt/css/css-display/display-contents-flex-003.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/parsing/tentative/display-computed.html`
- `external/wpt/css/css-display/parsing/tentative/display-valid.html`
- `external/wpt/css/css-display/parsing/display-computed.html`
- `external/wpt/css/css-display/parsing/display-invalid.html`
- `external/wpt/css/css-display/parsing/display-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-invalid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-inheritance.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-computation.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-computed.html`
- `external/wpt/css/css-display/display-initial.html`
- `external/wpt/css/css-display/inheritance.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-none.html`
- `external/wpt/css/css-display/display-contents-table-001.html`
- `external/wpt/css/css-display/display-contents-details.html`
- `external/wpt/css/css-display/display-contents-oof-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-inline.html`
- `external/wpt/css/css-display/display-contents-fieldset.html`
- `external/wpt/css/css-display/display-contents-alignment-002.html`
- `external/wpt/css/css-display/display-contents-before-after-002.html`
- `external/wpt/css/css-display/display-first-line-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-baseline-shift.html`
- `external/wpt/css/css-display/display-contents-fieldset-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-inline.html`
- `external/wpt/css/css-display/empty-text-baseline-001.html`
- `external/wpt/css/css-display/display-change-iframe.html`
- `external/wpt/css/css-display/display-contents-root-background.html`
- `external/wpt/css/css-display/display-contents-slot-attach-whitespace.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-none.html`
- `external/wpt/css/css-display/display-contents-focusable-001.html`
- `external/wpt/css/css-display/display-contents-details-001.html`
- `external/wpt/css/css-display/display-contents-flex-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-generated-content-fieldset-001.html`
- `external/wpt/css/css-display/display-contents-001-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-parent-style.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-inline.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-none.html`
- `external/wpt/css/css-display/display-contents-td-001.html`
- `external/wpt/css/css-display/order-dynamic.html`
- `external/wpt/css/css-display/display-contents-button.html`
- `external/wpt/css/css-display/display-contents-first-line-002.html`
- `external/wpt/css/css-display/display-contents-replaced-content.html`
- `external/wpt/css/css-display/display-contents-first-line-001.html`
- `external/wpt/css/css-display/display-contents-oof-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-none.html`
- `external/wpt/css/css-display/display-contents-inline-001.html`
- `external/wpt/css/css-display/display-contents-whitespace-inside-inline.html`
- `external/wpt/css/css-display/display-contents-text-only-001.html`
- `external/wpt/css/css-display/display-contents-parsing-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-none.html`
- `external/wpt/css/css-display/display-inline-dynamic-001.html`
- `external/wpt/css/css-display/display-contents-computed-style.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-text-inserted.html`
- `external/wpt/css/css-display/display-first-line-002.html`
- `external/wpt/css/css-display/display-math-on-non-mathml-elements.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-none.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-001.html`
- `external/wpt/css/css-display/display-contents-svg-elements.html`
- `external/wpt/css/css-display/textarea-display.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-removed.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-none.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-002.html`
- `external/wpt/css/css-display/display-contents-svg-switch-child.html`
- `external/wpt/css/css-display/display-contents-shadow-host-whitespace.html`
- `external/wpt/css/css-display/display-contents-float-001.html`
- `external/wpt/css/css-display/display-contents-pseudo-click-target.html`
- `external/wpt/css/css-display/display-contents-state-change-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-inline.html`
- `external/wpt/css/css-display/display-contents-flex-002.html`
- `external/wpt/css/css-display/display-contents-slot-reassignment.html`
- `external/wpt/css/css-display/display-list-item-height-after-dom-change.html`
- `external/wpt/css/css-display/display-contents-fieldset-nested-legend.html`
- `external/wpt/css/css-display/display-contents-block-001.html`
- `external/wpt/css/css-display/display-flow-root-001.html`
- `external/wpt/css/css-display/display-contents-before-after-001.html`
- `external/wpt/css/css-display/display-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-text-inherit.html`
- `external/wpt/css/css-display/display-contents-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-first-letter-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-inline.html`
- `external/wpt/css/css-display/empty-text-baseline-002.html`
- `external/wpt/css/css-display/display-contents-shadow-dom-1.html`
- `external/wpt/css/css-display/display-contents-list-001.html`
- `external/wpt/css/css-display/display-contents-text-inherit-002.html`
- `external/wpt/css/css-display/display-contents-multicol-001.html`
- `external/wpt/css/css-display/display-contents-sharing-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-inline.html`
- `external/wpt/css/css-display/display-none-root-hit-test-crash.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-display-changed.html`
- `external/wpt/css/css-display/display-table-cell-on-button.html`
- `external/wpt/css/css-display/display-contents-dynamic-fieldset-legend-001.html`
- `external/wpt/css/css-display/display-contents-line-height.html`
- `external/wpt/css/css-display/display-contents-text-only-content-properties.html`
- `external/wpt/css/css-display/display-change-object-iframe.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-inline.html`
- `external/wpt/css/css-display/display-none-inline-img.html`
- `external/wpt/css/css-display/display-table-cell-dynamic-replaced.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-001.html`
- `external/wpt/css/css-display/display-flow-root-dynamic.html`
- `external/wpt/css/css-display/display-with-float.html`
- `external/wpt/css/css-display/display-contents-suppression-dynamic-001.html`
- `external/wpt/css/css-display/display-contents-svg-pseudo-crash.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-character-positions.html`
- `external/wpt/css/css-display/table-display-on-fieldset.html`
- `external/wpt/css/css-display/display-contents-dynamic-pseudo-insertion-001.html`
- `external/wpt/css/css-display/display-contents-tr-001.html`
- `external/wpt/css/css-display/display-on-svg-text-content-element.html`
- `external/wpt/css/css-display/display-contents-table-002.html`
- `external/wpt/css/css-display/display-contents-blockify-dynamic.html`
- `external/wpt/css/css-display/display-inline-on-block-container.html`
- `external/wpt/css/css-display/display-contents-svg-anchor-child.html`
- `external/wpt/css/css-display/display-flow-root-list-item-001.html`
- `external/wpt/css/css-display/display-with-float-dynamic.html`
- `external/wpt/css/css-display/display-contents-before-after-003.html`
- `external/wpt/css/css-display/display-contents-alignment-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-none.html`
- `external/wpt/css/css-display/display-contents-table-003.html`
- `external/wpt/css/css-display/display-contents-unusual-html-elements-none.html`
- `external/wpt/css/css-display/display-flow-root-002.html`
- `external/wpt/css/css-display/display-contents-block-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-inline.html`
- `external/wpt/css/css-display/display-contents-inline-flex-001.html`
- `external/wpt/css/css-display/display-contents-before-oof-float-recalc-crash.html`
- `external/wpt/css/css-display/select-4-option-optgroup-display-none.html`
- `external/wpt/css/css-position/animations/right-composition.html`
- `external/wpt/css/css-position/animations/bottom-interpolation.html`
- `external/wpt/css/css-position/animations/left-composition.html`
- `external/wpt/css/css-position/animations/top-composition.html`
- `external/wpt/css/css-position/animations/position-interpolation.html`
- `external/wpt/css/css-position/animations/top-interpolation.html`
- `external/wpt/css/css-position/animations/left-interpolation.html`
- `external/wpt/css/css-position/animations/right-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-composition.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-3.html`
- `external/wpt/css/css-position/crashtests/dynamic-fixed-in-nested-absolutes-crash.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-remove-crash.html`
- `external/wpt/css/css-position/crashtests/position-absolute-crash-014.html`
- `external/wpt/css/css-position/crashtests/content-visibility-abspos-continuations-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-adopt-crash.html`
- `external/wpt/css/css-position/crashtests/dynamic-change-inset-svg-text-subtree.html`
- `external/wpt/css/css-position/crashtests/scroll-tree-parent-construction.html`
- `external/wpt/css/css-position/crashtests/abspos-move-removes-scrollbar.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-002.html`
- `external/wpt/css/css-position/crashtests/sticky-in-transform-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/top-layer-dialog-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-crash.html`
- `external/wpt/css/css-position/crashtests/nested-scroll-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-delete-continuations-001.html`
- `external/wpt/css/css-position/crashtests/sticky-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-2.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-001.html`
- `external/wpt/css/css-position/position-relative-table-thead-top-absolute-child.html`
- `external/wpt/css/css-position/containing-block-change-scrollframe.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-001.html`
- `external/wpt/css/css-position/overlay/overlay-transition-dialog.html`
- `external/wpt/css/css-position/overlay/overlay-popover-backdrop-crash.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal.html`
- `external/wpt/css/css-position/overlay/backdrop-outside-top-layer.html`
- `external/wpt/css/css-position/overlay/overlay-transition-out-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-transition-finished.html`
- `external/wpt/css/css-position/overlay/overlay-transition-property.html`
- `external/wpt/css/css-position/overlay/overlay-transition-in-rendering.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal-in-svg-crash.html`
- `external/wpt/css/css-position/overlay/animation/overlay-interpolation.html`
- `external/wpt/css/css-position/overlay/overlay-user-agent-rules.html`
- `external/wpt/css/css-position/overlay/overlay-valid.html`
- `external/wpt/css/css-position/overlay/overlay-transition.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop-entry.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop.html`
- `external/wpt/css/css-position/overlay/overlay-invalid.html`
- `external/wpt/css/css-position/overlay/overlay-button-appearance.html`
- `external/wpt/css/css-position/overlay/overlay-computed.html`
- `external/wpt/css/css-position/position-relative-011.html`
- `external/wpt/css/css-position/position-relative-015.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-001.html`
- `external/wpt/css/css-position/position-absolute-center-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-margin-top.html`
- `external/wpt/css/css-position/sticky-dialog.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-007.html`
- `external/wpt/css/css-position/parsing/position-invalid.html`
- `external/wpt/css/css-position/parsing/position-valid.html`
- `external/wpt/css/css-position/parsing/left-invalid.html`
- `external/wpt/css/css-position/parsing/z-index-positioned-computed.html`
- `external/wpt/css/css-position/parsing/left-computed.html`
- `external/wpt/css/css-position/parsing/top-invalid.html`
- `external/wpt/css/css-position/parsing/inset-computed.html`
- `external/wpt/css/css-position/parsing/position-computed.html`
- `external/wpt/css/css-position/parsing/top-valid.html`
- `external/wpt/css/css-position/parsing/right-computed.html`
- `external/wpt/css/css-position/parsing/right-valid.html`
- `external/wpt/css/css-position/parsing/bottom-valid.html`
- `external/wpt/css/css-position/parsing/inset-valid.html`
- `external/wpt/css/css-position/parsing/top-computed.html`
- `external/wpt/css/css-position/parsing/bottom-invalid.html`
- `external/wpt/css/css-position/parsing/inset-invalid.html`
- `external/wpt/css/css-position/parsing/z-index-valid.html`
- `external/wpt/css/css-position/parsing/z-index-invalid.html`
- `external/wpt/css/css-position/parsing/z-index-computed.html`
- `external/wpt/css/css-position/parsing/bottom-computed.html`
- `external/wpt/css/css-position/parsing/right-invalid.html`
- `external/wpt/css/css-position/parsing/left-valid.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/position-absolute-in-inline-crash.html`
- `external/wpt/css/css-position/position-sticky-dynamic-ancestor-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tfoot-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-subpixel-zoom.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-reposition.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-with-clip-and-abspos.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-padding.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-in-fixed-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-top-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-used-values.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-pixel-rounding.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-parsing.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-inflow-position.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-basic.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-writing-modes.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-nested.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top-2.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-thead-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-007.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms-translate.html`
- `external/wpt/css/css-position/sticky/sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-change-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-iframe.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-execcommand-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-hyperlink.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-rtl.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-offset-clamp-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-rendering.html`
- `external/wpt/css/css-position/sticky/position-sticky-grid.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-clip-container.html`
- `external/wpt/css/css-position/sticky/sticky-after-input.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins.html`
- `external/wpt/css/css-position/sticky/position-sticky-details-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-parts.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-thead-th.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-and-right-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-001-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-column-reverse-flex.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-contained-by-display-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic-axis-change-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-get-bounding-client-rect.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-on-minimum-scale.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context.html`
- `external/wpt/css/css-position/sticky/position-sticky-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-horizontal-rtl-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-fractional-offset.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-flexbox.html`
- `external/wpt/css/css-position/sticky/position-sticky-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-root-scroller.html`
- `external/wpt/css/css-position/sticky/position-sticky-child-multicolumn.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-hidden.html`
- `external/wpt/css/css-position/sticky/position-sticky-input-box-gets-focused-after-scroll.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-overflow.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrollIntoView.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-007.html`
- `external/wpt/css/css-position/position-absolute-center-003.html`
- `external/wpt/css/css-position/position-absolute-in-inline-002.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-004.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-zero.html`
- `external/wpt/css/css-position/inheritance.html`
- `external/wpt/css/css-position/position-absolute-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-replaced-with-display-table.html`
- `external/wpt/css/css-position/position-absolute-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-in-inline-006.html`
- `external/wpt/css/css-position/position-absolute-replaced-no-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-absolute-in-inline-003.html`
- `external/wpt/css/css-position/position-static-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-auto-overflow.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-table-001.html`
- `external/wpt/css/css-position/position-relative-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-001.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-002.sub.html`
- `external/wpt/css/css-position/position-absolute-center-004.html`
- `external/wpt/css/css-position/position-absolute-in-inline-dynamic.html`
- `external/wpt/css/css-position/position-fixed-video-controls-print.html`
- `external/wpt/css/css-position/position-relative-006.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008b.html`
- `external/wpt/css/css-position/position-fixed-root-element-flex.html`
- `external/wpt/css/css-position/position-relative-table-td-top.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-parent.html`
- `external/wpt/css/css-position/position-relative-table-tr-top.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed.html`
- `external/wpt/css/css-position/position-fixed-at-bottom-right-on-viewport.html`
- `external/wpt/css/css-position/position-absolute-in-inline-001.html`
- `external/wpt/css/css-position/position-change-after-display-change.html`
- `external/wpt/css/css-position/position-relative-table-tr-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-table-thead-top.html`
- `external/wpt/css/css-position/backdrop-ua-style.html`
- `external/wpt/css/css-position/position-relative-013.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-flex.html`
- `external/wpt/css/css-position/position-relative-001.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-fit-content.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-005.html`
- `external/wpt/css/css-position/backdrop-tree-abiding-slotted.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-button.html`
- `external/wpt/css/css-position/backdrop-inherit-computed.html`
- `external/wpt/css/css-position/position-absolute-dynamic-list-marker.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-010.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-009.html`
- `external/wpt/css/css-position/position-absolute-percentage-height.html`
- `external/wpt/css/css-position/nested-positions-crash.html`
- `external/wpt/css/css-position/position-absolute-in-inline-010.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007a.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-001.sub.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-001.html`
- `external/wpt/css/css-position/position-relative-005.html`
- `external/wpt/css/css-position/position-absolute-replaced-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-006.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-002.html`
- `external/wpt/css/css-position/position-fixed-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007b.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-008.html`
- `external/wpt/css/css-position/absolute-pos-box-inside-fixed-pos-box-with-changing-height.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-012.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-table-cell.html`
- `external/wpt/css/css-position/position-absolute-with-negative-sized-imcb.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-formatting-context.html`
- `external/wpt/css/css-position/position-relative-table-tr-left.html`
- `external/wpt/css/css-position/position-relative-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-005.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-005.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed-z-order.html`
- `external/wpt/css/css-position/position-relative-table-tr-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic-002.html`
- `external/wpt/css/css-position/position-absolute-multicol-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-004.html`
- `external/wpt/css/css-position/position-absolute-root-element-dynamic-height.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left.html`
- `external/wpt/css/css-position/position-absolute-in-inline-012.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008a.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-003.html`
- `external/wpt/css/css-position/position-relative-table-caption.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-input.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-004.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-002.html`
- `external/wpt/css/css-position/position-absolute-margin-auto-001.html`
- `external/wpt/css/css-position/position-relative-010.html`
- `external/wpt/css/css-position/invalidate-opacity-negative-z-index.html`
- `external/wpt/css/css-position/position-absolute-padding-percentage.html`
- `external/wpt/css/css-position/z-index-blend-will-change-overlapping-layers.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-002.html`
- `external/wpt/css/css-position/fixed-z-index-blend.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left.html`
- `external/wpt/css/css-position/position-absolute-center-006.html`
- `external/wpt/css/css-position/nested-inline-abspos-child-with-siblings.html`
- `external/wpt/css/css-position/position-relative-dynamic-percentage-inset-auto-height.html`
- `external/wpt/css/css-position/position-relative-root-percentage-top.html`
- `external/wpt/css/css-position/position-relative-table-td-left.html`
- `external/wpt/css/css-position/position-absolute-root-element-flex.html`
- `external/wpt/css/css-position/position-absolute-under-non-containing-stacking-context.html`
- `external/wpt/css/css-position/block-axis-constraint-changes-for-out-of-flow-box.html`
- `external/wpt/css/css-position/position-absolute-abspos-table-dynamic.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-003.html`
- `external/wpt/css/css-position/position-absolute-replaced-minmax.html`
- `external/wpt/css/css-position/position-absolute-fieldset.html`
- `external/wpt/css/css-position/backdrop-inherit-rendered.html`
- `external/wpt/css/css-position/position-relative-009.html`
- `external/wpt/css/css-position/position-change.html`
- `external/wpt/css/css-position/position-change-in-nested-containing-blocks.html`
- `external/wpt/css/css-position/position-relative-007.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-inline.html`
- `external/wpt/css/css-position/position-relative-016.html`
- `external/wpt/css/css-position/position-relative-004.html`
- `external/wpt/css/css-position/position-relative-008.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-003.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-013.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left-absolute-child.html`
- `external/wpt/css/css-position/position-fixed-scroll-overlap.html`
- `external/wpt/css/css-position/nested-inline-abspos-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-004.html`
- `external/wpt/css/css-position/position-absolute-center-007.html`
- `external/wpt/css/css-position/position-fixed-dynamic-transformed-sibling.html`
- `external/wpt/css/css-position/position-absolute-in-inline-011.html`
- `external/wpt/css/css-position/containing-block-change-button.html`
- `external/wpt/css/css-position/position-relative-table-thead-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-center-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-011.html`
- `external/wpt/css/css-position/position-absolute-fit-content-auto-margin.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-009.html`
- `external/wpt/css/css-position/position-relative-table-thead-left.html`
- `external/wpt/css/css-position/position-absolute-large-negative-inset.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-viewport.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-003.html`
- `external/wpt/css/css-position/position-change-after-width-change.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-other.html`
- `external/wpt/css/css-position/change-insets-inside-strict-containment-nested.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top.html`
- `external/wpt/css/css-position/position-relative-empty-inline.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic.html`
- `external/wpt/css/css-position/replaced-object-backdrop.html`
- `external/wpt/css/css-position/position-relative-012.html`
- `external/wpt/css/css-position/position-absolute-dynamic-margin-auto-001.html`
- `external/wpt/css/css-position/position-fixed-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-relative-014.html`
- `external/wpt/css/css-position/box-insets-top-right-bottom-left.html`
- `external/wpt/css/css-position/position-fixed-overflow-print.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/editing/focus/focus-management/focusing-disconnected-noop.html`
- `external/wpt/html/editing/focus/focus-management/focused-area-removal.html`
- `external/wpt/html/editing/focus/focus-management/focus-blur.html`
- `external/wpt/html/editing/focus/focus-management/focus-on-all-elements.html`
- `external/wpt/html/editing/focus/focus-management/active-element.html`
- `external/wpt/html/editing/focus/focus-management/focusing-focused-noop.html`
- `external/wpt/html/editing/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-event.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-parsing.html`
- `wpt_internal/visibility-visually-hidden/edge-cases.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`

</details>

## Regressions

**Passed**: 612 tests ran as expected (603 passed, 9 didn't); 2 more passed that Chromium expects to fail.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-17 01:38 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 2.6 minutes.

614 tests: 603 passed, 2 unexpected pass, 9 expected failures.

### Didn't pass or didn't run

- `external/wpt/accname/name/comp_name_from_content.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 1 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] heading name from content with text-transform:full-size-kana
    assert_equals: &lt;h3 lang=&quot;ja&quot; data-expectedlabel=&quot;びょういんのかんじゃサービス&quot; data-testname=&quot;heading name from content with text-transform:full-size-kana&quot; class=&quot;ex&quot; style=&quot;text-transform:full-size-kana;&quot;&gt;びょういんのかんじゃサービス&lt;/h3&gt; expected &quot;びょういんのかんじゃサービス&quot; but got &quot;びよういんのかんじやサービス&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/accname/name/comp_content_visibility.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Label: HTML heading element under content-visibility auto condition
    assert_equals: &lt;h2 class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;heading&quot; data-testname=&quot;HTML heading element under content-visibility auto condition&quot;&gt;test heading&lt;/h2&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test heading&quot;
  [FAIL] Label: HTML button element under content-visibility auto condition
    assert_equals: &lt;button class=&quot;ex ex-label-only ex-role-only&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;button&quot; data-testname=&quot;HTML button element under content-visibility auto condition&quot;&gt;test button&lt;/button&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test button&quot;
  [FAIL] Label: HTML link element under content-visibility auto condition
    assert_equals: &lt;a class=&quot;ex ex-label-only ex-role-only&quot; href=&quot;#&quot; data-expectedlabel=&quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; data-expectedrole=&quot;link&quot; data-testname=&quot;HTML link element under content-visibility auto condition&quot;&gt;test link&lt;/a&gt; expected &quot;SPEC_AMBIGUOUS_LOG_VALUE&quot; but got &quot;test link&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-rendering.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007BFC0210D938 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004E2402103D58 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-text-line-height-quirks.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] A short line-height on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 60 but got 4
  [FAIL] A small font on a display: contents element does not remove the line height of the parent box
    assert_equals: expected 40 but got 8
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/display-contents-svg-tspan-text-fill.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00004E2402103608 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-display/display-contents-inline-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000040C40210ADC0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 3967 +/- 0.5 but got 4027
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 4267 +/- 0.5 but got 4327
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 4567 +/- 0.5 but got 4627
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-writing-modes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; left: 0&#39;
    assert_approx_equals: bottom edge expected 1567 +/- 0.5 but got 1627
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 1867 +/- 0.5 but got 1927
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 2167 +/- 0.5 but got 2227
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 6367 +/- 0.5 but got 6427
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 6667 +/- 0.5 but got 6727
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 6967 +/- 0.5 but got 7027
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-display/invisibility/visibility-collapse-invalidation-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007A8C021070E8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/out-of-flow-in-inline-content-intrinsic-size-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000100C02110430 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>603 passed</summary>

- `external/wpt/accname/name/comp_text_node.html`
- `external/wpt/accname/name/comp_tooltip.tentative.html`
- `external/wpt/accname/name/shadowdom/basic.html`
- `external/wpt/accname/name/shadowdom/slot.html`
- `external/wpt/accname/name/comp_label.html`
- `external/wpt/accname/name/comp_name_from_heading.tentative.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_multi_instance.html`
- `external/wpt/accname/name/comp_labelledby_hidden_nodes.html`
- `external/wpt/accname/name/comp_name_from_pseudo_content_marker.tentative.html`
- `external/wpt/accname/name/comp_tooltip.html`
- `external/wpt/accname/name/comp_host_language_label.tentative.html`
- `external/wpt/accname/name/comp_labeledby_non_standard.html`
- `external/wpt/accname/name/comp_host_language_label.html`
- `external/wpt/accname/name/comp_hidden_not_referenced.html`
- `external/wpt/accname/name/comp_name_from_content_display_contents.html`
- `external/wpt/accname/name/comp_labelledby.html`
- `external/wpt/accname/name/comp_embedded_control.html`
- `external/wpt/accname/name/comp_name_from_content_alt_counter_invalidation.html`
- `external/wpt/accname/basic.html`
- `external/wpt/accname/aria-owns.html`
- `external/wpt/css/css-display/display-contents-fieldset-002.html`
- `external/wpt/css/css-display/display-contents-table-002.html`
- `external/wpt/css/css-display/focus/display-contents-focus.html`
- `external/wpt/css/css-display/parsing/display-invalid.html`
- `external/wpt/css/css-display/parsing/display-computed.html`
- `external/wpt/css/css-display/parsing/tentative/display-valid.html`
- `external/wpt/css/css-display/parsing/tentative/display-computed.html`
- `external/wpt/css/css-display/parsing/display-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-inheritance.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-none-computation.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-valid.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-computed.html`
- `external/wpt/css/css-display/display-visibility/tentative/display-visibility-invalid.html`
- `external/wpt/css/css-display/animations/display-interpolation.html`
- `external/wpt/css/css-display/animations/display-interpolation-none.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-first-letter-001.html`
- `external/wpt/css/css-display/accessibility/display-contents-widget-container-roles.html`
- `external/wpt/css/css-display/accessibility/display-contents-role-and-label.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-none.html`
- `external/wpt/css/css-display/display-contents-shadow-dom-1.html`
- `external/wpt/css/css-display/reading-flow/reading-order-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-order-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-order-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-valid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-invalid.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-valid.tentative.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-computed.html`
- `external/wpt/css/css-display/reading-flow/reading-flow-grid-lanes-computed.tentative.html`
- `external/wpt/css/css-display/display-contents-dynamic-before-after-001.html`
- `external/wpt/css/css-display/select-4-option-optgroup-display-none.html`
- `external/wpt/css/css-display/display-list-item-height-after-dom-change.html`
- `external/wpt/css/css-display/display-contents-slot-attach-whitespace.html`
- `external/wpt/css/css-display/empty-text-baseline-002.html`
- `external/wpt/css/css-display/textarea-display.html`
- `external/wpt/css/css-display/display-contents-inline-flex-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-parent-style.html`
- `external/wpt/css/css-display/display-contents-root-background.html`
- `external/wpt/css/css-display/display-none-inline-img.html`
- `external/wpt/css/css-display/display-math-on-non-mathml-elements.html`
- `external/wpt/css/css-display/order-dynamic.html`
- `external/wpt/css/css-display/display-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-svg-switch-child.html`
- `external/wpt/css/css-display/display-flow-root-dynamic.html`
- `external/wpt/css/css-display/display-contents-float-001.html`
- `external/wpt/css/css-display/display-inline-dynamic-001.html`
- `external/wpt/css/css-display/display-flow-root-002.html`
- `external/wpt/css/css-display/display-contents-before-after-003.html`
- `external/wpt/css/css-display/display-with-float-dynamic.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-inline.html`
- `external/wpt/css/css-display/display-contents-button.html`
- `external/wpt/css/css-display/display-contents-block-002.html`
- `external/wpt/css/css-display/display-contents-first-letter-002.html`
- `external/wpt/css/css-display/display-contents-td-001.html`
- `external/wpt/css/css-display/display-contents-fieldset-nested-legend.html`
- `external/wpt/css/css-display/display-contents-dynamic-multicol-001-none.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-none.html`
- `external/wpt/css/css-display/display-contents-fieldset.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-inline.html`
- `external/wpt/css/css-display/display-change-object-iframe.html`
- `external/wpt/css/css-display/display-first-line-002.html`
- `external/wpt/css/css-display/display-contents-oof-001.html`
- `external/wpt/css/css-display/inheritance.html`
- `external/wpt/css/css-display/display-contents-text-only-content-properties.html`
- `external/wpt/css/css-display/display-contents-text-inherit.html`
- `external/wpt/css/css-display/display-contents-svg-pseudo-crash.html`
- `external/wpt/css/css-display/display-contents-svg-elements.html`
- `external/wpt/css/css-display/display-contents-replaced-content.html`
- `external/wpt/css/css-display/display-contents-shadow-host-whitespace.html`
- `external/wpt/css/css-display/display-contents-sharing-001.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-text-inserted.html`
- `external/wpt/css/css-display/display-contents-dynamic-fieldset-legend-001.html`
- `external/wpt/css/css-display/display-contents-before-after-001.html`
- `external/wpt/css/css-display/display-contents-pseudo-click-target.html`
- `external/wpt/css/css-display/display-on-svg-text-content-element.html`
- `external/wpt/css/css-display/display-contents-alignment-002.html`
- `external/wpt/css/css-display/display-contents-before-after-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-none.html`
- `external/wpt/css/css-display/display-contents-oof-002.html`
- `external/wpt/css/css-display/display-contents-first-line-002.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-removed.html`
- `external/wpt/css/css-display/display-contents-list-001.html`
- `external/wpt/css/css-display/display-contents-svg-anchor-child.html`
- `external/wpt/css/css-display/display-with-float.html`
- `external/wpt/css/css-display/display-contents-tr-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-none.html`
- `external/wpt/css/css-display/display-contents-table-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-display-changed.html`
- `external/wpt/css/css-display/display-contents-first-letter-001.html`
- `external/wpt/css/css-display/display-contents-line-height.html`
- `external/wpt/css/css-display/display-contents-state-change-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-001-none.html`
- `external/wpt/css/css-display/empty-text-baseline-001.html`
- `external/wpt/css/css-display/display-contents-blockify-dynamic.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-inline.html`
- `external/wpt/css/css-display/display-contents-details.html`
- `external/wpt/css/css-display/display-contents-computed-style.html`
- `external/wpt/css/css-display/display-contents-table-003.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-002-inline.html`
- `external/wpt/css/css-display/display-contents-whitespace-inside-inline.html`
- `external/wpt/css/css-display/display-first-line-001.html`
- `external/wpt/css/css-display/display-contents-before-oof-float-recalc-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-002-inline.html`
- `external/wpt/css/css-display/display-contents-multicol-001.html`
- `external/wpt/css/css-display/display-contents-flex-003.html`
- `external/wpt/css/css-display/display-contents-unusual-html-elements-none.html`
- `external/wpt/css/css-display/display-contents-block-001.html`
- `external/wpt/css/css-display/display-inline-on-block-container.html`
- `external/wpt/css/css-display/display-table-cell-dynamic-replaced.html`
- `external/wpt/css/css-display/display-contents-dynamic-flex-003-inline.html`
- `external/wpt/css/css-display/display-contents-slot-reassignment.html`
- `external/wpt/css/css-display/display-contents-first-line-001.html`
- `external/wpt/css/css-display/display-contents-dynamic-inline-flex-001-inline.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-baseline-shift.html`
- `external/wpt/css/css-display/display-flow-root-list-item-001.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-002.html`
- `external/wpt/css/css-display/display-contents-flex-001.html`
- `external/wpt/css/css-display/display-contents-focusable-001.html`
- `external/wpt/css/css-display/display-contents-alignment-001.html`
- `external/wpt/css/css-display/display-initial.html`
- `external/wpt/css/css-display/display-contents-suppression-dynamic-001.html`
- `external/wpt/css/css-display/display-table-cell-on-button.html`
- `external/wpt/css/css-display/display-contents-svg-tspan-child-character-positions.html`
- `external/wpt/css/css-display/display-contents-dynamic-pseudo-insertion-001.html`
- `external/wpt/css/css-display/table-display-on-fieldset.html`
- `external/wpt/css/css-display/display-flow-root-001.html`
- `external/wpt/css/css-display/display-contents-text-only-001.html`
- `external/wpt/css/css-display/display-contents-001-crash.html`
- `external/wpt/css/css-display/display-contents-dynamic-list-001-none.html`
- `external/wpt/css/css-display/display-contents-flex-002.html`
- `external/wpt/css/css-display/display-contents-dynamic-table-001-none.html`
- `external/wpt/css/css-display/display-contents-dynamic-generated-content-fieldset-001.html`
- `external/wpt/css/css-display/display-math-on-pseudo-elements-001.html`
- `external/wpt/css/css-display/display-contents-parsing-001.html`
- `external/wpt/css/css-display/display-change-iframe.html`
- `external/wpt/css/css-display/display-contents-details-001.html`
- `external/wpt/css/css-display/display-none-root-hit-test-crash.html`
- `external/wpt/css/css-display/display-contents-inline-001.html`
- `external/wpt/css/css-display/display-contents-text-inherit-002.html`
- `external/wpt/css/css-position/animations/left-composition.html`
- `external/wpt/css/css-position/animations/left-interpolation.html`
- `external/wpt/css/css-position/animations/right-interpolation.html`
- `external/wpt/css/css-position/animations/position-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-composition.html`
- `external/wpt/css/css-position/animations/top-interpolation.html`
- `external/wpt/css/css-position/animations/right-composition.html`
- `external/wpt/css/css-position/animations/top-composition.html`
- `external/wpt/css/css-position/animations/bottom-interpolation.html`
- `external/wpt/css/css-position/position-absolute-dynamic-margin-auto-001.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/backdrop-tree-abiding-slotted.html`
- `external/wpt/css/css-position/overlay/animation/overlay-interpolation.html`
- `external/wpt/css/css-position/overlay/overlay-transition-dialog.html`
- `external/wpt/css/css-position/overlay/overlay-valid.html`
- `external/wpt/css/css-position/overlay/overlay-transition-out-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-button-appearance.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal-in-svg-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-property.html`
- `external/wpt/css/css-position/overlay/overlay-transition-in-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-invalid.html`
- `external/wpt/css/css-position/overlay/backdrop-outside-top-layer.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop-entry.html`
- `external/wpt/css/css-position/overlay/overlay-popover-backdrop-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-finished.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal.html`
- `external/wpt/css/css-position/overlay/overlay-computed.html`
- `external/wpt/css/css-position/overlay/overlay-transition.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop.html`
- `external/wpt/css/css-position/overlay/overlay-user-agent-rules.html`
- `external/wpt/css/css-position/parsing/bottom-computed.html`
- `external/wpt/css/css-position/parsing/left-valid.html`
- `external/wpt/css/css-position/parsing/z-index-valid.html`
- `external/wpt/css/css-position/parsing/position-valid.html`
- `external/wpt/css/css-position/parsing/position-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-valid.html`
- `external/wpt/css/css-position/parsing/right-valid.html`
- `external/wpt/css/css-position/parsing/right-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-invalid.html`
- `external/wpt/css/css-position/parsing/top-valid.html`
- `external/wpt/css/css-position/parsing/top-invalid.html`
- `external/wpt/css/css-position/parsing/position-computed.html`
- `external/wpt/css/css-position/parsing/z-index-invalid.html`
- `external/wpt/css/css-position/parsing/z-index-computed.html`
- `external/wpt/css/css-position/parsing/top-computed.html`
- `external/wpt/css/css-position/parsing/left-computed.html`
- `external/wpt/css/css-position/parsing/left-invalid.html`
- `external/wpt/css/css-position/parsing/right-computed.html`
- `external/wpt/css/css-position/parsing/inset-invalid.html`
- `external/wpt/css/css-position/parsing/inset-computed.html`
- `external/wpt/css/css-position/parsing/inset-valid.html`
- `external/wpt/css/css-position/parsing/z-index-positioned-computed.html`
- `external/wpt/css/css-position/nested-positions-crash.html`
- `external/wpt/css/css-position/position-relative-table-caption.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-001.sub.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-002.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-005.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-006.html`
- `external/wpt/css/css-position/position-fixed-root-element-grid.html`
- `external/wpt/css/css-position/position-relative-006.html`
- `external/wpt/css/css-position/position-absolute-in-inline-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-reposition.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-grid.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrollIntoView.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-007.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-used-values.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor.html`
- `external/wpt/css/css-position/sticky/position-sticky-horizontal-rtl-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-inline.html`
- `external/wpt/css/css-position/sticky/sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fractional-offset.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic-axis-change-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-change-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-get-bounding-client-rect.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-rtl.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-flexbox.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-clip-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-and-right-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-input-box-gets-focused-after-scroll.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-padding.html`
- `external/wpt/css/css-position/sticky/position-sticky-writing-modes.html`
- `external/wpt/css/css-position/sticky/position-sticky-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-execcommand-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-root-scroller.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tfoot-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms-translate.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-offset-clamp-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-inflow-position.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-on-minimum-scale.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-overflow.html`
- `external/wpt/css/css-position/sticky/position-sticky-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-in-fixed-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-001-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-subpixel-zoom.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top-2.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-thead-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-pixel-rounding.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-child-multicolumn.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-nested.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-parts.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-rendering.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-thead-th.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-basic.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-iframe.html`
- `external/wpt/css/css-position/sticky/position-sticky-parsing.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-006.html`
- `external/wpt/css/css-position/sticky/sticky-after-input.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-with-clip-and-abspos.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-details-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-hidden.html`
- `external/wpt/css/css-position/sticky/position-sticky-hyperlink.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-column-reverse-flex.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-top-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-contained-by-display-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-top.html`
- `external/wpt/css/css-position/position-absolute-fieldset.html`
- `external/wpt/css/css-position/position-absolute-padding-percentage.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-005.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-viewport.html`
- `external/wpt/css/css-position/position-static-001.html`
- `external/wpt/css/css-position/position-relative-002.html`
- `external/wpt/css/css-position/position-change.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-001.html`
- `external/wpt/css/css-position/position-relative-016.html`
- `external/wpt/css/css-position/backdrop-inherit-computed.html`
- `external/wpt/css/css-position/backdrop-ua-style.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-001.html`
- `external/wpt/css/css-position/containing-block-change-scrollframe.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-012.html`
- `external/wpt/css/css-position/position-fixed-root-element-flex.html`
- `external/wpt/css/css-position/change-insets-inside-strict-containment-nested.html`
- `external/wpt/css/css-position/position-change-after-display-change.html`
- `external/wpt/css/css-position/position-fixed-dynamic-transformed-sibling.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-003.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-2.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-3.html`
- `external/wpt/css/css-position/crashtests/dynamic-change-inset-svg-text-subtree.html`
- `external/wpt/css/css-position/crashtests/content-visibility-abspos-continuations-crash.html`
- `external/wpt/css/css-position/crashtests/scroll-tree-parent-construction.html`
- `external/wpt/css/css-position/crashtests/dynamic-fixed-in-nested-absolutes-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-delete-continuations-001.html`
- `external/wpt/css/css-position/crashtests/sticky-in-transform-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/position-absolute-crash-014.html`
- `external/wpt/css/css-position/crashtests/sticky-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-001.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-remove-crash.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-adopt-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-002.html`
- `external/wpt/css/css-position/crashtests/abspos-move-removes-scrollbar.html`
- `external/wpt/css/css-position/crashtests/top-layer-dialog-crash.html`
- `external/wpt/css/css-position/crashtests/nested-scroll-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-crash.html`
- `external/wpt/css/css-position/position-change-after-width-change.html`
- `external/wpt/css/css-position/position-relative-table-td-left.html`
- `external/wpt/css/css-position/position-relative-table-thead-left.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007a.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008b.html`
- `external/wpt/css/css-position/position-relative-009.html`
- `external/wpt/css/css-position/z-index-blend-will-change-overlapping-layers.html`
- `external/wpt/css/css-position/position-fixed-dynamic-containing-block.html`
- `external/wpt/css/css-position/block-axis-constraint-changes-for-out-of-flow-box.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-001.html`
- `external/wpt/css/css-position/position-relative-table-thead-top.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-margin-top.html`
- `external/wpt/css/css-position/position-relative-015.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-001.html`
- `external/wpt/css/css-position/position-absolute-center-006.html`
- `external/wpt/css/css-position/nested-inline-abspos-child.html`
- `external/wpt/css/css-position/position-absolute-center-007.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-012.html`
- `external/wpt/css/css-position/position-change-in-nested-containing-blocks.html`
- `external/wpt/css/css-position/invalidate-opacity-negative-z-index.html`
- `external/wpt/css/css-position/position-relative-table-tr-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-replaced-with-display-table.html`
- `external/wpt/css/css-position/position-absolute-in-inline-002.html`
- `external/wpt/css/css-position/position-relative-004.html`
- `external/wpt/css/css-position/position-absolute-in-inline-011.html`
- `external/wpt/css/css-position/box-insets-top-right-bottom-left.html`
- `external/wpt/css/css-position/position-absolute-fit-content-auto-margin.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-other.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left.html`
- `external/wpt/css/css-position/position-absolute-multicol-001.html`
- `external/wpt/css/css-position/position-fixed-at-bottom-right-on-viewport.html`
- `external/wpt/css/css-position/position-absolute-center-001.html`
- `external/wpt/css/css-position/position-relative-table-tr-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-012.html`
- `external/wpt/css/css-position/position-absolute-replaced-no-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-absolute-in-inline-006.html`
- `external/wpt/css/css-position/position-absolute-in-inline-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-004.html`
- `external/wpt/css/css-position/backdrop-inherit-rendered.html`
- `external/wpt/css/css-position/position-relative-007.html`
- `external/wpt/css/css-position/position-absolute-large-negative-inset.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-007.html`
- `external/wpt/css/css-position/position-absolute-replaced-minmax.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-flex.html`
- `external/wpt/css/css-position/position-absolute-table-001.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed-z-order.html`
- `external/wpt/css/css-position/position-relative-005.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-013.html`
- `external/wpt/css/css-position/position-absolute-root-element-flex.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-002.sub.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-inline.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-001.html`
- `external/wpt/css/css-position/sticky-dialog.html`
- `external/wpt/css/css-position/position-absolute-abspos-table-dynamic.html`
- `external/wpt/css/css-position/absolute-pos-box-inside-fixed-pos-box-with-changing-height.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-008.html`
- `external/wpt/css/css-position/position-relative-013.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-table-cell.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-009.html`
- `external/wpt/css/css-position/fixed-z-index-blend.html`
- `external/wpt/css/css-position/position-relative-root-percentage-top.html`
- `external/wpt/css/css-position/position-absolute-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-in-inline-010.html`
- `external/wpt/css/css-position/position-relative-table-tr-left.html`
- `external/wpt/css/css-position/position-absolute-fit-content.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-003.html`
- `external/wpt/css/css-position/nested-inline-abspos-child-with-siblings.html`
- `external/wpt/css/css-position/position-absolute-dynamic-list-marker.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-001.html`
- `external/wpt/css/css-position/position-fixed-scroll-overlap.html`
- `external/wpt/css/css-position/position-absolute-under-non-containing-stacking-context.html`
- `external/wpt/css/css-position/position-relative-empty-inline.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left.html`
- `external/wpt/css/css-position/position-relative-010.html`
- `external/wpt/css/css-position/replaced-object-backdrop.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-formatting-context.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-006.html`
- `external/wpt/css/css-position/position-relative-table-thead-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-004.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-007.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-with-negative-sized-imcb.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-004.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007b.html`
- `external/wpt/css/css-position/position-relative-011.html`
- `external/wpt/css/css-position/inheritance.html`
- `external/wpt/css/css-position/position-relative-table-tr-left-absolute-child.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top.html`
- `external/wpt/css/css-position/position-absolute-root-element-dynamic-height.html`
- `external/wpt/css/css-position/position-absolute-in-inline-005.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-011.html`
- `external/wpt/css/css-position/position-absolute-percentage-height.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-009.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-zero.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-parent.html`
- `external/wpt/css/css-position/position-fixed-overflow-print.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-button.html`
- `external/wpt/css/css-position/position-relative-table-td-top.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-002.html`
- `external/wpt/css/css-position/position-relative-008.html`
- `external/wpt/css/css-position/position-absolute-center-002.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-002.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed.html`
- `external/wpt/css/css-position/position-absolute-in-inline-dynamic.html`
- `external/wpt/css/css-position/position-absolute-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-001.html`
- `external/wpt/css/css-position/position-relative-001.html`
- `external/wpt/css/css-position/containing-block-change-button.html`
- `external/wpt/css/css-position/position-absolute-center-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-010.html`
- `external/wpt/css/css-position/position-relative-table-thead-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008a.html`
- `external/wpt/css/css-position/position-absolute-replaced-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-relative-dynamic-percentage-inset-auto-height.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top.html`
- `external/wpt/css/css-position/position-absolute-center-004.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-input.html`
- `external/wpt/css/css-position/position-relative-014.html`
- `external/wpt/css/css-position/position-relative-003.html`
- `external/wpt/css/css-position/position-fixed-video-controls-print.html`
- `external/wpt/css/css-position/position-sticky-dynamic-ancestor-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-auto-overflow.html`
- `external/wpt/css/css-position/position-absolute-in-inline-003.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-002.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-004.html`
- `external/wpt/html/editing/focus/sequential-focus-navigation-and-the-tabindex-attribute/focus-tabindex-event.html`
- `external/wpt/html/editing/focus/focus-management/focusing-disconnected-noop.html`
- `external/wpt/html/editing/focus/focus-management/focus-blur.html`
- `external/wpt/html/editing/focus/focus-management/focusing-focused-noop.html`
- `external/wpt/html/editing/focus/focus-management/focused-area-removal.html`
- `external/wpt/html/editing/focus/focus-management/focus-on-all-elements.html`
- `external/wpt/html/editing/focus/focus-management/active-element.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/multiple-text-nodes.window.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-domnoderemoved-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter-first-letter-marker-multicol.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-line&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-whitespace-pre-line.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/dynamic-getter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=normal&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-optgroup-document-child-crash.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/outertext-setter.html`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap&contenteditable=true`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre-wrap`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=plaintext-only`
- `external/wpt/html/dom/elements/the-innertext-and-outertext-properties/innertext-with-white-spaces.html?white-space=pre&contenteditable=true`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parsing beyond one keyword in the existing keyword table, gated on the runtime feature.
- No new allocations, pointers, IPC or cross-origin behavior.
- The style adjuster reads the parent's computed visibility and may set position to absolute and visibility to visually-hidden on the style being built, the same kinds of adjustment it already makes for the top layer.
- Paint and hit testing already skip any box whose visibility isn't visible.
- Focus, accessibility, innerText and the text iterator treat the new value like visible through one helper, ComputedStyle::IsVisibleOrVisuallyHidden().
- Scrollable overflow skips visually hidden boxes.
- No script runs during style or layout.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `edge-cases.html`: The 50px box in "the max-content inline size of a root, and when it doesn't apply" has position: relative.
  - Why: The root is absolutely positioned. Without a positioned ancestor its containing block was the whole page, where the text fits on one line, so the test's narrow box had no effect on the last check.
  - Spec: #layout: "If its inline size computes to auto and its inline insets are both auto, its used inline size is its max-content size…" With an inset set, the usual fit-content size applies, within the containing block.
- `edge-cases.html`: "unusual elements lay out without crashing" expects a visually hidden td to have position: static, not absolute.
  - Why: A table cell is a structural root, so it is not taken out of its row. Another subtest in the same file already checks this for th.
  - Spec: #layout: "For a structural root: Its position and display are not changed, and it keeps its place in the table or ruby structure."
- `visibility-visually-hidden-accessibility.html`: "under an ancestor with visibility: force-hidden, visually hidden content is invisible" uses assert_implements_optional, so a browser without force-hidden gets PRECONDITION_FAILED, not FAIL.
  - Why: force-hidden is a value from CSS Display Level 4 that Chromium doesn't have. This proposal doesn't add it. In a browser that has it, the subtest checks the same as before.
  - Spec: #visually-hidden-boxes: "If an ancestor of a visually hidden root has visibility: force-hidden, its boxes are invisible, not visually hidden." The value itself is defined in css-display-4.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
