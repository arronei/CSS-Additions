# External queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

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
