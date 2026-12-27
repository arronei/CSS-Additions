# Relative stacking patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Latest attempt, not published

The daily run on 2026-12-25 rebuilt this patch on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e), and it didn't pass every check, so the patch below stays the published one.

### Works: Not passed

106/107 proposal tests; web_tests: 8 tests ran as expected, 3 didn't: New failures: wpt_internal/z-index/z-index-relative-stack.html, wpt_internal/z-index/z-index-relative-animation.html, wpt_internal/z-index/edge-cases.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

21 tests: 16 passed, 5 failed.

#### Didn't pass or didn't run

- `z-index/tests/z-index-relative-animation.html`: **failed** (6/7 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  with allow-discrete, a transition to stack() flips at the midpoint
  assert_equals: before the midpoint the value is still 3 (#property: animation type discrete) expected &quot;3&quot; but got &quot;top-most&quot;</pre>

  </details>
- `z-index/tests/z-index-relative-stack.html`: **failed** (0/0 subtests). Subtests failed in Chrome with only this feature on.
  <details><summary>Log excerpt</summary>

  <pre>harness TIMEOUT: The runner timed out.</pre>

  </details>
- `wpt_internal/z-index/z-index-relative-stack.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDERR: #CRASHED - renderer</pre>

  </details>
- `wpt_internal/z-index/z-index-relative-animation.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with allow-discrete, a transition to stack() flips at the midpoint
    assert_equals: before the midpoint the value is still 3 (#property: animation type discrete) expected &quot;3&quot; but got &quot;top-most&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/z-index/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the level follows changes to the reference
    assert_true: over its reference again: six,ref,follower,row, expected true got false
  [FAIL] removing and reinserting the reference
    assert_true: the reference is back: six,ref,follower,row, expected true got false
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>16 passed</summary>

- `z-index/tests/z-index-relative-anchor-top-layer.html` (8/8 subtests)
- `z-index/tests/z-index-relative-applies.html` (8/8 subtests)
- `z-index/tests/z-index-relative-computed.html` (13/13 subtests)
- `z-index/tests/z-index-relative-extremes.html` (18/18 subtests)
- `z-index/tests/z-index-relative-interaction.html` (2/2 subtests)
- `z-index/tests/z-index-relative-paint-clamp.html` (1/1 subtests)
- `z-index/tests/z-index-relative-paint.html` (1/1 subtests)
- `z-index/tests/z-index-relative-parsing.html` (49/49 subtests)
- `wpt_internal/z-index/z-index-relative-anchor-top-layer.html`
- `wpt_internal/z-index/z-index-relative-computed.html`
- `wpt_internal/z-index/z-index-relative-extremes.html`
- `wpt_internal/z-index/z-index-relative-applies.html`
- `wpt_internal/z-index/z-index-relative-parsing.html`
- `wpt_internal/z-index/z-index-relative-paint.html`
- `wpt_internal/z-index/z-index-relative-interaction.html`
- `wpt_internal/z-index/z-index-relative-paint-clamp.html`

</details>

### Memory safety: Not passed

618 tests ran as expected, 20 didn't: 16 of them also fail without the feature. New failures: wpt_internal/z-index/z-index-relative-stack.html, wpt_internal/z-index/z-index-relative-animation.html, wpt_internal/z-index/edge-cases.html

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

638 tests: 613 passed, 1 unexpected pass, 5 expected failures, 16 known failures, 3 failed.

#### Didn't pass or didn't run

- `wpt_internal/z-index/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the level follows changes to the reference
    assert_true: over its reference again: six,ref,follower,row, expected true got false
  [FAIL] removing and reinserting the reference
    assert_true: the reference is back: six,ref,follower,row, expected true got false
  Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/z-index/z-index-relative-stack.html`: **failed** (CRASH CRASH CRASH CRASH). Crashed.
  <details><summary>Log excerpt</summary>

  <pre>Crash log:
  crash log for renderer (pid &lt;unknown&gt;):
  STDOUT: #CRASHED - renderer
  STDOUT: Content-Type: text/plain
  STDOUT: #EOF
  STDOUT: #EOF
  STDERR: #CRASHED - renderer
  STDERR: #EOF</pre>

  </details>
- `wpt_internal/z-index/z-index-relative-animation.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] with allow-discrete, a transition to stack() flips at the midpoint
    assert_equals: before the midpoint the value is still 3 (#property: animation type discrete) expected &quot;3&quot; but got &quot;top-most&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `fast/layers/remove-only-this-layer-update.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402103610 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/scroll-with-transform-composited-layer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402114648 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/layer-visibility-sublayer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210FE58 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/layer-visibility.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210B510 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/overflow-scroll-auto-switch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402113870 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/opacity-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF40210F7E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/scroll-rect-to-visible.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021040C0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/opacity-transforms.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021130F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/scroll-with-transform-layer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402108200 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/inline-dirty-z-order-lists.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402103730 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/parent-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C0210EB90 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/scaled-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02103788 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/update-widget-positions-on-nested-frames-and-scrollers.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02116220 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/mask-with-small-content-rect.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC021070C8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/normal-flow-hit-test.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF402103A10 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/overflow-scroll.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EDC02104C58 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/video-layer.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007EF4021185A8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-writing-modes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; left: 0&#39;
    assert_approx_equals: bottom edge expected 1567 +/- 0.5 but got 1627
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 1867 +/- 0.5 but got 1927
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 2167 +/- 0.5 but got 2227
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 6367 +/- 0.5 but got 6427
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 6667 +/- 0.5 but got 6727
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 6967 +/- 0.5 but got 7027
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: PASS FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 3967 +/- 0.5 but got 4027
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 4267 +/- 0.5 but got 4327
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 4567 +/- 0.5 but got 4627
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-003.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT PASS.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [8376:33840:1224/211507.792:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [8376:33840:1224/211508.632:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [8376:33840:1224/211509.213:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw
  [8376:33840:1224/211509.307:ERROR:cc\tiles\tile_manager.cc:918] WARNING: tile memory limits exceeded, some content may not draw</pre>

  </details>
- `compositing/overflow/scaled-overflow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00007E9C02103500 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/out-of-flow-in-inline-content-intrinsic-size-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).

<details markdown="1"><summary>613 passed</summary>

- `compositing/overflow/composited-sticky-element-enclosing-layers-stacking-context.html`
- `compositing/overflow/mask-with-filter.html`
- `compositing/overflow/scroll-ancestor-update.html`
- `compositing/overflow/local-attachment-border-radius-styles-with-composited-child.html`
- `compositing/overflow/overflow-scaled-descendant-overlapping.html`
- `compositing/overflow/scrollbar-painting.html`
- `compositing/overflow/clip-descendents.html`
- `compositing/overflow/repaint-after-losing-scrollbars.html`
- `compositing/overflow/content-gains-scrollbars.html`
- `compositing/overflow/overflow-scroll-background-transparent-to-opaque.html`
- `compositing/overflow/composited-scroll-overlap-test.html`
- `compositing/overflow/transform-in-empty-container.html`
- `compositing/overflow/scrollbar-layer-placement.html`
- `compositing/overflow/overflow-auto-with-touch-toggle.html`
- `compositing/overflow/overflow-scrollbar-gutter-layers.html`
- `compositing/overflow/overflow-positioning.html`
- `compositing/overflow/composited-sticky-element-with-non-integer-relative-position-to-container.html`
- `compositing/overflow/border-radius-outside-bounds-of-compositing-ancestor.html`
- `compositing/overflow/ancestor-overflow-layer-of-sticky-child-of-compositing-container.html`
- `compositing/overflow/overflow-scroll-with-local-background.html`
- `compositing/overflow/surface-over-composited-offscreen.html`
- `compositing/overflow/composited-nested-sticky-deep.html`
- `compositing/overflow/composited-scroller-can-be-normal-flow.html`
- `compositing/overflow/do-not-crash-when-checking-frame-view-is-scrollable.html`
- `compositing/overflow/composited-sticky-overflow-border.html`
- `compositing/overflow/overflow-compositing-descendant.html`
- `compositing/overflow/relpos-under-abspos-overflow-hidden-opacity.html`
- `compositing/overflow/scroller-with-border-radius.html`
- `compositing/overflow/non-composited-scroll-inside-composited-fixed-position.html`
- `compositing/overflow/overlap-testing-rect-with-scrolled-non-scrollable-root-layer-absolute.html`
- `compositing/overflow/grandchild-composited-with-border-radius-ancestor.html`
- `compositing/overflow/rtl-overflow.html`
- `compositing/overflow/nested-frame-overflow-crash.html`
- `compositing/overflow/composited-scroll-background-obscured.html`
- `compositing/overflow/scrollbar-layer-placement-negative-z-index-child.html`
- `compositing/overflow/transform-should-update-absolute-clip-rects.html`
- `compositing/overflow/fixed-pos-escape-clip-and-apply-noncomposited-clip.html`
- `compositing/overflow/get-transform-from-non-box-container.html`
- `compositing/overflow/scrollbar-layer-placement-negative-z-index-child-positioned.html`
- `compositing/overflow/handle-non-ancestor-clip-parent.html`
- `compositing/overflow/fixed-element-in-isolated-composited-ancestor.html`
- `compositing/overflow/fixed-pos-escape-clip-having-non-stacking-context-clipping-container.html`
- `compositing/overflow/border-radius-styles-with-composited-child.html`
- `compositing/overflow/escape-clip-to-scroll-sibling-should-not-crash.html`
- `compositing/overflow/clip-parent-of-non-scrolled.html`
- `compositing/overflow/relpos-under-abspos-border-radius.html`
- `compositing/overflow/clip-content-under-overflow-controls.html`
- `compositing/overflow/accelerated-overflow-scroll-should-not-affect-perspective.html`
- `compositing/overflow/theme-affects-visual-overflow.html`
- `compositing/overflow/siblings-composited-with-border-radius-ancestor.html`
- `compositing/overflow/fixed-element-escape-fixed-overflow-clip.html`
- `compositing/overflow/composited-sticky-element-stacking-context.html`
- `compositing/overflow/rotate-then-clip-z-order-interleave.html`
- `compositing/overflow/clip-parent-across-transform-boundary.html`
- `compositing/overflow/transform-should-update-container-overflow.html`
- `compositing/overflow/overflow-scroll-background-fractional-offset.html`
- `compositing/overflow/composited-sticky-overflow-padding.html`
- `compositing/overflow/clipping-ancestor-with-accelerated-scrolling-ancestor.html`
- `compositing/overflow/composited-scroll-with-fractional-translation.html`
- `compositing/overflow/scroll-neg-z-index-and-composited-child.html`
- `compositing/overflow/iframe-scroll-children.html`
- `compositing/overflow/composited-nested-sticky-table.html`
- `compositing/overflow/border-radius-above-composited-subframe.html`
- `compositing/overflow/overflow-scroll-background-opaque-to-transparent.html`
- `compositing/overflow/remove-overflow-crash2.html`
- `compositing/overflow/overflow-scroll-with-local-background-and-child.html`
- `compositing/overflow/tiled-mask.html`
- `compositing/overflow/resize-painting.html`
- `compositing/overflow/do-not-repaint-if-scrolling-composited-layers.html`
- `compositing/overflow/composited-sticky-element-perspective-child-layer.html`
- `compositing/overflow/iframe-nested-scroll-children.html`
- `compositing/overflow/nested-render-surfaces-with-intervening-clip.html`
- `compositing/overflow/grandchild-with-border-radius-ancestor.html`
- `compositing/overflow/reparented-unclipped-overlay-scrollbars-with-offset-from-renderer.html`
- `compositing/overflow/absolute-element-in-isolated-composited-ancestor.html`
- `compositing/overflow/nested-render-surfaces-with-rotation.html`
- `compositing/overflow/do-not-assert-on-invisible-composited-layers.html`
- `compositing/overflow/ancestor-overflow.html`
- `compositing/overflow/siblings-with-border-radius-ancestor.html`
- `compositing/overflow/scrolling-content-clip-to-viewport.html`
- `compositing/overflow/composited-sticky-element-enclosing-layers.html`
- `compositing/overflow/rotate-then-clip.html`
- `compositing/overflow/overflow-scroll-content-fractional-offset.html`
- `compositing/overflow/accelerated-scrolling-with-clip-reference.html`
- `compositing/overflow/universal-accelerated-overflow-scroll.html`
- `compositing/overflow/accelerated-scrolling-with-clip-path-text.html`
- `compositing/overflow/scroll-parent-with-non-stacking-context-composited-ancestor.html`
- `compositing/overflow/overflow-scroll-with-local-image-background.html`
- `compositing/overflow/reflected-overlay-scrollbars-should-respect-ancestor-clip.html`
- `compositing/overflow/border-radius-composited-subframe.html`
- `compositing/overflow/descendant-with-clip-path.html`
- `compositing/overflow/clip-rotate-opacity-fixed.html`
- `compositing/overflow/do-not-paint-outline-into-composited-scrolling-contents.html`
- `compositing/overflow/mixed-composited-nested-sticky-overflow-scroller.html`
- `compositing/overflow/border-radius-on-parent-composited-grandchild.html`
- `compositing/overflow/rotate-then-clip-effect-interleave.html`
- `compositing/overflow/reparented-overlay-scrollbars-should-respect-ancestor-clip.html`
- `compositing/overflow/mixed-composited-nested-sticky.html`
- `compositing/overflow/zero-size-overflow.html`
- `compositing/overflow/content-loses-scrollbars.html`
- `compositing/overflow/image-load-overflow-scrollbars.html`
- `compositing/overflow/scroll-children-do-not-paint-comp-scroll-phase.html`
- `compositing/overflow/overflow-scrollbar-layers.html`
- `compositing/overflow/border-radius-on-squashed-layers.html`
- `compositing/overflow/overflow-clip-with-accelerated-scrolling-ancestor.html`
- `compositing/overflow/ancestor-with-clip-path.html`
- `compositing/overflow/nested-overflow-clip.html`
- `compositing/overflow/overlap-testing-ancestor-scroller-high-dpi.html`
- `compositing/overflow/overflow-scroll-with-negative-offset-translucent-outline.html`
- `compositing/overflow/nested-vertical-rl-overflow.html`
- `compositing/overflow/nested-scrolling.html`
- `compositing/overflow/border-radius-clip-subpixel-accumulation.html`
- `compositing/overflow/escape-clip-and-paint-before-clip-parent.html`
- `compositing/overflow/reparented-scrollbars-non-sc-anc.html`
- `compositing/overflow/composited-nested-sticky-top.html`
- `compositing/overflow/non-composited-sticky-element-in-main-thread-scrolled-composited-ancestor.html`
- `compositing/overflow/scrolling-content-layer-should-not-be-clipped.html`
- `compositing/overflow/do-not-crash-use-after-free-update-widget-positions.html`
- `compositing/overflow/iframe-inside-overflow-clipping.html`
- `compositing/overflow/overflow-with-negative-z-index-child.html`
- `compositing/overflow/composited-nested-sticky-left.html`
- `compositing/overflow/body-switch-composited-scrolling.html`
- `compositing/overflow/composited-sticky-element-in-composited-ancestor-with-content-offset.html`
- `compositing/overflow/fractional-sized-scrolling-layer.html`
- `compositing/overflow/nested-render-surfaces.html`
- `compositing/overflow/composited-layer-under-border-radius-under-composited-layer.html`
- `compositing/overflow/composited-sticky-element.html`
- `compositing/overflow/overlap-testing-rect-with-scrolled-non-scrollable-root-layer-fixed.html`
- `compositing/overflow/border-radius-on-two-ancestors-composited-grandchild.html`
- `compositing/overflow/nested-border-radius-clipping.html`
- `compositing/overflow/accelerated-scrolling-with-clip-path.html`
- `compositing/overflow/empty-composited-child-of-border-radius-ancestor.html`
- `compositing/overflow/overflow-hidden-canvas-layer.html`
- `compositing/overflow/textarea-scroll-touch.html`
- `compositing/overflow/clip-escaping-reverse-order-should-not-crash.html`
- `compositing/overflow/fixed-position-ancestor-clip.html`
- `compositing/overflow/rotate-clip.html`
- `compositing/overflow/non-reparented-overlay-scrollbars.html`
- `compositing/overflow/reflected-overlay-scrollbars-should-appear-without-compositing.html`
- `compositing/overflow/paint-neg-z-order-descendants-into-scrolling-contents-layer.html`
- `compositing/overflow/clip-parent-reset.html`
- `compositing/overflow/border-radius-on-grandparent-composited-grandchild.html`
- `compositing/overflow/siblings-composited-with-border-radius-ancestor-one-clipped.html`
- `compositing/overflow/scrollbars-with-clipped-owner.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008b.html`
- `external/wpt/css/css-position/animations/left-interpolation.html`
- `external/wpt/css/css-position/animations/left-composition.html`
- `external/wpt/css/css-position/animations/position-interpolation.html`
- `external/wpt/css/css-position/animations/top-composition.html`
- `external/wpt/css/css-position/animations/top-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-composition.html`
- `external/wpt/css/css-position/animations/right-composition.html`
- `external/wpt/css/css-position/animations/bottom-interpolation.html`
- `external/wpt/css/css-position/animations/right-interpolation.html`
- `external/wpt/css/css-position/position-absolute-root-element-dynamic-height.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic-002.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-3.html`
- `external/wpt/css/css-position/crashtests/dynamic-change-inset-svg-text-subtree.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-delete-continuations-001.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-002.html`
- `external/wpt/css/css-position/crashtests/abspos-move-removes-scrollbar.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-remove-crash.html`
- `external/wpt/css/css-position/crashtests/nested-scroll-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/top-layer-dialog-crash.html`
- `external/wpt/css/css-position/crashtests/sticky-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/position-absolute-crash-014.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-crash.html`
- `external/wpt/css/css-position/crashtests/content-visibility-abspos-continuations-crash.html`
- `external/wpt/css/css-position/crashtests/sticky-in-transform-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-002.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-2.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-001.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-001.html`
- `external/wpt/css/css-position/crashtests/dynamic-fixed-in-nested-absolutes-crash.html`
- `external/wpt/css/css-position/crashtests/scroll-tree-parent-construction.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-adopt-crash.html`
- `external/wpt/css/css-position/position-absolute-center-006.html`
- `external/wpt/css/css-position/position-relative-empty-inline.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-001.html`
- `external/wpt/css/css-position/position-absolute-replaced-with-display-table.html`
- `external/wpt/css/css-position/position-absolute-in-inline-dynamic.html`
- `external/wpt/css/css-position/position-relative-004.html`
- `external/wpt/css/css-position/position-change-after-width-change.html`
- `external/wpt/css/css-position/position-relative-010.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/position-relative-016.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-002.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-viewport.html`
- `external/wpt/css/css-position/position-absolute-root-element-flex.html`
- `external/wpt/css/css-position/position-relative-table-thead-left-absolute-child.html`
- `external/wpt/css/css-position/absolute-pos-box-inside-fixed-pos-box-with-changing-height.html`
- `external/wpt/css/css-position/replaced-object-backdrop.html`
- `external/wpt/css/css-position/position-absolute-dynamic-auto-overflow.html`
- `external/wpt/css/css-position/block-axis-constraint-changes-for-out-of-flow-box.html`
- `external/wpt/css/css-position/overlay/overlay-transition-out-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-valid.html`
- `external/wpt/css/css-position/overlay/overlay-invalid.html`
- `external/wpt/css/css-position/overlay/overlay-transition.html`
- `external/wpt/css/css-position/overlay/overlay-transition-property.html`
- `external/wpt/css/css-position/overlay/animation/overlay-interpolation.html`
- `external/wpt/css/css-position/overlay/overlay-transition-in-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-transition-finished.html`
- `external/wpt/css/css-position/overlay/overlay-button-appearance.html`
- `external/wpt/css/css-position/overlay/overlay-popover-backdrop-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop.html`
- `external/wpt/css/css-position/overlay/overlay-user-agent-rules.html`
- `external/wpt/css/css-position/overlay/backdrop-outside-top-layer.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop-entry.html`
- `external/wpt/css/css-position/overlay/overlay-transition-dialog.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal.html`
- `external/wpt/css/css-position/overlay/overlay-computed.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal-in-svg-crash.html`
- `external/wpt/css/css-position/backdrop-inherit-computed.html`
- `external/wpt/css/css-position/position-relative-003.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-002.html`
- `external/wpt/css/css-position/position-absolute-center-004.html`
- `external/wpt/css/css-position/parsing/position-invalid.html`
- `external/wpt/css/css-position/parsing/right-valid.html`
- `external/wpt/css/css-position/parsing/z-index-positioned-computed.html`
- `external/wpt/css/css-position/parsing/top-valid.html`
- `external/wpt/css/css-position/parsing/z-index-invalid.html`
- `external/wpt/css/css-position/parsing/position-valid.html`
- `external/wpt/css/css-position/parsing/inset-invalid.html`
- `external/wpt/css/css-position/parsing/left-valid.html`
- `external/wpt/css/css-position/parsing/right-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-invalid.html`
- `external/wpt/css/css-position/parsing/inset-valid.html`
- `external/wpt/css/css-position/parsing/position-computed.html`
- `external/wpt/css/css-position/parsing/bottom-valid.html`
- `external/wpt/css/css-position/parsing/inset-computed.html`
- `external/wpt/css/css-position/parsing/top-computed.html`
- `external/wpt/css/css-position/parsing/left-invalid.html`
- `external/wpt/css/css-position/parsing/right-computed.html`
- `external/wpt/css/css-position/parsing/top-invalid.html`
- `external/wpt/css/css-position/parsing/left-computed.html`
- `external/wpt/css/css-position/parsing/z-index-computed.html`
- `external/wpt/css/css-position/parsing/bottom-computed.html`
- `external/wpt/css/css-position/parsing/z-index-valid.html`
- `external/wpt/css/css-position/position-fixed-root-element-flex.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed-z-order.html`
- `external/wpt/css/css-position/position-absolute-abspos-table-dynamic.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-001.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed.html`
- `external/wpt/css/css-position/position-static-001.html`
- `external/wpt/css/css-position/position-absolute-fit-content.html`
- `external/wpt/css/css-position/position-absolute-replaced-minmax.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-012.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-003.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-013.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-button.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-column-reverse-flex.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-horizontal-rtl-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-with-clip-and-abspos.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-hidden.html`
- `external/wpt/css/css-position/sticky/position-sticky-inflow-position.html`
- `external/wpt/css/css-position/sticky/position-sticky-float-clearance-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrollIntoView.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-root-scroller.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-basic.html`
- `external/wpt/css/css-position/sticky/position-sticky-details-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-writing-modes.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-iframe.html`
- `external/wpt/css/css-position/sticky/position-sticky-input-box-gets-focused-after-scroll.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-padding.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tfoot-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic-axis-change-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-pixel-rounding.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-get-bounding-client-rect.html`
- `external/wpt/css/css-position/sticky/position-sticky-flexbox.html`
- `external/wpt/css/css-position/sticky/position-sticky-parsing.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-001-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-and-right-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-thead-th.html`
- `external/wpt/css/css-position/sticky/position-sticky-rtl.html`
- `external/wpt/css/css-position/sticky/position-sticky-contained-by-display-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-top-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-reposition.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-rendering.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-overflow.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-change-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-offset-clamp-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor.html`
- `external/wpt/css/css-position/sticky/position-sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-used-values.html`
- `external/wpt/css/css-position/sticky/position-sticky-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-007.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-clip-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-execcommand-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-grid.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms-translate.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top-2.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-hyperlink.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-fractional-offset.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-subpixel-zoom.html`
- `external/wpt/css/css-position/sticky/position-sticky-on-minimum-scale.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-003.html`
- `external/wpt/css/css-position/sticky/sticky-after-input.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-parts.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-nested.html`
- `external/wpt/css/css-position/sticky/position-sticky-child-multicolumn.html`
- `external/wpt/css/css-position/sticky/position-sticky-in-fixed-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-thead-top.html`
- `external/wpt/css/css-position/sticky/sticky-continuation-crash.html`
- `external/wpt/css/css-position/position-relative-table-tr-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-005.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-other.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-static-position-opposite-direction.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-001.html`
- `external/wpt/css/css-position/position-absolute-center-007.html`
- `external/wpt/css/css-position/containing-block-change-button.html`
- `external/wpt/css/css-position/position-absolute-fit-content-auto-margin.html`
- `external/wpt/css/css-position/position-absolute-in-inline-002.html`
- `external/wpt/css/css-position/inheritance.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-003.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-001.sub.html`
- `external/wpt/css/css-position/position-relative-013.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-001.html`
- `external/wpt/css/css-position/position-fixed-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-in-inline-005.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-002.html`
- `external/wpt/css/css-position/position-absolute-fieldset.html`
- `external/wpt/css/css-position/position-relative-006.html`
- `external/wpt/css/css-position/position-absolute-center-002.html`
- `external/wpt/css/css-position/position-absolute-padding-percentage.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-007.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-input.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-001.html`
- `external/wpt/css/css-position/position-absolute-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-relative-table-tr-top-absolute-child.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-parent.html`
- `external/wpt/css/css-position/position-absolute-large-negative-inset.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-002.sub.html`
- `external/wpt/css/css-position/position-relative-float-clearance-dynamic.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-004.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-002.html`
- `external/wpt/css/css-position/position-absolute-percentage-height.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-004.html`
- `external/wpt/css/css-position/position-relative-002.html`
- `external/wpt/css/css-position/position-fixed-scroll-overlap.html`
- `external/wpt/css/css-position/position-relative-005.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left.html`
- `external/wpt/css/css-position/position-relative-table-td-left.html`
- `external/wpt/css/css-position/position-relative-014.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-011.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left-absolute-child.html`
- `external/wpt/css/css-position/backdrop-tree-abiding-slotted.html`
- `external/wpt/css/css-position/position-absolute-table-001.html`
- `external/wpt/css/css-position/fixed-z-index-blend.html`
- `external/wpt/css/css-position/position-absolute-replaced-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/nested-inline-abspos-child-with-siblings.html`
- `external/wpt/css/css-position/sticky-dialog.html`
- `external/wpt/css/css-position/position-relative-table-caption.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-007.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-fit-content.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007b.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-006.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-006.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007a.html`
- `external/wpt/css/css-position/position-change.html`
- `external/wpt/css/css-position/position-fixed-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-relative-table-td-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-010.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-zero.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-005.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-010.html`
- `external/wpt/css/css-position/position-absolute-dynamic-formatting-context.html`
- `external/wpt/css/css-position/position-relative-table-thead-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-007.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left.html`
- `external/wpt/css/css-position/position-absolute-in-inline-009.html`
- `external/wpt/css/css-position/position-fixed-at-bottom-right-on-viewport.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-002.html`
- `external/wpt/css/css-position/position-absolute-center-003.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008a.html`
- `external/wpt/css/css-position/position-relative-011.html`
- `external/wpt/css/css-position/position-absolute-multicol-001.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-001.html`
- `external/wpt/css/css-position/position-relative-table-thead-left.html`
- `external/wpt/css/css-position/invalidate-opacity-negative-z-index.html`
- `external/wpt/css/css-position/position-relative-table-tr-left-absolute-child.html`
- `external/wpt/css/css-position/z-index-blend-will-change-overlapping-layers.html`
- `external/wpt/css/css-position/position-relative-root-percentage-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-012.html`
- `external/wpt/css/css-position/position-absolute-with-negative-sized-imcb.html`
- `external/wpt/css/css-position/position-sticky-dynamic-ancestor-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-inline.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-003.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-011.html`
- `external/wpt/css/css-position/position-absolute-in-inline-margin-top.html`
- `external/wpt/css/css-position/position-absolute-in-inline-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-003.html`
- `external/wpt/css/css-position/nested-positions-crash.html`
- `external/wpt/css/css-position/position-fixed-video-controls-print.html`
- `external/wpt/css/css-position/position-change-in-nested-containing-blocks.html`
- `external/wpt/css/css-position/box-insets-top-right-bottom-left.html`
- `external/wpt/css/css-position/backdrop-inherit-rendered.html`
- `external/wpt/css/css-position/nested-inline-abspos-child.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-008.html`
- `external/wpt/css/css-position/position-absolute-replaced-no-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-absolute-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-flex.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position.html`
- `external/wpt/css/css-position/position-absolute-in-inline-crash.html`
- `external/wpt/css/css-position/position-relative-015.html`
- `external/wpt/css/css-position/position-fixed-overflow-print.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-003.html`
- `external/wpt/css/css-position/containing-block-change-scrollframe.html`
- `external/wpt/css/css-position/position-relative-table-tr-left.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top-absolute-child.html`
- `external/wpt/css/css-position/position-change-after-display-change.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-002.html`
- `external/wpt/css/css-position/position-relative-table-thead-top.html`
- `external/wpt/css/css-position/position-relative-012.html`
- `external/wpt/css/css-position/backdrop-ua-style.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-table-cell.html`
- `external/wpt/css/css-position/position-fixed-dynamic-transformed-sibling.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-002.html`
- `external/wpt/css/css-position/change-insets-inside-strict-containment-nested.html`
- `external/wpt/css/css-position/position-absolute-dynamic-list-marker.html`
- `external/wpt/css/css-position/position-absolute-center-001.html`
- `external/wpt/css/css-position/position-relative-001.html`
- `external/wpt/css/css-position/position-relative-009.html`
- `external/wpt/css/css-position/position-relative-dynamic-percentage-inset-auto-height.html`
- `external/wpt/css/css-position/position-absolute-under-non-containing-stacking-context.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-004.html`
- `external/wpt/css/css-position/position-absolute-in-inline-004.html`
- `external/wpt/css/css-position/position-relative-008.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-009.html`
- `fast/layers/no-clipping-overflow-hidden-added-after-transform.html`
- `fast/layers/removed-by-scroll-handler.html`
- `fast/layers/overflow-hidden-clip-path-occlusion.html`
- `fast/layers/opacity-change-stacking-context.html`
- `fast/layers/crash-shadowdom-scrollbar-no-scrollable-area.html`
- `fast/layers/self-painting-outline.html`
- `fast/layers/scroll-overflow-no-layer.html`
- `fast/layers/negative-scroll-positions.html`
- `fast/layers/zindex-inherit.html`
- `fast/layers/assert-RenderLayer-update-positions.html`
- `fast/layers/clip-rects-transformed.html`
- `fast/layers/zindex-hit-test.html`
- `fast/layers/crash-remove-scrollbar-no-scrollable-area.html`
- `fast/layers/opacity-stacking.html`
- `fast/layers/transform-inline-no-display.html`
- `fast/layers/clip-rects-assertion.html`
- `fast/layers/scrollable-area-removed-on-scroll-crash.html`
- `fast/layers/zindex-ridonkulous.html`
- `fast/layers/visible-layer-with-hidden-parent.html`
- `fast/layers/no-clipping-overflow-hidden-hardware-acceleration.html`
- `fast/layers/clip-rects-transformed-2.html`
- `fast/layers/nested-layers-2.html`
- `fast/layers/layer-content-visibility-change.html`
- `fast/layers/nested-layers-1.html`
- `fast/layers/overflow-hidden-rounded-corners-occlusion.html`
- `fast/layers/layer-status-change-crash.html`
- `fast/layers/no-clipping-overflow-hidden-added-after-transition.html`
- `fast/layers/backface-visibility-zero-width.html`
- `fast/layers/scroll-no-visible-content-but-visible-descendant.html`
- `fast/layers/generated-layer-scrollbar-crash.html`
- `fast/layers/nested-layers-3.html`
- `fast/layers/remove-layer-with-nested-stacking.html`
- `fast/layers/geometry-map-transform-state-translation-mismatch.html`
- `fast/layers/perspective-inline-no-display.html`
- `fast/layers/resize-layer-deletion-crash.html`
- `fast/layers/perspective-relpos-image-no-display.html`
- `fast/layers/crash-no-scrollable-area-scrollbars.html`
- `fast/layers/nested-layers-4.html`
- `fast/layers/positioned-inside-root-with-margins.html`
- `fast/layers/add-layer-with-nested-stacking.html`
- `wpt_internal/z-index/z-index-relative-interaction.html`
- `wpt_internal/z-index/z-index-relative-anchor-top-layer.html`
- `wpt_internal/z-index/z-index-relative-paint-clamp.html`
- `wpt_internal/z-index/z-index-relative-applies.html`
- `wpt_internal/z-index/z-index-relative-paint.html`
- `wpt_internal/z-index/z-index-relative-parsing.html`
- `wpt_internal/z-index/z-index-relative-computed.html`
- `wpt_internal/z-index/z-index-relative-extremes.html`

</details>

### Regressions: Passed

610 tests ran as expected, 17 didn't: 16 of them also fail without the feature.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

627 tests: 606 passed, 1 unexpected pass, 4 expected failures, 16 known failures.

#### Didn't pass or didn't run

- `fast/layers/layer-visibility-sublayer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000013140210F2E0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/scroll-rect-to-visible.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001314021133F8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/opacity-outline.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000013140210EEF0 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/scroll-with-transform-layer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000131402113AD8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/normal-flow-hit-test.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001314021131B8 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/inline-dirty-z-order-lists.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000131402112708 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/scroll-with-transform-composited-layer.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000131402113758 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/overflow-scroll-auto-switch.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000013140210B488 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/remove-only-this-layer-update.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000131402107380 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/opacity-transforms.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000013140210B2A0 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/update-widget-positions-on-nested-frames-and-scrollers.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003CC402118C38 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/parent-overflow.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003CC402103A10 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/mask-with-small-content-rect.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000381402103620 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/scaled-mask.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000381402112DD8 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/overflow-scroll.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000381402104C10 URL: about:blank?reset-web-test</pre>

  </details>
- `fast/layers/layer-visibility.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with the feature turned off in this build, so the feature didn't cause it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00001314021130C0 URL: about:blank?reset-web-test</pre>

  </details>
- `compositing/overflow/scaled-overflow.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 00003814021034B8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-writing-modes.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; left: 0&#39;
    assert_approx_equals: bottom edge expected 1567 +/- 0.5 but got 1627
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 1867 +/- 0.5 but got 1927
  [FAIL] writing-mode: vertical-rl; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 2167 +/- 0.5 but got 2227
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 6367 +/- 0.5 but got 6427
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 6667 +/- 0.5 but got 6727
  [FAIL] writing-mode: vertical-lr; inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 6967 +/- 0.5 but got 7027
  Harness: the test ran to completion.</pre>

  </details>
- `fast/layers/video-layer.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000131402110490 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/css/css-position/position-absolute-in-inline-vertical-lr.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL PASS.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;bottom: 0; right: 0&#39;
    assert_approx_equals: bottom edge expected 3967 +/- 0.5 but got 4027
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: auto; height: auto&#39;
    assert_approx_equals: bottom edge expected 4267 +/- 0.5 but got 4327
  [FAIL] inline box &#39;border: 10px solid; border-inline-start-width: 30px; padding: 5px; padding-inline-end: 7px&#39;; two lines; absolutely positioned box &#39;inset: 0; width: 100%; height: 100%&#39;
    assert_approx_equals: bottom edge expected 4567 +/- 0.5 but got 4627
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-position/out-of-flow-in-inline-content-intrinsic-size-001.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL).

<details markdown="1"><summary>606 passed</summary>

- `external/wpt/css/css-position/position-change.html`
- `external/wpt/css/css-position/crashtests/sticky-in-transform-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/sticky-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-002.html`
- `external/wpt/css/css-position/crashtests/position-fixed-in-activating-iframe-001.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-delete-continuations-001.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-crash.html`
- `external/wpt/css/css-position/crashtests/abspos-move-removes-scrollbar.html`
- `external/wpt/css/css-position/crashtests/top-layer-dialog-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-002.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-3.html`
- `external/wpt/css/css-position/crashtests/dynamic-change-inset-svg-text-subtree.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-001.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change-2.html`
- `external/wpt/css/css-position/crashtests/dynamic-fixed-in-nested-absolutes-crash.html`
- `external/wpt/css/css-position/crashtests/content-visibility-abspos-continuations-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-dynamic-change.html`
- `external/wpt/css/css-position/crashtests/nested-scroll-in-activating-scroll-container.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-adopt-crash.html`
- `external/wpt/css/css-position/crashtests/top-layer-slot-remove-crash.html`
- `external/wpt/css/css-position/crashtests/inline-containing-block-multicol-balancing-003.html`
- `external/wpt/css/css-position/crashtests/position-absolute-crash-014.html`
- `external/wpt/css/css-position/crashtests/scroll-tree-parent-construction.html`
- `external/wpt/css/css-position/replaced-object-backdrop.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-003.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-009.html`
- `external/wpt/css/css-position/inheritance.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left-absolute-child.html`
- `external/wpt/css/css-position/absolute-pos-box-inside-fixed-pos-box-with-changing-height.html`
- `external/wpt/css/css-position/change-insets-inside-strict-containment-nested.html`
- `external/wpt/css/css-position/position-absolute-percentage-height.html`
- `external/wpt/css/css-position/animations/position-interpolation.html`
- `external/wpt/css/css-position/animations/right-composition.html`
- `external/wpt/css/css-position/animations/bottom-composition.html`
- `external/wpt/css/css-position/animations/top-interpolation.html`
- `external/wpt/css/css-position/animations/bottom-interpolation.html`
- `external/wpt/css/css-position/animations/right-interpolation.html`
- `external/wpt/css/css-position/animations/left-interpolation.html`
- `external/wpt/css/css-position/animations/left-composition.html`
- `external/wpt/css/css-position/animations/top-composition.html`
- `external/wpt/css/css-position/position-change-in-nested-containing-blocks.html`
- `external/wpt/css/css-position/position-absolute-with-negative-sized-imcb.html`
- `external/wpt/css/css-position/position-absolute-replaced-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-001.html`
- `external/wpt/css/css-position/overlay/overlay-invalid.html`
- `external/wpt/css/css-position/overlay/backdrop-outside-top-layer.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal-in-svg-crash.html`
- `external/wpt/css/css-position/overlay/animation/overlay-interpolation.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop.html`
- `external/wpt/css/css-position/overlay/overlay-transition-in-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-transition.html`
- `external/wpt/css/css-position/overlay/overlay-computed.html`
- `external/wpt/css/css-position/overlay/overlay-transition-property.html`
- `external/wpt/css/css-position/overlay/overlay-transition-out-rendering.html`
- `external/wpt/css/css-position/overlay/overlay-transition-backdrop-entry.html`
- `external/wpt/css/css-position/overlay/overlay-valid.html`
- `external/wpt/css/css-position/overlay/overlay-transition-finished.html`
- `external/wpt/css/css-position/overlay/overlay-user-agent-rules.html`
- `external/wpt/css/css-position/overlay/author-overlay-top-layer-removal.html`
- `external/wpt/css/css-position/overlay/overlay-popover-backdrop-crash.html`
- `external/wpt/css/css-position/overlay/overlay-transition-dialog.html`
- `external/wpt/css/css-position/overlay/overlay-button-appearance.html`
- `external/wpt/css/css-position/position-relative-003.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-rtl-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-rtl-rtl-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vlr-ltr-ltr-in-multicol.html`
- `external/wpt/css/css-position/multicol/static-position/vrl-rtl-ltr-in-multicol.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-ltr-in-multicols.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-rtl-in-multicols.html`
- `external/wpt/css/css-position/multicol/vrl-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vlr-rtl-ltr-in-multicols.tentative.html`
- `external/wpt/css/css-position/multicol/vrl-ltr-rtl-in-multicols.tentative.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-001.html`
- `external/wpt/css/css-position/position-relative-table-thead-left.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed-z-order.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-012.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-horizontal-rtl-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins.html`
- `external/wpt/css/css-position/sticky/position-sticky-details-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-overflow.html`
- `external/wpt/css/css-position/sticky/position-sticky-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-in-fixed-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-parts.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-input-box-gets-focused-after-scroll.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-pixel-rounding.html`
- `external/wpt/css/css-position/sticky/sticky-after-input.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-007.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-thead-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrollIntoView.html`
- `external/wpt/css/css-position/sticky/position-sticky-change-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-right-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-grid.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-padding-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-rtl.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-and-right-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-nested.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms-translate.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-padding.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-top-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling.html`
- `external/wpt/css/css-position/sticky/position-sticky-transforms.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-parsing.html`
- `external/wpt/css/css-position/sticky/position-sticky-fractional-offset.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline-block-in-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-execcommand-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-used-values.html`
- `external/wpt/css/css-position/sticky/position-sticky-writing-modes.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-basic.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-child-multicolumn.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top-2.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-escape-scroller-002.html`
- `external/wpt/css/css-position/sticky/sticky-continuation-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-reposition.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-thead-th.html`
- `external/wpt/css/css-position/sticky/position-sticky-rendering.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-004.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-with-clip-and-abspos.html`
- `external/wpt/css/css-position/sticky/position-sticky-ib-split-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-scrolled-remove-sibling-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-clip-container.html`
- `external/wpt/css/css-position/sticky/position-sticky-hyperlink.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-001-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-inline.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-root-scroller.html`
- `external/wpt/css/css-position/sticky/position-sticky-margins-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-flexbox.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-nested-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-column-reverse-flex.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tfoot-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-large-top.tentative.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-tr-top.html`
- `external/wpt/css/css-position/sticky/position-sticky-offset-print.html`
- `external/wpt/css/css-position/sticky/position-sticky-inflow-position.html`
- `external/wpt/css/css-position/sticky/position-sticky-left-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-005.html`
- `external/wpt/css/css-position/sticky/position-sticky-overflow-hidden.html`
- `external/wpt/css/css-position/sticky/position-sticky-bottom-006.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-right.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-003.html`
- `external/wpt/css/css-position/sticky/position-sticky-stacking-context-002.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-th-left.html`
- `external/wpt/css/css-position/sticky/position-sticky-float-clearance-dynamic.html`
- `external/wpt/css/css-position/sticky/position-sticky-scroll-offset-clamp-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-get-bounding-client-rect.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-subpixel-zoom.html`
- `external/wpt/css/css-position/sticky/position-sticky-table-td-bottom.html`
- `external/wpt/css/css-position/sticky/position-sticky-single-axis-dynamic-axis-change-crash.html`
- `external/wpt/css/css-position/sticky/position-sticky-contained-by-display-table.html`
- `external/wpt/css/css-position/sticky/position-sticky-flex-item-001.html`
- `external/wpt/css/css-position/sticky/position-sticky-fixed-ancestor-iframe.html`
- `external/wpt/css/css-position/sticky/position-sticky-top-and-bottom-overconstrained.html`
- `external/wpt/css/css-position/sticky/position-sticky-on-minimum-scale.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-zero.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-003.html`
- `external/wpt/css/css-position/position-relative-table-tr-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-scrollable-overflow-001.html`
- `external/wpt/css/css-position/position-absolute-in-inline-crash.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-007.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-002.html`
- `external/wpt/css/css-position/position-relative-root-percentage-top.html`
- `external/wpt/css/css-position/containing-block-change-scrollframe.html`
- `external/wpt/css/css-position/backdrop-inherit-rendered.html`
- `external/wpt/css/css-position/position-fixed-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-in-inline-dynamic.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-001.html`
- `external/wpt/css/css-position/nested-positions-crash.html`
- `external/wpt/css/css-position/position-sticky-dynamic-ancestor-001.html`
- `external/wpt/css/css-position/position-relative-006.html`
- `external/wpt/css/css-position/position-relative-010.html`
- `external/wpt/css/css-position/position-absolute-in-inline-003.html`
- `external/wpt/css/css-position/parsing/inset-invalid.html`
- `external/wpt/css/css-position/parsing/right-invalid.html`
- `external/wpt/css/css-position/parsing/right-computed.html`
- `external/wpt/css/css-position/parsing/top-invalid.html`
- `external/wpt/css/css-position/parsing/z-index-invalid.html`
- `external/wpt/css/css-position/parsing/bottom-valid.html`
- `external/wpt/css/css-position/parsing/bottom-invalid.html`
- `external/wpt/css/css-position/parsing/left-computed.html`
- `external/wpt/css/css-position/parsing/left-invalid.html`
- `external/wpt/css/css-position/parsing/position-computed.html`
- `external/wpt/css/css-position/parsing/z-index-positioned-computed.html`
- `external/wpt/css/css-position/parsing/position-valid.html`
- `external/wpt/css/css-position/parsing/z-index-valid.html`
- `external/wpt/css/css-position/parsing/top-computed.html`
- `external/wpt/css/css-position/parsing/right-valid.html`
- `external/wpt/css/css-position/parsing/position-invalid.html`
- `external/wpt/css/css-position/parsing/top-valid.html`
- `external/wpt/css/css-position/parsing/inset-computed.html`
- `external/wpt/css/css-position/parsing/bottom-computed.html`
- `external/wpt/css/css-position/parsing/inset-valid.html`
- `external/wpt/css/css-position/parsing/z-index-computed.html`
- `external/wpt/css/css-position/parsing/left-valid.html`
- `external/wpt/css/css-position/position-relative-table-tr-left.html`
- `external/wpt/css/css-position/position-relative-table-td-top.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-inline.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-rtl.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-htb-ltr.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-004.html`
- `external/wpt/css/css-position/static-position/vrl-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-007.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change-vertical-rl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-001.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-ltr.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-011.html`
- `external/wpt/css/css-position/static-position/vlr-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-containing-block-with-border.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-rtl.html`
- `external/wpt/css/css-position/static-position/htb-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-009.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-008.html`
- `external/wpt/css/css-position/static-position/block-level-absolute-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-014.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-005.html`
- `external/wpt/css/css-position/static-position/htb-rtl-rtl.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-013.html`
- `external/wpt/css/css-position/static-position/static-position-through-absolute-in-inline-containing-block.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vlr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-012.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-vrl-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-left-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-010.html`
- `external/wpt/css/css-position/static-position/vrl-ltr-ltr.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-top-after-static-position-change.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-srl-ltr.html`
- `external/wpt/css/css-position/static-position/htb-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/top-layer-box-uses-icb-slr-rtl.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-002.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-003.html`
- `external/wpt/css/css-position/static-position/vlr-rtl-ltr.tentative.html`
- `external/wpt/css/css-position/static-position/htb-ltr-rtl.tentative.html`
- `external/wpt/css/css-position/static-position/inline-level-absolute-in-block-level-context-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-overflow-002.html`
- `external/wpt/css/css-position/position-static-001.html`
- `external/wpt/css/css-position/position-absolute-fit-content-auto-margin.html`
- `external/wpt/css/css-position/position-absolute-root-element-flex.html`
- `external/wpt/css/css-position/block-axis-constraint-changes-for-out-of-flow-box.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-008.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-other.html`
- `external/wpt/css/css-position/position-absolute-center-002.html`
- `external/wpt/css/css-position/position-absolute-in-inline-004.html`
- `external/wpt/css/css-position/position-relative-float-clearance-dynamic.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-002.html`
- `external/wpt/css/css-position/position-relative-008.html`
- `external/wpt/css/css-position/position-absolute-dynamic-list-marker.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-fit-content.html`
- `external/wpt/css/css-position/position-absolute-table-001.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-005.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-margin-002.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-table-cell.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-006.html`
- `external/wpt/css/css-position/position-absolute-fieldset.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top.html`
- `external/wpt/css/css-position/position-relative-004.html`
- `external/wpt/css/css-position/position-change-after-width-change.html`
- `external/wpt/css/css-position/position-absolute-abspos-table-dynamic.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-flex.html`
- `external/wpt/css/css-position/backdrop-ua-style.html`
- `external/wpt/css/css-position/position-relative-013.html`
- `external/wpt/css/css-position/position-absolute-large-negative-inset.html`
- `external/wpt/css/css-position/position-absolute-margin-auto-001.html`
- `external/wpt/css/css-position/position-absolute-center-006.html`
- `external/wpt/css/css-position/position-relative-table-thead-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007b.html`
- `external/wpt/css/css-position/position-absolute-in-inline-002.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic.html`
- `external/wpt/css/css-position/invalidate-opacity-negative-z-index.html`
- `external/wpt/css/css-position/backdrop-tree-abiding-slotted.html`
- `external/wpt/css/css-position/position-relative-014.html`
- `external/wpt/css/css-position/position-relative-table-caption.html`
- `external/wpt/css/css-position/box-insets-top-right-bottom-left.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-004.html`
- `external/wpt/css/css-position/position-absolute-dynamic-containing-block.html`
- `external/wpt/css/css-position/position-absolute-in-inline-001.html`
- `external/wpt/css/css-position/position-absolute-negative-sized-imcb-static-position-opposite-direction.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-005.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-006.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-001.sub.html`
- `external/wpt/css/css-position/position-fixed-overflow-print.html`
- `external/wpt/css/css-position/position-absolute-replaced-with-display-table.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-004.html`
- `external/wpt/css/css-position/position-absolute-multicol-001.html`
- `external/wpt/css/css-position/position-relative-table-tr-top.html`
- `external/wpt/css/css-position/position-relative-table-thead-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-007.html`
- `external/wpt/css/css-position/position-relative-001.html`
- `external/wpt/css/css-position/nested-inline-abspos-child.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-button.html`
- `external/wpt/css/css-position/position-relative-012.html`
- `external/wpt/css/css-position/position-relative-009.html`
- `external/wpt/css/css-position/position-fixed-scroll-nested-fixed.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-001.html`
- `external/wpt/css/css-position/position-relative-016.html`
- `external/wpt/css/css-position/position-absolute-in-inline-margin-top.html`
- `external/wpt/css/css-position/position-absolute-fit-content.html`
- `external/wpt/css/css-position/position-fixed-at-bottom-right-on-viewport.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008b.html`
- `external/wpt/css/css-position/position-relative-dynamic-percentage-inset-auto-height.html`
- `external/wpt/css/css-position/position-relative-015.html`
- `external/wpt/css/css-position/position-absolute-center-003.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-013.html`
- `external/wpt/css/css-position/position-absolute-under-non-containing-stacking-context.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-011.html`
- `external/wpt/css/css-position/position-fixed-dynamic-transformed-sibling.html`
- `external/wpt/css/css-position/sticky-dialog.html`
- `external/wpt/css/css-position/position-absolute-chrome-bug-002.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-003.html`
- `external/wpt/css/css-position/position-relative-table-tbody-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-011.html`
- `external/wpt/css/css-position/fixed-z-index-blend.html`
- `external/wpt/css/css-position/position-absolute-semi-replaced-stretch-input.html`
- `external/wpt/css/css-position/position-absolute-center-007.html`
- `external/wpt/css/css-position/position-absolute-in-inline-005.html`
- `external/wpt/css/css-position/hypothetical-dynamic-change-001.html`
- `external/wpt/css/css-position/position-absolute-root-element-dynamic-height.html`
- `external/wpt/css/css-position/position-absolute-in-inline-006.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position.html`
- `external/wpt/css/css-position/position-relative-005.html`
- `external/wpt/css/css-position/position-absolute-in-inline-010.html`
- `external/wpt/css/css-position/position-relative-aspect-ratio-002.html`
- `external/wpt/css/css-position/position-fixed-root-element-grid.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-parent.html`
- `external/wpt/css/css-position/position-relative-table-tbody-left.html`
- `external/wpt/css/css-position/z-index-blend-will-change-overlapping-layers.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-top-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-002.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left.html`
- `external/wpt/css/css-position/hypothetical-box-scroll-viewport.html`
- `external/wpt/css/css-position/position-relative-table-td-left.html`
- `external/wpt/css/css-position/position-fixed-root-element-flex.html`
- `external/wpt/css/css-position/position-relative-table-thead-top.html`
- `external/wpt/css/css-position/nested-inline-abspos-child-with-siblings.html`
- `external/wpt/css/css-position/position-absolute-replaced-no-intrinsic-size.tentative.html`
- `external/wpt/css/css-position/containing-block-change-button.html`
- `external/wpt/css/css-position/position-relative-011.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-003.html`
- `external/wpt/css/css-position/position-absolute-center-004.html`
- `external/wpt/css/css-position/position-fixed-video-controls-print.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-009.html`
- `external/wpt/css/css-position/position-absolute-dynamic-margin-auto-001.html`
- `external/wpt/css/css-position/position-relative-table-tr-top-absolute-child.html`
- `external/wpt/css/css-position/position-relative-empty-inline.html`
- `external/wpt/css/css-position/position-absolute-dynamic-relayout-007.html`
- `external/wpt/css/css-position/backdrop-inherit-computed.html`
- `external/wpt/css/css-position/position-absolute-iframe-print-002.sub.html`
- `external/wpt/css/css-position/position-relative-002.html`
- `external/wpt/css/css-position/position-absolute-padding-percentage.html`
- `external/wpt/css/css-position/position-absolute-in-inline-012.html`
- `external/wpt/css/css-position/position-fixed-scroll-overlap.html`
- `external/wpt/css/css-position/position-absolute-container-dynamic-002.html`
- `external/wpt/css/css-position/position-absolute-replaced-minmax.html`
- `external/wpt/css/css-position/position-absolute-in-inline-008a.html`
- `external/wpt/css/css-position/position-absolute-crash-chrome-010.html`
- `external/wpt/css/css-position/position-change-after-display-change.html`
- `external/wpt/css/css-position/position-absolute-dynamic-formatting-context.html`
- `external/wpt/css/css-position/position-relative-table-tfoot-left-absolute-child.html`
- `external/wpt/css/css-position/position-absolute-in-inline-007a.html`
- `external/wpt/css/css-position/position-absolute-dynamic-static-position-floats-004.html`
- `external/wpt/css/css-position/position-absolute-root-element-grid.html`
- `external/wpt/css/css-position/position-absolute-center-001.html`
- `external/wpt/css/css-position/position-absolute-dynamic-auto-overflow.html`
- `compositing/overflow/border-radius-styles-with-composited-child.html`
- `compositing/overflow/scroll-neg-z-index-and-composited-child.html`
- `compositing/overflow/fixed-position-ancestor-clip.html`
- `compositing/overflow/overflow-scrollbar-gutter-layers.html`
- `compositing/overflow/escape-clip-and-paint-before-clip-parent.html`
- `compositing/overflow/paint-neg-z-order-descendants-into-scrolling-contents-layer.html`
- `compositing/overflow/siblings-composited-with-border-radius-ancestor.html`
- `compositing/overflow/universal-accelerated-overflow-scroll.html`
- `compositing/overflow/do-not-repaint-if-scrolling-composited-layers.html`
- `compositing/overflow/overflow-with-negative-z-index-child.html`
- `compositing/overflow/scrollbar-layer-placement-negative-z-index-child.html`
- `compositing/overflow/absolute-element-in-isolated-composited-ancestor.html`
- `compositing/overflow/composited-sticky-element.html`
- `compositing/overflow/reparented-unclipped-overlay-scrollbars-with-offset-from-renderer.html`
- `compositing/overflow/scrolling-content-layer-should-not-be-clipped.html`
- `compositing/overflow/content-loses-scrollbars.html`
- `compositing/overflow/resize-painting.html`
- `compositing/overflow/ancestor-with-clip-path.html`
- `compositing/overflow/content-gains-scrollbars.html`
- `compositing/overflow/overflow-scroll-background-fractional-offset.html`
- `compositing/overflow/composited-sticky-overflow-border.html`
- `compositing/overflow/rotate-then-clip-effect-interleave.html`
- `compositing/overflow/siblings-composited-with-border-radius-ancestor-one-clipped.html`
- `compositing/overflow/tiled-mask.html`
- `compositing/overflow/clipping-ancestor-with-accelerated-scrolling-ancestor.html`
- `compositing/overflow/siblings-with-border-radius-ancestor.html`
- `compositing/overflow/non-composited-sticky-element-in-main-thread-scrolled-composited-ancestor.html`
- `compositing/overflow/overlap-testing-rect-with-scrolled-non-scrollable-root-layer-absolute.html`
- `compositing/overflow/fixed-element-in-isolated-composited-ancestor.html`
- `compositing/overflow/overflow-scroll-with-negative-offset-translucent-outline.html`
- `compositing/overflow/overflow-auto-with-touch-toggle.html`
- `compositing/overflow/clip-content-under-overflow-controls.html`
- `compositing/overflow/scrolling-content-clip-to-viewport.html`
- `compositing/overflow/overflow-positioning.html`
- `compositing/overflow/body-switch-composited-scrolling.html`
- `compositing/overflow/nested-scrolling.html`
- `compositing/overflow/rtl-overflow.html`
- `compositing/overflow/composited-scroller-can-be-normal-flow.html`
- `compositing/overflow/repaint-after-losing-scrollbars.html`
- `compositing/overflow/fractional-sized-scrolling-layer.html`
- `compositing/overflow/theme-affects-visual-overflow.html`
- `compositing/overflow/image-load-overflow-scrollbars.html`
- `compositing/overflow/nested-render-surfaces.html`
- `compositing/overflow/overlap-testing-rect-with-scrolled-non-scrollable-root-layer-fixed.html`
- `compositing/overflow/reflected-overlay-scrollbars-should-appear-without-compositing.html`
- `compositing/overflow/overflow-hidden-canvas-layer.html`
- `compositing/overflow/composited-sticky-element-perspective-child-layer.html`
- `compositing/overflow/textarea-scroll-touch.html`
- `compositing/overflow/nested-vertical-rl-overflow.html`
- `compositing/overflow/composited-nested-sticky-left.html`
- `compositing/overflow/border-radius-on-parent-composited-grandchild.html`
- `compositing/overflow/reparented-overlay-scrollbars-should-respect-ancestor-clip.html`
- `compositing/overflow/composited-scroll-background-obscured.html`
- `compositing/overflow/composited-nested-sticky-table.html`
- `compositing/overflow/overflow-scrollbar-layers.html`
- `compositing/overflow/non-reparented-overlay-scrollbars.html`
- `compositing/overflow/overflow-scroll-with-local-background.html`
- `compositing/overflow/scrollbar-layer-placement-negative-z-index-child-positioned.html`
- `compositing/overflow/clip-parent-across-transform-boundary.html`
- `compositing/overflow/accelerated-scrolling-with-clip-path.html`
- `compositing/overflow/overflow-scroll-content-fractional-offset.html`
- `compositing/overflow/clip-descendents.html`
- `compositing/overflow/clip-parent-reset.html`
- `compositing/overflow/overflow-scaled-descendant-overlapping.html`
- `compositing/overflow/accelerated-scrolling-with-clip-reference.html`
- `compositing/overflow/mask-with-filter.html`
- `compositing/overflow/border-radius-on-two-ancestors-composited-grandchild.html`
- `compositing/overflow/ancestor-overflow.html`
- `compositing/overflow/scroll-children-do-not-paint-comp-scroll-phase.html`
- `compositing/overflow/descendant-with-clip-path.html`
- `compositing/overflow/do-not-crash-when-checking-frame-view-is-scrollable.html`
- `compositing/overflow/border-radius-on-grandparent-composited-grandchild.html`
- `compositing/overflow/non-composited-scroll-inside-composited-fixed-position.html`
- `compositing/overflow/composited-sticky-element-enclosing-layers-stacking-context.html`
- `compositing/overflow/overflow-scroll-background-opaque-to-transparent.html`
- `compositing/overflow/clip-rotate-opacity-fixed.html`
- `compositing/overflow/do-not-crash-use-after-free-update-widget-positions.html`
- `compositing/overflow/clip-escaping-reverse-order-should-not-crash.html`
- `compositing/overflow/zero-size-overflow.html`
- `compositing/overflow/iframe-nested-scroll-children.html`
- `compositing/overflow/composited-scroll-overlap-test.html`
- `compositing/overflow/transform-in-empty-container.html`
- `compositing/overflow/scroll-ancestor-update.html`
- `compositing/overflow/transform-should-update-absolute-clip-rects.html`
- `compositing/overflow/border-radius-composited-subframe.html`
- `compositing/overflow/composited-sticky-element-in-composited-ancestor-with-content-offset.html`
- `compositing/overflow/relpos-under-abspos-overflow-hidden-opacity.html`
- `compositing/overflow/border-radius-clip-subpixel-accumulation.html`
- `compositing/overflow/fixed-pos-escape-clip-and-apply-noncomposited-clip.html`
- `compositing/overflow/composited-sticky-overflow-padding.html`
- `compositing/overflow/composited-scroll-with-fractional-translation.html`
- `compositing/overflow/fixed-pos-escape-clip-having-non-stacking-context-clipping-container.html`
- `compositing/overflow/iframe-inside-overflow-clipping.html`
- `compositing/overflow/overflow-scroll-with-local-image-background.html`
- `compositing/overflow/overflow-clip-with-accelerated-scrolling-ancestor.html`
- `compositing/overflow/border-radius-above-composited-subframe.html`
- `compositing/overflow/grandchild-composited-with-border-radius-ancestor.html`
- `compositing/overflow/nested-overflow-clip.html`
- `compositing/overflow/local-attachment-border-radius-styles-with-composited-child.html`
- `compositing/overflow/accelerated-overflow-scroll-should-not-affect-perspective.html`
- `compositing/overflow/do-not-paint-outline-into-composited-scrolling-contents.html`
- `compositing/overflow/scrollbar-painting.html`
- `compositing/overflow/rotate-then-clip-z-order-interleave.html`
- `compositing/overflow/reparented-scrollbars-non-sc-anc.html`
- `compositing/overflow/grandchild-with-border-radius-ancestor.html`
- `compositing/overflow/rotate-clip.html`
- `compositing/overflow/nested-frame-overflow-crash.html`
- `compositing/overflow/handle-non-ancestor-clip-parent.html`
- `compositing/overflow/composited-layer-under-border-radius-under-composited-layer.html`
- `compositing/overflow/escape-clip-to-scroll-sibling-should-not-crash.html`
- `compositing/overflow/ancestor-overflow-layer-of-sticky-child-of-compositing-container.html`
- `compositing/overflow/composited-sticky-element-enclosing-layers.html`
- `compositing/overflow/mixed-composited-nested-sticky-overflow-scroller.html`
- `compositing/overflow/nested-render-surfaces-with-rotation.html`
- `compositing/overflow/relpos-under-abspos-border-radius.html`
- `compositing/overflow/scroll-parent-with-non-stacking-context-composited-ancestor.html`
- `compositing/overflow/border-radius-on-squashed-layers.html`
- `compositing/overflow/remove-overflow-crash2.html`
- `compositing/overflow/mixed-composited-nested-sticky.html`
- `compositing/overflow/get-transform-from-non-box-container.html`
- `compositing/overflow/nested-border-radius-clipping.html`
- `compositing/overflow/scroller-with-border-radius.html`
- `compositing/overflow/accelerated-scrolling-with-clip-path-text.html`
- `compositing/overflow/overflow-scroll-with-local-background-and-child.html`
- `compositing/overflow/transform-should-update-container-overflow.html`
- `compositing/overflow/border-radius-outside-bounds-of-compositing-ancestor.html`
- `compositing/overflow/scrollbar-layer-placement.html`
- `compositing/overflow/composited-sticky-element-stacking-context.html`
- `compositing/overflow/composited-sticky-element-with-non-integer-relative-position-to-container.html`
- `compositing/overflow/composited-nested-sticky-top.html`
- `compositing/overflow/nested-render-surfaces-with-intervening-clip.html`
- `compositing/overflow/overflow-scroll-background-transparent-to-opaque.html`
- `compositing/overflow/overlap-testing-ancestor-scroller-high-dpi.html`
- `compositing/overflow/surface-over-composited-offscreen.html`
- `compositing/overflow/reflected-overlay-scrollbars-should-respect-ancestor-clip.html`
- `compositing/overflow/clip-parent-of-non-scrolled.html`
- `compositing/overflow/rotate-then-clip.html`
- `compositing/overflow/empty-composited-child-of-border-radius-ancestor.html`
- `compositing/overflow/overflow-compositing-descendant.html`
- `compositing/overflow/do-not-assert-on-invisible-composited-layers.html`
- `compositing/overflow/iframe-scroll-children.html`
- `compositing/overflow/scrollbars-with-clipped-owner.html`
- `compositing/overflow/composited-nested-sticky-deep.html`
- `compositing/overflow/fixed-element-escape-fixed-overflow-clip.html`
- `fast/layers/scrollable-area-removed-on-scroll-crash.html`
- `fast/layers/nested-layers-3.html`
- `fast/layers/zindex-hit-test.html`
- `fast/layers/clip-rects-transformed-2.html`
- `fast/layers/opacity-change-stacking-context.html`
- `fast/layers/no-clipping-overflow-hidden-added-after-transition.html`
- `fast/layers/crash-no-scrollable-area-scrollbars.html`
- `fast/layers/perspective-relpos-image-no-display.html`
- `fast/layers/perspective-inline-no-display.html`
- `fast/layers/add-layer-with-nested-stacking.html`
- `fast/layers/removed-by-scroll-handler.html`
- `fast/layers/layer-status-change-crash.html`
- `fast/layers/overflow-hidden-rounded-corners-occlusion.html`
- `fast/layers/zindex-ridonkulous.html`
- `fast/layers/resize-layer-deletion-crash.html`
- `fast/layers/no-clipping-overflow-hidden-hardware-acceleration.html`
- `fast/layers/positioned-inside-root-with-margins.html`
- `fast/layers/clip-rects-assertion.html`
- `fast/layers/remove-layer-with-nested-stacking.html`
- `fast/layers/crash-remove-scrollbar-no-scrollable-area.html`
- `fast/layers/overflow-hidden-clip-path-occlusion.html`
- `fast/layers/layer-content-visibility-change.html`
- `fast/layers/negative-scroll-positions.html`
- `fast/layers/generated-layer-scrollbar-crash.html`
- `fast/layers/crash-shadowdom-scrollbar-no-scrollable-area.html`
- `fast/layers/nested-layers-2.html`
- `fast/layers/nested-layers-1.html`
- `fast/layers/opacity-stacking.html`
- `fast/layers/zindex-inherit.html`
- `fast/layers/assert-RenderLayer-update-positions.html`
- `fast/layers/transform-inline-no-display.html`
- `fast/layers/scroll-overflow-no-layer.html`
- `fast/layers/scroll-no-visible-content-but-visible-descendant.html`
- `fast/layers/backface-visibility-zero-width.html`
- `fast/layers/self-painting-outline.html`
- `fast/layers/clip-rects-transformed.html`
- `fast/layers/geometry-map-transform-state-translation-mismatch.html`
- `fast/layers/visible-layer-with-hidden-parent.html`
- `fast/layers/no-clipping-overflow-hidden-added-after-transform.html`
- `fast/layers/nested-layers-4.html`

</details>

### Security review: Passed

- No new IPC, no new web-exposed API beyond CSS values.
- The resolver is stack-allocated, uses indexes into the z-order list and saturating integer math; recursion depth is bounded by the number of stacked children of one stacking context.
- References are only read through existing layout and paint layer pointers during the list rebuild.

Ran 2026-12-25 05:21 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).
No per-test record: this check ran before the results page existed, or has no tests.

## Published patch

## Works

**Not passed**: web_tests (the proposal's tests and the patch's own): 6 tests ran as expected, 1 didn't: New failures: wpt_internal/z-index/edge-cases.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/z-index`.

Ran 2026-12-18 05:43 UTC on Chromium [`1e0e8cc03e`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044), in 0.2 minutes.

7 tests: 6 passed, 1 failed.

### Didn't pass or didn't run

- `wpt_internal/z-index/edge-cases.html`: **failed** (FAIL FAIL FAIL FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] the level follows changes to the reference
    assert_true: over its reference again: six,ref,follower,row, expected true got false
  [FAIL] removing and reinserting the reference
    assert_true: the reference is back: six,ref,follower,row, expected true got false
  Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>6 passed</summary>

- `wpt_internal/z-index/z-index-relative-parsing.html`
- `wpt_internal/z-index/z-index-relative-anchor-top-layer.html`
- `wpt_internal/z-index/z-index-relative-extremes.html`
- `wpt_internal/z-index/z-index-relative-applies.html`
- `wpt_internal/z-index/z-index-relative-computed.html`
- `wpt_internal/z-index/z-index-relative-stack.html`

</details>

## Memory safety

**Passed**: 622 tests ran as expected, 16 didn't: 15 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

No per-test record: this check ran before the results page existed, or has no tests.

## Regressions

**Passed**: 611 tests ran as expected, 16 didn't: 15 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

No per-test record: this check ran before the results page existed, or has no tests.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new IPC, no new web-exposed API beyond CSS values.
- The resolver is stack-allocated, uses indexes into the z-order list and saturating integer math; recursion depth is bounded by the number of stacked children of one stacking context.
- References are only read through existing layout and paint layer pointers during the list rebuild.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `wpt_internal/z-index/edge-cases.html`: After the test takes away anchor-name and z-index, it now sets the values it had before (`--ref` and `stack(--ref, 1)`) instead of the empty string. No assertion changed.
  - Why: The empty string removes the inline declaration, so the reference had no name and the follower no level, and the box could not go back to where the test expects it. Approved on 2026-12-25.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
