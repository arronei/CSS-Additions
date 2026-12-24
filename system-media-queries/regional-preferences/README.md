# Regional preference media queries

**Stage 0: Proposal.** [What the stages mean](../../process/)

Media features for the user's clock, units, temperature scale, and first day of the week, so a page can show them the
way the user reads them without script.

```css
.h23, .celsius, .km { display: none; }
@media (hour-cycle: h23) { .h12 { display: none; } .h23 { display: inline; } }
@media (temperature-unit: celsius) { .fahrenheit { display: none; } .celsius { display: inline; } }
@media (measurement-system: metric) { .miles { display: none; } .km { display: inline; } }
@media (first-day-of-week: monday) { .month .sun { order: 7; } }
```

- **`hour-cycle`** is `h12` or `h23`, the clock that `Intl.DateTimeFormat` uses. The rare `h11` and `h24` are combined with them.
- **`measurement-system`** is `metric`, `uksystem`, or `ussystem`, from the `-u-ms-` keyword or CLDR.
- **`temperature-unit`** is `celsius` or `fahrenheit`, from the `-u-mu-` keyword or CLDR.
- **`first-day-of-week`** is `monday` through `sunday`, as `Intl.Locale.prototype.getWeekInfo()` reports.

## Privacy

| Risk | Protection |
| --- | --- |
| Settings that differ from the locale's defaults can suggest where the user comes from. | The values must match what `Intl` gives script in the same document. A setting from the operating system may show only where script can see that `Intl` applies it, which today is only the clock. |
| A style sheet could report the settings without script. | Where script is disabled, and in private browsing, the values come only from the `Accept-Language` locale, which every request already sends. |
| A change could link documents. | The values are fixed when the document is created. |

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
