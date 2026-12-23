# CSS Fit Priority

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, and its names and details will change. Hiding controls that don't fit is a decision
about content as much as about layout, and a page can get it wrong by leaving no other way to reach them. It lives
here so the idea has a definition to react to.

---

A toolbar has more buttons than a narrow window can hold. CSS can shrink them, wrap them, or let them overflow, but it can't
leave out the least important one and show a "More" button instead. So pages measure every item in script. This proposal
lets the style sheet say which items to give up first:

```css
.toolbar { display: flex; overflow-items: hide; container-type: fit-state; }
.save    { fit-priority: always; }
.share   { fit-priority: 2; }
.print   { fit-priority: 1; }
.more    { fit-priority: when-hidden; }

@container fit-state(hidden-items >= 1) { #menu .print { display: block; } }
```

- **Numbers rank the items.** The lowest goes first, and items with the same number go from the end. `always` never goes.
- **`when-hidden` is the "More" button.** It shows only when something else is hidden, and its own width is part of the same
  calculation, so there is no loop and no flicker.
- **Items shrink before they're hidden.** Use `flex-shrink: 0` for items that should go at full size.
- **A query counts what is hidden,** `fit-state(hidden-items >= 2)`, so a menu can list exactly those.
- **A hidden item is hidden for everyone,** including keyboards and screen readers, and one with focus in it is kept until the
  focus leaves. The page has to offer another way to reach what is hidden.
- **Single-line flex containers only,** for now.
- **Related work:** [csswg-drafts#4199](https://github.com/w3c/csswg-drafts/issues/4199) asked for `flex-shrink: hide`, and
  [csswg-drafts#4519](https://github.com/w3c/csswg-drafts/issues/4519) described the navigation bar that overflows into a menu.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A polyfill, [fit-priority.js](polyfill/fit-priority.js); the [Polyfill demo](polyfill/demo.html), with a toolbar and its menu, a navigation bar, and a search field that shrinks first; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

## Polyfill

```html
<script src="fit-priority.js"></script>
```

Browsers drop the two properties as unknown, so the polyfill renames them, in the page's `<style>` elements, same-origin or CORS
`<link>` style sheets, and `style` attributes, to custom properties that are registered as not inherited. When the page or a
container's size changes, it shows every item, lets the browser flex them, and hides items by the spec's algorithm until the rest
fit. `@container fit-state(…)` becomes a style query for a custom property that holds the number of hidden items.

The polyfill does nothing in a browser that supports the feature. To run its own tests, from the repository's root:

```sh
node tools/run-polyfill-tests.mjs fit-priority
```

All 8 tests pass in Chrome 159.

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill fit-priority`. 39
of their 54 subtests pass. The other 15 are in [expected-failures.json](polyfill/expected-failures.json): 13 are in
the parsing test, which needs the real feature, and the other two are among the limits below.

Limits:

- Hidden items get `display: none`, so their computed `display` changes and their animations restart.
- A container whose own width comes from its items gets narrower when one is hidden, instead of keeping the width it had. Give it a
  width, or let it grow.
- The query needs a browser with range syntax in style queries, such as Chrome 142 or later.
- Properties and rules are only read from style sheets and `style` attributes in the page. `el.style`, `CSS.supports()`, shadow trees, `@import`ed
  sheets, and constructed style sheets don't work.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
