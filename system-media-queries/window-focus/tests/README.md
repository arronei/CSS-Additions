# Window focus media query: tests

Conformance tests for the [Window focus media query spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  partly tested, manual, or untestable, the mutation check, and ambiguities in the spec.
- [baseline-passes.json](baseline-passes.json) would list the subtests that pass in a browser without the feature on
  purpose. There are none: every subtest fails there, so a pass means the browser does what the spec says.
  `node tools/run-tests.mjs --baseline system-media-queries/window-focus`, in a stock Chrome, checks that.
- **An automated test can't take the focus away from its own window**, so a browser in which the window is always
  `active` can pass the automated tests. Run the manual test too, and window-focus-windows.html in a real window, where opening
  another window takes the focus.
- With the polyfill (`--polyfill`), all 72 subtests fail, and are listed in
  [polyfill/expected-failures.json](../polyfill/expected-failures.json): 58 for a **polyfill gap** (it only rewrites
  `@media` rules in its own document, and doesn't replace `matchMedia()`), and 14 for a **limit of script** (a page's
  script can't reach into a cross-origin frame). REQUIREMENTS.md says which.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior script can see has a PASS, FAIL, or NOT SUPPORTED check, and the checks by eye are disabled without the feature. |
| [Polyfill demo](../polyfill/demo.html) | An app window whose title bar and text selection dim when you switch to another window, in any browser, with the polyfill. It doesn't check a native implementation. |

## Manual tests

Run these in any browser on a computer, from this site or a local copy: open one and follow what the page says.

| Test | What it checks |
| --- | --- |
| [window-focus-manual.html](window-focus-manual.html) | A person moves the focus to another application, another tab, the address bar, and two frames, minimizes the window, and comes back each time. The value must change by the first `blur` or `focus` event, in every document, and not in an earlier task, a frame that is allowed `window-focus-state` must follow, one that isn't must not, and a document without script must stay `active`. The script checks each, and Pass is disabled until it has seen the whole sequence. |

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../../#tests) says how. Select a test to read it.

Most subtests need a window that has system focus, as test runners give it. Without it they end as
PRECONDITION_FAILED. The tests share
[support/helpers.js](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/support/helpers.js).

| Test | What it checks |
| --- | --- |
| [window-focus.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus.html) | window-focus is active when the top-level traversable has system focus. A frame that isn't allowed window-focus-state gets document.hasFocus(), and a document without script is always active. |
| [window-focus-syntax.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus-syntax.html) | `window-focus` takes `active` or `inactive`, in any case, with no range form, other type of value, or other keyword. An unknown value follows three-valued logic, and drops only its own query from a list. |
| [window-focus-contexts.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus-contexts.html) | The feature works, and follows the value both ways, in nested `@media`, `@import`, the `media` attributes of `link`, `style`, and `source`, and constructed style sheets. |
| [window-focus-changes.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus-changes.html) | Focus that moves between the page and its frames doesn't change documents that follow the window or have no script. In a frame that isn't allowed `window-focus-state`, the value is `document.hasFocus()`, with `change` events, also during focus events, in style rules too, and around a focused inner frame. |
| [window-focus-frames.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus-frames.html) | Which frames follow the window: same-origin ones, and those whose `allow` attribute names `window-focus-state`. Cross-origin, sandboxed, `'none'`, and nested frames that aren't allowed are active only with the focus. A changed `allow` attribute waits for the next document. A frame inside a document without script is always active, and so is an SVG image. |
| [window-focus-policy-header.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus-policy-header.html) | With `Permissions-Policy: window-focus-state=()`, sent by its `.headers` file, every frame is active only with the focus, and documents without script are still always active. |
| [window-focus-policy-header-self.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus-policy-header-self.html) | With `Permissions-Policy: window-focus-state=(self)`, sent by its `.headers` file, same-origin frames follow the window, and an `allow` attribute can't let a cross-origin frame follow it. |
| [window-focus-policy-header-delegates.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus-policy-header-delegates.html) | With a `Permissions-Policy` header that lists another origin, sent by its `.sub.headers` file, an `allow` attribute lets a frame of that origin follow the window, and without one the frame doesn't. |
| [window-focus-windows.html](https://github.com/arronei/CSS-Additions/blob/main/system-media-queries/window-focus/tests/window-focus-windows.html) | Each of two windows follows its own focus, and when a window loses it, every document has the new value in the first `blur` event. Uses testdriver.js to open a window. |
