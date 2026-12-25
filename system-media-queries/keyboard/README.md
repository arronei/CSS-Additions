# Keyboard media queries

**Stage 0: Proposal.** [What the stages mean](../../process/)

Media features for whether a hardware keyboard is available and whether an on-screen keyboard is covering the page.

```css
kbd.hint { display: none; }
@media (keyboard: physical) { kbd.hint { display: inline; } }

@media (virtual-keyboard: visible) {
  .bottom-nav, .chat-launcher { display: none; }
}
```

- **`keyboard`** is `physical` when a hardware keyboard is connected and usable, and `none` otherwise. Desktop and laptop
  computers are `physical`, unless the operating system says that the keyboard is folded away or disconnected. Switch devices, braille displays, game controllers, and barcode scanners don't count.
- **`virtual-keyboard`** is `visible` when an on-screen keyboard is typing into the page and covering part of it. It isn't
  set by typing into the browser's address bar, its prompts, or other apps, and it never reveals the keyboard's size.

## Privacy

| Risk | Protection |
| --- | --- |
| A keyboard on a phone is rare, and so identifies the user. | On kinds of devices where fewer than 1 in 100 users have a keyboard connected, the platform default is reported unless the user opts in. |
| Assistive technology input devices could reveal a disability. | They aren't hardware keyboards for this feature. |
| Attaching a keyboard happens at one moment on every site that is open. | Delayed change delivery for `keyboard` (a random delay of up to 10 seconds for each page, at most once a minute), and frame-scoped exposure: cross-origin frames see the platform default. |
| On-screen keyboard size identifies the keyboard app and language. | Only visible or hidden. |
| Frames could learn when the user types into the page around them. | A frame not allowed `virtual-keyboard-state` sees `visible` only when the user is typing into that frame. |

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

> Based on [Keyboard media queries](https://github.com/arronei/CSS-Additions/tree/main/system-media-queries/keyboard) by Arron Eicholz
