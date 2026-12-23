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
| [polyfill/](polyfill/) | A polyfill, [line-count-queries.js](polyfill/line-count-queries.js); the [Polyfill demo](polyfill/demo.html), with "Show more" buttons, a headline that gets smaller, and a message to type; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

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
line-count-queries`. 33 of their 36 subtests pass. The other 3 are in
[expected-failures.json](polyfill/expected-failures.json), all of them in the parsing test, which needs the real
feature.

Limits:

- It needs a browser with range syntax in style queries, such as Chrome 142 or later.
- Text in `::before` and `::after` isn't counted, unless it's on a line with other text.
- A transition that is started by a query's rule can affect the count while it runs.
- `line-clamp` itself isn't polyfilled. Use the `-webkit-line-clamp` form in browsers without it, as the demo does.
- Properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `CSS.supports()`, shadow trees, `@import`ed
  sheets, and constructed style sheets don't work.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
