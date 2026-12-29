# Platform media query: requirements and tests

Every testable requirement in the [Platform Media Query spec](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/),
with the subtests that check it: the explicit "must" statements, and the requirements the spec states as plain
declaratives. Rows marked "Derived" follow from Media Queries or CSS syntax, because `platform` is a discrete media
feature, rather than from a sentence of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js, run by `tools/run-tests.mjs`)
- **manual** (a person, with a `*-manual*.html` page or the [native demo](../demo/))

Summary: 41 requirements.

- **30 covered**
- **3 partly** (PMQ-9, PMQ-19, and PMQ-41: a run checks only the platform it runs on)
- **1 by a proxy** (PMQ-20: `navigator.userAgent` stands in for the `User-Agent` header)
- **5 manual** (a browser that presents another platform, reduced exposure, and the look of the example)
- **no gaps**
- **1 untestable** (rules for authors)
- **1 n/a**

Before this work there was one file with 22 subtests and no requirement list. Now there are 52 automated subtests in
five files, and a manual page.

Every subtest that expects something not to match first checks, in the same subtest, that exactly one keyword matches
(`current_platform()` in [support/helpers.js](support/helpers.js)) or that a keyword is known, so none passes in a
browser without the feature, and [baseline-passes.json](baseline-passes.json) is empty.

"platform.https.html" and the other names are files in this folder; subtest names are quoted exactly, with "…" for a
keyword.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| PMQ-1 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | `platform` is a media feature: a style rule and `matchMedia()` know it. | platform.https.html: "(platform: …) is known" (7), "style rules and matchMedia() agree about platform" | automated | covered |
| PMQ-2 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | The values are `windows`, `macos`, `ios`, `android`, `linux`, `chromeos`, and `other`. | platform.https.html: "(platform: …) is known" (7), "exactly one value of platform matches" | automated | covered |
| PMQ-3 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | "Type: discrete": there is no range form. | platform-syntax.html: "(platform = windows) is unknown", "(windows = platform) is unknown", "(platform >= windows) is unknown", "(platform < windows) is unknown"; platform.https.html: "(min-platform: windows) is unknown", "(max-platform: windows) is unknown" | automated | covered |
| PMQ-4 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Derived (Media Queries): the value is one keyword, not a number, string, list, CSS-wide keyword, or nothing. | platform-syntax.html: "(platform: initial) is unknown", "(platform: windows, macos) is unknown", "(platform:) is unknown", "(platform: \"\") is unknown"; platform.https.html: "(platform: 0) is unknown", "(platform: \"windows\") is unknown", "(platform: windows windows) is unknown" | automated | covered |
| PMQ-5 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Derived (CSS syntax): the feature name and keywords are ASCII case-insensitive, and white space and comments don't matter. | platform-syntax.html: "the feature and its keywords match in any case, and with any white space and comments"; platform.https.html: "(platform: WINDOWS) is known" | automated | covered |
| PMQ-6 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | The actual value is the keyword for the document's reported platform, so exactly one keyword matches. | platform-frames.https.html: "only the reported platform matches, and the negation of every other keyword does"; platform.https.html: "platform is the reported platform", "exactly one value of platform matches" | automated | covered |
| PMQ-7 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Every keyword that isn't the value is false, not unknown, so its negation is true. | platform-syntax.html: "every keyword in the list is true or false, and its negation the opposite" | automated | covered |
| PMQ-8 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | "In a boolean context, the feature is always true", also for `other`. | platform.https.html: "(platform) is always true", "(platform) is known"; platform-syntax.html: "every keyword in the list is true or false, and its negation the opposite"; platform-frames.https.html: every frame subtest | automated | covered (for `other` only where the test machine reports it; checked with an emulated "Fuchsia") |
| PMQ-9 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | "A user agent must report other for a platform that has no keyword." | platform-frames.https.html: "only the reported platform matches, and the negation of every other keyword does"; platform.https.html: "platform is the reported platform" | automated | partly: checked only when the tests run on such a platform (see PMQ-19) |
| PMQ-41 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | `linux` is Linux, or another Unix-like desktop system "that the user agent reports as Linux". One that it reports by another name in `navigator.userAgentData.platform`, "such as "FreeBSD", is other". | the subtests of PMQ-9 | automated | partly: checked only when the tests run on such a system. Checked on the model with an emulated "FreeBSD" |
| PMQ-10 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | "must not invent keywords": the list is closed. | platform-syntax.html: "names of other systems, and other names of the listed ones, aren't keywords"; platform.https.html: "(platform: no-such-value) is unknown" | automated | covered (eleven likely inventions) |
| PMQ-11 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#new-keywords) | A keyword outside the list is unknown, and a query that evaluates to unknown matches nothing. | platform.https.html: "a keyword that isn't in the list is unknown, and only its own query in a list is dropped"; platform-syntax.html: "a new keyword is dropped from a style rule's list, and the rest of the list still applies" | automated | covered |
| PMQ-12 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#new-keywords) | "The negation of an unknown value is also unknown", so it matches nothing either. | the same two subtests; platform.https.html: "not (platform: no-such-value) is unknown" | automated | covered |
| PMQ-13 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#new-keywords) | Derived (Media Queries): unknown follows three-valued logic in `and`, `or`, and `not`. | platform-syntax.html: "an unknown keyword takes part in and, or, and not as unknown" | automated | covered |
| PMQ-14 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#new-keywords) | In a comma-separated list "only the query that evaluates to unknown is dropped", so the example's rule still applies. | platform-syntax.html: "a new keyword is dropped from a style rule's list, and the rest of the list still applies"; platform.https.html: "a keyword that isn't in the list is unknown, and only its own query in a list is dropped" | automated | covered |
| PMQ-15 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#new-keywords) | "A page can't test for a keyword with @supports." | platform-syntax.html: "@supports doesn't accept the feature" | automated | covered |
| PMQ-16 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#new-keywords) | `matchMedia("(platform: x), not all and (platform: x)").matches` is true when the keyword is known and false when it isn't. | every "… is known" and "… is unknown" subtest: they use this expression | automated | covered |
| PMQ-17 | [#platform-source](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#platform-source) | Step 1: where `navigator.userAgentData` exists, the reported platform is its `platform`, mapped with the table. | platform-frames.https.html: "only the reported platform matches, and the negation of every other keyword does"; platform.https.html: "platform is the reported platform" | automated | covered |
| PMQ-18 | [#platform-source](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#platform-source) | Step 1: …"or would have if the document were a secure context". | platform-insecure-context.html: "platform doesn't depend on whether the document is a secure context", "platform is available in a document that isn't a secure context" | testdriver (`bless()`, to open a secure window) | covered |
| PMQ-19 | [#platform-source](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#platform-source) | The table: Android, Chrome OS, Chromium OS, iOS, Linux, macOS, and Windows, and `other` for any other value. | the subtests of PMQ-17; platform-user-agent-manual.https.html | automated + manual | partly: a run checks the row of the machine it runs on.<br><br>WPT has no command that changes the platform a browser presents, so the other rows need runs on other systems, or the manual page.<br><br>The subtests were checked against the model with six emulated platforms (see Mutation check) |
| PMQ-20 | [#platform-source](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#platform-source) | Step 2: otherwise, the platform that the `User-Agent` header identifies. | the subtests of PMQ-17, in a browser without `navigator.userAgentData` | automated | proxy: `navigator.userAgent` stands in for the header (HTML gives both the same default `User-Agent` value). A server that echoes the header would need a wptserve handler, which this repository's runner can't run |
| PMQ-21 | [#platform-source](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#platform-source) | A user agent that presents itself as another platform reports that one. | platform-user-agent-manual.https.html; native demo "It follows a browser that presents itself as another platform, from the next load on" | manual | manual: no test API makes a browser present another platform |
| PMQ-22 | [#platform-source](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#platform-source) | A user agent that hides or normalizes the platform reports the normalized one, or `other` if it identifies none. | platform-user-agent-manual.https.html, optional step; native demo "A private window reports the same" | manual | manual: no test API turns these modes on. The automated subtests check it when run in such a mode |
| PMQ-23 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#changes) | The value is determined when the document is created and "doesn't change while the document exists": not with the viewport. | platform-contexts.html: "platform doesn't change when the viewport becomes as small as a phone's" | automated | covered |
| PMQ-24 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#changes) | …and not when the platform the user agent presents changes: only the next document gets the new value. | platform-user-agent-manual.https.html (the script fails the test if the value changes before a reload); native demo, as PMQ-21 | manual | manual: as PMQ-21 |
| PMQ-25 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#changes) | No `change` event ever fires at a `MediaQueryList` because of the feature. | platform-contexts.html: the same subtest; platform-user-agent-manual.https.html | automated + manual | covered |
| PMQ-26 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#reduced-exposure) | In a reduced-exposure context the feature still reports the reported platform. | platform-user-agent-manual.https.html, optional step; native demo "A private window reports the same" | manual | manual: the user agent decides which modes count, and none can be turned on by a test. Script-disabled documents: PMQ-28 |
| PMQ-27 | [#privacy-exposed](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#privacy-exposed) | It doesn't reveal versions, models, or the browser. | platform-syntax.html: the closed list subtests | automated | covered through the closed list |
| PMQ-28 | [#privacy-nothing-new](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#privacy-nothing-new) | Documents where script is disabled have the same value. | platform-frames.https.html: "the style sheet of a document without script sees the same platform"; platform.https.html: "platform is the same in a document without script" | automated | covered |
| PMQ-29 | [#privacy-third-party](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#privacy-third-party) | Cross-origin frames have the same value as the top-level document. | platform-frames.https.html: "platform is the same in a cross-origin frame", "platform is the same in a sandboxed frame with an opaque origin" | automated | covered |
| PMQ-30 | [#privacy-third-party](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#privacy-third-party) | …also in nested frames, and in a frame with no URL of its own. | platform-frames.https.html: "platform is the same in a frame nested in a cross-origin frame", "platform is the same in an initial about:blank document" | automated | covered |
| PMQ-31 | [#privacy-third-party](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#privacy-third-party) | Derived: nothing restricts it, so a policy that blocks the platform client hint doesn't either (`navigator.userAgentData.platform` isn't restricted by it). | platform-frames.https.html: "platform is the same in a cross-origin frame whose policy blocks the platform client hint" | automated | covered |
| PMQ-32 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Derived (Media Queries): it works in nested `@media`, and inside `@supports` and `@layer`. | platform-contexts.html: "platform in nested @media rules" | automated | covered |
| PMQ-33 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Derived: in the media query of `@import`. | platform-contexts.html: "platform in the media query of an @import rule" | automated | covered |
| PMQ-34 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Derived: in the `media` attributes of `link` and `style`. | platform-contexts.html: "platform in the media attributes of link and style" | automated | covered |
| PMQ-35 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Derived: in the `media` attribute of `source`. | platform-contexts.html: "platform in the media attribute of source" | automated | covered |
| PMQ-36 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Derived: in constructed style sheets. | platform-contexts.html: "platform in constructed style sheets" | automated | covered |
| PMQ-37 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#feature) | Derived: with media types and other features. | platform-syntax.html: "platform combines with media types and other media features" | automated | covered |
| PMQ-38 | [#example-intro](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#example-intro) | The introduction's example shows the conventions of the platform. | native demo "The example follows your platform" | manual | manual: derived from the rows above |
| PMQ-39 | [#security](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#security) | Security considerations: what authors should and must not use the feature for. | none | none | untestable: rules for authors |
| PMQ-40 | [#alternate-proposals](https://arronei.github.io/CSS-Additions/system-media-queries/platform/spec/#alternate-proposals) | Alternate proposals, open issues, and the questionnaire. | none | none | n/a: not requirements |

How the browser serializes a query (`MediaQueryList.media`, `conditionText`) is CSSOM's, and this spec says nothing
about it, so it isn't tested.

## Changes to existing subtests (needs owner approval)

None. All 22 existing subtests are as they were; the new cases are in new files.

## Polyfill expected failures

All 52 subtests fail with the polyfill, and are listed in
[polyfill/expected-failures.json](../polyfill/expected-failures.json). "Limit of script" means a script can't do it,
"polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong.

| Subtests | Label | Why |
| --- | --- | --- |
| Every subtest of platform.https.html, platform-syntax.html, platform-contexts.html, and platform-insecure-context.html; in platform-frames.https.html, "only the reported platform matches, …", the about:blank subtest, the subtest without script, and the frame nested in a cross-origin frame | polyfill gap | The polyfill only rewrites `@media` rules in the style sheets of its own document. It doesn't replace `matchMedia()`, which nearly every subtest uses, at least to prove that the feature is there.<br><br>A script could replace it, rewrite the media of `@import`, `link`, `style`, `source`, and constructed style sheets, and reach same-origin frames, with or without script. |
| platform-frames.https.html: "platform is the same in a cross-origin frame", "… in a cross-origin frame whose policy blocks the platform client hint", "… in a sandboxed frame with an opaque origin" | limit of script | A page's script can't reach into a frame of another origin. (Such a frame can load the polyfill itself; these don't.) |

## Mutation check

The polyfill fails every subtest, so the tests were checked with a script that models a native implementation in every
frame. All 52 pass on it. These 14 copies of it each have one plausible mistake, and each fails at least one subtest:

| Mistake | Caught by |
| --- | --- |
| Reads the client hint only where the document is a secure context, and is `other` elsewhere | platform-insecure-context.html |
| `other` in cross-origin frames, as if the feature were frame-scoped | the cross-origin frame subtests |
| `other` in documents without script | both subtests without script |
| An unknown keyword is false, not unknown, so its negation matches | 13 subtests |
| Accepts `(platform = linux)` | "(platform = windows) is unknown" |
| Invents `unknown`, `ipados`, and `freebsd` | "names of other systems, …" |
| Switches to `android` in a narrow viewport | "platform doesn't change when the viewport …" |
| Follows the `ch-ua-platform` permissions policy | the frame whose policy blocks the hint |
| Case-sensitive keywords | "the feature and its keywords match in any case, …" |
| Ignores the `media` attribute of `source` | "platform in the media attribute of source" |
| `other` in the initial about:blank document | the about:blank subtest |
| `(platform)` is false | the boolean subtests, in every frame |
| Maps "Linux" to `other` | "only the reported platform matches, …", and the frame subtests |
| Drops a whole list because of one unknown query | the list subtests |

The model was also run with the browser presenting Windows, macOS, iOS, Android, Chromium OS, Fuchsia, and FreeBSD
(through the DevTools protocol, which WPT doesn't have).

The values are `windows`, `macos`, `ios`, `android`, `chromeos`, `other`, and `other`, and the subtests pass, except
that "platform doesn't depend on whether the document is a secure context" fails on some of them, because the
emulation doesn't reach the window that it opens.

The manual page was checked the same way: a model that reads the platform live fails it before the reload, and one
that fixes it when the document is created passes.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged, and the tests avoid each case.

1. **An insecure document can learn more than its requests say.** The abstract says the feature "adds no information
   to any context", but step 1 uses the value `userAgentData.platform` "would have if the document were a secure
   context".

   Where a browser's client hints and `User-Agent` header disagree, an insecure document, which gets no client hints,
   learns the hint's platform from a style sheet. The note in #platform-source mentions browsers that report different
   platforms in different places, but not this case. The tests follow step 1.
2. **A frame created after the platform changed.** #changes fixes the value when each document is created, and #privacy-third-party says that a cross-origin frame has "the same value … as in the top-level document".

   If the user changes what the browser presents without a reload, and the page then adds a frame, both can't hold.
   The automated tests don't cover it.

   The native demo does: its frame rows add new frames each time the checks run, and compare each with what the
   browser presents to it at that moment, as #changes and #platform-source say.
3. **What the `User-Agent` header identifies.** Step 2 has no algorithm for finding the platform in a `User-Agent`
   string, for example which of two names wins. The tests use the usual tokens, look for Android and CrOS before
   Linux, and take any string with Linux, X11, or BSD as `linux`.

   A television whose string has a Linux token (webOS's "Web0S; Linux/SmartTV", Tizen's "Linux; Tizen") could rightly
   be `other`, and so could a browser without client hints that names FreeBSD, because `linux` is for systems reported
   as Linux. The tests would fail such a browser: judge it by hand.
