# Privacy protections polyfill

A working JavaScript implementation of the mechanisms in [Privacy Protections for Media Features](../spec/index.bs):
protected evaluation and delayed change delivery. It is the shared engine for the
[power saver](../../power-saver/polyfill/), [screen capture](../../screen-capture/polyfill/), and
[accessibility preferences](../../accessibility-preferences/polyfill/) polyfills, and does nothing on its own. It
exists to show that the spec's behavior can be built. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [media-feature-privacy.js](media-feature-privacy.js) | The engine. One script, no dependencies, no build step. Load it before the feature polyfills that use it. |
| [test.html](test.html) | Self-checking tests, with a made-up feature. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The [conformance subtests](../tests/) that fail with the polyfill: all of them, because it defines no feature. |

To see the engine at work, open the polyfill demos of the three polyfills above. To check a browser's own implementation, use the
[Native demo (no polyfill)](../demo/).

## Use it

A feature polyfill defines its feature and reports its actual value:

```js
const set = MediaFeaturePrivacy.define('prefers-example', {
  values: ['no-preference', 'on'],
  falsy: 'no-preference',             // the value that is false in a boolean context
  observable: 'no-preference',        // what script and layout see while the feature is protected
  protected: () => true,              // whether this document uses protected evaluation now
  timing: { maxDelay: 60_000, minInterval: 600_000 }, // delayed change delivery, in ms; null for none
  actual: 'no-preference',
});
set('on');
```

The engine rewrites every `@media` rule that uses a defined feature. A rule under a protected feature is split in two
copies: one keeps the paint-only declarations and custom properties, and is evaluated with the actual value; the other
keeps everything else, and is evaluated with the observable value. Together they paint the actual value without
changing layout. A feature that isn't protected gets its value by delayed change delivery: after a random delay of up
to `maxDelay`, at most once per `minInterval`, at once when a hidden page becomes visible, and never while it's hidden.

`MediaFeaturePrivacy.evaluate(mediaText, 'painted' | 'observable')` gives the rewritten media text, and
`MediaFeaturePrivacy.paintOnly(property, value)` says whether a declaration is paint-only. After adding a style sheet,
call `MediaFeaturePrivacy.update()`.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom system-media-queries/privacy-protections/polyfill/test.html | grep -E "PASS|FAIL"
```

All 8 tests pass in Chrome 158.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| Protected evaluation; Observable style and painted style | `visit`, `replace`, `rewrite`: the observable and painted copies of each rule |
| Paint-only properties | `PAINT_ONLY`, `paintOnly` |
| Delayed change delivery; Delivered values | `schedule`, `deliver`, the `visibilitychange` and `pageshow` listeners |
| Frame-scoped exposure | Each feature's `protected()`, defined by the feature polyfill |

## Where the polyfill differs from the spec

1. **Only `@media` rules.** `matchMedia()`, `<link media>`, `<source media>`, and `@import … media` aren't handled,
   nor are cross-origin style sheets or style sheets in shadow roots. `matchMedia()` never matches a polyfilled
   feature. This is a polyfill gap: script could do it, and this one doesn't. The conformance tests ask `matchMedia()` first, so all of them fail.
2. **Script can see the painted copy.** The spec hides painted style from script. Here the painted copy is an ordinary
   rule, so `getComputedStyle()` and the CSSOM show it. The engine protects layout, not script.
3. **Custom properties.** A custom property in a protected rule goes to the painted copy, so a `var()` that uses it in
   a layout property does change layout. The spec's paint-only rule for custom properties needs the engine's cascade.
4. **Keyframes and other at-rules** stay in the observable copy only, so an animation under a protected feature runs
   with the observable value.
5. **Rewritten rules.** The page's `@media` rules are replaced by copies, so a script holding a `CSSRule` from before
   holds a detached rule.
6. **`opacity` and `filter`.** The spec paints them on a stable paint group. The engine can't check that for a rule, so it never paints them.

## Notes for browser engines

- Protected evaluation is a second cascade only for the protected rules: compute observable style, then apply the
  paint-only declarations from the actual value on top at paint time.
- Keep delivered values per document, and take the random delay from a source the page can't observe or reseed.
