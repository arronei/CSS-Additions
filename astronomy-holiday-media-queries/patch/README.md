# Try Moon phase, season, and holiday media queries in Chromium

This folder holds a Chromium patch that implements [Moon phase, season, and holiday media queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`astronomy-holiday-media-queries.patch`](astronomy-holiday-media-queries.patch) · <a href="astronomy-holiday-media-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=astronomy-holiday-media-queries), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | **Latest run 2026-12-26 on Chromium 37b5b9c89f:** didn't pass works, memory, regressions; see the results page. Last verified 2026-12-26. |
| Runtime flag | `AstronomyHolidayMediaQueries` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Not passed: 245/245 proposal tests; web_tests: 6 tests ran as expected, 1 didn't: New failures: wpt_internal/astronomy-holiday-media-queries/edge-cases.html | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 283 tests ran as expected, 3 didn't: New failures: wpt_internal/astronomy-holiday-media-queries/edge-cases.html, inspector-protocol/emulation/set-date-media-query-instant.js, inspector-protocol/emulation/astronomy-holiday-media-queries.js | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 277 tests ran as expected, 2 didn't: New failures: inspector-protocol/emulation/set-date-media-query-instant.js, inspector-protocol/emulation/astronomy-holiday-media-queries.js | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Adds the `moon-phase` and `season` media features and the `holiday()` function to Blink's media queries, behind the `AstronomyHolidayMediaQueries` runtime feature, implied by the CSSAdditions switch.

**Depends on**

- This patch is stacked on the date-media-queries patch, and shares its clock, emulated instant and once-a-second timer.

**Syntax**

- `moon-phase` and `season` are discrete features with the spec's keywords, and are always true in a boolean context.
- `holiday( [ <ident> , ]? <ident> )` takes an optional two-ASCII-letter region and a name from the registry, matched ignoring ASCII case.
- The region's own entry is used first, then the one without a region. Anything else is unknown (general-enclosed).

**Dates and calendars**

- The principal phases of the Moon, the equinoxes and the solstices come from Meeus's chapters 49 and 27.
- Holidays use the ISO calendar inside `calendar()`.
- Easter and Orthodox Easter follow the spec's algorithms.
- Hebrew and Chinese dates come from the date patch's `CalendarISOToDate`. Its Chinese dates are Temporal's from 1900 to 2100 (ICU4C's are a day off in 2027 and 2030).

**Clock, time zone and hemisphere**

- Dates are in the current time zone. The current instant is read once per evaluation pass and shared with the date features, or is the emulated instant of `Emulation.setDateMediaQueryInstant`.
- A reduced clock context, such as a sandboxed frame without script, uses UTC and so the northern hemisphere.
- The hemisphere is southern for the time zones the tests list as south of the equator, `America/Coyhaique` included.
- A document that uses any of these re-evaluates its media queries with the date patch's once-a-second timer.

### Not implemented yet

- Needs the date-media-queries patch (stacked on it) and its DateMediaQueries feature for calendar(), which the tests use around these features. With AstronomyHolidayMediaQueries alone, moon-phase, season and holiday() work, but calendar(…) around them is unknown.
- The hemisphere comes from a fixed list of 150 southern time zone names (the tests' list, from the Time Zone Database 2026f), not from the latitudes of the database ICU was built with; a zone not in the list is northern, and links aren't resolved (Africa/Asmera, Pacific/Ponape, Pacific/Truk and Pacific/Yap are northern, as the polyfill has them; the spec's letter makes them southern, see tests/REQUIREMENTS.md Ambiguity 1). America/Coyhaique is southern only if ICU's time zone data knows it.
- The lunar new year and the mid-autumn festival use the date patch's Chinese calendar: Temporal's dates from a table for 1900 to 2100, and ICU4C's, which can be a day off, outside those years.
- Meeus's methods put the principal phases within about a minute and the equinoxes and solstices within about 72 seconds of the JPL ephemeris from 2025 to 2045 (the spec asks for one minute); Delta T is the Espenak-Meeus polynomial, so far from the present the instants drift further.
- The holiday registry is compiled in, as the spec's table; the spec's open issues (meteorological seasons, ranges around a holiday, more regions) aren't implemented.
- holiday() reads its date through a scope that MediaQueryEvaluator opens while it evaluates a condition; anywhere else a holiday() node is evaluated (no such caller today) it is unknown.
- Not verified by a build: the new file's use of String::Utf8() for time zone IDs, std::ranges::is_sorted in a static_assert over std::string_view, icu::TimeZone::getGMT()->clone() and String(entry.calendar.data()) were checked by reading only.
- The tests need Temporal in V8, as the proposal's do.
  - clock-change-manual.html is a manual test, which run_web_tests.py doesn't run.
  - The automated tests can only see the current date, so the fixed-date checks (lunar new year 2027 and 2030, Coyhaique, the reduced clock context's hemisphere) are in inspector-protocol/emulation/astronomy-holiday-media-queries.js, which uses the date patch's Emulation.setDateMediaQueryInstant and Emulation.setTimezoneOverride.
- Each holiday(hanukkah) evaluation can create several ICU Hebrew calendars, and each moon-phase evaluation runs about 20 phase series; a page with many such queries costs CPU each second.

## Before you start

You need a Chromium checkout that builds. Follow Chromium's
[Get the code](https://www.chromium.org/developers/how-tos/get-the-code/) guide for your platform. A first build
takes hours and needs about 100 GB of disk. These GN args keep the build smaller and faster:

```
is_debug = false
dcheck_always_on = true
is_component_build = true
symbol_level = 1
blink_symbol_level = 0
v8_symbol_level = 0
```

## Apply the patch

In your Chromium `src` folder, start a branch at the revision the patch was made against, then apply it with `git am`,
which keeps the patch's commit message and author:

```sh
git fetch origin 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
git checkout -b incubator/astronomy-holiday-media-queries 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
gclient sync
python3 path/to/apply-patches.py path/to/astronomy-holiday-media-queries.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other CSS Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable CSS Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `third_party/blink/renderer/core/css/DEPS`
- `third_party/blink/renderer/core/css/astronomy_media_query.cc`
- `third_party/blink/renderer/core/css/astronomy_media_query.h`
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/date_media_query.cc`
- `third_party/blink/renderer/core/css/date_media_query.h`
- `third_party/blink/renderer/core/css/media_feature_names.json5`
- `third_party/blink/renderer/core/css/media_query_evaluator.cc`
- `third_party/blink/renderer/core/css/media_query_exp.cc`
- `third_party/blink/renderer/core/css/parser/media_query_parser.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/inspector-protocol/emulation/astronomy-holiday-media-queries-expected.txt`
- `third_party/blink/web_tests/inspector-protocol/emulation/astronomy-holiday-media-queries.js`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/README.md`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/clock-change-manual.html`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/holiday-function.html`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/media-rules.html`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/moon-phase-and-season-dates.html`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/moon-phase-and-season.html`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/parsing.html`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/reduced-clock.html`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/support/holidays.js`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/support/media-queries.js`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/support/now.js`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/support/queries.js`
- `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/support/sky.js`

## Build

```sh
autoninja -C out/Default chrome
```

To run the tests with Chromium's own runner, also build `blink_tests`.

## Turn on the feature

The feature is off until you turn it on. In your build of Chrome, open `chrome://flags`, search for
**Enable CSS Additions**, set it to Enabled, and restart. That one switch turns on every CSS Additions proposal whose patch
you applied.

To turn on only this proposal, or in `content_shell`, which has no flags page, use its Blink feature from the command
line:

```sh
out/Default/chrome --enable-blink-features=AstronomyHolidayMediaQueries
```

On Windows the browser is `out\Default\chrome.exe`, and on macOS it is
`out/Default/Chromium.app/Contents/MacOS/Chromium`.

## Try it

- [Demo](../polyfill/demo.html?polyfill=off): open it in your build with the flag on. This link turns the polyfill off,
  so what you see comes from the patch, and the badge in the corner says whether your build implements the feature.
- [Spec](../spec/): what the feature should do.
- [Polyfill](../polyfill/): compare your build against it in another browser.

## Run the tests

Run the proposal's [tests](../tests/) against your build:

```sh
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=AstronomyHolidayMediaQueries node tools/run-tests.mjs astronomy-holiday-media-queries
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/astronomy-holiday-media-queries/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=AstronomyHolidayMediaQueries wpt_internal/astronomy-holiday-media-queries
```

## Changes since the last patch

First patch.

- moon-phase, season and `holiday()` moved here from the date-media-queries patch (saved as incubator-saved/date-astronomy) and were brought up to the reviewed tests (245 subtests in 6 files, plus a manual page), on top of the current date patch: they share its one clock read per evaluation and its reduced clock context, so a sandboxed frame without script gets UTC and the northern hemisphere, not the user's time zone.
- America/Coyhaique (and the rest of the tests' southern list) is southern.
- The lunar new year and the mid-autumn festival follow Temporal's Chinese calendar (February 6, 2027 and February 3, 2030), not ICU4C's.
- Links such as Africa/Addis_Ababa keep their own hemisphere.
- The flag is split from `DateMediaQueries` into `AstronomyHolidayMediaQueries`, because the proposals are separate and each can be accepted or dropped alone.
- Rebased onto the date patch that now gives `calendar(chinese)` Temporal's dates from 1900 to 2100: the Chinese tables moved there, and `holiday(lunar-new-year)` and `holiday(mid-autumn-festival)` use `calendar()`'s lookup, so they agree with `calendar(chinese, …)` in every year.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "astronomy-holiday-media-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Moon phase, season, and holiday media queries](https://github.com/arronei/CSS-Additions/tree/main/astronomy-holiday-media-queries) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
