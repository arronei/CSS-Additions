# Date and time media queries

**Stage 0: Proposal.** [What the stages mean](../process/)

Media queries that test the current date and time, written with the ISO 8601 strings that
[Temporal](https://tc39.es/proposal-temporal/) parses.

```css
@media ("2026-09-09" <= date <= "2026-09-15") { .sale-banner { display: block; } }
@media (date >= "--12-20") or (date <= "--01-05") { body { background-image: url(snow.svg); } }
@media (time >= "18:00") { :root { --accent: orange; } }
@media (date >= "2026-11-27T09:00[America/New_York]") { .buy-now { display: inline-block; } }

@media (month: 11) and (weekday: thursday) and (22 <= day <= 28) { … }
@media calendar(hebrew, (month: M07) and (15 <= day <= 22)) { … }
@media (weekday >= saturday) { … }
@media ("--12-20" <= date <= "--01-05") { … }
```

- **`date`** compares with a date (`"2026-09-09"`), a date and time (`"2026-11-27T09:00"`), a moment in a time
  zone (`"2026-11-27T09:00[America/New_York]"` or `"…Z"`), or a month and day of every year (`"--12-25"`).
- **`time`** compares with a local time of day (`"18:00"`).
- **`weekday`**, **`month`**, and **`day`** describe rules such as "the fourth Thursday of November".
- **`calendar()`** makes `month` and `day` follow another calendar, such as `hebrew` or `chinese`.
- **Ranges wrap.** A range of month-days or of times whose lower bound is after its upper bound goes around the end
  of the year or midnight, so `("--12-20" <= date <= "--01-05")` and `("22:00" <= time < "06:00")` mean what they say.
- **Documents without script learn less.** Where script is off, or the browser hides the time zone from script, the
  queries are evaluated in UTC to the minute, so a style sheet can't report the user's time zone.
- **Testable.** A WebDriver BiDi command sets the instant the queries see.
- **Moon phases, seasons, and holidays** were part of this proposal and are now
  [a proposal of their own](../astronomy-holiday-media-queries/), built on this one. This one is clock and calendar
  arithmetic only.

The proposal changes the media query grammar in two places: `<mf-value>` accepts `<string>`, and `<media-in-parens>`
accepts `calendar()`. Browsers without support treat these queries as unknown, so they never match.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A working JavaScript implementation, with notes on where it differs from the spec; the [Polyfill demo](polyfill/demo.html); self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=date-media-queries), and the [patch file](patch/date-media-queries.patch). |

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
