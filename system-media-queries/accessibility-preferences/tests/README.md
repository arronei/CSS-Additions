# Accessibility preference media queries: tests

Conformance tests for the [Accessibility preference media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

[REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement of the spec and the subtests that check it. To see a
browser's own implementation at work, open the [Native demo (no polyfill)](../demo/); to see the behavior in any
browser, the [Polyfill demo](../polyfill/demo.html).

## Manual tests

Only a person can turn one of these settings on, and only a person can see what is painted with it, so these pages say what
to do. Run them in any browser, from this site or a local copy, on a device that has at least one of the settings. Pass and
Fail are disabled in a browser that doesn't know the features. Script enables Pass only after it has seen the expected
changes, or, where a correct browser hides them from script, after you have typed the codes that only a correct browser
paints.

- [accessibility-preferences-private-manual.html](accessibility-preferences-private-manual.html): while websites can't detect a setting, it is
  painted with paint-only properties, in one step, in the page and in frames, and script sees no change. Each setting takes 2 minutes.
- [accessibility-preferences-sharing-manual.html](accessibility-preferences-sharing-manual.html): the browser lets you share a setting, take
  that back, and turn the features off. The last two take effect at once in a page that is open, and sharing only when a page is
  loaded again. A frame that isn't allowed `accessibility-preferences`, and one without script, never see the setting.
- [accessibility-preferences-change-manual.html](accessibility-preferences-change-manual.html): a shared setting changes by delayed change
  delivery: not while the page is hidden, as soon as it is shown, after a random delay of up to 60 seconds while it is
  visible, and at most once every 10 minutes, each time with a change event. The page and its frames change together,
  new frames don't show the change early, and other windows have delays of their own. It takes about 12 minutes for one feature.

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

They pass with any settings, but on a machine with every setting off they can't find a browser that reveals one. Run them
again with settings on, not shared and then shared: [REQUIREMENTS.md](REQUIREMENTS.md) says why.

The tests share the repository's `support/media-queries.js`, `support/evaluate-frame.html`, which reports from a frame, and
`support/delayed-delivery.js` with `support/delayed-delivery-window.html`, which check delayed change delivery on the manual page.

| Test | What it checks |
| --- | --- |
| [accessibility-preferences.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences.html) | Each feature takes no-preference or one other value. A document that isn't allowed accessibility-preferences, or that has no script, uses protected evaluation: it sees no-preference, and fetches only what no-preference needs. |
| [accessibility-preferences-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences-syntax.html) | The features are discrete and have two values: range syntax, each other's values, CSS-wide keywords, and other types of value are unknown. How they combine with `not`, `and`, `or`, and lists, and how they serialize. |
| [accessibility-preferences-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences-contexts.html) | Each feature in `@import`, `<link>`, `<source>`, nested rules, and media lists that script changes, and not in container queries. |
| [accessibility-preferences-frames.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences-frames.html) | Cross-origin, nested, sandboxed, and `about:blank` frames see what the page sees if they are allowed, and else `no-preference`. |
| [accessibility-preferences-policy.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences-policy.html) | `accessibility-preferences` is a policy-controlled feature whose default allowlist is `'self'`. Optional in browsers that don't show a document's policy to script. |
| [accessibility-preferences-policy-header.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences-policy-header.html) | A `Permissions-Policy` header turns the features off for a page and all its frames. |
| [accessibility-preferences-protected.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences-protected.html) | What a page can observe in protected evaluation: computed style, layout, focus, hit testing, transitions, animations, what is fetched, source selection, and pixels in a canvas all follow `no-preference`. |
| [accessibility-preferences-protected-paint.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/accessibility-preferences/tests/accessibility-preferences-protected-paint.html) | A reftest: in protected evaluation, a preference paints nothing with properties that aren't paint-only. |

No subtest passes in a browser without the features, so [baseline-passes.json](baseline-passes.json) is empty.

## With the polyfill

`node tools/run-tests.mjs --polyfill system-media-queries/accessibility-preferences` runs these tests against the polyfill.
All of them fail, as [expected-failures.json](../polyfill/expected-failures.json) says: the polyfill rewrites `@media`
rules, and doesn't replace `matchMedia()`, which nearly every subtest reads (**polyfill gap**). Nine subtests need a frame
from another origin, which a script can't reach (**limit of script**).
