# Tooltip templates polyfill

A working JavaScript implementation of [Tooltip templates](../spec/index.bs). The code is in the
[`::tooltip` polyfill](../../tooltip-pseudo/polyfill/), [tooltip.js](../../tooltip-pseudo/polyfill/tooltip.js), which
implements both specs. This folder has the template feature's demo and tests. It exists to show that the spec's
behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [demo.html](demo.html) | A bubble with an arrow, a keyboard shortcut per element from a custom property, a header with a color per element, and a missing template. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |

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
   images load when the tooltip first shows. The spec refuses the first and fetches early for the second.
6. The limits of the [`::tooltip` polyfill](../../tooltip-pseudo/polyfill/README.md) apply too.

## Notes for browser engines

- The tooltip tree is a user-agent shadow tree with one slot: the inertness rules are the ones a user-agent shadow
  root already has, plus removing what can run or embed.
