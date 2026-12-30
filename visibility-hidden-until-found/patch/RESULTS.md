# `visibility: hidden-until-found` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 34/34 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 6 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/visibility-hidden-until-found`.

Ran 2026-12-29 19:53 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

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
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-accessibility.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-find-in-page.tentative.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-opening.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-paint.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-parsing.html`
- `wpt_internal/visibility-hidden-until-found/visibility-hidden-until-found-root.html`

</details>

## Memory safety

**Passed**: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on. 34 of 34 proposal subtests and 6 of the patch's own web tests passed; leaks were looked for in the patch's own tests. Chromium's related tests haven't run under AddressSanitizer with this version yet.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-30 00:50 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
No per-test record: this check ran before the results page existed, or has no tests.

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

No new parsing beyond one keyword in the existing keyword table, gated on the runtime feature. No new allocations, raw pointers, IPC, or cross-origin behavior, and no script runs during style or layout.

- The style adjuster sets `content-visibility` and `position` on the style being built, and sometimes `display`. The values from before are kept in small fields of the style, each wide enough for its enum, and put back before an animation is applied.
- Hidden contents are skipped by the same display lock that `content-visibility: hidden` uses. Whether find-in-page can open them is still up to HTML.
- A page learns that find-in-page matched only through the events and attribute changes that HTML already has.

The patch had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
