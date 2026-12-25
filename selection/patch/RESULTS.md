# Selection behavior patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

156/170 proposal tests; web_tests: 20 tests ran as expected, 7 didn't: New failures: wpt_internal/selection/selection-skip-keyboard.html, wpt_internal/selection/selection-skip-pointer-ends.html, wpt_internal/selection/edge-cases.html, wpt_internal/selection/selection-unaffected.html, wpt_internal/selection/selection-clipboard.https.html, wpt_internal/selection/selection-atomic-typing.html, wpt_internal/selection/selection-atomic-geometry.html

Ran 2026-12-25 03:53 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 6.8 minutes.

54 tests: 40 passed, 1 skipped, 13 failed.

#### Didn't pass or didn't run

- `selection/tests/selection-atomic-geometry.html`: **failed** (14/15 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  atomic adds nothing to user-select: all
  assert_equals: a drag to 30% of an element with user-select: all: atomic adds nothing to it (#user-select) expected &quot;Key 4417&quot; but got &quot;Key &quot;</pre>

  </details>
- `selection/tests/selection-atomic-typing.html`: **failed** (4/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  in an editing host, typing over a selection that script ended inside a unit removes the whole unit
  assert_equals: typing over &quot;@Dana Ruiz&quot;: the whole of each unit that the range holds part of is removed, because the whole unit is what is highlighted (#atomic-editing) expected &quot;To x, and @Sam Okafor, bye&quot; but got &quot;To @x Ruiz, and @Sam Okafor, bye&quot;</pre>

  </details>
- `selection/tests/selection-clipboard.https.html`: **failed** (1/10 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  copying over skipped elements leaves them out of the text and the HTML
  assert_equals: text/html is made from the selected content too: &quot;in every format&quot; (#holds, &quot;Copying and dragging&quot;) expected &quot;The bridge opened in 1932. It was rebuilt in 1987.&quot; but got &quot;The bridge opened in 1932.Photo: R. Okafor.Get stories. Sign upIt was rebuilt in 1987.&quot;
  FAIL  copying code leaves out skipped line numbers and prompts
  assert_false: the HTML has no numbers or prompts either (#holds): npm install 2$ npm test expected false got true
  FAIL  copying a selection that script ended inside a unit copies the whole unit
  assert_equals: text/html has the whole unit too (#holds, &quot;in every format&quot;) expected &quot;Order 4417-XK-0093&quot; but got &quot;Order 44&quot;
  FAIL  copying leaves out a skipped button in a unit and a skipped image
  assert_equals: text/html has neither the button nor the image (#holds) expected 0 but got 2
  FAIL  copying a selection that starts in a skipped element copies its content
  assert_equals: the same as HTML (#holds) expected &quot;note two three&quot; but got &quot;note two another three&quot;
  FAIL  cutting in an editing host puts the whole unit, and content with selection: skip, on the clipboard
  assert_equals: the same as HTML (#holds) expected &quot;4417-XK and note end&quot; but got &quot;17-XK and note end&quot;
  FAIL  copying over a shadow tree leaves out a skipped element in it
  assert_false: the same as HTML (#holds) expected false got true
  FAIL  dragging the selection carries the selected content, as text and as HTML
  assert_equals: the same as HTML (#holds) expected &quot;Drag this text and 4417-XK&quot; but got &quot;Drag this left out text and 44&quot;
  FAIL  copying leaves out skipped form controls
  assert_equals: the HTML has none of their text (#skip, #holds) expected &quot;one two&quot; but got &quot;one Sign up choice two&quot;</pre>

  </details>
- `selection/tests/selection-skip-keyboard.html`: **failed** (4/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  extending by word moves over a skipped element in one step, in either direction
  assert_equals: by word forwards: as if the element weren&#39;t rendered, one press takes what comes after it (#skip) expected &quot;one five&quot; but got &quot;one&quot;</pre>

  </details>
- `selection/tests/selection-skip-pointer-ends.html`: **failed** (12/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a double-click selects a word, or the skipped element that touches it, but never both
  assert_equals: a double-click on a word that touches a skipped element selects only the word: there is a word boundary at the element&#39;s edge (#skip, &quot;Clicks&quot;) expected &quot;word&quot; but got &quot;wordhere &quot;</pre>

  </details>
- `selection/tests/selection-unaffected.html`: **failed** (5/6 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  controls in an element with selection: skip are focused and clicked as usual
  assert_equals: Shift+Tab moves the focus back into an element with selection: skip (#property) expected Element node &lt;button id=&quot;button&quot;&gt;Sign up&lt;/button&gt; but got Element node &lt;body&gt;&lt;div&gt;&lt;div style=&quot;selection: skip&quot;&gt;&lt;h3 id=&quot;h&quot;&gt;Headin...</pre>

  </details>
- `wpt_internal/selection/selection-skip-keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] extending by word moves over a skipped element in one step, in either direction
    assert_equals: by word forwards: as if the element weren&#39;t rendered, one press takes what comes after it (#skip) expected &quot;one five&quot; but got &quot;one&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-skip-pointer-ends.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a selection can start with a click in a skipped element
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] extending a selection with Shift and a click in a skipped element puts the focus at its edge
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a double-click selects a word, or the skipped element that touches it, but never both
    assert_equals: a double-click on a word that touches a skipped element selects only the word: there is a word boundary at the element&#39;s edge (#skip, &quot;Clicks&quot;) expected &quot;word&quot; but got &quot;wordhere &quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] extending by character goes past a skipped element as if it weren&#39;t rendered
    assert_equals: one step goes past the skipped element and takes the next character expected &quot;abc&quot; but got &quot;ab&quot;
  [FAIL] text inserted at the edges of a unit with no text beside it goes outside the unit
    assert_equals: and not in it, though no text was beside it expected &quot;@A&quot; but got &quot;y@A&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-unaffected.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] controls in an element with selection: atomic are focused and clicked as usual
    assert_not_equals: the Tab key moves the focus on got disallowed value Element node &lt;button id=&quot;button&quot;&gt;Sign up&lt;/button&gt;
  [FAIL] controls in an element with selection: skip are focused and clicked as usual
    assert_not_equals: the Tab key moves the focus on got disallowed value Element node &lt;button id=&quot;button&quot;&gt;Sign up&lt;/button&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-clipboard.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] copying over skipped elements leaves them out of the text and the HTML
    assert_equals: text/html is made from the selected content too: &quot;in every format&quot; (#holds, &quot;Copying and dragging&quot;) expected &quot;The bridge opened in 1932. It was rebuilt in 1987.&quot; but got &quot;The bridge opened in 1932.Photo: R. Okafor.Get stories. Sign upIt was rebuilt in 1987.&quot;
  [FAIL] copying code leaves out skipped line numbers and prompts
    assert_false: the HTML has no numbers or prompts either (#holds): npm install 2$ npm test expected false got true
  [FAIL] copying a selection that script ended inside a unit copies the whole unit
    assert_equals: text/html has the whole unit too (#holds, &quot;in every format&quot;) expected &quot;Order 4417-XK-0093&quot; but got &quot;Order 44&quot;
  [FAIL] copying leaves out a skipped button in a unit and a skipped image
    assert_equals: text/html has neither the button nor the image (#holds) expected 0 but got 2
  [FAIL] copying a selection that starts in a skipped element copies its content
    assert_equals: the same as HTML (#holds) expected &quot;note two three&quot; but got &quot;note two another three&quot;
  [FAIL] cutting in an editing host puts the whole unit, and content with selection: skip, on the clipboard
    assert_equals: the same as HTML (#holds) expected &quot;4417-XK and note end&quot; but got &quot;17-XK and note end&quot;
  [FAIL] copying over a shadow tree leaves out a skipped element in it
    assert_false: the same as HTML (#holds) expected false got true</pre>

  </details>
- `wpt_internal/selection/selection-atomic-typing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] in an editing host, typing over a selection that script ended inside a unit removes the whole unit
    assert_equals: typing over &quot;@Dana Ruiz&quot;: the whole of each unit that the range holds part of is removed, because the whole unit is what is highlighted (#atomic-editing) expected &quot;To x, and @Sam Okafor, bye&quot; but got &quot;To @x Ruiz, and @Sam Okafor, bye&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-atomic-geometry.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] extending a selection with Shift and a click in a unit puts the focus at its nearer edge
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] during a drag, the selection takes the unit when the pointer passes its middle
    assert_array_equals: while the button is down, at 15%, 40%, 60%, and 85% of the unit: a drag passes over the unit as it passes over a letter, and doesn&#39;t jump at its near edge as user-select: all does (#atomic-vs-all) expected property 0 to be &quot;Order &quot; but got &quot;&quot; (expected array [&quot;Order &quot;, &quot;Order &quot;, &quot;Order 4417-XK-0093&quot;, &quot;Order 4417-XK-0093&quot;] got [&quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;])
  [FAIL] atomic adds nothing to user-select: all
    assert_equals: a drag to 30% of an element with user-select: all: atomic adds nothing to it (#user-select) expected &quot;Key 4417-XK-0093&quot; but got &quot;Key &quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>40 passed</summary>

- `selection/tests/selection-animation.html` (4/4 subtests)
- `selection/tests/selection-atomic-editing.html` (10/10 subtests)
- `selection/tests/selection-atomic-keyboard.html` (3/3 subtests)
- `selection/tests/selection-atomic-pointer.html` (5/5 subtests)
- `selection/tests/selection-atomic-script.html` (5/5 subtests)
- `selection/tests/selection-atomic-words.html` (9/9 subtests)
- `selection/tests/selection-documents.html` (1/1 subtests)
- `selection/tests/selection-find.tentative.html` (3/3 subtests)
- `selection/tests/selection-highlight-atomic.html` (1/1 subtests)
- `selection/tests/selection-highlight-image.html` (1/1 subtests)
- `selection/tests/selection-highlight-skip-anchored.html` (1/1 subtests)
- `selection/tests/selection-highlight-skip.html` (1/1 subtests)
- `selection/tests/selection-holds-script.html` (19/19 subtests)
- `selection/tests/selection-parsing.html` (19/19 subtests)
- `selection/tests/selection-select-all.html` (3/3 subtests)
- `selection/tests/selection-shadow.html` (6/6 subtests)
- `selection/tests/selection-skip-editing.html` (7/7 subtests)
- `selection/tests/selection-skip-pointer.html` (4/4 subtests)
- `selection/tests/selection-skip-script.html` (7/7 subtests)
- `selection/tests/selection-user-select.html` (7/7 subtests)
- `wpt_internal/selection/selection-shadow.html`
- `wpt_internal/selection/selection-atomic-keyboard.html`
- `wpt_internal/selection/selection-atomic-script.html`
- `wpt_internal/selection/selection-documents.html`
- `wpt_internal/selection/selection-highlight-atomic.html`
- `wpt_internal/selection/selection-find.tentative.html`
- `wpt_internal/selection/selection-atomic-words.html`
- `wpt_internal/selection/selection-highlight-skip.html`
- `wpt_internal/selection/selection-highlight-image.html`
- `wpt_internal/selection/selection-animation.html`
- `wpt_internal/selection/selection-highlight-skip-anchored.html`
- `wpt_internal/selection/selection-skip-editing.html`
- `wpt_internal/selection/selection-user-select.html`
- `wpt_internal/selection/selection-atomic-pointer.html`
- `wpt_internal/selection/selection-skip-pointer.html`
- `wpt_internal/selection/selection-holds-script.html`
- `wpt_internal/selection/selection-select-all.html`
- `wpt_internal/selection/selection-atomic-editing.html`
- `wpt_internal/selection/selection-skip-script.html`
- `wpt_internal/selection/selection-parsing.html`

</details>

### Memory safety: Not passed

981 tests ran as expected (970 passed, 11 didn't), 18 didn't: 10 of them also fail without the feature. New failures: wpt_internal/selection/selection-skip-pointer-ends.html, wpt_internal/selection/selection-atomic-geometry.html, wpt_internal/selection/selection-clipboard.https.html, wpt_internal/selection/selection-skip-keyboard.html, wpt_internal/selection/edge-cases.html, wpt_internal/selection/selection-atomic-typing.html, wpt_internal/selection/selection-unaffected.html

Ran 2026-12-25 03:53 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 19.5 minutes.

1002 tests: 970 passed, 3 skipped, 1 unexpected pass, 11 expected failures, 10 known failures, 7 failed.

#### Didn't pass or didn't run

- `wpt_internal/selection/selection-unaffected.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] controls in an element with selection: atomic are focused and clicked as usual
    assert_not_equals: the Tab key moves the focus on got disallowed value Element node &lt;button id=&quot;button&quot;&gt;Sign up&lt;/button&gt;
  [FAIL] controls in an element with selection: skip are focused and clicked as usual
    assert_not_equals: the Tab key moves the focus on got disallowed value Element node &lt;button id=&quot;button&quot;&gt;Sign up&lt;/button&gt;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] extending by character goes past a skipped element as if it weren&#39;t rendered
    assert_equals: one step goes past the skipped element and takes the next character expected &quot;abc&quot; but got &quot;ab&quot;
  [FAIL] text inserted at the edges of a unit with no text beside it goes outside the unit
    assert_equals: and not in it, though no text was beside it expected &quot;@A&quot; but got &quot;y@A&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-skip-keyboard.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] extending by word moves over a skipped element in one step, in either direction
    assert_equals: by word forwards: as if the element weren&#39;t rendered, one press takes what comes after it (#skip) expected &quot;one five&quot; but got &quot;one&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-clipboard.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] copying over skipped elements leaves them out of the text and the HTML
    assert_equals: text/html is made from the selected content too: &quot;in every format&quot; (#holds, &quot;Copying and dragging&quot;) expected &quot;The bridge opened in 1932. It was rebuilt in 1987.&quot; but got &quot;The bridge opened in 1932.Photo: R. Okafor.Get stories. Sign upIt was rebuilt in 1987.&quot;
  [FAIL] copying code leaves out skipped line numbers and prompts
    assert_false: the HTML has no numbers or prompts either (#holds): npm install 2$ npm test expected false got true
  [FAIL] copying a selection that script ended inside a unit copies the whole unit
    assert_equals: text/html has the whole unit too (#holds, &quot;in every format&quot;) expected &quot;Order 4417-XK-0093&quot; but got &quot;Order 44&quot;
  [FAIL] copying leaves out a skipped button in a unit and a skipped image
    assert_equals: text/html has neither the button nor the image (#holds) expected 0 but got 2
  [FAIL] copying a selection that starts in a skipped element copies its content
    assert_equals: the same as HTML (#holds) expected &quot;note two three&quot; but got &quot;note two another three&quot;
  [FAIL] cutting in an editing host puts the whole unit, and content with selection: skip, on the clipboard
    assert_equals: the same as HTML (#holds) expected &quot;4417-XK and note end&quot; but got &quot;17-XK and note end&quot;
  [FAIL] copying over a shadow tree leaves out a skipped element in it
    assert_false: the same as HTML (#holds) expected false got true</pre>

  </details>
- `wpt_internal/selection/selection-atomic-geometry.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] extending a selection with Shift and a click in a unit puts the focus at its nearer edge
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] during a drag, the selection takes the unit when the pointer passes its middle
    assert_array_equals: while the button is down, at 15%, 40%, 60%, and 85% of the unit: a drag passes over the unit as it passes over a letter, and doesn&#39;t jump at its near edge as user-select: all does (#atomic-vs-all) expected property 0 to be &quot;Order &quot; but got &quot;&quot; (expected array [&quot;Order &quot;, &quot;Order &quot;, &quot;Order 4417-XK-0093&quot;, &quot;Order 4417-XK-0093&quot;] got [&quot;&quot;, &quot;&quot;, &quot;&quot;, &quot;&quot;])
  [FAIL] atomic adds nothing to user-select: all
    assert_equals: a drag to 30% of an element with user-select: all: atomic adds nothing to it (#user-select) expected &quot;Key 4417-XK-0093&quot; but got &quot;Key &quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-skip-pointer-ends.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a selection can start with a click in a skipped element
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] extending a selection with Shift and a click in a skipped element puts the focus at its edge
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] a double-click selects a word, or the skipped element that touches it, but never both
    assert_equals: a double-click on a word that touches a skipped element selects only the word: there is a word boundary at the element&#39;s edge (#skip, &quot;Clicks&quot;) expected &quot;word&quot; but got &quot;wordhere &quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/selection/selection-atomic-typing.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] in an editing host, typing over a selection that script ended inside a unit removes the whole unit
    assert_equals: typing over &quot;@Dana Ruiz&quot;: the whole of each unit that the range holds part of is removed, because the whole unit is what is highlighted (#atomic-editing) expected &quot;To x, and @Sam Okafor, bye&quot; but got &quot;To @x Ruiz, and @Sam Okafor, bye&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre-line`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/editing/other/paste-as-plaintext-data.tentative.https.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre-wrap`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/editing/other/insert-text-in-void-element.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Inserting text when selection is collapsed in &lt;br&gt; which follows a text node and an empty &lt;span&gt; element
    assert_in_array: The text should be inserted at end of the first text node before empty &lt;span&gt; and &lt;br&gt; value &quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt;def&lt;br&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;br&gt; which follows a non-empty &lt;span&gt; element
    assert_in_array: The text should be inserted at end of the text node in &lt;span&gt; value &quot;&lt;div&gt;&lt;span&gt;abc&lt;/span&gt;def&lt;br&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;&lt;span&gt;abcdef&lt;/span&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;&lt;span&gt;abcdef&lt;/span&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;br&gt; which follows a text node, an empty &lt;span&gt; element and white-space only text node
    assert_in_array: The text should be inserted at end of the first text node with ignoring the empty &lt;span&gt; and invisible text node before &lt;br&gt; value &quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt; def&lt;br&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;br&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt; &lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt; &lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;embed&gt; which is only child
    assert_in_array: The text should be inserted before the &lt;embed&gt; element value &quot;&lt;div&gt;&lt;embed&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abc&lt;embed&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abc&lt;embed&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;embed&gt; which is only child (explicitly flushes maybe pending layout)
    assert_in_array: The text should be inserted before the &lt;embed&gt; element value &quot;&lt;div&gt;&lt;embed&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abc&lt;embed&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abc&lt;embed&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;embed&gt; which follows an empty &lt;span&gt; element
    assert_in_array: The text should be inserted before the previous empty inline element of &lt;embed&gt; value &quot;&lt;div&gt;&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;embed&gt; which follows a text node and an empty &lt;span&gt; element
    assert_in_array: The text should be inserted before the previous empty inline element of &lt;embed&gt; value &quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt;def&lt;embed&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;br&gt;&lt;/div&gt;&quot;]</pre>

  </details>
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/selection/contenteditable/modifying-selection-with-primary-mouse-button.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Shift + Primary click should extend the selection
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Shift + Primary click in a link shouldn&#39;t extend the selection
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Primary mouse button down should move caret, and primary mouse button up should extend the selection
    assert_true: Selection should be modified before pointerup event expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/selection/selection-direction-on-double-click.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] direction returns &quot;none&quot; when there is a double click selection(directionless)
    assert_equals: expected &quot;none&quot; but got &quot;forward&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/selection/selection-direction-on-triple-click.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] direction returns &quot;none&quot; when there is a triple click selection(directionless)
    assert_equals: expected Element node &lt;div id=&quot;container&quot;&gt;hello, world&lt;/div&gt; but got Text node &quot;hello, world&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/selection/contenteditable/modifying-selection-with-non-primary-mouse-button.tentative.html?secondary`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/selection/contenteditable/modifying-selection-with-non-primary-mouse-button.tentative.html?middle`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=ContentEditable&child=b`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/selection/contenteditable/initial-selection-on-focus.tentative.html?div`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=ContentEditable&parent=b&child=i`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=ContentEditable`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/selection/crashtests/selectall-and-find-svg-text-on-selectstart.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=ContentEditable&parent=b&child=i`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=ContentEditable&parent=b`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=ContentEditable&child=b`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=ContentEditable`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/selection/visible-selection-form-controls.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EC402110468 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=ContentEditable&parent=b`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `external/wpt/selection/textcontrols/selectionchange-bubble.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `wpt_internal/selection/selection-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/selection/user-select-on-input-and-contenteditable.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1385491 [ Win ] external/wpt/selection/user-select-on-input-and-contenteditable.html [ Skip Timeout ]`)
- `external/wpt/selection/dir-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>970 passed</summary>

- `external/wpt/selection/caret/move-through-overflow-scroll.html`
- `external/wpt/selection/caret/move-around-generated-content.html`
- `external/wpt/selection/caret/collapse-pre-linestart-2.html`
- `external/wpt/selection/caret/after-designMode-off.html`
- `external/wpt/selection/caret/collapse-pre-linestart-1.html`
- `external/wpt/selection/caret/editing-host-has-only-invisible-br.html`
- `external/wpt/selection/caret/empty-elements.html`
- `external/wpt/selection/caret/move-around-contenteditable-false.html`
- `external/wpt/selection/contenteditable/cefalse-on-boundaries.html`
- `external/wpt/selection/contenteditable/selection-outside-focused-editing-host.tentative.html`
- `external/wpt/selection/contenteditable/modify-around-non-editable-span.html`
- `external/wpt/selection/contenteditable/modify-around-inline-element-boundary.tentative.html`
- `external/wpt/selection/contenteditable/modify.tentative.html`
- `external/wpt/selection/contenteditable/collapse.html`
- `external/wpt/selection/contenteditable/initial-selection-on-focus.tentative.html?span`
- `external/wpt/selection/contenteditable/initial-selection-during-focus-event-propagation.html`
- `external/wpt/selection/drag-selection-contenteditable-to-out-of-flow-user-select-none.html`
- `external/wpt/selection/anonymous/details-ancestor.html`
- `external/wpt/selection/anonymous/setBaseAndExtent-start-or-end-in-anonymous-shadow-container.html`
- `external/wpt/selection/anonymous/details-mutate.html`
- `external/wpt/selection/crashtests/selection-modify-around-input.html`
- `external/wpt/selection/crashtests/selection-deleteFromDocument-starting-from-details-ends-in-data.html`
- `external/wpt/selection/crashtests/selection-setBaseAndExtent-video-in-shadow-and-another-shadowroot.html`
- `external/wpt/selection/crashtests/selection-deleteFromDocument-after-extend-from-summary-to-outside-details.html`
- `external/wpt/selection/crashtests/selection-modify-line-boundary-around-shadow.html`
- `external/wpt/selection/crashtests/selection-from-svg-use-to-its-child.html`
- `external/wpt/selection/crashtests/selection-modify-extend-foward-line-across-video-in-html.html`
- `external/wpt/selection/crashtests/selection-modify-line-from-contenteditable-to-textarea.html`
- `external/wpt/selection/crashtests/selection-modify-line-next-to-input-and-make-it-invisible.html`
- `external/wpt/selection/crashtests/selection-modify-extend-forward-on-option.html`
- `external/wpt/selection/crashtests/selection-add-range-collapsed-in-unassigned-node-and-shadow-has-no-content.html`
- `external/wpt/selection/crashtests/selection-clip-crash.html`
- `external/wpt/selection/crashtests/selection-deleteFromDocument-after-audio-control-visible-when-selecting-audio-children.html`
- `external/wpt/selection/crashtests/selection-extend-to-area-after-attaching-shadow-to-scrollingElement.html`
- `external/wpt/selection/crashtests/selection-setBaseAndExtent-from-end-of-video-to-child-of-video.html`
- `external/wpt/selection/crashtests/focus-change-with-dirty-slot-assignment-crash.html`
- `external/wpt/selection/crashtests/selection-modify-around-textarea.html`
- `external/wpt/selection/crashtests/find-whole-word-crash.html`
- `external/wpt/selection/crashtests/selection-modify-line-from-optgroup-in-video-to-details-without-summary.html`
- `external/wpt/selection/crashtests/selection-setBaseAndExtent-unassigned-nodes-backward.html`
- `external/wpt/selection/crashtests/find-with-moving-iframe.html`
- `external/wpt/selection/crashtests/selection-modify-per-word-in-table-header-group.html`
- `external/wpt/selection/crashtests/selection-detached-range-find-crash.html`
- `external/wpt/selection/crashtests/find-soft-hyphen-crash.html`
- `external/wpt/selection/crashtests/selection-delete-list-item-crash.html`
- `external/wpt/selection/crashtests/selection-modify-line-boundary-around-empty-details.html`
- `external/wpt/selection/crashtests/selection-modify-around-details-not-having-summary.html`
- `external/wpt/selection/crashtests/selection-setBaseAndExtent-from-label-to-end-of-audio-and-hide-audio-controls.html`
- `external/wpt/selection/crashtests/selection-details-editor-ui.html`
- `external/wpt/selection/crashtests/move-track-from-video-after-selection-setBaseAndExtent-from-outside-video-to-before-track.html`
- `external/wpt/selection/crashtests/table.html`
- `external/wpt/selection/crashtests/selection-modify-line-into-svg-use.html`
- `external/wpt/selection/crashtests/marquee-ua-shadow-slot-range-crash.html`
- `external/wpt/selection/crashtests/selection-modify-line-next-to-textarea.html`
- `external/wpt/selection/crashtests/selection-extend-into-input-from-inside-button.html`
- `external/wpt/selection/crashtests/selection-modify-word-left-with-selecting-editable-select.html`
- `external/wpt/selection/stringifier.tentative.html`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=7`
- `external/wpt/selection/bidi/caret-multiline-plaintext.tentative.html?digit-line`
- `external/wpt/selection/bidi/textarea-bidi-line-start.tentative.html`
- `external/wpt/selection/bidi/modify-lineboundary-plaintext.tentative.html`
- `external/wpt/selection/bidi/textarea-bidi-navigation.tentative.html`
- `external/wpt/selection/bidi/caret-multiline-plaintext.tentative.html?opposite-script`
- `external/wpt/selection/bidi/caret-multiline-plaintext.tentative.html?same-line`
- `external/wpt/selection/bidi/caret-around-contenteditable-false.tentative.html`
- `external/wpt/selection/bidi/caret-multiline-plaintext.tentative.html?blank-line`
- `external/wpt/selection/bidi/modify-move-by-character.html`
- `external/wpt/selection/bidi/modify.tentative.html`
- `external/wpt/selection/bidi/modify-extend-by-character.html`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=word&editable=true`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-4.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-3.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-5.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-img.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-2.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-extend.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-collapsed.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-isCollapsed.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-slot.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-dom-mutations-removal.html?mode=open`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-range-update.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-collapse-and-extend.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-dom-mutations-removal.html?mode=closed`
- `external/wpt/selection/shadow-dom/tentative/Selection-later-become-slotted-content.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-direction.html`
- `external/wpt/selection/shadow-dom/tentative/Range-isPointInRange.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-anchor-focus-rescoping.tentative.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-deleteFromDocument-around-shadow.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-6.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-1.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-select-root.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-select-document.html`
- `external/wpt/selection/shadow-dom/selection-at-nodes-not-part-of-flattened-tree.html`
- `external/wpt/selection/toString-ff-bug-001.html`
- `external/wpt/selection/selection-range-in-shadow-after-the-shadow-removed.tentative.html?mode=closed`
- `external/wpt/selection/addRange-04.html`
- `external/wpt/selection/modify-line-flex-row.tentative.html`
- `external/wpt/selection/extend-20.html`
- `external/wpt/selection/textcontrols/selectionchange.html`
- `external/wpt/selection/textcontrols/selectionchange-on-shadow-dom.html`
- `external/wpt/selection/textcontrols/onselectionchange-content-attribute.html`
- `external/wpt/selection/textcontrols/initial-selection-during-focus-event-propagation.html?element=text`
- `external/wpt/selection/textcontrols/focus.html`
- `external/wpt/selection/textcontrols/click-input-after-iframe-focus.html`
- `external/wpt/selection/textcontrols/initial-selection-during-focus-event-propagation.html?element=password`
- `external/wpt/selection/textcontrols/initial-selection-during-focus-event-propagation.html?element=textarea`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=word&editable=false`
- `external/wpt/selection/selection-direction-on-single-click.html`
- `external/wpt/selection/stringifier_editable_element.tentative.html`
- `external/wpt/selection/selection-select-all-move-input-crash.html`
- `external/wpt/selection/addRange-48.html`
- `external/wpt/selection/collapse-45.html`
- `external/wpt/selection/addRange-56.html`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=word&editable=true`
- `external/wpt/selection/collapse-15.html`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=2`
- `external/wpt/selection/toString-br.tentative.html`
- `external/wpt/selection/modify-line-flex-column.tentative.html`
- `external/wpt/selection/selectAllChildren.html`
- `external/wpt/selection/modify-extend-word-trailing-inline-block.tentative.html`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=character&editable=true`
- `external/wpt/selection/selection-nested-video.html`
- `external/wpt/selection/addRange-20.html`
- `external/wpt/selection/getRangeAt.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=line&editable=true`
- `external/wpt/selection/toString-user-select-none.html`
- `external/wpt/selection/setBaseAndExtent.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=character&editable=false`
- `external/wpt/selection/move-paragraphboundary-cross-editing-boundary.tentative.html`
- `external/wpt/selection/isCollapsed.html`
- `external/wpt/selection/addRange-28.html`
- `external/wpt/selection/collapseToStartEnd.html`
- `external/wpt/selection/extend-00.html`
- `external/wpt/selection/removeAllRanges.html`
- `external/wpt/selection/fire-selectionchange-event-on-document-if-textcontrol-element-is-in-shadow-tree.html`
- `external/wpt/selection/collapse-00.html`
- `external/wpt/selection/fire-selectionchange-event-on-pressing-backspace.html`
- `external/wpt/selection/getSelection.html`
- `external/wpt/selection/longpress-selection.html`
- `external/wpt/selection/addRange-44.html`
- `external/wpt/selection/selection-range-after-textcontrol-removed.html?textControl=password`
- `external/wpt/selection/anchor-removal.html`
- `external/wpt/selection/addRange-12.html`
- `external/wpt/selection/addRange-08.html`
- `external/wpt/selection/document-selectionchange.html`
- `external/wpt/selection/selection-shadow-dom-crash-print.html`
- `external/wpt/selection/onselectionchange-on-distinct-text-controls.html`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=line&editable=false`
- `external/wpt/selection/collapse-common-ancestor-3.html`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=line&editable=true`
- `external/wpt/selection/drag-selection-extend-to-user-select-none.html`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=line&editable=false`
- `external/wpt/selection/extend-selection-in-shadow-tree.html`
- `external/wpt/selection/onselectionchange-on-document.html`
- `external/wpt/selection/extend-selection-backward-on-input.html`
- `external/wpt/selection/modify.tentative.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=character&editable=true`
- `external/wpt/selection/move-by-word-with-symbol.html`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=word&editable=false`
- `external/wpt/selection/addRange-32.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=word&editable=false`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=word&editable=false`
- `external/wpt/selection/selection-range-after-editinghost-removed.html`
- `external/wpt/selection/removeRange.html`
- `external/wpt/selection/move-paragraph-cross-editing-boundary.tentative.html`
- `external/wpt/selection/collapse-30.html`
- `external/wpt/selection/move-by-word-korean.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=character&editable=false`
- `external/wpt/selection/collapse.htm`
- `external/wpt/selection/canvas-click.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=word&editable=false`
- `external/wpt/selection/caret-position-should-be-correct-while-moveup-movedown.html`
- `external/wpt/selection/collapse-common-ancestor-2.html`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=3`
- `external/wpt/selection/onselectstart-on-key-in-contenteditable.html?preventDefault=yes`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=character&editable=true`
- `external/wpt/selection/addRange-24.html`
- `external/wpt/selection/selection-modify-extend-word-generated-content.html`
- `external/wpt/selection/extend-exception.html`
- `external/wpt/selection/deleteFromDocument.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=line&editable=false`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=line&editable=false`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=character&editable=false`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=word&editable=true`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=6`
- `external/wpt/selection/modify-line-grid-basic.tentative.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=character&editable=true`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=line&editable=true`
- `external/wpt/selection/drag-out-of-floated-content.html`
- `external/wpt/selection/addRange-00.html`
- `external/wpt/selection/addRange.htm`
- `external/wpt/selection/extend-40.html`
- `external/wpt/selection/script-and-style-elements.html`
- `external/wpt/selection/selection-focused-element-becomes-nonfocusable.html`
- `external/wpt/selection/selection-range-after-textcontrol-removed.html?textControl=text`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=character&editable=false`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=character&editable=false`
- `external/wpt/selection/canvas-drag.html`
- `external/wpt/selection/deleteFromDocument-HTMLDetails.html`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=line&editable=true`
- `external/wpt/selection/move-selection-range-into-different-root.tentative.html`
- `external/wpt/selection/addRange-16.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=word&editable=true`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=character&editable=false`
- `external/wpt/selection/range-larger-than-u32-crash.html`
- `external/wpt/selection/addRange-40.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=line&editable=false`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=line&editable=true`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=8`
- `external/wpt/selection/Document-open.html`
- `external/wpt/selection/idlharness.window.html`
- `external/wpt/selection/type.html`
- `external/wpt/selection/addRange-52.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=word&editable=true`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=line&editable=false`
- `external/wpt/selection/selection-range-in-shadow-after-the-shadow-removed.tentative.html?mode=open`
- `external/wpt/selection/onselectstart-on-key-in-contenteditable.html?preventDefault=no`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=1`
- `external/wpt/selection/selection-incremental-change-repaint.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=character&editable=true`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=word&editable=false`
- `external/wpt/selection/addRange-36.html`
- `external/wpt/selection/addRange.tentative.html`
- `external/wpt/selection/collapse-common-ancestor-1.html`
- `external/wpt/selection/drag-disabled-textarea-shadow-dom.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=word&editable=true`
- `external/wpt/selection/fire-selectionchange-event-on-textcontrol-element-on-pressing-backspace.html`
- `external/wpt/selection/selection-range-after-textcontrol-removed.html?textControl=textarea`
- `external/wpt/selection/selection-range-after-textcontrol-removed.html?textControl=number`
- `external/wpt/selection/select-end-of-line-image.tentative.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=character&editable=true`
- `external/wpt/selection/fire-selectionchange-event-on-deleting-single-character-inside-inline-element.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=line&editable=true`
- `external/wpt/selection/selection-content-visibility-hidden.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=block&command=insertText`
- `external/wpt/editing/other/typing-around-link-element-after-joining-paragraphs.html?action=Delete`
- `external/wpt/editing/other/selectall-without-focus.html`
- `external/wpt/editing/other/copy-paste-before-non-editable.html`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=h1`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=inline&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=li`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=inline&command=insertParagraph`
- `external/wpt/editing/other/inserttext-before-unnecessary-linebreak.html`
- `external/wpt/editing/other/insert-list-preserving-selection.tentative.html?styleWithCSS=false&command=insertUnorderedList`
- `external/wpt/editing/other/removeformat_background_color.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=inline&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/delete-in-last-list-item-when-parent-list-is-editing-host.html?list=ul&action=Delete`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=on&white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=inline&command=insertParagraph`
- `external/wpt/editing/other/insertlinebreak-with-white-space-style.tentative.html?pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=subscript&stylesInserting=bold`
- `external/wpt/editing/other/mathml-html-serializtion-on-copy.html`
- `external/wpt/editing/other/restyle-textcontrol-during-beforeinput.html`
- `external/wpt/editing/other/exec-command-with-text-editor.tentative.html?type=text`
- `external/wpt/editing/other/delete-in-last-list-item-when-parent-list-is-editing-host.html?list=ol&action=Backspace`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=inline-block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/delete-in-last-list-item-when-parent-list-is-editing-host.html?list=ul&action=Backspace`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/merge-span-with-style-after-pressing-enter-followed-by-backspace-in-contenteditable-div.html`
- `external/wpt/editing/other/data_transfer_on_input_event_with_insertfrompaste_type.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=inline&method=enter`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=blockquote`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=address`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=inline-block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=on&white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=table-cell&method=shift-enter`
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=DesignMode`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=table-cell&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/delete-in-child-of-head.tentative.html?designMode=off&method=backspace`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=select-boundary&block=p`
- `external/wpt/editing/other/typing-around-link-element-after-joining-paragraphs.html?action=Backspace`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=inline&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-non-splittable-element.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/editing-host-with-only-out-of-flow-child.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=block&command=insertText`
- `external/wpt/editing/other/legacy-edit-command.html?command=getHTML`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=on&white-space=normal`
- `external/wpt/editing/other/typing-space-in-editable-button.tentative.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=BackspaceKey&lineBreak=preformat`
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=DesignMode&parent=b&child=i`
- `external/wpt/editing/other/delete-at-end-boundary-of-div-followed-by-inline-element-containing-hidden-select-element-with-non-editable-node.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/legacy-edit-command.html?command=contentReadOnly&param=true`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=inline&command=insertText`
- `external/wpt/editing/other/paste_text_with_text_transform.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=inline&method=enter`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=list-item&method=shift-enter`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=select-boundary&block=blockquote`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=hilitecolor&stylesInserting=bold`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=inline&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=inline&method=enter`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=address`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=block&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=table-cell&method=enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=inline&command=insertParagraph`
- `external/wpt/editing/other/exec-command-never-throw-exceptions.tentative.html`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=off&white-space=normal`
- `external/wpt/editing/other/insert-space-at-beginning-of-wrapped-line.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/insert-text-with-surrogate-pairs.html`
- `external/wpt/editing/other/setting-value-of-textcontrol-immediately-after-hidden.html?editor=input&hide-target=parent`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=false&command=justifyCenter`
- `external/wpt/editing/other/edit-in-textcontrol-immediately-after-hidden.tentative.html?editor=input&hide-target=parent`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=fontsize`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=true&command=justifyFull`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/exec-command-with-text-editor.tentative.html?type=textarea`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=article`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=inline-block&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/cefalse-boundaries-deletion.html`
- `external/wpt/editing/other/edit-in-textcontrol-immediately-after-hidden.tentative.html?editor=textarea&hide-target=editor`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=inline&method=enter`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=nowrap&command=insertText`
- `external/wpt/editing/other/insertlinebreak-with-white-space-style.tentative.html?pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/editing-style-of-range-around-void-element-child.tentative.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre-line&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=inline-block&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/editing-div-outside-body.html?nothing`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/delete-in-child-of-html.tentative.html?designMode=off&method=backspace`
- `external/wpt/editing/other/merge-span-with-style-after-forwarddelete-having-contenteditable.html`
- `external/wpt/editing/other/input-in-text-control-which-is-also-editing-host.tentative.html?textcontrol=text`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/inserttext-last-mutation.html?whiteSpace=pre-wrap`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=strikethrough`
- `external/wpt/editing/other/delete-in-child-of-html.tentative.html?designMode=on&method=forwarddelete`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=false&command=justifyRight`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=list-item&method=enter`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=underline`
- `external/wpt/editing/other/delete-object-fallback.html?inside-forward`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=list-item&method=shift-enter`
- `external/wpt/editing/other/br-tag-not-added-with-inline-root-editable-element.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/setting-value-of-textcontrol-immediately-after-hidden.html?editor=textarea&hide-target=parent`
- `external/wpt/editing/other/insert-list-preserving-selection.tentative.html?styleWithCSS=true&command=insertOrderedList`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=subscript`
- `external/wpt/editing/other/cloning-attributes-at-splitting-element.tentative.html`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=false&command=justifyLeft`
- `external/wpt/editing/other/removing-inline-style-specified-by-parent-block.tentative.html?i`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=block&method=enter`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=forwarddelete&block=div`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/selectall-in-editinghost.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=block&command=insertParagraph`
- `external/wpt/editing/other/html-text-copy-paste-of-anchor-with-href-in-content-editable.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=nowrap&command=insertParagraph`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h6`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/input-in-text-control-which-is-also-editing-host.tentative.html?textcontrol=textarea`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=list-item&method=enter`
- `external/wpt/editing/other/editable-state-and-focus-in-shadow-dom-in-designMode.tentative.html`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=dt`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=inline-block&command=insertText`
- `external/wpt/editing/other/insert-html-into-text-control.tentative.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=inline-block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=dd`
- `external/wpt/editing/other/trailing-linebreak-of-inline-editing-host.tentative.html?linebreak=br`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=forecolor`
- `external/wpt/editing/other/legacy-edit-command.html?command=contentReadOnly&param=false`
- `external/wpt/editing/other/legacy-edit-command.html?command=insertBrOrReturn&param=false`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=fontname`
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=DesignMode&parent=b`
- `external/wpt/editing/other/undo-insertparagraph-after-moving-split-nodes.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/delete-in-inline-editing-host-under-shadow-root.html`
- `external/wpt/editing/other/empty-elements-insertion-padding.html`
- `external/wpt/editing/other/paste-clipboard-change.tentative.html?id=contenteditable`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/input-in-text-control-which-is-also-editing-host.tentative.html?textcontrol=password`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=inline-block&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=block&method=shift-enter`
- `external/wpt/editing/other/inline-editing-host-has-placeholder-with-before-pseudo-element.html`
- `external/wpt/editing/other/setting-value-of-textcontrol-immediately-after-hidden.html?editor=input&hide-target=editor`
- `external/wpt/editing/other/editing-div-outside-body.html?div-in-body`
- `external/wpt/editing/other/editing-around-select-element.tentative.html?insertText`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=inline-block&method=enter`
- `external/wpt/editing/other/delete-object-fallback.html?nested-range`
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=DesignMode&child=b`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/inserttext-last-mutation.html?whiteSpace=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=dd`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=on&white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=inline&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/non-html-document.html`
- `external/wpt/editing/other/delete-in-child-of-html.tentative.html?designMode=on&method=backspace`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h5`
- `external/wpt/editing/other/editing-around-select-element.tentative.html?forwardDelete`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=table-cell&method=shift-enter`
- `external/wpt/editing/other/delete-object-fallback.html?forward`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=true&command=justifyLeft`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre-wrap&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=inline-block&command=insertText`
- `external/wpt/editing/other/delete-object-fallback.html?inside-range`
- `external/wpt/editing/other/delete-in-shadow-hosted-in-body.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=backspace&block=div`
- `external/wpt/editing/other/legacy-edit-command.html?command=increaseFontSize`
- `external/wpt/editing/other/select-all-and-delete-in-html-element-having-contenteditable.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=DeleteKey&lineBreak=preformat`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=forecolor&stylesInserting=bold`
- `external/wpt/editing/other/delete-object-fallback.html?range`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/edit-in-textcontrol-immediately-after-hidden.tentative.html?editor=input&hide-target=editor`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=on&white-space=pre`
- `external/wpt/editing/other/delete-object-fallback.html?inline-block-range`
- `external/wpt/editing/other/delete-in-last-list-item-when-parent-list-is-editing-host.html?list=ol&action=Delete`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre-line&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/removing-inline-style-specified-by-parent-block.tentative.html?b`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/delete-object-fallback.html?caret`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/body-should-not-deleted-even-if-empty.html`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=pre`
- `external/wpt/editing/other/delete-object-fallback.html?block-content-range`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/trailing-linebreak-of-inline-editing-host.tentative.html?linebreak=linefeed`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=inline-block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=off&white-space=pre`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=article`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=BackspaceKey&lineBreak=br`
- `external/wpt/editing/other/copy-elements-with-css-vars.tentative.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=list-item&method=enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=inline-block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=block&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=div`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=off&white-space=pre-line`
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=DesignMode&parent=b&child=i`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=inline-block&command=insertText`
- `external/wpt/editing/other/insert-paragraph-in-void-element.tentative.html`
- `external/wpt/editing/other/delete-object-fallback.html?pre-wrap-range`
- `external/wpt/editing/other/legacy-edit-command.html?command=readonly&param=false`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/removing-inline-style-specified-by-parent-block.tentative.html?u`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=blockquote`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/link-boundaries-insertion.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=DeleteKey&lineBreak=br`
- `external/wpt/editing/other/inserttext-last-mutation.html?whiteSpace=pre`
- `external/wpt/editing/other/inserttext-after-bold-in-font-face-monospace.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=list-item&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/outdent-preserving-selection.tentative.html?styleWithCSS=true`
- `external/wpt/editing/other/editing-div-outside-body.html?designMode`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=inline&method=shift-enter`
- `external/wpt/editing/other/editing-around-select-element.tentative.html?delete`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/delete-in-last-definition-list-item-when-parent-list-is-editing-host.html?action=Delete`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/insert-list-preserving-selection.tentative.html?styleWithCSS=false&command=insertOrderedList`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=inline-block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/password-bidi-dblclick.html`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=strikethrough&stylesInserting=bold`
- `external/wpt/editing/other/delete-object-fallback.html?undo-redo`
- `external/wpt/editing/other/recursive-exec-command-calls.tentative.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=list-item&method=enter`
- `external/wpt/editing/other/empty-elements-insertion.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/insert-br-tag-on-text-node-removal-with-non-editable-elements.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=off&white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/fire-selection-change-on-deleting-empty-element.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=off&white-space=pre-line`
- `external/wpt/editing/other/shadow_root_iteration_in_block_style.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/outdent-preserving-selection.tentative.html?styleWithCSS=false`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=block&command=insertParagraph`
- `external/wpt/editing/other/insertlinebreak-with-white-space-style.tentative.html?nowrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/keeping-attributes-at-joining-elements.tentative.html?method=forwarddelete`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=inline-block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=forwardDeleteCommand&lineBreak=br`
- `external/wpt/editing/other/keeping-attributes-at-joining-elements.tentative.html?method=backspace`
- `external/wpt/editing/other/delete-editing-host.html`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=li`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h3`
- `external/wpt/editing/other/delete-in-child-of-head.tentative.html?designMode=on&method=forwarddelete`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=italic`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=forwarddelete&block=blockquote`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=true&command=justifyCenter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=inline&method=shift-enter`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=true&command=justifyRight`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=list-item&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=block&command=insertParagraph`
- `external/wpt/editing/other/paste-text-after-collapsible-white-space-whose-container-remove-non-first-children.html`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=deleteCommand&lineBreak=br`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=off&white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=forwarddelete&block=p`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/delete-object-fallback.html?paragraph-control`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=table-cell&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=backspace&block=blockquote`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=off&white-space=pre-wrap`
- `external/wpt/editing/other/delete-in-child-of-html.tentative.html?designMode=off&method=forwarddelete`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre&command=insertText`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=forwardDeleteCommand&lineBreak=preformat`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=inline&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=inline&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/copy-paste-in-styled-inline-editing-host.https.html`
- `external/wpt/editing/other/inline-editing-host-has-placeholder-with-after-pseudo-element.html`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/restoration.html`
- `external/wpt/editing/other/paste-clipboard-change.tentative.html?id=text`
- `external/wpt/editing/other/editing-div-outside-body.html?body`
- `external/wpt/editing/other/exec-command-with-text-editor.tentative.html?type=password`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=h1`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=on&white-space=pre-wrap`
- `external/wpt/editing/other/delete-at-start-boundary-of-div-containing-hidden-select-element-with-non-editable-node.html`
- `external/wpt/editing/other/double-click-range-selection-in-list-item.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold,italic&stylesInserting=strikethrough,underline`
- `external/wpt/editing/other/exec-command-without-editable-element.tentative.html`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=superscript`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/delete-object-fallback.html?nested-cross-range`
- `external/wpt/editing/other/paste-with-newline-three-times.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=table-cell&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=on&white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=inline&command=insertParagraph`
- `external/wpt/editing/other/editing-div-outside-body.html?html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=inline-block&command=insertText`
- `external/wpt/editing/other/plain-text-copy-paste-of-paragraph-ending-with-non-layed-out-content.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=false&command=justifyFull`
- `external/wpt/editing/other/insertlinebreak-with-white-space-style.tentative.html?pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=inline&command=insertParagraph`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=italic&stylesInserting=bold`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=deleteCommand&lineBreak=preformat`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=inline&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=table-cell&method=enter`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre-wrap&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=inline-block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/delete-in-last-definition-list-item-when-parent-list-is-editing-host.html?action=Backspace`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/no-beforeinput-when-no-selection.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=DesignMode&parent=b`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/indent-preserving-selection.tentative.html?styleWithCSS=true`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=select-boundary&block=div`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=backspace&block=p`
- `external/wpt/editing/other/legacy-edit-command.html?command=readonly&param=true`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=fontname&stylesInserting=bold`
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=DesignMode`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=hilitecolor`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/legacy-edit-command.html?command=insertBrOrReturn&param=true`
- `external/wpt/editing/other/double-click-range-selection-in-floating-list-item.html`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=off&white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/selection-change-not-fired-if-selection-set-to-root.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=block&method=enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=inline&command=insertParagraph`
- `external/wpt/editing/other/copy-table-selection-ending-at-row-end.html`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=dt`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=inline&command=insertText`
- `external/wpt/editing/other/delete-object-fallback.html?inside-backward`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=inline&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=inline&command=insertText`
- `external/wpt/editing/other/legacy-edit-command.html?command=decreaseFontSize`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=on&white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h2`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/createlink-in-text-control-after-container-query.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/delete.html`
- `external/wpt/editing/other/typing-space-in-editable-summary.tentative.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=block&method=enter`
- `external/wpt/editing/other/indent-preserving-selection.tentative.html?styleWithCSS=false`
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=DesignMode&child=b`
- `external/wpt/editing/other/paste-in-list-with-inline-style.tentative.html`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=underline&stylesInserting=bold`
- `external/wpt/editing/other/edit-in-textcontrol-immediately-after-hidden.tentative.html?editor=textarea&hide-target=parent`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h1`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=superscript&stylesInserting=bold`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h4`
- `external/wpt/editing/other/end-key-with-wbr.html`
- `external/wpt/editing/other/editable-state-and-focus-in-assigned-slot-dom.tentative.html`
- `external/wpt/editing/other/setting-value-of-textcontrol-immediately-after-hidden.html?editor=textarea&hide-target=editor`
- `external/wpt/editing/other/delete-in-child-of-head.tentative.html?designMode=on&method=backspace`
- `external/wpt/editing/other/insert-list-preserving-selection.tentative.html?styleWithCSS=true&command=insertUnorderedList`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/merge-span-with-style-after-backspace-having-contenteditable.html`
- `external/wpt/editing/other/delete-in-child-of-head.tentative.html?designMode=off&method=forwarddelete`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=div`
- `external/wpt/editing/other/inserttext-last-mutation.html?whiteSpace=normal`
- `external/wpt/editing/other/extra-text-nodes.html`
- `external/wpt/editing/other/copy-table-selection-ending-at-row-end-in-contenteditable.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=table-cell&method=shift-enter`
- `wpt_internal/selection/selection-atomic-keyboard.html`
- `wpt_internal/selection/selection-user-select.html`
- `wpt_internal/selection/selection-documents.html`
- `wpt_internal/selection/selection-shadow.html`
- `wpt_internal/selection/selection-skip-pointer.html`
- `wpt_internal/selection/selection-animation.html`
- `wpt_internal/selection/selection-parsing.html`
- `wpt_internal/selection/selection-highlight-skip-anchored.html`
- `wpt_internal/selection/selection-highlight-atomic.html`
- `wpt_internal/selection/selection-atomic-words.html`
- `wpt_internal/selection/selection-atomic-pointer.html`
- `wpt_internal/selection/selection-highlight-image.html`
- `wpt_internal/selection/selection-holds-script.html`
- `wpt_internal/selection/selection-atomic-script.html`
- `wpt_internal/selection/selection-atomic-editing.html`
- `wpt_internal/selection/selection-skip-editing.html`
- `wpt_internal/selection/selection-select-all.html`
- `wpt_internal/selection/selection-highlight-skip.html`
- `wpt_internal/selection/selection-skip-script.html`
- `wpt_internal/selection/selection-find.tentative.html`
- `editing/deleting/delete_at_end_of_cell.html`
- `editing/deleting/delete-line-011.html`
- `editing/deleting/delete-inserts-br-after-button.html`
- `editing/deleting/delete-line-009.html`
- `editing/deleting/delete_by_word.html`
- `editing/deleting/merge_paragraph_from_p_with_style.html`
- `editing/deleting/delete-character-003.html`
- `editing/deleting/delete-non-static-position.html`
- `editing/deleting/delete-line-004.html`
- `editing/deleting/delete_at_paragraph_boundaries.html`
- `editing/deleting/merge-paragraph-from-address.html`
- `editing/deleting/merge-paragraph-from-listing.html`
- `editing/deleting/display-table.html`
- `editing/deleting/delete_with_redundant_space.html`
- `editing/deleting/delete-listitem-003.html`
- `editing/deleting/delete-line-break-before-underlined-content.html`
- `editing/deleting/merge_span_with_style_after_backspace_having_contenteditable.html`
- `editing/deleting/4922367.html`
- `editing/deleting/delete-word-from-unstyled-div.html`
- `editing/deleting/list-item-1.html`
- `editing/deleting/delete-ligature-003.html`
- `editing/deleting/delete_image.html`
- `editing/deleting/smart-delete-003.html`
- `editing/deleting/delete-to-end-of-paragraph.html`
- `editing/deleting/delete-line-016.html`
- `editing/deleting/delete_to_empty_row.html`
- `editing/deleting/delete-line-005.html`
- `editing/deleting/delete-br-in-last-table-cell.html`
- `editing/deleting/password-delete-contents.html`
- `editing/deleting/smart-delete-004.html`
- `editing/deleting/delete-ligature-001.html`
- `editing/deleting/delete_all_contents_with_link_crash.html`
- `editing/deleting/delete-element-with-fully-selected.html`
- `editing/deleting/smart_editing_disabled.html`
- `editing/deleting/backspace-merge-into-block.html`
- `editing/deleting/2610675-2.html`
- `editing/deleting/delete_after_span_ws.html`
- `editing/deleting/merge_into_empty_block.html`
- `editing/deleting/delete_then_nbsp.html`
- `editing/deleting/merge-lists.html`
- `editing/deleting/delete-line-017.html`
- `editing/deleting/delete-across-blocks-with-uneditable-elements.html`
- `editing/deleting/delete-block-contents.html`
- `editing/deleting/delete-list-items-in-table-cell.html`
- `editing/deleting/delete-3800834-fix.html`
- `editing/deleting/merge_paragraph_with_presentation_elements.html`
- `editing/deleting/delete-and-cleanup.html`
- `editing/deleting/5272440.html`
- `editing/deleting/delete_in_details_crash.html`
- `editing/deleting/delete_with_unfocused_selection.html`
- `editing/deleting/merge-paragraphs-with-transparent-background.html`
- `editing/deleting/delete-inline-br.html`
- `editing/deleting/delete-3608430-fix.html`
- `editing/deleting/delete-line-003.html`
- `editing/deleting/forward-delete-key.html`
- `editing/deleting/delete-blockquote-large-offsets.html`
- `editing/deleting/table-cells.html`
- `editing/deleting/delete_list_item.html`
- `editing/deleting/delete_reply_test.html`
- `editing/deleting/delete-at-start-or-end.html`
- `editing/deleting/delete_with_enclosing_block.html`
- `editing/deleting/delete-table-cell-contents.html`
- `editing/deleting/delete-selection-001.html`
- `editing/deleting/delete_block_merge_empty_line.html`
- `editing/deleting/5369009.html`
- `editing/deleting/delete_cell_contents.html`
- `editing/deleting/delete-and-undo.html`
- `editing/deleting/backspace-merge-two-paragraphs.html`
- `editing/deleting/merge-paragraph-into-pre.html`
- `editing/deleting/delete_block_merge_contents_1.html`
- `editing/deleting/merge-paragraph-containing-noneditable.html`
- `editing/deleting/delete_only_secondlast_item.html`
- `editing/deleting/5168598.html`
- `editing/deleting/merge-different-styles.html`
- `editing/deleting/merge-at-end-of-document.html`
- `editing/deleting/deleting-line-break-preserves-underline-color.html`
- `editing/deleting/delete-uneditable-style.html`
- `editing/deleting/4916235-1.html`
- `editing/deleting/5890684.html`
- `editing/deleting/delete-before-block-image-1.html`
- `editing/deleting/delete-first-list-item.html`
- `editing/deleting/delete-all-text-in-text-field-assertion.html`
- `editing/deleting/delete-across-editable-content-boundaries-3.html`
- `editing/deleting/delete-block-merge-contents-025.html`
- `editing/deleting/5847330-2.html`
- `editing/deleting/4866671.html`
- `editing/deleting/transpose-empty.html`
- `editing/deleting/smart-delete-across-editable-boundaries.html`
- `editing/deleting/5847330-1.html`
- `editing/deleting/forward-delete.html`
- `editing/deleting/delete-br-013.html`
- `editing/deleting/delete-across-editable-content-boundaries-1.html`
- `editing/deleting/delete-line-008.html`
- `editing/deleting/backspace-merge-into-list-item.html`
- `editing/deleting/delete-hr.html`
- `editing/deleting/backspace_after_contenteditable_false_elements.html`
- `editing/deleting/type-delete-after-quote.html`
- `editing/deleting/forward-delete-at-table-cell-ending.html`
- `editing/deleting/delete_range_before_space.html`
- `editing/deleting/delete-leading-ws-001.html`
- `editing/deleting/delete_block_merge_whitespace.html`
- `editing/deleting/maintain-style-after-delete.html`
- `editing/deleting/delete-at-paragraph-boundaries-011.html`
- `editing/deleting/delete-ligature-002.html`
- `editing/deleting/delete_line_end_ws.html`
- `editing/deleting/delete-line-015.html`
- `editing/deleting/merge-unrendered-space.html`
- `editing/deleting/delete-before-block-image-2.html`
- `editing/deleting/delete_keep_style.html`
- `editing/deleting/5115601.html`
- `editing/deleting/delete-across-editable-content-boundaries-2.html`
- `editing/deleting/delete-to-select-table.html`
- `editing/deleting/skip-virama-001.html`
- `editing/deleting/delete_br_after_block.html`
- `editing/deleting/paragraph-in-preserveNewline.html`
- `editing/deleting/delete_trailing_ws.html`
- `editing/deleting/delete_selection_contains_table_row.html`
- `editing/deleting/forward-delete-empty-table-cell.html`
- `editing/deleting/5206311-2.html`
- `editing/deleting/6026335.html`
- `editing/deleting/5290534.html`
- `editing/deleting/delete-br-011.html`
- `editing/deleting/delete-block-merge-contents-010.html`
- `editing/deleting/merge-paragraph-into-blockquote.html`
- `editing/deleting/delete-3928305-fix.html`
- `editing/deleting/5495723.html`
- `editing/deleting/delete-character-001.html`
- `editing/deleting/paste-with-transparent-background-color.html`
- `editing/deleting/5144139-2.html`
- `editing/deleting/merge-paragraph-from-span-with-style.html`
- `editing/deleting/removeNodeCommand-assert.html`
- `editing/deleting/replace_text_in_node_preserving_markers_crash.html`
- `editing/deleting/delete_map_area.html`
- `editing/deleting/delete_block_merge_end_of_line.html`
- `editing/deleting/delete-surrogatepair.html`
- `editing/deleting/delete-svg-001.html`
- `editing/deleting/smart-delete-across-editable-boundaries-2.html`
- `editing/deleting/delete-empty-table.html`
- `editing/deleting/delete-line-010.html`
- `editing/deleting/delete_selection_ends_inside_empty_table_cell.html`
- `editing/deleting/merge-list-items-in-same-list.html`
- `editing/deleting/delete-br-after-image.html`
- `editing/deleting/delete-line-break-between-paragraphs-with-same-style.html`
- `editing/deleting/delete_br.html`
- `editing/deleting/merge-paragraph-with-style-from-rule.html`
- `editing/deleting/4875189.html`
- `editing/deleting/delete_link_at_end_of_sentence.html`
- `editing/deleting/whitespace-pre-1.html`
- `editing/deleting/5300379.html`
- `editing/deleting/merge_span_with_style_after_forwarddelete_having_contenteditable.html`
- `editing/deleting/delete_after_block_image.html`
- `editing/deleting/typing_one_character_delete_crash.html`
- `editing/deleting/delete-start-block.html`
- `editing/deleting/merge-endOfParagraph.html`
- `editing/deleting/delete-line-002.html`
- `editing/deleting/delete-many-lines-of-text.html`
- `editing/deleting/delete-last-char-in-table.html`
- `editing/deleting/merge-paragraphs-across-shadow-boundary.html`
- `editing/deleting/smart-delete-001.html`
- `editing/deleting/2610675-1.html`
- `editing/deleting/delete-br-012.html`
- `editing/deleting/delete-line-006.html`
- `editing/deleting/merge-paragraph-from-span-with-multiple-text-decoration.html`
- `editing/deleting/in-visibly-empty-root.html`
- `editing/deleting/smart-delete-002.html`
- `editing/deleting/merge-whitespace-pre.html`
- `editing/deleting/non-smart-delete.html`
- `editing/deleting/5433862-1.html`
- `editing/deleting/delete-before-block-table.html`
- `editing/deleting/delete-block-table.html`
- `editing/deleting/delete_tab.html`
- `editing/deleting/delete-button-background-image-none.html`
- `editing/deleting/delete-selection-with-non-editable-end-crash.html`
- `editing/deleting/delete_ws_fixup.html`
- `editing/deleting/merge-div-with-inline-style.html`
- `editing/deleting/delete-br-001.html`
- `editing/deleting/delete-mixed-editable-content-001.html`
- `editing/deleting/delete-line-012.html`
- `editing/deleting/delete-character-002.html`
- `editing/deleting/delete_select_all.html`
- `editing/deleting/delete-line-007.html`
- `editing/deleting/merge-no-br.html`
- `editing/deleting/merge_paragraph_into_h1.html`
- `editing/deleting/listify-paragraph-inside-table-cell.html`
- `editing/deleting/backspace-at-table-cell-beginning.html`
- `editing/deleting/pruning_after_merge.html`
- `editing/deleting/delete_and_retain_block.html`
- `editing/deleting/460938.html`
- `editing/deleting/merge_paragraph_from_h6.html`
- `editing/deleting/delete-contiguous-ws-001.html`
- `editing/deleting/backspace-avoid-preceding-style.html`
- `editing/deleting/delete-preserves-inline-structure.html`
- `editing/deleting/delete-block-contents-004.html`
- `editing/deleting/merge-div-from-span-with-style.html`
- `editing/deleting/2610675-3.html`
- `editing/deleting/delete-line-001.html`
- `editing/deleting/5032066.html`

</details>

### Regressions: Passed

961 tests ran as expected (950 passed, 11 didn't), 11 didn't: 10 of them also fail without the feature.

Ran 2026-12-25 03:53 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), in 6 minutes.

974 tests: 950 passed, 2 skipped, 1 unexpected pass, 11 expected failures, 10 known failures.

#### Didn't pass or didn't run

- `external/wpt/editing/other/paste-as-plaintext-data.tentative.https.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre-wrap`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/selection/contenteditable/modifying-selection-with-non-primary-mouse-button.tentative.html?secondary`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/selection/contenteditable/modifying-selection-with-non-primary-mouse-button.tentative.html?middle`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/selection/contenteditable/modifying-selection-with-primary-mouse-button.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Shift + Primary click should extend the selection
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Shift + Primary click in a link shouldn&#39;t extend the selection
    promise_test: Unhandled rejection with value: object &quot;Error: We do not support keydown and keyup mixed with other actions, please use test_driver.send_keys. See crbug.com/893480.&quot;
  [FAIL] Primary mouse button down should move caret, and primary mouse button up should extend the selection
    assert_true: Selection should be modified before pointerup event expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre-line`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/selection/selection-direction-on-double-click.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] direction returns &quot;none&quot; when there is a double click selection(directionless)
    assert_equals: expected &quot;none&quot; but got &quot;forward&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/selection/selection-direction-on-triple-click.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] direction returns &quot;none&quot; when there is a triple click selection(directionless)
    assert_equals: expected Element node &lt;div id=&quot;container&quot;&gt;hello, world&lt;/div&gt; but got Text node &quot;hello, world&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/editing/other/paste-multiline-text-as-plaintext.tentative.https.html?white-space=pre`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
- `external/wpt/editing/other/insert-text-in-void-element.tentative.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Inserting text when selection is collapsed in &lt;br&gt; which follows a text node and an empty &lt;span&gt; element
    assert_in_array: The text should be inserted at end of the first text node before empty &lt;span&gt; and &lt;br&gt; value &quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt;def&lt;br&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;br&gt; which follows a non-empty &lt;span&gt; element
    assert_in_array: The text should be inserted at end of the text node in &lt;span&gt; value &quot;&lt;div&gt;&lt;span&gt;abc&lt;/span&gt;def&lt;br&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;&lt;span&gt;abcdef&lt;/span&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;&lt;span&gt;abcdef&lt;/span&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;br&gt; which follows a text node, an empty &lt;span&gt; element and white-space only text node
    assert_in_array: The text should be inserted at end of the first text node with ignoring the empty &lt;span&gt; and invisible text node before &lt;br&gt; value &quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt; def&lt;br&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;br&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt; &lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt; &lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;embed&gt; which is only child
    assert_in_array: The text should be inserted before the &lt;embed&gt; element value &quot;&lt;div&gt;&lt;embed&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abc&lt;embed&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abc&lt;embed&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;embed&gt; which is only child (explicitly flushes maybe pending layout)
    assert_in_array: The text should be inserted before the &lt;embed&gt; element value &quot;&lt;div&gt;&lt;embed&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abc&lt;embed&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abc&lt;embed&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;embed&gt; which follows an empty &lt;span&gt; element
    assert_in_array: The text should be inserted before the previous empty inline element of &lt;embed&gt; value &quot;&lt;div&gt;&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;br&gt;&lt;/div&gt;&quot;]
  [FAIL] Inserting text when selection is collapsed in &lt;embed&gt; which follows a text node and an empty &lt;span&gt; element
    assert_in_array: The text should be inserted before the previous empty inline element of &lt;embed&gt; value &quot;&lt;div&gt;abc&lt;span&gt;&lt;/span&gt;def&lt;embed&gt;&lt;/div&gt;&quot; not in array [&quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;/div&gt;&quot;, &quot;&lt;div&gt;abcdef&lt;span&gt;&lt;/span&gt;&lt;embed&gt;&lt;br&gt;&lt;/div&gt;&quot;]</pre>

  </details>
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=ContentEditable&child=b`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=ContentEditable&parent=b`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=ContentEditable&parent=b&child=i`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=ContentEditable&parent=b`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=ContentEditable&parent=b&child=i`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=ContentEditable`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=ContentEditable&child=b`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/selection/visible-selection-form-controls.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00000A2C02103950 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/selection/crashtests/selectall-and-find-svg-text-on-selectstart.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/selection/contenteditable/initial-selection-on-focus.tentative.html?div`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=ContentEditable`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL TIMEOUT.
- `external/wpt/selection/textcontrols/selectionchange-bubble.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT).
- `external/wpt/selection/dir-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/selection/user-select-on-input-and-contenteditable.html`: **skipped**. Chromium's TestExpectations skips it: Disable top flakes trigger step failure on builders (`crbug.com/1385491 [ Win ] external/wpt/selection/user-select-on-input-and-contenteditable.html [ Skip Timeout ]`)

<details markdown="1"><summary>950 passed</summary>

- `external/wpt/selection/anonymous/setBaseAndExtent-start-or-end-in-anonymous-shadow-container.html`
- `external/wpt/selection/anonymous/details-mutate.html`
- `external/wpt/selection/anonymous/details-ancestor.html`
- `external/wpt/selection/bidi/modify-move-by-character.html`
- `external/wpt/selection/bidi/caret-multiline-plaintext.tentative.html?opposite-script`
- `external/wpt/selection/bidi/modify.tentative.html`
- `external/wpt/selection/bidi/caret-around-contenteditable-false.tentative.html`
- `external/wpt/selection/bidi/textarea-bidi-line-start.tentative.html`
- `external/wpt/selection/bidi/modify-extend-by-character.html`
- `external/wpt/selection/bidi/caret-multiline-plaintext.tentative.html?same-line`
- `external/wpt/selection/bidi/caret-multiline-plaintext.tentative.html?blank-line`
- `external/wpt/selection/bidi/textarea-bidi-navigation.tentative.html`
- `external/wpt/selection/bidi/caret-multiline-plaintext.tentative.html?digit-line`
- `external/wpt/selection/bidi/modify-lineboundary-plaintext.tentative.html`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=6`
- `external/wpt/selection/caret/after-designMode-off.html`
- `external/wpt/selection/caret/collapse-pre-linestart-1.html`
- `external/wpt/selection/caret/move-around-generated-content.html`
- `external/wpt/selection/caret/collapse-pre-linestart-2.html`
- `external/wpt/selection/caret/move-through-overflow-scroll.html`
- `external/wpt/selection/caret/empty-elements.html`
- `external/wpt/selection/caret/move-around-contenteditable-false.html`
- `external/wpt/selection/caret/editing-host-has-only-invisible-br.html`
- `external/wpt/selection/contenteditable/modify-around-inline-element-boundary.tentative.html`
- `external/wpt/selection/contenteditable/modify-around-non-editable-span.html`
- `external/wpt/selection/contenteditable/initial-selection-on-focus.tentative.html?span`
- `external/wpt/selection/contenteditable/modify.tentative.html`
- `external/wpt/selection/contenteditable/selection-outside-focused-editing-host.tentative.html`
- `external/wpt/selection/contenteditable/initial-selection-during-focus-event-propagation.html`
- `external/wpt/selection/contenteditable/collapse.html`
- `external/wpt/selection/contenteditable/cefalse-on-boundaries.html`
- `external/wpt/selection/crashtests/selection-modify-per-word-in-table-header-group.html`
- `external/wpt/selection/crashtests/selection-deleteFromDocument-after-audio-control-visible-when-selecting-audio-children.html`
- `external/wpt/selection/crashtests/find-whole-word-crash.html`
- `external/wpt/selection/crashtests/selection-modify-line-boundary-around-shadow.html`
- `external/wpt/selection/crashtests/table.html`
- `external/wpt/selection/crashtests/selection-modify-around-input.html`
- `external/wpt/selection/crashtests/selection-modify-line-next-to-input-and-make-it-invisible.html`
- `external/wpt/selection/crashtests/selection-modify-around-textarea.html`
- `external/wpt/selection/crashtests/selection-modify-line-from-optgroup-in-video-to-details-without-summary.html`
- `external/wpt/selection/crashtests/marquee-ua-shadow-slot-range-crash.html`
- `external/wpt/selection/crashtests/selection-setBaseAndExtent-from-label-to-end-of-audio-and-hide-audio-controls.html`
- `external/wpt/selection/crashtests/selection-modify-line-from-contenteditable-to-textarea.html`
- `external/wpt/selection/crashtests/selection-setBaseAndExtent-from-end-of-video-to-child-of-video.html`
- `external/wpt/selection/crashtests/selection-modify-word-left-with-selecting-editable-select.html`
- `external/wpt/selection/crashtests/selection-extend-into-input-from-inside-button.html`
- `external/wpt/selection/crashtests/selection-modify-extend-foward-line-across-video-in-html.html`
- `external/wpt/selection/crashtests/selection-deleteFromDocument-starting-from-details-ends-in-data.html`
- `external/wpt/selection/crashtests/selection-details-editor-ui.html`
- `external/wpt/selection/crashtests/selection-clip-crash.html`
- `external/wpt/selection/crashtests/selection-delete-list-item-crash.html`
- `external/wpt/selection/crashtests/selection-extend-to-area-after-attaching-shadow-to-scrollingElement.html`
- `external/wpt/selection/crashtests/selection-detached-range-find-crash.html`
- `external/wpt/selection/crashtests/selection-add-range-collapsed-in-unassigned-node-and-shadow-has-no-content.html`
- `external/wpt/selection/crashtests/find-soft-hyphen-crash.html`
- `external/wpt/selection/crashtests/focus-change-with-dirty-slot-assignment-crash.html`
- `external/wpt/selection/crashtests/selection-deleteFromDocument-after-extend-from-summary-to-outside-details.html`
- `external/wpt/selection/crashtests/move-track-from-video-after-selection-setBaseAndExtent-from-outside-video-to-before-track.html`
- `external/wpt/selection/crashtests/selection-setBaseAndExtent-video-in-shadow-and-another-shadowroot.html`
- `external/wpt/selection/crashtests/selection-setBaseAndExtent-unassigned-nodes-backward.html`
- `external/wpt/selection/crashtests/find-with-moving-iframe.html`
- `external/wpt/selection/crashtests/selection-modify-line-boundary-around-empty-details.html`
- `external/wpt/selection/crashtests/selection-modify-around-details-not-having-summary.html`
- `external/wpt/selection/crashtests/selection-from-svg-use-to-its-child.html`
- `external/wpt/selection/crashtests/selection-modify-line-into-svg-use.html`
- `external/wpt/selection/crashtests/selection-modify-extend-forward-on-option.html`
- `external/wpt/selection/crashtests/selection-modify-line-next-to-textarea.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-collapsed.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-later-become-slotted-content.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-range-update.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-dom-mutations-removal.html?mode=open`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-slot.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-anchor-focus-rescoping.tentative.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-direction.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-collapse-and-extend.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-isCollapsed.html`
- `external/wpt/selection/shadow-dom/tentative/Range-isPointInRange.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-deleteFromDocument-around-shadow.html`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges-dom-mutations-removal.html?mode=closed`
- `external/wpt/selection/shadow-dom/tentative/Selection-getComposedRanges.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-img.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-extend.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-6.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-5.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-4.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-1.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-3.html`
- `external/wpt/selection/shadow-dom/selection-at-nodes-not-part-of-flattened-tree.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-select-document.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-2.html`
- `external/wpt/selection/shadow-dom/cross-shadow-boundary-select-root.html`
- `external/wpt/selection/move-by-word-with-symbol.html`
- `external/wpt/selection/textcontrols/selectionchange-on-shadow-dom.html`
- `external/wpt/selection/textcontrols/click-input-after-iframe-focus.html`
- `external/wpt/selection/textcontrols/initial-selection-during-focus-event-propagation.html?element=password`
- `external/wpt/selection/textcontrols/initial-selection-during-focus-event-propagation.html?element=text`
- `external/wpt/selection/textcontrols/selectionchange.html`
- `external/wpt/selection/textcontrols/onselectionchange-content-attribute.html`
- `external/wpt/selection/textcontrols/focus.html`
- `external/wpt/selection/textcontrols/initial-selection-during-focus-event-propagation.html?element=textarea`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=7`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=character&editable=false`
- `external/wpt/selection/extend-00.html`
- `external/wpt/selection/canvas-click.html`
- `external/wpt/selection/modify.tentative.html`
- `external/wpt/selection/collapse-15.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=character&editable=false`
- `external/wpt/selection/getRangeAt.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=word&editable=true`
- `external/wpt/selection/extend-selection-in-shadow-tree.html`
- `external/wpt/selection/modify-extend-word-trailing-inline-block.tentative.html`
- `external/wpt/selection/caret-position-should-be-correct-while-moveup-movedown.html`
- `external/wpt/selection/modify-line-grid-basic.tentative.html`
- `external/wpt/selection/canvas-drag.html`
- `external/wpt/selection/selection-range-in-shadow-after-the-shadow-removed.tentative.html?mode=open`
- `external/wpt/selection/addRange-52.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=character&editable=true`
- `external/wpt/selection/fire-selectionchange-event-on-pressing-backspace.html`
- `external/wpt/selection/fire-selectionchange-event-on-textcontrol-element-on-pressing-backspace.html`
- `external/wpt/selection/getSelection.html`
- `external/wpt/selection/drag-selection-contenteditable-to-out-of-flow-user-select-none.html`
- `external/wpt/selection/selection-modify-extend-word-generated-content.html`
- `external/wpt/selection/addRange-24.html`
- `external/wpt/selection/stringifier.tentative.html`
- `external/wpt/selection/selectAllChildren.html`
- `external/wpt/selection/extend-20.html`
- `external/wpt/selection/selection-nested-video.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=word&editable=false`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=line&editable=false`
- `external/wpt/selection/collapse-30.html`
- `external/wpt/selection/addRange-12.html`
- `external/wpt/selection/selection-incremental-change-repaint.html`
- `external/wpt/selection/selection-shadow-dom-crash-print.html`
- `external/wpt/selection/addRange-36.html`
- `external/wpt/selection/toString-user-select-none.html`
- `external/wpt/selection/collapse-common-ancestor-3.html`
- `external/wpt/selection/script-and-style-elements.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=word&editable=true`
- `external/wpt/selection/selection-range-after-textcontrol-removed.html?textControl=number`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=word&editable=true`
- `external/wpt/selection/addRange-20.html`
- `external/wpt/selection/addRange-44.html`
- `external/wpt/selection/addRange-16.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=line&editable=false`
- `external/wpt/selection/selection-direction-on-single-click.html`
- `external/wpt/selection/extend-selection-backward-on-input.html`
- `external/wpt/selection/selection-range-after-textcontrol-removed.html?textControl=textarea`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=word&editable=true`
- `external/wpt/selection/addRange-40.html`
- `external/wpt/selection/addRange-48.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=word&editable=false`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=character&editable=false`
- `external/wpt/selection/fire-selectionchange-event-on-deleting-single-character-inside-inline-element.html`
- `external/wpt/selection/addRange-32.html`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=3`
- `external/wpt/selection/addRange.tentative.html`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=word&editable=false`
- `external/wpt/selection/modify-line-flex-row.tentative.html`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=1`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=line&editable=true`
- `external/wpt/selection/onselectionchange-on-distinct-text-controls.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=word&editable=false`
- `external/wpt/selection/modify-line-flex-column.tentative.html`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=2`
- `external/wpt/selection/range-larger-than-u32-crash.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=word&editable=true`
- `external/wpt/selection/collapse.htm`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=character&editable=false`
- `external/wpt/selection/selection-range-in-shadow-after-the-shadow-removed.tentative.html?mode=closed`
- `external/wpt/selection/move-by-word-korean.html`
- `external/wpt/selection/isCollapsed.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=character&editable=true`
- `external/wpt/selection/type.html`
- `external/wpt/selection/drag-out-of-floated-content.html`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=character&editable=true`
- `external/wpt/selection/addRange-28.html`
- `external/wpt/selection/selection-range-after-editinghost-removed.html`
- `external/wpt/selection/selection-range-painting-after-splitText.html?splitAt=8`
- `external/wpt/selection/deleteFromDocument-HTMLDetails.html`
- `external/wpt/selection/stringifier_editable_element.tentative.html`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=word&editable=false`
- `external/wpt/selection/collapse-45.html`
- `external/wpt/selection/removeAllRanges.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=character&editable=false`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=line&editable=true`
- `external/wpt/selection/selection-content-visibility-hidden.html`
- `external/wpt/selection/toString-br.tentative.html`
- `external/wpt/selection/collapse-common-ancestor-2.html`
- `external/wpt/selection/extend-exception.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=character&editable=true`
- `external/wpt/selection/document-selectionchange.html`
- `external/wpt/selection/addRange-00.html`
- `external/wpt/selection/move-paragraph-cross-editing-boundary.tentative.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=line&editable=true`
- `external/wpt/selection/select-end-of-line-image.tentative.html`
- `external/wpt/selection/Document-open.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-after-tbody.html?granularity=line&editable=false`
- `external/wpt/selection/drag-disabled-textarea-shadow-dom.html`
- `external/wpt/selection/extend-40.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=line&editable=false`
- `external/wpt/selection/onselectstart-on-key-in-contenteditable.html?preventDefault=yes`
- `external/wpt/selection/collapse-00.html`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=line&editable=true`
- `external/wpt/selection/selection-focused-element-becomes-nonfocusable.html`
- `external/wpt/selection/selection-select-all-move-input-crash.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=character&editable=false`
- `external/wpt/selection/move-selection-range-into-different-root.tentative.html`
- `external/wpt/selection/toString-ff-bug-001.html`
- `external/wpt/selection/move-paragraphboundary-cross-editing-boundary.tentative.html`
- `external/wpt/selection/addRange-08.html`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=character&editable=true`
- `external/wpt/selection/drag-selection-extend-to-user-select-none.html`
- `external/wpt/selection/idlharness.window.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=character&editable=true`
- `external/wpt/selection/collapse-common-ancestor-1.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=word&editable=false`
- `external/wpt/selection/deleteFromDocument.html`
- `external/wpt/selection/selection-modify-across-minimum-table.html?granularity=word&editable=true`
- `external/wpt/selection/removeRange.html`
- `external/wpt/selection/addRange-04.html`
- `external/wpt/selection/selection-modify-across-table-containing-tfoot-before-tbody.html?granularity=line&editable=true`
- `external/wpt/selection/setBaseAndExtent.html`
- `external/wpt/selection/onselectionchange-on-document.html`
- `external/wpt/selection/collapseToStartEnd.html`
- `external/wpt/selection/onselectstart-on-key-in-contenteditable.html?preventDefault=no`
- `external/wpt/selection/addRange-56.html`
- `external/wpt/selection/selection-modify-across-table-containing-caption.html?granularity=line&editable=false`
- `external/wpt/selection/anchor-removal.html`
- `external/wpt/selection/selection-modify-across-table-containing-col.html?granularity=line&editable=true`
- `external/wpt/selection/longpress-selection.html`
- `external/wpt/selection/addRange.htm`
- `external/wpt/selection/selection-range-after-textcontrol-removed.html?textControl=password`
- `external/wpt/selection/fire-selectionchange-event-on-document-if-textcontrol-element-is-in-shadow-tree.html`
- `external/wpt/selection/selection-range-after-textcontrol-removed.html?textControl=text`
- `external/wpt/selection/selection-modify-across-table-containing-thead.html?granularity=line&editable=false`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=true&command=justifyRight`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/inline-editing-host-has-placeholder-with-before-pseudo-element.html`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=forwarddelete&block=p`
- `external/wpt/editing/other/no-beforeinput-when-no-selection.html`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h2`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/double-click-range-selection-in-list-item.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=inline-block&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/html-text-copy-paste-of-anchor-with-href-in-content-editable.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=inline&command=insertParagraph`
- `external/wpt/editing/other/delete-object-fallback.html?forward`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/setting-value-of-textcontrol-immediately-after-hidden.html?editor=textarea&hide-target=parent`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=block&command=insertParagraph`
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=DesignMode&parent=b&child=i`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=inline-block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=list-item&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/insert-list-preserving-selection.tentative.html?styleWithCSS=false&command=insertUnorderedList`
- `external/wpt/editing/other/delete-object-fallback.html?block-content-range`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/inserttext-before-unnecessary-linebreak.html`
- `external/wpt/editing/other/delete-object-fallback.html?inside-forward`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=inline-block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=on&white-space=normal`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=forwardDeleteCommand&lineBreak=preformat`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=hilitecolor`
- `external/wpt/editing/other/delete-in-last-definition-list-item-when-parent-list-is-editing-host.html?action=Backspace`
- `external/wpt/editing/other/editing-around-select-element.tentative.html?forwardDelete`
- `external/wpt/editing/other/editing-div-outside-body.html?nothing`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=forecolor`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=backspace&block=blockquote`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=on&white-space=pre-wrap`
- `external/wpt/editing/other/keeping-attributes-at-joining-elements.tentative.html?method=backspace`
- `external/wpt/editing/other/delete.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=fontname`
- `external/wpt/editing/other/merge-span-with-style-after-forwarddelete-having-contenteditable.html`
- `external/wpt/editing/other/trailing-linebreak-of-inline-editing-host.tentative.html?linebreak=linefeed`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=table-cell&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/plain-text-copy-paste-of-paragraph-ending-with-non-layed-out-content.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h4`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=inline&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/delete-object-fallback.html?paragraph-control`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=subscript&stylesInserting=bold`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=inline&command=insertText`
- `external/wpt/editing/other/password-bidi-dblclick.html`
- `external/wpt/editing/other/delete-in-last-list-item-when-parent-list-is-editing-host.html?list=ol&action=Backspace`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/inserttext-last-mutation.html?whiteSpace=pre-wrap`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=nowrap&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=block&method=enter`
- `external/wpt/editing/other/data_transfer_on_input_event_with_insertfrompaste_type.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=off&white-space=pre`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=forwarddelete&block=div`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/paste-text-after-collapsible-white-space-whose-container-remove-non-first-children.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/editable-state-and-focus-in-shadow-dom-in-designMode.tentative.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=on&white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/legacy-edit-command.html?command=readonly&param=true`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/insert-paragraph-in-void-element.tentative.html`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre-wrap&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/undo-insertparagraph-after-moving-split-nodes.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=inline&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=strikethrough&stylesInserting=bold`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/paste-clipboard-change.tentative.html?id=text`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/paste-with-newline-three-times.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=table-cell&method=enter`
- `external/wpt/editing/other/setting-value-of-textcontrol-immediately-after-hidden.html?editor=input&hide-target=parent`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/delete-in-child-of-head.tentative.html?designMode=on&method=backspace`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/delete-in-shadow-hosted-in-body.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/typing-around-link-element-after-joining-paragraphs.html?action=Delete`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=on&white-space=pre-line`
- `external/wpt/editing/other/shadow_root_iteration_in_block_style.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/editing-style-of-range-around-void-element-child.tentative.html`
- `external/wpt/editing/other/link-boundaries-insertion.html`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=deleteCommand&lineBreak=br`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=inline-block&method=enter`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=backspace&block=div`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/inserttext-after-bold-in-font-face-monospace.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/createlink-in-text-control-after-container-query.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=table-cell&method=enter`
- `external/wpt/editing/other/paste-in-list-with-inline-style.tentative.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=inline-block&method=enter`
- `external/wpt/editing/other/delete-in-last-list-item-when-parent-list-is-editing-host.html?list=ol&action=Delete`
- `external/wpt/editing/other/merge-span-with-style-after-backspace-having-contenteditable.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=block&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=on&white-space=pre`
- `external/wpt/editing/other/copy-elements-with-css-vars.tentative.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/delete-object-fallback.html?inside-backward`
- `external/wpt/editing/other/restyle-textcontrol-during-beforeinput.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=false&command=justifyLeft`
- `external/wpt/editing/other/inserttext-last-mutation.html?whiteSpace=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=inline-block&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=inline&command=insertText`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=true&command=justifyCenter`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=table-cell&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=inline-block&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/double-click-range-selection-in-floating-list-item.html`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=select-boundary&block=p`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=off&white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=inline&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=on&white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/delete-in-inline-editing-host-under-shadow-root.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/edit-in-textcontrol-immediately-after-hidden.tentative.html?editor=input&hide-target=editor`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=inline-block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=block&method=enter`
- `external/wpt/editing/other/trailing-linebreak-of-inline-editing-host.tentative.html?linebreak=br`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/setting-value-of-textcontrol-immediately-after-hidden.html?editor=textarea&hide-target=editor`
- `external/wpt/editing/other/delete-in-last-list-item-when-parent-list-is-editing-host.html?list=ul&action=Delete`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=dt`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=inline-block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/insert-list-preserving-selection.tentative.html?styleWithCSS=true&command=insertUnorderedList`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/exec-command-with-text-editor.tentative.html?type=text`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/insert-space-at-beginning-of-wrapped-line.html`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=dd`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=inline&method=enter`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=block&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=list-item&method=enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=inline&command=insertText`
- `external/wpt/editing/other/mathml-html-serializtion-on-copy.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/copy-paste-in-styled-inline-editing-host.https.html`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=false&command=justifyCenter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=inline&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=inline&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/delete-editing-host.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/exec-command-with-text-editor.tentative.html?type=password`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=deleteCommand&lineBreak=preformat`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=list-item&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=inline&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=block&command=insertParagraph`
- `external/wpt/editing/other/insertlinebreak-with-white-space-style.tentative.html?nowrap`
- `external/wpt/editing/other/inserttext-last-mutation.html?whiteSpace=normal`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=italic`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=hilitecolor&stylesInserting=bold`
- `external/wpt/editing/other/delete-at-start-boundary-of-div-containing-hidden-select-element-with-non-editable-node.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=inline&command=insertParagraph`
- `external/wpt/editing/other/fire-selection-change-on-deleting-empty-element.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=forwarddelete&block=blockquote`
- `external/wpt/editing/other/br-tag-not-added-with-inline-root-editable-element.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=inline&command=insertText`
- `external/wpt/editing/other/end-key-with-wbr.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-non-splittable-element.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=inline-block&method=shift-enter`
- `external/wpt/editing/other/indent-preserving-selection.tentative.html?styleWithCSS=false`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=blockquote`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=inline&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=table-cell&method=shift-enter`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=true&command=justifyFull`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/body-should-not-deleted-even-if-empty.html`
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=DesignMode&child=b`
- `external/wpt/editing/other/editing-around-select-element.tentative.html?insertText`
- `external/wpt/editing/other/delete-object-fallback.html?inline-block-range`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=table-cell&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=off&white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre-wrap&command=insertText`
- `external/wpt/editing/other/insert-html-into-text-control.tentative.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=block&command=insertParagraph`
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=DesignMode&child=b`
- `external/wpt/editing/other/delete-in-child-of-head.tentative.html?designMode=off&method=forwarddelete`
- `external/wpt/editing/other/delete-object-fallback.html?nested-range`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre-line&command=insertText`
- `external/wpt/editing/other/legacy-edit-command.html?command=contentReadOnly&param=true`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=underline&stylesInserting=bold`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/legacy-edit-command.html?command=increaseFontSize`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=off&white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/edit-in-textcontrol-immediately-after-hidden.tentative.html?editor=textarea&hide-target=parent`
- `external/wpt/editing/other/legacy-edit-command.html?command=decreaseFontSize`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h5`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=fontsize`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/delete-in-child-of-html.tentative.html?designMode=on&method=backspace`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/delete-object-fallback.html?caret`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/removing-inline-style-specified-by-parent-block.tentative.html?b`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/paste_text_with_text_transform.html`
- `external/wpt/editing/other/legacy-edit-command.html?command=contentReadOnly&param=false`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre&right-white-space=normal`
- `external/wpt/editing/other/delete-object-fallback.html?undo-redo`
- `external/wpt/editing/other/outdent-preserving-selection.tentative.html?styleWithCSS=false`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=table-cell&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=block&command=insertParagraph`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=superscript&stylesInserting=bold`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/input-in-text-control-which-is-also-editing-host.tentative.html?textcontrol=textarea`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h6`
- `external/wpt/editing/other/removing-inline-style-specified-by-parent-block.tentative.html?u`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/copy-table-selection-ending-at-row-end-in-contenteditable.html`
- `external/wpt/editing/other/paste-clipboard-change.tentative.html?id=contenteditable`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=list-item&method=shift-enter`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold,italic&stylesInserting=strikethrough,underline`
- `external/wpt/editing/other/copy-table-selection-ending-at-row-end.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=h1`
- `external/wpt/editing/other/setting-value-of-textcontrol-immediately-after-hidden.html?editor=input&hide-target=editor`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=inline-block&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=inline&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=off&white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/outdent-preserving-selection.tentative.html?styleWithCSS=true`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=inline-block&command=insertText`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=forwardDeleteCommand&lineBreak=br`
- `external/wpt/editing/other/delete-at-end-boundary-of-div-followed-by-inline-element-containing-hidden-select-element-with-non-editable-node.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=off&white-space=normal`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=address`
- `external/wpt/editing/other/legacy-edit-command.html?command=getHTML`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=inline-block&command=insertText`
- `external/wpt/editing/other/delete-in-child-of-html.tentative.html?designMode=off&method=backspace`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h3`
- `external/wpt/editing/other/legacy-edit-command.html?command=heading&param=h1`
- `external/wpt/editing/other/inserttext-last-mutation.html?whiteSpace=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=BackspaceKey&lineBreak=preformat`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/exec-command-without-editable-element.tentative.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=inline&command=insertText`
- `external/wpt/editing/other/cloning-attributes-at-splitting-element.tentative.html`
- `external/wpt/editing/other/selectall-in-editinghost.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/typing-around-link-element-after-joining-paragraphs.html?action=Backspace`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=inline&command=insertText`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=div`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre&command=insertText`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=DeleteKey&lineBreak=br`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=inline&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/insertlinebreak-with-white-space-style.tentative.html?pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-line&display=inline&command=insertParagraph`
- `external/wpt/editing/other/editing-div-outside-body.html?html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=inline&method=enter`
- `external/wpt/editing/other/inline-editing-host-has-placeholder-with-after-pseudo-element.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=DesignMode&parent=b&child=i`
- `external/wpt/editing/other/delete-object-fallback.html?nested-cross-range`
- `external/wpt/editing/other/removing-inline-style-specified-by-parent-block.tentative.html?i`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/delete-in-last-list-item-when-parent-list-is-editing-host.html?list=ul&action=Backspace`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=false&command=justifyRight`
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=DesignMode`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=select-boundary&block=blockquote`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=false&command=justifyFull`
- `external/wpt/editing/other/selection-change-not-fired-if-selection-set-to-root.html`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=list-item&method=enter`
- `external/wpt/editing/other/insertlinebreak-with-white-space-style.tentative.html?pre-wrap`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=select-boundary&block=div`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=normal&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-line`
- `external/wpt/editing/other/typing-space-in-editable-button.tentative.html`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=h1`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=pre`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=article`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/delete-object-fallback.html?range`
- `external/wpt/editing/other/delete-in-child-of-head.tentative.html?designMode=on&method=forwarddelete`
- `external/wpt/editing/other/editable-state-and-focus-in-assigned-slot-dom.tentative.html`
- `external/wpt/editing/other/insert-br-tag-on-text-node-removal-with-non-editable-elements.html`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=DeleteKey&lineBreak=preformat`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=list-item&method=shift-enter`
- `external/wpt/editing/other/delete-in-child-of-html.tentative.html?designMode=on&method=forwarddelete`
- `external/wpt/editing/other/delete-without-unwrapping-first-line-of-child-block.html?method=BackspaceKey&lineBreak=br`
- `external/wpt/editing/other/legacy-edit-command.html?command=readonly&param=false`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=inline-block&command=insertText`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=italic&stylesInserting=bold`
- `external/wpt/editing/other/legacy-edit-command.html?command=insertBrOrReturn&param=false`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-line&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/editing-div-outside-body.html?div-in-body`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=off&white-space=pre`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=forecolor&stylesInserting=bold`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=block&method=enter`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=blockquote`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/editing-div-outside-body.html?designMode`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-wrap`
- `external/wpt/editing/other/removeformat_background_color.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/delete-in-child-of-head.tentative.html?designMode=off&method=backspace`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=block&command=insertParagraph`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=underline`
- `external/wpt/editing/other/join-pre-and-other-block.html?method=backspace&block=p`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=article`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=list-item&method=shift-enter`
- `external/wpt/editing/other/typing-around-link-element-at-collapsed-selection.tentative.html?target=DesignMode&parent=b`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/justify-preserving-selection.tentative.html?styleWithCSS=true&command=justifyLeft`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=inline-block&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=superscript`
- `external/wpt/editing/other/input-in-text-control-which-is-also-editing-host.tentative.html?textcontrol=password`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-line&display=inline&command=insertText`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=strikethrough`
- `external/wpt/editing/other/input-in-text-control-which-is-also-editing-host.tentative.html?textcontrol=text`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=dt`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre`
- `external/wpt/editing/other/delete-in-child-of-html.tentative.html?designMode=off&method=forwarddelete`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre-wrap&display=inline&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-line&right-white-space=pre-wrap`
- `external/wpt/editing/other/keeping-attributes-at-joining-elements.tentative.html?method=forwarddelete`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=inline&method=shift-enter`
- `external/wpt/editing/other/delete-object-fallback.html?inside-range`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=off&white-space=pre-line`
- `external/wpt/editing/other/exec-command-with-text-editor.tentative.html?type=textarea`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=div`
- `external/wpt/editing/other/insert-list-preserving-selection.tentative.html?styleWithCSS=false&command=insertOrderedList`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=list-item&method=enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=bold&stylesInserting=subscript`
- `external/wpt/editing/other/recursive-exec-command-calls.tentative.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=normal&display=block&method=shift-enter`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=nowrap&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/insertlinebreak-with-white-space-style.tentative.html?pre-line`
- `external/wpt/editing/other/editing-div-outside-body.html?body`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=address`
- `external/wpt/editing/other/insert-list-preserving-selection.tentative.html?styleWithCSS=true&command=insertOrderedList`
- `external/wpt/editing/other/copy-paste-before-non-editable.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=dd`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre&right-white-space=pre-wrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/extra-text-nodes.html`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/insert-text-with-surrogate-pairs.html`
- `external/wpt/editing/other/insertparagraph-with-white-space-style.tentative.html?white-space=pre-line&command=insertParagraph`
- `external/wpt/editing/other/editing-host-with-only-out-of-flow-child.html`
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=DesignMode`
- `external/wpt/editing/other/editing-around-select-element.tentative.html?delete`
- `external/wpt/editing/other/merge-span-with-style-after-pressing-enter-followed-by-backspace-in-contenteditable-div.html`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=normal&display=block&command=insertText`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=inline-block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/edit-in-textcontrol-immediately-after-hidden.tentative.html?editor=textarea&hide-target=editor`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-wrap&display=inline&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=span&white-space=pre&display=inline-block&command=insertParagraph`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/edit-in-textcontrol-immediately-after-hidden.tentative.html?editor=input&hide-target=parent`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=select-boundary&left-white-space=nowrap&right-white-space=pre-line`
- `external/wpt/editing/other/empty-elements-insertion.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-wrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre&right-white-space=pre-line`
- `external/wpt/editing/other/legacy-edit-command.html?command=insertBrOrReturn&param=true`
- `external/wpt/editing/other/empty-elements-insertion-padding.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=nowrap&right-white-space=normal`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=forwarddelete&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre-line&right-white-space=nowrap`
- `external/wpt/editing/other/restoration.html`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=normal&right-white-space=nowrap`
- `external/wpt/editing/other/cefalse-boundaries-deletion.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=nowrap`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre-line&display=table-cell&method=shift-enter`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=backspace&left-white-space=pre&right-white-space=nowrap`
- `external/wpt/editing/other/delete-object-fallback.html?pre-wrap-range`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/insertparagraph-in-inline-editing-host.tentative.html?white-space=pre&display=block&method=enter`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre-wrap&display=block&command=insertParagraph`
- `external/wpt/editing/other/insertparagraph-in-editing-host-cannot-have-div.tentative.html?host=p&white-space=pre&display=block&command=insertText`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=normal&right-white-space=pre-wrap`
- `external/wpt/editing/other/exec-command-never-throw-exceptions.tentative.html`
- `external/wpt/editing/other/inserthtml-do-not-preserve-inline-styles.html?stylesAtInsertionPoint=fontname&stylesInserting=bold`
- `external/wpt/editing/other/delete-in-last-definition-list-item-when-parent-list-is-editing-host.html?action=Delete`
- `external/wpt/editing/other/indent-preserving-selection.tentative.html?styleWithCSS=true`
- `external/wpt/editing/other/non-html-document.html`
- `external/wpt/editing/other/join-different-white-space-style-left-line-and-right-paragraph.html?method=forwarddelete&left-white-space=nowrap&right-white-space=pre`
- `external/wpt/editing/other/selectall-without-focus.html`
- `external/wpt/editing/other/insertparagraph-in-child-of-html.tentative.html?designMode=on&white-space=normal`
- `external/wpt/editing/other/insertparagraph-in-child-of-head.tentative.html?designMode=on&white-space=pre`
- `external/wpt/editing/other/typing-space-in-editable-summary.tentative.html`
- `external/wpt/editing/other/typing-around-link-element-at-non-collapsed-selection.tentative.html?target=DesignMode&parent=b`
- `external/wpt/editing/other/join-different-white-space-style-left-paragraph-and-right-line.html?method=backspace&left-white-space=normal&right-white-space=pre`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=select-boundary&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=forwarddelete&left-white-space=pre-wrap&right-white-space=pre-line`
- `external/wpt/editing/other/select-all-and-delete-in-html-element-having-contenteditable.html`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=true&block=li`
- `external/wpt/editing/other/formatblock-preserving-selection.tentative.html?styleWithCSS=false&block=li`
- `external/wpt/editing/other/join-different-white-space-style-paragraphs.html?method=backspace&left-white-space=pre-line&right-white-space=pre`
- `editing/deleting/delete-all-text-in-text-field-assertion.html`
- `editing/deleting/delete-last-char-in-table.html`
- `editing/deleting/delete-selection-001.html`
- `editing/deleting/backspace-merge-into-block.html`
- `editing/deleting/delete_only_secondlast_item.html`
- `editing/deleting/2610675-2.html`
- `editing/deleting/delete-br-011.html`
- `editing/deleting/5032066.html`
- `editing/deleting/merge_into_empty_block.html`
- `editing/deleting/delete_image.html`
- `editing/deleting/delete-br-001.html`
- `editing/deleting/merge_paragraph_from_p_with_style.html`
- `editing/deleting/merge-paragraph-from-span-with-style.html`
- `editing/deleting/delete_with_unfocused_selection.html`
- `editing/deleting/delete-inline-br.html`
- `editing/deleting/delete_with_redundant_space.html`
- `editing/deleting/delete_tab.html`
- `editing/deleting/delete-word-from-unstyled-div.html`
- `editing/deleting/merge-endOfParagraph.html`
- `editing/deleting/5847330-2.html`
- `editing/deleting/delete_with_enclosing_block.html`
- `editing/deleting/delete_br_after_block.html`
- `editing/deleting/5495723.html`
- `editing/deleting/transpose-empty.html`
- `editing/deleting/delete_and_retain_block.html`
- `editing/deleting/delete_line_end_ws.html`
- `editing/deleting/delete-line-010.html`
- `editing/deleting/delete_list_item.html`
- `editing/deleting/merge-unrendered-space.html`
- `editing/deleting/5890684.html`
- `editing/deleting/backspace-merge-two-paragraphs.html`
- `editing/deleting/delete-3928305-fix.html`
- `editing/deleting/delete-br-after-image.html`
- `editing/deleting/5206311-2.html`
- `editing/deleting/merge-no-br.html`
- `editing/deleting/delete-br-012.html`
- `editing/deleting/delete-table-cell-contents.html`
- `editing/deleting/delete-ligature-002.html`
- `editing/deleting/delete-many-lines-of-text.html`
- `editing/deleting/delete-element-with-fully-selected.html`
- `editing/deleting/delete_trailing_ws.html`
- `editing/deleting/delete_link_at_end_of_sentence.html`
- `editing/deleting/delete-button-background-image-none.html`
- `editing/deleting/2610675-1.html`
- `editing/deleting/display-table.html`
- `editing/deleting/delete-line-012.html`
- `editing/deleting/table-cells.html`
- `editing/deleting/smart-delete-003.html`
- `editing/deleting/list-item-1.html`
- `editing/deleting/merge_paragraph_with_presentation_elements.html`
- `editing/deleting/merge_span_with_style_after_forwarddelete_having_contenteditable.html`
- `editing/deleting/delete_at_end_of_cell.html`
- `editing/deleting/5290534.html`
- `editing/deleting/replace_text_in_node_preserving_markers_crash.html`
- `editing/deleting/delete-block-contents-004.html`
- `editing/deleting/delete-ligature-003.html`
- `editing/deleting/delete_block_merge_empty_line.html`
- `editing/deleting/in-visibly-empty-root.html`
- `editing/deleting/delete-line-break-between-paragraphs-with-same-style.html`
- `editing/deleting/delete_all_contents_with_link_crash.html`
- `editing/deleting/delete-across-blocks-with-uneditable-elements.html`
- `editing/deleting/delete-blockquote-large-offsets.html`
- `editing/deleting/merge-list-items-in-same-list.html`
- `editing/deleting/delete-before-block-table.html`
- `editing/deleting/2610675-3.html`
- `editing/deleting/delete-uneditable-style.html`
- `editing/deleting/delete-3800834-fix.html`
- `editing/deleting/merge-paragraph-from-address.html`
- `editing/deleting/merge-paragraphs-with-transparent-background.html`
- `editing/deleting/smart_editing_disabled.html`
- `editing/deleting/delete-listitem-003.html`
- `editing/deleting/delete_map_area.html`
- `editing/deleting/delete-non-static-position.html`
- `editing/deleting/4866671.html`
- `editing/deleting/merge_paragraph_into_h1.html`
- `editing/deleting/merge-paragraph-into-pre.html`
- `editing/deleting/delete-block-contents.html`
- `editing/deleting/delete-block-merge-contents-010.html`
- `editing/deleting/5115601.html`
- `editing/deleting/password-delete-contents.html`
- `editing/deleting/merge-paragraph-containing-noneditable.html`
- `editing/deleting/delete-line-008.html`
- `editing/deleting/5300379.html`
- `editing/deleting/delete_reply_test.html`
- `editing/deleting/forward-delete-empty-table-cell.html`
- `editing/deleting/delete-contiguous-ws-001.html`
- `editing/deleting/delete-start-block.html`
- `editing/deleting/delete_then_nbsp.html`
- `editing/deleting/forward-delete-key.html`
- `editing/deleting/whitespace-pre-1.html`
- `editing/deleting/delete-line-017.html`
- `editing/deleting/delete-across-editable-content-boundaries-1.html`
- `editing/deleting/smart-delete-002.html`
- `editing/deleting/4922367.html`
- `editing/deleting/delete-character-001.html`
- `editing/deleting/delete_at_paragraph_boundaries.html`
- `editing/deleting/delete-line-001.html`
- `editing/deleting/typing_one_character_delete_crash.html`
- `editing/deleting/deleting-line-break-preserves-underline-color.html`
- `editing/deleting/removeNodeCommand-assert.html`
- `editing/deleting/backspace-at-table-cell-beginning.html`
- `editing/deleting/smart-delete-001.html`
- `editing/deleting/skip-virama-001.html`
- `editing/deleting/merge-paragraph-with-style-from-rule.html`
- `editing/deleting/delete_ws_fixup.html`
- `editing/deleting/delete-across-editable-content-boundaries-3.html`
- `editing/deleting/backspace-avoid-preceding-style.html`
- `editing/deleting/merge-lists.html`
- `editing/deleting/delete-character-002.html`
- `editing/deleting/smart-delete-across-editable-boundaries.html`
- `editing/deleting/delete-before-block-image-1.html`
- `editing/deleting/5144139-2.html`
- `editing/deleting/5847330-1.html`
- `editing/deleting/delete_range_before_space.html`
- `editing/deleting/delete-to-end-of-paragraph.html`
- `editing/deleting/delete-br-in-last-table-cell.html`
- `editing/deleting/delete-line-016.html`
- `editing/deleting/5272440.html`
- `editing/deleting/merge_span_with_style_after_backspace_having_contenteditable.html`
- `editing/deleting/pruning_after_merge.html`
- `editing/deleting/delete_to_empty_row.html`
- `editing/deleting/listify-paragraph-inside-table-cell.html`
- `editing/deleting/delete_block_merge_whitespace.html`
- `editing/deleting/5369009.html`
- `editing/deleting/delete-block-table.html`
- `editing/deleting/460938.html`
- `editing/deleting/delete-across-editable-content-boundaries-2.html`
- `editing/deleting/merge-different-styles.html`
- `editing/deleting/delete-block-merge-contents-025.html`
- `editing/deleting/delete-and-cleanup.html`
- `editing/deleting/non-smart-delete.html`
- `editing/deleting/delete_by_word.html`
- `editing/deleting/delete_selection_ends_inside_empty_table_cell.html`
- `editing/deleting/maintain-style-after-delete.html`
- `editing/deleting/delete-ligature-001.html`
- `editing/deleting/delete-empty-table.html`
- `editing/deleting/delete-line-003.html`
- `editing/deleting/delete-character-003.html`
- `editing/deleting/delete-inserts-br-after-button.html`
- `editing/deleting/delete-surrogatepair.html`
- `editing/deleting/delete-line-004.html`
- `editing/deleting/delete-br-013.html`
- `editing/deleting/4875189.html`
- `editing/deleting/delete-line-002.html`
- `editing/deleting/backspace_after_contenteditable_false_elements.html`
- `editing/deleting/type-delete-after-quote.html`
- `editing/deleting/merge_paragraph_from_h6.html`
- `editing/deleting/5433862-1.html`
- `editing/deleting/delete-hr.html`
- `editing/deleting/forward-delete.html`
- `editing/deleting/merge-paragraphs-across-shadow-boundary.html`
- `editing/deleting/delete-at-start-or-end.html`
- `editing/deleting/merge-whitespace-pre.html`
- `editing/deleting/delete-and-undo.html`
- `editing/deleting/merge-paragraph-from-span-with-multiple-text-decoration.html`
- `editing/deleting/delete_block_merge_contents_1.html`
- `editing/deleting/delete-to-select-table.html`
- `editing/deleting/forward-delete-at-table-cell-ending.html`
- `editing/deleting/smart-delete-004.html`
- `editing/deleting/delete-line-005.html`
- `editing/deleting/paste-with-transparent-background-color.html`
- `editing/deleting/merge-paragraph-into-blockquote.html`
- `editing/deleting/merge-paragraph-from-listing.html`
- `editing/deleting/delete-svg-001.html`
- `editing/deleting/delete-preserves-inline-structure.html`
- `editing/deleting/delete-line-011.html`
- `editing/deleting/delete-at-paragraph-boundaries-011.html`
- `editing/deleting/delete_block_merge_end_of_line.html`
- `editing/deleting/merge-div-with-inline-style.html`
- `editing/deleting/delete-line-009.html`
- `editing/deleting/delete-line-006.html`
- `editing/deleting/delete-list-items-in-table-cell.html`
- `editing/deleting/delete_cell_contents.html`
- `editing/deleting/delete-before-block-image-2.html`
- `editing/deleting/delete_in_details_crash.html`
- `editing/deleting/delete-line-015.html`
- `editing/deleting/delete_after_span_ws.html`
- `editing/deleting/delete_after_block_image.html`
- `editing/deleting/backspace-merge-into-list-item.html`
- `editing/deleting/delete-selection-with-non-editable-end-crash.html`
- `editing/deleting/delete_select_all.html`
- `editing/deleting/delete_keep_style.html`
- `editing/deleting/delete-line-007.html`
- `editing/deleting/merge-div-from-span-with-style.html`
- `editing/deleting/delete_br.html`
- `editing/deleting/paragraph-in-preserveNewline.html`
- `editing/deleting/merge-at-end-of-document.html`
- `editing/deleting/delete-first-list-item.html`
- `editing/deleting/6026335.html`
- `editing/deleting/5168598.html`
- `editing/deleting/delete-mixed-editable-content-001.html`
- `editing/deleting/delete_selection_contains_table_row.html`
- `editing/deleting/smart-delete-across-editable-boundaries-2.html`
- `editing/deleting/4916235-1.html`
- `editing/deleting/delete-3608430-fix.html`
- `editing/deleting/delete-leading-ws-001.html`
- `editing/deleting/delete-line-break-before-underlined-content.html`

</details>

### Security review: Passed

- One new keyword-only CSS property parsed by the generated keyword path.
- The new code walks flat-tree ancestors and ranges of nodes already in the document, during selection, paint commit and editing operations that already require clean style and layout (the two editing hooks update layout first); it never passes a shadow root to FlatTreeTraversal, holds no raw pointers past the call, and adds one traced `Member<Node>` (the press node, cleared on mouse release and checked for isConnected before use) to SelectionController.
- A recursive call in SetNonDirectionalSelectionIfNeeded is bounded by an AutoReset guard.
- Text is built with StringBuilder from PlainText of sub-ranges whose order is checked before each range is made; DOM positions are only made from nodes in the range's own tree scope.
- No script runs during style or layout, no IPC, nothing crosses frames or origins, and copied text can only lose content, never gain any.
- Editing changes only widen a deletion to whole units inside the same editing host, or move an insertion point to just outside a unit.
- Independent review: ok.
- Every change reads or edits content in the selection's own document; flat-tree walks never leave it, and DOM ranges are mapped back to the shadow host, so text in a closed shadow root isn't exposed.
- The only references kept between events are traced Oilpan members, and a page that marks very large elements atomic slows selection only on its own page.
- Fixed before publishing: toString() could run past a range ending inside a skipped node, a stale press node from an old document could be used, and internal editing deletes (indent, lists, paragraph moves) no longer widen to whole units, so they can't lose a unit's content.

Ran 2026-12-25 03:53 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Passed**: web_tests (the proposal's tests and the patch's own): All 7 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/selection`.

Ran 2026-12-18 05:41 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.4 minutes.

8 tests: 7 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/selection/selection-copy-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>7 passed</summary>

- `wpt_internal/selection/selection-skip-script.html`
- `wpt_internal/selection/edge-cases.html`
- `wpt_internal/selection/selection-skip-pointer.html`
- `wpt_internal/selection/selection-atomic-script.html`
- `wpt_internal/selection/selection-parsing.html`
- `wpt_internal/selection/selection-atomic-pointer.html`
- `wpt_internal/selection/selection-atomic-keyboard.html`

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

- One new keyword-only CSS property parsed by the generated keyword path.
- The new code walks ancestors and ranges of nodes already in the document, during selection, paint commit and editing operations that already require clean style and layout; it holds no pointers past the call and adds no GC members.
- Text is built with StringBuilder from PlainText of sub-ranges whose order is checked before each EphemeralRange is made.
- No script runs during style or layout, no IPC, nothing crosses frames or origins, and copied text can only lose content, never gain any.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `edge-cases.html`: "extending by character goes past a skipped element as if it weren't rendered" takes focus out of any editor first.
  - Why: The synchronous subtests later in the file run before this one, and leave focus in an editor. The arrow keys then went to the editor, and the selection in the paragraph never moved. What the subtest expects is unchanged.
  - Spec: None: this was a mistake in the setup, and the spec says nothing about focus here.
- `selection-unaffected.html`: "controls in an element with selection: atomic (and skip) are focused and clicked as usual" has a second button after the box.
  - Why: The button under test was the last focusable element on the page, so where Tab went from it depended on the browser's own controls. In the test runner it came back to the same button. The checks for Tab and Shift+Tab are unchanged.
  - Spec: #property: the property doesn't change focus, so Tab goes to the next focusable element, and Shift+Tab comes back.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
