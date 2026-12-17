# External queries polyfill

A working JavaScript implementation of [External Queries](../spec/index.bs): `@api`, `@script`, `@param`, `@param-error`,
`param()` in `if()`, the display keywords, and `document.externalQueries`. It exists to show that the spec's behavior
can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [external-queries.js](external-queries.js) | The polyfill. One script, no dependencies, no build step. |
| [demo.html](demo.html) | A shop page that asks a pretend server whether the store is open, whether there's a sale, and which holiday theme to use, and asks a script for the moon's phase. Change the server's latency and errors to see `swap`, `fallback`, `optional`, and `@param-error` at work. |
| [moon.js](moon.js) | The demo's query module: answers whether the moon is in a phase on a date, and refreshes hourly with `watch()`. |
| [test.html](test.html) | Self-checking tests, with a stub `fetch` and `data:` modules. Open the page and it prints `PASS`/`FAIL` lines. |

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
   the rewritten `@media` rules.

## Notes for browser engines

- Treat a test like a web font load: start it when a matching rule is first needed, and let the display keyword decide
  how long rendering waits, with the same timers as `font-display`.
- Key tests by the source's URL and values, not its name, so two names for one source ask once.
