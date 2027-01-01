# Regional preference media queries: requirements and tests

Every testable requirement in the [Regional Preference Media Queries spec](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/),
with the subtests that check it. Rows marked "Derived" follow from Media Queries or CSS syntax rather than from a
sentence of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver (BiDi)** (a runner that can emulate a locale through WebDriver BiDi)
- **manual** (a person, with [regional-preferences-manual.html](regional-preferences-manual.html) or the [native
  demo](../demo/))

Summary: 38 requirements.

- **32 covered**
- **1 partly**
- **2 manual**
- **no gaps**
- **3 untestable**

12 of the covered ones need a runner that can emulate a locale, as this repository's can, or the manual page: their
status says so.

Before this work there was one file with 66 subtests, and no manual page, demo of a native implementation, or
requirement list. Now there are 120 subtests in five files, and a manual page that enables Pass only after its script
has seen the whole sequence.

**What a run can't show.** Except in regional-preferences-emulated-locale.html, the tests work out what they expect
from the runner's own locale, so they pass in any language, but one locale shows little.

Where Intl and the `Accept-Language` header have the same locale, as on most test machines, those files can't tell
which of the two a browser uses, and a browser that always says what "en-US" gives passes them on an en-US machine.
regional-preferences-emulated-locale.html emulates other locales, and tells the two apart with an `hc` keyword, which
only Intl's locale keeps.

It needs a runner with `test_driver.bidi.emulation.set_locale_override`, as this repository's has; in others its 23
subtests end as PRECONDITION_FAILED. **Without that command, run the tests under a second locale, and run the manual
page.**

To tell the two locales apart there, set the browser's own language to one language and its preferred language for
pages to another.

**What the tests assume.** `navigator.languages` stands in for the `Accept-Language` header, because HTML says that user agents
should use the same list for both. That is a "should", so a browser may send another header.

**What they leave out.** Where Intl has no data for the first `Accept-Language` tag, such as "en-RU" in Chrome, the new subtests
don't check `hour-cycle` in a document without script (see the ambiguity below).

In a reduced-exposure context, such as some private windows, a document with script has the HTTP locale's values, and
only the browser knows whether it is in one. The new subtests end as PRECONDITION_FAILED there, except those that emulate an
`hc` keyword, which assume that a test runner's window is an ordinary one. Two older ones fail: see "Proposed change".

The names of files are in this folder; subtest names are quoted exactly, with "…" for a part that is left out.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| RP-1 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#features) | `hour-cycle`, `measurement-system`, `temperature-unit`, and `first-day-of-week` are media features with the listed values: `matchMedia()` and style rules know them. | regional-preferences.html: "(hour-cycle: h12) is known" and the like for each of the 14 values, "style rules and matchMedia() agree about hour-cycle", and the same for the other features | automated | covered |
| RP-2 | [#hour-cycle](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#hour-cycle) | "Type: discrete", for all four: there is no range form. | regional-preferences-syntax.html: "hour-cycle has no range form", "measurement-system has no range form", "temperature-unit has no range form", "first-day-of-week has no range form"; regional-preferences.html: "(min-hour-cycle: h12) is unknown" and the like | automated | covered |
| RP-3 | [#hour-cycle](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#hour-cycle) | The values are closed lists. "h11" and "h24" are "combined with the common clocks", so they are unknown as keywords. | regional-preferences-syntax.html: "hour-cycle takes only its own keywords"; regional-preferences.html: "values outside the closed lists are unknown" | automated | covered |
| RP-4 | [#temperature-unit](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#temperature-unit) | "Kelvin is combined with Celsius": `kelvin` is unknown. | regional-preferences-syntax.html: "temperature-unit takes only its own keywords"; regional-preferences.html: "values outside the closed lists are unknown" | automated | covered |
| RP-5 | [#measurement-system](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#measurement-system) | Other names of the measurement systems, and of days, such as a number, are unknown. | regional-preferences-syntax.html: "measurement-system takes only its own keywords", "first-day-of-week takes only its own keywords" | automated | covered (likely inventions) |
| RP-6 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#features) | Derived (Media Queries): a value is one keyword, not a number, string, list, CSS-wide keyword, or nothing. | regional-preferences-syntax.html: the four "… takes only its own keywords"; regional-preferences.html: "(hour-cycle: 0) is unknown", "(hour-cycle: h12 h12) is unknown", and the like | automated | covered |
| RP-7 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#features) | Derived (CSS syntax): names and keywords are ASCII case-insensitive, and white space and comments don't matter. | regional-preferences-syntax.html: "the features and their keywords match in any case, and with any white space and comments" | automated | covered |
| RP-8 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#features) | "Each of these features always has a value": exactly one matches, and the others are false, not unknown. | regional-preferences-syntax.html: "every keyword of hour-cycle is true or false, and its negation the opposite" and the like; regional-preferences.html: "exactly one value of hour-cycle matches" and the like; every call of `current_values()` | automated | covered |
| RP-9 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#features) | "…so in a boolean context each is always true." | regional-preferences.html: "(hour-cycle) is always true" and the like; every call of `current_values()`, in frames too | automated | covered |
| RP-10 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#features) | Derived (Media Queries): an unknown value follows three-valued logic, and drops only its own query from a list. | regional-preferences-syntax.html: "an unknown value takes part in and, or, and not as unknown, and drops only its own query from a list" | automated | covered |
| RP-11 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#features) | Derived: the features combine with each other, media types, and other features. | regional-preferences-syntax.html: "the features combine with each other, media types, and other media features" | automated | covered |
| RP-12 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#features) | Derived: they work in nested `@media`, `@import`, the `media` attributes of `link`, `style`, and `source`, and constructed style sheets. | regional-preferences-contexts.html: all five subtests | automated | covered |
| RP-13 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | With script, the regional locale is "the locale returned by DefaultLocale() in the document's realm". | regional-preferences-locale.html: "the features follow the locale that Intl uses by default"; regional-preferences.html: "the features follow Intl's default locale"; regional-preferences-emulated-locale.html: the 15 "a new document has the values of …"; regional-preferences-manual.html | automated, testdriver (BiDi), manual | covered. One locale shows little; see "What a run can't show" |
| RP-14 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | …not the first `Accept-Language` tag. | regional-preferences-emulated-locale.html: the three "with …, hour-cycle is …", "a cross-origin frame has the clock that Intl uses, not that of the Accept-Language locale"; regional-preferences-manual.html | testdriver (BiDi), manual | covered where the runner can emulate a locale. In the other files the wrong values give PRECONDITION_FAILED, because they are right in a reduced-exposure context |
| RP-15 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | Where scripting is disabled, it is the HTTP locale: the first language tag in `Accept-Language`, not Intl's locale. | regional-preferences-locale.html: "in a document without script, all four features follow the first Accept-Language tag, without its extensions"; regional-preferences.html: "in a document without script, the features follow the first Accept-Language tag"; regional-preferences-emulated-locale.html: the three "with …, hour-cycle is …"; regional-preferences-manual.html | automated, testdriver (BiDi), manual | covered; that it isn't Intl's locale shows only where the runner can emulate a locale, or where the two differ |
| RP-16 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | …also for its own style sheets, and in a frame of such a document. | regional-preferences-locale.html: "the style sheet of a document without script, and a frame inside it, follow the Accept-Language locale too" | automated | covered |
| RP-17 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | …and in an SVG image, whose document has no script. | regional-preferences-locale.html: "an SVG image, which has no script, follows the Accept-Language locale" | automated | covered |
| RP-18 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | …"with any Unicode locale extension removed". | regional-preferences-emulated-locale.html: "in a document without script, the Unicode extension of the first Accept-Language tag has no effect", the three "with …, hour-cycle is …" | testdriver (BiDi) | covered where the runner can emulate a locale; elsewhere only where the header has an extension |
| RP-19 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | "If the user agent would send no such header, the HTTP locale is und-001." | the helper `http_locale()` gives und-001 when `navigator.languages` is empty | automated | untestable here: no runner or common setting stops the header |
| RP-20 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | In a reduced-exposure context, the regional locale is the HTTP locale, also with script. | regional-preferences-manual.html and the native demo, opened in such a window; the tests accept both locales' values and say which they saw | manual | manual: the user agent decides which modes count, and no test can turn one on |
| RP-21 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | The region is the region subtag after adding likely subtags. | regional-preferences-emulated-locale.html: "a new document has the values of en: h12, ussystem, fahrenheit, sunday", "a new document has the values of pt: h23, metric, celsius, sunday" | testdriver (BiDi) | covered where the runner can emulate a locale; elsewhere only for its own locale |
| RP-22 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | "If there is none, the region is 001, the world." | the helper `values_for()` does the same | none | untestable: likely subtags give a region for every language that browsers offer |
| RP-23 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | The language of the content isn't the user's: `lang` and the page's own language don't matter. | regional-preferences-locale.html: "the language of the document doesn't matter" | automated | covered |
| RP-24 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | "The features' values are found when the document is created, and don't change while it exists." | regional-preferences-emulated-locale.html: "a document keeps its values when the locale changes, and the next document has the new ones"; regional-preferences-manual.html, steps 1 and 2 | testdriver (BiDi) + manual | covered with a runner that can emulate a locale; otherwise manual (script-checked) |
| RP-25 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | …nor when the viewport or the language of the content changes, and no `change` event fires. | regional-preferences-locale.html: "the values don't change when the viewport or the language of the document does" | automated | covered |
| RP-26 | [#locale](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#locale) | The next document has the new values. | regional-preferences-emulated-locale.html: "a document keeps its values when the locale changes, and the next document has the new ones"; regional-preferences-manual.html, step 3 | testdriver (BiDi) + manual | covered, as above |
| RP-27 | [#consistency](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#consistency) | Script that formats a time without giving a locale formats it the way `hour-cycle` says. | regional-preferences-locale.html: "a time that Intl formats without a locale has the clock of hour-cycle"; regional-preferences.html: "hour-cycle agrees with Intl.DateTimeFormat without a locale" | automated | covered, also where the user agent gives Intl the operating system's clock |
| RP-28 | [#consistency](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#consistency) | A user agent "may include a setting only if Intl applies the same setting in the same document where script can see it": the clock may show, as in Intl. | regional-preferences-emulated-locale.html: the three "with …, hour-cycle is …"; regional-preferences-locale.html: "a time that Intl formats without a locale has the clock of hour-cycle"; regional-preferences-manual.html, step 5 | automated, testdriver (BiDi), manual | covered where the runner can emulate a locale; a real operating system setting is manual |
| RP-29 | [#consistency](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#consistency) | …and units and a first day of the week chosen in the operating system may not, because "nothing in Intl reveals" them. | regional-preferences-emulated-locale.html: "units and a first day of the week that Intl doesn't show don't reach a document with script"; regional-preferences-manual.html, step 5 | testdriver (BiDi), manual | covered with an emulated locale that has the keywords; a real operating system setting is manual |
| RP-30 | [#consistency](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#consistency) | "A keyword with a value that this specification or CLDR doesn't define is ignored." | regional-preferences-emulated-locale.html: "an hc keyword with an undefined value is ignored" | testdriver (BiDi) | partly: `hc` only. The regional locale can't have the others today |
| RP-31 | [#hour-cycle](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#hour-cycle) | `h12` for "h11" and "h12", and `h23` for "h23" and "h24", from the `hourCycle` that Intl.DateTimeFormat resolves for an hour. | regional-preferences-locale.html: "the features follow the locale that Intl uses by default"; regional-preferences-emulated-locale.html: the 15 "a new document has the values of …", the three "with …, hour-cycle is …" (h23, h24, and h11) | automated, testdriver (BiDi) | covered; h11 and h24 where the runner can emulate a locale |
| RP-32 | [#measurement-system](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#measurement-system) | CLDR's system for the region: `ussystem` for US and LR, `uksystem` for GB and MM, `metric` for the rest. | regional-preferences-emulated-locale.html: "a new document has the values of en-US: h12, ussystem, fahrenheit, sunday", "a new document has the values of en-LR: h12, ussystem, celsius, monday", "a new document has the values of en-GB: h23, uksystem, celsius, monday", "a new document has the values of en-MM: h23, uksystem, celsius, sunday", and the metric ones | testdriver (BiDi) | covered where the runner can emulate a locale; elsewhere only for its own locale |
| RP-33 | [#temperature-unit](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#temperature-unit) | `fahrenheit` for US, BS, BZ, KY, PW, and PR, and `celsius` for the rest. It isn't the measurement system: Liberia has US units and Celsius, and Belize the reverse. | regional-preferences-emulated-locale.html: "a new document has the values of en-LR: h12, ussystem, celsius, monday", "a new document has the values of en-BZ: h23, metric, fahrenheit, sunday", and those of en-BS, en-KY, en-PW, and es-PR | testdriver (BiDi) | covered where the runner can emulate a locale; elsewhere only for its own locale |
| RP-34 | [#measurement-system](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#measurement-system) | The `ms` keyword of the regional locale overrides the region, and so does `mu` for the temperature (#temperature-unit), and `fw` for the week (#first-day-of-week). | none | none | untestable: "Today that means only the clock" (#consistency), so no regional locale has these keywords |
| RP-35 | [#first-day-of-week](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#first-day-of-week) | The first day that `getWeekInfo()` reports, 1 as `monday` through 7 as `sunday`. | regional-preferences-locale.html: "the features follow the locale that Intl uses by default"; regional-preferences-emulated-locale.html: Monday, Friday, Saturday, and Sunday locales | automated, testdriver (BiDi) | covered where the runner can emulate a locale; elsewhere only for its own locale. No region starts its week on another day |
| RP-36 | [#privacy-third-party](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#privacy-third-party) | "The values are the same in cross-origin frames as in the top-level document." | regional-preferences-locale.html: "a cross-origin frame has the values of the top-level document", "a sandboxed frame with an opaque origin has the values of the top-level document", "a frame nested in a cross-origin frame has the values of the top-level document"; regional-preferences-emulated-locale.html: "a cross-origin frame has the clock that Intl uses, not that of the Accept-Language locale" | automated | covered |
| RP-37 | [#privacy-third-party](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#privacy-third-party) | …and in same-origin frames, about:blank included. | regional-preferences-locale.html: "same-origin frames have the values of the top-level document" | automated | covered |
| RP-38 | [#example-units](https://arronei.github.io/CSS-Additions/system-media-queries/regional-preferences/spec/#example-units) | The spec's two examples, of a sentence with units and a calendar, show the user's form. | native demo: "The sentence uses your clock and units", "The week starts on your first day" | manual | manual (the rules under them are automated) |

## Changes to existing subtests (needs owner approval)

| Subtest | Kind | Change |
| --- | --- | --- |
| regional-preferences.html: "values outside the closed lists are unknown" | added precondition | It passed in a browser without the features. It now first checks that a listed value of each feature it names is known. Its four assertions are unchanged. |
| regional-preferences.html: `expected()`, which "the features follow Intl's default locale" and "in a document without script, the features follow the first Accept-Language tag" use | corrected, **approved by the spec's editor on 2026-12-23** | The regular expression in `keyword()` skipped only parts of three to eight characters, so it missed `ms` in `en-US-u-hc-h23-ms-metric`. It now skips parts of two to eight. |
| regional-preferences.html: "the features follow Intl's default locale" | corrected, **approved by the spec's editor on 2026-12-23** | It no longer checks `hour-cycle`, which it took from the locale alone.<br><br>"`cycle` [is] the hour cycle that Intl.DateTimeFormat uses to format an hour" (#hour-cycle), which can be the operating system's clock.<br><br>"hour-cycle agrees with Intl.DateTimeFormat without a locale", before it, checks that. |

### Proposed change, not made

"hour-cycle agrees with Intl.DateTimeFormat without a locale" and "the features follow Intl's default locale" fail a correct
browser in a reduced-exposure context where Intl and `Accept-Language` have different locales. Both have a counterpart in
regional-preferences-locale.html that ends as PRECONDITION_FAILED there, so they could be removed.

"in a document without script, the features follow the first Accept-Language tag" takes the clock from `getHourCycles()`, not from
what Intl.DateTimeFormat resolves. In Chrome the two differ only for a language or region that Intl has no data for, so
whether the subtest is wrong there depends on the ambiguity below.

## Polyfill expected failures

All 120 subtests fail with the polyfill, and are listed in
[polyfill/expected-failures.json](../polyfill/expected-failures.json). "Limit of script" means a script can't do it,
"polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong.

| Subtests | Label | Why |
| --- | --- | --- |
| Every subtest not in the next row (116) | polyfill gap | The polyfill only rewrites `@media` rules in the style sheets of its own document.<br><br>It doesn't replace `matchMedia()`, which every subtest uses, at least to prove that the features are there.<br><br>A script could replace it, rewrite other media queries, and reach same-origin frames, with or without script. |
| regional-preferences-locale.html: the subtests with a cross-origin, a sandboxed, and a nested frame; regional-preferences-emulated-locale.html: the subtest with a cross-origin frame (4) | limit of script | A page's script can't reach into a frame of another origin. (Such a frame can load the polyfill itself; these don't.) |

## Mutation check

The polyfill fails every subtest, so the tests were checked with a script that models a native implementation in every
frame. All 120 subtests pass on it with this repository's runner, which can emulate a locale.

These copies each have one plausible mistake, and each fails at least one subtest there, on a machine whose own locale
is en-US. Without locale emulation, those that only regional-preferences-emulated-locale.html catches show only under
other locales.

| Mistake | Caught by |
| --- | --- |
| Always gives the values of en-US | most subtests of the emulated-locale file |
| Uses Intl's locale without script | the three subtests with an `hc` keyword |
| Uses `Accept-Language` with script | the same |
| Cross-origin frames get the HTTP locale | "a cross-origin frame has the clock that Intl uses, …" |
| Reads the locale when a query is evaluated | "a document keeps its values when the locale changes, …" |
| Keeps the extension of the `Accept-Language` tag | "in a document without script, the Unicode extension …", and the three with `hc` |
| Takes the clock from the region, not from what Intl resolves | the three subtests with an `hc` keyword |
| Applies the `ms`, `mu`, and `fw` of the operating system's locale, which Intl doesn't show | "units and a first day of the week that Intl doesn't show …" |
| Takes an undefined `hc` value for a 24-hour clock | "an hc keyword with an undefined value is ignored" |
| `h11` isn't combined with `h12`, or `h24` with `h23` | the subtest with that keyword |
| An SVG image doesn't have the HTTP locale's values | "an SVG image, which has no script, …" |
| Doesn't add likely subtags | "a new document has the values of en: …" |
| Fahrenheit wherever the units are US ones | en-LR, en-BZ, en-BS, and three more |
| Fahrenheit only in the United States | en-BZ, en-BS, en-KY, en-PW, and es-PR |
| No `uksystem`, or not in Myanmar | en-GB and en-MM |
| Weeks start only on Monday or Sunday | ar-EG and en-MV |

The next ones were run before the last 13 subtests were added:

| Mistake | Caught by |
| --- | --- |
| Uses the last language of the header | the subtests without script, only where the header has several languages |
| Cross-origin frames get fixed values | the cross-origin and the sandboxed frame |
| Takes 1 as Sunday | "the features follow the locale that Intl uses by default", and eight more |
| Uses the document's `lang` | "the language of the document doesn't matter" |
| A feature is false on its own with its first value | 42 subtests |
| An unknown value is false, not unknown | 23 subtests |
| Accepts `h11`, `h24`, and `kelvin` | "hour-cycle takes only its own keywords", and two more |
| Accepts `(hour-cycle = h12)` | the four "… has no range form" |
| Case-sensitive keywords | five subtests |
| Ignores the `media` attribute of `source` | "the features in the media attribute of source" |

The manual page was run on the model with the languages changed from outside. It enables Pass at the end, and not on
copies with live values, or with units and a first day of the week that Intl doesn't show.

Before the last changes to it, it also didn't on copies that always give en-US, use Intl's locale without script, use
`Accept-Language` with script (it asks whether the window is private), or take 1 as Sunday.

It can't tell a copy without `uksystem`, or with Fahrenheit wherever the units are US ones, because the languages it
suggests don't show it.

## Ambiguities and possible problems in the spec

None open. The clock of a locale that Intl doesn't have now comes from CLDR data for that locale (#hour-cycle). The tests skip
the clock there, because script can't look it up, so no subtest checks that sentence.
