# Regional preference media queries: tests

Conformance tests for the [Regional preference media queries spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested, manual, or untestable, the mutation check, and ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) would list the subtests that pass in a browser without the features on
  purpose. There are none: every subtest fails there, so a pass means the browser does what the spec says.
  `node tools/run-tests.mjs --baseline system-media-queries/regional-preferences`, in a stock Chrome, checks that.
- **One locale shows little.** Most tests pass or fail by the runner's own locale. Only regional-preferences-emulated-locale.html
  tries others, in a runner that can emulate locales, as this repository's can. In any other, run the tests under a second
  locale. Run the manual test too. "What a run can't show" in REQUIREMENTS.md says why.
- With the polyfill (`--polyfill`), all 120 subtests fail, and are listed in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json): 116 for a **polyfill gap** (it only rewrites
  `@media` rules in its own document, and doesn't replace `matchMedia()`), and 4 for a **limit of script** (a page's
  script can't reach into a cross-origin frame). REQUIREMENTS.md says which.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the features. Each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check, and the checks by eye are disabled without the features. |
| [Polyfill demo](../polyfill/demo.html) | A time, temperature, distance, and calendar that follow the locale, or one you pick, in any browser, with the polyfill. It doesn't check a native implementation. |

## Manual tests

Run these in any browser, from this site or a local copy: open one and follow what the page says.

| Test | What it checks |
| --- | --- |
| [regional-preferences-manual.html](regional-preferences-manual.html) | A person changes the browser's preferred language and back. No value may change while the page is open, and after a reload a document without script must have the new language's values and the page those of Intl's locale. The script checks each, and Pass is disabled until it has seen the whole sequence. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../tests/) says how. Select a test to read it.

The tests share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/regional-preferences/tests/support/helpers.js).

| Test | What it checks |
| --- | --- |
| [regional-preferences.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/regional-preferences/tests/regional-preferences.html) | hour-cycle, measurement-system, temperature-unit, and first-day-of-week come from the regional locale, which is Intl's default locale where script runs and the Accept-Language locale where it doesn't. |
| [regional-preferences-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/regional-preferences/tests/regional-preferences-syntax.html) | Each feature takes only its own keywords, in any case, with no range form. Exactly one keyword is true, and the others are false. An unknown value follows three-valued logic, and drops only its own query from a list. |
| [regional-preferences-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/regional-preferences/tests/regional-preferences-contexts.html) | The features work in nested `@media`, `@import`, the `media` attributes of `link`, `style`, and `source`, and constructed style sheets. |
| [regional-preferences-locale.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/regional-preferences/tests/regional-preferences-locale.html) | All four features follow Intl's default locale where script runs, in every frame, and the `Accept-Language` locale where it doesn't. So do SVG images. The language of the content and the viewport don't matter. |
| [regional-preferences-emulated-locale.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/regional-preferences/tests/regional-preferences-emulated-locale.html) | With 15 emulated locales, a new document has the values that CLDR gives for the region, and a document created before keeps its values. A clock that the user chose shows where Intl applies it, and units and a first day of the week, which Intl doesn't show, don't. Uses `test_driver.bidi.emulation.set_locale_override()`, which this repository's runner supports, and ends as PRECONDITION_FAILED in a runner without it. |
