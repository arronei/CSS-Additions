# CSS Connectors patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Not passed**: 347/348 proposal tests on Chromium dc3b9634bb, in a one-off build with other patches and all their features on. web_tests: 25 tests ran as expected, 1 didn't: New failures: wpt_internal/connectors/connector-placement.html

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/connectors`.

Ran 2026-12-26 05:48 UTC on Chromium [`dc3b9634bb`](https://chromium.googlesource.com/chromium/src/+/dc3b9634bb4664b52211370ae928274251ffc280).

26 tests: 24 passed, 2 failed.

### Didn't pass or didn't run

- `connectors/tests/connector-placement.html`: **failed** (19/20 subtests). Subtests failed in Chrome.
  <details><summary>Log excerpt</summary>

  <pre>FAIL  an anchor in another scroll container that is already scrolled
  assert_true: “it follows scrolling … in the same way, and to the same extent, as a box positioned with anchor()” (#ends): the start: expected (98, 87), got (98, 127) expected true got false</pre>

  </details>
- `wpt_internal/connectors/connector-placement.html`: **failed** (FAIL). Failed.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  [FAIL] an anchor in another scroll container that is already scrolled
    assert_true: “it follows scrolling … in the same way, and to the same extent, as a box positioned with anchor()” (#ends): the start: expected (98, 68), got (98, 108) expected true got false</pre>

  </details>

<details markdown="1"><summary>24 passed</summary>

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
- `connectors/tests/connector-routes.html` (10/10 subtests)
- `connectors/tests/connector-sides.html` (47/47 subtests)
- `connectors/tests/connector-values.html` (50/50 subtests)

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

- The parser uses the existing token-stream helpers (dashed idents, identifiers, non-negative lengths) inside a RestoringBlockGuard, with no index arithmetic on untrusted input.
- The paths are GC objects (Member in LayoutBoxRareData, traced), holding only geometry; nothing keeps raw pointers to layout objects or elements.
- Geometry is float math on layout rects, clamped lengths and fixed-size std::array storage; division only by non-zero vector components or lengths.
- No script runs during style or layout, no new IPC, nothing cross-origin: the path only depends on where two elements of the same document are, which anchor positioning and script can already find out, and names stay tree-scoped through the existing anchor lookup.
- Independent review: ok after fixes (two compile errors, a style copy made during paint, and an unbounded float-to-int conversion now saturating).
- connector() only reads layout geometry the anchor-positioning code already exposes, through the same AnchorMap and anchor-scope rules as anchor(), so it reveals nothing new across tree scopes or origins.
- All new GC references are traced.

Config: [known failures on this PC](https://github.com/arronei/project-incubator/blob/main/config/known-failures.txt) · [how the checks work](https://github.com/arronei/project-incubator#quality-gates)
