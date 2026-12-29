# Scroll synchronization patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 244/244 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches, with only this feature on. web_tests: 24 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/scroll-sync`.

Ran 2026-12-29 15:50 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

47 tests: 47 passed.

<details markdown="1"><summary>47 passed</summary>

- `scroll-sync/tests/scroll-sync-animation.html`
- `scroll-sync/tests/scroll-sync-axes.html`
- `scroll-sync/tests/scroll-sync-computed.html`
- `scroll-sync/tests/scroll-sync-example-minimap.html`
- `scroll-sync/tests/scroll-sync-examples.html` (5/5 subtests)
- `scroll-sync/tests/scroll-sync-group-position.html`
- `scroll-sync/tests/scroll-sync-groups.html`
- `scroll-sync/tests/scroll-sync-held-user-input.html` (9/9 subtests)
- `scroll-sync/tests/scroll-sync-held.html`
- `scroll-sync/tests/scroll-sync-joining.html`
- `scroll-sync/tests/scroll-sync-layout-changes.html`
- `scroll-sync/tests/scroll-sync-modes.html`
- `scroll-sync/tests/scroll-sync-one-document.html`
- `scroll-sync/tests/scroll-sync-parsing.html`
- `scroll-sync/tests/scroll-sync-scope.html`
- `scroll-sync/tests/scroll-sync-snap-and-anchor.html`
- `scroll-sync/tests/scroll-sync-synchronizing.html`
- `scroll-sync/tests/scroll-sync-triggers.html`
- `scroll-sync/tests/scroll-sync-viewport-body.html`
- `scroll-sync/tests/scroll-sync-viewport-joining.html`
- `scroll-sync/tests/scroll-sync-viewport-quirks.html`
- `scroll-sync/tests/scroll-sync-viewport-writing-mode.html`
- `scroll-sync/tests/scroll-sync-viewport.html`
- `wpt_internal/scroll-sync/edge-cases.html`
- `wpt_internal/scroll-sync/scroll-sync-animation.html`
- `wpt_internal/scroll-sync/scroll-sync-axes.html`
- `wpt_internal/scroll-sync/scroll-sync-computed.html`
- `wpt_internal/scroll-sync/scroll-sync-example-minimap.html`
- `wpt_internal/scroll-sync/scroll-sync-examples.html`
- `wpt_internal/scroll-sync/scroll-sync-group-position.html`
- `wpt_internal/scroll-sync/scroll-sync-groups.html`
- `wpt_internal/scroll-sync/scroll-sync-held-user-input.html`
- `wpt_internal/scroll-sync/scroll-sync-held.html`
- `wpt_internal/scroll-sync/scroll-sync-joining.html`
- `wpt_internal/scroll-sync/scroll-sync-layout-changes.html`
- `wpt_internal/scroll-sync/scroll-sync-modes.html`
- `wpt_internal/scroll-sync/scroll-sync-one-document.html`
- `wpt_internal/scroll-sync/scroll-sync-parsing.html`
- `wpt_internal/scroll-sync/scroll-sync-scope.html`
- `wpt_internal/scroll-sync/scroll-sync-snap-and-anchor.html`
- `wpt_internal/scroll-sync/scroll-sync-synchronizing.html`
- `wpt_internal/scroll-sync/scroll-sync-triggers.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-body.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-joining.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-quirks.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport-writing-mode.html`
- `wpt_internal/scroll-sync/scroll-sync-viewport.html`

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

- Parsing uses the existing css_parsing_utils consumers (idents, dashed idents, comma lists, ConsumeNameScope), no hand-written bounds-sensitive parsing.
- Computed and serialized lists index Vectors with modulo of a non-empty size, and the serializer bails out when list lengths differ.
- No IPC, nothing cross-origin: candidates are only the scrollable areas of the source's own frame.
- Candidates are copied into a `HeapVector<Member<>>` before any scroll and each is re-checked (layout box, synced element, computed style) before use.
- Scrolling a target enqueues scroll events but runs no script synchronously; a static AutoReset guard prevents recursion.
- Float math is clamped; no integer arithmetic on untrusted values.
- Independent review (update to ac5984b): ok.
- Scroll Synchronization only scrolls scroll containers in the same document, tree scope and sync scope as the box that scrolled; it runs no script, can't reach across frames or origins, and a global synchronizing flag stops recursion.
- The review found no memory-safety problem, limited the joining step to once per rendering update so a page can't hang the renderer in the lifecycle loop, and made pages that don't use scroll-sync skip it entirely.
- The worst a hostile page can do is slow its own frames, for example with very many scrollers in one group.
- Independent review (wheel scrolling): no memory-safety problem found.
- The nodes registered for wheel events are held weakly, and the event handler registry drops nodes that die; the wheel handler runs no script and re-reads the layout after listeners ran.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
