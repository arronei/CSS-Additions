# Try Date and time media queries in Chromium

This folder holds a Chromium patch that implements [Date and time media queries](../) natively, behind a runtime flag. Build Chromium
with it to try the proposal without its polyfill and to run its conformance tests against a real implementation.
Project Incubator updates the patch every day so that it still applies to the latest Chromium.

| | |
| --- | --- |
| Patch | [`date-media-queries.patch`](date-media-queries.patch) · <a href="date-media-queries.patch" download>Download</a> |
| View the changes | [Side-by-side diff](https://arronei.github.io/CSS-Additions/diff/?patch=date-media-queries), with the changed files listed on the left |
| Native demo | [Demo](../demo/): checks the browser's own implementation, with no polyfill, and shows pass, fail, or not supported for each behavior |
| Chromium revision | [`37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259) |
| Status | Verified 2026-12-26: it applied, built, and passed 415 of 415 tests |
| Runtime flag | `DateMediaQueries` |

## Checks

Project Incubator publishes a patch as soon as it's written, marked as not built or tested yet, and fills in these
results as they come in, on the revision above. Its
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what each check covers and what none of
them cover yet.

| Check | Result | |
| --- | --- | --- |
| Works: the proposal's tests and the patch's own tests pass | Passed: 415/415 proposal tests; web_tests: All 10 tests ran as expected. | [Details](RESULTS.md#works) |
| Memory safety: no errors under AddressSanitizer | Not passed: 287 tests ran as expected, 2 didn't: New failures: inspector-protocol/emulation/astronomy-holiday-media-queries.js, inspector-protocol/emulation/set-date-media-query-instant.js | [Details](RESULTS.md#memory-safety) |
| No regressions in existing Chromium tests | Not passed: 277 tests ran as expected, 2 didn't: New failures: inspector-protocol/emulation/astronomy-holiday-media-queries.js, inspector-protocol/emulation/set-date-media-query-instant.js | [Details](RESULTS.md#regressions) |
| Performance: no more than 10% slower (coarse screen) | Pending: not run yet | [Details](RESULTS.md#performance) |
| Security review | Passed: the notes are in Details | [Details](RESULTS.md#security-review) |

## What the patch implements

Implements the date and time media queries in Blink's media query parser and evaluator, behind the `DateMediaQueries` runtime feature, implied by the CSSAdditions switch.

**Features and values**

- The `date`, `time`, `weekday`, `month` and `day` range features are recognized, with their `min-` and `max-` forms.
- `date` and `time` take `<string>` values, parsed as Temporal's ISO 8601 strings: date, date-time, instant, month-day and time.
- An instant has a UTC offset or a bracketed time zone, with Temporal's offset check and "compatible" disambiguation.
- A date with a time zone starts where `GetStartOfDay` says, including a day whose midnight a transition skips.
- Annotations, critical flags and Temporal's limits to the nanosecond are supported.
- U+2212 isn't a sign.

**Time zones**

- Names match IANA names in any ASCII case. ICU-only names such as `GMT+5`, and ICU's Java IDs, are rejected.
- A month-day's time zone annotation is parsed but not looked up.

**Comparing**

- A range of two month-days or two times wraps when its lower bound is after the upper one.
- `date` compares with the current instant, rounded down to a second, or with the current date and time in the system time zone.
- `month` compares month codes in code unit order.
- `calendar(<ident>, <media-condition>)` evaluates `month` and `day` through ICU, with Temporal's month codes. It takes the calendars `CanonicalizeCalendar` accepts (not `islamic` or `islamic-rgsa`).

**Clock and updates**

- The clock is read once per evaluation pass: a media query list, a style sheet update, or the `MediaQueryList` pass.
- A document that evaluates a date query re-evaluates its media queries just after each whole second, so styles and `MediaQueryList` change events follow the clock.
- A document without script (a sandboxed frame without `allow-scripts`, or script turned off) is a reduced clock context: it uses UTC, the instant is rounded down to a minute, and queries re-evaluate each whole minute.

**DevTools**

- A new experimental DevTools command, `Emulation.setDateMediaQueryInstant`, gives a page an emulated instant that stands still.

### Not implemented yet

- The WebDriver BiDi command emulation.setDateMediaQueryInstant itself isn't implemented: BiDi commands are mapped onto CDP by the chromium-bidi mapper (and ChromeDriver), outside this patch.
  - The patch adds the CDP command it would map onto, Emulation.setDateMediaQueryInstant { instant?: string }, handled in Blink's InspectorEmulationAgent; contexts and userContexts would be the mapper's job (one CDP call per top-level target).
  - It sets the instant of the renderer's Page, so a client must send it to each out-of-process iframe's target too, as it does for the other Emulation commands.
  - That the browser side forwards the new command to the renderer (as it does for setTimezoneOverride) is unverified.
- The emulated instant is rounded down to a whole second, like the system clock (the spec can be read either way: tests/REQUIREMENTS.md, Ambiguity 6).
- Change detection polls: a document that uses a date query re-evaluates its media queries just after each whole second (each whole minute in a reduced clock context), instead of waking only at the next instant a result can change.
  - Every boundary, including (date > "X") one second after a whole-second X, falls on one of these wake-ups.
  - Each re-evaluation also re-sends the favicon and theme color to the browser.
- One current instant per evaluation: the clock is read once inside each MediaQueryEvaluator::Eval of a list or condition, StyleEngine::MediaQueryAffectingValueChanged, StyleEngine::UpdateActiveStyle and MediaQueryMatcher::MediaFeaturesChanged. Two evaluations outside those passes (for example a `<source media>` and a separate matchMedia() call) read the clock separately.
- Reduced clock context: only documents whose scripting is disabled (sandbox without allow-scripts, the user's or DevTools' setting). Chrome has no mode that hides the time zone from script, so the spec's other conditions never apply. The preload scanner's cached media values have no document, so they use the system clock and time zone until the main thread evaluates the query again.
- Time zone names are matched against ICU's system time zone IDs, minus a fixed list of ICU's three-letter Java IDs and SystemV/ IDs; that is ICU's copy of the IANA database, not V8's list of Temporal's available named time zones. A UTC offset in a string with a named time zone must equal the zone's offset to the nanosecond; Temporal accepts an offset written to the minute that rounds to a sub-minute historical offset.
- Month codes for calendar() come from ICU's month numbers (mapped for Hebrew and Chinese/Dangi leap months), not from Temporal's own calendar code, except the Chinese and Dangi calendars from 1900 to 2100, which come from a table of Temporal's dates; outside those years, and in any other calendar where ICU and V8's Temporal disagree about a date, they disagree here too.
- moon-phase, season and holiday() moved to the astronomy-holiday-media-queries proposal and are no longer in this patch.
- Not verified by a build: the new ICU calls (TimeZone::createTimeZoneIDEnumeration, StringEnumeration::snext, TimeZone::getCanonicalID with isSystemID, TimeZone::getGMT), the `HeapHashMap<WeakMember<Page>, int64_t>`, the generated protocol handler signature for setDateMediaQueryInstant, LocalDOMWindow::CanExecuteScripts from style code, and the `base::span<const uint32_t>` over the Chinese and Dangi tables were checked by reading only.
- The tests need Temporal in V8 (Temporal.Now), as the proposal's tests do. date-clock-change-manual.html is a manual test, which run_web_tests.py doesn't run.
- Date strings are re-parsed on every evaluation, and a [time zone] name not in the database's own case scans ICU's zone list; with the once-a-second re-evaluation, a page with thousands of such queries only slows itself.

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
git checkout -b incubator/date-media-queries 37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259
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
- `third_party/blink/public/devtools_protocol/domains/Emulation.pdl`
- `third_party/blink/renderer/core/css/DEPS`
- `third_party/blink/renderer/core/css/build.gni`
- `third_party/blink/renderer/core/css/css_value_keywords.json5`
- `third_party/blink/renderer/core/css/date_media_query.cc`
- `third_party/blink/renderer/core/css/date_media_query.h`
- `third_party/blink/renderer/core/css/media_feature_names.json5`
- `third_party/blink/renderer/core/css/media_query_evaluator.cc`
- `third_party/blink/renderer/core/css/media_query_exp.cc`
- `third_party/blink/renderer/core/css/media_query_matcher.cc`
- `third_party/blink/renderer/core/css/parser/media_query_parser.cc`
- `third_party/blink/renderer/core/css/style_engine.cc`
- `third_party/blink/renderer/core/inspector/inspector_emulation_agent.cc`
- `third_party/blink/renderer/core/inspector/inspector_emulation_agent.h`
- `third_party/blink/renderer/core/inspector/inspector_protocol_config.json`
- `third_party/blink/renderer/platform/runtime_enabled_features.json5`
- `third_party/blink/web_tests/inspector-protocol/emulation/set-date-media-query-instant-expected.txt`
- `third_party/blink/web_tests/inspector-protocol/emulation/set-date-media-query-instant.js`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/README.md`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/REQUIREMENTS.md`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/baseline-passes.json`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/calendar-function.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-change-boundary.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-change-event.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-clock-change-manual.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-comparison.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-evaluation.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-parsing.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-range-wrap.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-reduced-clock.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/date-rules.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/edge-cases.html`
- `third_party/blink/web_tests/wpt_internal/date-media-queries/support/date-queries.js`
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

Brought up to the proposal's rewritten tests (415 subtests in 9 files, plus a manual page) and the spec as it is now.

**What changed**

- Ranges of month-days and of times whose lower bound is after the upper one now wrap (#wrapping).
- Added the reduced clock context: documents without script use UTC and an instant rounded down to a minute (#reduced).
- The clock is now read once per evaluation pass, not once per feature (#now).
- Added the emulated instant (#automation) as an experimental CDP command, `Emulation.setDateMediaQueryInstant`, with an inspector-protocol test; the BiDi mapping is a gap.
- Strings:
  - U+2212 is no longer a sign.
  - Time zone names match IANA names in any ASCII case and ICU-only names (GMT+5, PST) are rejected.
  - A month-day's time zone is parsed and not looked up.
  - Calendars islamic and islamic-rgsa are rejected, as `CanonicalizeCalendar` rejects them.
  - An instant one nanosecond past Temporal's limit is rejected.
  - A date with a time zone starts at the transition when midnight is skipped, even when the skipped time begins before midnight.
- The restyle timer still wakes after every whole second (every minute in a reduced clock context), which covers the boundary one second after a whole-second (date > "X").
- Removed moon-phase, season and `holiday()`, which moved to astronomy-holiday-media-queries, with their keywords and tests.
- `calendar(chinese)` and `calendar(dangi)` now give Temporal's dates (ICU4X's) for the years whose new year is in 1900 to 2100, from a table, instead of ICU4C's, which starts some months a day off (the Chinese new year of 2027 and 2030, months in 2012, 2018, 2057 and 2070, and Dangi months in 2017, 2051 and 2097); outside those years they still use ICU4C.

**Tests**

- The inspector-protocol test checks 2027-02-06, 2030-02-03 and a Dangi date.

## Feedback

Report problems with the patch, such as a crash or a difference from the spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues) with "date-media-queries patch" in the title. Say which patch and revision you used. Feedback on
the design goes in the proposal's issues too, without "patch" in the title.

## License and credit

You can use, change and share the patch under the [BSD 3-Clause License](https://github.com/arronei/CSS-Additions/blob/main/LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Date and time media queries](https://github.com/arronei/CSS-Additions/tree/main/date-media-queries) by Arron Eicholz

Chromium's own code in it stays under [Chromium's license](https://chromium.googlesource.com/chromium/src/+/main/LICENSE).
