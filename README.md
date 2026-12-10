# CSS Additions

Proposals for new CSS features. Each proposal has its own folder, with its spec in `spec/` and any supporting
material, such as a polyfill, alongside it.

| Proposal | What it adds |
| --- | --- |
| [Date and time media queries](date-media-queries/) | Media features and functions that test the current date and time: `(date >= "2026-09-09")`, `(time >= "18:00")`, `(weekday: saturday)`, `holiday(us, thanksgiving)`, `calendar(hebrew, (month: M07))`, `(moon-phase: full-moon)`, and `(season: winter)`. |
| [System media queries](system-media-queries/) | Nine proposals for media features about the user's system, each with a detailed privacy analysis, built on a shared privacy protections spec: `(prefers-reduced-power: reduce)`, `(network: offline)`, `(connection: metered)`, `(window-focus: inactive)`, `(screen-capture: active)`, `(keyboard: physical)`, `(virtual-keyboard: visible)`, accessibility settings such as `(prefers-button-shapes: show)`, regional preferences such as `(hour-cycle: h23)`, `(platform: macos)`, and `(form-factor: tv)`. |
| [External queries](external-queries/) | Style rules that ask a web API or a JavaScript module a yes-or-no question and style the page by the answer: `@api --moon-phase url("https://moon.example/phase");`, `@script --moon-calc url("/queries/moon.js");`, `@param(--moon-phase, "full") { … }`, `@error(--moon-phase, 404) { … }`, and `if(param(--store-open): …)`. Includes a polyfill. |
| [Copying truncated text](truncated-text-copy/) | Makes the `text-overflow: ellipsis` marker selectable and adds a context-menu command, "copy with hidden text", that copies the selection plus the text the ellipsis hides. Ordinary copy is unchanged. Includes a polyfill. |
| [`::tooltip` pseudo-element](tooltip-pseudo/) | Styles the tooltip a browser shows for `title`, following the CSS Working Group's 2023 resolution: `::tooltip { background: #1d1d1f; border-radius: .4em; transition: opacity .3s; @starting-style { opacity: 0; } }`. The browser keeps the trigger, text, and placement. Defines the property list from csswg-drafts #9447, `TooltipText` and `TooltipBackground` system colors, and the accessibility behavior a styled tooltip must keep. Includes a polyfill. |
| [Tooltip templates](tooltip-template/) | A `tooltip-template` property for `::tooltip`: `::tooltip { tooltip-template: #bubble; }` copies a `<template>` into the tooltip and puts the tooltip's text in its `<slot>`, so a tooltip can have an arrow, an icon, or a header. The template carries its own styles, and is inert and presentation-only. Includes a polyfill. |
| [Anchoring to the pointer](pointer-anchor/) | A `pointer` value for `position-anchor` that anchors a box to where the pointer was when the box was displayed, and keeps it there: `#menu { position-anchor: pointer; position-area: bottom span-right; }`. The point is recorded once, so nothing is laid out again as the pointer moves. A box opened from the keyboard or by assistive technology uses its implicit anchor element. Includes a polyfill. |

Specs are written in [Bikeshed](https://speced.github.io/bikeshed/). To build one:

```sh
pip install bikeshed
bikeshed spec <proposal>/spec/index.bs <proposal>/spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.