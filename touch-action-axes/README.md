# `touch-action: pan-inline-axis` and `pan-block-axis`

**Stage 0: Proposal.** [What the stages mean](../process/)

Two values of `touch-action` that follow the direction of the text, so a slider or a carousel needs one rule for
horizontal and vertical writing:

```css
.slider { touch-action: pan-block-axis; }
```

- **`pan-block-axis`** lets a finger scroll the page along the block axis: up and down in horizontal text, sideways in
  vertical text. Movement along the other axis is left to the page.
- **`pan-inline-axis`** is its partner, for the inline axis.
- **They compute to `pan-x` or `pan-y`**, by the element's own `writing-mode`, so everything else about `touch-action`
  works as it does today, and so do scripts that read it.
- **`pinch-zoom` can be added**, and the two can be used together. They can't be mixed with `pan-x`, `pan-up`, and the other
  directions of the screen.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | [touch-action-axes.js](polyfill/touch-action-axes.js), the [polyfill demo](polyfill/demo.html), and its own [tests](polyfill/test.html). |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), which maps each requirement in the spec to its tests. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=touch-action-axes), and the [patch file](patch/touch-action-axes.patch). |

## Polyfill

Browsers drop the unknown values, so the polyfill rewrites the page's CSS text first. Each declaration becomes the one for
horizontal text, and in vertical text an attribute on the element swaps the axes.

Where it differs from the spec:

1. **It takes a moment** (limit of script). In vertical text the axes are right at the next frame.
2. **An ordinary value can lose** (polyfill gap). In vertical text, `touch-action: none` that wins over one of these values on
   the same element is replaced too.
3. **Not everywhere** (polyfill gap). Pseudo-elements, shadow trees, constructed style sheets, `@import`, and
   `el.style.touchAction` aren't handled, nor are cross-origin sheets (limit of script).
4. **The values aren't in CSSOM** (limit of script), so `CSS.supports()` doesn't know them.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [`touch-action: pan-block-axis`](https://github.com/arronei/CSS-Additions/tree/main/touch-action-axes) by Arron Eicholz
