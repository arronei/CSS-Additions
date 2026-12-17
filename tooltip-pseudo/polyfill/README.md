# `::tooltip` polyfill

A working JavaScript implementation of [The `::tooltip` Pseudo-Element](../spec/index.bs), and of
[Tooltip templates](../../tooltip-template/), which builds on it. It exists to show that the spec's behavior can be built
and is useful. It isn't meant as a production library.

The browser's own tooltip can't be styled, so the polyfill shows its own for `title` attributes and SVG `<title>`
children, and hides the native one while it does.

| File | What it is |
| --- | --- |
| [tooltip.js](tooltip.js) | The polyfill, for `::tooltip` and `tooltip-template`. One script, no dependencies, no build step. It does nothing when the browser supports `::tooltip` natively. |
| [demo.html](demo.html) | A toolbar, colored tags, light and dark parts of a page, an SVG chart, and the properties a page can't set. |
| [test.html](test.html) | Self-checking tests. Open the page and it prints `PASS`/`FAIL` lines. |

The template feature's demo and tests are in [tooltip-template/polyfill/](../../tooltip-template/polyfill/).

## Use it

```html
<script src="tooltip.js"></script>
<style>
  ::tooltip {
    color: white;
    background: #1d1d1f;
    border-radius: .4em;
    transition: opacity .3s;
    @starting-style { opacity: 0; }
  }
  .toolbar { interest-delay-start: .5s; }
</style>
<button title="Save the document">💾</button>
```

The polyfill rewrites each `<style>` element and each same-origin or CORS `<link>` style sheet that uses `::tooltip`.
`X::tooltip` becomes a selector for the polyfill's tooltip box that matches only while X is the element whose tooltip
is shown, with the specificity of `X::tooltip`. Declarations that aren't tooltip properties are removed. `TooltipText`
and `TooltipBackground` become `ButtonText` and `ButtonFace`, the spec's fallbacks.

The tooltip box is a `<tooltip-polyfill>` element in a popover, so it is above the top layer. It appears when the
pointer rests on an element with a title, or when the element gets keyboard focus, after the element's
`interest-delay-start` (half a second for `normal`, standing in for the platform's delay). Chrome 158 doesn't inherit
that property, though CSS UI 4 says it is inherited, so the polyfill uses the nearest ancestor's value. It can be hovered, and Escape dismisses it.

`TooltipPolyfill.show(element, { x, y })` shows an element's tooltip as if the pointer rested at that point, and
`show(element)` as for keyboard focus. `TooltipPolyfill.hide()` hides it. After adding a style sheet, call
`TooltipPolyfill.update()`.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=5000 --dump-dom tooltip-pseudo/polyfill/test.html | grep -E "PASS|FAIL"
```

All 16 tests pass in Chrome 158.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| Which tooltips it styles; Content | `originOf`, `titleOf` |
| When the pseudo-element exists | `show`, `hide`, the `data-tooltip-polyfill-origin` attribute |
| Cascade and inheritance | `selector`, `rewrite`, `copyInherited` |
| The tooltip properties | `TOOLTIP_PROPERTIES`, `restrict`, `restrictTooltipRules` |
| The box and its placement | `place` |
| How a tooltip appears: the delay | `delayOf`, and the timer in `show` |
| Default style | `defaults` |
| Tooltip system colors; Forced colors | `rewrite`, `defaults` |
| Dismissible, hoverable, persistent; Input and focus; Keyboard focus | The `pointerover`, `pointerdown`, `keydown`, `focusin`, and `focusout` listeners |

## Where the polyfill differs from the spec

1. **The title is taken away while the tooltip shows**, so the native tooltip doesn't show too. The element gets
   `aria-description` (or `aria-label`, for SVG) with the same text meanwhile, and the title comes back when the
   tooltip hides. Script that reads `title` during that time sees nothing.
2. **The tooltip box is an element.** It is in the DOM, `:hover` and `:has()` can see it, and a page's own rules for
   `tooltip-polyfill` or `*` apply to it.
3. **Line feeds.** The spec puts `white-space: pre-line` on the box. The polyfill always gives the box a tree, a bare
   slot when there is no template, so it puts `pre-line` on the slot, as the tooltip templates spec does whenever there
   is a tree. The text lays out the same.
4. **Selectors.** A selector list that mixes `::tooltip` and other selectors keeps only the tooltip properties for all
   of them. `::part(…)::tooltip` and `::tooltip` in shadow roots aren't supported.
5. **Placement.** Below the pointer, or below the element for keyboard focus, flipped above it near the bottom of the
   window, and kept in the window. Scrolling hides a pointer tooltip, as a native one does.
6. **Inherited properties** come from a fixed list of properties, copied when the tooltip shows. A change to the
   element's style while the tooltip shows isn't followed.
7. **Images.** The spec fetches an image that a `::tooltip` rule names when the originating element is rendered, so
   the request doesn't tell a server when a tooltip was displayed. The polyfill's box doesn't exist until the tooltip
   shows, so its images are fetched then.
8. **Maximum width.** The default is `30em`, and `max-inline-size` on `::tooltip` replaces it, up to the window's width
   less a margin, which is this polyfill's maximum. In the spec the default is the user agent's maximum.

## Notes for browser engines

- The pseudo-element can reuse the native tooltip's timing and placement. Only its box and its style are new.
- Inheritance from the originating element is what lets one rule give each element its own colors, through custom
  properties.
