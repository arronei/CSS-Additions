# Moon phase, season, and holiday media queries patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Pending**

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/astronomy-holiday-media-queries`.

This check is still running, or hasn't run yet for this version of the patch.

## Memory safety

**Pending**

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test.

This check is still running, or hasn't run yet for this version of the patch.

## Regressions

**Pending**

Chromium's existing web_tests in the folders patch.json lists, with the feature on. Only a test that fails with the patch and not without it counts.

This check is still running, or hasn't run yet for this version of the patch.

## Performance

**Pending**

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed; it runs on a PC that's also in use, so single stories are noisy.

This check is still running, or hasn't run yet for this version of the patch.

## Security review

**Pending**

The patch writer's review against Chromium's security guidelines.

This check is still running, or hasn't run yet for this version of the patch.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `holiday-function.html`: Loads the shared helper from support/media-queries.js (copied from the proposal repo's support/ folder into the test folder) instead of ../../support/media-queries.js.
  - Why: Harness path: the proposal repo keeps the helper two folders up, which doesn't exist under wpt_internal.
- `parsing.html`: Loads the shared helper from support/media-queries.js (copied from the proposal repo's support/ folder into the test folder) instead of ../../support/media-queries.js.
  - Why: Harness path: the proposal repo keeps the helper two folders up, which doesn't exist under wpt_internal.
- `reduced-clock.html`: Loads the shared helper from support/media-queries.js (copied from the proposal repo's support/ folder into the test folder) instead of ../../support/media-queries.js.
  - Why: Harness path: the proposal repo keeps the helper two folders up, which doesn't exist under wpt_internal.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
