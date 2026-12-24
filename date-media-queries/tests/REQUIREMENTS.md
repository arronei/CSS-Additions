# Date and time media queries: requirements and tests

Every testable requirement in the [Date and Time Media Queries spec](https://arronei.github.io/CSS-Additions/date-media-queries/spec/),
section by section, with the subtests that check it: the grammar, the current date and time, reduced clock contexts,
automation, date and time strings, the five media features, ranges that wrap, `calendar()`, and the places the
introduction and #alt-home say the queries work. Rows marked "Derived" follow from Media Queries, CSS Syntax, or CSSOM
rather than from a sentence of this spec.

How it's checked: **automated** (testharness.js, no input) or **manual** (a person, with
[date-clock-change-manual.html](date-clock-change-manual.html), whose steps check by script that the feature is present
and that the change they ask for has happened, or with the [native demo](../demo/)).

**How the tests work with the real clock.** A test can't set the clock, so each expected result is worked out with
`Temporal` from the current date and time when the queries are evaluated, and the values compared with are built around
it: this second and the ones beside it, today and the days beside it, the same moment in other time zones. The helpers
in [support/now.js](support/now.js) keep that right at midnight, at the end of a month or year, on a leap day, and when
daylight saving time starts or ends: a synchronous check runs again if the second changed while it ran, and an
asynchronous one waits until the next minute is far enough away, because dates, time zone offsets, and every boundary
the tests write to the minute change only at the start of a minute.

**What depends on the date.** Most rules about dates are checked on any day, some with queries that are always true:
`("--03-01" <= date <= "--02-29")` wraps around the whole year, but is false on most days in a user agent that turns
February 29 into March 1. Two things show only on some days. A month's code differs from its number only from the leap
month to the end of a leap year (in the Hebrew calendar, next from February 8 to October 1, 2027). And `date` equals
`"--02-29"` only on February 29.

**The time zone matters.** On a computer in UTC, a user agent that ignores the local time zone, or gives a document
without script local time, passes. Run the tests in another time zone; Chromium's web tests run in America/Los_Angeles.

Summary: 79 requirements. **63 covered** (3 of them, DT-15, DT-16, and DT-20, only by the manual page), **5
partly** (DT-7, DT-10, DT-11, DT-12, DT-71, each saying what is untested and why), **5 gaps** (DT-24 to DT-28, the
#automation section, which needs WebDriver BiDi tests), **3 untestable** (DT-21, DT-22, DT-76), **3 n/a**
(DT-77 to DT-79).

Before this work, the tests had 132 subtests in 4 files and no requirement list, and 41 of them passed in a browser
without the feature. Now there are 415 subtests in 9 automated files, and a manual page with 4 steps. In a stock browser
1 passes, a no-regression guard listed in [baseline-passes.json](baseline-passes.json);
`node tools/run-tests.mjs --baseline date-media-queries` exits 0. Every other subtest fails there at a positive assertion
or a precondition, with no harness error or timeout: a subtest that expects "false" or "unknown", which every date query
is without the feature, first checks that a valid query with the same feature or function is known.

Subtest names are quoted as they are, except where "…" stands for the rest; "(guard)" marks the subtest in
baseline-passes.json.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| DT-1 | [#syntax](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#syntax) | `<mf-value>` gains `<string>`, so a media feature can be compared with a string (single or double quotes). | date-parsing.html: every `(date …)` and `(time …)` "… is known" subtest; date-rules.html: "@media rules know valid queries: date and date-time strings" | automated | covered |
| DT-2 | [#syntax](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#syntax) | The media features of Media Queries 5 don't accept strings, so nothing changes for them. | date-parsing.html: "the features of Media Queries still don't accept strings" (guard) | automated | covered |
| DT-3 | [#syntax](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#syntax) | `<media-in-parens>` gains `calendar()`, usable wherever a condition in parentheses is. | calendar-function.html: "calendar() takes any media condition, and combines with other queries"; date-parsing.html: "calendar(hebrew, (month: M07)) is known" and the others; date-rules.html: "@media rules know valid queries: calendar()" | automated | covered |
| DT-4 | [#syntax](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#syntax) | `<general-enclosed>` is chosen only if the input matches none of the others: a valid query is known, and anything the grammar or a value doesn't allow is unknown, so neither it nor its negation matches. | date-parsing.html: every "… is known" and "… is unknown" subtest; date-rules.html: "@media rules know valid queries: …" and "@media rules don't know invalid queries: …" (9 and 8 kinds) | automated | covered |
| DT-5 | [#syntax](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#syntax) | Derived (Media Queries, evaluating): an unknown query doesn't stop the rest of an `or` or a list from matching. | date-parsing.html: "an unknown date query doesn't stop the rest of the query from matching"; date-rules.html: "@media rules combine date queries with and, or, not, and other features" | automated | covered |
| DT-6 | [#syntax](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#syntax) | Derived (Media Queries, CSS Syntax): feature names, keywords, and function names are ASCII case-insensitive; white space, comments, and escapes work as anywhere in CSS. | date-parsing.html: "(DATE >= "2026-09-09") is known", "(/**/date/**/>/**/"2026-09-09"/**/) is known", "CALENDAR(hebrew,(month: M07)) is known", and their neighbours; date-rules.html: "@media rules know valid queries: names, white space, and comments", "… escapes in strings and identifiers" | automated | covered |
| DT-7 | [#syntax](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#syntax) | Derived (CSSOM): a date query serializes to a valid query. | date-parsing.html: "date queries serialize to valid queries" | automated | partly: the spec doesn't say how strings, month codes, and `calendar()` serialize, so only that the result is known is checked (Ambiguity 9) |
| DT-8 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | The current instant is the system's time, rounded down to a whole second. | date-comparison.html: "the fraction of the current second doesn't count for instants, date-times, or times", "date compares with an instant string as the same moment however it is written"; date-evaluation.html: "the current instant is rounded down to a whole second" | automated | covered |
| DT-9 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | The current time zone is the system's, the one script sees; the current date-time, date, and time are the instant in it. | date-comparison.html: "date compares with a date-time to the second, in the current time zone", "time compares with a time of day to the second, in the current time zone"; date-evaluation.html: "date compares with dates in the current time zone" | automated | covered (on a computer whose time zone is UTC, local time and UTC are the same) |
| DT-10 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | When the user agent evaluates media queries for a document, it uses one current instant for all of them, so two queries about the same moment never disagree. | date-change-boundary.html: "queries about the same moment never disagree" (50 pairs of rules written in different ways, summed into one computed value) | automated | partly: rules that read the clock one by one disagree only when a second passes between two reads, which a test rarely sees |
| DT-11 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | When time passing changes a result, the user agent restyles the document, not before the boundary. | date-change-boundary.html: "styles change at the boundary: …" (11 kinds of query), "… a style element with a media attribute", "styles change at both ends of a range"; date-change-event.html: "a change event fires when the current instant passes a boundary in a query" | automated + manual | partly: the change at local midnight, for queries that don't write a time (`weekday`, `month`, `day`, a date, or a month-day), needs `emulation.setDateMediaQueryInstant` or a person (manual step 2) |
| DT-12 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | … and fires `change` at the affected `MediaQueryList` objects. | date-change-boundary.html: "a change event fires at the boundary: …" (11 kinds of query), "change events fire at both ends of a range"; date-change-event.html; native demo "A change event fires when a moment passes, and the page is restyled" | automated + manual | partly: the change at local midnight, for queries that don't write a time (`weekday`, `month`, `day`, a date, or a month-day), needs `emulation.setDateMediaQueryInstant` or a person (manual step 2) |
| DT-13 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | Only at the affected ones: a list whose result stays the same gets no event. | date-change-boundary.html: "no change event fires at a list whose result stays the same" | automated | covered |
| DT-14 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | It should do so within one second. | date-change-boundary.html: every subtest (up to 2 seconds, for a slow computer); date-change-event.html (1.1 seconds) | automated | covered |
| DT-15 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | When the system's time zone changes, results follow it, with a restyle and events. | date-clock-change-manual.html: step 1 | manual | covered (manual only: testdriver.js can't set the time zone, see "Clock and time zone in tests" below) |
| DT-16 | [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | When the system clock changes, results follow it, with a restyle and events. | date-clock-change-manual.html: step 2 | manual | covered (manual only, as the row above) |
| DT-17 | [#reduced](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced), [#privacy](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#privacy) | A document whose scripting is disabled by a sandboxed frame without `allow-scripts` is in a reduced clock context: its time zone is UTC. | date-reduced-clock.html: "without script, the current date and time are in UTC", "without script, the frame's matchMedia() uses the reduced clock too"; native demo "In the frame, the time is UTC" | automated | covered (on a computer whose time zone is UTC it can't tell a user agent that uses local time) |
| DT-18 | [#reduced](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | … and its current instant is rounded down to a whole minute. | date-reduced-clock.html: "without script, the current instant is rounded down to a whole minute"; date-clock-change-manual.html: step 3 | automated + manual | covered |
| DT-19 | [#reduced](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | A query that names an instant still becomes true at that moment, to the minute. | date-reduced-clock.html: "without script, the current instant is rounded down to a whole minute" (the start of this minute is reached and the next one isn't); date-clock-change-manual.html: step 3 (watches the change happen) | automated + manual | covered |
| DT-20 | [#reduced](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | Scripting disabled by the user, in the browser's settings, also gives a reduced clock context. | date-clock-change-manual.html: step 4 | manual | covered (manual only: a page can't turn script off for itself) |
| DT-21 | [#reduced](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | A message shown by a mail client is in a reduced clock context. | — | — | untestable: it depends on the mail client, and a message can't report what it sees |
| DT-22 | [#reduced](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | A document from which the user agent hides or changes the time zone, or withholds it for another reason, is in one. | — | — | untestable: which documents these are is up to the user agent, and there is no API to ask for the mode |
| DT-23 | [#reduced](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | Derived: a document for which none of the conditions holds isn't in one: a sandboxed frame with `allow-scripts` has local time, to the second. | date-reduced-clock.html: "a sandboxed frame with allow-scripts has the local time zone, to the second" | automated | covered |
| DT-24 | [#automation](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#automation) | The current time zone follows WebDriver BiDi's `emulation.setTimezoneOverride`. | — | — | gap: needs a WebDriver BiDi (wdspec) test, see "Clock and time zone in tests" below. By hand: step 1 of the manual page with the time zone set in developer tools |
| DT-25 | [#automation](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#automation) | `emulation.setDateMediaQueryInstant` sets the emulated instant of the top-level traversables that `contexts` or `userContexts` names, from a string that TemporalInstantString matches, and null removes it. | — | — | gap: as the row above |
| DT-26 | [#automation](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#automation) | After the command, media queries are evaluated again for the documents in those traversables. | — | — | gap: as the row above |
| DT-27 | [#automation](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#automation), [#now](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | While there is an emulated instant, it is the current instant, and it stands still. | — | — | gap: as the row above |
| DT-28 | [#automation](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#automation) | The emulated instant doesn't change the clock that script, timers, or the network see. | — | — | gap: as the row above |
| DT-29 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | Step 1: a string that names a time zone in brackets is an instant value, the one ToTemporalZonedDateTime gives, whatever the current time zone. | date-comparison.html: "date compares with an instant string as the same moment however it is written", "date compares with a date-time in a time zone as a moment in that time zone, not in the current one"; date-rules.html: "@media rules with an instant follow the current instant" | automated | covered |
| DT-30 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings), [#example-date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#example-date-strings) | … and with no time, it is the start of that day there. | date-comparison.html: "a date with a time zone and no time is the start of that day there" | automated | covered |
| DT-31 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | … and a time zone that doesn't exist, or an offset that the time zone doesn't have then, throws, so the string isn't a date string. | date-parsing.html: "(date > "2026-09-09T10:30[Mars/Olympus_Mons]") is unknown", "(date > "2026-09-09T10:30-05:00[America/New_York]") is unknown"; date-rules.html: "@media rules don't know invalid queries: instant strings" | automated | covered |
| DT-32 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | Step 2: a string with a UTC offset or `Z` is an instant value. | date-comparison.html: "date compares with an instant string as the same moment however it is written"; date-parsing.html: "(date > "20260909T143000Z") is known" and its neighbours, "(date > "2026-09-09Z") is unknown" (an offset needs a time) | automated | covered |
| DT-33 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | Step 3: a string with a date and a time is a date-time value, in local time. | date-comparison.html: "date compares with a date-time to the second, in the current time zone"; date-rules.html: "@media rules with a date-time follow the current date-time" | automated | covered |
| DT-34 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | … and with no time, a date value. | date-comparison.html: "date compares with a date by its year, month, and day"; date-rules.html: "@media rules with date follow the current date" | automated | covered |
| DT-35 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | … a calendar annotation must name a calendar (CanonicalizeCalendar). | date-parsing.html: "(date = "2026-09-09[u-ca=klingon]") is unknown", "(date = "2026-09-09[u-ca=hebrew]") is known" | automated | covered |
| DT-36 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | … a date or date-time outside Temporal's limits isn't a date string. | date-parsing.html: "(date > "-271821-04-18") is unknown", "(date > "-271821-04-19") is known", "(date > "-271821-04-19T00:00") is unknown", and the upper limits; date-rules.html: "@media rules don't know invalid queries: dates outside the limits of Temporal" | automated | covered |
| DT-37 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | Step 4: a month and day, with or without `--` and a separator, is a month-day value. | date-comparison.html: "date compares with each of the 366 month-days by month and then day"; date-parsing.html: "(date = "--12-25") is known", "(date = "0229") is known", "(date = "--02-30") is unknown" | automated | covered |
| DT-38 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | … its annotations are the ones AnnotatedMonthDay allows: a time zone, which has no effect, and `u-ca=iso8601`. | date-comparison.html: "a time zone annotation on a month-day has no effect"; date-parsing.html: "(date = "--12-25[America/New_York]") is known", "(date = "--12-25[u-ca=hebrew]") is unknown"; date-rules.html: "@media rules with a month-day ignore a time zone annotation on it" | automated | covered (Ambiguity 1) |
| DT-39 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | Step 5: any other string isn't a date string, and makes the feature unknown. | date-parsing.html: the "… is unknown" subtests for `date`; date-rules.html: "@media rules don't know invalid queries: date strings", "… month-day strings" | automated | covered |
| DT-40 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | A calendar annotation doesn't change the date: the fields are ISO 8601 fields. | date-comparison.html: "a calendar annotation doesn't change the date" | automated | covered |
| DT-41 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | Instants, date-times, and dates compare as Temporal compares them; the result is −1, 0, or 1. | date-comparison.html: the first five subtests, with every operator | automated | covered |
| DT-42 | [#date-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-strings) | Month-days compare as dates in 1972, a leap year: `"--02-29"` is valid every year, and March 1 is after it. | date-comparison.html: "date compares with each of the 366 month-days by month and then day"; date-range-wrap.html: "a wrapping range whose bounds meet is true at every moment" (`--03-01` to `--02-29`, and `--02-29` to `--02-28`, in any year), "a range of month-days wraps exactly when its lower bound is after its upper bound" | automated | covered |
| DT-43 | [#time-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#time-strings) | Step 1: `"T"` is added when missing, so `"1225"` is 12:25 and not a date. | date-comparison.html: "time compares with a time of day to the second, in the current time zone" (with and without `T`, in both formats) | automated | covered |
| DT-44 | [#time-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#time-strings) | Step 2: only TimeDesignator and Time: no offset, annotation, date, or white space. | date-parsing.html: "(time = "10:30+01:00") is unknown", "(time = "10:30[u-ca=iso8601]") is unknown", "(time = "24:00") is unknown", and their neighbours; date-rules.html: "@media rules don't know invalid queries: time strings" | automated | covered |
| DT-45 | [#time-strings](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#time-strings) | Step 3: the value is the one Temporal gives; a leap second, `"23:59:60"`, is second 59. | date-comparison.html: "time compares with a time of day to the second, in the current time zone"; date-parsing.html: "(time <= "23:59:60") is known" | automated | covered |
| DT-46 | [#media-features](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#media-features) | The features have a value at all times, so they are always true in a boolean context. | date-parsing.html: "each feature is always true in a boolean context"; native demo "Each feature is true on its own, with no value" | automated | covered |
| DT-47 | [#media-features](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#media-features) | They are range features: `<`, `<=`, `=`, `>=`, and `>` in both orders, and `min-` and `max-`. | date-comparison.html: every subtest runs all 13 forms of each comparison; date-parsing.html: "(min-date) is unknown", "(min-date > "2026-09-09") is unknown", "("2026-09-09" <= date >= "2026-09-01") is unknown" | automated | covered |
| DT-48 | [#date-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-feature) | `date` is less than, equal to, or greater than a date string as the comparison says. | date-comparison.html: the subtests that start with "date compares"; date-evaluation.html: the subtests that start with "date compares" | automated | covered |
| DT-49 | [#date-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#date-feature) | Each comparison in a query parses its own string, so a range can mix kinds. | date-evaluation.html: "date compares with date-times in the current time zone"; date-range-wrap.html: "each bound of a range is compared as its own kind of string", "a range with a year in either bound doesn't wrap"; date-parsing.html: "("2026-09-09" <= date <= "--01-05") is known" | automated | covered |
| DT-50 | [#wrapping](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#wrapping) | A range of two month-days whose lower bound is after its upper bound wraps: it is true on or after the lower bound or on or before the upper. | date-range-wrap.html: "a range of month-days wraps exactly when its lower bound is after its upper bound"; date-rules.html: "@media rules: ranges of month-days and times wrap when the lower bound is after the upper one" | automated | covered |
| DT-51 | [#wrapping](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#wrapping) | The same for two times. | date-range-wrap.html: "a range of times wraps exactly when its lower bound is after its upper bound"; date-evaluation.html: "a range of times whose lower bound is after its upper bound wraps around midnight" | automated | covered |
| DT-52 | [#wrapping](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#wrapping) | Every combination of `<` and `<=`, or of `>` and `>=`, can wrap, with each comparison strict or not as it was written. | date-range-wrap.html: the two subtests above (all 8 forms of each range, with bounds at, just before, and just after now) | automated | covered |
| DT-53 | [#wrapping](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#wrapping) | Equal bounds, two joined conditions, and `min-` with `max-` don't wrap. | date-range-wrap.html: "two conditions, and a range with equal bounds, don't wrap" | automated | covered |
| DT-54 | [#wrapping](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#wrapping) | Only month-days and times wrap: a range between dates, date-times, or instants, or between a date and a month-day, never does. | date-range-wrap.html: "a range with a year in either bound doesn't wrap" | automated | covered |
| DT-55 | [#wrapping](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#wrapping) | … nor do ranges of weekdays, months, or days. | date-comparison.html: "weekday compares with each day as a number from 1 (monday) to 7 (sunday), and its ranges don't wrap", "month and day compare with each month code, month number, and day, and their ranges don't wrap" | automated | covered |
| DT-56 | [#time-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#time-feature) | `time` is the current time, compared with CompareTimeRecord. | date-comparison.html: "time compares with a time of day to the second, in the current time zone"; date-rules.html: "@media rules with time follow the current time"; date-change-boundary.html: "styles change at the boundary: a time" | automated | covered |
| DT-57 | [#weekday-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#weekday-feature) | `weekday` takes the seven names, which stand for 1 (Monday) to 7 (Sunday) and compare as those numbers; its value is the day of the week of the current date. | date-comparison.html: "weekday compares with each day as a number …"; date-evaluation.html: "weekday is the ISO day of the week, from monday (1) to sunday (7)"; date-parsing.html: "(weekday: 1) is unknown" | automated | covered |
| DT-58 | [#month-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#month-feature) | `month` takes an integer from 1 to 99 or a month code, in any case. | date-parsing.html: "(month: 99) is known", "(month: 100) is unknown", "(month: +5) is known", "(month: m05l) is known", "(month: M00L) is known", "(month: M00) is unknown", and their neighbours | automated | covered |
| DT-59 | [#month-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#month-feature) | An integer n is the month code CreateMonthCode(n, false). | date-comparison.html: "month and day compare with each month code, …"; calendar-function.html: "calendar(hebrew): month and day compare with every month code and day" and the same for 12 more calendars | automated | covered |
| DT-60 | [#month-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#month-feature) | The value is the month code of the current date in the date calendar. | calendar-function.html: "calendar(…): month and day compare with every month code and day" (13 calendars) | automated | covered (a user agent that uses the month's number in place of its code is found only between the leap month and the end of a leap year: see "What depends on the date") |
| DT-61 | [#month-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#month-feature) | Month codes compare by code unit order, leap months after the month they follow. | calendar-function.html and date-comparison.html: the subtests in the two rows above (every code from M00L to M13L) | automated | covered |
| DT-62 | [#day-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#day-feature) | `day` takes an integer from 1 up; its value is the day of the month in the date calendar. | date-comparison.html and calendar-function.html: the same subtests; date-parsing.html: "(day: 0) is unknown", "(day < 1000000) is known" | automated | covered |
| DT-63 | [#day-feature](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#day-feature) | `month`, `weekday`, and `day` together describe the nth weekday of a month. | date-comparison.html: "month, weekday, and day together describe the nth weekday of a month" | automated | covered |
| DT-64 | [#calendar-function](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function) | The grammar: an identifier, a comma, and a media condition. | date-parsing.html: "calendar(hebrew (month: 1)) is unknown", "calendar(hebrew, screen and (month: 1)) is unknown", "calendar("hebrew", (month: 1)) is unknown", and the others; date-rules.html: "@media rules don't know invalid queries: calendar()" | automated | covered |
| DT-65 | [#calendar-function](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function) | The date calendar is iso8601 unless `calendar()` says otherwise, and `calendar(iso8601, …)` says that. | calendar-function.html: "calendar(iso8601) is the default calendar, and can be nested in another" | automated | covered |
| DT-66 | [#calendar-function](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function) | The condition is evaluated with that calendar for `month` and `day`; the innermost `calendar()` wins, and nothing outside it changes. | calendar-function.html: "calendar(hebrew) uses the month code and day of the hebrew calendar" and the same for 12 more calendars, "the innermost calendar() wins, and a condition outside calendar() uses the ISO calendar"; date-rules.html: "@media rules with calendar(hebrew) follow the date in that calendar" and 3 more; native demo "The rules for each calendar give the month and day that Temporal gives" | automated | covered |
| DT-67 | [#calendar-function](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function) | It doesn't affect `date`, `time`, or `weekday`. | calendar-function.html: "date, time, and weekday are the same in every calendar" | automated | covered |
| DT-68 | [#calendar-function](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function) | CanonicalizeCalendar: the name is ASCII case-insensitive, and aliases of calendar types work. | calendar-function.html: "calendar() accepts an alias of a calendar type", "calendar(hebrew) uses the month code …" (in uppercase); date-parsing.html: "calendar(HEBREW, (month: M07)) is known" | automated | covered |
| DT-69 | [#calendar-function](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function) | A calendar the user agent doesn't support makes the result unknown, whatever the condition. | calendar-function.html: "an unsupported calendar makes calendar() unknown"; date-parsing.html: "calendar(klingon, (min-width: 0px)) is unknown" | automated | covered |
| DT-70 | [#calendar-function](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function) | The result is the result of the condition, also when that is unknown. | calendar-function.html: "the result of calendar() is the result of its condition, also when that is unknown" | automated | covered |
| DT-71 | [#calendar-function](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function) | The calendar types are the ones `Intl.DateTimeFormat` supports. | calendar-function.html: 13 types and 2 aliases, each only if `Intl.supportedValuesOf('calendar')` has it; date-parsing.html: hebrew, islamic-umalqura, gregory, and chinese must be known | automated | partly: `islamic` and `islamic-rgsa` aren't tested (Ambiguity 2) |
| DT-72 | [#intro](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#intro) | The queries work in the `media` attributes of `<link>`, `<style>`, and `<source>`. | date-rules.html: "<link media> uses date queries", "<style media> uses date queries", "the first <source> whose date query is true is chosen"; date-evaluation.html: "<source media> uses the features"; date-change-boundary.html: "styles change at the boundary: a style element with a media attribute"; native demo | automated | covered |
| DT-73 | [#intro](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#intro) | They work in `matchMedia()`, in `@media` rules, nested or not, and (derived) in `@import`. | every file with `matchMedia()`; date-rules.html: every "@media rules …" subtest, "@import uses date queries"; date-evaluation.html: "style rules use the features" | automated | covered |
| DT-74 | [#intro](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#intro) | Derived (CSSOM): rules follow changes that script makes to `mediaText` and to `media`. | date-rules.html: "rules follow changes that script makes to a date query" | automated | covered |
| DT-75 | [#alt-home](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#alt-home) | The features work unchanged inside `if()`, through `media()`. | date-rules.html: "if(media()) uses date queries" (`assert_implements_optional` on `if()`); native demo "if(media()) in a property" | automated | covered |
| DT-76 | [#alt-home](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#alt-home) | … and inside `@when`. | — | — | untestable for now: no browser implements `@when` |
| DT-77 | [#privacy](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#privacy) | Nothing reveals the user's region or locale. | — | — | n/a: a statement about the design; no feature here has a value that depends on them |
| DT-78 | [#security](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#security) | Date queries don't protect content, fetch, or run script. | — | — | n/a: advice to authors |
| DT-79 | [#open-issues](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#open-issues) | The weekend, kept renderings, and prerendered or cached pages. | — | — | n/a: open questions |

## Clock and time zone in tests

The [#automation](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#automation) section exists because a test
that can't set the clock can't choose a leap day or a time zone change. Its requirements (DT-24 to DT-28) need
WebDriver BiDi tests in Python (web-platform-tests' `webdriver/tests/bidi/emulation/`), because testdriver.js has no
command for the time zone, and the new command exists only in this spec. This repository's runner has neither. When a
browser has the command, these are the tests to write first:

- `emulation.setDateMediaQueryInstant` with an instant in the past and one in the future: every feature, in the page
  and its frames, and `change` events when it is sent; the value stands still for a few seconds; null brings the clock
  back; `contexts` and `userContexts` name what changes; an invalid string is an error; `Date.now()` and
  `Temporal.Now` don't change.
- With it: February 28 and 29, March 1, and December 31 in leap years and others; a Hebrew year with Adar I and Adar II
  and a Chinese one with a leap month (`month` against ordinal months); the hour that a daylight saving change skips or
  repeats; the second before and at each boundary.
- `emulation.setTimezoneOverride` while the page is open: styles and `change` events follow it (DT-15).

## Changes to existing subtests (needs owner approval)

No assertion was removed, weakened, or changed, and no subtest was renamed. These changes add preconditions, and one
repairs a fixture.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| date-parsing.html, the 38 "… is unknown" subtests | Checked only that the query is unknown | First check that a valid query with the same feature or function is known (`valid_counterpart()` in [support/date-queries.js](support/date-queries.js)) | Every date query is unknown without the feature, so all 38 passed in a stock browser |
| date-parsing.html "an unknown date query doesn't stop the rest of the query from matching" | Checked only `or` and a list | First checks that a valid date query is known | Passed in a stock browser |
| calendar-function.html "an unsupported calendar makes calendar() unknown" | Checked three queries | First checks that `calendar(hebrew, (day >= 1))` matches | Passed in a stock browser |
| date-evaluation.html "<source media> uses the features" | `srcset` had a `data:` URL with spaces, which `srcset` splits into a URL and an invalid descriptor, so the source was dropped whatever its `media` was | The spaces are `%20`, so a wrong `media` result picks the source; first checks that a date query matches | It passed in every browser, and couldn't fail |
| date-evaluation.html "a range of times whose lower bound is after its upper bound wraps around midnight", "time compares with the current time in the current time zone" | Ran again only if the date changed, or never | Run again if the second changed. No assertion changed | 06:00, 22:00, or a daylight saving change could pass while they ran, and fail a correct browser |

One existing assertion is stricter than the spec, and is unchanged: date-change-event.html requires the event within
1.1 seconds, and #now says "It **should** do so within one second", so a browser on a slow computer could fail it and
still conform. Proposed: allow 2 seconds, as date-change-boundary.html does.

## Polyfill expected failures

With the polyfill (`node tools/run-tests.mjs --polyfill date-media-queries`), 40 of the 415 subtests pass, and the 375
others are in [polyfill/expected-failures.json](../polyfill/expected-failures.json). None is a limit of script: the
model used for the mutation check below is a script, and passes all of them. The numbers are the differences in
[polyfill/README.md](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Subtests | Label | Why |
| --- | --- | --- |
| All 33 in calendar-function.html, 13 in date-comparison.html, 6 in date-range-wrap.html, 1 in date-change-event.html, 281 in date-parsing.html (all but the guard), 10 in date-evaluation.html | polyfill gap | `matchMedia()` isn't handled (difference 1). The polyfill's results are right for the same queries in `@media` rules, which date-rules.html checks, except in the rows below |
| date-evaluation.html "style rules use the features" | polyfill gap | It reads the style while the page is parsed, and the polyfill rewrites rules when that ends (difference 2) |
| date-change-boundary.html: the 11 "a change event fires at the boundary: …", "change events fire at both ends of a range", "no change event fires at a list whose result stays the same" | polyfill gap | `matchMedia()` again (difference 1) |
| date-change-boundary.html "styles change at the boundary: a style element with a media attribute"; date-rules.html "<link media> …", "<style media> …", "@import …", "the first <source> …", "if(media()) …" | polyfill gap | Only `@media` rules are handled (difference 1) |
| date-rules.html "rules follow changes that script makes to a date query" | polyfill gap | Rules are looked at once a second (difference 2) |
| All 4 in date-reduced-clock.html | polyfill gap | The polyfill doesn't reach into frames (difference 4), and `matchMedia()` isn't handled there or in the page (difference 1) |
| date-rules.html "@media rules know valid queries: escapes in strings and identifiers", "… names, white space, and comments" | polyfill gap | Escapes and comments inside a feature aren't parsed (difference 3) |
| date-rules.html "@media rules know valid queries: month-day strings with a time zone", "@media rules with a month-day ignore a time zone annotation on it" | polyfill bug | Difference 6: any string with a time zone annotation is read as an instant |
| date-rules.html "@media rules don't know invalid queries: dates outside the limits of Temporal" | polyfill bug | Difference 7: `"+275760-09-14"` is read as the month-day September 14 |
| date-rules.html "@media rules know valid queries: weekday, month, and day values" | polyfill bug | Difference 8: `(month: +5)` and `(day: +1)` are unknown |

## Mutation check

The polyfill fails most subtests at `matchMedia()`, so it can't show whether they catch a wrong browser. Instead, a
script that implements the whole spec (`matchMedia()` and its events, every kind of rule and media attribute, `if()`,
and frames without script) stood in for a browser, in a copy of the repository outside it. It passes all 415 subtests. It
also passes them, with its clock and the tests' set to other moments, a few seconds before: midnight on New Year's
Eve (Los Angeles), February 28 and 29 in 2028 (Tokyo, UTC), and February 28, 2027 (London); clocks going forward and
back (New York), by half an hour (Lord Howe Island), and at midnight (Santiago); and in a Hebrew and a Chinese leap
month (Jerusalem, Shanghai), and in Kiritimati and Pago Pago. That run found one mistake in a new subtest, in the
minute before clocks go back, now fixed, and all of them were run again after the fix. Each wrong version below then ran in America/Los_Angeles:

| Wrong implementation | Caught by |
| --- | --- |
| A string with a time zone in brackets is read as local time | date-comparison.html "date compares with an instant string as the same moment …", date-change-boundary.html |
| A date with a time zone and no time is a local date | date-comparison.html "a date with a time zone and no time is the start of that day there" |
| An offset that the time zone doesn't have is used as written | date-parsing.html "(date > "2026-09-09T10:30-05:00[America/New_York]") is unknown" |
| Strings go through `Date.parse()` first | date-parsing.html and date-rules.html, unknown strings |
| A date-time compares by its date only | date-comparison.html "date compares with a date-time to the second, …" |
| A calendar annotation changes the date | date-comparison.html "a calendar annotation doesn't change the date" |
| A month-day is the date in this year (February 29 moves to the 28th) | date-range-wrap.html "a wrapping range whose bounds meet is true at every moment" |
| A month-day with a time zone annotation is rejected | date-parsing.html, date-comparison.html "a time zone annotation on a month-day has no effect" |
| The current instant isn't rounded | date-comparison.html, date-evaluation.html "the current instant is rounded down to a whole second" |
| The current instant is rounded to the nearest second | date-comparison.html "the fraction of the current second doesn't count …" |
| Everything is in UTC | date-comparison.html and date-rules.html (in a time zone other than UTC) |
| An invalid value is false, not unknown | date-parsing.html, every kind |
| An unsupported calendar is false, not unknown | calendar-function.html "an unsupported calendar makes calendar() unknown" |
| `value < feature` isn't turned around | date-comparison.html, every feature |
| No range wraps | date-range-wrap.html |
| Only the `<` form wraps | date-range-wrap.html |
| A wrapping range includes its bounds whatever the operators | date-range-wrap.html |
| A range with equal bounds wraps | date-range-wrap.html |
| A range of dates with years wraps | date-range-wrap.html "a range with a year in either bound doesn't wrap" |
| A range of a date and a month-day wraps | date-range-wrap.html, the same subtest |
| `weekday` counts from Sunday | date-comparison.html "weekday compares with each day …" |
| Leap month codes compare as the month before them | date-comparison.html, calendar-function.html |
| `month` is the month's number in the year, not its code | calendar-function.html "calendar(hebrew): …", but only from February 8 to October 1, 2027, and in other leap years (run with the clock at 2027-05-01) |
| `calendar()` changes `month` but not `day` | calendar-function.html |
| `calendar(hebrew)` starts the day at sunset, which changes `date` and `weekday` | calendar-function.html "date, time, and weekday are the same in every calendar" |
| The outermost `calendar()` wins | calendar-function.html "the innermost calendar() wins, …" |
| No reduced clock context | date-reduced-clock.html |
| A reduced clock context in local time | date-reduced-clock.html "without script, the current date and time are in UTC" |
| A reduced clock context to the second | date-reduced-clock.html "without script, the current instant is rounded down to a whole minute" |
| Every sandboxed frame is a reduced clock context | date-reduced-clock.html "a sandboxed frame with allow-scripts has the local time zone, to the second" |
| Styles change, but no `change` event fires | date-change-boundary.html, date-change-event.html |
| A list gets one `change` event and no more | date-change-boundary.html "change events fire at both ends of a range" |
| Every list gets an event each second | date-change-boundary.html "no change event fires at a list whose result stays the same" |
| The clock is read once every 10 seconds | date-change-boundary.html |
| The browser wakes only at the moment written in the query, when `(date > …)` is still false | date-change-boundary.html "… a comparison that leaves out its bound" |
| The second bound of a mixed range is cut down to a date | date-range-wrap.html "each bound of a range is compared as its own kind of string" |

All 36 are caught, the ordinal month only on dates that can show it.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged, and the tests avoid each case, except where an item says what they assume.

1. **A time zone on a month-day is silently ignored.** #date-strings step 1 says of a string with a bracketed time zone
   that "the string names a time zone" and makes it an instant, but AnnotatedMonthDay in step 4 also allows one, so
   `"--12-25[America/New_York]"` is a valid month-day in *local* time, and so is `"--12-25[Mars/Olympus]"`, since nothing
   looks the name up. An author would expect New York's December 25. The tests follow the steps (for time zones that
   exist). Making it a failure seems better.
2. **Which calendars.** #calendar-function says that the calendar types "are the ones `Intl.DateTimeFormat` supports", but
   its step 1 uses CanonicalizeCalendar, which throws for `islamic` and `islamic-rgsa`: `Intl.DateTimeFormat` accepts those
   (with a fallback), and Temporal in Chrome 159 doesn't. By the steps they are unknown, by the sentence supported.
3. **Calendar names in instant strings.** Step 2 of #date-strings (an offset or `Z`, no brackets) never checks the
   calendar annotation, so `"2026-09-09T10:30Z[u-ca=klingon]"` is valid while the same string without `Z` isn't.
4. **`MediaQueryList.matches` between a boundary and the event.** The spec doesn't say whether a list's `matches`, or a
   rule read with `getComputedStyle()`, may be up to a second old. The tests allow that for lists and rules that exist
   when a boundary passes, but expect a *new* `matchMedia()` list to use the clock at that moment (as the existing
   "the current instant is rounded down to a whole second" does).
5. **Which document's clock** `frame.contentWindow.matchMedia()` uses, when the caller runs script and the frame can't.
   The tests assume the frame's, since #reduced speaks of the document whose queries are evaluated.
6. **Rounding an emulated instant.** #now says the current instant "is the emulated instant if the document's top-level
   traversable has one, and otherwise SystemUTCEpochNanoseconds(), rounded down to a whole second", which can be read as
   rounding both or only the system's. The command takes strings with a fraction of a second, so it matters. The next
   sentence, "In a reduced clock context it is rounded down to a whole minute instead", seems to cover both.
7. **Dates accept annotations and times don't.** `"2026-09-09[foo=bar]"` is a date string, and `"10:30[u-ca=iso8601]"`,
   which `Temporal.PlainTime` accepts, isn't a time string, though the introduction says strings are "in exactly the
   formats that Temporal parses". The tests follow the steps.
8. **Math functions.** Whether `(month: calc(5 + 1))` is valid isn't said here or, clearly, in Media Queries.
9. **Serialization.** How a string, a month code (case, or an integer against its code), and `calendar()` serialize in
   `MediaList.mediaText` and `MediaQueryList.media` isn't defined.
