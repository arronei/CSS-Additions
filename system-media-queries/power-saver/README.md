# Reduced power preference media query

**Stage 0: Proposal.** [What the stages mean](../../process/)

A media feature that reports when the device is saving power, as Low Power Mode, Battery Saver, and Energy Saver do,
so pages can do less.

```css
@media (prefers-reduced-power: reduce) {
  .hero video { display: none; }
  .hero { background-image: url(hero-still.jpg); }
  .spinner, .confetti { animation: none; }
}
```

- **`prefers-reduced-power`** is `reduce` when an operating system or browser power-saving mode is on, and
  `no-preference` otherwise. It is never a battery level, and it isn't `reduce` just because the device is on battery.

## Privacy

| Risk | Protection |
| --- | --- |
| The Battery Status API showed that battery changes can link a user's visits to different sites. | Delayed change delivery: a hidden page learns of a change only when it becomes visible; a visible one, with all of its frames, after a random delay of up to 60 seconds, and at most once every 10 minutes. |
| A mode that turns on at 20% suggests the battery level, which can be exploited in pricing. | Only a mode, never a level. The user can turn the feature off, or report `reduce` at all times. |
| A style sheet can report the value without script. | Private browsing modes and documents with script disabled always see `no-preference`. |

The feature isn't restricted in cross-origin frames, because embedded ads and video use much of a page's energy.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A JavaScript implementation, the [Polyfill demo](polyfill/demo.html), tests, and notes on where it differs from the spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |

Browsers don't expose power-saving modes to script, so the polyfill can't read the real mode. It implements the
feature's delayed change delivery and lets a page pretend the mode is on, to try its styles.

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
