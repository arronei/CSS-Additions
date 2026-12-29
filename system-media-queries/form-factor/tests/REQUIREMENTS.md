# Form factor media query: requirements and tests

Every testable requirement in the [Form Factor Media Query
spec](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/), with the subtests that check
it: the explicit "must" statements, the requirements the spec states as plain declaratives, and the parts of [Privacy
Protections for Media
Features](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#frame-scoped) that it
uses.

Rows marked "Derived" follow from Media Queries or CSS syntax, because `form-factor` is a discrete media feature,
rather than from a sentence of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **manual** (a person, with a `*-manual*.html` page or the [native demo](../demo/))

Summary: 45 requirements.

- **21 covered**
- **15 partly** (all are fully checked only on some devices)
- **7 manual** (what the device is, a television, another presented device, and the browser's settings)
- **no gaps**
- **1 untestable** (rules for authors)
- **1 n/a**

Before this work there was one file with 24 subtests and no requirement list. Now there are 70 automated subtests in nine
files, and a manual page.

Every subtest that expects something not to match first checks, in the same subtest, that at least one keyword matches
(`current_form_factors()` in [support/helpers.js](support/helpers.js)) or that a keyword is known, and a frame's report
must hold exactly the keywords the spec gives it. So none passes in a browser without the feature, and
[baseline-passes.json](baseline-passes.json) is empty.

**What a desktop run can't show.** On most computers and phones the only form factor is the coarse one, so the value a
frame gets when it is allowed the policy and when it isn't are the same.

There the frame subtests still catch a wrong restricted value (none, `other`, or the wrong mobile bit), but not a
browser that ignores the policy. WPT has no command that changes the device a browser presents.

So run them once on a device with another form factor, or run
[form-factor-device-manual.https.html](form-factor-device-manual.https.html), where DevTools presents a watch. A
browser's own test suite can do the same with the DevTools protocol (`Emulation.setUserAgentOverride` takes
`formFactors`).

**The test server.** form-factor-policy-header-delegates.https.html needs a header with the port of the server, so its
header is in a `.sub.headers` file, whose `{{…}}` wptserve and this repository's `tools/test-server.mjs` fill in.

The names of files are in this folder; subtest names are quoted exactly, with "…" for a keyword or for the rest of a
name.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| FF-1 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | `form-factor` is a media feature: a style rule and `matchMedia()` know it. | form-factor.https.html: "(form-factor: …) is known" (9), "style rules and matchMedia() agree about form-factor" | automated | covered |
| FF-2 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | The values are `desktop`, `mobile`, `tablet`, `tv`, `watch`, `xr`, `eink`, `automotive`, and `other`. | form-factor.https.html: "(form-factor: …) is known" (9) | automated | covered |
| FF-3 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | "Type: discrete": there is no range form. | form-factor-syntax.html: "(form-factor = desktop) is unknown", "(desktop = form-factor) is unknown", "(form-factor >= mobile) is unknown", "(form-factor < tablet) is unknown"; form-factor.https.html: "(min-form-factor: desktop) is unknown", "(max-form-factor: desktop) is unknown" | automated | covered |
| FF-4 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | Derived (Media Queries): the value is one keyword, not a list of them, a number, a string, or a CSS-wide keyword. | form-factor-syntax.html: "(form-factor: initial) is unknown", "(form-factor: watch, mobile) is unknown", "(form-factor: watch mobile) is unknown", "(form-factor:) is unknown"; form-factor.https.html: "(form-factor: 0) is unknown", "(form-factor: \"desktop\") is unknown", "(form-factor: desktop desktop) is unknown" | automated | covered |
| FF-5 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | Derived (CSS syntax): the feature name and keywords are ASCII case-insensitive, and white space and comments don't matter. | form-factor-syntax.html: "the feature and its keywords match in any case, and with any white space and comments"; form-factor.https.html: "(form-factor: DESKTOP) is known" | automated | covered |
| FF-6 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | A keyword matches "when that keyword is one of the document's form factors", so several can match at once. | form-factor-hint.https.html: "all of the document's form factors match at the same time"; form-factor-syntax.html: "each keyword is tested on its own against the document's set of form factors"; form-factor-device-manual.https.html | automated + manual | partly: on a device with one form factor nothing shows that two can match; form-factor-device-manual.https.html does, with Watch and Mobile |
| FF-7 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | Every document has at least one form factor. | form-factor.https.html: "at least one value of form-factor matches"; every new subtest, as its precondition | automated | covered |
| FF-8 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | A keyword that isn't one of the form factors is false, not unknown, so its negation is true. | form-factor-syntax.html: "every keyword in the list is true or false, and its negation the opposite" | automated | covered |
| FF-9 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | "In a boolean context, the feature is always true", also where it is restricted. | form-factor.https.html: "(form-factor) is always true"; form-factor-syntax.html: "every keyword in the list is true or false, and its negation the opposite"; form-factor-policy-header.https.html: "a top-level document that isn't allowed ch-ua-form-factors has the coarse form factor"; form-factor-frames.https.html: every frame report | automated | covered |
| FF-10 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | What each keyword means (a watch is worn on the wrist, and so on). | form-factor-device-manual.https.html; native demo "The lit tiles describe this device, as the browser presents it" | manual | manual: only a person can say what the device is |
| FF-11 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | "A document whose form factors are empty or unknown has other as its only form factor, except on a television, where #tv makes it tv alone." | form-factor-hint.https.html: "the form factors are those of the client hint, or agree with the platform the user agent presents"; form-factor.https.html: "the form factors are those of the client hint, plus tv"; form-factor-device-manual.https.html | automated + manual | partly: needs a browser whose hint is empty. Checked on the model with an emulated empty hint, on a computer and on a television |
| FF-12 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | "A user agent must report other for a kind of device with no keyword." | the same hint subtest | automated | partly: needs such a device |
| FF-13 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | "must not invent keywords": the list is closed. | form-factor-syntax.html: "names of other devices, and other names of the listed ones, aren't keywords"; form-factor.https.html: "(form-factor: no-such-value) is unknown" | automated | covered (twelve likely inventions) |
| FF-14 | [#example-multiple](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#example-multiple) | `(form-factor: mobile) and (not (form-factor: watch))` matches phones but not watches. | form-factor-syntax.html: "each keyword is tested on its own against the document's set of form factors"; native demo "Phones but not watches: …" | automated | covered |
| FF-15 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#new-keywords) | A keyword outside the list is unknown, and a query that evaluates to unknown, also through a negation, matches nothing. | form-factor.https.html: "a keyword that isn't in the list is unknown", "not (form-factor: no-such-value) is unknown"; form-factor-syntax.html: "a new keyword is dropped from a style rule's list, and the rest of the list still applies" | automated | covered |
| FF-16 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#new-keywords) | Derived (Media Queries): unknown follows three-valued logic in `and`, `or`, and `not`. | form-factor-syntax.html: "an unknown keyword takes part in and, or, and not as unknown" | automated | covered |
| FF-17 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#new-keywords) | In a comma-separated list "only that query is dropped". | form-factor-syntax.html: "a new keyword is dropped from a style rule's list, and the rest of the list still applies"; form-factor.https.html: "a keyword that isn't in the list is unknown" | automated | covered |
| FF-18 | [#new-keywords](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#new-keywords) | "A page can't test for a keyword with @supports", but `matchMedia("(form-factor: x), not all and (form-factor: x)")` can. | form-factor-syntax.html: "@supports doesn't accept the feature"; every "… is known" and "… is unknown" subtest uses the expression | automated | covered |
| FF-19 | [#source](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#source) | A user agent with client hints "must report the same form factors that it reports in Sec-CH-UA-Form-Factors", lowercased, plus `tv` where it applies. | form-factor-hint.https.html: "the form factors are those of the client hint, or agree with the platform the user agent presents"; form-factor.https.html: "the form factors are those of the client hint, plus tv"; form-factor-device-manual.https.html | automated + manual | covered, for the form factors of the device the tests run on; read with `getHighEntropyValues()`, not from the request header |
| FF-20 | [#source](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#source) | A user agent without the hint that presents itself as a desktop system reports `desktop` (plus `tv`). | the same hint subtest, in a browser without `getHighEntropyValues()` | automated | covered (such a browser is needed) |
| FF-21 | [#source](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#source) | Any other user agent without the hint reports the kinds of device that match the definitions. | native demo "The lit tiles describe this device, as the browser presents it" | manual | manual: only a person can say what the device is |
| FF-42 | [#source](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#source) | "In a document that isn't a secure context, … the form factor is the coarse form factor", also in an HTTPS frame of an insecure page, which isn't a secure context either. | form-factor-insecure-context.html: "a document that isn't a secure context has the coarse form factor", "an HTTPS frame in a document that isn't a secure context has the coarse form factor, though the page allows it more" | automated | partly: as FF-28 |
| FF-43 | [#source](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#source) | "#frames and #reduced-exposure take precedence over this rule, even where the user agent gives script in the document more": a frame that isn't allowed has the coarse form factor though its own `getHighEntropyValues()` returns the full list. | form-factor-frames.https.html: every "… gets the coarse form factor" subtest; form-factor-device-manual.https.html | automated + manual | partly: as FF-28 |
| FF-22 | [#tv](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#tv) | "A user agent must report tv for a television or set-top device", even though the hint can't. | form-factor-device-manual.https.html, "A television" | manual | manual: needs a television |
| FF-23 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#changes) | The value "doesn't change while the document exists": not with the viewport, and no `change` event fires. | form-factor-contexts.html: "form-factor doesn't change when the viewport becomes as small as a watch's" | automated | covered |
| FF-24 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#changes) | …and not when the iframe's `allow` attribute changes: only the next document gets the new policy. | form-factor-frames.https.html: "a changed allow attribute has no effect until the frame loads another document" | automated | partly: as FF-28 |
| FF-25 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#changes) | …and not when the device that the user agent presents changes. | form-factor-device-manual.https.html (the script fails the test if the value changes before a reload) | manual | manual: no test API makes a browser present another device |
| FF-26 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | The feature uses frame-scoped exposure with `ch-ua-form-factors`, whose default allowlist is `'self'`: a same-origin frame has the page's form factors. | form-factor-frames.https.html: "a same-origin frame has the page's form factors", "an initial about:blank document has the page's form factors" | automated | covered |
| FF-27 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | A cross-origin frame that the page allows (`allow="ch-ua-form-factors"`, its origin, or `*`) has them too, and so does a same-origin frame in it. | form-factor-frames.https.html: "a cross-origin frame with allow=\"ch-ua-form-factors\" has the page's form factors", "a cross-origin frame allowed by its origin has the page's form factors", "a sandboxed frame with allow=\"ch-ua-form-factors *\" has the page's form factors", "a same-origin frame inside a cross-origin frame that is allowed has the page's form factors"; form-factor-device-manual.https.html | automated + manual | partly: as FF-28, the other way around: a browser that never allows a cross-origin frame passes there |
| FF-28 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | "In a document that isn't allowed to use it, the feature takes its restricted value, which is the coarse form factor": a cross-origin frame, by default. | form-factor-frames.https.html: "a cross-origin frame with no allow attribute gets the coarse form factor", "a cross-origin frame whose allow attribute names another feature gets the coarse form factor"; form-factor-device-manual.https.html | automated + manual | partly: a browser that ignores the policy passes on a device whose only form factor is the coarse one (see "What a desktop run can't show"); form-factor-device-manual.https.html covers that |
| FF-29 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | …a frame allowed only for another origin, or with `'none'`. | form-factor-frames.https.html: "a cross-origin frame allowed only for another origin gets the coarse form factor", "a same-origin frame with allow=\"ch-ua-form-factors 'none'\" gets the coarse form factor"; form-factor.https.html: "a frame that isn't allowed ch-ua-form-factors gets the coarse form factor" | automated | partly: as FF-28 |
| FF-30 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | …a sandboxed frame, whose origin is opaque, so `'self'` doesn't include it. | form-factor-frames.https.html: "a sandboxed frame with an opaque origin gets the coarse form factor"; native demo | automated | partly: as FF-28 |
| FF-31 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | …a frame inside a frame that isn't allowed, even with the page's own origin. | form-factor-frames.https.html: "a frame with the page's own origin, inside a cross-origin frame that isn't allowed, gets the coarse form factor" | automated | partly: as FF-28 |
| FF-32 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | A site can turn the feature off "for itself and all of its frames with a Permissions-Policy header" (Privacy Protections, #frame-scoped). | form-factor-policy-header.https.html: both subtests | automated | partly: as FF-28 |
| FF-44 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | "A Permissions-Policy header that lists the frame's origin … is enough on its own": a frame it lists has the page's form factors with no `allow` attribute, and one it doesn't list has the coarse one. | form-factor-policy-header-delegates.https.html: both subtests | automated | partly: as FF-28 |
| FF-45 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | A header that lists only the page (`(self)`) keeps the feature from a cross-origin frame whatever its `allow` attribute, and not from a same-origin frame. (From ["allowed to use"](https://w3c.github.io/webappsec-permissions-policy/#algo-define-inherited-policy-in-container): the header is checked before the attribute.) | form-factor-policy-header-self.https.html: both subtests | automated | partly: as FF-28 |
| FF-33 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#frames) | The policy applies to documents without script too. | form-factor-frames.https.html: "documents without script follow the same policy" | automated | partly: as FF-28 |
| FF-34 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#reduced-exposure) | The coarse form factor is `mobile` if the user agent reports itself as mobile, and `desktop` otherwise: one keyword, never `other` or nothing. | every "… gets the coarse form factor" subtest; form-factor-policy-header.https.html: both subtests | automated | covered, for the mobile bit of the browser the tests run on; read from `userAgentData.mobile` and `navigator.userAgent` |
| FF-35 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#reduced-exposure) | In a reduced-exposure context, the feature is the coarse form factor. | form-factor-device-manual.https.html, "Optional: a private window"; native demo | manual | manual: the user agent decides which modes count, and no test can turn one on |
| FF-36 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#reduced-exposure) | The feature is under user control: "the user agent must give the user a way to stop exposing it", and it is then the coarse form factor. | form-factor-device-manual.https.html, "The browser's own setting"; native demo "The user can turn the feature off, …" | manual | manual: a browser setting. Pass needs a page with more than the coarse form factor, and then, with the browser presenting the same device, one with only that |
| FF-37 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | Derived (Media Queries): it works in nested `@media`, `@supports`, and `@layer`, in `@import`, in the `media` attributes of `link`, `style`, and `source`, and in constructed style sheets. | form-factor-contexts.html: "form-factor in nested @media rules", "form-factor in the media query of an @import rule", "form-factor in the media attributes of link and style", "form-factor in the media attribute of source", "form-factor in constructed style sheets" | automated | covered |
| FF-38 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#feature) | Derived: with media types and other features. | form-factor-syntax.html: "form-factor combines with media types and other media features" | automated | covered |
| FF-39 | [#example-intro](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#example-intro) | The introduction's example adapts the page to the device. | native demo "The example adapts to this device" | manual | manual: derived from the rows above |
| FF-40 | [#security](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#security) | Security considerations: what authors should and must not use the feature for. | none | none | untestable: rules for authors |
| FF-41 | [#alternate-proposals](https://arronei.github.io/CSS-Additions/system-media-queries/form-factor/spec/#alternate-proposals) | Alternate proposals, open issues, and the questionnaire. | none | none | n/a: not requirements |

How the browser serializes a query (`MediaQueryList.media`, `conditionText`) is CSSOM's, and this spec says nothing
about it, so it isn't tested.

## Changes to existing subtests (needs owner approval)

Two corrections, both in form-factor.https.html, and both approved by the spec's editor on 2026-12-23. The other 22
existing subtests are as they were, and the new cases are in new files.

| Subtest | Old behavior | New behavior | Why | Approved |
| --- | --- | --- | --- | --- |
| "the form factors are those of the client hint, plus tv" | Failed a browser that is `other` because its hint is empty ("other isn't in the hint"), and expected every value of the hint to be a keyword. | An empty hint, and a value with no keyword, count as `other`. With an empty hint, `other` isn't expected where `tv` matches. | "A document whose form factors are empty or unknown has other as its only form factor, except on a television, where #tv makes it tv alone", and "A user agent must report other for a kind of device with no keyword" (#feature). | The spec's editor, 2026-12-23 |
| "a frame that isn't allowed ch-ua-form-factors gets the coarse form factor", through the `mobile()` helper | `navigator.userAgentData?.mobile ?? /Mobile/.test(navigator.userAgent)`: the `User-Agent` string counted only without the hint, and any word with "Mobile" in it counted. | `navigator.userAgentData?.mobile \|\| /\bMobile\b/.test(navigator.userAgent)`. | The coarse form factor is `mobile` if the user agent reports itself as mobile in the hint, in `userAgentData.mobile`, "or with a "Mobile" token in its User-Agent header" (#reduced-exposure). | The spec's editor, 2026-12-23 |

## Polyfill expected failures

All 70 subtests fail with the polyfill, and are listed in
[polyfill/expected-failures.json](../polyfill/expected-failures.json). "Limit of script" means a script can't do it,
"polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong.

| Subtests | Label | Why |
| --- | --- | --- |
| Every subtest not in the next row (57) | polyfill gap | The polyfill only rewrites `@media` rules in the style sheets of its own document. It doesn't replace `matchMedia()`, which nearly every subtest uses, at least to prove that the feature is there.<br><br>A script could replace it, rewrite the media of `@import`, `link`, `style`, `source`, and constructed style sheets, read the page's own policy, and reach same-origin frames, with or without script. |
| form-factor-frames.https.html: the subtests with a cross-origin or a sandboxed frame (8), except the frame with the page's own origin inside a cross-origin one; form-factor-policy-header.https.html: "frames of a page that isn't allowed ch-ua-form-factors have the coarse form factor, whatever their allow attribute" (1); form-factor-policy-header-delegates.https.html (2); form-factor-policy-header-self.https.html: the cross-origin frame (1); form-factor-insecure-context.html: the HTTPS frame (1) | limit of script | A page's script can't reach into a frame of another origin. (Such a frame can load the polyfill itself; these don't.) |

## Mutation check

The polyfill fails every subtest, so the tests were checked with a script that models a native implementation in every
frame, on seven emulated devices: a desktop computer, a watch (`watch` and `mobile`), an e-ink tablet (`eink` and
`tablet`, not mobile), a television (`desktop` and `tv`), a television whose hint is empty (`tv`), another device
whose hint is empty (`other`), and a browser whose hint says it isn't mobile while its `User-Agent` string says
"Mobile".

All 70 subtests pass on each. The model without `navigator.userAgentData` passes too, except "the form factors are
those of the client hint, plus tv", which is optional there. These 24 copies of the model each have one plausible
mistake:

| Mistake | Caught on a desktop computer | Caught on the watch or the e-ink tablet |
| --- | --- | --- |
| Ignores the policy | no | yes: 11 subtests |
| Doesn't apply the default allowlist to cross-origin frames | no | yes |
| Never allows a cross-origin frame, whatever its `allow` attribute | no | yes |
| Ignores the `Permissions-Policy` header | no | yes |
| Reads the `allow` attribute when a query is evaluated, not when the document is created | no | yes |
| Gives documents without script the coarse form factor | no | yes |
| Restricted value `other` | yes | yes |
| Restricted value with no keyword at all | yes | yes |
| Coarse form factor that is always `desktop` | no | yes, on the watch |
| Matches only one of several form factors | no | yes |
| Adds the coarse form factor to the hint's | no | yes, on the tablet |
| Doesn't map "EInk" and "XR" to keywords | no | yes, on the tablet |
| An unknown keyword is false, not unknown | yes | yes |
| Accepts `(form-factor = desktop)` | yes | yes |
| Invents `vr` and `unknown` | yes | yes |
| Gives an insecure document the device's form factors | no | yes |
| Checks only the frame's own scheme, so an HTTPS frame of an insecure page has them | no | yes |
| `other` in an insecure document | yes | yes |
| No keyword in an insecure document | yes | yes |
| Needs the `allow` attribute as well as a header that lists the frame | no | yes |
| A header that lists one other origin allows every frame | no | yes |
| Lets the `allow` attribute give what the header keeps to the page | no | yes |
| `(self)` in the header keeps the feature from same-origin frames | no | yes |
| Becomes a watch in a small viewport | yes | yes, on the tablet |

The manual page was checked the same way. With the watch it enables the first Pass for the model, and fails the copy
that ignores the policy, one that reports a keyword the hint doesn't have, and one that changes without a reload.

For the browser's setting it enables Pass when the feature is turned off between two loads, and not when nothing
changes, when `other` is left, or when only DevTools was changed back. A television with an empty hint, and a browser
with the feature turned off, don't fail.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged, and the tests avoid each case, except where an item says what they assume.

1. **A hint with only unlisted values, on a television.** An empty hint is `tv` alone there (#feature), but the spec
   doesn't say whether `other`, for a value with no keyword, stays beside `tv`. form-factor-hint.https.html accepts both;
   the older "the form factors are those of the client hint, plus tv" expects `other` too. No value like that exists.
2. **Conflicting mobile signals.** The coarse form factor is `mobile` if any of three signals says so. The spec doesn't
   say why they could differ. The tests take the "or" as written.
3. **Which platforms are "a desktop system".** A user agent without the hint must be `desktop` when it presents itself
   as one. The tests take a `User-Agent` string with `Windows NT`, `Macintosh`, or `X11` as one.
4. **A header that lists only the page, and an `allow` attribute.** #frames says a site delegates the hint with the
   attribute "or" a header. The tests follow Permissions Policy, where a header that doesn't list the frame's origin
   wins over the attribute.
