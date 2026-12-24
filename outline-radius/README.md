# `outline-radius`

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft, with a spec, tests, and a polyfill for focus rings. It reopens a question the CSS
Working Group closed in 2014, so it starts with why that answer may no longer hold.

---

An outline follows the element's `border-radius`. That is the only way to shape it, so a ring can't be rounder, or
squarer, than the box it surrounds. This proposal adds `outline-radius`, which gives the outline its own corner radii.

```css
/* A square card with a pill-shaped focus ring */
.card:focus-visible {
  outline: 2px solid Highlight;
  outline-offset: 3px;
  outline-radius: 12px;
}

/* An image with sharp corners and a softer focus ring */
img:focus-visible { outline-radius: 6px; }
```

## Prior art, and why this isn't a rival to it

- **Firefox had it.** `-moz-outline-radius` shipped for years, and was dropped in Firefox 88 when outlines started
  following `border-radius`.
- **The WG said no in 2014.** The [Sophia-Antipolis minutes](https://lists.w3.org/Archives/Public/www-style/2014Oct/0260.html)
  resolve that outline corners follow `border-radius`, and that no `outline-radius` is needed. The reasoning was that
  following the border was the common case and the property was a Mozilla-only extra.
- **Following the border is the default here too.** `outline-radius: auto` is the initial value and means exactly
  what browsers do now, so nothing changes for a page that doesn't set it.
- **Open shape questions this touches:** [#7378](https://github.com/w3c/csswg-drafts/issues/7378) (how the outer
  edge is computed), [#4671](https://github.com/w3c/csswg-drafts/issues/4671) (`outline-style: auto`), and
  [#12194](https://lists.w3.org/Archives/Public/public-css-archive/2025May/0812.html) (`corner-shape` and
  `outline`). None asks for an independent radius, and I found no open issue that does.

## What changed since 2014

1. **There is no workaround for replaced elements.** The usual substitute is a pseudo-element with its own border
   and radius, but `<img>`, `<video>`, `<canvas>`, and `<input>` have no `::before` or `::after`. Their ring is
   `border-radius` or nothing.
2. **`box-shadow` can't stand in for it.** It follows the same `border-radius`, and it is clipped by ancestors with
   `overflow: hidden`, which an outline is not.
3. **Focus rings are now designed, not defaulted.** `:focus-visible` made the ring a visible part of the design, and
   design systems want one ring shape across components whose boxes differ.
4. **Changing `border-radius` to fix a ring changes the component.** The two are coupled today, so a team that wants a
   rounder ring has to round the element.

## Syntax

```
outline-radius: auto | <length-percentage [0,∞]>{1,4} [ / <length-percentage [0,∞]>{1,4} ]?
```

- **`auto`** (initial): the outline follows the element's `border-radius`, as it does now.
- **Otherwise** the value is the radius of the outline's *inner* edge, the edge `outline-offset` away from the border
  box, with the same one-to-four-value and `/` forms as `border-radius`. Percentages refer to that inner edge, so `50%` is a circle or an ellipse at any offset.
- **The outer edge** adds `outline-width` to each radius, by the whole `box-shadow` spread rule: a radius smaller
  than the width grows by less, so a radius of zero stays square and a radius animating from zero doesn't jump.
- **Wrapped links and fragmented boxes** get the radii at each outward corner of the outline, whether the browser
  draws one ring or several. This is the answer #7378 is asking for, applied to a value the author set.
- **Overlap** is handled as for `border-radius`: radii are scaled down so adjacent curves fit the outline's size.
- **`outline-style: auto`** keeps the UA's own shape. The UA may ignore `outline-radius` for a ring it draws itself,
  as #4671 leaves room for.
- **Not animatable at first** is the safe default, but it is a length-percentage, so it can interpolate like
  `border-radius`, and the draft assumes it does.

Open: whether to define four longhands (`outline-top-left-radius` and so on) and make `outline-radius` their
shorthand, as `border-radius` does. One property is enough for the cases above, so the draft leaves longhands out
until someone has a use for them.

## Behavior notes

- **Layout and hit testing don't change.** An outline takes no space and isn't hit-tested, and a radius doesn't
  change that.
- **Forced colors and high contrast:** the radius still applies. Only the colors are replaced.
- **Accessibility:** a radius can't hide a focus ring, because it never changes the ring's width or color. A very
  large radius on a small box turns the ring into a circle, which is still visible.
- **Privacy:** nothing new is exposed.
- **`corner-shape`:** if the box has a `corner-shape`, `auto` follows it, as #12194 is deciding. An explicit
  `outline-radius` is always round, and a later `outline-corner-shape` could change that.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A polyfill for focus rings, [outline-radius.js](polyfill/outline-radius.js); the [Polyfill demo](polyfill/demo.html), with a card, an image, a text field, a transition, and a modal dialog; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/outline-radius-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=outline-radius), and the [patch file](patch/outline-radius.patch). |

## Polyfill

```html
<script src="outline-radius.js"></script>
<style>
  .card:focus-visible { outline: 2px solid; outline-offset: 3px; outline-radius: 12px; }
</style>
```

Browsers drop `outline-radius` as an unknown property, so the polyfill rewrites it in the page's `<style>` elements,
same-origin or CORS `<link>` style sheets, and `style` attributes, to `--outline-radius`, a custom property it
registers as not inherited. A script can't reshape the browser's outline, so while the focused element has an outline
and an `outline-radius`, the polyfill hides that outline with `outline-color: transparent` and draws one of its own:
a box at the outline's inner edge, with the radii as its `border-radius`, and an outline at zero offset. Browsers
already draw an outline along `border-radius`, so that gives the spec's shape, outer edge included, except for a radius
smaller than the outline width (7 below). Percentages need
no conversion, because the box they refer to is the ring's own. The ring is redrawn every frame while it shows, so it follows
scrolling, layout, and `outline-offset` and `outline-width` transitions. In a popover, a modal dialog, or a
fullscreen element, the ring is drawn in that element, so it paints in the same top layer. The polyfill does nothing
in a browser that supports `outline-radius`.

`OutlineRadius.update()` re-reads the style sheets and style attributes, for example after script sets a `style`
attribute.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`outline-radius/polyfill/demo.html` (the Polyfill demo; press <kbd>Tab</kbd>) or `outline-radius/demo/` (the Native
demo, no polyfill, for a browser that implements `outline-radius`). To run the polyfill's own tests, open
`polyfill/test.html` the same way. All 13 pass in Chrome 156.

Limits:

1. **Only the focused element gets a ring** (polyfill gap). An outline on an element that isn't focused keeps its
   native shape.
2. `outline-style: auto` keeps the browser's ring, as the spec allows.
3. The ring isn't clipped by scrolling ancestors, as a real outline is, and doesn't rotate or skew with the element.
4. The outline's color is read when the ring appears, so an `outline-color` transition doesn't play.
5. Style sheets in shadow roots, `@import`ed sheets, and constructed style sheets aren't read.

The conformance tests found these too. They are listed in [expected-failures.json](polyfill/expected-failures.json),
and [tests/REQUIREMENTS.md](tests/REQUIREMENTS.md#polyfill-expected-failures) says which subtests fail and why. "Limit
of script" means a script can't do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does
something wrong.

6. **The property isn't in CSSOM** (polyfill gap). The polyfill rewrites `outline-radius` in style sheet text to
   `--outline-radius`, a custom property registered with syntax `*`. So `CSS.supports()`, `@supports`,
   `style.outlineRadius`, `getPropertyValue('outline-radius')`, `replaceSync()`, and `getComputedStyle().outlineRadius`
   don't know it, its value isn't computed (`1em` stays `1em`), and it animates only discretely. A script could wrap
   those APIs and register a length-percentage for each corner, as the reference model in the mutation check of
   REQUIREMENTS.md does. Every subtest that reads the property through CSSOM fails for this, and so does every reftest,
   where no element is focused (1 above).
7. **A radius smaller than the outline width** (polyfill bug). The ring is an outline along a `border-radius`, and
   Chromium grows every radius but 0 by the whole outline width, where the spec grows a radius smaller than the width by
   less (#shape step 3): 8px with a 24px outline gives an outer radius of 32px, not about 24.9px. A script could draw
   the ring as a path.
8. **A wrapped inline box, or a box broken across columns, gets one ring** (polyfill bug). The ring is drawn around
   `getBoundingClientRect()`, one rectangle around every line of a wrapped link or every column fragment of a box,
   where the spec has a ring around each fragment or one ring that follows the outline of the lines.
9. **The ring is painted above everything** (polyfill bug). It has `z-index: 2147483647`, so content that the page
   paints over an outline is under the ring instead.

## Next steps

- Ask in a new csswg-drafts issue whether the 2014 resolution still holds, with the replaced-element case as the
  evidence. Link #7378 and #12194.
- Reftests for a negative `outline-offset`, percentages, and elliptical radii are in [tests/](tests/) now
  ([REQUIREMENTS.md](tests/REQUIREMENTS.md) lists them). Most references draw the ring as the browser's outline along
  a `border-radius`, so if the outer-edge question (#7378) changes how browsers draw that outline, those references
  and their tolerances need another look.
