# <img src="home/logo/logo.svg" alt="" width="64" height="64" align="absmiddle">&nbsp; CSS Additions

<!-- The site's home page is index.html, not this file. Its list is in _data/proposals.yml. Change a proposal in both. -->

Ideas for new CSS features, each with a spec, tests, a polyfill, and a demo. Most also have an experimental
[Chromium patch](daily-patch/), so you can test them out today.

**These are ideas, not finished designs.** Start with a demo, which works in the browser you have. Every proposal is at
[stage 0](process/): no standards group is considering it yet.

[Media and container queries](#media-and-container-queries) · [Layout and position](#layout-and-position) · [Images and text](#images-and-text) · [Tooltips and controls](#tooltips-and-controls) · [Interaction](#interaction)

[See them with pictures and search](https://arronei.github.io/CSS-Additions/)

## Media and container queries

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Date and time media queries](date-media-queries/) | Styles for a date, a time, a weekday or a month, in any calendar. | [Demo](date-media-queries/polyfill/demo.html) | [Patch](date-media-queries/patch/) |
| [Moon phase, season, and holiday media queries](astronomy-holiday-media-queries/) | Styles for a full moon, for winter, or for a holiday such as Thanksgiving. | [Demo](astronomy-holiday-media-queries/polyfill/demo.html) | [Patch](astronomy-holiday-media-queries/patch/) |
| [System media queries](system-media-queries/) | Media features for the network, power saving, keyboards and more, designed around privacy. | [Demos](system-media-queries/) | [Patch](system-media-queries/patch/) |
| [External queries](external-queries/) | Asks a web API or a script a yes-or-no question, and styles the page by the answer. | [Demo](external-queries/polyfill/demo.html) | [Patch](external-queries/patch/) |
| [Line count queries](line-count-queries/) | Styles a box by how many lines of text it has, such as to show a "Show more" button. | [Demo](line-count-queries/polyfill/demo.html) | [Patch](line-count-queries/patch/) |

## Layout and position

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Fit priority](fit-priority/) | A toolbar that hides its least important items when they don't fit. | [Demo](fit-priority/polyfill/demo.html) | [Patch](fit-priority/patch/) |
| [Grid decoration](grid-decoration/) | Paints the rows, columns, cells and areas of a grid, with no extra elements. | [Demo](grid-decoration/polyfill/demo.html) | [Patch](grid-decoration/patch/) |
| [Connectors](connectors/) | Lines and arrows from one element to another, such as in a flow chart. | [Demo](connectors/polyfill/demo.html) | [Patch](connectors/patch/) |
| [Position obstacles](obstacles/) | Names what a tooltip or a label shouldn't cover, so it goes somewhere else. | [Demo](obstacles/polyfill/demo.html) | [Patch](obstacles/patch/) |
| [Anchoring to the pointer](pointer-anchor/) | Opens a menu or a card where the user clicked, and keeps it there. | [Demo](pointer-anchor/polyfill/demo.html) | [Patch](pointer-anchor/patch/) |
| [Relative stacking](z-index/) | Puts a box above another by name, or above everything, with no `z-index: 9999`. | [Demo](z-index/polyfill/demo.html) | [Patch](z-index/patch/) |

## Images and text

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Image fallback](image-fallback/) | Styles what shows in place of an image that didn't load. | [Demo](image-fallback/polyfill/demo.html) | [Patch](image-fallback/patch/) |
| [Image rendering filters](image-rendering/) | Names the exact filter that scales an image, for sharp pixel art and clean photos. | [Demo](image-rendering/polyfill/demo.html) | [Patch](image-rendering/patch/) |
| [Copying truncated text](truncated-text-copy/) | Copies the text that an ellipsis hides, along with the text you can see. | [Demo](truncated-text-copy/polyfill/demo.html) | [Patch](truncated-text-copy/patch/) |
| [Visually hidden](visibility-visually-hidden/) | Hides an element from sight but keeps it for screen readers, in one declaration. | [Demo](visibility-visually-hidden/polyfill/demo.html) | [Patch](visibility-visually-hidden/patch/) |
| [Hidden until found](visibility-hidden-until-found/) | Hides closed content completely, and lets find-in-page open it. | [Demo](visibility-hidden-until-found/polyfill/demo.html) | [Patch](visibility-hidden-until-found/patch/) |
| [Note presentations](note-presentations/) | Shows footnotes in the margin or in a popover, without changing the markup. | [Demo](note-presentations/polyfill/demo.html) | [Patch](note-presentations/patch/) |

## Tooltips and controls

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Tooltip pseudo-element](tooltip-pseudo/) | Styles the tooltip that a browser shows for `title`, with `::tooltip`. | [Demo](tooltip-pseudo/polyfill/demo.html) | [Patch](tooltip-pseudo/patch/) |
| [Tooltip templates](tooltip-template/) | Gives a tooltip an arrow, an icon or a shortcut, from a `<template>`. | [Demo](tooltip-template/polyfill/demo.html) | [Patch](tooltip-template/patch/) |
| [Native picker size](native-picker-size/) | Sets the width of the browser's own drop-down list for a `<select>`. | [Demo](native-picker-size/polyfill/demo.html) | [Patch](native-picker-size/patch/) |
| [Outline radius](outline-radius/) | Gives a focus ring its own rounded corners. | [Demo](outline-radius/polyfill/demo.html) | [Patch](outline-radius/patch/) |

## Interaction

| Proposal | What it adds | Try it | Patch |
| --- | --- | --- | --- |
| [Event state](event-state/) | Remembers a click or a key press, so a style sheet can react with no script. | [Demo](event-state/polyfill/demo.html) | [Patch](event-state/patch/) |
| [Hit area](hit-area/) | Makes a small button easier to hit, without making it look bigger. | [Demo](hit-area/polyfill/demo.html) | [Patch](hit-area/patch/) |
| [Touch action axes](touch-action-axes/) | Lets a finger scroll along the lines or across them, in horizontal and vertical text. | [Demo](touch-action-axes/polyfill/demo.html) | [Patch](touch-action-axes/patch/) |
| [Scroll synchronization](scroll-sync/) | Panes that scroll together, like a side-by-side diff or a frozen header row. | [Demo](scroll-sync/polyfill/demo.html) | [Patch](scroll-sync/patch/) |
| [Selection behavior](selection/) | Selects a whole order number at once, or skips over parts of a page. | [Demo](selection/polyfill/demo.html) | [Patch](selection/patch/) |

## Archived proposals

Ideas that are no longer worked on, and why each one stopped, are in the
[archive](https://arronei.github.io/CSS-Additions/archive/).

## Patches are provided as is

The patches are experiments, written and updated by [Web Platform Incubator](https://arronei.github.io/web-platform-incubator/).
**They come with no guarantee that they build, work correctly, or are secure.** Some are published before they have been
built or tested, and some are behind the current spec. Each patch's page says where it stands, and "last verified" only
means it was tested on the Chromium revision shown, not that it is free of bugs. Use them in a separate test build, not
in the browser you rely on or in a product.

If a patch breaks, that is useful to know too: please [open an issue](https://github.com/arronei/CSS-Additions/issues).

[Daily patches](daily-patch/) says how the patches are made and how to build one.

## Tests

Each proposal's `tests/` folder holds conformance tests for browsers that implement it. [Tests](tests/) lists them
and says how to run them. To build the specs, see [Building the specs](tools/#building-the-specs).

## About these proposals

> These proposals are general ideas and musings from many years of working on the web platform and its browsers. In that
> time I have seen features shipped with poor or inadequate decisions, and some areas of the platform that never got the
> love or growth I think they deserve. My ideas may fall short too: they may have compatibility problems, or raise
> security, privacy, accessibility, or other concerns I have not thought of. They are here to start or continue a
> conversation about making the web better for users and developers alike. Please treat the specs, polyfills, demos,
> tests, and patches as exploratory work, the beginning of a future design. I hope some of them spark the right
> conversations and the right implementations in the future.

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [CSS Additions](https://github.com/arronei/CSS-Additions) by Arron Eicholz

Building one of these ideas from scratch isn't covered by the license, but a mention would still be appreciated.

Other people's work keeps its own license: Chromium's code in the patches, and the
[test files copied from web-platform-tests](resources/). Earlier versions of this repository keep the license they had.
