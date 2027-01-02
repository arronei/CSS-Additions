# Try External queries in Chromium

This folder holds a Chromium patch that implements [External queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Web Platform Incubator (WPI) updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`external-queries.patch`](external-queries.patch) · <a href="external-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=external-queries), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`9db35b6677e3782f366bd848bf5de8bfd7819d28`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28) |
| Status | Verified 2027-01-01: it applied, built, and passed 599 of 599 tests |
| Runtime flag | `ExternalQueries` |

## Checks

WPI publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 599/599 proposal tests; web_tests: 28 tests ran as expected, 1 didn't: | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 968 tests ran as expected, 2 didn't: 1 of them also fail without the feature. Unsteady: external/wpt/css/css-conditional/container-queries/container-for-cue.html. | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Passed: 942 tests ran as expected (937 passed, 5 didn't), 1 didn't: 1 of them also fail without the feature. | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Asks the sources that `@api` and `@script` declare, and applies `@param`, `@param-error` and `param()` by their answers, behind the `ExternalQueries` runtime feature (implied by CSSAdditions).

**Declaring sources**

- `@api` and `@script` share one set of names in each tree. The last declaration that counts wins, across style sheets and conditional group rules, and a shadow tree sees the names of the trees around it.
- URLs can have the `timeout()`, `cross-origin()` and `referrer-policy()` modifiers, and `integrity()` on `@script` only.
- The `block`, `swap`, `fallback` and `optional` keywords set how long the first rendering waits, and how long an answer can still come in.

**Asking**

- Only the tests that the page's active style sheets need are asked, each once per document, however many rules use it.
- `@api` asks with a CORS `GET` request that has the values in `param`, checks the page's `connect-src` policy, and reads the JSON answer. An answer with a freshness lifetime is asked again when it ends, at most once a minute, and only while the page is visible.
- `@script` loads a module in the page's own module map and calls its default export. The style sheet must be from the page's origin, a module from another origin needs CORS, the module's response must have `External-Query-Module: ?1`, and the page's `script-src` policy applies. The module's `watch()` export can ask for a refresh.
- Both need a secure context.

**Applying**

- `@param` and `@param-error` work wherever `@media` does, in style rules and in `@function` rules too. `param()` works in `if()`.
- A test without an answer yet is unknown, so neither it nor its opposite applies.

**Script interfaces**

- `document.externalQueries` has `get()` and `ready`. Each `ExternalQuery` has its status, its error, an `answered` promise and `change` events.
- `CSSAPIRule`, `CSSScriptRule`, `CSSParamRule` and `CSSParamErrorRule` show the rules.

### Not implemented yet

- `@param` in a `@mixin` rule is ignored, and so is `param()` in keyframes made by script (`element.animate()`).
- A media query that changes for printing doesn't change which declarations count.
- `@when` isn't in Chromium, so the test that uses it can't pass.
- A question is kept for as long as its document, also after the style sheet that needed it is gone.
- There is no limit on how many different tests one source is asked.
- If another origin's style sheet asks a module's test first, the test's error stays, also when the page's own style sheet asks the same test later.
- A `timeout()` whose math function comes to zero or less is accepted (`tests/REQUIREMENTS.md`, Ambiguity 15). Marked `TODO: arronei:` in the parser.
- `conditionText` of `<general-enclosed>` is its text as written, comments included; the spec doesn't define it (`tests/REQUIREMENTS.md`, Ambiguity 9).
- The four at-rules count no use counter of their own.
- DevTools doesn't list `@param` and `@param-error` rules, or the rules inside them, in its flat rule list.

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
git fetch origin 9db35b6677e3782f366bd848bf5de8bfd7819d28
git checkout -b incubator/external-queries 9db35b6677e3782f366bd848bf5de8bfd7819d28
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
- `third_party/blink/renderer/core/css/conditional_exp_node.h`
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
- `third_party/blink/renderer/core/css/document_external_queries.cc`
- `third_party/blink/renderer/core/css/document_external_queries.h`
- `third_party/blink/renderer/core/css/document_external_queries.idl`
- `third_party/blink/renderer/core/css/external_query.cc`
- `third_party/blink/renderer/core/css/external_query.h`
- `third_party/blink/renderer/core/css/external_query.idl`
- `third_party/blink/renderer/core/css/external_query_api_request.cc`
- `third_party/blink/renderer/core/css/external_query_api_request.h`
- `third_party/blink/renderer/core/css/external_query_controller.cc`
- `third_party/blink/renderer/core/css/external_query_controller.h`
- `third_party/blink/renderer/core/css/external_query_exp_node.cc`
- `third_party/blink/renderer/core/css/external_query_exp_node.h`
- `third_party/blink/renderer/core/css/external_query_module.cc`
- `third_party/blink/renderer/core/css/external_query_module.h`
- `third_party/blink/renderer/core/css/external_query_question.cc`
- `third_party/blink/renderer/core/css/external_query_question.h`
- `third_party/blink/renderer/core/css/external_query_set.cc`
- `third_party/blink/renderer/core/css/external_query_set.h`
- `third_party/blink/renderer/core/css/external_query_set.idl`
- `third_party/blink/renderer/core/css/external_query_sheet_rules.cc`
- `third_party/blink/renderer/core/css/external_query_sheet_rules.h`
- `third_party/blink/renderer/core/css/parser/at_rule_descriptor_parser.cc`
- `third_party/blink/renderer/core/css/parser/css_at_rule_id.cc`
- `third_party/blink/renderer/core/css/parser/css_at_rule_id.h`
- `third_party/blink/renderer/core/css/parser/css_if_parser.cc`
- `third_party/blink/renderer/core/css/parser/css_parser_impl.cc`
- `third_party/blink/renderer/core/css/parser/css_parser_impl.h`
- `third_party/blink/renderer/core/css/resolver/cascade_resolver.h`
- `third_party/blink/renderer/core/css/resolver/style_cascade.cc`
- `third_party/blink/renderer/core/css/rule_set.cc`
- `third_party/blink/renderer/core/css/rule_set.h`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/css/style_engine.h`
- `third_party/blink/renderer/core/css/style_rule.cc`
- `third_party/blink/renderer/core/css/style_rule.h`
- `third_party/blink/renderer/core/css/style_sheet_collection.h`
- `third_party/blink/renderer/core/css/style_sheet_contents.cc`
- `third_party/blink/renderer/core/css/style_sheet_contents.h`
- `third_party/blink/renderer/core/dom/document.cc`
- `third_party/blink/renderer/core/dom/scripted_animation_controller.cc`
- `third_party/blink/renderer/core/dom/scripted_animation_controller.h`
- `third_party/blink/renderer/core/events/event_target_names.json5`
- `third_party/blink/renderer/core/frame/frame_serializer.cc`
- `third_party/blink/renderer/core/loader/modulescript/document_module_script_fetcher.cc`
- `third_party/blink/renderer/core/loader/modulescript/module_script_creation_params.h`
- `third_party/blink/renderer/core/loader/modulescript/module_script_loader.cc`
- `third_party/blink/renderer/core/loader/modulescript/module_script_loader.h`
- `third_party/blink/renderer/core/script/module_script.h`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/webexposed/global-interface-listing-expected.txt`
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
- `third_party/blink/web_tests/wpt_internal/external-queries/edge-cases-asking.https.html`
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

Asks and applies: the earlier version only parsed the rules.

- New: the source names, the `@api` requests, the query modules, timeouts, block and swap periods, refreshing, `@param`, `@param-error` and `param()` in styles, and `document.externalQueries`.
- `@param` and `@param-error` are also valid in `@function` rules.
- A CSS module script from another origin has that origin, so it can't declare a query module. The patch's own `edge-cases-asking.https.html` checks this.
- The first rendering also waits for a test in a `<link>` style sheet, not only in a `<style>` element.
- The interfaces are listed in Chromium's `webexposed/global-interface-listing-expected.txt`.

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
