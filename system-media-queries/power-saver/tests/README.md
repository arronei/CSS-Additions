# Reduced power preference media query: tests

Conformance tests for the [Reduced power preference media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

[REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement of the spec and the subtests that check it. To see a
browser's own implementation at work, open the [Native demo (no polyfill)](../demo/); to see the behavior in any
browser, the [Polyfill demo](../polyfill/demo.html).

## Manual tests

Only a person can turn a power-saving mode on, so these pages say what to do. Run them in any browser, from this site or
a local copy. Script checks what follows, and says what it is waiting for. Pass and Fail are disabled in a browser that
doesn't know the feature, and Pass is enabled only after script has seen what it expects.

- [prefers-reduced-power-change-manual.html](prefers-reduced-power-change-manual.html): a power-saving mode gives
  `reduce`, by delayed change delivery: not while the page is hidden, as soon as it is shown, after a random delay while
  it is visible, and at most once every 10 minutes, each time with a change event. The page and its frames
  change together, new frames don't show the change early, and other windows have delays of their own. It takes about 12
  minutes, and an optional round about 11 more.
- [prefers-reduced-power-battery-manual.html](prefers-reduced-power-battery-manual.html): running on battery, with no
  power-saving mode on, stays `no-preference`.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../tests/) says how. Select a test to read it.

The tests share the repository's `support/media-queries.js`, `support/evaluate-frame.html`, which reports from a frame, and
`support/delayed-delivery.js` with `support/delayed-delivery-window.html`, which check delayed change delivery on the manual page.

| Test | What it checks |
| --- | --- |
| [prefers-reduced-power.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/power-saver/tests/prefers-reduced-power.html) | prefers-reduced-power takes no-preference or reduce, and no-preference is false in a boolean context. |
| [prefers-reduced-power-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/power-saver/tests/prefers-reduced-power-syntax.html) | The feature is discrete and has two values: range syntax, battery levels, CSS-wide keywords, and other types of value are unknown. How it combines with `not`, `and`, `or`, and lists, and how it serializes. |
| [prefers-reduced-power-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/power-saver/tests/prefers-reduced-power-contexts.html) | The feature in `@import`, `<link>`, `<source>`, nested rules, and media lists that script changes, and not in container queries. |
| [prefers-reduced-power-frames.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/power-saver/tests/prefers-reduced-power-frames.html) | The value is the same in cross-origin, nested, sandboxed, and `about:blank` frames as in the page, and the feature works without script. |

No subtest passes in a browser without the feature, so [baseline-passes.json](baseline-passes.json) is empty.

## With the polyfill

`node tools/run-tests.mjs --polyfill system-media-queries/power-saver` runs these tests against the polyfill. All of them
fail, as [expected-failures.json](../polyfill/expected-failures.json) says: the polyfill rewrites `@media` rules, and
doesn't replace `matchMedia()`, which nearly every subtest reads (**polyfill gap**). Four subtests need a frame from
another origin, which a script can't reach (**limit of script**).
