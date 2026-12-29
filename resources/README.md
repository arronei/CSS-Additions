# Test resources

The conformance tests load `/resources/testharness.js` and its companions, and a few other files from
[web-platform-tests](https://github.com/web-platform-tests/wpt), as tests in WPT do. This folder serves those paths
outside a WPT checkout, for [tools/run-tests.mjs](../tools/run-tests.mjs). In WPT, the checkout's own files are served
there instead, and this folder isn't used.

| File | What it is |
| --- | --- |
| `testharness.js`, `testdriver.js`, `testdriver-actions.js` | Unchanged copies from web-platform-tests at commit [`8935cc7204`](https://github.com/web-platform-tests/wpt/tree/8935cc7204a5769b98a35b75d43e4abe40203712/resources), under its [3-Clause BSD License](https://github.com/web-platform-tests/wpt/blob/8935cc7204a5769b98a35b75d43e4abe40203712/LICENSE.md). The same copies as HTML-Additions' `resources/`. |
| `wpt/` | The other WPT files the tests use, unchanged, at their WPT paths: `common/get-host-info.sub.js`, `css/support/{parsing,computed,inheritance,shorthand}-testcommon.js`, and `fonts/ahem.css` with `fonts/Ahem.ttf`. Fetched on 2026-12-18 from `https://raw.githubusercontent.com/web-platform-tests/wpt/master/<path>`, and byte-identical to the same paths at commit `8935cc7204`, under the same license. `tools/test-server.mjs` serves a path from here when the repository has no such file, so `/css/support/parsing-testcommon.js` is `wpt/css/support/parsing-testcommon.js`. |
| `testharnessreport.js` | Hands results to `tools/run-tests.mjs`. With `?polyfill` in the URL, it first loads the proposal's polyfill: the scripts that `<proposal>/polyfill/test.html` loads, so a polyfill that needs another one (such as `astronomy-holiday-media-queries` on `date-media-queries`) gets both. A nested proposal such as `system-media-queries/keyboard` works too. The scripts get the stand-in's own nonce, so a test with a Content Security Policy can load them. |
| `testdriver-vendor.js` | Connects `testdriver.js` to the input that `tools/run-tests.mjs` sends over the DevTools protocol. HTML-Additions' file, plus `set_locale_override()`. |
| `demo-polyfill.js` | Used by the polyfill demos, not by the tests. |
| `native-demo.js`, `native-demo.css` | Used by native demos (a proposal's `demo/` page), not by the tests. They load no polyfill: a banner says whether the browser implements the feature, and the page lists automated checks (PASS, FAIL, NOT SUPPORTED, UNCHANGED for behavior the feature mustn't change, and PASSES WITHOUT THE FEATURE for a broken check) and checks by eye with a reference, disabled where the feature or a row's precondition is missing. The script's header documents the API. **These two files must stay byte-identical to `resources/native-demo.js` and `resources/native-demo.css` in [HTML-Additions](https://github.com/arronei/HTML-Additions).** Change them in both repositories at once, or not at all. |
| `requirements.js`, `requirements.css` | Used by the requirements pages (`<proposal>/tests/REQUIREMENTS.md`) on the website, not by the tests. They link each test file and subtest, explain the keywords and the — mark, and lay out the long table cells. `_layouts/default.html` loads them. |

## Updating the copies

The copies are pinned so that the tests run without a network connection and don't change when WPT does. To update
them, download them from a newer WPT commit, run `node tools/run-tests.mjs --polyfill`, and change the commit in the
table above. Keep `testharness.js` and the testdriver files the same as HTML-Additions'.

```sh
commit=<commit>
for f in testharness.js testdriver.js testdriver-actions.js; do
  curl -o resources/$f https://raw.githubusercontent.com/web-platform-tests/wpt/$commit/resources/$f
done
for f in common/get-host-info.sub.js css/support/parsing-testcommon.js css/support/computed-testcommon.js \
         css/support/inheritance-testcommon.js css/support/shorthand-testcommon.js fonts/ahem.css fonts/Ahem.ttf; do
  curl -o resources/wpt/$f https://raw.githubusercontent.com/web-platform-tests/wpt/$commit/$f
done
```

When a test starts to use another WPT file, add it to `wpt/` at its WPT path, and to the list above.
