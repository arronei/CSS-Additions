# Screen capture media query polyfill

A working JavaScript implementation of [Screen Capture Media Query](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

The feature is always protected: a rule under `(screen-capture: active)` can change how the page is painted, such as
blurring an account number, but not its layout, and script can't detect the capture. The polyfill implements that with
[Privacy Protections](../../privacy-protections/spec/index.bs) protected evaluation.

| File | What it is |
| --- | --- |
| [screen-capture-media-query.js](screen-capture-media-query.js) | The polyfill. Needs [media-feature-privacy.js](../../privacy-protections/polyfill/media-feature-privacy.js), loaded first. It does nothing when the browser supports the feature natively. |
| [demo.html](demo.html) | The Polyfill demo: a bank account page that hides the balance, a key, and a message while you share the tab. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The [conformance subtests](../tests/) that fail with the polyfill. |

To check a browser's own implementation, use the [Native demo (no polyfill)](../demo/).

## Use it

```html
<script src="../../privacy-protections/polyfill/media-feature-privacy.js"></script>
<script src="screen-capture-media-query.js"></script>
<style>
  @media (screen-capture: active) { .balance { color: transparent; text-shadow: 0 0 .6em rgb(0 0 0 / .6); } }
</style>
```

The polyfill sees the captures this page starts with `navigator.mediaDevices.getDisplayMedia()`. The value is `active`
while such a capture includes this document (a tab capture of this tab, or a window or screen capture) and the document
is visible. `ScreenCaptureMediaQuery.pretend('active')` pretends a capture, and `pretend(null)` follows real ones again.
After adding a style sheet, call `ScreenCaptureMediaQuery.update()`.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom system-media-queries/screen-capture/polyfill/test.html | grep -E "PASS|FAIL"
```

All 5 tests pass in Chrome 158.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| The `screen-capture` feature; Being captured | The `getDisplayMedia` wrapper, `update` |
| Why the feature is always protected | `protected: () => true`, `observable: 'none'` |
| Timing | `update` on track `ended` and `stop()`, and on `visibilitychange` |

## Where the polyfill differs from the spec

1. **Other apps' captures.** The spec matches any capture the browser knows about, including ones started by other
   pages, extensions, and the operating system's tools. The polyfill only sees captures its own page started.
2. **Window captures.** A captured window can't be matched to the window the page is in, so any window capture counts.
   A tab capture is matched with Capture Handle where the browser supports it.
3. **The page can tell.** The polyfill is page script, so the page knows when it starts a capture. The spec's goal,
   that the page can't detect a capture, needs the browser.
4. The engine's limits apply too: only `@media` rules, so `matchMedia()` doesn't know the feature, and the painted copy is visible to script
   (polyfill gap). See its [README](../../privacy-protections/polyfill/README.md).
5. **Only its own document.** Frames that don't load the polyfill don't have the feature. A script could reach same-origin ones, such as those
   without script (polyfill gap), but not cross-origin ones (limit of script).
6. **Timing.** The spec doesn't let a captured frame show the page before it is painted as captured. The polyfill repaints after the capture has started, up to half a second
   late for a tab capture, because it recognizes its own tab by a capture handle (polyfill gap).

"Limit of script" means a script can't do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong. Because of 4 and 5, every
conformance subtest fails with the polyfill: [expected-failures.json](expected-failures.json) lists them, and
[REQUIREMENTS.md](../tests/REQUIREMENTS.md) says why.

## Notes for browser engines

- Apply the painted style to the captured frames and the user's screen alike, so the person sharing sees what the
  audience sees.
- Never let layout, `matchMedia()`, or computed style depend on the actual value.
