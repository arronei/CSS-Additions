# Moon phase, season, and holiday media queries polyfill

A working JavaScript implementation of [Moon Phase, Season, and Holiday Media Queries](../spec/index.bs). It exists to
show that the spec's behavior can be built and is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [astronomy-holiday-media-queries.js](astronomy-holiday-media-queries.js) | The polyfill. It adds `moon-phase`, `season`, and `holiday()` to the [Date and Time Media Queries polyfill](../../date-media-queries/polyfill/), which it needs. |
| [demo.html](demo.html) | Every moon phase, season, and a set of holidays as live `@media` rules, with a control to pretend it's another date or time zone. |
| [test.html](test.html) | Self-checking tests for the normative behavior. Open the page and it prints `PASS`/`FAIL` lines. |

## Use it

```html
<script src="../../date-media-queries/polyfill/date-media-queries.js"></script>
<script src="astronomy-holiday-media-queries.js"></script>
<style>
  @media (moon-phase: full-moon) { .sky { background-image: url(full-moon.svg); } }
  @media holiday(us, thanksgiving) { .banner { display: block; } }
</style>
```

Both polyfills need `Temporal`. The first one rewrites `@media` rules, and this one tells it how to evaluate the two
features and the function, through `DateMediaQueries.extend()`. To try another date, use
`DateMediaQueries.pretend()`, as that polyfill's page says.

## Run the tests

```sh
chrome --headless=new --virtual-time-budget=3000 --dump-dom astronomy-holiday-media-queries/polyfill/test.html | grep -E "PASS|FAIL"
```

All 7 tests pass in Chrome 158.

## Spec-to-code map

| Spec section | Code |
| --- | --- |
| 3.1 `moon-phase` | `moonPhase`, `phaseJDE` |
| 3.2 `season` | `season`, `seasonJDE`, `SOUTH` |
| 4.1 `holiday()` | `holidayFunction` |
| 4.2 Holiday registry | `HOLIDAYS`, `easter`, `orthodoxEaster` |

## Where the polyfill differs from the spec

1. **Hemisphere.** The list of southern time zones was generated from tzdb 2026d. A zone added later counts as
   northern until the list is regenerated.
2. **Delta T.** Astronomical times use a fixed 69-second Delta T, which is accurate enough for the 2020s and 2030s.
3. The limits of the [Date and Time Media Queries polyfill](../../date-media-queries/polyfill/README.md) apply too.

## Notes for browser engines

- **Ephemeris.** Chapters 27 and 49 of Meeus, *Astronomical Algorithms*, meet the spec's one-minute tolerance for
  dates near the present. The phase and season instants change slowly, so a table of them can be cached for a year.
- **Registry.** Every entry except Easter and Hanukkah is a media condition, so the registry can be data.
