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

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Window focus media query](https://github.com/arronei/CSS-Additions/tree/main/system-media-queries/window-focus) by Arron Eicholz
