# `visibility: visually-hidden` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 81/81 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches. The features of this patch and of six others were on. 1 more subtest needs `visibility: force-hidden`, which Chromium doesn't support, so it isn't counted. web_tests: 11 tests ran as expected, 1 couldn't be checked here (precondition failed).

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/visibility-visually-hidden`.

Ran 2026-12-27 05:13 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

23 tests: 22 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-accessibility.html`: **skipped**. Couldn't be checked here: every subtest that didn't pass had a failed precondition (PRECONDITION_FAILED).

<details markdown="1"><summary>22 passed</summary>

- `visibility-visually-hidden/tests/visibility-visually-hidden-accessibility.html` (7/8 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-copy.https.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-find-in-page.tentative.html` (2/2 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-interaction.html` (10/10 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-layout.html` (31/31 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-other-features.html` (13/13 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-author-rules.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-content.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint-selection.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-paint.html` (1/1 subtests)
- `visibility-visually-hidden/tests/visibility-visually-hidden-parsing.html` (13/13 subtests)
- `wpt_internal/visibility-visually-hidden/edge-cases.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-copy.https.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-find-in-page.tentative.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-interaction.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-layout.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-other-features.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-author-rules.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-content.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint-selection.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-paint.html`
- `wpt_internal/visibility-visually-hidden/visibility-visually-hidden-parsing.html`

</details>

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

- No new parsing beyond one keyword in the existing keyword table, gated on the runtime feature.
- No new allocations, pointers, IPC or cross-origin behavior.
- The style adjuster reads the parent's computed visibility and may set position to absolute and visibility to visually-hidden on the style being built, the same kinds of adjustment it already makes for the top layer.
- Paint and hit testing already skip any box whose visibility isn't visible.
- Focus, accessibility, innerText and the text iterator treat the new value like visible through one helper, ComputedStyle::IsVisibleOrVisuallyHidden().
- Scrollable overflow skips visually hidden boxes.
- No script runs during style or layout.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
