# Screen capture media query

**Stage 0: Proposal.** [What the stages mean](../../process/)

A media feature that lets a page hide personal details while the user shares or records their screen, without the page
ever finding out that a capture is happening.

```css
@media (screen-capture: active) {
  .balance, .message-preview, .api-key {
    color: transparent;
    text-shadow: 0 0 0.6em rgb(0 0 0 / 0.6);
  }
}
```

- **`screen-capture`** is `active` for a visible document whose part of the screen is in a capture the browser makes
  (such as `getDisplayMedia()` or casting), a screen recording the operating system reports, or a mirrored display.
  Assistive technology, tab thumbnails, and screenshots don't count.

## Privacy and security

The feature is always a **protected media feature**. Rules under it can change only paint-only properties, like
`color`, `background-color`, `box-shadow`, and `outline`, and `filter: blur()` on an element with
`will-change: filter`. `display: none` is ignored, and `matchMedia()` always reports
`none`. So:

| Risk | Protection |
| --- | --- |
| Revealing that the user is in a meeting, streaming, or talking to support | Nothing the page can measure changes: not script, layout, resource loading, or timing. |
| Linking documents by the moment a capture starts | No document can observe the moment. |
| Showing the people watching something different from what the user sees | The browser must paint the same thing on the screen and in the capture. |
| Hiding a scam from a fraud team, or abuse from a victim recording evidence | The user can turn the feature off for a capture while it runs, and the browser tells the user when content is hidden. |
| Treating it as copy protection | The spec says it isn't one: screenshots, cameras, and unreported captures aren't covered. |

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A JavaScript implementation, the [Polyfill demo](polyfill/demo.html), tests, and notes on where it differs from the spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |

Page script can't detect captures made by other apps, so the polyfill only sees captures the page starts itself, and
can pretend one. It implements protected evaluation for the page's own `@media` rules.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
