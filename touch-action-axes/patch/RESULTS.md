# `touch-action: pan-inline-axis` and `pan-block-axis` patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 27/27 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 3 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/touch-action-axes`.

Ran 2026-12-29 19:53 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

6 tests: 6 passed.

<details markdown="1"><summary>6 passed</summary>

- `touch-action-axes/tests/touch-action-axes-computed.html` (10/10 subtests)
- `touch-action-axes/tests/touch-action-axes-parsing.html` (11/11 subtests)
- `touch-action-axes/tests/touch-action-axes-touch.html` (6/6 subtests)
- `wpt_internal/touch-action-axes/touch-action-axes-computed.html`
- `wpt_internal/touch-action-axes/touch-action-axes-parsing.html`
- `wpt_internal/touch-action-axes/touch-action-axes-touch.html`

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

No new parsing beyond two keywords in the existing keyword table, gated on the runtime feature. They become `pan-x` or `pan-y` when the style is computed, so hit testing, the compositor, and the browser process see only values that they already know. No new allocations, pointers, IPC, or cross-origin behavior, and no script runs.

The patch had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
