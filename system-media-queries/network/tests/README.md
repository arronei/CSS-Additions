# Network media queries: tests

Conformance tests for the [Network media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

[REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement of the spec and the subtests that check it. To see a
browser's own implementation at work, open the [Native demo (no polyfill)](../demo/); to see the behavior in any
browser, the [Polyfill demo](../polyfill/demo.html).

## Manual tests

Only a person can change the network, so these pages say what to do. Run them in any browser, from this site or a local
copy. Script checks what follows, in the page and in frames, and says what it is waiting for. Pass and Fail are disabled
in a browser that doesn't know the features, and Pass is enabled only after script has seen the expected events and
changes.

- [network-change-manual.html](network-change-manual.html): `network` agrees with `navigator.onLine` at every moment, so it
  changes with it, just before the `online` or `offline` event.
- [connection-change-manual.html](connection-change-manual.html): `connection` changes by delayed change delivery: not
  while the page is hidden, as soon as it is shown, after a random delay while it is visible, and at most once every 10
  minutes, each time with a change event. The page and its frames change together, new frames don't show the change
  early, and other windows have delays of their own. It takes about 12 minutes, and an optional round about 11 more.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../tests/) says how. Select a test to read it.

The tests share the repository's `support/media-queries.js`, `support/evaluate-frame.html`, which reports from a frame, and
`support/delayed-delivery.js` with `support/delayed-delivery-window.html`, which check delayed change delivery on the manual page.

| Test | What it checks |
| --- | --- |
| [network.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/network/tests/network.html) | network matches navigator.onLine, and offline is false in a boolean context. connection takes unmetered or metered, and unmetered is false in a boolean context. |
| [network-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/network/tests/network-syntax.html) | Both features are discrete and have two values: range syntax, kinds of network, CSS-wide keywords, and other types of value are unknown. How they combine with `not`, `and`, `or`, and lists, and how they serialize. |
| [network-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/network/tests/network-contexts.html) | Both features in `@import`, `<link>`, `<source>`, nested rules, and media lists that script changes, and not in container queries. `online` and `offline` events that script fires don't change `network`. |
| [network-frames.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/network/tests/network-frames.html) | `network` is `navigator.onLine` in cross-origin, nested, sandboxed, and `about:blank` frames, and without script. `connection` is the same there as in the page. |

No subtest passes in a browser without the features, so [baseline-passes.json](baseline-passes.json) is empty.

## With the polyfill

`node tools/run-tests.mjs --polyfill system-media-queries/network` runs these tests against the polyfill. All of them fail,
as [expected-failures.json](../polyfill/expected-failures.json) says: the polyfill rewrites `@media` rules, and doesn't
replace `matchMedia()`, which nearly every subtest reads (**polyfill gap**). Eight subtests need a frame from another
origin, which a script can't reach (**limit of script**).
