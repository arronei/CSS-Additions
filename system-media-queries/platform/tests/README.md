# Platform media query: tests

Conformance tests for the [Platform media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested, manual, or untestable, the mutation check, and ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) would list the subtests that pass in a browser without the feature on
  purpose. There are none: every subtest fails there, so a pass means the browser does what the spec says.
  `node tools/run-tests.mjs --baseline system-media-queries/platform`, in a stock Chrome, checks that.
- With the polyfill (`--polyfill`), all 52 subtests fail, and are listed in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json): 49 for a **polyfill gap** (it only rewrites
  `@media` rules in its own document, and doesn't replace `matchMedia()`), and 3 for a **limit of script** (a page's
  script can't reach into a cross-origin frame). REQUIREMENTS.md says which.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check, and the checks by eye are disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | Shortcut labels, dialog buttons, and downloads that follow the platform, in any browser, with the polyfill. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../tests/) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides. platform-insecure-context.html needs a
document that isn't one, so it must not be renamed. The tests share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/platform/tests/support/helpers.js).

| Test | What it checks |
| --- | --- |
| [platform.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/platform/tests/platform.https.html) | platform is the platform that navigator.userAgentData.platform reports, or else the User-Agent header. It is always true in a boolean context, and a keyword outside the closed list is unknown, negated or not. |
| [platform-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/platform/tests/platform-syntax.html) | `platform` takes one keyword of the closed list, in any case, with no range form, other type of value, or invented keyword. Every keyword is true or false. An unknown one follows three-valued logic, and drops only its own query from a list. `@supports` doesn't accept the feature. |
| [platform-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/platform/tests/platform-contexts.html) | The feature works in nested `@media`, `@import`, the `media` attributes of `link`, `style`, and `source`, and constructed style sheets, and doesn't change when the viewport becomes as small as a phone's. |
| [platform-frames.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/platform/tests/platform-frames.https.html) | Only the reported platform matches, and it is the same in cross-origin, sandboxed, nested, and about:blank frames, in documents without script, and where a permissions policy blocks the platform client hint. |
| [platform-insecure-context.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/platform/tests/platform-insecure-context.html) | In a document that isn't a secure context, the value is the one `navigator.userAgentData.platform` has in a secure one. Uses testdriver.js to open a window. |

## Manual tests

| Test | What it checks |
| --- | --- |
| [platform-user-agent-manual.https.html](platform-user-agent-manual.https.html) | A person makes the browser present another platform, in DevTools or with "Desktop site". The value must not change until the page is reloaded, and must then follow. The script checks each document, and Pass is disabled until it has seen two platforms and agreed with both. |
