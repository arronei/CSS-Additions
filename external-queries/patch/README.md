# Try External queries in Chromium

This folder holds a Chromium patch that implements [External queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`external-queries.patch`](external-queries.patch) · <a href="external-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=external-queries), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | **Builds; not tested yet.** It applied and built with every other patch on the revision above. Test results show here as they come in. |
| Runtime flag | `ExternalQueries` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: web_tests (the proposal's tests and the patch's own): [11/11] wpt_internal/external-queries/script.https.html failed unexpectedly (asserts failed) 3.9249s New failures: wpt_internal/external-queries/api-request.https.html, wpt_internal/external-queries/api.https.html, wpt_internal/external-queries/not-blocking.https.html, wpt_internal/external-queries/external-query-set.https.html, wpt_internal/external-queries/timeout-and-display.https.html, wpt_internal/external-queries/conditions.https.html, wpt_internal/external-queries/csp.https.html, wpt_internal/external-queries/parsing.https.html, wpt_internal/external-queries/insecure-context.html, wpt_internal/external-queries/script-refresh.https.html, wpt_internal/external-queries/script.https.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: Parser-only change. The new prelude parsing reads tokens through CSSParserTokenStream and its BlockGuards (no raw buffers, no indexing), stores the name, URL text and keyword as WTF strings, and runs no script, fetches nothing, adds no IPC and touches nothing cross-origin. New StyleRule and CSSRule classes hold their rule with Member<> and trace it. With the feature off, the at-rule names aren't recognized and nothing changes. The proposal's fetch and script-running parts, which would need a full security review, are not implemented. | [Details](RESULTS.md#security-review) |

## What the patch implements

Parses the four external-query at-rules behind the ExternalQueries runtime feature (implied by CSSAdditions). @api and @script source declarations are parsed with their <dashed-ident> name, a <string> or <url> (including the timeout(), cross-origin(), referrer-policy() and, on @script only, integrity() URL modifiers, each at most once, with invalid values, zero timeouts and unknown modifiers dropping the rule) and an optional block/swap/fallback/optional keyword (display reports swap when it's omitted, and cssText keeps the keyword only when it was written); they are valid at the top level and in conditional group rules, but not in style rules, and are exposed as CSSAPIRule and CSSScriptRule with name, href and display. @param and @param-error are conditional group rules whose prelude is checked for the not/and/or grammar of <param-condition>/<error-condition> (each parenthesized test is kept as <general-enclosed>); they are allowed wherever @media is, including nested in style rules, and are exposed as CSSParamRule and CSSParamErrorRule (CSSConditionRule subclasses with conditionText). No question is ever asked, so every test stays pending and no @param or @param-error rule applies, which is the spec's behaviour before a source answers. param() inside if() already parses through if()'s <general-enclosed> handling and is always false.

### Not implemented yet

- No question is asked: no @api fetch (GET with ?param=, Accept header, CORS, credentials, referrer policy), no @script module loading (so no External-Query-Module: ?1 opt-in check) or default-export call, no watch()/refresh(), and no re-asking of @api tests when a response's freshness lifetime ends (#api-refresh). Every test stays pending, so @param and @param-error rules never apply, and most of the proposal's behaviour tests (api, api-request, conditions, csp, script, script-refresh, timeout-and-display, not-blocking, insecure-context) are expected to fail.
- No ExternalQuerySet / ExternalQuery interfaces and no document.externalQueries, so external-query-set.https.html and parsing.https.html's 'the interfaces' test fail, and every behaviour test fails at its first document.externalQueries.get().
- <param-test> and <error-test> aren't parsed into names and values; each parenthesized test is stored as <general-enclosed> text, and conditionText is the prelude with white space collapsed (white space inside strings is collapsed too).
- URL modifiers are validated but not stored: cssText of @api/@script drops them, and timeout() isn't used.
- The <query-display> keyword is stored and reported but has no effect: no block/swap periods, no render blocking.
- Source names aren't collected: no last-declaration-wins, no tree scoping, no conditional declarations counting only while their conditions hold.
- param() in if() isn't a real test: it parses as <general-enclosed> (as it did before this patch) and is always false, so the #param-literal rule (a param() whose name or values come from var()/attr() is false and asks nothing) holds trivially.
- The four at-rules count as the obsolete WebFeature kOBSOLETE_PageDestruction instead of having use counters of their own.
- DevTools: the inspector doesn't list @param/@param-error rules or the rules inside them in its flat rule list.
- Not verified by a build: the new IDL bindings (CSSAPIRule, CSSScriptRule, CSSParamRule, CSSParamErrorRule header names derived from the interface names) and the exhaustive StyleRuleBase::RuleType / CSSRule::Type switches were checked by reading only.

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
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/external-queries 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/external-queries.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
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
- `third_party/blink/web_tests/wpt_internal/external-queries/api-request.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/api.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/conditions.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/csp.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/external-query-set.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/insecure-context.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/not-blocking.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/parsing.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/script-refresh.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/script.https.html`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/answer.py`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/cross-origin-sheet.css`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/helpers.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/module.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/module.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/not-a-function.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/not-a-function.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/not-opted-in.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/slow-question.css`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/throws.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/throws.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/watch.js`
- `third_party/blink/web_tests/wpt_internal/external-queries/support/watch.js.headers`
- `third_party/blink/web_tests/wpt_internal/external-queries/timeout-and-display.https.html`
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

Follows the spec's rename of @error to @param-error (CSSErrorRule is now CSSParamErrorRule; @error is no longer recognized) and its new default <query-display> of swap instead of block. Resynced the wpt_internal tests with the proposal's tests (including the External-Query-Module .headers files and the new param-literal and opt-in tests) and updated edge-cases.html for both changes. The machinery that asks questions (document.externalQueries, @api fetches, @script modules) is still not implemented, so the behaviour tests still fail.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "external-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
