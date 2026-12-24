# CSS Line Count Queries: tests

Conformance tests for the [CSS Line Count Queries spec](../spec/), for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

They use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, or with `node tools/run-tests.mjs line-count-queries`, not from this site.
[Running the tests](../../#tests) says how. Select a test to read it.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is manual or
  untestable, the mutation check, and the spec's ambiguities.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature. If another one does, that subtest is
  broken: `node tools/run-tests.mjs --baseline line-count-queries`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 56 of the 225 subtests fail, as [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists.
  [REQUIREMENTS.md](REQUIREMENTS.md#polyfill-expected-failures) labels each one a polyfill gap or a polyfill bug. None is a limit of script. Three need a
  browser with unprefixed `line-clamp`.

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. A banner says whether the browser supports the feature. Each behavior script can see has a check, and flicker is checked by eye. |
| [Polyfill demo](../polyfill/demo.html) | The idea in today's Chrome, through the polyfill. It doesn't check a native implementation. |

| Test | What it checks |
| --- | --- |
| [line-count-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-parsing.html) | `container-type: line-count`, alone and with other types, in the `container` shorthand and `@supports`; and `line-count()` in `@container`, serialized. |
| [line-count-containment.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-containment.html) | What the value establishes: inline-size and style containment, an independent formatting context, and a container for line-count queries only. |
| [line-count-query.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-query.html) | Every form of the query, conditions with other queries, unknown ones, which container is asked, and containers that aren't block containers. |
| [line-count-counting.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-counting.html) | Which lines count: nested blocks, floats, inline blocks, flex and grid containers, clipped and clamped lines, and vertical text. |
| [line-count-boxes.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-boxes.html) | More on which boxes' lines count: phantom line boxes, blocks in inline boxes, tables, frames, shadow trees, and generated content. |
| [line-count-lines.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-lines.html) | Lines that are clipped, clamped, hidden, or of any height, in every writing mode, and with `text-wrap`. |
| [line-count-fragments.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-fragments.html) | A container that is broken over columns. |
| [line-count-base.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-base.html) | The base line count: styles that add or remove lines don't change the answer. Also negation, nested containers, and changes to the page. |
| [line-count-base-queries.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-base-queries.html) | The base styles with several queries, negated ones, other kinds of query, nested containers and their limit; what rules can set; and the final inline size. |
| [line-count-animations.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-animations.html) | Transitions and animations, in a query's rules and in the base styles, and listening for a change. |
| [line-count-changes.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-changes.html) | The answer comes in the same layout as a change, and doesn't depend on what the page was before. |
| [line-count-manual.html](https://github.com/arronei/CSS-Additions/blob/main/line-count-queries/tests/line-count-manual.html) | By hand: no flicker while typing, printed pages, and the user's text size. Each step's buttons are disabled if its query isn't answered. |

`support/helpers.js` has the helpers these share.
