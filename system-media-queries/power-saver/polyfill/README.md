# Reduced power preference polyfill

A working JavaScript implementation of [Reduced Power Preference Media Query](../spec/index.bs). It exists to show
that the spec's behavior can be built and is useful. It isn't meant as a production library.

Browsers don't tell script when a power-saving mode is on, so the polyfill's actual value is always `no-preference`
until a page pretends otherwise. What it does implement is how the feature is delivered: delayed change delivery from
[Privacy Protections](../../privacy-protections/spec/index.bs).

| File | What it is |
| --- | --- |
| [power-saver-media-query.js](power-saver-media-query.js) | The polyfill. Needs [media-feature-privacy.js](../../privacy-protections/polyfill/media-feature-privacy.js), loaded first. It does nothing when the browser supports the feature natively. |
| [demo.html](demo.html) | The Polyfill demo: an animated page that pauses its animations when you pretend a power-saving mode is on, after the spec's delay or a short one. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The [conformance tests](../tests/) that the polyfill can't pass. |

To check a browser's own implementation, open the [Native demo (no polyfill)](../demo/).

## Use it

```html
<script src="../../privacy-protections/polyfill/media-feature-privacy.js"></script>
<script src="power-saver-media-query.js"></script>
<style>
  @media (prefers-reduced-power: reduce) { .hero { animation: none; } }
</style>
```

`PowerSaverMediaQuery.pretend('reduce')` turns the mode on and `pretend('no-preference')` turns it off. The page gets
the change by delayed change delivery: after a random delay of up to 60 seconds, at most once every 10 minutes, at once
when a hidden page becomes visible. To see changes sooner, lower `PowerSaverMediaQuery.timing.maxDelay` and
`.minInterval` (in milliseconds). After adding a style sheet, call `PowerSaverMediaQuery.update()`.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom system-media-queries/power-saver/polyfill/test.html | grep -E "PASS|FAIL"
```

All 5 tests pass in Chrome 158.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| The `prefers-reduced-power` feature | `MediaFeaturePrivacy.define('prefers-reduced-power', …)` |
| Changes | `timing`, and the engine's `schedule` and `deliver` |

## Where the polyfill differs from the spec

1. **No real value.** The polyfill can't read the operating system's or the browser's power-saving mode, so it follows
   `pretend()` only.
2. **Reduced-exposure contexts** aren't detected, so the feature is never fixed at `no-preference` there.
3. The engine's limits apply too: only `@media` rules, no `matchMedia()`. See its
   [README](../../privacy-protections/polyfill/README.md).
4. **Only the page that loads it.** Frames keep the browser's own behavior. Script could reach same-origin frames, but
   not frames from another origin. A frame that loads the polyfill too has a delay of its own, where the spec has one delay
   for a page and its frames.

Nearly every conformance test reads `matchMedia()`, at least to prove that the browser knows the feature, and all of them
fail with the polyfill, and are listed in [expected-failures.json](expected-failures.json). The four subtests with
cross-origin frames are a **limit of script** (4). The others are a **polyfill gap**: a script could do it, but this one
doesn't (3 and 4).

## Notes for browser engines

- Report `reduce` for any power-saving mode the user turned on, in the operating system or the browser, and not for
  the battery level.
- Deliver changes with the privacy protections' delay, per document.
