# `visibility: hidden-until-found` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 34/34 proposal tests; web_tests: All 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/visibility-hidden-until-found`.

Ran 2027-01-01 23:12 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 0.2 minutes.

13 tests: 12 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>12 passed</summary>

- `visibility-hidden-until-found/tests/visibility-hidden-until-found-accessibility.html` (1/1 subtests)
- `visibility-hidden-until-found/tests/visibility-hidden-until-found-find-in-page.tentative.html` (2/2 subtests)
- `visibility-hidden-until-found/tests/visibility-hidden-until-found-opening.html` (4/4 subtests)
- `visibility-hidden-until-found/tests/visibility-hidden-until-found-paint.html` (1/1 subtests)
- `visibility-hidden-until-found/tests/visibility-hidden-until-found-parsing.html` (8/8 subtests)
- `visibility-hidden-until-found/tests/visibility-hidden-until-found-root.html` (18/18 subtests)
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-find-in-page.tentative.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-paint.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-root.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-parsing.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-opening.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-accessibility.html`

</details>

## Memory safety

**Passed**: 315 tests ran as expected (314 passed, 1 didn't), 1 didn't: 1 of them also fail without the feature.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2027-01-01 23:12 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 5.7 minutes.

317 tests: 314 passed, 1 skipped, 1 expected failure, 1 known failure.

### Didn't pass or didn't run

- `external/wpt/css/css-contain/content-visibility/content-visibility-movebefore-view-transition.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] moveBefore() of an active view-transition element unlocks content-visibility: auto
  +  promise_test: Unhandled rejection with value: object &quot;TimeoutError: Transition was aborted because of timeout in DOM update. DOM update timed out&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-textpath.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] getBBox() computes layout for &lt;textPath&gt; referencing &lt;path&gt; in a content-visibility: hidden subtree
  +  assert_equals: expected 100 but got 0
  +[FAIL] getBBox() computes layout for offset-path referencing &lt;path&gt; in a content-visibility: hidden subtree
  +  assert_equals: expected 100 but got 0
  +Harness: the test ran to completion.</pre>

  </details>
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-find-in-page-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>314 passed</summary>

- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-parsing.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-paint.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-find-in-page.tentative.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-opening.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-root.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-accessibility.html`
- `external/wpt/css/css-contain/content-visibility/parsing/content-visibility-invalid.html`
- `external/wpt/css/css-contain/content-visibility/parsing/content-visibility-computed.html`
- `external/wpt/css/css-contain/content-visibility/parsing/content-visibility-valid.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/chrome-bug-583473835-3.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/chrome-bug-583473835-2.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/fieldset-with-shadowroot.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/grid-dynamic.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/area-focus-in-hidden.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/first-line-and-inline-block.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/content-visibility-transition-finished-001.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/container-query-force-visible-for-accessibility.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/chrome-bug-583473835.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/div-in-hidden.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/fieldset.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/scroll-into-view-target-moved-to-other-document.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-076.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-text.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-051.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-state-changed-removed.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-012.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-040.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-forced-layout.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-008.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-17-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-002.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-resources.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-032.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-in-relpos-before-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-079.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-063.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-065.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-3-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-layout-paint-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-060.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-nested.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-and-innertext.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-pending-slot-assignment-hide-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-006.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-011.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-parent-resize-simplified-layout.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-025.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-054.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-027.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-005.html`
- `external/wpt/css/css-contain/content-visibility/media-events-not-deferred-for-auto.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-005.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-090.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-014.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-007.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-009.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-relayout-boundary-oof.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-11-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-and-auto-descendant.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-paint-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-backdrop.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-in-svg-000-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-movebefore-hide-crash.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-16-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-080.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-021.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-vs-scrollIntoView-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-095.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-036.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-053.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-008.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-056.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-042.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-001.html`
- `external/wpt/css/css-contain/content-visibility/dynamic-change-with-slotted-text.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-062.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-092.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-047.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-007.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-intrinsic-width.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-and-float-inside-skipped-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-029.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-hide-after-addition.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-038.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-on-display-contents.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-1-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-002.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-13-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-082.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-with-scroll-timeline-in-hidden-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-072.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-forced-layout-client-rects.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-nested-iframe-slot-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-img-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-043.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-069.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-004.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-text-fragment.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-svg-text.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-focus-node-moves.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-paint-containment-002.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-15-crash.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-14-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-web-animation-in-auto-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-055.html`
- `external/wpt/css/css-contain/content-visibility/scrollIntoView-target-with-contents-hidden.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-089.html`
- `external/wpt/css/css-contain/content-visibility/element-reassigned-to-skipped-slot.html`
- `external/wpt/css/css-contain/content-visibility/locked-frame-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-hide-with-dirty-slots.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-085.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-first-observation-immediate.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-015.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-nested-scroll.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-035.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-019.sub.https.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-top-layer-descendant-change-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-000.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-022.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-becomes-visible.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-22-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-061.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-grid-web-font-load.html`
- `external/wpt/css/css-contain/content-visibility/display-ruby-text-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-006.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-21-crash.html`
- `external/wpt/css/css-contain/content-visibility/media-events-deferred-while-skipped.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-057.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-052.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-005.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-073.html`
- `external/wpt/css/css-contain/content-visibility/document-element-computed-style.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-050.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-002.html`
- `external/wpt/css/css-contain/content-visibility/touch-action-beside-display-locked-fixedpos-iframe-crash.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-19-crash.html`
- `external/wpt/css/css-contain/content-visibility/scrollIntoView-with-focus-target-with-contents-hidden.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-9-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-offsetTop-left-width-height.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-form-controls-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-scrollTop-left-width-height.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-007.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-6-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-091.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-046.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-selection-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-applied-to-th-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-096.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-2-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-097.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-in-auto-subtree.html`
- `external/wpt/css/css-contain/content-visibility/detach-locked-slot-children-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-031.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-print.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-transition-to-hidden.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-068.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-on-ruby.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-float-removed-while-skipped-crash.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-12-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-071.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-086.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-gradient-unlock.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-selection-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-093.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hit-test-contents-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-039.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-path.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-10-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-paint-containment-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-006.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-020.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-058.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-017.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-transition-to-hidden-check-visibility.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-000.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-034.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-state-changed-first-observation.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-on-root-svg.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-resize-observer-no-error.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-containment-eligibility.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-slotted-wrapper-top-layer-forced-layout.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-hide-after-movebefore.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-004.html`
- `external/wpt/css/css-contain/content-visibility/inheritance.html`
- `external/wpt/css/css-contain/content-visibility/meter-selection-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-interpolation.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-033.sub.https.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-canvas.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-066.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-077.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-083.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-099.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-hide-after-addition.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-in-cross-origin-iframe.sub.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-075.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-016.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-004.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-018.html`
- `external/wpt/css/css-contain/content-visibility/media-events-deferred-in-skipped-iframe.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-with-inline-size-containment.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-gradient.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-vs-scrollIntoView-002.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-intrinsic-size-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-state-changed.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-pending-slot-assignment-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-top-layer-dirty-slots-and-move.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-20-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-float-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-fieldset-size.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-unlock-dirty-slot-nested-iframe-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-078.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-026.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-044.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-048.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-098.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-005.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-in-auto-subtree-removal.html`
- `external/wpt/css/css-contain/content-visibility/dynamic-change-paint-fully-obscuring-child-001.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-7-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-input-image.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-rect.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-dirty-parent-recalc-root.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-continuations-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-070.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-067.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-030.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-style-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-relevancy-updates.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-list-item-marker.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-remove-in-container-query.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-087.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-003.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-18-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-with-scroll-timeline-in-auto-subtree.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-5-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-layout-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-024.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-041.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-023.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-and-auto-descendant.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-4-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-013.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-output-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-nested-iframe-slot-movebefore-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-boundingbox-query.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-and-scroll.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-svg-image.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-8-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-paint-containment-004.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-081.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-align-content-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-inside-auto-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-img.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-range-bounding-rect-stays-locked.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-in-iframe.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-002.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-094.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-vs-scrollIntoView-001.html`
- `external/wpt/css/css-contain/content-visibility/hidden-execcommand-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-004.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-064.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-028.html`
- `external/wpt/css/css-contain/content-visibility/contentvisibility-nestedslot-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-video.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-045.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-049.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-010.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-single-axis-overflow-clip.html`
- `external/wpt/css/css-contain/content-visibility/element-reassigned-to-slot-in-skipped-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-background-clip-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-084.html`
- `external/wpt/css/css-contain/content-visibility/animation-display-lock.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-with-column-spanner.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-detach-style-recalc-root.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-006.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-size-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-037.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-074.html`
- `external/wpt/css/css-contain/content-visibility/hidden-pseudo-element-removed-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-on-g.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-slot-reassignment-blocked-style.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-088.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`

</details>

## Regressions

**Passed**: 309 tests ran as expected (308 passed, 1 didn't), 1 didn't: 1 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2027-01-01 23:12 UTC on Chromium [`9db35b6677`](https://chromium.googlesource.com/chromium/src/+/9db35b6677e3782f366bd848bf5de8bfd7819d28), on Linux, in 3.2 minutes.

310 tests: 308 passed, 1 expected failure, 1 known failure.

### Didn't pass or didn't run

- `external/wpt/css/css-contain/content-visibility/content-visibility-movebefore-view-transition.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-textpath.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] getBBox() computes layout for &lt;textPath&gt; referencing &lt;path&gt; in a content-visibility: hidden subtree
  +  assert_equals: expected 100 but got 0
  +[FAIL] getBBox() computes layout for offset-path referencing &lt;path&gt; in a content-visibility: hidden subtree
  +  assert_equals: expected 100 but got 0
  +Harness: the test ran to completion.</pre>

  </details>

<details markdown="1"><summary>308 passed</summary>

- `external/wpt/css/css-contain/content-visibility/parsing/content-visibility-valid.html`
- `external/wpt/css/css-contain/content-visibility/parsing/content-visibility-invalid.html`
- `external/wpt/css/css-contain/content-visibility/parsing/content-visibility-computed.html`
- `external/wpt/css/css-contain/content-visibility/media-events-not-deferred-for-auto.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/content-visibility-transition-finished-001.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/container-query-force-visible-for-accessibility.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/scroll-into-view-target-moved-to-other-document.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/grid-dynamic.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/div-in-hidden.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/first-line-and-inline-block.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/fieldset.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/chrome-bug-583473835.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/area-focus-in-hidden.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/chrome-bug-583473835-3.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/chrome-bug-583473835-2.html`
- `external/wpt/css/css-contain/content-visibility/crashtests/fieldset-with-shadowroot.html`
- `external/wpt/css/css-contain/content-visibility/dynamic-change-paint-fully-obscuring-child-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-031.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-065.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-015.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-5-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-009.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-037.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-hide-with-dirty-slots.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-output-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-selection-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-038.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-2-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-008.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-026.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-input-image.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-001.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-4-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-098.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-dirty-parent-recalc-root.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-051.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-019.sub.https.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-movebefore-hide-crash.html`
- `external/wpt/css/css-contain/content-visibility/scrollIntoView-with-focus-target-with-contents-hidden.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-18-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-054.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-095.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-006.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-in-auto-subtree-removal.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-selection-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-062.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-032.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-004.html`
- `external/wpt/css/css-contain/content-visibility/animation-display-lock.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-resources.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-hide-after-movebefore.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-056.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-005.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-on-display-contents.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-069.html`
- `external/wpt/css/css-contain/content-visibility/element-reassigned-to-slot-in-skipped-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-004.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-size-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-state-changed-removed.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-in-relpos-before-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-007.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-vs-scrollIntoView-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-paint-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-12-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-012.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-000.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-004.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-nested-iframe-slot-movebefore-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-007.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-19-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-in-cross-origin-iframe.sub.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-nested-iframe-slot-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-043.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-079.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-030.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-align-content-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-064.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-003.html`
- `external/wpt/css/css-contain/content-visibility/contentvisibility-nestedslot-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-090.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-path.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-slotted-wrapper-top-layer-forced-layout.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-068.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-relayout-boundary-oof.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-039.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-canvas.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-073.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-svg-text.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-067.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-becomes-visible.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-vs-scrollIntoView-002.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-002.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-detach-style-recalc-root.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-025.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-intrinsic-width.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-1-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-058.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-state-changed-first-observation.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-008.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-gradient.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-boundingbox-query.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-in-svg-000-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-nested.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-029.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-006.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-091.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-on-root-svg.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-vs-scrollIntoView-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-text-fragment.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-with-scroll-timeline-in-auto-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-grid-web-font-load.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-023.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-071.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-036.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-002.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-027.html`
- `external/wpt/css/css-contain/content-visibility/scrollIntoView-target-with-contents-hidden.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-097.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-and-auto-descendant.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-web-animation-in-auto-subtree.html`
- `external/wpt/css/css-contain/content-visibility/dynamic-change-with-slotted-text.html`
- `external/wpt/css/css-contain/content-visibility/document-element-computed-style.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-form-controls-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-089.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-033.sub.https.html`
- `external/wpt/css/css-contain/content-visibility/meter-selection-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-002.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-background-clip-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-in-auto-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-005.html`
- `external/wpt/css/css-contain/content-visibility/element-reassigned-to-skipped-slot.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-transition-to-hidden.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-forced-layout-client-rects.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-070.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-3-crash.html`
- `external/wpt/css/css-contain/content-visibility/hidden-execcommand-crash.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-15-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-075.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-041.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-on-ruby.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-001.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-11-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-006.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-050.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-024.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-042.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-096.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-005.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-in-iframe.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-print.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-hide-after-addition.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-on-g.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-13-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-interpolation.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-080.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-010.html`
- `external/wpt/css/css-contain/content-visibility/display-ruby-text-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-094.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-rect.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-045.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-single-axis-overflow-clip.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-040.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-092.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-backdrop.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-005.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-028.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-060.html`
- `external/wpt/css/css-contain/content-visibility/media-events-deferred-in-skipped-iframe.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-044.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-with-scroll-timeline-in-hidden-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-animation-and-scroll.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-first-observation-immediate.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-052.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-and-auto-descendant.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-018.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-099.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-and-innertext.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hit-test-contents-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-057.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-048.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-state-changed.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-21-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-inside-auto-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-containment-eligibility.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-049.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-22-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-unlock-dirty-slot-nested-iframe-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-list-item-marker.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-with-column-spanner.html`
- `external/wpt/css/css-contain/content-visibility/hidden-pseudo-element-removed-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-006.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-offsetTop-left-width-height.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-082.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-top-layer-dirty-slots-and-move.html`
- `external/wpt/css/css-contain/content-visibility/detach-locked-slot-children-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-002.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-video.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-text.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-applied-to-th-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-top-layer-000.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-with-inline-size-containment.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-013.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-intrinsic-size-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-022.html`
- `external/wpt/css/css-contain/content-visibility/touch-action-beside-display-locked-fixedpos-iframe-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-continuations-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-hide-after-addition.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-popover-top-layer-004.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-014.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-anchor-positioning-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-top-layer-descendant-change-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-076.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-pending-slot-assignment-hide-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-forced-layout.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-072.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-paint-containment-004.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-nested-scroll.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-093.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-svg-image.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-9-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-and-float-inside-skipped-subtree.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-074.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-slot-reassignment-blocked-style.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-088.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-085.html`
- `external/wpt/css/css-contain/content-visibility/media-events-deferred-while-skipped.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-img.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-063.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-img-001.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-17-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-layout-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-016.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-resize-observer-no-error.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-16-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-084.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-layout-paint-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-14-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-with-float-crash.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-7-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-paint-containment-003.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-087.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-parent-resize-simplified-layout.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-float-removed-while-skipped-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-relevancy-updates.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-046.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-061.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-066.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-035.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-style-containment-001.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-086.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-range-bounding-rect-stays-locked.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-047.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-017.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-10-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-pending-slot-assignment-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-hidden-scrollTop-left-width-height.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-6-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-021.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-20-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-transition-to-hidden-check-visibility.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-083.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-053.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-055.html`
- `external/wpt/css/css-contain/content-visibility/slot-content-visibility-8-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-fieldset-size.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-011.html`
- `external/wpt/css/css-contain/content-visibility/locked-frame-crash.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-007.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-auto-focus-node-moves.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-paint-containment-002.html`
- `external/wpt/css/css-contain/content-visibility/inheritance.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-034.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-top-layer-remove-in-container-query.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-078.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-077.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-081.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-svg-gradient-unlock.html`
- `external/wpt/css/css-contain/content-visibility/content-visibility-020.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-2.svg`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1c.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-ua-stylesheet.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-004.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1a.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-005.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-infinite-loop.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1b.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-scroll-to-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1d.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-007.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1f.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-fragment-navigation.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-idl.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-and-details.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1g.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-attribute-removal-002.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-002.html`
- `external/wpt/html/editing/the-hidden-attribute/beforematch-element-removal-001.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-1e.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-text-fragment.html`
- `external/wpt/html/editing/the-hidden-attribute/hidden-until-found-001.html`

</details>

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

No new parsing beyond one keyword in the existing keyword table, gated on the runtime feature. No new allocations, raw pointers, IPC, or cross-origin behavior, and no script runs during style or layout.

- The style adjuster sets `content-visibility` and `position` on the style being built, and sometimes `display`. The values from before are kept in small fields of the style, each wide enough for its enum, and put back before an animation is applied.
- Hidden contents are skipped by the same display lock that `content-visibility: hidden` uses. Whether find-in-page can open them is still up to HTML.
- A page learns that find-in-page matched only through the events and attribute changes that HTML already has.

The patch had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
