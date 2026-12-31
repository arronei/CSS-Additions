# Tooltip templates

**Archived on December 31, 2026.** Tooltips should use the standard [`popover=hint`](https://html.spec.whatwg.org/multipage/popover.html), opened with [`interestfor`](https://open-ui.org/components/interest-invokers.explainer/), instead. Nothing here is updated anymore, and its patch is no longer built or tested. The [last version](https://github.com/arronei/CSS-Additions/tree/aaf0279988b23275467ef0d5b8b7a8e3ca3b99ff/tooltip-template) is from commit `aaf0279988`. [Other archived proposals](../archive/)

## Disclaimer

This proposal is an early draft, and it isn't in any Working Group issue. It builds on the
[`::tooltip` pseudo-element](../tooltip-pseudo/), and depends on how that proposal turns out. In particular,
[csswg-drafts #14763](https://github.com/w3c/csswg-drafts/issues/14763) asks whether `::tooltip` should be built on
interest invokers, which would change the model this proposal assumes. The spec lists that as an open issue.

---

`::tooltip` styles the box that holds a tooltip's text. It can't build anything *around* the text: an arrow, an icon,
a header, a keyboard shortcut. This proposal adds a `tooltip-template` property whose value is the id of a `<template>`. The
browser copies the template into the tooltip and puts the tooltip's text in the template's `<slot>`.

```html
<template id="bubble">
  <style>
    .bubble { position: relative; background: #1d1d1f; color: white;
              padding: .35em .7em; border-radius: .4em; }
    .bubble::after { content: ""; position: absolute; inset-block-end: -.3em; inset-inline-start: 1em;
                     inline-size: .6em; block-size: .6em; background: inherit; rotate: 45deg; }
  </style>
  <div class="bubble"><slot></slot></div>
</template>

<style>
  ::tooltip { tooltip-template: #bubble; background: none; box-shadow: none; padding: 0; }
</style>

<button title="Save the document">💾</button>
```

- **The text is still the `title`.** A template can't change what a tooltip says, and it adds nothing to the
  accessibility tree. Whatever it shows that isn't in the `title` is invisible to a screen reader, and the spec tells
  authors so.
- **Host and slot.** The template goes *inside* the `::tooltip` box, which stays the one box the browser positions,
  clips to the window, delays, and fades. The spec compares the other design, a template that wraps the pseudo-element,
  and says why it wasn't chosen. This is the main open question.
- **The template styles itself.** A `<style>` inside it applies only to its own copy, like a shadow tree. The page's
  style sheets don't reach in, but inherited properties and custom properties flow through from the element, so one
  template can show a different shortcut or color for each element (see the examples in the spec).
- **The title is always shown.** A template decorates the text and can't replace it: one with no `<slot>`, or one
  that hides its slot, isn't used, and the plain tooltip shows.
- **Inert.** Nothing in a template can be focused, clicked, or scripted. Only a fixed list of text, image, and SVG
  elements is rendered, so an element that runs code or embeds a page never is, including ones added to HTML later. A tooltip with a link or a button is a `popover="hint"`; the spec has a comparison.
- **Safe fallbacks.** A missing id, or one that isn't a `<template>`, gives the ordinary tooltip.
- **No request when a tooltip shows.** A template's images are fetched when an element that uses it is rendered.
- **Not included:** slots filled from the element's attributes (listed as a possible next step), and any
  interactivity.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | The [Polyfill demo](polyfill/demo.html), tests, notes for the polyfill, which is in [tooltip-pseudo/polyfill/](../tooltip-pseudo/polyfill/) with `::tooltip`'s, and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks of what script can see (which template a tooltip uses, `:host`, the early fetch) and checks by eye of a displayed tooltip. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/tooltip-template-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=tooltip-template), and the [patch file](patch/tooltip-template.patch). |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Tooltip templates](https://github.com/arronei/CSS-Additions/tree/main/tooltip-template) by Arron Eicholz
