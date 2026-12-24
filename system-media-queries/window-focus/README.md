# Window focus media query

**Stage 0: Proposal.** [What the stages mean](../../process/)

A media feature for whether the window showing the page is the one the user is using, so web apps can dim their title
bars and selections in the background, as native apps do.

```css
@media (window-focus: inactive) {
  .title-bar { background-color: #e5e7eb; color: #6b7280; }
  ::selection { background-color: #d1d5db; }
}
```

- **`window-focus`** is `active` when the page's top-level window has system focus, and `inactive` otherwise.
  `(window-focus)` means active. A background tab, a minimized window, and typing in the address bar make it `inactive`.

## Privacy

| Risk | Protection |
| --- | --- |
| Attention: how long the user looked at the page. | Top-level documents already get this from `focus` and `blur` events. The feature changes in the same task, before the first of them, so it adds nothing, not even more precise timing. |
| Trackers in cross-origin frames could link two windows by the moment focus moves between them. | Frame-scoped exposure through the `window-focus-state` policy. Frames not allowed it see what `document.hasFocus()` already tells them: whether focus is inside the frame. |
| An email could measure reading time with no script. | Where scripting is disabled, the feature is always `active`. |

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A JavaScript implementation, the [Polyfill demo](polyfill/demo.html), tests, and notes on where it differs from the spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
