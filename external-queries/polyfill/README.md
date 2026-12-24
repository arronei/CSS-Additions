# External queries polyfill

A working JavaScript implementation of [External Queries](../spec/index.bs): `@api`, `@script`, `@param`, `@param-error`,
`param()` in `if()`, the display keywords, and `document.externalQueries`. It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [external-queries.js](external-queries.js) | The polyfill. One script, no dependencies, no build step. |
| [demo.html](demo.html) | The Polyfill demo: a shop page that asks a pretend server whether the store is open, whether there's a sale, and which holiday theme to use, and asks a script for the moon's phase. Change the server's latency and errors to see `swap`, `fallback`, `optional`, and `@param-error` at work. |
| [moon.js](moon.js) | The demo's query module: answers whether the moon is in a phase on a date, and refreshes hourly with `watch()`. |
| [test.html](test.html) | Self-checking tests, with a stub `fetch` and `data:` modules. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json), [varying-results.json](varying-results.json) | The [conformance](../tests/) subtests that fail with the polyfill, and one that can go either way. |

The [Native demo (no polyfill)](../demo/) checks a browser's own implementation instead.

## Use it

Load the script in `<head>`, before the style sheets, so it can hold the first paint for `block` sources:

```html
<script src="external-queries.js"></script>
<style>
  @api --store-open url("/api/store/open") swap;
  @script --moon url("moon.js");

  .badge { display: none; }
  @param(--store-open) { .badge { display: inline; } }
  @param-error(--store-open) { .hours { outline: 2px solid red; } }
  .sky { background: if(param(--moon, "full"): gold; else: navy); }
</style>
```

Browsers drop the new rules, so the polyfill reads the text of each `<style>` element and each same-origin or CORS
`<link>` style sheet, turns its style sheet off, and adds a rewritten copy in a `<style>` element just after it. The
author's element and its text are left as they are. `@api` and `@script` rules are removed and kept in script. The prelude of each
`@param` and `@param-error` rule becomes an `@media` rule that the polyfill turns on (`all`) and off (`not all`) as answers
arrive. Each `param()` in `if()` becomes `style(--xq-N: true)`, with `--xq-N` set on `:root` while the answer is true.

Script reads answers through `document.externalQueries`, as in the spec:

```js
const q = document.externalQueries.get('--moon', 'full');
q.status;                 // "unasked", "pending", "true", "false", "error", or "abandoned"
q.addEventListener('change', () => console.log(q.status, q.error));
await document.externalQueries.ready;
```

A query module has to be served with the response header `External-Query-Module: ?1`, as the spec requires, or its
questions are `unavailable` and it never runs. The polyfill checks the header with a `fetch()` of the module before
importing it. That check and the import are two requests, which a native implementation would make as one, so a
server that answers them differently can get past the header and `integrity()`. The check also goes through
`connect-src`, not `script-src`. A demo on a static host that can't send headers can set `window.externalQueriesSkipModuleOptIn = true`
before a module loads; the demo and the tests here do that. Don't do it on a real site, because the header is what
stops injected CSS from running a script the server never meant to be a query module.

After changing a style sheet's text, call `ExternalQueries.update()`. `ExternalQueries.transform(text)` and
`ExternalQueries.parseCondition(prelude, 'param' | 'error')` are there for tests.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom external-queries/polyfill/test.html | grep -E "PASS|FAIL"
```

All 17 tests pass in Chrome 158. The demo needs a server (for example `python -m http.server`), because modules don't
load from `file:` URLs.

The spec's [conformance tests](../tests/) can run with the polyfill too, from the repository's root:
`node tools/run-tests.mjs --polyfill external-queries`. 372 or 373 of the 600 subtests pass. 227 others are in
[expected-failures.json](expected-failures.json), and [REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-expected-failures)
labels each one: 5 are a **limit of script** (difference 7), 185 a **polyfill gap** (differences 1, 3, 5, 6, and 8), and 36 a
**polyfill bug** (differences 9 to 12); 1 needs `@when`, which the browser doesn't have. One more,
in [varying-results.json](varying-results.json), depends on how fast the polyfill's second request for a `<link>` style sheet is:
"rendering waits for a pending question no longer than its block period" passes only if the question is known at the first frame.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| Declaring sources | `transform`, `parseSource`, `resolve` |
| Asking questions | `transform`, `parseCondition` |
| Tests; Evaluating `@param` and `param()`; Evaluating `@param-error` | `testFor`, `evaluate`, `paramTest`, `errorTest` |
| When answers arrive; Waiting for answers; Timeouts | `PERIODS`, `holdRendering`, `ask`, `settle` |
| Asking a web API: the `@api` rule | `askApi` |
| Asking a script: the `@script` rule; Asking again | `loadModule`, `askScript`, `refresh` |
| Reading answers from script | `ExternalQuery`, `externalQueries` |

## Where the polyfill differs from the spec

1. **Style sheets it can read.** `<style>` elements and same-origin or CORS `<link>` style sheets in the document.
   Not `@import`ed sheets, style sheets in shadow roots, constructed style sheets, or `style` attributes.
2. **Holding rendering.** `block` hides the page with `:root { visibility: hidden }` rather than delaying the first
   rendering, so layout and script still run during the block period.
3. **Rendering opportunities.** Change events and refreshes wait for an animation frame, with a 100 ms timer instead
   when the page is hidden and frames don't run.
4. **Asking an API again.** The spec asks an `@api` question again when its response's `max-age` runs out. The polyfill
   asks each question once per page load.
5. **CSSOM.** The spec's rule interfaces for `@api`, `@script`, `@param`, and `@param-error` aren't provided: the CSSOM shows
   the rewritten `@media` rules, and `insertRule()` and `deleteRule()` on the author's style sheet don't see or change these
   rules. There are no `ExternalQuery` and `ExternalQuerySet` interfaces either.
6. **When a style sheet is seen.** `document.externalQueries.get()` returns null for a name whose style sheet was added in the
   same task, because the polyfill hears of it in a microtask, and for a name in a `<link>` until a second request for it ends.
   Frames aren't handled, unless they load the polyfill themselves.
7. **What script can't see or do.** `change` events aren't trusted. A module on another origin is `unavailable`, although it opted in,
   unless its server sends `Access-Control-Expose-Headers: External-Query-Module`. A module that the page has already imported is
   requested again, to check its header. A name declared in a cross-origin style sheet without CORS isn't declared, and
   the referrer of a question that a style sheet on another origin declares is the document, not that style sheet.
8. **A module's requests.** The first one, which checks the header, has no "script" destination, and ignores `referrer-policy()` and the
   style sheet's location.
9. **Parentheses in `param()`** (a bug). A `param()` with a function in it, such as `var()` or `attr()`, breaks its whole declaration. It asks
   nothing, as the spec says, but `if()` doesn't go on to `else`.
10. **Reading declarations and conditions** (a bug). A comment, an escape, or a missing space makes some valid declarations invalid, as do
    `timeout(1e3ms)`, `timeout(calc(…))`, and a last declaration without a semicolon. `timeout("1s")`, `or(--b)`, and
    `@param-error (--a, 404.0)` are accepted.
11. **Declarations that don't count** (a bug). One in an `@param` rule that doesn't apply, in `@keyframes`, in a disabled style sheet,
    or in one whose `media` doesn't match, still declares its name.
12. **Script values** (a bug). `onchange` gets an event with no `target`, `get()` doesn't convert or check its arguments, and a number in a
    request has all its decimals, not at most 6.
13. **A redirected style sheet** (a bug) has the origin of the URL in the `<link>`, not of the response, so a redirect to another
    origin's style sheet can declare a query module.

## Notes for browser engines

- Treat a test like a web font load: start it when a matching rule is first needed, and let the display keyword decide
  how long rendering waits, with the same timers as `font-display`.
- Key tests by the source's URL and values, not its name, so two names for one source ask once.
