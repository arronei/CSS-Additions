# Form factor media query polyfill

A working JavaScript implementation of [Form Factor Media Query](../spec/index.bs), as far as page script can see. It
exists to show that the spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [form-factor-media-query.js](form-factor-media-query.js) | The polyfill. One script, no dependencies, no build step. It does nothing when the browser supports the feature natively. |
| [demo.html](demo.html) | The Polyfill demo: a news card that adapts to a television, a watch, a car, or an e-ink screen, with checkboxes to pretend. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The [conformance subtests](../tests/) that fail with the polyfill. |

To check a browser's own implementation, use the [Native demo (no polyfill)](../demo/).

## Use it

```html
<script src="form-factor-media-query.js"></script>
<style>
  @media (form-factor: tv) { :root { font-size: 24px; } }
  @media (form-factor: mobile) and (not (form-factor: watch)) { .sidebar { display: none; } }
</style>
```

A device can have several form factors, so a keyword matches when it is one of them. The polyfill starts from the
coarse mobile signal plus a few `User-Agent` tokens, then replaces that with the `Sec-CH-UA-Form-Factors` client hint
once `getHighEntropyValues()` resolves, and rewrites each `@media` rule that uses `form-factor`.

To try another device, call `FormFactorMediaQuery.pretend(['watch', 'mobile'])`, and
`FormFactorMediaQuery.pretend(null)` to go back.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=3000 --dump-dom system-media-queries/form-factor/polyfill/test.html | grep -E "PASS|FAIL"
```

All 8 tests pass in Chrome 152.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 2 The `form-factor` feature | `VALUES`, `evaluate` |
| 2.1 Where the value comes from | `getHighEntropyValues(['formFactors'])`, `fallback` |
| 2.2 Televisions | `guessFor` |
| 2.5 Reduced exposure, the coarse form factor | `coarseFor` |

## Where the polyfill differs from the spec

1. **Guessing.** Only Chromium exposes `formFactors`, and only asynchronously. Everywhere else the polyfill guesses:
   the mobile bit, `User-Agent` tokens for televisions, headsets, watches and e-readers, and `(update: slow)` for
   e-ink. A browser knows the answer; these patterns will misclassify devices.
2. **Timing.** When the client hint is available, the page starts with the guess and switches when the promise
   resolves. The spec fixes the value when the document is created.
3. **No frame or privacy limits.** The polyfill doesn't apply the `ch-ua-form-factors` policy in cross-origin frames,
   and can't detect a private mode. Those limits keep information from a page; a polyfill is part of the page.
4. **Only `@media` rules.** Queries in `<link media>`, `<source media>`, `@import … media`, and `matchMedia()` aren't
   handled, nor are constructed style sheets (polyfill gap) or cross-origin style sheets (limit of script: a page can't
   read their rules).
5. **Only its own document.** Frames that don't load the polyfill don't have the feature. A script could reach
   same-origin ones, also without script, and apply the policy to them (polyfill gap), but not cross-origin ones (limit
   of script).
6. **Guesses are added to the client hint** (polyfill bug). Where the browser has the hint, the spec allows only `tv`
   beyond it, but the polyfill also adds the `xr`, `watch`, and `eink` it guesses from the `User-Agent` string.
7. **An empty client hint** (polyfill bug). The spec makes it `other`, or `tv` alone on a television; the polyfill
   keeps its guess, which always includes `mobile` or `desktop`.
8. **The coarse form factor** (polyfill bug). Without `navigator.userAgentData`, the polyfill also takes "Android",
   "iPhone", "iPad", and "Watch" in the `User-Agent` string as mobile. The spec looks only for "Mobile", so an Android
   tablet is `desktop` there. With it, the polyfill ignores a "Mobile" token in the `User-Agent` string.
9. **Insecure contexts** (polyfill bug). A document that isn't a secure context has only the coarse form factor in the
   spec. The polyfill adds what it guesses from the `User-Agent` string there too.

"Limit of script" means a script can't do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does
something wrong. Because of 4 and 5, every conformance subtest fails with the polyfill:
[expected-failures.json](expected-failures.json) lists them, and [REQUIREMENTS.md](../tests/REQUIREMENTS.md) says why.

## Notes for browser engines

- An engine that implements `Sec-CH-UA-Form-Factors` already computes this list. Use the same list, add `tv` for
  television and set-top devices, and map anything else to `other`. Chromium currently derives the hint from the
  mobile bit, so the feature will be as coarse as the hint until the engine classifies devices further.
- Apply the `ch-ua-form-factors` permissions policy, the one that already delegates the hint, and fall back to the
  coarse form factor where it isn't allowed.
