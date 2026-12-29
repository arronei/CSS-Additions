# Try External queries in Chromium

This folder holds a Chromium patch that implements [External queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`external-queries.patch`](external-queries.patch) · <a href="external-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=external-queries), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | **Latest run 2026-12-26 on Chromium 37b5b9c89f:** didn't pass works, memory; see the results page. |
| Runtime flag | `ExternalQueries` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 93/600 proposal tests; web_tests: 1 tests ran as expected, 27 didn't: New failures: wpt_internal/external-queries/parsing.https.html, wpt_internal/external-queries/timeout-and-display.https.html, wpt_internal/external-queries/script-loading.https.html, wpt_internal/external-queries/declarations.html, wpt_internal/external-queries/api-request.https.html, wpt_internal/external-queries/csp.https.html, wpt_internal/external-queries/insecure-context.html, wpt_internal/external-queries/api-responses.https.html, wpt_internal/external-queries/abandoned.https.html, wpt_internal/external-queries/late-answers.https.html, wpt_internal/external-queries/rules.html, wpt_internal/external-queries/script-refresh.https.html, wpt_internal/external-queries/script.https.html, wpt_internal/external-queries/names.https.html, wpt_internal/external-queries/script-asking.https.html, wpt_internal/external-queries/external-query-set.https.html, wpt_internal/external-queries/csp-directives.https.html, wpt_internal/external-queries/without-script.https.html, wpt_internal/external-queries/api-request-parts.https.html, wpt_internal/external-queries/timeouts.https.html, wpt_internal/external-queries/conditions.https.html, wpt_internal/external-queries/api.https.html, wpt_internal/external-queries/not-blocking.https.html, wpt_internal/external-queries/param-literal.https.html, wpt_internal/external-queries/external-query-details.https.html, wpt_internal/external-queries/rendering.https.html, wpt_internal/external-queries/evaluation.https.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 536 tests ran as expected, 28 didn't: Unsteady: external/wpt/css/css-conditional/container-queries/container-for-cue.html. New failures: wpt_internal/external-queries/abandoned.https.html, wpt_internal/external-queries/evaluation.https.html, wpt_internal/external-queries/not-blocking.https.html, wpt_internal/external-queries/csp.https.html, wpt_internal/external-queries/timeouts.https.html, wpt_internal/external-queries/param-literal.https.html, wpt_internal/external-queries/parsing.https.html, wpt_internal/external-queries/api-request.https.html, wpt_internal/external-queries/rendering.https.html, wpt_internal/external-queries/timeout-and-display.https.html, wpt_internal/external-queries/external-query-set.https.html, wpt_internal/external-queries/late-answers.https.html, wpt_internal/external-queries/csp-directives.https.html, wpt_internal/external-queries/names.https.html, wpt_internal/external-queries/insecure-context.html, wpt_internal/external-queries/api-request-parts.https.html, wpt_internal/external-queries/conditions.https.html, wpt_internal/external-queries/api-responses.https.html, wpt_internal/external-queries/script-refresh.https.html, wpt_internal/external-queries/external-query-details.https.html, wpt_internal/external-queries/script.https.html, wpt_internal/external-queries/api.https.html, wpt_internal/external-queries/script-loading.https.html, wpt_internal/external-queries/rules.html, wpt_internal/external-queries/declarations.html, wpt_internal/external-queries/script-asking.https.html, wpt_internal/external-queries/without-script.https.html | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: All 536 tests ran as expected. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Parses the four external-query at-rules, `@api`, `@script`, `@param` and `@param-error`, behind the `ExternalQueries` runtime feature (implied by CSSAdditions). It doesn't fetch or run any source yet.

**`@api` and `@script`**

- Each has a `<dashed-ident>` name, a `<string>` or `<url>`, and an optional `block`, `swap`, `fallback` or `optional` keyword.
- URLs can have the `timeout()`, `cross-origin()` and `referrer-policy()` modifiers, and `integrity()` on `@script` only, each at most once and in any order.
- `timeout()` takes any `<time>`, math functions included. A literal zero, a negative time, an invalid value or an unknown modifier drops the rule.
- They are valid at the top level and in conditional group rules, but not in style rules.

**`@param` and `@param-error`**

- These are conditional group rules, allowed wherever `@media` is, including nested in style rules.
- Their prelude uses the `not`/`and`/`or` grammar of `<param-condition>` and `<error-condition>`.
- A parenthesized part is a test when it starts with a `<dashed-ident>` and is a valid `<param-test>` (strings and numbers) or `<error-test>` (an integer from 100 to 599, `unavailable`, `invalid` or `timeout`). Anything else that is balanced is `<general-enclosed>`.

**Script interfaces**

- `CSSAPIRule` and `CSSScriptRule` have `name`, `href` and `display` (`swap` when the keyword is omitted). `cssText` keeps every modifier, and keeps the keyword only when it was written.
- `CSSParamRule` and `CSSParamErrorRule` are `CSSConditionRule` subclasses.
- `conditionText` is the condition serialized, not the source text. Comments and extra white space go, with one space around `not`, `and` and `or` and after each comma.
- In it, names and strings are serialized as CSS identifiers and strings, numbers as CSS numbers, and error kinds in lowercase. `<general-enclosed>` keeps its text as written.

**What a page sees today**

- No question is ever asked, so every test stays pending (unknown), no `@param` or `@param-error` rule applies, and `param()` in `if()` is false. That is the spec's behavior before a source answers.

### Not implemented yet

- **Nothing is ever asked (the whole of #questions, #loading, #api-rule, #script-rule and #script-api).** This was left out on purpose: see the Part 2 decision in `changes`. Missing, each a spec section of its own:
  - No source name table: no last-declaration-wins across @api and @script, no tree scoping, and no counting of declarations only while their conditional group rules hold (#declaring).
  - No @api fetch (#api-request, #api-response): no GET with ?param=, no Accept: application/external-query+json, no CORS mode with same-origin credentials and the URL modifiers applied, no empty destination, no style sheet referrer, no connect-src CSP check, no secure-context check, no response parsing (status, media type, JSON `result`), and no re-asking when a response's freshness lifetime ends (#api-refresh).
  - No @script query module (#script-module, #script-test, #script-refresh): no module loading in the document's module map with the `External-Query-Module: ?1` opt-in, no script-src CSP check (hash from integrity(), never a nonce), no same-origin style sheet check, no default-export call in a task, and no watch()/refresh()/signal.
  - No timeouts (#timeouts), no block/swap periods and no abandoning (#display), and no render blocking for the block period (#not-blocking).
  - No evaluation (#evaluating, #evaluating-error): conditions are never evaluated, so the spec's Kleene rules aren't implemented, including that a pending or abandoned test is unknown (so `@param (--a) or (--b)` applies when --a is true and --b is pending or abandoned) and that an @param-error rule applies as soon as one test of its source is in error with a matching kind, even while other tests of that source are pending. The condition tree is parsed, but each test is kept only as its serialization, without its name and values.
  - No ExternalQuerySet / ExternalQuery interfaces and no document.externalQueries (#script-api).
  - param() in if() isn't a real test: it parses as `<general-enclosed>` (as it did before this patch) and is always false, so the #param-literal rule holds trivially.
  - The same-origin rule for query modules (#script-module, #security-script): a style sheet that was fetched has the origin of the URL its response came from, after any redirects, not of the URL that was requested, so a same-origin URL that redirects to another site can't declare a query module (style elements and script-made sheets have the document's origin). When the fetching part is written, it must compare the document's origin with the style sheet's response URL, not the requested one. Nothing is fetched yet, so no code depends on it.
- A timeout() whose math function comes to zero or less is accepted (`<time [0s,∞]>` clamps it, which is found after parsing); only a literal zero is rejected (tests/REQUIREMENTS.md, Ambiguity 15). Marked `TODO: arronei:` in the parser.
- conditionText of `<general-enclosed>` is its text as written, comments included; the spec doesn't define it (tests/REQUIREMENTS.md, Ambiguity 9).
- The four at-rules count no use counter of their own.
- DevTools: the inspector doesn't list @param/@param-error rules or the rules inside them in its flat rule list.
- Not verified by a build: this update (ConsumeTime for timeout(), the stored URL modifiers, the `<param-test>`/`<error-test>` leaf parser and the moved switch cases) was checked by reading only.

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
git checkout -b incubator/external-queries 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/external-queries.patch
```

[`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other CSS Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable CSS Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/bindings/generated_in_core.gni`
- `third_party/blink/renderer/bindings/idl_in_core.gni`
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/css_api_rule.h`
- `third_party/blink/renderer/core/css/css_api_rule.idl`
- `third_party/blink/renderer/core/css/css_external_query_rule.cc`
- `third_party/blink/renderer/core/css/css_external_query_rule.h`
- `third_party/blink/renderer/core/css/css_external_source_rule.cc`
- `third_party/blink/renderer/core/css/css_external_source_rule.h`
- `third_party/blink/renderer/core/css/css_grouping_rule.h`
- `third_party/blink/renderer/core/css/css_param_error_rule.h`
- `third_party/blink/renderer/core/css/css_param_error_rule.idl`
- `third_party/blink/renderer/core/css/css_param_rule.h`
- `third_party/blink/renderer/core/css/css_param_rule.idl`
- `third_party/blink/renderer/core/css/css_rule.h`
- `third_party/blink/renderer/core/css/css_script_rule.h`
- `third_party/blink/renderer/core/css/css_script_rule.idl`
- `third_party/blink/renderer/core/css/parser/at_rule_descriptor_parser.cc`
- `third_party/blink/renderer/core/css/parser/css_at_rule_id.cc`
- `third_party/blink/renderer/core/css/parser/css_at_rule_id.h`
- `third_party/blink/renderer/core/css/parser/css_parser_impl.cc`
- `third_party/blink/renderer/core/css/parser/css_parser_impl.h`
- `third_party/blink/renderer/core/css/style_rule.cc`
- `third_party/blink/renderer/core/css/style_rule.h`
- `third_party/blink/renderer/core/css/style_sheet_contents.cc`
- `third_party/blink/renderer/core/frame/frame_serializer.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/external-queries/README.md`
- `third_party/blink/web_tests/wpt_internal/external-queries/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/external-queries/abandoned.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/api-request-parts.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/api-request.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/api-responses.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/api.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/external-queries/conditions.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/csp-directives.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/csp.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/declarations.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/evaluation.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/external-queries-manual.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/external-query-details.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/external-query-set.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/insecure-context.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/late-answers.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/names.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/not-blocking.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/param-literal.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/parsing.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/rendering.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/rules.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/script-asking.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/script-loading.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/script-refresh.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/script.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/answer.py`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/credentials.json`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/credentials.json.sub.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/cross-origin-sheet.css`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/insecure-frame.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/module-cors.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/module-cors.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/module.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/module.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/not-a-function.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/not-a-function.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/not-opted-in.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/page-server-worker.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/page-server-worker.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/page-server.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/questions.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/slow-question.css`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/throws.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/throws.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/watch.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/watch.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/timeout-and-display.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/timeouts.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/without-script.https.html`
- `tools/metrics/histograms/enums.xml`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable CSS Additions**, set it to Enabled, and restart. That one switch turns on every CSS Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=ExternalQueries
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](../polyfill/): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=ExternalQueries node tools/run-tests.mjs external-queries
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/external-queries/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=ExternalQueries wpt_internal/external-queries
```

## Changes since the last patch

Brought up to the reviewed spec and tests (CSS-Additions b87c241, 598 subtests in 27 files).

- `timeout()` now takes math functions, such as `timeout(calc(1s + 500ms))`, through the normal `<time>` parser; a literal zero is still invalid.
- The URL modifiers are stored, and CSSAPIRule/`CSSScriptRule` `cssText` now serializes them, so `cssText` parses back to the same declaration.
- `conditionText` of `@param` and `@param-error` is now the condition serialized as the spec says, not the source text with white space collapsed: `<param-test>` and `<error-test>` are parsed (names, strings, numbers, status codes and error kinds), so comments and white space go and strings keep their own.
- The spec's other changes (an `@param-error` rule applies as soon as one test of its source fails; an abandoned test is unknown, so `(--a) or (--b)` applies when --a is true; 'asked once per document' now names the refresh sections as exceptions) are about asking and evaluating, which this patch doesn't do, so they change only `gaps`.
- Fixed for stacking with other patches: case labels that sat bare just before a shared statement now sit before an existing label, the edited `IsConditionRule` and `StyleRuleCondition` chains and the at-rule table's feature member are back as they were with new lines added, and `StyleRuleGroup`'s downcast now allows `@param`/`@param-error` (a DCHECK on copy-on-write of a shared sheet and in `@private` binding collection).
- Part 2 (asking questions) was not attempted: it needs a source name table with tree scoping, condition evaluation wired into `RuleSet` building and style invalidation, `@api` fetches through `ResourceFetcher` with CORS, credentials, referrer and CSP, query-module loading through the module map with an opt-in header and CSP, timeouts, block/swap periods and render blocking, and the `ExternalQuerySet`/`ExternalQuery` interfaces.
- That is a large, privacy- and security-sensitive network feature that can't be checked without a build, and no smaller subset makes any behaviour test pass, so it stays a listed gap.
- Resynced `wpt_internal/external-queries` with the proposal's tests (now 27 test files plus `REQUIREMENTS.md`, `baseline-passes.json` and the new support files) and extended `edge-cases.html` for `timeout()` with `calc()`, modifiers in `cssText`, `conditionText` serialization, `<general-enclosed>` tests, and an `@param` rule in a shared style sheet.

**Follow-up for CSS-Additions 6f6a17b (600 subtests)**

- Resynced the tests (`script-loading.https.html`'s redirected style sheet tests, `script.https.html`'s `allow_uncaught_exception`), and replaced the open redirect question in `gaps` with the spec's rule that a fetched style sheet has the origin of its response URL after redirects; no code changes, since nothing is fetched yet.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "external-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [External queries](https://github.com/arronei/CSS-Additions/tree/main/external-queries) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
