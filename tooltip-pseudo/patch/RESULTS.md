# The `::tooltip` pseudo-element patch: test results

**The proposal was archived on December 31, 2026**, so this patch is no longer built, tested or updated. What this page says is the last state that was recorded. [Why it was archived](../)

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 200/200 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 27 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tooltip-pseudo`.

Ran 2026-12-31 00:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

36 tests: 35 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/tooltip-pseudo/tooltip-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>35 passed</summary>

- `tooltip-pseudo/tests/tooltip-accessibility.html` (2/2 subtests)
- `tooltip-pseudo/tests/tooltip-cascade.html` (10/10 subtests)
- `tooltip-pseudo/tests/tooltip-computed-style.html` (64/64 subtests)
- `tooltip-pseudo/tests/tooltip-images.html` (4/4 subtests)
- `tooltip-pseudo/tests/tooltip-no-box.html` (3/3 subtests)
- `tooltip-pseudo/tests/tooltip-parsing.html` (29/29 subtests)
- `tooltip-pseudo/tests/tooltip-properties.html` (85/85 subtests)
- `tooltip-pseudo/tests/tooltip-system-colors.html` (3/3 subtests)
- `wpt_internal/tooltip-pseudo/displayed-ancestor-title.html`
- `wpt_internal/tooltip-pseudo/displayed-box.html`
- `wpt_internal/tooltip-pseudo/displayed-element-removed.html`
- `wpt_internal/tooltip-pseudo/displayed-escape.html`
- `wpt_internal/tooltip-pseudo/displayed-hoverable.html`
- `wpt_internal/tooltip-pseudo/displayed-iframe.html`
- `wpt_internal/tooltip-pseudo/displayed-image.html`
- `wpt_internal/tooltip-pseudo/displayed-keyboard-focus.html`
- `wpt_internal/tooltip-pseudo/displayed-line-feed.html`
- `wpt_internal/tooltip-pseudo/displayed-max-inline-size.html`
- `wpt_internal/tooltip-pseudo/displayed-not-exposed.html`
- `wpt_internal/tooltip-pseudo/displayed-pointer-leaves.html`
- `wpt_internal/tooltip-pseudo/displayed-press.html`
- `wpt_internal/tooltip-pseudo/displayed-svg-title.html`
- `wpt_internal/tooltip-pseudo/displayed-title-changes.html`
- `wpt_internal/tooltip-pseudo/displayed-title-removed.html`
- `wpt_internal/tooltip-pseudo/displayed-top-layer.html`
- `wpt_internal/tooltip-pseudo/displayed-window-edge.html`
- `wpt_internal/tooltip-pseudo/edge-cases.html`
- `wpt_internal/tooltip-pseudo/tooltip-accessibility.html`
- `wpt_internal/tooltip-pseudo/tooltip-cascade.html`
- `wpt_internal/tooltip-pseudo/tooltip-computed-style.html`
- `wpt_internal/tooltip-pseudo/tooltip-images.html`
- `wpt_internal/tooltip-pseudo/tooltip-no-box.html`
- `wpt_internal/tooltip-pseudo/tooltip-parsing.html`
- `wpt_internal/tooltip-pseudo/tooltip-properties.html`
- `wpt_internal/tooltip-pseudo/tooltip-system-colors.html`

</details>

## Memory safety

**Passed**: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on: the patch's own 27 web tests passed, with leak detection. The proposal's tests and Chromium's related tests haven't run under AddressSanitizer with this version yet.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-31 01:10 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).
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

- The page chooses the look of the box, not its place, its text or when it shows.
- It is drawn in the page's own viewport, clipped to its frame, at most 800px wide, so it can't cover browser interface or an embedding page.
- Its content is one text node in a user agent shadow tree; nothing in it runs, takes focus or gets events.
- Script gets no event, animation, hit test, geometry or style change from it, and displaying it starts no fetch, so the page and its servers can't tell when it is displayed.
- The tree changes only outside style recalc and layout: showing and hiding run from timers.
- The controller belongs to the page and refers to elements weakly, apart from the displayed box, which leaves with its document.
- No new IPC.
- getComputedStyle() exposes only the cascaded style.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
