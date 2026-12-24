# CSS Line Count Queries

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, and its names and details will change. A query about layout that can change the
layout has always been where such ideas stop. This one has an answer, and what it costs needs an implementer's view.
It lives here so the idea has a definition to react to.

---

Designs often depend on whether text wrapped: a "Show more" button only when something is cut off, or a smaller font for a long headline. Pages
count lines in script. This proposal adds a container query for the number of lines:

```css
.description { container-type: line-count; }
.description p { line-clamp: 3; }
.description button { display: none; }

@container line-count(lines > 3) {
  .description button { display: block; }
}
```

- **It counts what the lines would be without the query's own styles,** the base line count. A headline that gets smaller at three lines may
  then fit on two, and still matches, so there is no loop and no flicker.
- **The rules can set anything,** including `font-size` and `display`.
- **Lines that aren't shown count,** so `lines > 3` with `line-clamp: 3` means "something is cut off".
- **It counts lines of text in blocks.** Floats, inline blocks, and flex, grid, and table contents don't count.
- **The container gets inline-size containment,** as with `container-type: inline-size`, and styles its descendants, not itself.
- **Related work:** [csswg-drafts#13898](https://github.com/w3c/csswg-drafts/issues/13898) describes the flicker of scroll-state queries that change
  what they measure, which the base line count avoids.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A polyfill, [line-count-queries.js](polyfill/line-count-queries.js); the [Polyfill demo](polyfill/demo.html), with "Show more" buttons, a headline that gets smaller, and a message to type; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/line-count-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=line-count-queries), and the [patch file](patch/line-count-queries.patch). |

## Polyfill

```html
<script src="line-count-queries.js"></script>
```

The polyfill rewrites `@container line-count(lines > 3)` to a style query for a custom property. For each container, it first unsets that property, so
that no line-count query matches, counts the lines from the rectangles of the text, and then sets it. It does this before the next frame is
painted, when the page or a container's size changes.

The polyfill does nothing in a browser that supports the feature. To run its own tests, from the repository's root:

```sh
node tools/run-polyfill-tests.mjs line-count-queries
```

All 7 tests pass in Chrome 159.

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill
line-count-queries`. 169 of their 225 subtests pass. The other 56 are in
[expected-failures.json](polyfill/expected-failures.json), and
[tests/REQUIREMENTS.md](tests/REQUIREMENTS.md#polyfill-expected-failures) says why each one fails.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`line-count-queries/polyfill/demo.html` (the Polyfill demo) or `line-count-queries/demo/` (the Native demo, no polyfill, for
a browser that implements the feature).

Differences from the spec. None is a limit of script: a "gap" isn't done, and a "bug" is wrong.

1. It needs a browser with range syntax in style queries, such as Chrome 142 or later.
2. Gap: text in `::before` and `::after` isn't counted, unless it's on a line with other text. Neither is text in shadow trees, or a line
   that holds only an empty box.
3. Gap: a transition or animation that a query's rule starts can affect the count while it runs, or start over. An animation that script
   moves doesn't make it count again. A transition in the base styles can run when the lines are counted.
4. `line-clamp` itself isn't polyfilled. Use the `-webkit-line-clamp` form in browsers without it, as the demo does.
5. Gap: properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `getComputedStyle()`,
   `CSS.supports()`, `@supports`, shadow trees, `@import`ed sheets, and constructed style sheets don't work.
6. Gap: the answer comes at the next frame, not in the same layout, so script that reads a style right after a change gets the old one, and a
   change made late in a frame can show the base styles for that frame.
7. Bug: a query that should be unknown is false, so its negation matches: `not line-count(lines > 1)` in a flex container, and in the base
   styles, where the rules of a negated query then affect the count.
8. Bug: `line-count(lines > 1.5)` is accepted.
9. Bug: a line-count container also answers size queries, and a size container inside it passes on its answer, because the polyfill makes it
   an `inline-size` container.
10. Bug: in a container that is broken over columns, most lines after the first column aren't counted.
11. Bug: a container is counted before the ones inside it, whose answers are then still missing or those of the update before.
12. Bug: lines with no height, text scaled to nothing, and `display: table-cell` with no table around it are counted wrong.
13. Gap: there is no nesting limit, so a container with four or more line-count containers around it still gets an answer.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
