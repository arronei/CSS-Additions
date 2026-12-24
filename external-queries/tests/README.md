# External queries: tests

Conformance tests for the [External queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested or untestable, the changes to existing subtests that need the owner's approval, the mutation check, and
  ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature. They
  are deliberate no-regression guards: declarations and rules that must stay invalid, and `param()` in `if()`, which must stay
  valid. Every other subtest fails without the feature, so a pass means the browser does what the spec says. If another
  subtest passes in a browser without the feature, that subtest is broken: `node tools/run-tests.mjs --baseline
  external-queries`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 372 or 373 of the 600 subtests pass. 227 others are in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json), each labelled in
  [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-expected-failures). 5 are a **limit of script**: trusted events, the headers of
  a module that is already loaded, a referrer or a frame on another origin, and a cross-origin style sheet without CORS. 185 are a **polyfill gap**,
  most of them because it has no CSSOM interfaces, isn't in frames, and hears of a new style sheet only in a microtask. 36 are a
  **polyfill bug**, most of them in reading declarations and `param()`. 1 needs `@when`, which is optional. One more subtest can
  pass or fail, and is in [polyfill/varying-results.json](../polyfill/varying-results.json).
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports external queries; each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check (UNCHANGED for behavior the feature must not change), and two are checked by eye. |
| [Polyfill demo](../polyfill/demo.html) | A shop page, in any browser, with the polyfill. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides.

They share [support/questions.js](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/support/questions.js),
which waits for answers, and [support/page-server.js](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/support/page-server.js),
a service worker that lets a test see each request and answer it with any headers, at any time. What a real server has to see or
decide, such as cookies, the `Referer` header, and CORS, uses
[support/answer.py](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/support/answer.py). The files about
timing take up to half a minute.

| Test | What it checks |
| --- | --- |
| [abandoned.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/abandoned.https.html) | A question with fallback or optional that is pending when its swap period ends is abandoned for the rest of the document: it stays unknown, and an answer, an error, or a timeout that comes later is ignored, whatever name asks it. Conditions combine it as any unknown value. |
| [api.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/api.https.html) | An @api answer of {result: true} or {result: false}, served as application/external-query+json, applies @param rules; any other response is an error that applies @param-error rules. |
| [api-request.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/api-request.https.html) | Each question is one GET request with its values in one percent-encoded param, an Accept header of application/external-query+json, the document's cookies when same-origin, and the style sheet as referrer. A question is asked once per document, and only when a style sheet needs it. |
| [api-request-parts.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/api-request-parts.https.html) | The method, mode, credentials mode, destination, referrer, Accept header, and URL of an @api request, and what each URL modifier changes. A request isn't made until a question is needed. |
| [api-responses.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/api-responses.https.html) | Which responses are true, false, or an error, with which kind. The status is looked at first, then the media type and the body. An answer needs the media type application/external-query+json, on the document's own origin too. |
| [conditions.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/conditions.https.html) | not, and, and or combine true, false, and unknown as media queries do. Pending, errors, undeclared names, and general-enclosed are unknown. The last declaration of a name wins; declarations count only while their conditions are true, are invalid in style rules, and are tree-scoped. |
| [csp.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/csp.https.html) | @api requests are governed by connect-src and query modules by script-src. A blocked source is unavailable. |
| [csp-directives.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/csp-directives.https.html) | @api requests are governed by connect-src alone. A query module is governed by script-src: it is allowed by its URL, or by a hash that matches its integrity(), but never by a nonce, and 'strict-dynamic' doesn't trust it. A blocked source is unavailable, and nothing is requested. |
| [declarations.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/declarations.html) | @api and @script rules take a dashed-ident, a url or string with the modifiers the spec lists, and one display keyword. Anything else declares nothing, and the rules around it are kept. They count at the top level and in conditional group rules, not in style rules. |
| [evaluation.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/evaluation.https.html) | Every form of a condition is true, false, or unknown as in media queries, for sources that answer true or false, that are pending, that failed, or that aren't declared. An error-test looks at every test of its source, whatever its values and the name it was asked through. |
| [external-query-details.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/external-query-details.https.html) | What get(), status, error, answered, ready, and change events do, and when. Each name, list of values, and test has one ExternalQuery. |
| [external-query-set.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/external-query-set.https.html) | get() keeps one ExternalQuery for each name, values, and question, returns null for an undeclared name, and never asks. Two names for one source get two objects that report the same question. status, error, answered, ready, and change events report the question's state. |
| [insecure-context.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/insecure-context.html) | In a document that isn't a secure context, every @api and @script question is unavailable, and nothing is fetched. |
| [late-answers.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/late-answers.https.html) | With block, swap, or no keyword, an answer applies whenever it arrives. With fallback, it applies for a short time, and with optional, for a very short one. The periods apply only to the first answer. |
| [names.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/names.https.html) | @api and @script share one set of names, and the last declaration that counts wins, whatever its kind and wherever it is. When a name comes to refer to another source, its questions go there, once. Names are tree-scoped, as @keyframes names are. |
| [not-blocking.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/not-blocking.https.html) | A pending question in a render-blocking style sheet doesn't block scripts or delay DOMContentLoaded or load, and rendering waits for it no longer than its block period. |
| [param-literal.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/param-literal.https.html) | A param() test asks only if its name, its values, and param() itself are written literally in the style sheet. If any of them comes from var(), attr(), env(), if(), or a custom function, or the whole if() comes from a value that script set or registered, or from attr(), it is false and asks nothing. Nothing is substituted in @param. |
| [parsing.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/parsing.https.html) | @api and @script are CSSAPIRule and CSSScriptRule with name, href, and display; @param and @param-error are CSSParamRule and CSSParamErrorRule. Declarations with bad names, URLs, modifiers, or keywords are dropped. |
| [rendering.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/rendering.https.html) | While a question first needed by a render-blocking style sheet is pending, the document stays render-blocked for the question's block period and no longer: a short time with block, and a very short one with swap, fallback, optional, or no keyword. A question first needed by a style sheet that script added holds up nothing. |
| [rules.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/rules.html) | CSSAPIRule, CSSScriptRule, CSSParamRule, and CSSParamErrorRule have the members in the spec's IDL. The rules are found where they were written, hold the same contents as @media, and can be inserted and removed. |
| [script.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/script.https.html) | A query module's default export answers each question with its values as arguments. true, false, or a promise of one is an answer; anything else is invalid. A module that can't load or that is served without `External-Query-Module: ?1`, a style sheet from another origin, or a document without script makes the questions unavailable. |
| [script-asking.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/script-asking.https.html) | The module's default export is called in a task, never during style or layout, with the values as arguments. Only true, false, or a promise of one is an answer. refresh() asks every question of the module again just after the next animation frame callbacks, at most once a frame, and one that hasn't settled only after it does. The signal of watch() is aborted, and refresh() stops working, when no @script rule declares the module. |
| [script-loading.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/script-loading.https.html) | A module is loaded when a question to it is needed, as a module script would be, in the document's module map, and only if its own response has External-Query-Module: ?1. Without that, a function to call, or a successful load, every question to it is an error and, if it didn't opt in, nothing runs. |
| [script-refresh.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/script-refresh.https.html) | refresh() asks every question of the module again at the next rendering, once however many times it is called. The new answer applies, and a change event fires. Removing the last @script rule for the module aborts its signal and unloads it; declared again, it isn't run again, but watch() is called again with a new refresh function and signal, and the old refresh function does nothing. |
| [timeout-and-display.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/timeout-and-display.https.html) | A question that hasn't answered within its timeout() is an error: timeout. With optional, a question that hasn't answered when its short swap period ends is abandoned, and a late answer is ignored. With swap, a late answer still applies. |
| [timeouts.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/timeouts.https.html) | A question that hasn't answered when its timeout() has passed is an error, timeout, and a later answer is ignored. For a module, the time includes loading it, and a question that is asked again has the full time again. Without timeout(), a question waits as long as its source takes. |
| [without-script.https.html](https://github.com/arronei/CSS-Additions/blob/main/external-queries/tests/without-script.https.html) | In a document whose scripting is disabled, @api works, @param, @param-error, and param() follow its answers, and every question to a module is unavailable, without a request. |

## Manual test

| Test | What it checks |
| --- | --- |
| [external-queries-manual.https.html](external-queries-manual.https.html) | An `@api` answer with a freshness lifetime is asked for again once it is no longer fresh, at most once a minute, while the page is visible and the question is needed. A question that keeps flipping is reported to the console. A request is aborted on a timeout, and finishes when its question is abandoned. The page checks by script that the feature is there, and decides two of its four steps itself. It takes about 6 minutes, and needs https: or localhost and a server that sends `support/*.headers`, such as the WPT server. |
