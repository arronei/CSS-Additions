# Moon phase, season, and holiday media queries

**Stage 0: Proposal.** [What the stages mean](../process/)

Media features that follow astronomy, and a function that names a holiday. They build on
[date and time media queries](../date-media-queries/), which this proposal needs.

```css
@media (moon-phase: full-moon) { .sky { background-image: url(full-moon.svg); } }
@media (season: winter) { :root { --accent: steelblue; } }

@media holiday(us, thanksgiving) { .banner { display: block; } }
@media holiday(easter) { .eggs { display: block; } }
```

- **`moon-phase`** is one of eight phases. The four principal phases match on the local date they fall on.
- **`season`** is the astronomical season. The hemisphere comes from the time zone, not from the user's location.
- **`holiday()`** names a holiday from the spec's registry, optionally for a region: `holiday(ca, thanksgiving)`.
  The author chooses the region, and the user's own region plays no part.

These were part of date and time media queries. They are separate because they need more than a clock:

- **An ephemeris.** The Moon and the seasons have to be placed within a minute, in every engine.
- **A registry.** Someone has to decide which holidays are in it. The spec proposes rules for that (eligibility by
  whether the date can be calculated, regions from public data, names that don't change meaning) and lists as open
  who would maintain it. The registry today is one person's short list and is uneven, and the spec says so.
- **Each can be dropped.** The spec says what a smaller proposal would keep: only what authors can't write for
  themselves with the date features, which is Easter, the Moon, and the seasons.

Browsers without support treat these queries as unknown, so they never match.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and one by eye. |
| [polyfill/](polyfill/) | A working JavaScript implementation that extends the date and time polyfill, with notes on where it differs from the spec; the [Polyfill demo](polyfill/demo.html); self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=astronomy-holiday-media-queries), and the [patch file](patch/astronomy-holiday-media-queries.patch). |

The Chromium patch for [date and time media queries](../date-media-queries/patch/) was written before the split and
implements these features too.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
