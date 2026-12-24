# Try Date and time media queries in Chromium

This folder holds a Chromium patch that implements [Date and time media queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`date-media-queries.patch`](date-media-queries.patch) · <a href="date-media-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=date-media-queries), with the changed files listed on the left |
| Chromium revision | [`1e0e8cc03e61c0029281d3878fa1d25c2400d044`](https://chromium.googlesource.com/chromium/src/+/1e0e8cc03e61c0029281d3878fa1d25c2400d044) |
| Status | Verified 2026-12-18: it applied, built, and passed 7 of 7 tests |
| Runtime flag | `DateMediaQueries` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: web_tests (the proposal's tests and the patch's own): All 7 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Pending: not run yet | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Pending: not run yet | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: Parses author strings (date and time strings, month codes, calendar and holiday names) in C++: every read goes through a bounds-checked cursor that returns 0 past the end, digit counts are fixed, years have at most 6 digits and day counts use int64, integer tokens are clamped before conversion, and the calendar index stored in the node and the thread-local only comes from a lookup in a fixed table. Author time zone names are passed to ICU's TimeZone::createTimeZone, which validates them (unknown names give Etc/Unknown and are rejected). The once-a-second timer is a HeapTaskRunnerTimer on a GC'd object that holds the document weakly and checks Document::IsActive() before calling MediaQueryAffectingValueChanged from its own task, never during style or layout; no script runs during style. No new IPC beyond the existing favicon and theme color updates that media query changes already send, and nothing cross-origin: the clock and time zone are already exposed to the page's script. | [Details](RESULTS.md#security-review) |

## What the patch implements

Implements the date and time media queries in Blink's media query parser and evaluator. The date, time, weekday, month and day range features (with min- and max- forms) and the discrete moon-phase and season features are recognized; date and time take <string> values that are parsed as Temporal's ISO 8601 date, date-time, instant (UTC offset or bracketed time zone, with Temporal's offset check and "compatible" disambiguation), month-day and time strings, with annotations, critical flags and Temporal's date limits. date compares with the current instant, rounded down to a second, or with the current date and time in the system time zone; month compares month codes in code unit order, from integers or month-code idents. calendar(<ident>, <media-condition>) evaluates month and day in any calendar Intl.DateTimeFormat supports, through ICU, with Temporal's month codes (including Hebrew and Chinese leap months), and holiday([region,] name) looks up the spec's registry, region first then the regionless entry, including Gregorian and Orthodox Easter, the Hebrew and Chinese calendar holidays and Hanukkah. moon-phase and season use Meeus chapters 49 and 27 with Delta T, compared by local date, and season's hemisphere comes from the time zone. Unsupported calendars, unknown holidays and regions, and invalid strings make the query unknown. A document that evaluates a date query re-evaluates its media queries just after each whole second, so styles and MediaQueryList change events follow the clock. Everything is gated on the DateMediaQueries runtime feature, implied by the CSSAdditions switch.

### Not implemented yet

- The current instant is read for each feature, not once per evaluation of a document's queries, so queries evaluated across a second boundary can disagree for that evaluation.
- Change detection polls: a document that uses a date query re-evaluates its media queries once a second (just after each whole second), instead of waking only at the next instant a result can change. That also re-sends the favicon and theme color to the browser each second for such documents.
- The southern hemisphere for season is a fixed list of time zones with a negative latitude in zone.tab (plus every Australia/, Antarctica/ and America/Argentina/ zone), not the Time Zone Database's coordinates.
- Time zone names are resolved by ICU, which is case-sensitive and also accepts some non-IANA names (such as GMT+5); Temporal matches IANA names case-insensitively.
- Month codes for calendar() come from ICU's month numbers (mapped for Hebrew and Chinese/Dangi leap months), not from Temporal's own calendar code; a calendar where ICU and V8's Temporal disagree about a date would disagree here too.
- Delta T uses the Espenak-Meeus polynomials; the astronomy is within a minute for dates near the present, as the spec requires, but less accurate far from it.
- Not verified by a build: the ICU calls (icu::Calendar, icu::TimeZone, icu::Locale::setKeywordValue), the generated names from media_feature_names.json5 and css_value_keywords.json5, and that std::string_view table fields and the constinit thread_local pass Chromium's clang plugins were checked by reading only.
- The tests need Temporal in V8 (Temporal.Now), as the proposal's tests do.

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
git fetch origin 1e0e8cc03e61c0029281d3878fa1d25c2400d044
git checkout -b incubator/date-media-queries 1e0e8cc03e61c0029281d3878fa1d25c2400d044
gclient sync
python3 path/to/apply-patches.py path/to/date-media-queries.patch
```

[`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py) runs `git am` for you. The patch stands alone, and you can stack it
with other CSS Additions patches made on the same day: list them all in one command, or run it again for each. Every patch
carries the same **Enable CSS Additions** switch for `chrome://flags`, and where two patches add entries to the same spot in
one of Chromium's lists, the script keeps both. It stops only on a conflict that needs a person.

The patch may also apply to a newer Chromium. If the script stops on a conflict, run `git am --abort` and use the
revision above.

The patch changes these files:

- `chrome/browser/about_flags.cc`
- `chrome/browser/flag-metadata.json`
- `chrome/browser/flag_descriptions.h`
- `third_party/blink/renderer/core/css/DEPS`
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/conditional_exp_node.h`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/date_media_query.cc`
- `third_party/blink/renderer/core/css/date_media_query.h`
- `third_party/blink/renderer/core/css/media_feature_names.json5`
- `third_party/blink/renderer/core/css/media_query_evaluator.cc`
- `third_party/blink/renderer/core/css/media_query_exp.cc`
- `third_party/blink/renderer/core/css/parser/media_query_parser.cc`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/calendar-function.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-change-event.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-evaluation.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-parsing.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/holiday-function.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/moon-phase-and-season.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/support/media-queries.js`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/support/now.js`
- `tools/metrics/histograms/enums.xml`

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
out/Default/chrome --enable-blink-features=DateMediaQueries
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
CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=DateMediaQueries node tools/run-tests.mjs date-media-queries
```

To run them with Chromium's own runner, copy them into `third_party/blink/web_tests/wpt_internal/date-media-queries/` and run:

```sh
vpython3 third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--enable-blink-features=DateMediaQueries wpt_internal/date-media-queries
```

## Changes since the last patch

First patch.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "date-media-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.
