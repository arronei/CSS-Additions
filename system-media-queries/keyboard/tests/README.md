# Keyboard media queries: tests

Conformance tests for the [Keyboard media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

[REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement of the spec and the subtests that check it. To see a
browser's own implementation at work, open the [Native demo (no polyfill)](../demo/); to see the behavior in any
browser, the [Polyfill demo](../polyfill/demo.html).

## Manual tests

Only a person can connect a keyboard or open an on-screen one, so these pages say what to do. Run them in any browser, from
this site or a local copy. Script checks what follows, in the page and in frames, and says what it is waiting for. Pass and
Fail are disabled in a browser that doesn't know the features, and Pass is enabled only after script has seen the
expected changes. The first two need a tablet with a keyboard, or a laptop that folds into a tablet, and the third a phone
or a tablet. The first has a part for a phone too. Most computers can't run them, and that isn't a failure.

- [keyboard-manual.html](keyboard-manual.html): `keyboard` follows the hardware keyboard in the page and in a frame that is
  allowed `keyboard-state`, and not in one that isn't. Game controllers, braille displays, and switch devices don't
  count. The browser's own setting turns the feature off. On a phone, it stays `none` unless you have chosen otherwise. The first
  part takes 2 minutes.
- [keyboard-change-manual.html](keyboard-change-manual.html): `keyboard` changes by delayed change delivery: not while the
  page is hidden, as soon as it is shown, after a random delay of up to 10 seconds while it is visible, and at most once a
  minute, each time with a change event. The page and its frames change together, new frames don't show the change early,
  and other windows have delays of their own. It takes about 3 minutes.
- [virtual-keyboard-manual.html](virtual-keyboard-manual.html): `virtual-keyboard` is `visible` while the on-screen keyboard
  types into the page or its frames, from the first rendering update in which the viewport is resized for it to the last,
  and `hidden` when it types into the address bar or find in page. It works the same in a private window. A frame that isn't allowed `virtual-keyboard-state` learns only about its own typing.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

The tests share the repository's `support/media-queries.js`, `support/evaluate-frame.html`, which reports from a frame, and
`support/delayed-delivery.js` with `support/delayed-delivery-window.html`, which check delayed change delivery on the manual page.

| Test | What it checks |
| --- | --- |
| [keyboard.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/keyboard/tests/keyboard.html) | keyboard takes none or physical, and virtual-keyboard hidden or visible; none and hidden are false in a boolean context. virtual-keyboard is hidden when nothing in the page is being typed into. |
| [keyboard-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/keyboard/tests/keyboard-syntax.html) | Both features are discrete and have two values: range syntax, layouts, languages, CSS-wide keywords, and other types of value are unknown. How they combine with `not`, `and`, `or`, and lists, and how they serialize. |
| [keyboard-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/keyboard/tests/keyboard-contexts.html) | Both features in `@import`, `<link>`, `<source>`, nested rules, and media lists that script changes, and not in container queries. |
| [keyboard-computer.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/keyboard/tests/keyboard-computer.html) | A computer has `keyboard: physical`. A focused text field, typing with a hardware keyboard, and a small viewport don't make `virtual-keyboard` visible. Optional on devices with a touchscreen. Run it on a computer with a keyboard connected. |
| [keyboard-frames.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/keyboard/tests/keyboard-frames.html) | Cross-origin, nested, sandboxed, `about:blank`, and scriptless frames have the page's values if they are allowed, and else the platform default and `hidden`. Each of the two policies allows only its own feature. |
| [keyboard-policy.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/keyboard/tests/keyboard-policy.html) | `keyboard-state` and `virtual-keyboard-state` are policy-controlled features whose default allowlist is `'self'`. Optional in browsers that don't show a document's policy to script. |
| [keyboard-policy-header.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/keyboard/tests/keyboard-policy-header.html) | A `Permissions-Policy` header turns both features off for a page and all its frames. |

No subtest passes in a browser without the features, so [baseline-passes.json](baseline-passes.json) is empty.

## With the polyfill

`node tools/run-tests.mjs --polyfill system-media-queries/keyboard` runs these tests against the polyfill. All of them fail,
as [expected-failures.json](../polyfill/expected-failures.json) says: the polyfill rewrites `@media` rules, and doesn't
replace `matchMedia()`, which nearly every subtest reads (**polyfill gap**). Eleven subtests need a frame from another
origin, which a script can't reach (**limit of script**).
