# Tools

## run-tests.mjs

Runs the conformance tests in each proposal's `tests/` folder in headless Chrome, without a
[web-platform-tests](https://web-platform-tests.org/) checkout, and reports every subtest. It works like
HTML-Additions' `tools/run-tests.mjs`, with the same modes.

```sh
node tools/run-tests.mjs                                    # every test, in the browser alone
node tools/run-tests.mjs outline-radius                     # one proposal
node tools/run-tests.mjs system-media-queries               # every system-media-queries feature
node tools/run-tests.mjs z-index/tests/z-index-parsing.html # one file
node tools/run-tests.mjs --polyfill                         # with each proposal's polyfill
node tools/run-tests.mjs --polyfill --update-expectations   # rewrite polyfill/expected-failures.json
node tools/run-tests.mjs --baseline                         # find tests that pass without the feature
```

It needs Node 22 or later and Chrome or Chromium, and uses no packages. Set `CHROME` to the browser's path when it
isn't found, and `CHROME_ARGS` to extra arguments, such as `--no-sandbox` in a container, or the switch that turns on
a feature in a build that implements it. Chrome picks a free debugging port; set `CHROME_PORT` to choose one. Behind
a proxy, set `NO_PROXY=127.0.0.1` so Node reaches Chrome directly:

```sh
NO_PROXY=127.0.0.1 CHROME=/path/to/chrome CHROME_ARGS=--no-sandbox node tools/run-tests.mjs --polyfill
```

Each file gets a line, `ok`, `xfail` (only expected failures) or `FAIL`, with its failed subtests under it, and the
run ends with the totals. An unknown option, or a path that matches no test, stops the run before it starts. If
Chrome exits or its connection is lost, the run stops at once with "Chrome exited" and exit code 1.

### Modes

- **Default**: the tests run against the browser alone. The exit code is 0 only when every subtest passes, so in a
  stock browser most proposals fail; set `CHROME` to a build that implements them.
- **`--polyfill`**: each proposal's polyfill is loaded before its tests. A subtest listed in the proposal's
  `polyfill/expected-failures.json`, `{ "<test file>": ["<subtest name>", …] }`, is expected to fail, because script
  can't do what the spec asks; `polyfill/README.md` should say why for each one. A subtest in
  `polyfill/varying-results.json` may pass or fail. The run fails on any other result, a new failure or a listed
  subtest that now passes, and on a harness error. A file with an unexpected result is run once more, because a few
  tests depend on timing. A proposal with no `expected-failures.json` has every failure reported as unexpected: the
  lists are added one proposal at a time, once its failures have been triaged.
- **`--polyfill --update-expectations`**: rewrites `expected-failures.json` from the run's results, for the files that
  ran. A file whose harness didn't finish OK (an error or a timeout) keeps its entry, and is printed at the end. Review
  the change: every new entry must be a real limit of the polyfill.
- **`--baseline`**: runs the tests with no polyfill in a stock browser, to find subtests that pass without the
  feature and so prove nothing. A proposal's `tests/baseline-passes.json`, `{ "<test file>": { "<subtest name>":
  "why" } }`, lists the ones meant to pass anyway (no-regression guards). The run fails when another subtest passes,
  or a listed one fails, or a file's harness has an error or times out. A proposal without the file gets warnings
  only for its passes.

Paths narrow the run to the files under them.

### What runs

A proposal is any folder with a `tests/` folder, so each `system-media-queries/<feature>/` is one. Every
`tests/*.html` runs, except:

- references, `*-ref.html` (or with flags, `*-ref.<flags>.html`), which a reftest loads;
- manual tests, `*-manual.html` (or `*-manual.<flags>.html`), which a person runs. They're counted as skipped.

A page with `<link rel="match">` or `<link rel="mismatch">` and no `testharness.js` is a reftest. The test and its
reference are loaded at the same window size and screenshot, and they match as wptrunner decides: identical, or
within the tolerance of a `<meta name="fuzzy">` in the test (one in the reference is ignored, as in wptrunner).
Identical screenshots fail when the fuzzy ranges' lower bounds don't allow 0. A page whose root has `class="reftest-wait"` is captured when it
removes the class. With `--polyfill`, the polyfill is put at the start of the test page, not the reference.

The window is 800 by 600 pixels, as wptrunner's, with scrollbars showing, as in WPT's Chrome, and the page is told it's on a computer with a mouse, `(pointer:
fine)` and `(hover: hover)`. Tests that use `testdriver.js` get real input over the DevTools protocol: clicks, key
presses, pointer and wheel actions, `bless()`, `set_permission()`, the computed role and
label, and `test_driver.bidi.emulation.set_locale_override()`.

Each file starts clean: permissions are reset, held keys and mouse buttons are released, and the cookies and storage of
every origin the server saw are cleared. A file that times out can't load pages under the next one.

### The polyfill

With `--polyfill`, `resources/testharnessreport.js` (and, for a reftest, the server) loads the scripts that the
proposal's `polyfill/test.html` loads, in order. That's the polyfill, plus any polyfill it builds on: for example
`astronomy-holiday-media-queries` gets `date-media-queries.js` too, and several `system-media-queries` features get
`privacy-protections/polyfill/media-feature-privacy.js`. A new polyfill works with no change here, as long as its
`test.html` loads it with `<script src>`.

### The server

`test-server.mjs` stands in for WPT's server, wptserve, with as much of it as these tests use:

- It serves the repository at the root, as WPT serves it, so `../../support/media-queries.js`,
  `../../../support/media-queries.js` and each proposal's `tests/support/` files resolve as they do there.
- Paths the repository doesn't have come from `resources/wpt/`, pinned copies of the WPT files the tests use:
  `/common/get-host-info.sub.js`, `/css/support/*-testcommon.js` and `/fonts/ahem.css`. `resources/README.md` says
  where they come from and how to update them.
- Like WPT, `*.https.html` tests load over HTTPS from `https://web-platform.test:<port>`, and the others over HTTP from
  `http://web-platform.test:<port>`, which isn't a secure context. Chrome is pointed at 127.0.0.1 for
  `web-platform.test`, its subdomains (`www1.web-platform.test` is `get_host_info().HTTPS_REMOTE_ORIGIN`), and
  `not-web-platform.test`. `certificate.mjs` makes a throwaway self-signed certificate at each run, and Chrome is
  started with `--ignore-certificate-errors`. There are two HTTP and two HTTPS ports, as in WPT.
- `*.sub.*` files get WPT's `{{host}}`, `{{domains[…]}}`, `{{hosts[alt][…]}}` and `{{ports[…][…]}}` filled in.
  `ports` knows `http` and `https` (and their `-private` and `-public` forms and `h2`); there are no WebSocket
  servers, so `{{ports[ws][…]}}`, like any other template it can't fill in, gets a 500.
- A file's `<name>.headers` file adds its headers, as in wptserve; a name given twice is sent twice. A
  `<name>.sub.headers` file is used instead when there is one, with its `{{…}}` filled in.
- It answers only the host names above, and serves nothing under a dot folder or file, such as `.git`.
- `external-queries/tests/support/answer.py`, a wptserve Python handler, is answered by a JavaScript copy of it in
  `test-server.mjs` (keep the two in step). Any other `*.py` gets a 501 that says it needs wptserve; `.py` sources are
never served.

| File | What it is |
| --- | --- |
| `run-tests.mjs` | The runner. |
| `test-server.mjs` | The web server, above. |
| `certificate.mjs` | Makes the HTTPS server's certificate. |
| `chrome.mjs` | Starts headless Chrome and talks to it over the DevTools protocol. Based on HTML-Additions' copy, with a `flags` option for the runner's own switches, two more Linux paths, Chrome's output ignored so it can't fill a pipe, a free debugging port by default, and pending calls rejected (and `disconnected` rejected) when Chrome exits. |
| `compare-screenshots.mjs` | Decodes the screenshots and compares them. HTML-Additions' copy, with `pixelDifferences()` added for WPT's fuzzy matching. |

## run-polyfill-tests.mjs

Runs the polyfills' self-checking test pages, every `polyfill/test.html`, in headless Chrome and reports the results.

```sh
node tools/run-polyfill-tests.mjs                          # every page
node tools/run-polyfill-tests.mjs outline-radius           # the pages in one folder
node tools/run-polyfill-tests.mjs z-index/polyfill/test.html
```

It needs Node 22 or later and Chrome or Chromium, and uses no packages. Set `CHROME` to the browser's path when it
isn't found, and `CHROME_ARGS` to extra arguments, such as `--no-sandbox` in a container.

Each page gets a line, `ok` or `FAIL`, with every failed check listed under it. The exit code is 0 when every check
on every page passes.

The script serves the repository from a local web server, starts Chrome as a focused window on a computer with a
mouse, opens each page, and waits for the page's log to end with its summary line.

### What a test page must do

A new polyfill's `test.html` works with the script when it:

- writes its results to `<pre id="log">`,
- writes one line for each check, `PASS name` or `FAIL name: reason`, and
- ends with one line, `N of M passed`.

### What it doesn't run

The conformance tests in each proposal's `tests/` folder test a browser that implements the proposal, not the
polyfill, so they aren't run here. `run-tests.mjs`, above, runs them.

## Building the specs

Specs are written in [Bikeshed](https://speced.github.io/bikeshed/). To build one:

```sh
pip install bikeshed
bikeshed spec <proposal>/spec/index.bs <proposal>/spec/index.html
```

For a new spec, copy `copyright.include` from another proposal's `spec/` folder, change the title in it, and add
`Local Boilerplate: copyright yes` to the metadata in `index.bs`. Without them, Bikeshed marks the spec as CC0.

## Checks on every push

`.github/workflows/checks.yml` runs this script, and builds every spec with Bikeshed, on each push and pull request.

## figure-screenshots.mjs

Regenerates a spec's images, `<proposal>/spec/images/`, by screenshotting `<proposal>/polyfill/figures.html` in headless
Chrome. That page holds only the spec's figures, drawn by the polyfill, so they show what the spec says.

```sh
node tools/figure-screenshots.mjs hit-area connectors   # one or more proposals
```

It uses the same `CHROME`, `CHROME_ARGS`, and `NO_PROXY` as the other scripts. To add an image, put it in an element with
`class="shot"` and `id="shot-<name>"` on that page, run the script, and use `images/<name>.png` in `index.bs` with the width and
height that the script prints. Every image needs alternative text that says what it shows. Then rebuild the spec with
`bikeshed spec <proposal>/spec/index.bs <proposal>/spec/index.html`.
