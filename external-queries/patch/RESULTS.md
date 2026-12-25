# External queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

93/600 proposal tests; web_tests: 1 tests ran as expected, 27 didn't: New failures: wpt_internal/external-queries/rules.html, wpt_internal/external-queries/api.https.html, wpt_internal/external-queries/not-blocking.https.html, wpt_internal/external-queries/rendering.https.html, wpt_internal/external-queries/conditions.https.html, wpt_internal/external-queries/csp-directives.https.html, wpt_internal/external-queries/csp.https.html, wpt_internal/external-queries/script.https.html, wpt_internal/external-queries/script-refresh.https.html, wpt_internal/external-queries/script-loading.https.html, wpt_internal/external-queries/api-responses.https.html, wpt_internal/external-queries/param-literal.https.html, wpt_internal/external-queries/script-asking.https.html, wpt_internal/external-queries/declarations.html, wpt_internal/external-queries/external-query-set.https.html, wpt_internal/external-queries/names.https.html, wpt_internal/external-queries/evaluation.https.html, wpt_internal/external-queries/timeout-and-display.https.html, wpt_internal/external-queries/api-request.https.html, wpt_internal/external-queries/api-request-parts.https.html, wpt_internal/external-queries/parsing.https.html, wpt_internal/external-queries/without-script.https.html, wpt_internal/external-queries/insecure-context.html, wpt_internal/external-queries/timeouts.https.html, wpt_internal/external-queries/abandoned.https.html, wpt_internal/external-queries/external-query-details.https.html, wpt_internal/external-queries/late-answers.https.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

56 tests: 1 passed, 1 skipped, 54 failed.

#### Didn't pass or didn't run

- `external-queries/tests/abandoned.https.html`: **failed** (0/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  optional: a late answer is ignored
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  optional: a late error is ignored
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  optional: a timeout that comes later is ignored
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  fallback: an answer after the swap period is ignored
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an abandoned question stays abandoned when its rules are removed and added again
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an abandoned question stays abandoned when a name with swap asks it
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  optional: a late answer from a module is ignored
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  conditions combine an abandoned question as an unknown value
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the request of an abandoned question finishes (optional: a &quot;should&quot;)
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/api.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] true and false answers
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question with no values
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] param() in if()
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a 404 status is an error: 404
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a 500 status with a valid body is an error: 500
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] another MIME type is an error: invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a result that isn&#39;t a boolean is an error: invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/not-blocking.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a pending question doesn&#39;t block scripts or delay DOMContentLoaded and load
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] rendering waits for a pending question no longer than its block period
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/rendering.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] block: the first frame waits for the answer: a &lt;style&gt; element
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for the answer: a &lt;link&gt;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for every answer
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for an error
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for a timeout
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for a query module
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the wait ends with the block period
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/conditions.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] true, false, and unknown combine as in media queries
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] @param-error with HTTP statuses
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the last declaration of a name wins, across style sheets
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] declarations count only at the top level and in true conditional group rules
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] param() asks only with values written literally in the style sheet
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] @param works nested in style rules, and before its name is declared
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] source names are tree-scoped
    step_wait_func: the shadow tree gets its answer Timed out waiting on condition</pre>

  </details>
- `wpt_internal/external-queries/csp-directives.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] @api is governed by connect-src
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @script is governed by script-src
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] both fall back to default-src
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] connect-src can allow one API by its URL
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] connect-src governs the URL that an API redirects to
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a policy can allow a module by URL, and not by nonce
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a policy can allow a module by the hash in its integrity()
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/csp.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] connect-src governs @api, and script-src governs @script
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/script.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a function that returns true answers true
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns false answers false
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns promise-true answers true
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns later-false answers false
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with truthy is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with nothing is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with promise-string is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/script-refresh.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] refresh() asks again once per frame, and the signal aborts when the module is no longer declared
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a module declared again after it was unloaded isn&#39;t run again, but watch() is called again
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/script-loading.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 56 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] a module is loaded when one of its questions is first needed
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the request is a module script&#39;s
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a module in a same-origin &lt;link&gt; style sheet
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] cross-origin(use-credentials) and referrer-policy() apply to the module&#39;s request
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a same-origin style sheet can declare a module on another origin
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a cross-origin module must allow CORS
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] integrity(): a module runs only if its contents match</pre>

  </details>
- `wpt_internal/external-queries/api-responses.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 69 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] {&quot;result&quot;: true}: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] {&quot;result&quot;: false}: false
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] white space around the object: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a byte order mark: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] other members before and after: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the last of two result members, as JSON is parsed: false
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a media type with parameters: true</pre>

  </details>
- `wpt_internal/external-queries/param-literal.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a value from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] one value of several from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a value from the fallback of var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the name from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the name and values from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] nothing but a comma from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a value from attr(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/rules.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 3 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] ExternalQuerySet, as its IDL says
    assert_not_equals: ExternalQuerySet is exposed on Window got disallowed value undefined
  [FAIL] ExternalQuery, as its IDL says
    assert_not_equals: ExternalQuery is exposed on Window got disallowed value undefined
  [FAIL] onchange, get(), and the members every rule has
    ExternalQuery is not defined
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/script-asking.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the function () =&gt; true: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function async () =&gt; true: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function () =&gt; Promise.resolve(Promise.resolve(true)): true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function () =&gt; new Promise((resolve) =&gt; setTimeout(resolve, 50, true)): true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function () =&gt; false: false
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function async () =&gt; false: false
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function () =&gt; {}: error: invalid
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/external-query-set.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] document.externalQueries
    ExternalQuerySet is not defined
  [FAIL] get() and the attributes of an unasked question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] status, answered, ready, and change events follow the question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] two names for one source get two objects, which report the same question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] when a name refers to another source, get() returns another object, and the first reports its own question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/names.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the last declaration of a name in a style sheet wins
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @api and @script share one set of names
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the last in document order wins, not the last that was added
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a declaration counts only while its @media is true, and each source is asked once
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param is a conditional group rule, so a declaration in it counts only while its condition is true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a style sheet that doesn&#39;t apply declares nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] constructed style sheets, once they are adopted
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/evaluation.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] @param: not, and, or, and nesting
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param: a pending question, an error, and an undeclared name are unknown
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param: a test that isn&#39;t valid is &lt;general-enclosed&gt;, which is unknown
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param: a prelude that isn&#39;t a condition never applies
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param-error: the kinds of error, with not, and, and or
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param-error: a pending question and an undeclared name are unknown
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param-error: a kind that isn&#39;t in the spec makes the test unknown
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/timeout-and-display.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a question that doesn&#39;t answer within timeout() is an error: timeout
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question that answers within timeout() is answered
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] with optional, a slow question is abandoned and stays unknown
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] with swap, a slow answer still applies
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question uses the modifiers of the declaration through which it was first asked
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/api-request.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] values are sent in one param, comma-separated, percent-encoded, with numbers as CSS serializes them
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the request has an Accept header, and the document as referrer for a &lt;style&gt; element
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a same-origin request sends cookies
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the same question, through any name or style sheet, is asked once
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question is asked once per document, even if its rules are removed and added again
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] declaring a source asks nothing, and a question is asked only when a style sheet needs it
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a rule added later asks the question then
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/api-request-parts.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the request for a &lt;style&gt; element&#39;s question
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the request to another origin
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the referrer is the style sheet that declares the source
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the Referer header names the style sheet that declares the source, not the one that asks
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] cross-origin(anonymous) asks with credentials mode same-origin
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] cross-origin(use-credentials) asks with credentials mode include
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] referrer-policy(no-referrer)
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/parsing.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the interfaces
    assert_equals: ExternalQuerySet expected &quot;function&quot; but got &quot;undefined&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/without-script.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a sandboxed frame without allow-scripts: @api works, and @script is unavailable
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a sandboxed frame with allow-scripts: both work
    assert_true: precondition: document.externalQueries exists expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/insecure-context.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] questions are unavailable outside a secure context
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a query module isn&#39;t fetched outside a secure context
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] an https: frame in a page that isn&#39;t a secure context isn&#39;t one either
    assert_true: precondition: document.externalQueries exists in the frame expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/timeouts.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] @api: the time from when the question was asked
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @api: the time includes the body, and a timeout aborts the fetch
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @api: without timeout(), there is no limit
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a test keeps the timeout of the declaration through which it was first asked, whatever name asks it later
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @script: a call that settles too late
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @script: a module that loads too late
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @script: a question that is asked again has the full time again
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/abandoned.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] optional: a late answer is ignored
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] optional: a late error is ignored
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] optional: a timeout that comes later is ignored
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] fallback: an answer after the swap period is ignored
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] an abandoned question stays abandoned when its rules are removed and added again
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] an abandoned question stays abandoned when a name with swap asks it
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] optional: a late answer from a module is ignored
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/declarations.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 118 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] declares --x: &quot;@api --x &#39;/x&#39;;&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@api --x url(/x);&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@api --x url( \\&quot;/x\\&quot; );&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@api --x\\&quot;/x\\&quot;;&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@script --x \\&quot;/x.js\\&quot;;&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@script --x url(/x.js);&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@API --x \\&quot;/x\\&quot;;&quot;</pre>

  </details>
- `wpt_internal/external-queries/external-query-details.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] get() knows a name as soon as a style sheet declares it
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] get() returns one object for each name and list of values
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] get() converts its arguments as its IDL says
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] get() and answered never ask a question that no style sheet asks
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] error, and how answered rejects, for each kind of error
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a false answer isn&#39;t an error
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] change events: how many, and what they are like
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/late-answers.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] no keyword: an answer after 4.5 seconds applies
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] swap: an answer after 4.5 seconds applies
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: an answer after 4.5 seconds applies
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] fallback: an answer after 1 second applies, when one with optional doesn&#39;t
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] fallback: an answer to a question asked again applies, however late
    assert_true: precondition: document.externalQueries exists expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external-queries/tests/timeouts.https.html`: **failed** (0/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  @api: the time from when the question was asked
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @api: the time includes the body, and a timeout aborts the fetch
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @api: without timeout(), there is no limit
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a test keeps the timeout of the declaration through which it was first asked, whatever name asks it later
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @script: a call that settles too late
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @script: a module that loads too late
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @script: a question that is asked again has the full time again
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/api-request-parts.https.html`: **failed** (0/46 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the request for a &lt;style&gt; element&#39;s question
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the request to another origin
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the referrer is the style sheet that declares the source
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the Referer header names the style sheet that declares the source, not the one that asks
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  cross-origin(anonymous) asks with credentials mode same-origin
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  cross-origin(use-credentials) asks with credentials mode include
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy(no-referrer)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy(no-referrer-when-downgrade)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy(same-origin)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy(origin)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy(strict-origin)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy(origin-when-cross-origin)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy(strict-origin-when-cross-origin)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy(unsafe-url)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  referrer-policy() controls the Referer header that the server gets
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  with cross-origin(use-credentials), a cross-origin API must allow credentials for the document&#39;s origin
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: no values leave the URL alone
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: no values and no query
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: a query is kept, with an &quot;&amp;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: an empty query gets no &quot;&amp;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: a param that is already in the query stays
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: commas between values, in order
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: a comma in a value is encoded
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: an empty string
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: empty strings
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: characters of a query are encoded
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: a space, a plus, and a percent sign
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: encodeURIComponent() leaves these
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: more characters that it encodes
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: UTF-8
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: numbers as CSS serializes them
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: large and small numbers have no exponent, and at most 6 decimals
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: a string that looks like a number is a string
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the query: a fragment in the source URL stays after the query
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a redirect is followed, as fetch() does
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a redirect to another origin needs CORS there
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an http: API is mixed content
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  without referrer-policy(), the default policies decide what the Referer header says
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the referrer of a style sheet on another origin is that style sheet
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  each question is its own request
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the same values written in other ways are the same question, and other modifiers don&#39;t make another one
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the same URL written in other ways is the same source
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  values that differ in type, number, or order are different questions
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  what makes a question needed: an @param rule or a param() test in a style sheet that applies, and nothing else
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a rule that is added with insertRule() asks its question
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  answers last for one document
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/api-request.https.html`: **failed** (0/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  values are sent in one param, comma-separated, percent-encoded, with numbers as CSS serializes them
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  the request has an Accept header, and the document as referrer for a &lt;style&gt; element
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a same-origin request sends cookies
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  the same question, through any name or style sheet, is asked once
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a question is asked once per document, even if its rules are removed and added again
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  declaring a source asks nothing, and a question is asked only when a style sheet needs it
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a rule added later asks the question then
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `external-queries/tests/api-responses.https.html`: **failed** (0/69 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  {&quot;result&quot;: true}: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  {&quot;result&quot;: false}: false
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  white space around the object: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a byte order mark: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  other members before and after: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the last of two result members, as JSON is parsed: false
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a media type with parameters: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a media type in capitals: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 201 status: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 299 status: false
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 300 status with a valid answer: error: 300
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 400 status with a valid answer: error: 400
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 401 status with a valid answer: error: 401
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 403 status with a valid answer: error: 403
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 410 status with a valid answer: error: 410
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 418 status with a valid answer: error: 418
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 429 status with a valid answer: error: 429
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 451 status with a valid answer: error: 451
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 500 status with a valid answer: error: 500
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 503 status with a valid answer: error: 503
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 599 status with a valid answer: error: 599
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 404 status with another media type and body: error: 404
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;application/json&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;text/plain&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;text/css&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;application/problem+json&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;application/external-query&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;application/external-query+xml&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;text/external-query+json&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;*/*&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the media type &quot;&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot; &quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;null&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;true&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;\&quot;true\&quot;&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;1&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;[]&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;[true]&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;[{\&quot;result\&quot;: true}]&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: null}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: 1}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: 0}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: \&quot;true\&quot;}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: \&quot;false\&quot;}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: [true]}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: {\&quot;result\&quot;: true}}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;Result\&quot;: true}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result \&quot;: true}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{result: true}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{&#39;result&#39;: true}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: True}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: true&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: true} x&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;result\&quot;: true,}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;__proto__\&quot;: {\&quot;result\&quot;: true}}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the body &quot;{\&quot;data\&quot;: {\&quot;result\&quot;: true}}&quot;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 204 status, which has no body: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a network error: error: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an ordinary JSON API on the document&#39;s own origin never answers a style sheet
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  without CORS, nothing of a cross-origin response is revealed, not even its status
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a question that is needed again keeps its answer
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a question that failed isn&#39;t asked again when its rules come back
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an answer with max-age=1 isn&#39;t asked again within seconds
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an answer with an Expires date a second from now isn&#39;t asked again within seconds
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an answer with max-age=0 isn&#39;t asked again within seconds
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an answer with no-store isn&#39;t asked again within seconds
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an answer with no freshness lifetime isn&#39;t asked again within seconds
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/api.https.html`: **failed** (0/14 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  true and false answers
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a question with no values
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  param() in if()
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a 404 status is an error: 404
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a 500 status with a valid body is an error: 500
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  another MIME type is an error: invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a result that isn&#39;t a boolean is an error: invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a body that isn&#39;t an object is an error: invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  an array is an error: invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a body that isn&#39;t JSON is an error: invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  no result member is an error: invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  members other than result are ignored
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a cross-origin API must allow CORS, or the question is unavailable
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a network error is unavailable
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `external-queries/tests/conditions.https.html`: **failed** (0/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  true, false, and unknown combine as in media queries
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  @param-error with HTTP statuses
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  the last declaration of a name wins, across style sheets
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  declarations count only at the top level and in true conditional group rules
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  param() asks only with values written literally in the style sheet
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  @param works nested in style rules, and before its name is declared
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  source names are tree-scoped
  step_wait_func: the shadow tree gets its answer Timed out waiting on condition</pre>

  </details>
- `external-queries/tests/csp-directives.https.html`: **failed** (0/9 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  @api is governed by connect-src
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @script is governed by script-src
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  both fall back to default-src
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  connect-src can allow one API by its URL
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  connect-src governs the URL that an API redirects to
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a policy can allow a module by URL, and not by nonce
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a policy can allow a module by the hash in its integrity()
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  &#39;strict-dynamic&#39; doesn&#39;t trust a module that a style sheet loads
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  with &#39;strict-dynamic&#39;, a hash still allows a module
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/csp.https.html`: **failed** (0/1 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  connect-src governs @api, and script-src governs @script
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `external-queries/tests/declarations.html`: **failed** (0/118 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  declares --x: &quot;@api --x &#39;/x&#39;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(/x);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url( \&quot;/x\&quot; );&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x\&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@script --x \&quot;/x.js\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@script --x url(/x.js);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@API --x \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@Script --x \&quot;/x.js\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x URL(\&quot;/x\&quot;);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api/**/--x/**/\&quot;/x\&quot;/**/;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api\n--x\n\&quot;/x\&quot;\n;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@\\61 pi --x \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --\\78 \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x \&quot;/x\&quot; block;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x \&quot;/x\&quot; swap;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x \&quot;/x\&quot; fallback;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x \&quot;/x\&quot; optional;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x \&quot;/x\&quot; Optional;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@script --x url(\&quot;/x.js\&quot;) block;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; timeout(1ms));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; timeout(.5s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; timeout(1e3ms));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; TIMEOUT(1S));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; timeout( 1s ));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; timeout(/**/1s/**/));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; timeout(calc(1s + 500ms)));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; cross-origin(anonymous));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; cross-origin(use-credentials));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; Cross-Origin(Anonymous));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(no-referrer));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(no-referrer-when-downgrade));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(same-origin));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(origin));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(strict-origin));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(origin-when-cross-origin));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(strict-origin-when-cross-origin));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(unsafe-url));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; REFERRER-POLICY(No-Referrer));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(origin) timeout(1s) cross-origin(anonymous));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; cross-origin(anonymous)timeout(1s)referrer-policy(origin));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@script --x url(\&quot;/x.js\&quot; integrity(\&quot;sha384-abc\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@script --x url(\&quot;/x.js\&quot; INTEGRITY(&#39;sha384-abc&#39;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@script --x url(\&quot;/x.js\&quot; timeout(1s) integrity(\&quot;sha384-abc\&quot;) referrer-policy(origin) cross-origin(use-credentials)) optional;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares --x: &quot;@api --x url(\&quot;/x\&quot; timeout(1s)) block;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api x \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api -x \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api \&quot;--x\&quot; \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api \&quot;/x\&quot; --x;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x --y \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x, --y \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x: \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x swap;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x 42;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x none;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot; \&quot;/y\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot;, \&quot;/y\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; \&quot;/y\&quot;);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot;) url(\&quot;/y\&quot;);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x (\&quot;/x\&quot;);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot; auto;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot; none;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot; swap swap;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot; block swap;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x swap \&quot;/x\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot; \&quot;swap\&quot;;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot;, swap;&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; swap);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot; {}&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@script --x \&quot;/x.js\&quot; { color: red; }&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x \&quot;/x\&quot; timeout(1s);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot;) timeout(1s);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(/x timeout(1s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(timeout(1s) \&quot;/x\&quot;);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot;, timeout(1s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(0s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(0ms));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(0));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(-1s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(-0.001ms));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(1));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(1px));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(50%));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(\&quot;1s\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout());&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(1s 2s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(1s, 2s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(none));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; cross-origin());&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; cross-origin(omit));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; cross-origin(same-origin));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; cross-origin(\&quot;anonymous\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; cross-origin(anonymous use-credentials));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; cross-origin);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; referrer-policy());&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(none));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(\&quot;origin\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(origin, no-referrer));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(1s) timeout(1s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; cross-origin(anonymous) cross-origin(anonymous));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; referrer-policy(origin) timeout(1s) referrer-policy(origin));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; integrity(\&quot;sha384-abc\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; no-such-modifier(1));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; timeout(1s) no-such-modifier(1));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; anonymous);&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; format(\&quot;json\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@api --x url(\&quot;/x\&quot; type(\&quot;application/json\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@script --x url(\&quot;/x.js\&quot; integrity(\&quot;sha384-abc\&quot;) integrity(\&quot;sha384-abc\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@script --x url(\&quot;/x.js\&quot; integrity(sha384-abc));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@script --x url(\&quot;/x.js\&quot; integrity());&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@script --x url(\&quot;/x.js\&quot; integrity(\&quot;sha384-abc\&quot; \&quot;sha384-def\&quot;));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@script --x url(\&quot;/x.js\&quot; no-such-modifier(1));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declares nothing: &quot;@script --x url(\&quot;/x.js\&quot; timeout(0s));&quot;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  source names are case-sensitive, and the end of the style sheet ends a declaration
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declarations count in conditional group rules, however deep (#declaring)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declarations are ignored in style rules, at any depth, and in rules that hold no rules of this kind (#declaring)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  declarations can come anywhere among the other rules
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/evaluation.https.html`: **failed** (0/14 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  @param: not, and, or, and nesting
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param: a pending question, an error, and an undeclared name are unknown
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param: a test that isn&#39;t valid is &lt;general-enclosed&gt;, which is unknown
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param: a prelude that isn&#39;t a condition never applies
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param-error: the kinds of error, with not, and, and or
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param-error: a pending question and an undeclared name are unknown
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param-error: a kind that isn&#39;t in the spec makes the test unknown
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param-error looks at every question asked of the source, whatever its values and through any name
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param-error is true as soon as one question fails, and unknown while others could still
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param-error asks nothing itself
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  nested rules, and param() combined with not, and, and or in if()
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  param() is false, and so not unknown, while pending, after an error, and for an undeclared name
  assert_true: precondition: document.externalQueries exists expected true got false
  PRECONDITION_FAILED  param() and param-error() in @when, where the browser has @when (#alt-when)
  this browser has no @when
  FAIL  the contents of @param take part in the cascade as those of @media do
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/external-query-details.https.html`: **failed** (0/13 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  get() knows a name as soon as a style sheet declares it
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  get() returns one object for each name and list of values
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  get() converts its arguments as its IDL says
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  get() and answered never ask a question that no style sheet asks
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  error, and how answered rejects, for each kind of error
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a false answer isn&#39;t an error
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  change events: how many, and what they are like
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  change events are trusted
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a change event fires in the same rendering that applies the answer
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  ready is a new promise when a question becomes pending, and fulfills when none is
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;ready&#39;)&quot;
  FAIL  ready fulfills after an error, and when a pending question is no longer needed
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  answered is a promise for the first answer
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an object belongs to one source, by kind and URL
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/external-query-set.https.html`: **failed** (0/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  document.externalQueries
  ExternalQuerySet is not defined
  FAIL  get() and the attributes of an unasked question
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  status, answered, ready, and change events follow the question
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  two names for one source get two objects, which report the same question
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  when a name refers to another source, get() returns another object, and the first reports its own question
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `external-queries/tests/without-script.https.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a sandboxed frame without allow-scripts: @api works, and @script is unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a sandboxed frame with allow-scripts: both work
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/insecure-context.html`: **failed** (0/3 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  questions are unavailable outside a secure context
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a query module isn&#39;t fetched outside a secure context
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an https: frame in a page that isn&#39;t a secure context isn&#39;t one either
  assert_true: precondition: document.externalQueries exists in the frame expected true got false</pre>

  </details>
- `external-queries/tests/names.https.html`: **failed** (0/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the last declaration of a name in a style sheet wins
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @api and @script share one set of names
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the last in document order wins, not the last that was added
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a declaration counts only while its @media is true, and each source is asked once
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  @param is a conditional group rule, so a declaration in it counts only while its condition is true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a style sheet that doesn&#39;t apply declares nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  constructed style sheets, once they are adopted
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an imported style sheet
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the source URL is relative to the style sheet: a string
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the source URL is relative to the style sheet: url()
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the source URL is relative to the style sheet: url(&quot;Γ&#199;&#170;&quot;) with a modifier
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a shadow tree finds a name declared in the document
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a shadow tree&#39;s own declaration comes first in it, and is seen nowhere else
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the same question in several shadow trees is asked once
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  each document asks for itself
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a later style sheet can point a name at another source
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a name whose declaration is removed is unknown
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/not-blocking.https.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a pending question doesn&#39;t block scripts or delay DOMContentLoaded and load
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  rendering waits for a pending question no longer than its block period
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `external-queries/tests/param-literal.https.html`: **failed** (0/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a value from var(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  one value of several from var(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a value from the fallback of var(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the name from var(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the name and values from var(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  nothing but a comma from var(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a value from attr(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a value from attr() with a type: false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a value from env(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a value from a nested if(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a value from a custom function: false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a whole param() from attr(): false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a whole if() in a custom property that a style sheet rule declared is literal
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a whole if() that script set on an element: false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a whole if() in an initial value that script registered: false, and asks nothing
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  nothing is substituted in @param
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  one question for many elements, and none with their attributes
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/parsing.https.html`: **failed** (40/41 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the interfaces
  assert_equals: ExternalQuerySet expected &quot;function&quot; but got &quot;undefined&quot;</pre>

  </details>
- `external-queries/tests/rendering.https.html`: **failed** (0/14 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  block: the first frame waits for the answer: a &lt;style&gt; element
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  block: the first frame waits for the answer: a &lt;link&gt;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  block: the first frame waits for every answer
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  block: the first frame waits for an error
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  block: the first frame waits for a timeout
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  block: the first frame waits for a query module
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  block: the wait ends with the block period
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  block: a module that waits for a frame doesn&#39;t wait forever (#cycle-render-blocking)
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  no keyword: the first frame doesn&#39;t wait for a slow answer
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  swap: the first frame doesn&#39;t wait for a slow answer
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  fallback: the first frame doesn&#39;t wait for a slow answer
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  optional: the first frame doesn&#39;t wait for a slow answer
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a style sheet that script adds after the page has rendered never holds up rendering
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a question that never answers doesn&#39;t delay the load event of its &lt;link&gt;, or of the document (#not-blocking)
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/rules.html`: **failed** (53/56 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  ExternalQuerySet, as its IDL says
  assert_not_equals: ExternalQuerySet is exposed on Window got disallowed value undefined
  FAIL  ExternalQuery, as its IDL says
  assert_not_equals: ExternalQuery is exposed on Window got disallowed value undefined
  FAIL  onchange, get(), and the members every rule has
  ExternalQuery is not defined</pre>

  </details>
- `external-queries/tests/script-asking.https.html`: **failed** (0/44 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  the function () =&gt; true: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function async () =&gt; true: true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; Promise.resolve(Promise.resolve(true)): true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; new Promise((resolve) =&gt; setTimeout(resolve, 50, true)): true
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; false: false
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function async () =&gt; false: false
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; {}: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; null: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; 0: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; 1: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; NaN: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; &#39;&#39;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; &#39;true&#39;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; &#39;false&#39;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; []: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; ({}): error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; ({ result: true }): error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; new Boolean(true): error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; Symbol(&#39;true&#39;): error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; 1n: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; () =&gt; true: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; { throw true; }: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; { throw new Error(&#39;thrown&#39;); }: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; Promise.reject(true): error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function () =&gt; Promise.reject(new Error(&#39;rejected&#39;)): error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function async () =&gt; undefined: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function async () =&gt; 1: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function async () =&gt; &#39;true&#39;: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function async () =&gt; null: error: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function is called once for each question, with its values as arguments
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function is called in a task, never during style or layout
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the function isn&#39;t called in a microtask
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a question that is needed after the module has loaded doesn&#39;t wait for a rendering
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  watch() is called once, before the questions, with refresh() and a signal
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module with no watch export answers
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module with a watch export that isn&#39;t a function answers
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  refresh() asks every question of the module again, and each new answer applies
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  refresh() asks just after the animation frame callbacks of the next rendering
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module is asked at most once per frame, however often it calls refresh()
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a question whose call hasn&#39;t settled keeps its state, and is asked again after it settles
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the signal is aborted when the last @script rule for the module goes, and not before
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an answer that arrives while the module is unloaded is ignored, and the question is asked when it is back
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module can insert rules that ask it more questions
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a question that depends on its own answer flips, and doesn&#39;t hang the page
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/script-loading.https.html`: **failed** (0/56 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a module is loaded when one of its questions is first needed
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the request is a module script&#39;s
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module in a same-origin &lt;link&gt; style sheet
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  cross-origin(use-credentials) and referrer-policy() apply to the module&#39;s request
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a same-origin style sheet can declare a module on another origin
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a cross-origin module must allow CORS
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  integrity(): a module runs only if its contents match
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the modules that a query module imports need no opt-in, and integrity() doesn&#39;t apply to them
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?1: opted in
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module:  ?1 : opted in
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?1;v=2: opted in
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?1; a; b=&quot;x&quot;; c=?0: opted in
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: (no header): unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: : unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?0: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: 1: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: true: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: &quot;?1&quot;: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?1, ?1: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?1, ?0: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?1 x: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?1;: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: (?1): unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: :?1:: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ? 1: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?11: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: ?1;A=1: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  External-Query-Module: yes: unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module in a data: URL is unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module in a blob: URL is unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module in a javascript: URL is unavailable, and never runs
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module that didn&#39;t opt in runs nothing, not even what it imports
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  the header is checked after redirects
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module that the page has already imported isn&#39;t fetched or run again
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module that the page imported, but that didn&#39;t opt in, is unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a style sheet that names a module that didn&#39;t opt in doesn&#39;t stop the page from importing it
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  two names for one module share its questions
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 404 status, with the header: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a 500 status, with the header: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a network error: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a media type that isn&#39;t JavaScript&#39;s: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a syntax error: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an import that fails: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an import of a name that doesn&#39;t exist: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a top-level await that rejects: unavailable
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  no default export: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  an empty module: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a default export of true: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a default export of an object: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a default export of a promise of a function: invalid
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a module can use top-level await, and its function can be async
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a style sheet from another origin can&#39;t declare a query module, even when it is served with CORS
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a style sheet from another origin can&#39;t declare a query module when a same-origin style sheet imports it
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a same-origin URL that redirects to another origin&#39;s style sheet can&#39;t declare a query module: &lt;link&gt;
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a same-origin URL that redirects to another origin&#39;s style sheet can&#39;t declare a query module: @import
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  a constructed style sheet can declare a query module
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `external-queries/tests/script-refresh.https.html`: **failed** (0/2 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  refresh() asks again once per frame, and the signal aborts when the module is no longer declared
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a module declared again after it was unloaded isn&#39;t run again, but watch() is called again
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `external-queries/tests/script.https.html`: **failed** (0/17 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a function that returns true answers true
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a function that returns false answers false
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a function that returns promise-true answers true
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a function that returns later-false answers false
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a function that answers with truthy is invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a function that answers with nothing is invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a function that answers with promise-string is invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a function that answers with throw is invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a function that answers with reject is invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  values are passed as JavaScript strings and numbers
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a default export that isn&#39;t a function makes every question invalid
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a module that fails to evaluate makes every question unavailable
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a module that doesn&#39;t exist makes every question unavailable
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a module served without External-Query-Module: ?1 makes every question unavailable
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a module runs once, in the document&#39;s module map, and watch() gets a function and a signal
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  an @script rule in a style sheet from another origin is unavailable
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  in a document without script, questions to a module are unavailable
  step_wait_func: an answer or an error Timed out waiting on condition</pre>

  </details>
- `external-queries/tests/timeout-and-display.https.html`: **failed** (0/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  a question that doesn&#39;t answer within timeout() is an error: timeout
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a question that answers within timeout() is answered
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  with optional, a slow question is abandoned and stays unknown
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  with swap, a slow answer still applies
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  FAIL  a question uses the modifiers of the declaration through which it was first asked
  promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `external-queries/tests/late-answers.https.html`: **failed** (0/5 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  no keyword: an answer after 4.5 seconds applies
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  swap: an answer after 4.5 seconds applies
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  block: an answer after 4.5 seconds applies
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  fallback: an answer after 1 second applies, when one with optional doesn&#39;t
  assert_true: precondition: document.externalQueries exists expected true got false
  FAIL  fallback: an answer to a question asked again applies, however late
  assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/external-queries-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>1 passed</summary>

- `wpt_internal/external-queries/edge-cases.html`

</details>

### Memory safety: Not passed

529 tests ran as expected, 34 didn't: 7 of them also fail without the feature. New failures: wpt_internal/external-queries/api-request.https.html, wpt_internal/external-queries/rules.html, wpt_internal/external-queries/not-blocking.https.html, wpt_internal/external-queries/csp-directives.https.html, wpt_internal/external-queries/abandoned.https.html, wpt_internal/external-queries/external-query-set.https.html, wpt_internal/external-queries/conditions.https.html, wpt_internal/external-queries/late-answers.https.html, wpt_internal/external-queries/names.https.html, wpt_internal/external-queries/timeouts.https.html, wpt_internal/external-queries/declarations.html, wpt_internal/external-queries/api-responses.https.html, wpt_internal/external-queries/insecure-context.html, wpt_internal/external-queries/api-request-parts.https.html, wpt_internal/external-queries/script-refresh.https.html, wpt_internal/external-queries/script-asking.https.html, wpt_internal/external-queries/rendering.https.html, wpt_internal/external-queries/script.https.html, wpt_internal/external-queries/parsing.https.html, wpt_internal/external-queries/script-loading.https.html, wpt_internal/external-queries/evaluation.https.html, wpt_internal/external-queries/external-query-details.https.html, wpt_internal/external-queries/timeout-and-display.https.html, wpt_internal/external-queries/param-literal.https.html, wpt_internal/external-queries/csp.https.html, wpt_internal/external-queries/without-script.https.html, wpt_internal/external-queries/api.https.html

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

564 tests: 527 passed, 1 skipped, 2 expected failures, 7 known failures, 27 failed.

#### Didn't pass or didn't run

- `wpt_internal/external-queries/script.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a function that returns true answers true
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns false answers false
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns promise-true answers true
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns later-false answers false
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with truthy is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with nothing is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with promise-string is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/api.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] true and false answers
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question with no values
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] param() in if()
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a 404 status is an error: 404
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a 500 status with a valid body is an error: 500
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] another MIME type is an error: invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a result that isn&#39;t a boolean is an error: invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/without-script.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a sandboxed frame without allow-scripts: @api works, and @script is unavailable
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a sandboxed frame with allow-scripts: both work
    assert_true: precondition: document.externalQueries exists expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/csp.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] connect-src governs @api, and script-src governs @script
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/param-literal.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a value from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] one value of several from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a value from the fallback of var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the name from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the name and values from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] nothing but a comma from var(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a value from attr(): false, and asks nothing
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/timeout-and-display.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a question that doesn&#39;t answer within timeout() is an error: timeout
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question that answers within timeout() is answered
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] with optional, a slow question is abandoned and stays unknown
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] with swap, a slow answer still applies
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question uses the modifiers of the declaration through which it was first asked
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/external-query-details.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] get() knows a name as soon as a style sheet declares it
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] get() returns one object for each name and list of values
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] get() converts its arguments as its IDL says
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] get() and answered never ask a question that no style sheet asks
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] error, and how answered rejects, for each kind of error
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a false answer isn&#39;t an error
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] change events: how many, and what they are like
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/evaluation.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] @param: not, and, or, and nesting
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param: a pending question, an error, and an undeclared name are unknown
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param: a test that isn&#39;t valid is &lt;general-enclosed&gt;, which is unknown
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param: a prelude that isn&#39;t a condition never applies
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param-error: the kinds of error, with not, and, and or
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param-error: a pending question and an undeclared name are unknown
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param-error: a kind that isn&#39;t in the spec makes the test unknown
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/script-loading.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 56 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] a module is loaded when one of its questions is first needed
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the request is a module script&#39;s
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a module in a same-origin &lt;link&gt; style sheet
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] cross-origin(use-credentials) and referrer-policy() apply to the module&#39;s request
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a same-origin style sheet can declare a module on another origin
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a cross-origin module must allow CORS
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] integrity(): a module runs only if its contents match</pre>

  </details>
- `wpt_internal/external-queries/parsing.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the interfaces
    assert_equals: ExternalQuerySet expected &quot;function&quot; but got &quot;undefined&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/rendering.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] block: the first frame waits for the answer: a &lt;style&gt; element
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for the answer: a &lt;link&gt;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for every answer
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for an error
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for a timeout
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the first frame waits for a query module
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: the wait ends with the block period
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/script-refresh.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] refresh() asks again once per frame, and the signal aborts when the module is no longer declared
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a module declared again after it was unloaded isn&#39;t run again, but watch() is called again
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/api-request-parts.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the request for a &lt;style&gt; element&#39;s question
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the request to another origin
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the referrer is the style sheet that declares the source
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the Referer header names the style sheet that declares the source, not the one that asks
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] cross-origin(anonymous) asks with credentials mode same-origin
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] cross-origin(use-credentials) asks with credentials mode include
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] referrer-policy(no-referrer)
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/script-asking.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the function () =&gt; true: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function async () =&gt; true: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function () =&gt; Promise.resolve(Promise.resolve(true)): true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function () =&gt; new Promise((resolve) =&gt; setTimeout(resolve, 50, true)): true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function () =&gt; false: false
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function async () =&gt; false: false
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the function () =&gt; {}: error: invalid
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/api-responses.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 69 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] {&quot;result&quot;: true}: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] {&quot;result&quot;: false}: false
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] white space around the object: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a byte order mark: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] other members before and after: true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the last of two result members, as JSON is parsed: false
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a media type with parameters: true</pre>

  </details>
- `wpt_internal/external-queries/api-request.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] values are sent in one param, comma-separated, percent-encoded, with numbers as CSS serializes them
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the request has an Accept header, and the document as referrer for a &lt;style&gt; element
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a same-origin request sends cookies
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the same question, through any name or style sheet, is asked once
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question is asked once per document, even if its rules are removed and added again
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] declaring a source asks nothing, and a question is asked only when a style sheet needs it
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a rule added later asks the question then
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/rules.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 3 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] ExternalQuerySet, as its IDL says
    assert_not_equals: ExternalQuerySet is exposed on Window got disallowed value undefined
  [FAIL] ExternalQuery, as its IDL says
    assert_not_equals: ExternalQuery is exposed on Window got disallowed value undefined
  [FAIL] onchange, get(), and the members every rule has
    ExternalQuery is not defined
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/not-blocking.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a pending question doesn&#39;t block scripts or delay DOMContentLoaded and load
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] rendering waits for a pending question no longer than its block period
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/csp-directives.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] @api is governed by connect-src
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @script is governed by script-src
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] both fall back to default-src
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] connect-src can allow one API by its URL
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] connect-src governs the URL that an API redirects to
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a policy can allow a module by URL, and not by nonce
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a policy can allow a module by the hash in its integrity()
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/insecure-context.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] questions are unavailable outside a secure context
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a query module isn&#39;t fetched outside a secure context
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] an https: frame in a page that isn&#39;t a secure context isn&#39;t one either
    assert_true: precondition: document.externalQueries exists in the frame expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/external-query-set.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] document.externalQueries
    ExternalQuerySet is not defined
  [FAIL] get() and the attributes of an unasked question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] status, answered, ready, and change events follow the question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] two names for one source get two objects, which report the same question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] when a name refers to another source, get() returns another object, and the first reports its own question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/abandoned.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] optional: a late answer is ignored
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] optional: a late error is ignored
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] optional: a timeout that comes later is ignored
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] fallback: an answer after the swap period is ignored
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] an abandoned question stays abandoned when its rules are removed and added again
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] an abandoned question stays abandoned when a name with swap asks it
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] optional: a late answer from a module is ignored
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/late-answers.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] no keyword: an answer after 4.5 seconds applies
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] swap: an answer after 4.5 seconds applies
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] block: an answer after 4.5 seconds applies
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] fallback: an answer after 1 second applies, when one with optional doesn&#39;t
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] fallback: an answer to a question asked again applies, however late
    assert_true: precondition: document.externalQueries exists expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/names.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the last declaration of a name in a style sheet wins
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @api and @script share one set of names
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] the last in document order wins, not the last that was added
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a declaration counts only while its @media is true, and each source is asked once
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @param is a conditional group rule, so a declaration in it counts only while its condition is true
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a style sheet that doesn&#39;t apply declares nothing
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] constructed style sheets, once they are adopted
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/timeouts.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] @api: the time from when the question was asked
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @api: the time includes the body, and a timeout aborts the fetch
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @api: without timeout(), there is no limit
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] a test keeps the timeout of the declaration through which it was first asked, whatever name asks it later
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @script: a call that settles too late
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @script: a module that loads too late
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] @script: a question that is asked again has the full time again
    assert_true: precondition: document.externalQueries exists expected true got false</pre>

  </details>
- `wpt_internal/external-queries/declarations.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Found 118 FAIL, 0 TIMEOUT, 0 NOTRUN.
  [FAIL] declares --x: &quot;@api --x &#39;/x&#39;;&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@api --x url(/x);&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@api --x url( \\&quot;/x\\&quot; );&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@api --x\\&quot;/x\\&quot;;&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@script --x \\&quot;/x.js\\&quot;;&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@script --x url(/x.js);&quot;
    assert_true: precondition: document.externalQueries exists expected true got false
  [FAIL] declares --x: &quot;@API --x \\&quot;/x\\&quot;;&quot;</pre>

  </details>
- `wpt_internal/external-queries/conditions.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] true, false, and unknown combine as in media queries
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] @param-error with HTTP statuses
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the last declaration of a name wins, across style sheets
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] declarations count only at the top level and in true conditional group rules
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] param() asks only with values written literally in the style sheet
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] @param works nested in style rules, and before its name is declared
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] source names are tree-scoped
    step_wait_func: the shadow tree gets its answer Timed out waiting on condition</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/style-range-var-in-function-change.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [29760:52300:1224/225201.373:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/style-range-dynamic.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [4852:10492:1224/224934.888:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/style-container-viewport-unit-invalidation.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [35048:27148:1224/224842.030:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [49196:24432:1224/224852.477:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/style-container-size-unit-invalidation.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [15980:56088:1224/225118.678:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	content_shell!base::debug::CollectStackTrace [0x7ff66fdb5cba+3a] (D:\src\chromium\src\base\debug\stack_trace_win.cc:428)
  STDERR: 	content_shell!base::debug::StackTrace::StackTrace [0x7ff66fddae5b+24b] (D:\src\chromium\src\base\debug\stack_trace.cc:281)
  STDERR: 	content_shell!logging::LogMessage::Flush [0x7ff66ffe8583+2c3] (D:\src\chromium\src\base\logging.cc:688)
  STDERR: 	content_shell!logging::LogMessage::~LogMessage [0x7ff66ffe8076+36] (D:\src\chromium\src\base\logging.cc:678)
  STDERR: 	content_shell!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff6700493dc+9c] (D:\src\chromium\src\base\check.cc:187)
  STDERR: 	content_shell!logging::CheckError::~CheckError [0x7ff670048268+78] (D:\src\chromium\src\base\check.cc:352)
  STDERR: 	content_shell!blink::MediaQueryFeatureExpNode::Name [0x7ff67a97cb47+167]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::EvalFeature [0x7ff67a979d0c+86c]
  STDERR: 	content_shell!blink::MediaQueryEvaluator::Eval [0x7ff67a95ed1e+2ee]
  STDERR: 	content_shell!blink::ContainerQueryEvaluator::Eval [0x7ff67b2a0bd8+328]
  STDERR: 	content_shell!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ff67b29db84+314]
  STDERR: 	content_shell!blink::ContainerQueryEvaluator::EvalAndAdd [0x7ff67b29c89d+79d]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style-range-negative.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [26876:36520:1224/224909.235:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/at-container-style-parsing.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [10832:8480:1224/225019.856:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/at-supports-namespace-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EBC02103B78 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-style-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02108128 URL: about:blank?reset-web-test</pre>

  </details>
- `wpt_internal/external-queries/external-queries-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>527 passed</summary>

- `wpt_internal/external-queries/edge-cases.html`
- `external/wpt/css/css-conditional/at-supports-content-001.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-012.html`
- `external/wpt/css/css-conditional/container-queries/multiple-conditions-001.html`
- `external/wpt/css/css-conditional/container-queries/never-match-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-fallback.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos.html`
- `external/wpt/css/css-conditional/container-queries/conditional-container-status.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-nested-dialog.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`
- `external/wpt/css/css-conditional/container-queries/container-name-parsing.html`
- `external/wpt/css/css-conditional/container-queries/counters-flex-circular.html`
- `external/wpt/css/css-conditional/container-queries/container-type-parsing.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-remove-insert-evaluator-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dirty-rowgroup-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-591937781-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-nested-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-query-nested-oof-invalidation-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-custom-highlight-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/force-sibling-style-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/iframe-init-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/orthogonal-replaced-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/size-change-during-transition-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1429955-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-in-canvas-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-display-none-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-372358471-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-491994185-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/canvas-as-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-multicol-inside-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/focus-inside-content-visibility-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-346264227-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/mathml-container-type-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-resource-in-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1362391-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/marker-gcs-after-disconnect-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-text-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-004-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/remove-dom-child-change-style.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/math-block-container-child-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-quotes-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-placeholder-inline-size-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/br-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-439886903-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-type-change-chrome-legacy-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-385317081-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1505250-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-005-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1346969-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-589815788-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-column-group-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/outdent-style-query-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-element-disconnect-skipped-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/reversed-ol-crash.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-hv.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-button-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot-after-scroll.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-snapped.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-absolute-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-none.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wheel-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-home-end-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-mouse-drag-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-both.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-axis.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-pu-pd-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-target-query-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-containment.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-track-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/multiple-scroll-state-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-relative-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-computed.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-001.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-user-touch-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-spacebar-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-multiple-scrollers.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-stuck.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-writing-direction.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-arrow-key-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-scrollable.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-snap-changing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-body.html`
- `external/wpt/css/css-conditional/container-queries/auto-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-003.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-size-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-007.html`
- `external/wpt/css/css-conditional/container-queries/container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/style-negation-with-container-name.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event.html`
- `external/wpt/css/css-conditional/container-queries/container-units-svglength.html`
- `external/wpt/css/css-conditional/container-queries/layout-dependent-focus.html`
- `external/wpt/css/css-conditional/container-queries/container-for-cue.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-ineligible-container.html`
- `external/wpt/css/css-conditional/container-queries/query-content-box.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-tainted.html`
- `external/wpt/css/css-conditional/container-queries/container-units-content-box.html`
- `external/wpt/css/css-conditional/container-queries/table-inside-container-changing-display.html`
- `external/wpt/css/css-conditional/container-queries/aspect-ratio-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/grid-container.html`
- `external/wpt/css/css-conditional/container-queries/nested-style-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation-after-load.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment-vertical-rl.html`
- `external/wpt/css/css-conditional/container-queries/container-units-animation.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-style-query-descendant-restyle.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-nested-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/at-container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/chrome-legacy-skip-recalc.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-inline.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-animation.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-container-box-tree-changes.html`
- `external/wpt/css/css-conditional/container-queries/iframe-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-001.html`
- `external/wpt/css/css-conditional/container-queries/container-units-computational-independence.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-multiline-var.html`
- `external/wpt/css/css-conditional/container-queries/multicol-container-001.html`
- `external/wpt/css/css-conditional/container-queries/sibling-layout-dependency.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-003.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-004.html`
- `external/wpt/css/css-conditional/container-queries/multicol-inside-container.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-size.html`
- `external/wpt/css/css-conditional/container-queries/container-nested.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-slotted-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-name-computed.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-004.html`
- `external/wpt/css/css-conditional/container-queries/style-query-no-cycle.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-bfc-floats.html`
- `external/wpt/css/css-conditional/container-queries/animation-custom-property-style-query.html`
- `external/wpt/css/css-conditional/container-queries/unsupported-axis.html`
- `external/wpt/css/css-conditional/container-queries/container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/style-query-change-with-ancestor-zoom.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/whitespace-update-after-removal.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-units-sharing-via-rule-node.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/flex-basis-with-container-type.html`
- `external/wpt/css/css-conditional/container-queries/multiple-style-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-removed-initial.html`
- `external/wpt/css/css-conditional/container-queries/content-box-size-invalidation-border-box.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-serialization.html`
- `external/wpt/css/css-conditional/container-queries/size-container-no-principal-box.html`
- `external/wpt/css/css-conditional/container-queries/container-inner-at-rules.html`
- `external/wpt/css/css-conditional/container-queries/style-container-invalidation-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-006.html`
- `external/wpt/css/css-conditional/container-queries/custom-layout-container-001.https.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/container-units-shadow.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-em-change.html`
- `external/wpt/css/css-conditional/container-queries/deep-nested-inline-size-containers.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-type-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-units-rule-cache.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-013.html`
- `external/wpt/css/css-conditional/container-queries/container-name-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/inner-first-line-non-matching.html`
- `external/wpt/css/css-conditional/container-queries/svg-root-size-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-root-relative-units-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units.html`
- `external/wpt/css/css-conditional/container-queries/query-style-color-powerless.html`
- `external/wpt/css/css-conditional/container-queries/size-container-writing-mode-change.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-block.html`
- `external/wpt/css/css-conditional/container-queries/display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/position-sticky-crash.html`
- `external/wpt/css/css-conditional/container-queries/container-type-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-and-min-width.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event-002.html`
- `external/wpt/css/css-conditional/container-queries/grid-item-container.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-skip-invalid.html`
- `external/wpt/css/css-conditional/container-queries/style-change-in-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-guaranteed-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/collapsed-text-minmax-abspos-relayout.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container.html`
- `external/wpt/css/css-conditional/container-queries/change-display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-auto.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change-named-container.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-001.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-005.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-baseline.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient.html`
- `external/wpt/css/css-conditional/container-queries/container-units-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-container-name-custom-change.html`
- `external/wpt/css/css-conditional/container-queries/fragmented-container-001.html`
- `external/wpt/css/css-conditional/container-queries/orthogonal-wm-container-query.html`
- `external/wpt/css/css-conditional/container-queries/resize-while-content-visibility-hidden.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-nested-name-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-005.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-scroll.html`
- `external/wpt/css/css-conditional/container-queries/container-units-typed-om.html`
- `external/wpt/css/css-conditional/container-queries/ineligible-containment.html`
- `external/wpt/css/css-conditional/container-queries/first-letter-outside-size-container.html`
- `external/wpt/css/css-conditional/container-queries/container-type-containment.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002.html`
- `external/wpt/css/css-conditional/container-queries/container-name-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-ident-function.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-create.html`
- `external/wpt/css/css-conditional/container-queries/var-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/container-size-nested-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/size-container-with-quotes.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-fractional.html`
- `external/wpt/css/css-conditional/container-queries/idlharness.html`
- `external/wpt/css/css-conditional/container-queries/style-query-unset-on-root.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-child-container.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-remove.html`
- `external/wpt/css/css-conditional/container-queries/multiple-size-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/size-container-auto-height.html`
- `external/wpt/css/css-conditional/container-queries/percentage-padding-orthogonal.html`
- `external/wpt/css/css-conditional/container-queries/column-spanner-in-container.html`
- `external/wpt/css/css-conditional/container-queries/size-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/container-units-small-viewport-fallback.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-transition.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-change-svg.html`
- `external/wpt/css/css-conditional/container-queries/container-type-computed.html`
- `external/wpt/css/css-conditional/container-queries/iframe-in-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-dynamic-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/display-none.html`
- `external/wpt/css/css-conditional/container-queries/reattach-container-with-dirty-child.html`
- `external/wpt/css/css-conditional/container-queries/inheritance-from-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-009.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment.html`
- `external/wpt/css/css-conditional/container-queries/registered-color-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-type-layout-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-011.html`
- `external/wpt/css/css-conditional/container-queries/container-units-basic.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-010.html`
- `external/wpt/css/css-conditional/container-queries/get-animations.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-008.html`
- `external/wpt/css/css-conditional/container-queries/container-longhand-animation-type.html`
- `external/wpt/css/css-conditional/container-queries/container-inside-multicol-with-table.html`
- `external/wpt/css/css-conditional/container-queries/style-not-sharing-float.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-calc-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-computed.html`
- `external/wpt/css/css-conditional/container-queries/size-container-popover-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-media-queries.html`
- `external/wpt/css/css-conditional/container-queries/nested-query-containers.html`
- `external/wpt/css/css-conditional/container-queries/fieldset-legend-change.html`
- `external/wpt/css/css-conditional/container-queries/container-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/style-query-container-name-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-braces-change.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-006.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/display-contents.html`
- `external/wpt/css/css-conditional/container-queries/container-rule-cssom.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002b.html`
- `external/wpt/css/css-conditional/container-queries/container-for-slot-descendants.html`
- `external/wpt/css/css-conditional/container-queries/at-container-serialization.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/container-size-shadow-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/calc-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-unknown-width.html`
- `external/wpt/css/css-conditional/container-queries/container-selection-unknown-features.html`
- `external/wpt/css/css-conditional/container-queries/container-selection.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-style-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name.html`
- `external/wpt/css/css-conditional/container-queries/style-query-document-element.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-002.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-container.html`
- `external/wpt/css/css-conditional/container-queries/svg-g-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/transition-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-subgrid-crash.html`
- `external/wpt/css/css-conditional/container-queries/backdrop-invalidation.html`
- `external/wpt/css/css-conditional/at-supports-selector-picker-icon.html`
- `external/wpt/css/css-conditional/at-supports-014.html`
- `external/wpt/css/css-conditional/at-supports-045.html`
- `external/wpt/css/css-conditional/at-supports-content-003.html`
- `external/wpt/css/css-conditional/at-supports-015.html`
- `external/wpt/css/css-conditional/at-supports-043.html`
- `external/wpt/css/css-conditional/at-supports-012.html`
- `external/wpt/css/css-conditional/at-supports-032.html`
- `external/wpt/css/css-conditional/css-supports-001.xht`
- `external/wpt/css/css-conditional/css-supports-003.xht`
- `external/wpt/css/css-conditional/match-container-change-event.tentative.html`
- `external/wpt/css/css-conditional/at-supports-matches.html`
- `external/wpt/css/css-conditional/at-supports-selector-webkit-slider-thumb.tentative.html`
- `external/wpt/css/css-conditional/at-supports-048.html`
- `external/wpt/css/css-conditional/crashtests/supports-malformed.html`
- `external/wpt/css/css-conditional/crashtests/abspos-remove-after-container-query-crash.html`
- `external/wpt/css/css-conditional/at-supports-selector-004.html`
- `external/wpt/css/css-conditional/at-media-dynamic-001.html`
- `external/wpt/css/css-conditional/js/CSS-supports-CSSStyleDeclaration.html`
- `external/wpt/css/css-conditional/js/001.html`
- `external/wpt/css/css-conditional/js/supports-conditionText.html`
- `external/wpt/css/css-conditional/js/CSS-supports-details-content-pseudo-parsing.html`
- `external/wpt/css/css-conditional/js/conditional-CSSGroupingRule.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L3.html`
- `external/wpt/css/css-conditional/js/supports-at-rule.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L4.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L5.html`
- `external/wpt/css/css-conditional/js/CSS-supports-selector-detecting-invalid-in-logical-combinations.html`
- `external/wpt/css/css-conditional/js/CSS-supports-selector-picker.html`
- `external/wpt/css/css-conditional/at-supports-selector-details-content.html`
- `external/wpt/css/css-conditional/css-supports-021.xht`
- `external/wpt/css/css-conditional/at-supports-selector-detecting-invalid-in-logical-combinations.html`
- `external/wpt/css/css-conditional/at-supports-named-feature-001.html`
- `external/wpt/css/css-conditional/at-supports-035.html`
- `external/wpt/css/css-conditional/css-supports-029.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-001.html`
- `external/wpt/css/css-conditional/at-supports-selector-picker.html`
- `external/wpt/css/css-conditional/css-supports-030.xht`
- `external/wpt/css/css-conditional/at-supports-037.html`
- `external/wpt/css/css-conditional/at-supports-005.html`
- `external/wpt/css/css-conditional/css-supports-041.xht`
- `external/wpt/css/css-conditional/css-supports-044.xht`
- `external/wpt/css/css-conditional/css-supports-007.xht`
- `external/wpt/css/css-conditional/at-supports-content-002.html`
- `external/wpt/css/css-conditional/css-supports-008.xht`
- `external/wpt/css/css-conditional/at-supports-selector-details-content-before.html`
- `external/wpt/css/css-conditional/css-supports-020.xht`
- `external/wpt/css/css-conditional/at-supports-033.html`
- `external/wpt/css/css-conditional/at-media-content-003.html`
- `external/wpt/css/css-conditional/css-supports-006.xht`
- `external/wpt/css/css-conditional/css-supports-005.xht`
- `external/wpt/css/css-conditional/at-supports-024.html`
- `external/wpt/css/css-conditional/idlharness.html`
- `external/wpt/css/css-conditional/at-supports-020.html`
- `external/wpt/css/css-conditional/at-supports-content-004.html`
- `external/wpt/css/css-conditional/at-supports-004.html`
- `external/wpt/css/css-conditional/at-supports-013.html`
- `external/wpt/css/css-conditional/css-supports-004.xht`
- `external/wpt/css/css-conditional/match-container.tentative.html`
- `external/wpt/css/css-conditional/at-supports-selector-placeholder.html`
- `external/wpt/css/css-conditional/at-media-whitespace-optional-002.html`
- `external/wpt/css/css-conditional/at-supports-016.html`
- `external/wpt/css/css-conditional/at-media-content-001.html`
- `external/wpt/css/css-conditional/css-supports-032.xht`
- `external/wpt/css/css-conditional/at-supports-whitespace.html`
- `external/wpt/css/css-conditional/css-supports-031.xht`
- `external/wpt/css/css-conditional/at-media-matches-001.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-002.html`
- `external/wpt/css/css-conditional/css-supports-025.xht`
- `external/wpt/css/css-conditional/at-supports-008.html`
- `external/wpt/css/css-conditional/at-supports-023.html`
- `external/wpt/css/css-conditional/at-supports-017.html`
- `external/wpt/css/css-conditional/at-media-001.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-004.html`
- `external/wpt/css/css-conditional/at-media-content-004.html`
- `external/wpt/css/css-conditional/at-supports-025.html`
- `external/wpt/css/css-conditional/at-supports-named-feature-002.html`
- `external/wpt/css/css-conditional/at-supports-006.html`
- `external/wpt/css/css-conditional/at-supports-031.html`
- `external/wpt/css/css-conditional/at-supports-021.html`
- `external/wpt/css/css-conditional/at-supports-022.html`
- `external/wpt/css/css-conditional/at-supports-font-tech-001.html`
- `external/wpt/css/css-conditional/css-supports-034.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-005.html`
- `external/wpt/css/css-conditional/css-supports-014.xht`
- `external/wpt/css/css-conditional/at-supports-002.html`
- `external/wpt/css/css-conditional/container-rule-malformed-prelude.html`
- `external/wpt/css/css-conditional/at-media-003.html`
- `external/wpt/css/css-conditional/css-supports-042.xht`
- `external/wpt/css/css-conditional/at-supports-034.html`
- `external/wpt/css/css-conditional/at-supports-026.html`
- `external/wpt/css/css-conditional/css-supports-040.xht`
- `external/wpt/css/css-conditional/at-supports-010.html`
- `external/wpt/css/css-conditional/at-supports-003.html`
- `external/wpt/css/css-conditional/css-supports-019.xht`
- `external/wpt/css/css-conditional/css-supports-018.xht`
- `external/wpt/css/css-conditional/at-supports-011.html`
- `external/wpt/css/css-conditional/css-supports-043.xht`
- `external/wpt/css/css-conditional/css-supports-010.xht`
- `external/wpt/css/css-conditional/at-supports-039.html`
- `external/wpt/css/css-conditional/css-supports-022.xht`
- `external/wpt/css/css-conditional/css-supports-009.xht`
- `external/wpt/css/css-conditional/css-supports-036.xht`
- `external/wpt/css/css-conditional/css-supports-023.xht`
- `external/wpt/css/css-conditional/css-supports-016.xht`
- `external/wpt/css/css-conditional/css-supports-024.xht`
- `external/wpt/css/css-conditional/css-supports-013.xht`
- `external/wpt/css/css-conditional/css-supports-026.xht`
- `external/wpt/css/css-conditional/at-supports-001.html`
- `external/wpt/css/css-conditional/at-supports-028.html`
- `external/wpt/css/css-conditional/at-supports-selector-003.html`
- `external/wpt/css/css-conditional/at-supports-007.html`
- `external/wpt/css/css-conditional/css-supports-015.xht`
- `external/wpt/css/css-conditional/at-media-content-002.html`
- `external/wpt/css/css-conditional/at-supports-038.html`
- `external/wpt/css/css-conditional/at-supports-036.html`
- `external/wpt/css/css-conditional/at-supports-font-format-001.html`
- `external/wpt/css/css-conditional/css-supports-037.xht`
- `external/wpt/css/css-conditional/at-media-whitespace-optional-001.html`
- `external/wpt/css/css-conditional/at-supports-019.html`
- `external/wpt/css/css-conditional/at-supports-018.html`
- `external/wpt/css/css-conditional/css-supports-035.xht`
- `external/wpt/css/css-conditional/at-supports-046.html`
- `external/wpt/css/css-conditional/css-supports-002.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-serialization.html`
- `external/wpt/css/css-conditional/at-media-002.html`
- `external/wpt/css/css-conditional/at-supports-selector-001.html`
- `external/wpt/css/css-conditional/at-supports-027.html`
- `external/wpt/css/css-conditional/css-supports-012.xht`
- `external/wpt/css/css-conditional/supports-basic.html`
- `external/wpt/css/css-conditional/at-supports-selector-file-selector-button.html`
- `external/wpt/css/css-conditional/at-supports-029.html`
- `external/wpt/css/css-conditional/at-supports-selector-002.html`
- `external/wpt/css/css-conditional/css-supports-038.xht`
- `external/wpt/css/css-conditional/css-supports-017.xht`
- `external/wpt/css/css-conditional/css-supports-045.xht`
- `external/wpt/css/css-conditional/at-supports-044.html`
- `external/wpt/css/css-conditional/container-queries-basic.html`
- `external/wpt/css/css-conditional/css-supports-039.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-003.html`
- `external/wpt/css/css-conditional/css-supports-033.xht`
- `external/wpt/css/css-conditional/at-supports-009.html`
- `external/wpt/css/css-conditional/css-supports-011.xht`
- `external/wpt/css/css-conditional/css-supports-046.xht`
- `external/wpt/css/css-conditional/at-supports-namespace-002.html`
- `external/wpt/css/css-conditional/at-supports-030.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-006.html`
- `external/wpt/css/css-conditional/at-media-matches-002.html`
- `external/wpt/css/css-nesting/set-selector-text.html`
- `external/wpt/css/css-nesting/nested-declarations-cssom-whitespace.html`
- `external/wpt/css/css-nesting/nesting-layer.html`
- `external/wpt/css/css-nesting/invalidation-004.html`
- `external/wpt/css/css-nesting/host-nesting-003.html`
- `external/wpt/css/css-nesting/nested-media-in-layer.html`
- `external/wpt/css/css-nesting/implicit-nesting.html`
- `external/wpt/css/css-nesting/host-nesting-001.html`
- `external/wpt/css/css-nesting/nested-declarations-clone-independence.html`
- `external/wpt/css/css-nesting/top-level-parent-pseudo-specificity.html`
- `external/wpt/css/css-nesting/nested-declarations-cssom.html`
- `external/wpt/css/css-nesting/nesting-basic.html`
- `external/wpt/css/css-nesting/implicit-nesting-ident-recovery.html`
- `external/wpt/css/css-nesting/invalidation-001.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-001.html`
- `external/wpt/css/css-nesting/style-rule-style-after-insert-rule.html`
- `external/wpt/css/css-nesting/nested-declarations-matching.html`
- `external/wpt/css/css-nesting/double-parent-pseudo-in-placeholder-crash.html`
- `external/wpt/css/css-nesting/nest-containing-forgiving.html`
- `external/wpt/css/css-nesting/delete-other-rule-crash.html`
- `external/wpt/css/css-nesting/conditional-rules.html`
- `external/wpt/css/css-nesting/parsing.html`
- `external/wpt/css/css-nesting/top-level-is-scope.html`
- `external/wpt/css/css-nesting/implicit-parent-insertion-crash.html`
- `external/wpt/css/css-nesting/supports-is-consistent.html`
- `external/wpt/css/css-nesting/conditional-properties.html`
- `external/wpt/css/css-nesting/invalidation-003.html`
- `external/wpt/css/css-nesting/nesting-braces-in-strings.html`
- `external/wpt/css/css-nesting/pseudo-part-crash.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-002.html`
- `external/wpt/css/css-nesting/host-nesting-005.html`
- `external/wpt/css/css-nesting/parent-pseudo-in-placeholder-crash.html`
- `external/wpt/css/css-nesting/invalidation-002.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-003.html`
- `external/wpt/css/css-nesting/mixed-declarations-rules.html`
- `external/wpt/css/css-nesting/cssom.html`
- `external/wpt/css/css-nesting/host-nesting-004.html`
- `external/wpt/css/css-nesting/nested-rule-cssom-invalidation.html`
- `external/wpt/css/css-nesting/supports-rule.html`
- `external/wpt/css/css-nesting/has-nesting.html`
- `external/wpt/css/css-nesting/nesting-type-selector.html`
- `external/wpt/css/css-nesting/implicit-nesting-ident.html`
- `external/wpt/css/css-nesting/nesting-revert-rule.html`
- `external/wpt/css/css-nesting/pseudo-where-crash.html`
- `external/wpt/css/css-nesting/invalid-inner-rules.html`
- `external/wpt/css/css-nesting/block-skipping.html`
- `external/wpt/css/css-nesting/serialize-group-rules-with-decls.html`
- `external/wpt/css/css-nesting/host-nesting-002.html`
- `external/wpt/css/css-nesting/nested-error-recovery.html`

</details>

### Regressions: Passed

528 tests ran as expected, 7 didn't: 7 of them also fail without the feature.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

535 tests: 526 passed, 2 expected failures, 7 known failures.

#### Didn't pass or didn't run

- `external/wpt/css/css-conditional/container-queries/query-evaluation-style.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [11140:53848:1224/222503.920:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/style-container-viewport-unit-invalidation.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [52624:19800:1224/222514.471:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/query-evaluation-style-range-negative.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [40596:24340:1224/222529.969:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/style-container-size-unit-invalidation.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: &lt;empty&gt;
  STDERR: [12084:17924:1224/222544.306:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/style-range-dynamic.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [54288:53020:1224/222602.145:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/at-container-style-parsing.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: [54944:12660:1224/222616.173:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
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
- `external/wpt/css/css-conditional/container-queries/style-range-var-in-function-change.html`: **known failure** (CRASH CRASH CRASH CRASH). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: [50180:43616:1224/222638.445:FATAL:third_party\blink\renderer\core\css\media_query_exp.h:359] DCHECK failed: HasMediaFeature() || IsCustomMedia(). 
  STDERR: 	base!base::debug::CollectStackTrace [0x7ff82f4e6195+15] (o:\base\debug\stack_trace_win.cc:428)
  STDERR: 	base!base::debug::StackTrace::StackTrace [0x7ff82f4c0e62+112] (o:\base\debug\stack_trace.cc:282)
  STDERR: 	base!logging::LogMessage::Flush [0x7ff82f31eb7e+be] (o:\base\logging.cc:689)
  STDERR: 	base!logging::LogMessage::~LogMessage [0x7ff82f31ea59+19] (o:\base\logging.cc:678)
  STDERR: 	base!logging::`anonymous namespace&#39;::DCheckLogMessage::~DCheckLogMessage [0x7ff82f2e956a+5a] (o:\base\check.cc:187)
  STDERR: 	base!logging::CheckError::~CheckError [0x7ff82f2e8bcc+2c] (o:\base\check.cc:352)
  STDERR: 	blink_core!blink::MediaQueryFeatureExpNode::Name [0x7fffc9ee57ab+5b]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::EvalFeature [0x7fffc9ee4436+316]
  STDERR: 	blink_core!blink::MediaQueryEvaluator::Eval [0x7fffc9ed9079+119]</pre>

  </details>
- `external/wpt/css/css-conditional/container-queries/query-style-color.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000683402111308 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-conditional/at-supports-namespace-001.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000528C02107978 URL: about:blank?reset-web-test</pre>

  </details>

<details markdown="1"><summary>526 passed</summary>

- `external/wpt/css/css-conditional/at-supports-036.html`
- `external/wpt/css/css-conditional/at-supports-named-feature-002.html`
- `external/wpt/css/css-conditional/crashtests/supports-malformed.html`
- `external/wpt/css/css-conditional/crashtests/abspos-remove-after-container-query-crash.html`
- `external/wpt/css/css-conditional/at-supports-selector-003.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dirty-rowgroup-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-591937781-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-resource-in-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/orthogonal-replaced-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-custom-highlight-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-nested-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-004-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/reversed-ol-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/top-layer-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-005-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/remove-dom-child-change-style.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/focus-inside-content-visibility-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-element-disconnect-skipped-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-column-group-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1505250-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-multicol-inside-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-query-nested-oof-invalidation-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-type-change-chrome-legacy-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-491994185-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/math-block-container-child-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/outdent-style-query-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/marker-gcs-after-disconnect-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/force-sibling-style-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-589815788-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/inline-with-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/size-change-during-transition-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-385317081-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1429955-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-346264227-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/container-in-canvas-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-layout-root-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-remove-insert-evaluator-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/iframe-init-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/flex-in-columns-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/mathml-container-type-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/dialog-backdrop-display-none-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1289718-000-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/pseudo-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/grid-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-372358471-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-002-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-quotes-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-439886903-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/input-placeholder-inline-size-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1362391-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/canvas-as-container-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/svg-text-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/chrome-bug-1346969-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/columns-in-table-001-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/br-crash.html`
- `external/wpt/css/css-conditional/container-queries/crashtests/table-in-columns-003-crash.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-arrow-key-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-writing-direction.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-snap-changing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wheel-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-target-query-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-root.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-pu-pd-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-axis.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/multiple-scroll-state-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-multiple-scrollers.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-keyboard-scroll-on-body.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-both.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-snapped-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-computed.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-none.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-button-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-relative-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-stuck.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-home-end-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-scrollable.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-user-touch-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-wm.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-initially-snapped.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-002.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrollable-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-scrolled-serialization.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-scrollbar-track-clicks.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-stuck-snapshot-after-scroll.tentative.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-body-001.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/at-container-stuck-parsing.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-programmatic-absolute-scrolls.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-hv.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/container-type-scroll-state-containment.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-mouse-drag-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrolled-spacebar-scroll.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-snapped-container-type-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-layout-change.html`
- `external/wpt/css/css-conditional/container-queries/scroll-state/scroll-state-scrollable-root.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-004.html`
- `external/wpt/css/css-conditional/container-queries/container-name-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/container-rule-cssom.html`
- `external/wpt/css/css-conditional/container-queries/style-change-in-container.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-multiline-var.html`
- `external/wpt/css/css-conditional/container-queries/container-units-ineligible-container.html`
- `external/wpt/css/css-conditional/container-queries/query-content-box.html`
- `external/wpt/css/css-conditional/container-queries/percentage-padding-orthogonal.html`
- `external/wpt/css/css-conditional/container-queries/query-style-color-powerless.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-style-query-descendant-restyle.html`
- `external/wpt/css/css-conditional/container-queries/container-units-animation.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-001.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-scroll.html`
- `external/wpt/css/css-conditional/container-queries/container-inner-at-rules.html`
- `external/wpt/css/css-conditional/container-queries/fragmented-container-001.html`
- `external/wpt/css/css-conditional/container-queries/container-ident-function.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-006.html`
- `external/wpt/css/css-conditional/container-queries/container-units-svglength.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002b.html`
- `external/wpt/css/css-conditional/container-queries/style-not-sharing-float.html`
- `external/wpt/css/css-conditional/container-queries/size-container-with-quotes.html`
- `external/wpt/css/css-conditional/container-queries/style-query-guaranteed-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/multiple-conditions-001.html`
- `external/wpt/css/css-conditional/container-queries/fieldset-legend-change.html`
- `external/wpt/css/css-conditional/container-queries/container-type-parsing.html`
- `external/wpt/css/css-conditional/container-queries/svg-root-size-container.html`
- `external/wpt/css/css-conditional/container-queries/deep-nested-inline-size-containers.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-removed-initial.html`
- `external/wpt/css/css-conditional/container-queries/whitespace-update-after-removal.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-container-name-custom-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-013.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/animation-custom-property-style-query.html`
- `external/wpt/css/css-conditional/container-queries/column-spanner-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-units-media-queries.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-baseline.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-size.html`
- `external/wpt/css/css-conditional/container-queries/inner-first-line-non-matching.html`
- `external/wpt/css/css-conditional/container-queries/container-units-shadow.html`
- `external/wpt/css/css-conditional/container-queries/display-none.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container.html`
- `external/wpt/css/css-conditional/container-queries/conditional-container-status.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-nested-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/container-for-slot-descendants.html`
- `external/wpt/css/css-conditional/container-queries/container-nested.html`
- `external/wpt/css/css-conditional/container-queries/display-contents-dynamic-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/at-container-style-serialization.html`
- `external/wpt/css/css-conditional/container-queries/auto-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/size-container-popover-change.html`
- `external/wpt/css/css-conditional/container-queries/grid-item-container.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-inline.html`
- `external/wpt/css/css-conditional/container-queries/flex-basis-with-container-type.html`
- `external/wpt/css/css-conditional/container-queries/size-container-auto-height.html`
- `external/wpt/css/css-conditional/container-queries/size-container-no-principal-box.html`
- `external/wpt/css/css-conditional/container-queries/change-display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation-after-load.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-root-relative-units-change.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-008.html`
- `external/wpt/css/css-conditional/container-queries/style-container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-tainted.html`
- `external/wpt/css/css-conditional/container-queries/container-type-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-size-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-basic.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection-pseudo.html`
- `external/wpt/css/css-conditional/container-queries/collapsed-text-minmax-abspos-relayout.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/container-units-rule-cache.html`
- `external/wpt/css/css-conditional/container-queries/resize-while-content-visibility-hidden.html`
- `external/wpt/css/css-conditional/container-queries/table-inside-container-changing-display.html`
- `external/wpt/css/css-conditional/container-queries/size-container-writing-mode-change.html`
- `external/wpt/css/css-conditional/container-queries/chrome-legacy-skip-recalc.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-container-box-tree-changes.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-units-auto.html`
- `external/wpt/css/css-conditional/container-queries/style-negation-with-container-name.html`
- `external/wpt/css/css-conditional/container-queries/style-query-unset-on-root.html`
- `external/wpt/css/css-conditional/container-queries/comma-separated-skip-invalid.html`
- `external/wpt/css/css-conditional/container-queries/container-units-typed-om.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-nested-dialog.html`
- `external/wpt/css/css-conditional/container-queries/counters-in-container.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-child-container.html`
- `external/wpt/css/css-conditional/container-queries/iframe-in-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-010.html`
- `external/wpt/css/css-conditional/container-queries/nested-style-size-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-braces-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-content-box.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-005.html`
- `external/wpt/css/css-conditional/container-queries/multiple-size-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/iframe-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-004.html`
- `external/wpt/css/css-conditional/container-queries/content-box-size-invalidation-border-box.html`
- `external/wpt/css/css-conditional/container-queries/container-name-host-slotted-tree-scoped.html`
- `external/wpt/css/css-conditional/container-queries/container-type-layout-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-005.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-007.html`
- `external/wpt/css/css-conditional/container-queries/never-match-container.html`
- `external/wpt/css/css-conditional/container-queries/unsupported-axis.html`
- `external/wpt/css/css-conditional/container-queries/style-query-change-with-ancestor-zoom.html`
- `external/wpt/css/css-conditional/container-queries/registered-color-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment.html`
- `external/wpt/css/css-conditional/container-queries/orthogonal-wm-container-query.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-em-change.html`
- `external/wpt/css/css-conditional/container-queries/container-computed.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-create.html`
- `external/wpt/css/css-conditional/container-queries/container-units-small-viewport-fallback.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-bfc-floats.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-rem-change.html`
- `external/wpt/css/css-conditional/container-queries/style-query-document-element.html`
- `external/wpt/css/css-conditional/container-queries/nested-query-containers.html`
- `external/wpt/css/css-conditional/container-queries/get-animations.html`
- `external/wpt/css/css-conditional/container-queries/grid-container.html`
- `external/wpt/css/css-conditional/container-queries/container-name-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/query-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/backdrop-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-query-change.html`
- `external/wpt/css/css-conditional/container-queries/container-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/container-longhand-animation-type.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-calc-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/dialog-backdrop-remove.html`
- `external/wpt/css/css-conditional/container-queries/style-query-container-name-change.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-006.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-011.html`
- `external/wpt/css/css-conditional/container-queries/position-sticky-crash.html`
- `external/wpt/css/css-conditional/container-queries/query-container-name.html`
- `external/wpt/css/css-conditional/container-queries/font-relative-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/nested-size-style-container-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/counters-flex-circular.html`
- `external/wpt/css/css-conditional/container-queries/container-size-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-and-min-width.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-abspos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/container-type-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-with-unknown-width.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-002.html`
- `external/wpt/css/css-conditional/container-queries/container-name-parsing.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/multicol-container-001.html`
- `external/wpt/css/css-conditional/container-queries/size-feature-fractional.html`
- `external/wpt/css/css-conditional/container-queries/ineligible-containment.html`
- `external/wpt/css/css-conditional/container-queries/container-units-in-at-container-fallback.html`
- `external/wpt/css/css-conditional/container-queries/style-query-attr-change-svg.html`
- `external/wpt/css/css-conditional/container-queries/display-contents.html`
- `external/wpt/css/css-conditional/container-queries/container-inside-multicol-with-table.html`
- `external/wpt/css/css-conditional/container-queries/custom-layout-container-001.https.html`
- `external/wpt/css/css-conditional/container-queries/display-in-container.html`
- `external/wpt/css/css-conditional/container-queries/layout-dependent-focus.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient.html`
- `external/wpt/css/css-conditional/container-queries/transition-scrollbars.html`
- `external/wpt/css/css-conditional/container-queries/canvas-as-container-003.html`
- `external/wpt/css/css-conditional/container-queries/container-name-computed.html`
- `external/wpt/css/css-conditional/container-queries/inheritance-from-container.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-container.html`
- `external/wpt/css/css-conditional/container-queries/svg-g-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-002.html`
- `external/wpt/css/css-conditional/container-queries/container-units-computational-independence.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-012.html`
- `external/wpt/css/css-conditional/container-queries/container-for-shadow-dom.html`
- `external/wpt/css/css-conditional/container-queries/transition-style-change-event-002.html`
- `external/wpt/css/css-conditional/container-queries/container-type-computed.html`
- `external/wpt/css/css-conditional/container-queries/at-container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-subgrid-crash.html`
- `external/wpt/css/css-conditional/container-queries/container-units-sharing-via-rule-node.html`
- `external/wpt/css/css-conditional/container-queries/inline-size-containment-vertical-rl.html`
- `external/wpt/css/css-conditional/container-queries/container-parsing.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change.html`
- `external/wpt/css/css-conditional/container-queries/sibling-layout-dependency.html`
- `external/wpt/css/css-conditional/container-queries/var-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-003.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-transition.html`
- `external/wpt/css/css-conditional/container-queries/size-query-with-var.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-009.html`
- `external/wpt/css/css-conditional/container-queries/animation-container-type-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/pseudo-elements-001.html`
- `external/wpt/css/css-conditional/container-queries/custom-property-style-queries.html`
- `external/wpt/css/css-conditional/container-queries/container-units-gradient-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/scrollbar-container-units-block.html`
- `external/wpt/css/css-conditional/container-queries/first-letter-outside-size-container.html`
- `external/wpt/css/css-conditional/container-queries/style-query-registered-custom-invalid.tentative.html`
- `external/wpt/css/css-conditional/container-queries/multicol-inside-container.html`
- `external/wpt/css/css-conditional/container-queries/calc-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/idlharness.html`
- `external/wpt/css/css-conditional/container-queries/container-size-nested-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/animation-nested-animation.html`
- `external/wpt/css/css-conditional/container-queries/multiple-style-containers-comma-separated-queries.html`
- `external/wpt/css/css-conditional/container-queries/viewport-units-dynamic.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-change-named-container.html`
- `external/wpt/css/css-conditional/container-queries/style-container-invalidation-inheritance.html`
- `external/wpt/css/css-conditional/container-queries/container-units-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/svg-foreignobject-no-size-container.html`
- `external/wpt/css/css-conditional/container-queries/top-layer-dialog-backdrop.html`
- `external/wpt/css/css-conditional/container-queries/container-selection.html`
- `external/wpt/css/css-conditional/container-queries/no-layout-containment-fixedpos.html`
- `external/wpt/css/css-conditional/container-queries/container-selection-unknown-features.html`
- `external/wpt/css/css-conditional/container-queries/aspect-ratio-feature-evaluation.html`
- `external/wpt/css/css-conditional/container-queries/container-size-shadow-invalidation.html`
- `external/wpt/css/css-conditional/container-queries/style-query-custom-attr-nested-name-change.html`
- `external/wpt/css/css-conditional/container-queries/container-units-selection.html`
- `external/wpt/css/css-conditional/container-queries/container-for-cue.html`
- `external/wpt/css/css-conditional/container-queries/at-container-serialization.html`
- `external/wpt/css/css-conditional/container-queries/style-query-no-cycle.html`
- `external/wpt/css/css-conditional/container-queries/reattach-container-with-dirty-child.html`
- `external/wpt/css/css-conditional/at-supports-whitespace.html`
- `external/wpt/css/css-conditional/at-supports-037.html`
- `external/wpt/css/css-conditional/css-supports-043.xht`
- `external/wpt/css/css-conditional/at-supports-namespace-002.html`
- `external/wpt/css/css-conditional/at-supports-039.html`
- `external/wpt/css/css-conditional/at-supports-content-003.html`
- `external/wpt/css/css-conditional/at-supports-044.html`
- `external/wpt/css/css-conditional/at-supports-046.html`
- `external/wpt/css/css-conditional/at-supports-034.html`
- `external/wpt/css/css-conditional/at-supports-030.html`
- `external/wpt/css/css-conditional/at-media-content-002.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-005.html`
- `external/wpt/css/css-conditional/at-supports-selector-picker.html`
- `external/wpt/css/css-conditional/at-supports-content-004.html`
- `external/wpt/css/css-conditional/css-supports-012.xht`
- `external/wpt/css/css-conditional/css-supports-040.xht`
- `external/wpt/css/css-conditional/at-supports-selector-004.html`
- `external/wpt/css/css-conditional/at-supports-009.html`
- `external/wpt/css/css-conditional/css-supports-031.xht`
- `external/wpt/css/css-conditional/css-supports-026.xht`
- `external/wpt/css/css-conditional/css-supports-002.xht`
- `external/wpt/css/css-conditional/js/001.html`
- `external/wpt/css/css-conditional/js/conditional-CSSGroupingRule.html`
- `external/wpt/css/css-conditional/js/CSS-supports-CSSStyleDeclaration.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L4.html`
- `external/wpt/css/css-conditional/js/CSS-supports-selector-detecting-invalid-in-logical-combinations.html`
- `external/wpt/css/css-conditional/js/CSS-supports-selector-picker.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L3.html`
- `external/wpt/css/css-conditional/js/supports-at-rule.html`
- `external/wpt/css/css-conditional/js/CSS-supports-L5.html`
- `external/wpt/css/css-conditional/js/CSS-supports-details-content-pseudo-parsing.html`
- `external/wpt/css/css-conditional/js/supports-conditionText.html`
- `external/wpt/css/css-conditional/at-supports-028.html`
- `external/wpt/css/css-conditional/at-media-whitespace-optional-001.html`
- `external/wpt/css/css-conditional/at-supports-024.html`
- `external/wpt/css/css-conditional/at-supports-025.html`
- `external/wpt/css/css-conditional/at-supports-013.html`
- `external/wpt/css/css-conditional/css-supports-034.xht`
- `external/wpt/css/css-conditional/at-supports-selector-placeholder.html`
- `external/wpt/css/css-conditional/at-media-matches-001.html`
- `external/wpt/css/css-conditional/at-supports-035.html`
- `external/wpt/css/css-conditional/css-supports-005.xht`
- `external/wpt/css/css-conditional/css-supports-021.xht`
- `external/wpt/css/css-conditional/at-supports-008.html`
- `external/wpt/css/css-conditional/at-supports-selector-detecting-invalid-in-logical-combinations.html`
- `external/wpt/css/css-conditional/css-supports-008.xht`
- `external/wpt/css/css-conditional/at-supports-matches.html`
- `external/wpt/css/css-conditional/at-media-002.html`
- `external/wpt/css/css-conditional/at-supports-font-format-001.html`
- `external/wpt/css/css-conditional/css-supports-019.xht`
- `external/wpt/css/css-conditional/at-supports-content-001.html`
- `external/wpt/css/css-conditional/at-supports-010.html`
- `external/wpt/css/css-conditional/at-media-dynamic-001.html`
- `external/wpt/css/css-conditional/css-supports-024.xht`
- `external/wpt/css/css-conditional/css-supports-016.xht`
- `external/wpt/css/css-conditional/at-supports-027.html`
- `external/wpt/css/css-conditional/css-supports-017.xht`
- `external/wpt/css/css-conditional/css-supports-020.xht`
- `external/wpt/css/css-conditional/at-supports-007.html`
- `external/wpt/css/css-conditional/css-supports-036.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-001.html`
- `external/wpt/css/css-conditional/idlharness.html`
- `external/wpt/css/css-conditional/at-supports-026.html`
- `external/wpt/css/css-conditional/at-supports-019.html`
- `external/wpt/css/css-conditional/at-supports-content-002.html`
- `external/wpt/css/css-conditional/at-supports-014.html`
- `external/wpt/css/css-conditional/container-rule-malformed-prelude.html`
- `external/wpt/css/css-conditional/at-supports-032.html`
- `external/wpt/css/css-conditional/css-supports-039.xht`
- `external/wpt/css/css-conditional/css-supports-009.xht`
- `external/wpt/css/css-conditional/at-supports-016.html`
- `external/wpt/css/css-conditional/css-supports-014.xht`
- `external/wpt/css/css-conditional/css-supports-018.xht`
- `external/wpt/css/css-conditional/at-supports-selector-details-content.html`
- `external/wpt/css/css-conditional/at-supports-043.html`
- `external/wpt/css/css-conditional/at-supports-029.html`
- `external/wpt/css/css-conditional/at-supports-012.html`
- `external/wpt/css/css-conditional/css-supports-042.xht`
- `external/wpt/css/css-conditional/at-supports-selector-001.html`
- `external/wpt/css/css-conditional/at-supports-023.html`
- `external/wpt/css/css-conditional/at-media-001.html`
- `external/wpt/css/css-conditional/css-supports-041.xht`
- `external/wpt/css/css-conditional/at-media-content-003.html`
- `external/wpt/css/css-conditional/css-supports-045.xht`
- `external/wpt/css/css-conditional/at-supports-015.html`
- `external/wpt/css/css-conditional/at-media-003.html`
- `external/wpt/css/css-conditional/match-container.tentative.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-004.html`
- `external/wpt/css/css-conditional/at-supports-at-rule-serialization.html`
- `external/wpt/css/css-conditional/at-supports-004.html`
- `external/wpt/css/css-conditional/css-supports-013.xht`
- `external/wpt/css/css-conditional/css-supports-023.xht`
- `external/wpt/css/css-conditional/at-supports-033.html`
- `external/wpt/css/css-conditional/at-supports-selector-webkit-slider-thumb.tentative.html`
- `external/wpt/css/css-conditional/at-supports-045.html`
- `external/wpt/css/css-conditional/at-supports-selector-details-content-before.html`
- `external/wpt/css/css-conditional/at-supports-017.html`
- `external/wpt/css/css-conditional/at-media-matches-002.html`
- `external/wpt/css/css-conditional/css-supports-029.xht`
- `external/wpt/css/css-conditional/at-supports-named-feature-001.html`
- `external/wpt/css/css-conditional/container-queries-basic.html`
- `external/wpt/css/css-conditional/at-supports-003.html`
- `external/wpt/css/css-conditional/css-supports-010.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-002.html`
- `external/wpt/css/css-conditional/css-supports-006.xht`
- `external/wpt/css/css-conditional/at-supports-031.html`
- `external/wpt/css/css-conditional/at-supports-selector-file-selector-button.html`
- `external/wpt/css/css-conditional/at-media-content-004.html`
- `external/wpt/css/css-conditional/at-supports-021.html`
- `external/wpt/css/css-conditional/supports-basic.html`
- `external/wpt/css/css-conditional/css-supports-032.xht`
- `external/wpt/css/css-conditional/at-supports-selector-002.html`
- `external/wpt/css/css-conditional/at-supports-001.html`
- `external/wpt/css/css-conditional/at-supports-048.html`
- `external/wpt/css/css-conditional/css-supports-004.xht`
- `external/wpt/css/css-conditional/at-supports-011.html`
- `external/wpt/css/css-conditional/match-container-change-event.tentative.html`
- `external/wpt/css/css-conditional/at-supports-006.html`
- `external/wpt/css/css-conditional/at-supports-selector-picker-icon.html`
- `external/wpt/css/css-conditional/css-supports-038.xht`
- `external/wpt/css/css-conditional/at-supports-018.html`
- `external/wpt/css/css-conditional/at-supports-font-tech-001.html`
- `external/wpt/css/css-conditional/css-supports-030.xht`
- `external/wpt/css/css-conditional/at-supports-005.html`
- `external/wpt/css/css-conditional/css-supports-015.xht`
- `external/wpt/css/css-conditional/css-supports-022.xht`
- `external/wpt/css/css-conditional/css-supports-035.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-006.html`
- `external/wpt/css/css-conditional/at-media-content-001.html`
- `external/wpt/css/css-conditional/at-supports-038.html`
- `external/wpt/css/css-conditional/at-supports-022.html`
- `external/wpt/css/css-conditional/css-supports-011.xht`
- `external/wpt/css/css-conditional/css-supports-025.xht`
- `external/wpt/css/css-conditional/at-media-whitespace-optional-002.html`
- `external/wpt/css/css-conditional/css-supports-001.xht`
- `external/wpt/css/css-conditional/at-supports-020.html`
- `external/wpt/css/css-conditional/css-supports-007.xht`
- `external/wpt/css/css-conditional/at-supports-at-rule-003.html`
- `external/wpt/css/css-conditional/css-supports-044.xht`
- `external/wpt/css/css-conditional/css-supports-033.xht`
- `external/wpt/css/css-conditional/at-supports-002.html`
- `external/wpt/css/css-conditional/css-supports-003.xht`
- `external/wpt/css/css-conditional/css-supports-046.xht`
- `external/wpt/css/css-conditional/css-supports-037.xht`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-002.html`
- `external/wpt/css/css-nesting/host-nesting-004.html`
- `external/wpt/css/css-nesting/implicit-parent-insertion-crash.html`
- `external/wpt/css/css-nesting/invalidation-004.html`
- `external/wpt/css/css-nesting/nested-declarations-cssom-whitespace.html`
- `external/wpt/css/css-nesting/invalidation-002.html`
- `external/wpt/css/css-nesting/has-nesting.html`
- `external/wpt/css/css-nesting/mixed-declarations-rules.html`
- `external/wpt/css/css-nesting/nesting-type-selector.html`
- `external/wpt/css/css-nesting/nesting-revert-rule.html`
- `external/wpt/css/css-nesting/block-skipping.html`
- `external/wpt/css/css-nesting/top-level-is-scope.html`
- `external/wpt/css/css-nesting/pseudo-where-crash.html`
- `external/wpt/css/css-nesting/nested-declarations-matching.html`
- `external/wpt/css/css-nesting/nested-media-in-layer.html`
- `external/wpt/css/css-nesting/invalid-inner-rules.html`
- `external/wpt/css/css-nesting/cssom.html`
- `external/wpt/css/css-nesting/invalidation-001.html`
- `external/wpt/css/css-nesting/double-parent-pseudo-in-placeholder-crash.html`
- `external/wpt/css/css-nesting/pseudo-part-crash.html`
- `external/wpt/css/css-nesting/nest-containing-forgiving.html`
- `external/wpt/css/css-nesting/implicit-nesting.html`
- `external/wpt/css/css-nesting/delete-other-rule-crash.html`
- `external/wpt/css/css-nesting/top-level-parent-pseudo-specificity.html`
- `external/wpt/css/css-nesting/parsing.html`
- `external/wpt/css/css-nesting/set-selector-text.html`
- `external/wpt/css/css-nesting/supports-rule.html`
- `external/wpt/css/css-nesting/conditional-rules.html`
- `external/wpt/css/css-nesting/style-rule-style-after-insert-rule.html`
- `external/wpt/css/css-nesting/implicit-nesting-ident.html`
- `external/wpt/css/css-nesting/host-nesting-005.html`
- `external/wpt/css/css-nesting/implicit-nesting-ident-recovery.html`
- `external/wpt/css/css-nesting/nesting-basic.html`
- `external/wpt/css/css-nesting/host-nesting-001.html`
- `external/wpt/css/css-nesting/nested-declarations-clone-independence.html`
- `external/wpt/css/css-nesting/host-nesting-002.html`
- `external/wpt/css/css-nesting/invalidation-003.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-001.html`
- `external/wpt/css/css-nesting/host-nesting-003.html`
- `external/wpt/css/css-nesting/nesting-layer.html`
- `external/wpt/css/css-nesting/nested-error-recovery.html`
- `external/wpt/css/css-nesting/nesting-braces-in-strings.html`
- `external/wpt/css/css-nesting/parent-pseudo-in-placeholder-crash.html`
- `external/wpt/css/css-nesting/conditional-properties.html`
- `external/wpt/css/css-nesting/nested-declarations-cssom.html`
- `external/wpt/css/css-nesting/supports-is-consistent.html`
- `external/wpt/css/css-nesting/nested-rule-cssom-invalidation.html`
- `external/wpt/css/css-nesting/contextually-invalid-selectors-003.html`
- `external/wpt/css/css-nesting/serialize-group-rules-with-decls.html`

</details>

### Security review: Passed

- Parser-only change.
- The new prelude parsing reads tokens through CSSParserTokenStream and its BlockGuards (no raw buffers, no indexing), stores the name, URL text and keyword as WTF strings, and runs no script, fetches nothing, adds no IPC and touches nothing cross-origin.
- New StyleRule and CSSRule classes hold their rule with `Member<>` and trace it.
- With the feature off, the at-rule names aren't recognized and nothing changes.
- The proposal's fetch and script-running parts, which would need a full security review, are not implemented.
- Independent review: ok.
- @api, @script, @param and @param-error are only parsed and exposed through the CSSOM: nothing is fetched or run, href is kept as written and never resolved, and none of these rules applies styles.
- Every author-supplied part of cssText and conditionText is escaped or comes from a fixed keyword list or a parsed number or time, so a CSSOM round-trip can't inject text outside the rule.

Ran 2026-12-25 07:28 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): [11/11] wpt_internal/external-queries/script.https.html failed unexpectedly (asserts failed) 3.9249s New failures: wpt_internal/external-queries/api-request.https.html, wpt_internal/external-queries/api.https.html, wpt_internal/external-queries/not-blocking.https.html, wpt_internal/external-queries/external-query-set.https.html, wpt_internal/external-queries/timeout-and-display.https.html, wpt_internal/external-queries/conditions.https.html, wpt_internal/external-queries/csp.https.html, wpt_internal/external-queries/parsing.https.html, wpt_internal/external-queries/insecure-context.html, wpt_internal/external-queries/script-refresh.https.html, wpt_internal/external-queries/script.https.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/external-queries`.

Ran 2026-12-18 05:39 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 1.3 minutes.

12 tests: 1 passed, 11 failed.

### Didn't pass or didn't run

- `wpt_internal/external-queries/api-request.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] values are sent in one param, comma-separated, percent-encoded, with numbers as CSS serializes them
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the request has an Accept header, and the document as referrer for a &lt;style&gt; element
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a same-origin request sends cookies
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the same question, through any name or style sheet, is asked once
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question is asked once per document, even if its rules are removed and added again
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] declaring a source asks nothing, and a question is asked only when a style sheet needs it
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a rule added later asks the question then
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/api.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] true and false answers
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question with no values
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] param() in if()
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a 404 status is an error: 404
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a 500 status with a valid body is an error: 500
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] another MIME type is an error: invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a result that isn&#39;t a boolean is an error: invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>
- `wpt_internal/external-queries/not-blocking.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a pending question doesn&#39;t block scripts or delay DOMContentLoaded and load
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] rendering waits for a pending question no longer than its block period
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/external-query-set.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] document.externalQueries
    ExternalQuerySet is not defined
  [FAIL] get() and the attributes of an unasked question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] status, answered, ready, and change events follow the question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] two names for one source get two objects, which report the same question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] when a name refers to another source, get() returns another object, and the first reports its own question
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/timeout-and-display.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a question that doesn&#39;t answer within timeout() is an error: timeout
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question that answers within timeout() is answered
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] with optional, a slow question is abandoned and stays unknown
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] with swap, a slow answer still applies
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a question uses the modifiers of the declaration through which it was first asked
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/conditions.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  Harness Error. harness_status.status = 1 , harness_status.message = Test named &#39;param() asks only with values written literally in the style sheet&#39; specified 2 &#39;cleanup&#39; functions, and 1 returned a non-thenable value.
  [FAIL] true, false, and unknown combine as in media queries
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] @param-error with HTTP statuses
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] the last declaration of a name wins, across style sheets
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] declarations count only at the top level and in true conditional group rules
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] param() asks only with values written literally in the style sheet
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [NOTRUN] @param works nested in style rules, and before its name is declared
  [NOTRUN] source names are tree-scoped
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/csp.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] connect-src governs @api, and script-src governs @script
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/parsing.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the interfaces
    assert_equals: ExternalQuerySet expected &quot;function&quot; but got &quot;undefined&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/insecure-context.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] questions are unavailable outside a secure context
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/script-refresh.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] refresh() asks again once per frame, and the signal aborts when the module is no longer declared
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a module declared again after it was unloaded isn&#39;t run again, but watch() is called again
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/external-queries/script.https.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] a function that returns true answers true
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns false answers false
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns promise-true answers true
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that returns later-false answers false
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with truthy is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with nothing is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;
  [FAIL] a function that answers with promise-string is invalid
    promise_test: Unhandled rejection with value: object &quot;TypeError: Cannot read properties of undefined (reading &#39;get&#39;)&quot;</pre>

  </details>

<details markdown="1"><summary>1 passed</summary>

- `wpt_internal/external-queries/edge-cases.html`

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

- Parser-only change.
- The new prelude parsing reads tokens through CSSParserTokenStream and its BlockGuards (no raw buffers, no indexing), stores the name, URL text and keyword as WTF strings, and runs no script, fetches nothing, adds no IPC and touches nothing cross-origin.
- New StyleRule and CSSRule classes hold their rule with `Member<>` and trace it.
- With the feature off, the at-rule names aren't recognized and nothing changes.
- The proposal's fetch and script-running parts, which would need a full security review, are not implemented.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
