# Accessibility preference media queries polyfill

A working JavaScript implementation of [Accessibility Preference Media Queries](../spec/index.bs): `prefers-bold-text`,
`prefers-button-shapes`, `prefers-differentiate-without-color`, `prefers-on-off-labels`, and
`prefers-reduced-caret-blink`. It exists to show that the spec's behavior can be built and is useful. It isn't meant as
a production library.

Browsers don't tell script about these settings, so each feature is `no-preference` until a page pretends otherwise.
What the polyfill implements is how the features are evaluated: protected (paint-only) until the user shares a
setting, and shared settings delivered with a delay, from [Privacy Protections](../../privacy-protections/spec/index.bs).

| File | What it is |
| --- | --- |
| [accessibility-preference-media-queries.js](accessibility-preference-media-queries.js) | The polyfill. Needs [media-feature-privacy.js](../../privacy-protections/polyfill/media-feature-privacy.js), loaded first. It does nothing when the browser supports the features natively. |
| [demo.html](demo.html) | The Polyfill demo: a checkbox for each setting and for sharing, with an example of each feature that responds. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The [conformance tests](../tests/) that the polyfill can't pass. |

To check a browser's own implementation, open the [Native demo (no polyfill)](../demo/).

## Use it

```html
<script src="../../privacy-protections/polyfill/media-feature-privacy.js"></script>
<script src="accessibility-preference-media-queries.js"></script>
<style>
  @media (prefers-button-shapes: show) { .link-button { text-decoration: underline; } }
</style>
```

`AccessibilityPreferenceMediaQueries.pretend({ 'prefers-button-shapes': 'show' })` turns settings on; a setting left
out is off, and `pretend(null)` turns them all off. `share(true)` pretends the user shares all settings with the page,
and `share(true, 'prefers-bold-text')` one of them. While a setting isn't shared, rules under it change only paint-only
properties. A shared setting changes anything, and its changes arrive after the spec's delay; lower
`AccessibilityPreferenceMediaQueries.timing.maxDelay` and `.minInterval` to see them sooner. After adding a style
sheet, call `AccessibilityPreferenceMediaQueries.update()`.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom system-media-queries/accessibility-preferences/polyfill/test.html | grep -E "PASS|FAIL"
```

All 5 tests pass in Chrome 158.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| Media features | `FEATURES` |
| Sharing a setting; Full and protected evaluation | `shared`, `share`, each feature's `protected()` |
| Changes | `timing`, and the engine's `schedule` and `deliver` |
| Embedded content | `sameOriginAsTop` |

## Where the polyfill differs from the spec

1. **No real values.** The polyfill can't read the operating system's settings, so it follows `pretend()` only, and
   sharing is a call, not the user's choice in the browser.
2. **Frames.** A cross-origin frame can't read its `allow` attribute, so it is always protected, even when the
   embedding page allows `accessibility-preferences`.
3. The engine's limits apply too: only `@media` rules, and the painted copy is visible to script. See its
   [README](../../privacy-protections/polyfill/README.md).
4. **Only the page that loads it.** Frames keep the browser's own behavior, unless they load the polyfill themselves, and
   then each has a delay of its own, where the spec has one delay for a page and its frames. Script
   could reach same-origin frames, also ones without script. `matchMedia()` isn't replaced, so a page can't read a shared
   setting with it, and the policy-controlled feature `accessibility-preferences` doesn't exist.

Nearly every conformance test reads `matchMedia()`, at least to prove that the browser knows the features, and all of them
fail with the polyfill, and are listed in [expected-failures.json](expected-failures.json). The nine subtests with frames of
another origin are a **limit of script** (2). The others are a **polyfill gap**: a script could do it, but this one doesn't
(3 and 4).

## Notes for browser engines

- Map each feature to the platform setting the spec names, and evaluate it protected unless the user has shared it
  with the site.
- In private browsing, keep evaluating the features protected, so the page still adapts without learning the setting.
