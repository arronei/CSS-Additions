# The `::fallback` pseudo-element patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 82/82 proposal tests; web_tests: All 13 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-fallback`.

Ran 2026-12-26 00:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

26 tests: 25 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/image-fallback/fallback-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>25 passed</summary>

- `image-fallback/tests/fallback-accessibility.html` (6/6 subtests)
- `image-fallback/tests/fallback-alt-empty.html` (1/1 subtests)
- `image-fallback/tests/fallback-box-model.html` (14/14 subtests)
- `image-fallback/tests/fallback-box.html` (9/9 subtests)
- `image-fallback/tests/fallback-content.html` (8/8 subtests)
- `image-fallback/tests/fallback-generation.html` (14/14 subtests)
- `image-fallback/tests/fallback-order.html` (1/1 subtests)
- `image-fallback/tests/fallback-out-of-scope.html` (1/1 subtests)
- `image-fallback/tests/fallback-parsing.html` (19/19 subtests)
- `image-fallback/tests/fallback-properties.html` (7/7 subtests)
- `image-fallback/tests/fallback-replaces-default.html` (1/1 subtests)
- `image-fallback/tests/fallback-sized-clip.html` (1/1 subtests)
- `wpt_internal/image-fallback/fallback-accessibility.html`
- `wpt_internal/image-fallback/fallback-generation.html`
- `wpt_internal/image-fallback/fallback-replaces-default.html`
- `wpt_internal/image-fallback/fallback-alt-empty.html`
- `wpt_internal/image-fallback/fallback-order.html`
- `wpt_internal/image-fallback/fallback-properties.html`
- `wpt_internal/image-fallback/edge-cases.html`
- `wpt_internal/image-fallback/fallback-sized-clip.html`
- `wpt_internal/image-fallback/fallback-box.html`
- `wpt_internal/image-fallback/fallback-parsing.html`
- `wpt_internal/image-fallback/fallback-box-model.html`
- `wpt_internal/image-fallback/fallback-content.html`
- `wpt_internal/image-fallback/fallback-out-of-scope.html`

</details>

## Memory safety

**Not passed**: 379 tests ran as expected, 13 didn't: 12 of them also fail without the feature. New failures: external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/error.html

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

Ran 2026-12-26 00:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

395 tests: 370 passed, 3 skipped, 9 expected failures, 12 known failures, 1 failed.

### Didn't pass or didn't run

- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/error.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &lt;img id=&quot;ref&quot; src=&quot;404&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 0.5x&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 2x&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 100w&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 100w&quot; sizes=&quot;500px&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img src=&quot;404 100w&quot; sizes=&quot;500px&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0</pre>

  </details>
- `fast/selectors/lang-inheritance.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210F118 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/061.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210CFD0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/062.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB4021038C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/visited-descendant.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210F6B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/040.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210B1D0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/lang-vs-xml-lang-xhtml.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402112758 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/lang-vs-xml-lang.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210EAD8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/058.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402110568 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/unqualified-hover-strict.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB40210AF20 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/lang-inheritance2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402110E08 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/unqualified-hover-quirks.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402103700 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/invisible-image.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Test that below-viewport invisible images that are not marked loading=lazy still load, and block the window load event
    assert_true: The images should block the window load event. expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/selectors/invalidation/has-complexity.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: PASS CRASH TIMEOUT FAIL.
- `external/wpt/html/rendering/replaced-elements/images/abs-pos-transferred-max-width-from-percentage-max-height-in-auto-height-containing-block.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EE40210F290 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations-lazy.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT FAIL.
- `fast/selectors/shadow-host-div-with-span.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402114570 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-webp-update.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9402110D88 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-iframe.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: PASS CRASH TIMEOUT FAIL.
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-not-fully-active.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `fast/selectors/shadow-host-div-with-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EB402114578 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Current request microtask handling with multiple tasks.
    assert_equals: currentSrc should be http://web-platform.test:8001/images/green.png?0.026159130401620212 expected &quot;http://web-platform.test:8001/images/green.png?0.026159130401620212&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/ismap/img-ismap-coordinates-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-fallback/fallback-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/375209498 crbug.com/568811068 external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html [ Skip Timeout ]`)

<details markdown="1"><summary>370 passed</summary>

- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/fail-to-resolve.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/not-broken-while-load-task-scheduled.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/lazy-out-of-band-load.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-src-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-in-synthetic-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-clip-path.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/pixel-density-lifecycle.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-settlement-timing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-picture.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/viewport-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/picture-resize-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/many-same-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-002.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-display-none.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-dynamic-attributes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-001.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-width-1000px.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-unrendered.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-resize-observer-removes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-standards-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-quirks-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-many-commas-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/implicit-sizes-ignores-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-large-scale-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-4.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-attribute-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-different-crossorigin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-srcset.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/null-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/currentSrc-blob-cache.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/disconnected-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-001.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-w-reselect-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/parse-a-srcset-attribute.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-cached.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d-cached.tentative.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/avoid-reload-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom-change.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-media-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multicol.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/attr-img-fetchpriority.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/reuse-img.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-image-subpixel-size-loads.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-created-in-active-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-data-url-to-https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-below-viewport-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/usemap-casing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-detached.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-available.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-with-external-stylesheet.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-subpixel-clip.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-zero-intersection-area.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-dimension-getter.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset-natural-size-in-dynamic-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-srcdoc-relative-uri-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adopt-from-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/move-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-until-move-to-empty-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/content-type-with-parameters.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-picture-ancestor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/natural-size-orientation.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-use-list-of-available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/nonexistent-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-destroyed-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invalid-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-below-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-alternate-no-store.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-empty-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-002.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-with-containment-and-size.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-into-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/empty-src-no-current-request.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-source-set.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-matching.https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-image-update.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-media.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-after-error.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-media-outside-doc.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/data-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/width-height-attribute-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/below-viewport-image-loading-lazy-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/naturalWidth-naturalHeight-width-height.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/already-loaded-image-sync-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-invalid-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-density-vs-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/scrolling-below-viewport-image-lazy-loading-in-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/Image-constructor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-encoding-parse.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/responsive-image-select-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-does-not-coalesce-in-flight-requests.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-5.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-referrerpolicy-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/historical-progress-event.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-crossorigin-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-subframe-detached-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images-onload.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/404-response-with-actual-image-data.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/non-active-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-copied-between-controlled-documents.https.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-adopt-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/dimension-getter-transform.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multiple-times.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/picture-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-zero-height-with-viewbox.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow-aspect-ratio.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-negative-margin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adoption.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller.html`
- `external/wpt/html/rendering/replaced-elements/images/blocked-by-csp.html`
- `external/wpt/html/rendering/replaced-elements/images/img-fallback-baseline-alignment.html`
- `external/wpt/html/rendering/replaced-elements/images/img-represents-nothing-style-mutation.html`
- `external/wpt/html/rendering/replaced-elements/images/image-fallback-respect-max-width.html`
- `external/wpt/html/rendering/replaced-elements/images/input-image-content.html`
- `external/wpt/html/rendering/replaced-elements/images/img-size-dynamic-while-disconnected.html`
- `external/wpt/html/rendering/replaced-elements/images/img-represents-image-size-before-partially-available.html`
- `external/wpt/html/rendering/replaced-elements/images/img-sizes-auto.html`
- `external/wpt/html/rendering/replaced-elements/images/revoked-blob-print.html`
- `external/wpt/html/rendering/replaced-elements/images/space.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `wpt_internal/image-fallback/fallback-order.html`
- `wpt_internal/image-fallback/fallback-generation.html`
- `wpt_internal/image-fallback/fallback-content.html`
- `wpt_internal/image-fallback/fallback-box-model.html`
- `wpt_internal/image-fallback/edge-cases.html`
- `wpt_internal/image-fallback/fallback-box.html`
- `wpt_internal/image-fallback/fallback-accessibility.html`
- `wpt_internal/image-fallback/fallback-sized-clip.html`
- `wpt_internal/image-fallback/fallback-properties.html`
- `wpt_internal/image-fallback/fallback-parsing.html`
- `wpt_internal/image-fallback/fallback-replaces-default.html`
- `wpt_internal/image-fallback/fallback-alt-empty.html`
- `wpt_internal/image-fallback/fallback-out-of-scope.html`
- `fast/selectors/placeholder-shown-with-input-basics.html`
- `fast/selectors/empty-element-made-non-empty.html`
- `fast/selectors/016.html`
- `fast/selectors/focus-within-window-inactive.html`
- `fast/selectors/selection-window-inactive.html`
- `fast/selectors/querySelector-leftmost-selector-matches-rootNode.html`
- `fast/selectors/017.html`
- `fast/selectors/visited-nested-links.xhtml`
- `fast/selectors/querySelector-in-range-crash.html`
- `fast/selectors/attr-list-01.html`
- `fast/selectors/placeholder-shown-style-update.html`
- `fast/selectors/lang-dynamic.html`
- `fast/selectors/element-closest-scope.html`
- `fast/selectors/adjacent-selectors-with-subselector.html`
- `fast/selectors/012.html`
- `fast/selectors/focus-within-iframe.html`
- `fast/selectors/element-closest-general.html`
- `fast/selectors/nondeterministic-combinators.html`
- `fast/selectors/querySelector-leftmost-selector-matches-ancestor.html`
- `fast/selectors/placeholder-shown-with-textarea-basics.html`
- `fast/selectors/querySelector-pseudo-slotted.html`
- `fast/selectors/specificity-overflow.html`
- `fast/selectors/query-update-distribution.html`
- `fast/selectors/input-with-selection-pseudo-element.html`
- `fast/selectors/placeholder-shown-sibling-style-update.html`
- `fast/selectors/querySelector-scope.html`

</details>

## Regressions

**Not passed**: 366 tests ran as expected, 13 didn't: 11 of them also fail without the feature. New failures: external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/error.html

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

Ran 2026-12-26 00:34 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

381 tests: 359 passed, 2 skipped, 1 unexpected pass, 7 expected failures, 11 known failures, 1 failed.

### Didn't pass or didn't run

- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/error.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] &lt;img id=&quot;ref&quot; src=&quot;404&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 0.5x&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 2x&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 100w&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img srcset=&quot;404 100w&quot; sizes=&quot;500px&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0
  [FAIL] &lt;img src=&quot;404 100w&quot; sizes=&quot;500px&quot; alt=&quot;testing&quot;&gt;
    assert_not_equals: expected_width got disallowed value 0</pre>

  </details>
- `fast/selectors/visited-descendant.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC02109980 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/040.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC0210EEA0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/lang-inheritance2.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC0210B0C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/061.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC0210CBA8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/lang-vs-xml-lang.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC02108D40 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/unqualified-hover-quirks.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC021036B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/058.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC02103908 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/lang-inheritance.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC021136F0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/unqualified-hover-strict.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC0210D680 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/lang-vs-xml-lang-xhtml.xhtml`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC02103630 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/062.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC021054F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/selectors/shadow-host-div-with-span.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC0210BEE8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/rendering/replaced-elements/images/abs-pos-transferred-max-width-from-percentage-max-height-in-auto-height-containing-block.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003A4C0210B3B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-webp-update.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000048DC0210F9B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-not-fully-active.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-iframe.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: FAIL CRASH TIMEOUT PASS.
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Current request microtask handling with multiple tasks.
    assert_equals: currentSrc should be http://web-platform.test:8001/images/green.png?0.47087549335047374 expected &quot;http://web-platform.test:8001/images/green.png?0.47087549335047374&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/selectors/shadow-host-div-with-text.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023FC0210DBE0 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations-lazy.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT FAIL).
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/375209498 crbug.com/568811068 external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/embedded-content/the-img-element/ismap/img-ismap-coordinates-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>359 passed</summary>

- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/lazy-out-of-band-load.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/fail-to-resolve.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/not-broken-while-load-task-scheduled.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-settlement-timing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-picture.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-image-update.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/pixel-density-lifecycle.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invisible-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/responsive-image-select-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-destroyed-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-alternate-no-store.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/viewport-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/picture-resize-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d-cached.tentative.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-w-reselect-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom-change.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/avoid-reload-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/parse-a-srcset-attribute.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-media-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-cached.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-standards-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-resize-observer-removes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-many-commas-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-001.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-display-none.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/implicit-sizes-ignores-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-unrendered.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-quirks-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-dynamic-attributes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-002.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-width-1000px.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-different-crossorigin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/empty-src-no-current-request.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/404-response-with-actual-image-data.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-zero-height-with-viewbox.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-srcset.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multicol.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/already-loaded-image-sync-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-src-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-available.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-srcdoc-relative-uri-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-until-move-to-empty-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-created-in-active-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multiple-times.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-adopt-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-data-url-to-https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-4.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-source-set.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-with-external-stylesheet.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-matching.https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/reuse-img.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-5.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/nonexistent-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-encoding-parse.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/currentSrc-blob-cache.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/null-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/historical-progress-event.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-detached.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-subpixel-clip.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-empty-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invalid-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/width-height-attribute-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-use-list-of-available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-below-viewport-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-after-error.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-media-outside-doc.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-001.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/below-viewport-image-loading-lazy-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/attr-img-fetchpriority.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/scrolling-below-viewport-image-lazy-loading-in-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-negative-margin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-referrerpolicy-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow-aspect-ratio.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-clip-path.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset-natural-size-in-dynamic-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/dimension-getter-transform.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/move-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/content-type-with-parameters.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-invalid-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-media.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/Image-constructor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adopt-from-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-crossorigin-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-does-not-coalesce-in-flight-requests.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images-onload.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/data-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-picture-ancestor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-with-containment-and-size.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-in-synthetic-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-copied-between-controlled-documents.https.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-image-subpixel-size-loads.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adoption.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/many-same-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-below-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/usemap-casing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/natural-size-orientation.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/picture-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-dimension-getter.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/non-active-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-into-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/disconnected-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-density-vs-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-zero-intersection-area.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-attribute-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/naturalWidth-naturalHeight-width-height.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-large-scale-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-002.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-subframe-detached-crash.html`
- `external/wpt/html/rendering/replaced-elements/images/blocked-by-csp.html`
- `external/wpt/html/rendering/replaced-elements/images/image-fallback-respect-max-width.html`
- `external/wpt/html/rendering/replaced-elements/images/img-represents-image-size-before-partially-available.html`
- `external/wpt/html/rendering/replaced-elements/images/img-fallback-baseline-alignment.html`
- `external/wpt/html/rendering/replaced-elements/images/revoked-blob-print.html`
- `external/wpt/html/rendering/replaced-elements/images/img-size-dynamic-while-disconnected.html`
- `external/wpt/html/rendering/replaced-elements/images/space.html`
- `external/wpt/html/rendering/replaced-elements/images/img-represents-nothing-style-mutation.html`
- `external/wpt/html/rendering/replaced-elements/images/img-sizes-auto.html`
- `external/wpt/html/rendering/replaced-elements/images/input-image-content.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `fast/selectors/placeholder-shown-with-textarea-basics.html`
- `fast/selectors/nondeterministic-combinators.html`
- `fast/selectors/specificity-overflow.html`
- `fast/selectors/016.html`
- `fast/selectors/querySelector-pseudo-slotted.html`
- `fast/selectors/placeholder-shown-with-input-basics.html`
- `fast/selectors/element-closest-scope.html`
- `fast/selectors/lang-dynamic.html`
- `fast/selectors/adjacent-selectors-with-subselector.html`
- `fast/selectors/querySelector-leftmost-selector-matches-rootNode.html`
- `fast/selectors/visited-nested-links.xhtml`
- `fast/selectors/empty-element-made-non-empty.html`
- `fast/selectors/placeholder-shown-sibling-style-update.html`
- `fast/selectors/attr-list-01.html`
- `fast/selectors/input-with-selection-pseudo-element.html`
- `fast/selectors/placeholder-shown-style-update.html`
- `fast/selectors/focus-within-window-inactive.html`
- `fast/selectors/element-closest-general.html`
- `fast/selectors/querySelector-in-range-crash.html`
- `fast/selectors/querySelector-scope.html`
- `fast/selectors/017.html`
- `fast/selectors/012.html`
- `fast/selectors/query-update-distribution.html`
- `fast/selectors/querySelector-leftmost-selector-matches-ancestor.html`
- `fast/selectors/selection-window-inactive.html`
- `fast/selectors/focus-within-iframe.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- :broken reads the img's existing layout disposition, which the image loader already sets after the error, so it reveals nothing the error event doesn't (same for cross-origin no-cors images).
- PseudoStateChanged is called from SetLayoutDisposition, which already runs outside style recalc (it DCHECKs that).
- ::fallback reuses the existing UA-shadow pseudo-element matching (MatchesUAShadowElement) and the existing alt text shadow tree; no new GC objects or members, no new parsing of untrusted input beyond two selector names, no IPC, no script during style or layout.
- The style adjustment only clamps position, float and display.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
