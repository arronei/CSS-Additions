# Screen capture media query polyfill

A working JavaScript implementation of [Screen Capture Media Query](../spec/index.bs). It exists to show that the
spec's behavior can be built and is useful. It isn't meant as a production library.

The feature is always protected: a rule under `(screen-capture: active)` can change how the page is painted, such as
blurring an account number, but not its layout, and script can't detect the capture. The polyfill implements that with
[Privacy Protections](../../privacy-protections/spec/index.bs) protected evaluation.

| File | What it is |
| --- | --- |
| [screen-capture-media-query.js](screen-capture-media-query.js) | The polyfill. Needs [media-feature-privacy.js](../../privacy-protections/polyfill/media-feature-privacy.js), loaded first. It does nothing when the browser supports the feature natively. |
| [demo.html](demo.html) | A bank account page that hides the balance, a key, and a message while you share the tab. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="../../privacy-protections/polyfill/media-feature-privacy.js"></script>
<script src="screen-capture-media-query.js"></script>
<style>
  @media (screen-capture: active) { .balance { filter: blur(.4em); } }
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
4. The engine's limits apply too: only `@media` rules, and the painted copy is visible to script. See its
   [README](../../privacy-protections/polyfill/README.md).

## Notes for browser engines

- Apply the painted style to the captured frames and the user's screen alike, so the person sharing sees what the
  audience sees.
- Never let layout, `matchMedia()`, or computed style depend on the actual value.
