# Tooltip templates patch: test results

**The proposal was archived on December 31, 2026**, so this patch is no longer built, tested or updated. What this page says is the last state that was recorded. [Why it was archived](../)

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 108/108 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 20 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/tooltip-template`.

Ran 2026-12-31 00:05 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

29 tests: 28 passed, 1 skipped.

### Didn't pass or didn't run

- `wpt_internal/tooltip-template/tooltip-template-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>28 passed</summary>

- `tooltip-template/tests/tooltip-template-accessibility.html` (2/2 subtests)
- `tooltip-template/tests/tooltip-template-host.html` (9/9 subtests)
- `tooltip-template/tests/tooltip-template-inert.html` (4/4 subtests)
- `tooltip-template/tests/tooltip-template-parsing.html` (43/43 subtests)
- `tooltip-template/tests/tooltip-template-resolving.html` (10/10 subtests)
- `tooltip-template/tests/tooltip-template-resources.html` (13/13 subtests)
- `tooltip-template/tests/tooltip-template-slot.html` (19/19 subtests)
- `tooltip-template/tests/tooltip-template-white-space.html` (8/8 subtests)
- `wpt_internal/tooltip-template/displayed-encapsulation.html`
- `wpt_internal/tooltip-template/displayed-host-rules.html`
- `wpt_internal/tooltip-template/displayed-images.html`
- `wpt_internal/tooltip-template/displayed-line-feed.html`
- `wpt_internal/tooltip-template/displayed-no-fetch.html`
- `wpt_internal/tooltip-template/displayed-no-slot.html`
- `wpt_internal/tooltip-template/displayed-overflow.html`
- `wpt_internal/tooltip-template/displayed-slot-hidden-later.html`
- `wpt_internal/tooltip-template/displayed-template-changes.html`
- `wpt_internal/tooltip-template/displayed-title-changes.html`
- `wpt_internal/tooltip-template/displayed-tree.html`
- `wpt_internal/tooltip-template/edge-cases.html`
- `wpt_internal/tooltip-template/tooltip-template-accessibility.html`
- `wpt_internal/tooltip-template/tooltip-template-host.html`
- `wpt_internal/tooltip-template/tooltip-template-inert.html`
- `wpt_internal/tooltip-template/tooltip-template-parsing.html`
- `wpt_internal/tooltip-template/tooltip-template-resolving.html`
- `wpt_internal/tooltip-template/tooltip-template-resources.html`
- `wpt_internal/tooltip-template/tooltip-template-slot.html`
- `wpt_internal/tooltip-template/tooltip-template-white-space.html`

</details>

## Memory safety

**Passed**: No crashes, no memory errors, and no leaks under AddressSanitizer, in a one-off build with other patches and all their features on: the patch's own 20 web tests passed, with leak detection. The proposal's tests and Chromium's related tests haven't run under AddressSanitizer with this version yet.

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

- The template's contents are copied into a closed shadow root that is never connected.
- Only the spec's list of elements is copied, made raw, so no custom element is upgraded and no script element exists.
- Event handler attributes, URL attributes other than src and srcset on img and source, and external references in SVG attributes are left out.
- Inline style sheets go through the page's CSP (nonce or hash), and style attributes through the usual check; image and font fetches go through the document's fetcher.
- No nodes are made during style recalc.
- Observers refer to the document's data weakly, so an adopted template or shadow root doesn't keep the old document alive.
- A displayed tooltip gets a copy of that tree in the user agent shadow tree of its box, which is inert; the page's rules, selectors and hit tests don't reach it.
- The copy starts no fetch: images that aren't loaded are left out.
- No IPC.

## Changes to tests

After a test failed, these tests were changed instead of the code. Each says why, and quotes the spec where the old test disagreed with it.

- `fast/css/getComputedStyle/computed-style-listing.html and computed-style-without-renderer-listing.html`: One new line in the expected text of each: `tooltip-template: none`.
  - Why: These Chromium tests list every CSS property that getComputedStyle() returns, and the patch adds one.
  - Spec: #property: "Initial: none", "Computed value: as specified"

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
