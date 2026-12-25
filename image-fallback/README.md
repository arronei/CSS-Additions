# The `::fallback` pseudo-element

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft. The CSS Working Group resolved in November 2025 to add a `:broken` pseudo-class for
failed images ([csswg-drafts #7467](https://github.com/w3c/csswg-drafts/issues/7467)). That issue is about state only.
This proposal doesn't define a state: it adds the styleable part and depends on `:broken`. Check that issue before
citing this as new.

---

When an image fails to load, the browser draws an icon and the `alt` text in its place. That drawing is internal, so
a page can't change its font or color, drop the icon, or replace it without a script that listens for `error`.

```css
img:broken { background: #fdecea; aspect-ratio: 4 / 3; }
img:broken::fallback { content: "Photo unavailable: " attr(alt); color: #c0392b; }
```

- **The state and the part have different names.** `:broken` (from the Working Group) selects the image's own box,
  the way `:stalled` does for a video. `::fallback` is what is drawn inside it, the way `::marker` is for a list item.
- **The browser's default is `content: normal`.** It computes to today's icon and alt text, so nothing changes until
  a page sets `content`. `content: none` draws nothing, and `content: attr(alt)` drops the icon.
- **A failed image keeps its size.** A failed `<img>` is an ordinary box, as HTML already renders it: with a
  `width`, `height`, or `aspect-ratio` it keeps that size, so a failure doesn't reflow the page, and without one it is
  as long as its text.
- **`::before` and `::after` work too.** Chromium and Firefox already draw them on a failed image, and pages rely on
  it. The spec writes that down and puts `::fallback` between them.
- **Also for image buttons, images with no `src`, and images the user turned off.** Not for `<object>`, a video's
  poster, or SVG `image`.
- **The alt text is announced once.** Generated content is presentation, and `alt` stays the accessible name.
- **Not included:** a loading state, a loaded state, or placeholders shown before an image arrives. Those belong to
  [#7467](https://github.com/w3c/csswg-drafts/issues/7467) and Microsoft Edge's
  [Image Preview](https://github.com/MicrosoftEdge/MSEdgeExplainers/blob/main/ImagePreview/explainer.md) sketch.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | [fallback.js](polyfill/fallback.js), the [Polyfill demo](polyfill/demo.html), a self-checking [test page](polyfill/test.html), and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/fallback-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=image-fallback), and the [patch file](patch/image-fallback.patch). |

## Polyfill

The polyfill marks a failed `<img>` with a `data-broken` attribute, then rewrites `:broken` to `[data-broken]` and
`::fallback` to `::before` in the page's `<style>` elements and same-origin `<link>` style sheets, and adds the result
as a new `<style>`. Browsers draw `::before` on a failed image that has alt text, though no spec says they must, so it
works in Chromium and Firefox.

```html
<script src="fallback.js"></script>
<style>
  img:broken::fallback { content: "Photo unavailable: " attr(alt); }
</style>
```

Where it differs from the spec:

1. **Safari.** It doesn't draw `::before` on a failed image, so the polyfill does nothing there.
2. **The browser's icon and alt text still draw.** The polyfill clips them below the author's content, which needs the
   image to have a height.
3. **Style sheets.** Constructed style sheets and `@import` aren't read.

The conformance tests found these too. They are listed in [expected-failures.json](polyfill/expected-failures.json),
and [tests/REQUIREMENTS.md](tests/REQUIREMENTS.md#polyfill-expected-failures) says which subtests fail and why. "Limit
of script" means a script can't do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does
something wrong.

4. **The selectors aren't in CSSOM** (polyfill gap). The browser's parser drops `::fallback` and `:broken`, and the
   polyfill rewrites only the text of style sheets, so `CSS.supports()`, `querySelector()`, `matches(':broken')`,
   `insertRule()`, `replaceSync()`, and `getComputedStyle(img, '::fallback')` don't know them. A script could wrap
   those APIs, as the reference model in the mutation check of REQUIREMENTS.md does. Every subtest that reads the
   computed style of `::fallback`, or first checks that the selector parses, fails for this.
5. **A failed image becomes a flex box** (polyfill bug). To clip the browser's own drawing (2 above), every failed image
   on a page with a `::fallback` rule gets `display: flex; flex-direction: column; overflow: hidden`. So a failed image
   with no size is a block as wide as the line, not an inline box as long as its fallback content, and it doesn't wrap
   with the line; a sized one reports `display: flex` and `overflow: hidden`, not `inline` and `clip`; and the
   polyfill's `box-sizing: border-box` puts padding and border inside the size. The spec's box keeps the image's own
   `display`.
6. **The browser's icon and alt text can't be removed** (limit of script; 2 above). Chromium draws them inside the
   failed image, where no style sheet reaches, so `content: none`, `attr(alt)`, and an author's icon still have the
   browser's icon (and, unless clipped, its alt text) beside them, and an image with an empty `alt` and a size still
   gets the browser's icon and border.
7. **`::before` is used up** (limit of script). An image has two generated boxes, `::before` and `::after`; the spec puts
   a third, `::fallback`, between them. The polyfill draws `::fallback` in `::before`, so the page's own `::before` rule
   and its `::fallback` rule land on the same box, and the order `::before`, `::fallback`, `::after` can't be kept.
8. **Image buttons** (limit of script). Chromium generates no `::before` or `::after` for an `input`, so a script can't
   put a box in a failed image button, and the polyfill handles only `img`.
9. **Images with no source** (polyfill gap). The polyfill marks an image only when a request failed, so an image with
   no `src`, or an empty one, isn't treated as showing fallback.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`image-fallback/polyfill/demo.html` (the Polyfill demo) or `image-fallback/demo/` (the Native demo, no polyfill, for a
browser that implements `::fallback`). To run the polyfill's own tests, open `polyfill/test.html` the same way.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `::fallback` pseudo-element](https://github.com/arronei/CSS-Additions/tree/main/image-fallback) by Arron Eicholz
