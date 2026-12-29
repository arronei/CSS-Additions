# `visibility: hidden-until-found`

**Stage 0: Proposal.** [What the stages mean](../process/)

A value of `visibility` for closed content that can still be found: it hides an element and everything in it from
everyone, takes up no space, and lets find-in-page and links to fragments open it.

```css
[hidden="until-found" i] { visibility: hidden-until-found; }
details:not([open])::details-content { visibility: hidden-until-found; }
```

- **No empty box.** `content-visibility: hidden`, which HTML uses for `hidden="until-found"`, hides an element's
  contents but leaves its padding, border, and margin on the page. This value leaves nothing.
- **Hidden from everyone.** The content isn't painted, can't be clicked or focused, and isn't exposed to assistive
  technology, as with `visibility: hidden`.
- **Descendants can't show themselves**, not even with `visibility: visible`.
- **Find-in-page reaches it if HTML can open it**: an element with `hidden="until-found"`, or a closed `details`
  element. Nothing can open a plain `div`, so find-in-page skips its text.
- **It pairs with [`visually-hidden`](../visibility-visually-hidden/)**, which is the opposite: hidden from sight, but read
  by assistive technology, and skipped by find-in-page.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | [hidden-until-found.js](polyfill/hidden-until-found.js), the [polyfill demo](polyfill/demo.html), and its own [tests](polyfill/test.html). |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=visibility-hidden-until-found), and the [patch file](patch/visibility-hidden-until-found.patch). |

## Polyfill

Browsers drop the unknown value, so the polyfill rewrites the page's CSS text first: each
`visibility: hidden-until-found` becomes `content-visibility: hidden` and declarations that take the box out of the flow
and give it no size. It rewrites `<style>` elements and `style` attributes, also ones added later, and replaces
same-origin `<link>` style sheets.

Where it differs from the spec:

1. **Author rules still win** (polyfill gap). A rule that sets `position`, `padding`, `border`, `margin`, or `width` on the
   element can undo part of it, unless the value is set with `!important`. `display: contents` isn't changed.
2. **The element itself can take focus** (polyfill gap), if it has a `tabindex`.
3. **The value isn't in CSSOM** (limit of script). `CSS.supports()`, `getComputedStyle()`, inheritance, and animations
   don't know it, and `checkVisibility({ visibilityProperty: true })` returns true.
4. **Scrollable overflow** (limit of script). A box that is moved by its insets still adds to it.
5. **Style sheets.** Constructed style sheets, `@import`, and `el.style.visibility` aren't read (polyfill gap), nor are
   cross-origin sheets (limit of script). A `<style>` added by script takes effect a moment later.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [`visibility: hidden-until-found`](https://github.com/arronei/CSS-Additions/tree/main/visibility-hidden-until-found) by Arron Eicholz
