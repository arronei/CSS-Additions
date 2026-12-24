# CSS Connectors: tests

Conformance tests for the [CSS Connectors spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs connectors`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is manual, the
  mutation check, and the spec's ambiguities.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: values that must stay invalid. If another one does, that
  subtest is broken: `node tools/run-tests.mjs --baseline connectors`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 107 of the 339 subtests fail, as [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists.
  [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-expected-failures) labels each one a polyfill gap or a polyfill bug.

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Script checks where the paths are; what is drawn is checked by eye. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's Chrome, through the polyfill. It doesn't check a native implementation. |

| Test | What it checks |
| --- | --- |
| [connector-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-parsing.html) | The arguments that `connector()` accepts in each property. |
| [connector-values.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-values.html) | The rest of the grammar: every side, parts in any order, case, reference boxes, `CSS.supports()`, and what stays invalid. |
| [connector-computed.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-computed.html) | Computed values: absolute lengths, nothing added, `var()`, and `inherit`. |
| [connector-ends.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-ends.html) | Where the path starts and ends: automatic and named sides, centers, gaps, a missing anchor, and an anchor that moves. |
| [connector-sides.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-sides.html) | More of the same: ties, overlaps, and boxes that touch; sides between two pixels; logical sides in every writing mode; centers; gaps that leave nothing. |
| [connector-routes.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-routes.html) | Points along straight, curved, and elbow routes, for each way that the sides can face. |
| [connector-elbow.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-elbow.html) | Whole elbow paths: each case of the algorithm in several directions, the reach, gaps, centers, and rounded corners. |
| [connector-curve.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-curve.html) | Whole curves and straight lines: the reach, gaps, centers, and what `round` doesn't do. |
| [connector-names.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-names.html) | Which elements the names find: order, containing blocks, `anchor-scope`, shadow trees, the top layer, and skipped contents. Otherwise the path is empty. |
| [connector-placement.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-placement.html) | The path is where the anchors are: any box, reference box, or containing block, scrolling, transforms, zoom, and anchors broken over columns. |
| [connector-offset.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-offset.html) | `offset-path`: distances, `offset-rotate`, `offset-anchor`, the shorthand, an animated dot, and pseudo-elements. |
| [connector-clip-path.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-clip-path.html) | Which part `clip-path` leaves, by hit testing. |
| [connector-animation.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-animation.html) | Interpolation of the lengths, discrete changes otherwise, and an animated anchor. |
| [connector-changes.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-changes.html) | Anchors that move, grow, appear, and go away, in the same frame, and no effect on layout. |
| [connector-manual.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-manual.html) | By hand: dragging, scrolling, and motion. Each step's buttons are disabled if a box isn't put on a `connector()`. |

These are reftests, which compare a picture with one made of ordinary boxes and SVG:

| Reftest | What it checks |
| --- | --- |
| [connector-border-shape.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-border-shape.html) | `border-shape` strokes the open path, and an empty one draws nothing. |
| [connector-background.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-background.html) | The path encloses no background. |
| [connector-paint-routes.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-routes.html) | Each route is stroked with the border's width and color. |
| [connector-paint-box.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-box.html) | The line doesn't depend on the box, and is drawn outside it, but not outside an ancestor that clips. |
| [connector-paint-sides.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-sides.html) | The width of the line, if the borders differ. |
| [connector-paint-dashes.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-dashes.html) | `dashed` and `dotted` lines have marks and gaps, of any length. |
| [connector-paint-contents.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-contents.html) | Contents and shadows aren't clipped or shaped, and the background isn't painted. |
| [connector-paint-nothing.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-nothing.html) | When nothing is drawn: no anchor, not absolutely positioned, no border. |
| [connector-paint-transform.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-transform.html) | A chart that is rotated or scaled. |
| [connector-paint-changes.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-changes.html) | A line is drawn again after a change, and the old one is gone. |
| [connector-paint-clip.html](https://github.com/arronei/CSS-Additions/blob/main/connectors/tests/connector-paint-clip.html) | `clip-path` with each route, and with an empty path. |

`support/helpers.js` and `support/chart.js` have the helpers these share.
