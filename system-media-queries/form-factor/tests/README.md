# Form factor media query: tests

Conformance tests for the [Form factor media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested, manual, or untestable, the two approved corrections of existing subtests, the mutation
  check, and ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) would list the subtests that pass in a browser without the feature on
  purpose. There are none: every subtest fails there, so a pass means the browser does what the spec says.
  `node tools/run-tests.mjs --baseline system-media-queries/form-factor`, in a stock Chrome, checks that.
- **On most computers and phones the automated tests can't see whether a browser ignores the frame policy**, because
  the device's only form factor is the one every frame gets. Run the manual test too.
- With the polyfill (`--polyfill`), all 70 subtests fail, and are listed in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json): 57 for a **polyfill gap** (it only rewrites
  `@media` rules in its own document, and doesn't replace `matchMedia()`), and 13 for a **limit of script** (a page's
  script can't reach into a cross-origin frame). REQUIREMENTS.md says which.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check, and the checks by eye are disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | A news card that adapts to a television, a watch, a car, or an e-ink screen, in any browser, with the polyfill. It doesn't check a native implementation. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

Tests named `*.https.html` need a secure context, which the WPT server provides. form-factor-insecure-context.html needs
a document that isn't one, so it must not be renamed. form-factor-policy-header-delegates.https.html has a
`.sub.headers` file, which the server fills in. The tests share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/support/helpers.js).

| Test | What it checks |
| --- | --- |
| [form-factor.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor.https.html) | form-factor matches each of the document's form factors, which are those of Sec-CH-UA-Form-Factors plus tv. A frame that isn't allowed ch-ua-form-factors gets the coarse form factor, mobile or desktop. |
| [form-factor-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor-syntax.html) | `form-factor` takes one keyword of the closed list, in any case, with no range form, other type of value, or invented keyword. Each keyword is tested on its own against the document's set. An unknown one follows three-valued logic, and drops only its own query from a list. `@supports` doesn't accept the feature. |
| [form-factor-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor-contexts.html) | The feature works in nested `@media`, `@import`, the `media` attributes of `link`, `style`, and `source`, and constructed style sheets, and doesn't change when the viewport becomes as small as a watch's. |
| [form-factor-hint.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor-hint.https.html) | The form factors are exactly those of the client hint, with `other` for an empty list, plus `tv`, which is alone when the list is empty. A browser without the hint that presents itself as a desktop system is `desktop`. All of them match at once. |
| [form-factor-frames.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor-frames.https.html) | Same-origin frames, and frames that the page allows `ch-ua-form-factors`, have the page's form factors. Cross-origin, sandboxed, `'none'`, and nested frames that aren't allowed have the coarse one, also without script. A changed `allow` attribute waits for the next document. |
| [form-factor-policy-header.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor-policy-header.https.html) | With `Permissions-Policy: ch-ua-form-factors=()`, sent by its `.headers` file, the page and all of its frames have the coarse form factor. |
| [form-factor-policy-header-delegates.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor-policy-header-delegates.https.html) | With a `Permissions-Policy` header that lists another origin, sent by its `.sub.headers` file, a frame of that origin has the page's form factors with no `allow` attribute, and a frame of an origin that isn't listed has the coarse one. |
| [form-factor-policy-header-self.https.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor-policy-header-self.https.html) | With `Permissions-Policy: ch-ua-form-factors=(self)`, sent by its `.headers` file, an `allow` attribute can't give a cross-origin frame more than the coarse form factor, and a same-origin frame has the page's. |
| [form-factor-insecure-context.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/form-factor/tests/form-factor-insecure-context.html) | A document that isn't a secure context, and an HTTPS frame in one, have the coarse form factor. |

## Manual tests

| Test | What it checks |
| --- | --- |
| [form-factor-device-manual.https.html](form-factor-device-manual.https.html) | On a watch, or with DevTools presenting one: the page and the frame it allows have both form factors, a frame it doesn't allow has only the coarse one, and nothing changes before a reload. The script checks each, and Pass is disabled until the device has a form factor that isn't the coarse one. A second part checks the browser's setting that turns the feature off, and enables Pass when the page lost its other form factors between two loads. A third is for `tv` on a television. |
