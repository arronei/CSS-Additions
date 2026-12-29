# CSS Connectors patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 348/348 proposal tests on Chromium 82d80ef58c, in a one-off build with other patches and all their features on. web_tests: 26 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/connectors`.

Ran 2026-12-26 20:00 UTC on Chromium [`82d80ef58c`](https://chromium.googlesource.com/chromium/src/+/82d80ef58c5649e3c0adce480df0e1e476d55c7e).

51 tests: 51 passed.

<details markdown="1"><summary>51 passed</summary>

- `connectors/tests/connector-animation.html` (15/15 subtests)
- `connectors/tests/connector-background.html` (1/1 subtests)
- `connectors/tests/connector-border-shape.html` (1/1 subtests)
- `connectors/tests/connector-changes.html` (18/18 subtests)
- `connectors/tests/connector-clip-path.html` (9/9 subtests)
- `connectors/tests/connector-computed.html` (18/18 subtests)
- `connectors/tests/connector-curve.html` (16/16 subtests)
- `connectors/tests/connector-elbow.html` (36/36 subtests)
- `connectors/tests/connector-ends.html` (12/12 subtests)
- `connectors/tests/connector-names.html` (28/28 subtests)
- `connectors/tests/connector-offset.html` (12/12 subtests)
- `connectors/tests/connector-paint-box.html` (1/1 subtests)
- `connectors/tests/connector-paint-changes.html` (1/1 subtests)
- `connectors/tests/connector-paint-clip.html` (1/1 subtests)
- `connectors/tests/connector-paint-contents.html` (1/1 subtests)
- `connectors/tests/connector-paint-dashes.html` (1/1 subtests)
- `connectors/tests/connector-paint-nothing.html` (1/1 subtests)
- `connectors/tests/connector-paint-routes.html` (1/1 subtests)
- `connectors/tests/connector-paint-sides.html` (1/1 subtests)
- `connectors/tests/connector-paint-transform.html` (1/1 subtests)
- `connectors/tests/connector-parsing.html` (46/46 subtests)
- `connectors/tests/connector-placement.html` (20/20 subtests)
- `connectors/tests/connector-routes.html` (10/10 subtests)
- `connectors/tests/connector-sides.html` (47/47 subtests)
- `connectors/tests/connector-values.html` (50/50 subtests)
- `wpt_internal/connectors/connector-animation.html`
- `wpt_internal/connectors/connector-background.html`
- `wpt_internal/connectors/connector-border-shape.html`
- `wpt_internal/connectors/connector-changes.html`
- `wpt_internal/connectors/connector-clip-path.html`
- `wpt_internal/connectors/connector-computed.html`
- `wpt_internal/connectors/connector-curve.html`
- `wpt_internal/connectors/connector-elbow.html`
- `wpt_internal/connectors/connector-ends.html`
- `wpt_internal/connectors/connector-names.html`
- `wpt_internal/connectors/connector-offset.html`
- `wpt_internal/connectors/connector-paint-box.html`
- `wpt_internal/connectors/connector-paint-changes.html`
- `wpt_internal/connectors/connector-paint-clip.html`
- `wpt_internal/connectors/connector-paint-contents.html`
- `wpt_internal/connectors/connector-paint-dashes.html`
- `wpt_internal/connectors/connector-paint-nothing.html`
- `wpt_internal/connectors/connector-paint-routes.html`
- `wpt_internal/connectors/connector-paint-sides.html`
- `wpt_internal/connectors/connector-paint-transform.html`
- `wpt_internal/connectors/connector-parsing.html`
- `wpt_internal/connectors/connector-placement.html`
- `wpt_internal/connectors/connector-routes.html`
- `wpt_internal/connectors/connector-sides.html`
- `wpt_internal/connectors/connector-values.html`
- `wpt_internal/connectors/edge-cases.html`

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

- The parser uses the existing token-stream helpers (dashed idents, identifiers, non-negative lengths) inside a RestoringBlockGuard, with no index arithmetic on untrusted input.
- The paths are GC objects (Member in LayoutBoxRareData, traced), holding only geometry; nothing keeps raw pointers to layout objects or elements.
- Geometry is float math on layout rects, clamped lengths and fixed-size std::array storage; division only by non-zero vector components or lengths.
- No script runs during style or layout, no new IPC, nothing cross-origin: the path only depends on where two elements of the same document are, which anchor positioning and script can already find out, and names stay tree-scoped through the existing anchor lookup.
- Independent review: ok after fixes (two compile errors, a style copy made during paint, and an unbounded float-to-int conversion now saturating).
- connector() only reads layout geometry the anchor-positioning code already exposes, through the same AnchorMap and anchor-scope rules as anchor(), so it reveals nothing new across tree scopes or origins.
- All new GC references are traced.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
