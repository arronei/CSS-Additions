# External queries: tests

Conformance tests for the [External queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides.

| Test | What it checks |
| --- | --- |
| [api-request.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/api-request.https.html) | Each question is one GET request with its values in one percent-encoded param, an Accept header of application/external-query+json, the document's cookies when same-origin, and the style sheet as referrer. A question is asked once per document, and only when a style sheet needs it. |
| [api.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/api.https.html) | An @api answer of {result: true} or {result: false}, served as application/external-query+json, applies @param rules; any other response is an error that applies @param-error rules. |
| [conditions.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/conditions.https.html) | not, and, and or combine true, false, and unknown as media queries do. Pending, errors, undeclared names, and general-enclosed are unknown. The last declaration of a name wins; declarations count only while their conditions are true, are invalid in style rules, and are tree-scoped. |
| [csp.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/csp.https.html) | @api requests are governed by connect-src and query modules by script-src. A blocked source is unavailable. |
| [external-query-set.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/external-query-set.https.html) | get() keeps one ExternalQuery for each name, values, and question, returns null for an undeclared name, and never asks. Two names for one source get two objects that report the same question. status, error, answered, ready, and change events report the question's state. |
| [insecure-context.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/insecure-context.html) | In a document that isn't a secure context, every @api and @script question is unavailable, and nothing is fetched. |
| [not-blocking.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/not-blocking.https.html) | A pending question in a render-blocking style sheet doesn't block scripts or delay DOMContentLoaded or load, and rendering waits for it no longer than its block period. |
| [parsing.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/parsing.https.html) | @api and @script are CSSAPIRule and CSSScriptRule with name, href, and display; @param and @param-error are CSSParamRule and CSSParamErrorRule. Declarations with bad names, URLs, modifiers, or keywords are dropped. |
| [script-refresh.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/script-refresh.https.html) | refresh() asks every question of the module again at the next rendering, once however many times it is called. The new answer applies, and a change event fires. Removing the last @script rule for the module aborts its signal and unloads it; declared again, it isn't run again, but watch() is called again with a new refresh function and signal, and the old refresh function does nothing. |
| [script.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/script.https.html) | A query module's default export answers each question with its values as arguments. true, false, or a promise of one is an answer; anything else is invalid. A module that can't load or that is served without `External-Query-Module: ?1`, a style sheet from another origin, or a document without script makes the questions unavailable. |
| [timeout-and-display.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/timeout-and-display.https.html) | A question that hasn't answered within its timeout() is an error: timeout. With optional, a question that hasn't answered when its short swap period ends is abandoned, and a late answer is ignored. With swap, a late answer still applies. |
