# Moon phase, season, and holiday media queries: requirements and tests

Every testable requirement in the [Moon Phase, Season, and Holiday Media Queries
spec](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/), section by section, with the
subtests that check it: the grammar, the two features, `holiday()` and its registry, and what the spec takes over from
[Date and Time Media Queries](../../date-media-queries/) (its own requirements are in [that proposal's
list](../../date-media-queries/tests/REQUIREMENTS.md)).

Rows marked "Derived" follow from Media Queries, CSS Syntax, CSSOM, or Date and Time Media Queries rather than from a
sentence of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **manual** (a person, with [clock-change-manual.html](clock-change-manual.html), whose steps check by script that
  the features are there and that the change they ask for has happened)

**Where the expected results come from.** The tests run with the real clock and time zone, and work out what each query
should give for the current date:

- *Moon and seasons*: [support/sky.js](support/sky.js) has the instants of every principal phase, equinox, and
  solstice from 2025 to 2045, from the Jet Propulsion Laboratory's ephemeris DE421 and not from the algorithms in
  Meeus's book, which the polyfill and the patch use.

  The spec allows an error of one minute, so on a date where 2 minutes either way (one for the user agent, the rest
  for the rounding of the table and leap seconds to come) make a difference, both values are accepted: about 1 date in
  1,000.

  In other years the tests use the mean lengths of the lunar month and of the year, and accept two values near a
  change.
- *Hemispheres*: the same file lists the 545 time zones with a location in the Time Zone Database 2026f, by the sign of its
  latitude. A zone that isn't listed, because it was added later, may have either hemisphere.
- *Holidays*: [support/holidays.js](support/holidays.js) has the registry's rules, which were compared with published dates
  from other programs for every year from 2020 to 2060.

**What depends on the date.** Whether `holiday(easter)` is false can be tested on any day, and whether it is true only
on Easter. So a browser with a wrong rule for one holiday, or with an instant that is wrong by an hour, passes on most
days.

The syntax, the lookup of regions, the difference between false and unknown, and the hemisphere are tested on every
day; for the rest, step 3 of the manual page goes through all 36 dates that matter.

**The time zone matters.** On a computer in UTC, a browser that ignores the time zone passes, and on one in the northern
hemisphere, a browser that knows only northern seasons does. Run the tests in a southern time zone too, such as
Pacific/Auckland. Chromium's web tests run in America/Los_Angeles.

Summary: 54 requirements.

- **41 covered** (2 of them, AH-43 and AH-44, only by the manual page)
- **6 partly** (AH-5, AH-14, AH-18, AH-19, AH-20, AH-21, each saying what is untested and why)
- **1 gap** (AH-48, automation, which needs WebDriver BiDi tests)
- **1 untestable** (AH-33)
- **5 n/a** (AH-6, AH-51, AH-52, AH-53, AH-54)

Before this work, the tests had 73 subtests in 3 files and no requirement list, and 20 of them passed in a browser
without the feature. Now there are 245 subtests in 6 automated files, and a manual page with 3 steps.

In a stock browser 1 passes, listed in [baseline-passes.json](baseline-passes.json): it checks the tests' own Easter
algorithms and asks no query. `node tools/run-tests.mjs --baseline astronomy-holiday-media-queries` exits 0.

Every other subtest fails there at a positive assertion or a precondition, with no harness error or timeout: a subtest
that expects "false" or "unknown" first checks that a valid query with the same feature or function is known, or that
its negation matches.

Subtest names are quoted as they are, except where "…" stands for the rest; "(guard)" marks the subtest in
baseline-passes.json.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| AH-1 | [#syntax](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#syntax) | `<media-in-parens>` gains `holiday()`, usable wherever a condition in parentheses is. | parsing.html: "holiday(christmas) is known", "(holiday(christmas)) is known", "calendar(hebrew, holiday(us, thanksgiving)) is known", and their neighbours; holiday-function.html: "holiday() combines with and, or, not, and parentheses"; media-rules.html: "@media rules know valid queries: in conditions" | automated | covered |
| AH-2 | [#syntax](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#syntax) | A user agent with the feature knows every valid query. Anything the grammar or a value doesn't allow is `<general-enclosed>` or an unknown feature, so neither it nor its negation matches. | parsing.html: every "… is known" and "… is unknown" subtest; media-rules.html: "@media rules know valid queries: …" and "@media rules don't know invalid queries: …" (4 and 6 kinds) | automated | covered |
| AH-3 | [#syntax](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#syntax) | Derived (Media Queries, evaluating): an unknown query doesn't stop the rest of an `or` or a list from matching. | parsing.html: "an unknown value, region, or holiday doesn't stop the rest of the query from matching"; media-rules.html: "@media rules combine the queries with and, or, not, and other features" | automated | covered |
| AH-4 | [#syntax](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#syntax) | Derived (Media Queries, CSS Syntax): names and keywords are ASCII case-insensitive; white space, comments, and escapes work as anywhere in CSS. | parsing.html: "(MOON-PHASE: FULL-MOON) is known", "(/**/season/**/:/**/winter/**/) is known", "holiday(\75s, christm\61s) is known", and their neighbours; media-rules.html: "@media rules know valid queries: names, white space, comments, and escapes" | automated | covered |
| AH-5 | [#syntax](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#syntax) | Derived (CSSOM): a query serializes to a valid query. | parsing.html: "queries serialize to valid queries" | automated | partly: the spec doesn't say how `holiday()` serializes, so only that the result is known is checked (Ambiguity 7) |
| AH-6 | [#syntax](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#syntax) | In a user agent that doesn't implement the spec the queries are unknown, and the styles aren't applied. | — | — | n/a: about browsers without the feature; `--baseline` in a stock browser shows it |
| AH-7 | [#media-features](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#media-features) | Both features have a value at all times, so they are always true in a boolean context. | parsing.html: "(moon-phase) is always true in a boolean context, and one of its values always matches", and the same for season; moon-phase-and-season.html: "exactly one moon phase matches", "exactly one season matches"; native demo "Each feature is true on its own, with no value" | automated | covered |
| AH-8 | [#moon-phase-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#moon-phase-feature) | `moon-phase` takes the eight listed keywords and nothing else. | parsing.html: "(moon-phase: new-moon) is known" and 7 more, "(moon-phase: blue-moon) is unknown", "(moon-phase: third-quarter) is unknown", and their neighbours; media-rules.html: "@media rules don't know invalid queries: moon-phase values" | automated | covered |
| AH-9 | [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | `season` takes the four listed keywords and nothing else. | parsing.html: "(season: spring) is known" and 3 more, "(season: fall) is unknown", and its neighbours; media-rules.html: "@media rules don't know invalid queries: season values" | automated | covered |
| AH-10 | [#moon-phase-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#moon-phase-feature), [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | Both are discrete features: no `min-` or `max-` prefix, and no range context, `=` included. | parsing.html: "(min-moon-phase: full-moon) is unknown", "(season = winter) is unknown", "(spring <= season <= autumn) is unknown", and their neighbours; media-rules.html: "@media rules don't know invalid queries: moon-phase and season as range features" | automated | covered |
| AH-11 | [#moon-phase-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#moon-phase-feature) | `moon-phase` is the principal phase whose date is the current date, if there is one. | moon-phase-and-season-dates.html: "moon-phase is the principal phase whose local date is today, or else the phase after the last one"; media-rules.html: "@media rules with moon-phase follow the current date"; clock-change-manual.html: step 3; native demo "The rule that applies is the one for today’s phase" | automated + manual | covered (automated tests check the phase of the day they run, 4 days in 30 a principal one) |
| AH-12 | [#moon-phase-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#moon-phase-feature) | Otherwise it is the phase after the most recent principal phase. | the same | automated + manual | covered |
| AH-13 | [#moon-phase-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#moon-phase-feature) | The date of a principal phase is its date in the current time zone. | the same, and reduced-clock.html: "without script, moon-phase goes by the date in UTC" | automated + manual | covered (a browser that uses UTC is found when the local date and the date in UTC differ, or on a date that a phase has in one of the two only) |
| AH-14 | [#moon-phase-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#moon-phase-feature) | The principal phases are the instants at which the Moon's geocentric apparent ecliptic longitude exceeds the Sun's by 0°, 90°, 180°, and 270°, and "User agents must place the instants of the principal phases within one minute of their true times". | the same: the expected instants come from the JPL ephemeris DE421 ([support/sky.js](support/sky.js)) | automated + manual | partly: only the date can be seen, so an instant that is wrong by more than the tolerance shows only on a date it moves the phase to or from |
| AH-15 | [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | In the northern hemisphere, `season` is spring, summer, autumn, or winter from the date of each equinox or solstice, and winter on any other date. | moon-phase-and-season-dates.html: "season is the one that starts at the last equinox or solstice, in the hemisphere of the time zone"; media-rules.html: "@media rules with season follow the current date"; reduced-clock.html: "without script, season is the northern one, by the date in UTC"; clock-change-manual.html: step 3; native demo | automated + manual | covered |
| AH-16 | [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | In the southern hemisphere it is the opposite one. | moon-phase-and-season-dates.html, media-rules.html, moon-phase-and-season.html: the same subtests, on a computer in a southern time zone; clock-change-manual.html: step 1 | automated + manual | covered (automated only in a southern time zone) |
| AH-17 | [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | The date of each equinox and solstice is its date in the current time zone, in the year of the current date. | the same | automated + manual | covered (as the date of a phase above) |
| AH-18 | [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | The equinoxes and solstices are the instants at which the Sun's geocentric apparent ecliptic longitude is 0°, 90°, 180°, and 270°, and "User agents must place the equinoxes and solstices within one minute of their true times". | the same: the expected instants come from DE421 | automated + manual | partly: as for the phases |
| AH-19 | [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | The hemisphere is southern if the current time zone is a named one whose location in the Time Zone Database has a negative latitude, and northern otherwise. | moon-phase-and-season-dates.html: "season is the one …" (moon-phase-and-season.html: "season follows the equinoxes and solstices, …" for some zones); clock-change-manual.html: step 1 | automated + manual | partly: a test sees only the computer's own time zone, one of the 545 whose hemisphere support/sky.js lists. By hand, any zone; with `emulation.setTimezoneOverride`, all (see "Clock and time zone in tests") |
| AH-20 | [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | Offset time zones and zones with no location, such as "UTC", are northern. | reduced-clock.html: "without script, season is the northern one, by the date in UTC" ("UTC"); moon-phase-and-season-dates.html: on a computer in such a zone | automated | partly: "UTC" is covered on every computer, offset time zones only on one that uses one |
| AH-21 | [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | The entry of the time zone's own identifier counts and, where the database has none, the entry of the zone it links to. | moon-phase-and-season-dates.html, as above: `NZ` and `Brazil/East` are southern through their links, `Africa/Addis_Ababa` northern by its own entry although it links to a southern zone | automated + manual | partly: as the hemisphere, and four links are left out (Ambiguity 1) |
| AH-22 | [#calendar-function (date)](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#calendar-function), [#season-feature](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#season-feature) | Derived: `calendar()` changes only `month` and `day`, so both features are the same inside it. | moon-phase-and-season-dates.html: "moon-phase and season are the same inside calendar()"; parsing.html: "calendar(hebrew, (season: winter)) is known" | automated | covered |
| AH-23 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | The grammar: a name, or a region, a comma, and a name, all `<ident>`s. | parsing.html: "holiday(us christmas) is unknown", "holiday(us,) is unknown", "holiday(us, christmas, extra) is unknown", "holiday(us, "christmas") is unknown", and their neighbours; media-rules.html: "@media rules don't know invalid queries: holiday() syntax" | automated | covered |
| AH-24 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | Step 1: a region that isn't two ASCII letters makes the result unknown, also when the holiday has an entry without a region. | parsing.html: "holiday(usa, christmas) is unknown", "holiday(u1, christmas) is unknown", "holiday(éé, christmas) is unknown", and their neighbours; media-rules.html: "@media rules don't know invalid queries: holiday() regions" | automated | covered |
| AH-25 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | Step 2: the entry whose name and region both match is used first. | holiday-function.html: "a region with no entry of its own uses the regionless entry, and is unknown if there is none" and "holiday(il, passover) matches today exactly when its rule does"; clock-change-manual.html: step 3; native demo "Passover has 8 days, and 7 in Israel" | automated + manual | covered (only `passover` has both kinds of entry, and only on 22 Nisan do they differ) |
| AH-26 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | … ignoring ASCII case, and only ASCII case. | holiday-function.html: the 26 "… matches today exactly when its rule does" (in uppercase too); parsing.html: "holiday(US, Thanksgiving) is known", "holiday(chriſtmas) is unknown", "holiday(uſ, christmas) is unknown" | automated | covered |
| AH-27 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | Step 3: otherwise the entry with that name and no region is used, whatever the two letters are. | holiday-function.html: "every regionless entry is used for a region that has no entry with its name"; parsing.html: "holiday(zz, christmas) is known"; native demo "A region with no entry uses the entry without a region" | automated | covered |
| AH-28 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | Step 4: with no entry at all, the result is unknown. | holiday-function.html: "a holiday that only some regions have is unknown without a region, whatever the user's own region is, and in every other region"; parsing.html: "holiday(no-such-holiday) is unknown", "holiday(fr, thanksgiving) is unknown"; media-rules.html: "@media rules don't know invalid queries: holiday() names" | automated | covered |
| AH-29 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function), [#privacy](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#privacy) | The author chooses the region; the user's own region plays no part. | the same subtest: `holiday(thanksgiving)` stays unknown in a browser set to en-US or used in the United States, as `holiday(canada-day)` does in Canada; native demo "A holiday that only some regions have is unknown without its region" | automated | covered (for the region of the computer that runs it) |
| AH-30 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | Step 5: the result is true if the current date is a date of the entry, and false otherwise. | holiday-function.html: the 26 "… matches today exactly when its rule does"; media-rules.html: "@media rules with holiday() follow the current date" | automated + manual | covered |
| AH-31 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | The dates of an entry are those on which its rule's media condition is true. | holiday-function.html: "holiday() gives the result of the media condition that is its rule" (21 entries); native demo "holiday() gives the result of the rule in the registry" | automated | covered |
| AH-32 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | … evaluated with "iso8601" as the date calendar, whatever `calendar()` is around it. | holiday-function.html: "holiday() uses the ISO calendar inside calendar(), and doesn't change the calendar of the rest of the condition"; native demo "Holidays are ISO dates inside calendar() too" | automated | covered |
| AH-33 | [#holiday-function](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-function) | If a rule uses a calendar that the user agent doesn't support, the result is unknown. | — | — | untestable: every browser that has Temporal has the Hebrew and Chinese calendars, and a test can't take one away |
| AH-34 | [#holiday-registry](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-registry) | The nine entries on fixed dates: `new-years-day`, `valentines-day`, `halloween`, `christmas-eve`, `christmas`, `new-years-eve`, us `independence-day`, ca `canada-day`, mx `dia-de-muertos` (two days). | holiday-function.html: "holiday(new-years-day) matches today exactly when its rule does" and 8 more; the other new subtests there; media-rules.html: "@media rules with holiday() follow the current date"; clock-change-manual.html: step 3; native demo "Each holiday’s rule applies when it is today, and only then" | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-35 | [#holiday-registry](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-registry) | The six entries on the nth weekday of a month: us `thanksgiving`, `memorial-day`, `labor-day`, `mothers-day`, `fathers-day`, and ca `thanksgiving`. | holiday-function.html: "holiday(us, thanksgiving) matches today exactly when its rule does" and 5 more; the other new subtests there; media-rules.html: "@media rules with holiday() follow the current date"; clock-change-manual.html: step 3; native demo "Each holiday’s rule applies when it is today, and only then" | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-36 | [#holiday-registry](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-registry) | `easter`, `good-friday` (2 days before), and gb `mothers-day` (21 days before). | holiday-function.html: "holiday(easter) matches today exactly when its rule does" and 2 more; the other new subtests there; media-rules.html: "@media rules with holiday() follow the current date"; clock-change-manual.html: step 3; native demo "Each holiday’s rule applies when it is today, and only then" | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-37 | [#holiday-registry](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-registry) | `orthodox-easter`. | holiday-function.html: "holiday(orthodox-easter) matches today exactly when its rule does"; the other new subtests there; media-rules.html: "@media rules with holiday() follow the current date"; clock-change-manual.html: step 3; native demo "Each holiday’s rule applies when it is today, and only then" | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-38 | [#holiday-registry](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-registry) | `lunar-new-year` and `mid-autumn-festival`, in the Chinese calendar. | holiday-function.html: "holiday(lunar-new-year) matches today exactly when its rule does" and 1 more; the other new subtests there; media-rules.html: "@media rules with holiday() follow the current date"; clock-change-manual.html: step 3; native demo "Each holiday’s rule applies when it is today, and only then" | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-39 | [#holiday-registry](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-registry) | `rosh-hashanah` (two days), `yom-kippur`, `passover` (8 days), and il `passover` (7 days), in the Hebrew calendar. | holiday-function.html: "holiday(rosh-hashanah) matches today exactly when its rule does" and 3 more; the other new subtests there; media-rules.html: "@media rules with holiday() follow the current date"; clock-change-manual.html: step 3; native demo "Each holiday’s rule applies when it is today, and only then" | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-40 | [#holiday-registry](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-registry) | `hanukkah`: the 8 days from 25 Kislev, which can end on 2 or 3 Tevet. | holiday-function.html: "holiday(hanukkah) matches today exactly when its rule does"; the other new subtests there; media-rules.html: "@media rules with holiday() follow the current date"; clock-change-manual.html: step 3; native demo "Each holiday’s rule applies when it is today, and only then" | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-41 | [#gregorian-easter](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#gregorian-easter) | The algorithm for Gregorian Easter. | holiday-function.html: "holiday(easter) matches today exactly when its rule does", "the test's own Easter algorithms give the published dates" (guard) | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-42 | [#orthodox-easter](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#orthodox-easter) | The algorithm for Orthodox Easter. | holiday-function.html: "holiday(orthodox-easter) matches today exactly when its rule does", and the guard | automated + manual | covered (a wrong rule shows only on the dates it gets wrong: see "What depends on the date") |
| AH-43 | [#intro](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#intro), [#now (date)](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | "Everything [DATE-MQ] says about when media queries are evaluated again … applies to these features too": when the date changes, the user agent restyles the document and fires `change` at the affected `MediaQueryList`s, within about a second. | clock-change-manual.html: steps 2 and 3 | manual | covered (manual only: the date changes only at midnight, see "Clock and time zone in tests") |
| AH-44 | [#intro](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#intro), [#now (date)](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#now) | … and when the time zone changes. | clock-change-manual.html: step 1 | manual | covered (manual only) |
| AH-45 | [#intro](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#intro), [#privacy](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#privacy), [#reduced (date)](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | In a reduced clock context the hemisphere is northern for every user. | reduced-clock.html: "without script, season is the northern one, by the date in UTC"; native demo | automated | covered (a browser that uses the user's hemisphere is found on a computer in a southern time zone) |
| AH-46 | [#intro](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#intro), [#privacy](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#privacy), [#reduced (date)](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | … and the dates of the phases and seasons, and the current date of `holiday()`, are dates in UTC. | reduced-clock.html: "without script, moon-phase goes by the date in UTC", "without script, holiday() goes by the date in UTC", and the row above; native demo | automated | covered (a browser that uses local dates is found while they differ from those in UTC) |
| AH-47 | [#privacy](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#privacy), [#reduced (date)](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#reduced) | Derived: a document that can run script has the local date and hemisphere. | reduced-clock.html: "a sandboxed frame with allow-scripts has the local date and hemisphere" | automated | covered (in a southern time zone, or while the dates differ) |
| AH-48 | [#intro](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#intro), [#automation (date)](https://arronei.github.io/CSS-Additions/date-media-queries/spec/#automation) | "… and about automation applies to these features too": they follow `emulation.setDateMediaQueryInstant` and `emulation.setTimezoneOverride`. | — | — | gap: needs WebDriver BiDi (wdspec) tests, see "Clock and time zone in tests" |
| AH-49 | [#intro](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#intro) | Derived (Date and Time Media Queries, Media Queries): the queries work in `@media` rules, nested or not, `@import`, the `media` attributes of `<link>`, `<style>`, and `<source>`, `matchMedia()`, and `if()`. | media-rules.html: every subtest; native demo "link media and style media", "The picture uses the source whose query is true", "if(media()) in a property" | automated | covered (`assert_implements_optional` on `if()`) |
| AH-50 | [#syntax](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#syntax) | Derived (CSSOM): rules follow changes that script makes to `mediaText` and to `media`. | media-rules.html: "rules follow changes that script makes to a query" | automated | covered |
| AH-51 | [#holiday-registry](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#holiday-registry), [#registry-process](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#registry-process) | What can be added to the registry, who maintains it, and that names don't change meaning. | — | — | n/a: rules for editors of the registry |
| AH-52 | [#privacy](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#privacy) | Nothing reveals the user's region or locale. | — | — | n/a: a statement about the design; the part that can be seen is the "user's own region" row above |
| AH-53 | [#security](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#security) | The queries don't protect content, fetch, or run script. | — | — | n/a: advice to authors |
| AH-54 | [#open-issues](https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/#open-issues) | Islamic, Hindu, and Buddhist holidays, days around a holiday, and meteorological seasons. | — | — | n/a: open questions (`holiday(diwali)` is unknown today, which parsing.html checks) |

## Clock and time zone in tests

A test can't choose the date or the time zone.

The commands that would, `emulation.setTimezoneOverride` and this family's own `emulation.setDateMediaQueryInstant`,
need WebDriver BiDi tests in Python (web-platform-tests' `webdriver/tests/bidi/emulation/`): testdriver.js has
neither, and this repository's runner neither.

When a browser has them, these are the tests to write first:

- The dates in step 3 of the manual page, and the day before and after each: every holiday, principal phase, and season.
- 22 Nisan (`holiday(passover)` is true, `holiday(il, passover)` isn't), the last day of Hanukkah after a Kislev of 29 days
  and of 30, and Orthodox Easter on the same date as Easter (2028) and five weeks later (2027).
- A phase and an equinox a few hours from midnight in UTC, in time zones on both sides: August 28, 2026 (full moon at
  04:18 UTC, still August 27 in Chicago) and September 23, 2026 (equinox at 00:05 UTC, still September 22 in New York).
- `season` in every zone of support/sky.js, and `emulation.setTimezoneOverride` across the equator while the page is
  open: styles and `change` events follow it.
- A date that changes at midnight, in the page and in a frame without script (where midnight is the one in UTC).

## Changes to existing subtests (needs owner approval)

No subtest was removed or renamed. Two wrong assertions were corrected (the second table).

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| parsing.html, the 18 "… is unknown" subtests | Checked only that the query is unknown. `UNKNOWN.forEach(query_should_be_unknown)` passed each query's index as the helper's second argument, so there was no precondition | First check that a valid query with the same feature or function is known (`valid_counterpart()` in [support/queries.js](support/queries.js)) | Every one of these queries is unknown without the feature, so all 18 passed in a stock browser |
| holiday-function.html "a region with no entry of its own uses the regionless entry, and is unknown if there is none" | Checked five queries that are all false on most days | First checks that `holiday(fr, christmas)` is known | Passed in a stock browser on every date but Christmas and Passover |
| moon-phase-and-season.html "exactly one moon phase matches", "exactly one season matches" | Asked one query after another | Run again if the date changed while they ran, as the others there do. No assertion changed | They could fail a correct browser at midnight |
| holiday-function.html: all | The default time limit | `<meta name="timeout" content="long">`. No assertion changed | The new subtests there can wait for a few seconds near the end of a minute |
| holiday-function.html: all | The registry's rules were in the page | They are in support/holidays.js, unchanged, because other tests and the native demo need them. No assertion changed | One copy |

**Two existing assertions were wrong, and the owner approved these corrections on 2026-12-23:**

| Subtest | What was wrong | Now |
| --- | --- | --- |
| moon-phase-and-season.html "moon-phase follows the lunar cycle" | It worked from the mean lunar cycle, and a true phase comes up to 23 hours before or 15 hours after the one that gives, so it failed a correct browser during about 1.3% of all hours.<br><br>The spec: "The principal phase whose date is the current date, if there is one. Otherwise, the phase after the most recent of the principal phases" (#moon-phase-feature) | Uses the dates of the phases, `accepted_phases()` in [support/sky.js](support/sky.js), and checks that one phase matches |
| moon-phase-and-season.html "season follows the equinoxes and solstices, and the hemisphere of the time zone" | It said that the June solstice is on June 20 to 22 in this century. In time zones far behind UTC it is on June 19 in leap years from 2068 on (2068 in UTC-12, 2076 in Pago Pago, 2096 in Los Angeles) | Accepts June 19 too |

## Polyfill expected failures

With the polyfill (`node tools/run-tests.mjs --polyfill astronomy-holiday-media-queries`), 14 of the 245 subtests
pass, and the 231 others are in [polyfill/expected-failures.json](../polyfill/expected-failures.json).

All of them are a **polyfill gap** in the [Date and Time Media Queries
polyfill](../../date-media-queries/polyfill/README.md#where-the-polyfill-differs-from-the-spec), which does the
rewriting of rules. None is a limit of script: the model used for the mutation check below is a script, and passes all
of them.

None is a polyfill bug: asked through `DateMediaQueries.evaluate()`, this polyfill gives the expected phase and season
at noon on every day from 2025 to 2045 in five time zones, the expected result for every holiday, and the expected
hemisphere for all 545 time zones.

| Subtests | Label | Why |
| --- | --- | --- |
| All in parsing.html (171), moon-phase-and-season.html (4), and moon-phase-and-season-dates.html (3), and all but the guard in holiday-function.html (32) | polyfill gap | `matchMedia()` isn't handled |
| media-rules.html: the 15 "… uses moon-phase", "… uses season", "… uses holiday()", and "the first <source> …" | polyfill gap | Only `@media` rules are handled |
| media-rules.html "rules follow changes that script makes to a query" | polyfill gap | Rules are looked at once a second |
| media-rules.html "@media rules know valid queries: names, white space, comments, and escapes" | polyfill gap | Escapes and comments inside a feature or a function aren't parsed |
| All 4 in reduced-clock.html | polyfill gap | The polyfill doesn't reach into frames |

## Mutation check

The polyfill fails most subtests at `matchMedia()`, so it can't show whether they catch a wrong browser.

Instead, a script that implements both specs (`matchMedia()` and its events, every kind of rule and media attribute,
`if()`, and frames without script) stood in for a browser, in a copy of the repository outside it.

It places the phases and seasons with Meeus's algorithms, which are independent of the tests' own table: at most 19
seconds from DE421 for the phases and 46 for the seasons. It passes all 245 subtests in America/Los_Angeles.

It was also run with its clock and the tests' set to 41 other moments and zones:

- the seconds before midnight on New Year's Eve, on the days before holidays, and on February 29
- the first and the last day of the holidays that move
- the day and the minute of phases, equinoxes, and solstices, in zones from Pago Pago to Kiritimati
- a daylight saving change at midnight (Santiago)
- a zone with an offset only
- Coyhaique, Asmara, and Chuuk
- 2050 and 2060, outside the table. It passes all 245 there too.

Finally, the accepted values were compared with what a correct browser gives every 3 to 12 hours from 2020 to 2099 in 13
time zones, with instants from DE421, from DE421 one minute early and one minute late, and from Meeus: no correct value
was ever refused.

Each wrong version below then ran at a moment that can show it:

| Wrong implementation | Caught by |
| --- | --- |
| The phase comes from the mean lunar cycle | moon-phase-and-season-dates.html and media-rules.html, on February 2, 2026 |
| Phase instants an hour late | the same, on August 27, 2026 in Chicago |
| Phase instants 5 minutes early | the same, on January 3, 2026 in Honolulu |
| A principal phase lasts 24 hours around its instant, not its local date | the same, in the evening of December 24, 2026 in UTC |
| A principal phase starts only at its instant | the same, on August 28, 2026 at 03:30 UTC |
| A principal phase lasts two dates | the same, on August 29, 2026 |
| Between principal phases, the name of the phase before | the same |
| Dates of phases in UTC | the same, on December 8, 2026 in Los Angeles |
| Dates of seasons in UTC | the same, on September 22, 2026 in New York |
| Season instants 10 minutes early | the same, on September 22, 2026 in UTC |
| Meteorological seasons | the same, on December 10, 2026 |
| Seasons always start on the 21st | the same, on March 20, 2026 |
| A season starts on the day after the equinox or solstice, or at its instant | the same, on December 21, 2026 |
| Northern seasons everywhere | the same, in Santiago |
| Only Australia, Antarctica, Argentina, and New Zealand are southern | the same, in Johannesburg |
| The hemisphere comes from when daylight saving time is in force | the same, in Lima, which has none |
| A document without script keeps the user's hemisphere | reduced-clock.html, in Sydney |
| No reduced clock context | reduced-clock.html, in Sydney |
| Every sandboxed frame is a reduced clock context | reduced-clock.html, in Sydney |
| `easter` is Orthodox Easter | holiday-function.html, on March 28, 2027 |
| Good Friday 3 days before Easter | holiday-function.html, on March 25, 2027 |
| Orthodox Easter without the step to the ISO calendar | holiday-function.html, on May 2, 2027 |
| 8 days of Passover in Israel too | holiday-function.html, on 22 Nisan, April 29, 2027 |
| The regionless entry is used before the region's | the same, and the same day |
| Hanukkah ends with the month of Kislev | holiday-function.html, on December 12, 2026 |
| Hanukkah is false inside `calendar()` | holiday-function.html "holiday() uses the ISO calendar inside calendar(), …" |
| Thanksgiving is the last Thursday of November | holiday-function.html, on November 22, 2029 |
| A holiday's rule uses the calendar of the `calendar()` around it | holiday-function.html "holiday() uses the ISO calendar inside calendar(), …", on November 25, 2027 |
| `holiday()` goes by the date in UTC | holiday-function.html, on December 24, 2026 in Los Angeles |
| A region without an entry doesn't use the regionless one | holiday-function.html, parsing.html, media-rules.html, on any day |
| Without a region, the user's region is used | holiday-function.html "a holiday that only some regions have is unknown without a region, …", on any day |
| Any identifier is a region | parsing.html "holiday(usa, christmas) is unknown" and its neighbours, on any day |
| Names are compared with Unicode case mapping | parsing.html "holiday(chriſtmas) is unknown" and its neighbours, on any day |
| Names are case-sensitive | parsing.html, holiday-function.html, on any day |
| An unknown holiday or region is false, not unknown | parsing.html, holiday-function.html, media-rules.html, on any day |
| An invalid phase or season is false, not unknown | parsing.html, media-rules.html, on any day |
| `(moon-phase)` and `(season)` are false in a boolean context | parsing.html, media-rules.html, on any day |
| `min-` and `max-` prefixes work, or a range context does | parsing.html, media-rules.html, on any day |

All 40 are caught (two rows have two). 10 are caught on any day in any time zone, the 6 about hemispheres and documents
without script on any day in the right time zone, and the others only on a date that shows them.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged, and the tests avoid each case, except where an item says what they assume.

1. **Four links lead to the wrong hemisphere.** #season-feature says "User agents use the entry for the time zone's
   own identifier where the database lists one, and otherwise the entry for the zone it links to".

   The database lists no location for `Africa/Asmera`, `Pacific/Truk`, `Pacific/Yap`, and `Pacific/Ponape`, and links
   them to `Africa/Nairobi`, `Pacific/Port_Moresby`, and `Pacific/Guadalcanal`, which are southern.

   So by the letter Eritrea and most of Micronesia have southern seasons under these names, and northern ones under
   `Africa/Asmara`, `Pacific/Chuuk`, and `Pacific/Pohnpei`.

   It isn't a corner case: Chrome reports the old names (`Pacific/Truk`, `Pacific/Ponape`, `Africa/Asmera`) as the
   time zone of computers set to the new ones. The polyfill treats all four as northern, against the letter. The tests
   accept both.

   The answer also depends on how the database is built: with its `PACKRATDATA=backzone` option, as Ubuntu builds it,
   the same names link to `Africa/Asmara`, `Pacific/Chuuk`, and `Pacific/Pohnpei`, which are northern. Naming the four
   as exceptions would settle it.
2. **"Must … within one minute" has no range of years.** The requirement applies to every date, but the notes say that
   Meeus's method "is accurate enough for dates near the present". The difference between UTC and the time scale of the
   planets can't be predicted to a minute beyond about a century, so for far dates no user agent can meet it.
3. **Two correct user agents can disagree for a whole day.** With one minute allowed, a phase or a season that begins
   within a minute of midnight can have either date. The tests accept both.
4. **Which calendar data.** The rules use `CalendarISOToDate` (Temporal), while #holiday-function speaks of "a
   calendar that the user agent doesn't support" and #holiday-registry of the ones "`Intl.DateTimeFormat` supports".

   In Chrome 159 Temporal and `Intl.DateTimeFormat` disagree about the Chinese calendar: the lunar new year is
   February 6, 2027 and February 3, 2030 in Temporal, as published, and February 7, 2027 and February 2, 2030 in
   `Intl.DateTimeFormat`. The tests follow Temporal.
5. **The registry's own count.** #registry-process says "It lists four regions", and its last issue that the table "has ten
   United States, Canada, United Kingdom, and Mexico entries and none for any other region", but the table also has a
   `passover` entry for `il`: five regions.
6. **The regionless Passover against rule 3.** #registry-process says "A regionless entry exists only for a day that has the
   same rule everywhere it is observed", but `passover` has a regionless entry and a different rule in `il`.
7. **Serialization.** How `holiday()` serializes in `MediaList.mediaText` and `MediaQueryList.media` (case, white space)
   isn't defined.
8. **What the tests assume about time.** As in Date and Time Media Queries, a rule or list may be about a second late
   after midnight, so the new subtests wait until the date has been the same for 3 seconds.
