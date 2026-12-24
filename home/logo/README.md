# CSS Additions logo: design guide

<!-- For people and tools working on this repository. Nothing on the site links to this page. -->

<img src="logo.svg" alt="CSS Additions logo" width="192" height="192">

The logo is `{CSS}` in white with a gold plus, on a purple tile. The braces are how a rule is written, and the plus stands for additions. The purple is `rebeccapurple`, as in the CSS logo.

## Files

| File | Looks like | Use it for |
| --- | --- | --- |
| [logo.svg](logo.svg) | <img src="logo.svg" alt="The logo" width="64" height="64"> | Everywhere, unless a row below fits better. It works on light and dark backgrounds. |
| [logo-on-purple.svg](logo-on-purple.svg) | <img src="logo-on-purple.svg" alt="The logo with a white border" width="64" height="64"> | Purple backgrounds, such as the home page header. The thin white border keeps the tile visible. |
| [favicon.svg](favicon.svg) | <img src="favicon.svg" alt="The browser tab icon" width="32" height="32"> | Browser tabs, and anything smaller than 32 pixels. It leaves out the braces so that the letters can be larger. |
| [favicon-32.png](favicon-32.png) | <img src="favicon-32.png" alt="The browser tab icon as a PNG" width="32" height="32"> | Browsers that can't use an SVG icon. It is `favicon.svg` at 32 pixels, so export it again when that changes. |

## Colors

| Color | Value | Used for |
| --- | --- | --- |
| Purple | `#663399` | The tile, and the home page header |
| Gold | `#ffb81c` | The plus, and nothing else |
| White | `#ffffff` | The letters, the braces, and the border |

## Lettering

The letters are DINish Condensed Heavy, the font of the CSS logo. They are saved as shapes, so nobody needs the font to see
the logo. The name beside the logo is set in Schibsted Grotesk, weight 800.

## Sizes and positions

These are for a tile of 1000 by 1000 units. The SVG files are 64 units wide and scale the drawing by 0.064.

| Part | Measurements |
| --- | --- |
| Tile | Top left corner square, the other three rounded with a radius of 160 |
| Letters | 238 high, standing on a line 837 from the top |
| Braces | Lines 59 thick, centered 718 from the top |
| Plus | 260 wide and high, lines 92 thick, centered at 790 across and 250 down |
| White border | 31 thick, inside the tile's edge |

The HTML Additions logo has the same tile, plus, letter height and line thickness, so the two look like a pair. When one of these
measurements changes here, the other logo has to change too. Each repository keeps its own files.

## Do and don't

- Show the full logo at 32 pixels or larger. Below that, use the browser tab icon.
- Leave some empty space around it.
- Keep the plus gold and the tile purple.
- Don't stretch it, or add shadows, gradients or outlines. The only border is the one in `logo-on-purple.svg`.

## Where it is used

- The home page header: `index.html`
- The browser tab icon of the home page only: `index.html`. Other pages have none, on purpose.
- The top of the main `README.md`

## Where it comes from

It is adapted from the [CSS logo](https://github.com/CSS-Next/logo.css), which is
[CC0](https://creativecommons.org/publicdomain/zero/1.0/). This is the logo of CSS Additions, not the official CSS logo.
