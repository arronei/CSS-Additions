# CSS Event State patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 264/264 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 13/13 of the patch's own web test files pass.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/event-state`.

Ran 2026-12-25 23:54 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

12 tests: 12 passed.

<details markdown="1"><summary>12 passed</summary>

- `event-state/tests/event-fire-actions.html` (14/14 subtests)
- `event-state/tests/event-fire-descendants.html` (26/26 subtests)
- `event-state/tests/event-fire-dispatch.html` (24/24 subtests)
- `event-state/tests/event-fire-documents.html` (5/5 subtests)
- `event-state/tests/event-fire-escaped-names.html` (6/6 subtests)
- `event-state/tests/event-fire-events.html` (11/11 subtests)
- `event-state/tests/event-fire-input.html` (18/18 subtests)
- `event-state/tests/event-fire-limits.html` (26/26 subtests)
- `event-state/tests/event-fire-path.html` (34/34 subtests)
- `event-state/tests/event-fire-processing.html` (13/13 subtests)
- `event-state/tests/event-fire-values.html` (20/20 subtests)
- `event-state/tests/event-state-parsing.html` (67/67 subtests)

</details>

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

**Passed**

The patch writer's review against Chromium's security guidelines.

- Untrusted input is CSS text, parsed with the token stream (no raw buffers): names must start with lowercase data-, are checked for whitespace, NUL, /, = and >, and are checked again for the data- prefix before the DOM is changed, so a style sheet can't reach sandbox, disabled, on* or any attribute with an effect of its own.
- Item values are read with DynamicTo and their length checked, so an unexpected CSSValue shape is skipped, not cast.
- Attributes are set with Element::setAttribute(QualifiedName) with no namespace and an empty value, or removed; names can hold characters such as quotation marks and &lt; (the spec and tests ask for it), which the HTML serializer writes in an attribute name as it would for one set through the DOM.
- Collected elements are held in a HeapVector of Member on the stack for one dispatch, and are rechecked for being connected after the listeners, so there are no dangling pointers.
- No script runs during style or layout: style is brought up to date (as getComputedStyle() does) inside event dispatch, only when script isn't forbidden and the lifecycle allows DOM changes; the DOM changes are made after the listeners, and custom element callbacks and mutation records are queued as for any DOM change.
- No IPC, nothing cross-origin: an event's path doesn't leave its document, and a document that isn't fully active is skipped.
- No arithmetic on sizes.
- Privacy: keys that type text aren't in the grammar, as the spec requires.
- The per-document mark is a Document supplement set on the main thread only (the parser checks IsMainThread() and a Document context); it holds no data and only lets later events collect.
- Independent review: ok.
- The properties let a style sheet add or remove empty-valued data-* attributes on elements in an event's path, after the listeners and only if the event wasn't canceled, so CSS injection or a compromised third-party style sheet gets a narrow DOM-write primitive that page script may act on.
- Names are limited to data-* (checked again before the change), values are always empty, and nothing runs script synchronously.
- The review made collection skip any lifecycle or intersection phase and user-agent shadow trees (so author rules can't write data-* on UA internals).
- Elements are held as traced Members for one dispatch and checked for being connected before each change.
- Rules that match only because a link was visited can't carry event-attribute or event-fire: Blink's cascade link filter drops properties without a visited counterpart, and two tests check it.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
