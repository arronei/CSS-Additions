# Tools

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
polyfill, so they aren't run here. The [README](../README.md#tests) says how to run them.

## Checks on every push

`.github/workflows/checks.yml` runs this script, and builds every spec with Bikeshed, on each push and pull request.
