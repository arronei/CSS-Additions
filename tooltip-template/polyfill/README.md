# Tooltip templates polyfill

A working JavaScript implementation of [Tooltip templates](../spec/index.bs). The code is in the
[`::tooltip` polyfill](../../tooltip-pseudo/polyfill/), [tooltip.js](../../tooltip-pseudo/polyfill/tooltip.js), which
implements both specs. This folder has the template feature's demo and tests. It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [demo.html](demo.html) | The Polyfill demo: a bubble with an arrow, a keyboard shortcut per element from a custom property, a header with a color per element, and a missing template. The [native demo](../demo/) checks a browser's own implementation, with no polyfill. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |
| [expected-failures.json](expected-failures.json) | The conformance subtests in [tests/](../tests/) that the polyfill can't pass, for `node tools/run-tests.mjs --polyfill tooltip-template`. |

## Use it

```html
<script src="../../tooltip-pseudo/polyfill/tooltip.js"></script>
<template id="bubble">
  <style>
    .bubble { background: #1d1d1f; color: white; padding: .35em .7em; border-radius: .4em; }
  </style>
  <div class="bubble"><slot></slot></div>
</template>
<style>
  ::tooltip { tooltip-template: #bubble; background: none; box-shadow: none; padding: 0; }
</style>
```

The polyfill turns `tooltip-template` into a custom property that isn't inherited. When a tooltip shows, it looks up
the template, copies it into a closed shadow root on the tooltip box, and the title text goes in the first slot. The
copy is made inert first: elements that run code, embed, or take input are removed, and so are event handler
attributes, `tabindex`, `contenteditable`, `autofocus`, `popover`, `draggable`, link targets, and `@import`. A `:host`
rule in the template keeps only the tooltip properties. A missing id, or one that isn't a `<template>`, gives the
ordinary tooltip.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom tooltip-template/polyfill/test.html | grep -E "PASS|FAIL"
```

All 12 tests pass in Chrome 158.

## Spec-to-code map

| Spec section | Code, in tooltip.js |
| --- | --- |
| The `tooltip-template` property | `rewrite`, the `@property --tooltip-template` rule |
| Finding the template; Making the tree | `buildTree` |
| The tooltip text and the slot | `box.textContent`, slotted into the tree |
| Style and encapsulation | The closed shadow root, `defaults`, the `:host` restriction in `buildTree` |
| Inertness and accessibility; Elements a template can contain | `ALLOWED`, `buildTree`, the host's `aria-hidden` |
| A template always shows the text | `buildTree`: a template with no slot isn't used |

## Where the polyfill differs from the spec

1. **Finding the template.** The id is looked up in the document, not in the tree of the style sheet that declared
   `tooltip-template`.
2. **White space.** Every slot without a name gets `white-space: pre-line`, not only the tooltip slot, which is the
   first of them.
3. **The tree is rebuilt** each time a tooltip shows, so a change to the template applies from the next tooltip.
4. **Custom elements** in a template are upgraded if they are defined, and their scripts can run. The spec's inert
   tree doesn't run them.
5. **Hidden slots and fetches.** A template whose slot is hidden with `display: none` is still used, and a template's
   images load when the tooltip first shows. The spec refuses the first and fetches early for the second. (Polyfill
   gap: a script could check the slot's style in a hidden copy of the tree, and fetch a template's images for the
   rendered elements whose tooltips use it.)
6. The limits of the [`::tooltip` polyfill](../../tooltip-pseudo/polyfill/README.md) apply too.
7. **`tooltip-template` isn't in CSSOM** (polyfill gap). It is the `::tooltip` polyfill's difference 9 for this
   property: the browser drops the declaration, and the polyfill rewrites only the text of style sheets, so
   `CSS.supports('tooltip-template', …)` is false, `el.style` drops the property, and `getComputedStyle(element,
   '::tooltip')` returns an empty declaration, without the property, the box's `white-space`, or a `:host` rule's
   declarations. A script could wrap those APIs (the reference model in
   [tests/REQUIREMENTS.md](../tests/REQUIREMENTS.md#mutation-check) does), so this isn't a limit of script.
8. **URL attributes** (polyfill bug). Only an `a` element's `href` is removed, so other attributes whose value is a URL
   keep their effect when the tooltip shows: a `td`'s or `table`'s `background` and an SVG `feImage`'s `href` are
   fetched then, and an SVG `use` can name another document. The spec gives them no effect, except `src` and `srcset`
   on `img` and `source` and a same-tree fragment reference on an SVG element.
9. **The element list ignores namespaces** (polyfill bug). An element is kept when its local name is on the list,
   whatever its namespace. So an HTML element with the name of a listed SVG element (`title`, `text`, `g`) is kept,
   and so is an element in another namespace with the name of a listed HTML element (an SVG `div`). The spec takes
   each name from HTML or from SVG and removes everything else.

The conformance tests in [tests/](../tests/) also run against the polyfill: `node tools/run-tests.mjs --polyfill
tooltip-template`. 19 of their 108 subtests pass, all of them no-regression guards (values that must stay invalid); the
other 89 are in [expected-failures.json](expected-failures.json). 81 fail at difference 7, since they read the
property, the tooltip's style, or whether a template is used through CSSOM; 8 of tooltip-template-resources.html fail
first at difference 5, because a template's image isn't fetched until a tooltip shows, and all 13 subtests of that file
would fail for it. [tests/REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-expected-failures)
lists them. "Polyfill gap" means a script could do it and this one doesn't; "limit of script" that no script can;
"polyfill bug" that it does something wrong. Differences 1 to 4, 6, 8, and 9 aren't reached by the conformance tests,
because the subtests that would show them fail first at difference 7 (two subtests of tooltip-template-slot.html
would show difference 9), or check a displayed tooltip, which only the manual test and the native demo can.

## Notes for browser engines

- The tooltip tree is a user-agent shadow tree with one slot: the inertness rules are the ones a user-agent shadow
  root already has, plus removing what can run or embed.
