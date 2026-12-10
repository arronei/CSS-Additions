# The `::fallback` pseudo-element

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
- **A failed image keeps its size.** The box is named, but the `<img>`'s `width`, `height`, and `aspect-ratio` still
  apply, so a failure doesn't reflow the page.
- **The alt text is announced once.** Generated content is presentation, and `alt` stays the accessible name.
- **Not included:** a loading state, a loaded state, or placeholders shown before an image arrives. Those belong to
  [#7467](https://github.com/w3c/csswg-drafts/issues/7467) and Microsoft Edge's
  [Image Preview](https://github.com/MicrosoftEdge/MSEdgeExplainers/blob/main/ImagePreview/explainer.md) sketch.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | [fallback.js](polyfill/fallback.js) and a [demo](polyfill/demo.html), and a self-checking [test page](polyfill/test.html). It rewrites `:broken` and `::fallback` to `[data-broken]` and `::before`, so it works where the browser draws `::before` on a failed image (Chromium and Firefox). It hides the browser's own icon and alt text by clipping them below the author's content, which needs the image to have a height. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format. |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
