# Reduced power preference media query: requirements and tests

Every testable requirement in the [Reduced Power Preference Media Query spec](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/),
with the subtests that check it, and the requirements of delayed change delivery in
[Privacy Protections for Media Features](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/)
that it uses. Rows marked "Derived" follow from Media Queries, CSSOM, or CSS Syntax.

How it's checked: **automated** (testharness.js), or **manual** (a person changes the device's settings, with a
`*-manual.html` page or the [native demo](../demo/), and script checks what follows where it can).

Summary: 34 requirements. **10 covered**, **1 partly**, **18 manual**, **no gaps**, **4 untestable**, **1 n/a**.
Test runners can't turn a power-saving mode on, so everything about when the value is `reduce` is manual.

Before this work the tests had 15 subtests in 1 file and no manual page, and 1 subtest passed in a stock browser. Now there
are 33 subtests in 4 files and 2 manual pages, and none passes in a stock browser, so
[baseline-passes.json](baseline-passes.json) is empty.

Subtest names are quoted exactly. `syntax.html`, `contexts.html`, `frames.html`, `change-manual.html`, and
`battery-manual.html` stand for the files that start with `prefers-reduced-power-`. Every subtest that asserts that something is unknown,
doesn't apply, or is the same first proves that the feature is known.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| PWR-1 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | It takes `no-preference` and `reduce`. | prefers-reduced-power.html: "(prefers-reduced-power: no-preference) is known", "(prefers-reduced-power: reduce) is known" | automated | covered |
| PWR-2 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | It takes no other value: no battery level, charging state, or kind of mode, and no CSS-wide keyword, number, string, function, or list. Derived (Media Queries 5): such a value makes the condition unknown, not false. | prefers-reduced-power.html: the "(prefers-reduced-power: …) is unknown" and "not (prefers-reduced-power: no-such-value) is unknown" subtests; syntax.html: "prefers-reduced-power has no values for a battery level, a charging state, or a kind of mode", "prefers-reduced-power takes no CSS-wide keywords, numbers, strings, functions, or lists" | automated | covered |
| PWR-3 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | Its type is discrete: no `min-` and `max-` prefixes and no range syntax. | prefers-reduced-power.html: "(min-prefers-reduced-power: no-preference) is unknown", "(max-prefers-reduced-power: no-preference) is unknown"; syntax.html: "prefers-reduced-power is discrete, so range syntax is unknown" | automated | covered |
| PWR-4 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | Derived (CSS Syntax, Media Queries 5): names and keywords are case-insensitive. | prefers-reduced-power.html: "(prefers-reduced-power: NO-PREFERENCE) is known"; syntax.html: "prefers-reduced-power and its values are case-insensitive" | automated | covered |
| PWR-5 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | Derived (CSSOM): the condition serializes as `(prefers-reduced-power: reduce)`. | syntax.html: "prefers-reduced-power serializes as other features do" | automated | covered |
| PWR-6 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | Derived (Media Queries 5): it combines with `not`, `and`, `or`, and lists, with three-valued logic for an unknown value. | syntax.html: "prefers-reduced-power combines with not, and, or, and lists, also with an unknown value" | automated | covered |
| PWR-7 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | For `@media`: it works wherever a media query does: `@import`, `<link media>`, `<style media>`, `<source media>`, media lists in CSSOM, and nested rules. | contexts.html: the five "prefers-reduced-power in …" subtests; prefers-reduced-power.html: "style rules and matchMedia() agree about prefers-reduced-power" | automated | covered (`<meta name=theme-color media>` has no result that a test can read) |
| PWR-8 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | For `@media` only: it is unknown in `@container`. | contexts.html: "prefers-reduced-power is unknown in a container query" | automated | covered |
| PWR-9 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | Exactly one of the two values matches. | prefers-reduced-power.html: "exactly one value of prefers-reduced-power matches"; frames.html: "the style rules of a document without script use the feature" | automated | covered |
| PWR-10 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | `no-preference` is false in a boolean context, so `(prefers-reduced-power)` means `reduce`. | prefers-reduced-power.html: "(prefers-reduced-power) is false only when the value is no-preference"; frames.html: "the style rules of a document without script use the feature" | automated | covered (test runners see the false case, which is the one an engine gets wrong) |
| PWR-11 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | `no-preference` when no power-saving mode is on, or the user agent doesn't know. | change-manual.html (its start and end); battery-manual.html | manual | manual: a setting of the device |
| PWR-12 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | `reduce` when a power-saving mode of the operating system is on. | change-manual.html; native demo "A power-saving mode gives “reduce”, and the page saves power" | manual | manual: a setting of the device |
| PWR-13 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | …also when the operating system turned it on by itself at a battery level that the user chose or agreed to. | native demo, the same row, with the device's own automatic mode | manual | manual |
| PWR-14 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | `reduce` when a power-saving mode of the user agent is on, or a setting in it that asks pages to use less power. | change-manual.html, repeated with each mode; native demo, the same row | manual | manual |
| PWR-15 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | Not `reduce` because the device runs on battery. | battery-manual.html; native demo "Running on battery isn’t enough" | manual | manual, checked by script with the Battery Status API where the browser has it |
| PWR-16 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | Not `reduce` because of the battery level. | battery-manual.html, repeated with a nearly empty battery | manual | manual |
| PWR-17 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#feature) | Not `reduce` because of the device's temperature or load. | — | — | untestable: a page can't see or safely cause either, and neither tells the tester why a value changed |
| PWR-18 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#changes) | Delayed change delivery: when a document is created, it has the actual value. That isn't a delivery, "so the minimum interval doesn't apply to the first change". | native demo "A power-saving mode gives “reduce”, and the page saves power" (it says to reload); change-manual.html, step 1 (its change comes within 10 minutes of loading) | manual | manual |
| PWR-19 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A hidden document gets no change. | change-manual.html, step 1 | manual | manual, checked by script in five documents |
| PWR-20 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | When it becomes visible, it gets the change in the task that fires `visibilitychange`. | change-manual.html, step 1 | manual | manual, checked by script in five documents. Script can hardly tell a value that a timer with no delay brings, just after the task, from one that comes in it, so that mistake isn't found |
| PWR-21 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A visible document gets a change after a random delay between zero and the maximum delay, 60 seconds, chosen for each document. | change-manual.html, step 2; native demo "A page that is open gets a change late, and each document at its own moment" | manual | manual: script measures the five delays. It fails a delay that is too long, four documents within 1 second of each other (chance: once in about 10,000 tests), and five delays under 5 seconds (once in about 250,000). That the delay is uniform would need hundreds of changes: not checked |
| PWR-22 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | At least the minimum interval, 10 minutes, passes between two values delivered to a document. | change-manual.html, step 2 | manual | manual, measured by script in five documents |
| PWR-23 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Restored from the back/forward cache, a document gets the change as it becomes visible. | change-manual.html, optional variant of step 1 | manual | manual |
| PWR-30 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A delivery restyles the document and fires `change` events at the affected `MediaQueryList` objects. | change-manual.html, both steps | manual | manual: script waits for a `change` event, and reads a style rule, in each of five documents for each delivery |
| PWR-31 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Showing a document within the minimum interval doesn't deliver a value. When the interval ends, the steps start again "as for a change of the actual value and not of the visibility state", so the change then has a random delay. | change-manual.html, the optional round | manual | manual: script fails a change within the interval, and shows the delays after it for the tester to judge |
| PWR-32 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A value that changes, and changes back before the delay is over, delivers nothing: "if … its delivered value still differs from the actual value". | change-manual.html, the first optional variant of step 1 | manual | manual: the tester reads the log. A document whose delay was under 2 seconds may have the change |
| PWR-33 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Delivering a value cancels a pending delivery, so an old one can't bring a second change within the minimum interval. | change-manual.html, the second optional variant of step 1 | manual | manual: script fails a change within the interval |
| PWR-34 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A pending delivery isn't restarted by another change: "If a delivery to the document is already pending, stop." | — | — | untestable: a restarted delay differs from a delay that isn't only in how likely each length is, and a correct browser can also deliver late when the value was back for a moment |
| PWR-24 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#reduced-exposure) | Under user control: the user can stop exposing the feature, and it is then `no-preference`. | native demo "The browser has a setting that stops exposing the feature"; change-manual.html, optional last step | manual | manual: a setting of the user agent |
| PWR-25 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#reduced-exposure) | In a reduced-exposure context it is `no-preference`, except where the user chose to report `reduce` at all times (PWR-26). | change-manual.html, optional last step (a private window) | manual | manual: the user agent decides which of its modes count |
| PWR-26 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#reduced-exposure) | The user agent may let the user report `reduce` at all times. "That choice also applies in a reduced-exposure context." | — | — | untestable: optional, and a page can't tell it from a power-saving mode |
| PWR-27 | [#privacy-third-party](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#privacy-third-party) | The same value in frames as in the top-level document, also cross-origin, nested, sandboxed, and about:blank, and not restricted by a permissions policy. | frames.html: the four "prefers-reduced-power is the same as in the top-level document in …" subtests, "the feature works in an about:blank frame"; prefers-reduced-power.html: "a frame has the same value as the page" | automated | partly: with no power-saving mode on, a frame that always gets `no-preference` passes; the manual page watches four cross-origin frames get `reduce`. After a change, a frame and the page can differ for a while, because "the delays above apply there too" |
| PWR-28 | [#security](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#security) | The feature can't change whether a power-saving mode is on. | — | — | untestable: a statement about design |
| PWR-29 | [#intro](https://arronei.github.io/CSS-Additions/system-media-queries/power-saver/spec/#intro) | The introduction, the notes (such as independence from `prefers-reduced-motion`), privacy analysis, alternate proposals, open issues, and questionnaire. | — | — | n/a (non-normative, or no behavior of their own) |

## Changes to existing subtests (needs owner approval)

No subtest was renamed, and no assertion was removed or loosened.

| Subtest | Old | New | Why |
| --- | --- | --- | --- |
| prefers-reduced-power.html: "a frame has the same value as the page" | Compared `matches` in a frame and in the page. | Added precondition: the same comparison, after checking that the page and the frame both know the feature. | It passed in a stock browser, where both are false because the feature is unknown. |

## Polyfill expected failures

All 33 subtests fail with the polyfill (before: 14 of 15; the other one passed without the feature);
[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new and lists them. The numbers are the
differences in the [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Subtests | Label | Why |
| --- | --- | --- |
| frames.html: the four subtests with a cross-origin or opaque-origin frame | limit of script | A script can't change `matchMedia()` or style sheets in a frame of another origin (4). |
| Every other subtest (29) | polyfill gap | The polyfill rewrites `@media` rules of the page only. It doesn't replace `matchMedia()`, which these subtests read, at least to prove that the feature is known, and it doesn't handle media attributes, `@import`, sheets added without a call to `update()`, or same-origin frames (3 and 4). |

## Mutation check

Nine broken copies of a reference model of a native implementation, run in every frame. Each was caught. The tests also
pass on a copy of the correct model whose value is always `reduce`, as on a device that is saving power.

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| `(prefers-reduced-power)` is always true | prefers-reduced-power.html "(prefers-reduced-power) is false only when …", frames.html "the style rules of a document without script …" |
| It also takes `low` | syntax.html "… has no values for a battery level …" |
| It is unknown in cross-origin frames, as if gated by a permissions policy | frames.html: four subtests |
| Both values match | prefers-reduced-power.html "exactly one value …", and seven more |
| No value matches where script is disabled | frames.html "the style rules of a document without script …" |
| An unknown value is false, so `not` makes it true | prefers-reduced-power.html, syntax.html: six subtests |
| The conditions of `@import` ignore the feature | contexts.html "… in an @import rule" |
| Frames always get `reduce` | frames.html: five subtests; "a frame has the same value as the page" |
| `(prefers-reduced-power = reduce)` is accepted | syntax.html "… is discrete, so range syntax is unknown" |

change-manual.html was checked the same way, with a model of delayed change delivery whose times were divided by 10 and
50. The correct model enables Pass: 120 runs, 24 of the optional round, and 20 of the second optional variant of step
1, had no failure. It isn't failed either when the tester makes a mistake (hides the page, forgets the button, changes
the setting too early or too late): the page says to start again. Seventeen wrong ones don't enable Pass: no delay, a
twentieth of the delay, the same delay in every document or in the four frames, a delay longer than the maximum, no
minimum interval, delivery while hidden, a delay or 100 milliseconds after the page is shown, no `change` event at all,
in frames, or as the page is shown, style rules that stay as they were, no delivery in frames, creation that counts as
a delivery, and, in the optional steps, a change when the page is shown within the interval, and a pending delivery
that isn't canceled. One that delivers the value from before the delay is seen in the log of the first optional
variant. One that delivers in a timer with no delay after the page is shown passes, as the table says, and so do one
where only three documents share a delay, and one where the change after the optional round has no random delay, which
the page shows for the tester to judge.

battery-manual.html was checked with a stand-in for the Battery Status API, with and without a change to `reduce`.

## Ambiguities and possible problems in the spec

None is open. The spec has settled the ones listed here before: a delivery cancels a pending one, creating a document isn't
a delivery (Privacy Protections, #delivery-definitions), and the delays apply in frames too (#privacy-third-party).
