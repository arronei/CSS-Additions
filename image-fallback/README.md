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
| [polyfill/](polyfill/) | [fallback.js](polyfill/fallback.js) and a [demo](polyfill/demo.html), and a self-checking [test page](polyfill/test.html). |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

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

To try the demo, serve this folder over HTTP (for example `python -m http.server`) and open `polyfill/demo.html`. To
run the tests, open `polyfill/test.html` the same way.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
