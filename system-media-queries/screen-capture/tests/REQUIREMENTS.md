# Screen capture media query: requirements and tests

Every testable requirement in the [Screen Capture Media Query spec](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/),
with the subtests that check it. Rows marked "Derived" follow from Media Queries, CSSOM, or CSS Syntax.

The feature is always evaluated with *protected evaluation*, which
[Privacy Protections for Media Features](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/) defines. The tests of
protected evaluation itself use `screen-capture` too, and are in [that proposal's tests](../../privacy-protections/tests/): which properties
are painted, and everything that must not change. Rows here that say "covered there" mean
[its requirements](../../privacy-protections/tests/REQUIREMENTS.md), and nothing is checked twice.

How it's checked:

- **automated** (testharness.js, and one reftest)
- **manual** (a person with a browser, with [screen-capture-manual.https.html](screen-capture-manual.https.html) or
  the [native demo](../demo/), and script checks what it can)

Summary: 39 requirements.

- **22 covered**
- **0 partly**
- **13 manual**
- **no gaps**
- **2 untestable**
- **2 n/a**

Before this work the tests had 19 subtests in 2 files, and a manual page without checks. Now there are 53 subtests in 7 files and 1 manual page. In a stock
browser none of them passes (2 did before), so [baseline-passes.json](baseline-passes.json) is empty.

**The tests that capture the tab** are display-media.https.html and painted.https.html. They read captured frames, because nothing else
shows painted style to script. They need a runner that accepts `getDisplayMedia()` for the tab: [README.md](README.md#capture-tests) says how. In a runner
that doesn't, both end with PRECONDITION_FAILED, which says nothing about the browser.

Subtest names are quoted exactly. `syntax.html`, `contexts.html`, `frames.html`, `screenshot.html`, `display-media.https.html`, `painted.https.html`, and
`manual.https.html` stand for `screen-capture-syntax.html` and so on. Every subtest that asserts that something is unknown, doesn't match, or doesn't change
first proves that the feature is known.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| SC-1 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | `screen-capture` takes `none` and `active`. | screen-capture.html: "(screen-capture: none) is known", "(screen-capture: active) is known" | automated | covered |
| SC-2 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | It takes no other value: nothing that says what is captured, or by whom, and no CSS-wide keyword, number, string, function, or list. Derived (Media Queries 5): such a value makes the condition unknown, not false. | screen-capture.html: the "(screen-capture: …) is unknown" and "not (screen-capture: no-such-value) is unknown" subtests; syntax.html: "screen-capture takes no CSS-wide keywords, numbers, strings, functions, or lists", "screen-capture has no values that say more about a capture" | automated | covered |
| SC-3 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | Its type is discrete: no `min-` and `max-` prefixes and no range syntax. | screen-capture.html: "(min-screen-capture: none) is unknown", "(max-screen-capture: none) is unknown"; syntax.html: the four "(… = …) is unknown", "(… >= …) is unknown", and "(… < …) is unknown" subtests | automated | covered |
| SC-4 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | Derived (CSS Syntax, CSSOM, Media Queries 5): it is case-insensitive, serializes as `(screen-capture: active)`, and combines with `not`, `and`, `or`, and lists, with three-valued logic for an unknown value. | syntax.html: "screen-capture and its values are case-insensitive, with any white space and comments", "screen-capture serializes as other features do", "screen-capture combines with not, and, or, and lists, also with an unknown value" | automated | covered |
| SC-5 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | `none` is false in a boolean context, and `active` is true. | screen-capture.html: "(screen-capture) is false only when the value is none"; painted.https.html: "the actual value of a captured document is active, and not none" (rules under `(screen-capture)` and `not (screen-capture)`) | automated | covered |
| SC-6 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | For `@media`: it works wherever a media query does: `@import`, `<link media>`, `<style media>`, `<source media>`, media lists in CSSOM, and nested rules. | contexts.html: the five "screen-capture in … has the observable value" subtests, "screen-capture in a media list that script changes has the observable value"; screen-capture.html: "a <source media> under screen-capture: active is never chosen" | automated | covered |
| SC-7 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | For `@media` only: it is unknown in `@container`. | contexts.html: "screen-capture is unknown in a container query" | automated | covered |
| SC-8 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | Its observable value is `none`: `matchMedia()` reports `none`, and `active` never matches. | screen-capture.html: "matchMedia() sees the observable value, none", "exactly one value of screen-capture matches"; during a capture: display-media.https.html, painted.https.html: "the actual value of a captured document is active, and not none" | automated | covered |
| SC-9 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | "Every document uses protected evaluation for it": top-level documents, frames of any origin, nested, sandboxed, and `about:blank` frames, and documents without script. | frames.html: all 9 subtests | automated | covered |
| SC-10 | [#privacy-protected](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#privacy-protected) | …"with no way for a page to ask for more", and "no restriction in frames": the `allow` attribute, with `display-capture` or the feature's own name, changes nothing. | frames.html: "a cross-origin frame that is allowed display-capture sees none", "a frame that is allowed nothing sees none" | automated | covered |
| SC-11 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | Its actual value is `active` in a document that is being captured: rules under `active`, `(screen-capture)`, and `not (screen-capture: none)` are painted, and rules under `none` aren't. | painted.https.html: "the actual value of a captured document is active, and not none"; display-media.https.html | automated | covered, where the runner accepts a capture |
| SC-12 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | Its actual value is `none` otherwise. | screenshot.html (a reftest); manual.https.html, the first and last steps of every test | automated + manual | covered |
| SC-13 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | Only paint-only properties are painted from the actual value; other declarations, such as `display: none`, have no effect. | display-media.https.html; manual.https.html: `display: none`, `width`, `padding`, and `font-weight` in the rule for the samples; the full list of properties is in the [requirements of Privacy Protections](../../privacy-protections/tests/REQUIREMENTS.md) | automated + manual | covered there |
| SC-14 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#feature) | "No `change` event is ever fired for it." | display-media.https.html (events); manual.https.html watches both values | automated + manual | covered |
| SC-15 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | A document is captured when it is in a capture of the tab that the user agent makes for `getDisplayMedia()`. | display-media.https.html; painted.https.html; manual.https.html, test 1 | automated + manual | covered, where the runner accepts a capture |
| SC-16 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | A document is captured while it is in "at least one" capture: until the last one ends, whichever that is, and while a clone of its track is live. | painted.https.html: "while any capture runs, the document is painted as captured", "a capture whose first track was stopped, and has a live clone, still counts" | automated | covered, where the runner accepts a capture |
| SC-17 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | …also a document in a frame of the captured tab, of any origin, and without script (#privacy-protected: "A frame can hide its own content"). | painted.https.html: the four "… in a captured tab is painted as captured" subtests; manual.https.html (codes in two frames) | automated + manual | covered, where the runner accepts a capture |
| SC-18 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | …also in a capture of its window or screen, a capture that another page or a browser feature makes, and casting. | manual.https.html, tests 2 (window and screen), 3 (another page, such as a video call), and 8 (casting); native demo "A capture of the window or the screen counts, and so do captures for other pages" | manual | manual: a test page can only start captures of its own |
| SC-19 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | A recording, sharing session, or mirrored display that the operating system reports counts. | manual.https.html, tests 6 and 7; native demo "A recording, or a mirrored display, that the system reports counts" | manual | manual: needs a system that reports it (iOS, iPadOS, Android 15) |
| SC-20 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | A capture of a screen or window includes a document only when its visibility state is "visible" and the captured part of the screen shows it. | manual.https.html, test 2, step 5 (hide and show the page), and test 3, step 3 (another tab is shared); native demo "A capture of the window or the screen counts, and so do captures for other pages" | manual | manual: a hidden document shows nothing. The tester sees that a document that is shown during a capture has the painted style, and that a capture of something else doesn't count |
| SC-21 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | "A capture of a tab includes the documents in that tab, even while another tab is in front of it." | manual.https.html, test 1, step 3 | manual | manual: script reads the captured frames while another tab is in front, and the tester types the codes afterward |
| SC-22 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | Assistive technology "must not make any document be captured": screen readers, magnifiers, and tools that read text or caption. | manual.https.html, test 5; native demo "A single screenshot doesn’t count, and assistive technology doesn’t either" | manual | manual |
| SC-23 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | The user agent's own page images, such as thumbnails, aren't captures. | none | none | untestable: a page and a person can't tell when the browser makes one |
| SC-24 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | "A single screenshot" isn't a capture (also #security-screenshots). | screenshot.html (a reftest: the runner's screenshot is one); manual.https.html, test 4: the tester types the codes in a screenshot | automated + manual | covered |
| SC-25 | [#capture-definition](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#capture-definition) | The user agent "should let the user exclude particular capture sessions" and apps, and "should not count a remote desktop session" that is the only place the user sees the document. | none | none | untestable in a page: settings of the user agent, and a "should" |
| SC-26 | [#timing](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#timing) | A capture that the user agent makes never includes a frame that shows a document without its new painted style. | painted.https.html: "every captured frame, from the first one, has the painted style"; manual.https.html, tests 1, 2, and 11: script finds the page in each captured frame of a tab, a window, or a screen, from the first to the last | automated + manual | covered, where the runner accepts a capture. A test sees the frames that the video element gives it, which can miss one |
| SC-27 | [#timing](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#timing) | When the operating system reports a capture that has started, the new style is painted "as soon as it can". | manual.https.html, tests 6 and 7 | manual | manual, by eye |
| SC-28 | [#timing](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#timing) | When a capture ends, the user agent "should paint the new painted style at the next rendering opportunity". | manual.https.html, the last step of each test | manual | manual, by eye, and a "should": a tester whose browser waits may press "Paint again", which gives it a reason to paint. No test can see the page after its only capture ended |
| SC-29 | [#same-picture](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#same-picture) | The user sees the same painted content that a capture includes. | manual.https.html, tests 1 and 2: the tester types the codes on the page, script checks the captured frames, and the video shows the page; native demo "The people watching see what you see" | manual | manual: script can read the capture, and not the user's screen |
| SC-30 | [#user-control](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#user-control) | The user can turn the feature off. The actual value is then `none` in every document. | manual.https.html, test 10; native demo "The browser has a setting that turns the feature off" | manual | manual: a setting of the user agent |
| SC-31 | [#user-control](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#user-control) | The user can turn it off "for a single capture session, while it is running" (also #security-evasion). | manual.https.html, test 9, step 2; native demo "You can show everything again while you share" | manual | manual: a control of the user agent |
| SC-32 | [#user-control](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#user-control) | "A document that is also in another capture, for which the feature is on, is still being captured, and is painted that way in both." | manual.https.html, test 9, step 3 | manual | manual: a control of the user agent |
| SC-33 | [#user-control](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#user-control) | The user agent "should tell the user" when a document in a capture is painted differently. | manual.https.html, the note after test 1; native demo "The browser says that something is hidden (recommended)" | manual | manual, and a "should": no page fails it |
| SC-34 | [#privacy-protected](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#privacy-protected) | During a capture, computed styles, layout, and transitions are unchanged. | display-media.https.html; native demo "While this tab is captured, script finds no difference"; in depth in [Privacy Protections](../../privacy-protections/tests/REQUIREMENTS.md) | automated | covered there |
| SC-35 | [#privacy-protected](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#privacy-protected) | No resource is fetched, or not fetched, because of a capture. | screen-capture.html: "style sheets whose media query uses screen-capture are fetched whether or not it matches"; native demo; in depth in [Privacy Protections](../../privacy-protections/tests/REQUIREMENTS.md) | automated | covered there |
| SC-36 | [#privacy-protected](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#privacy-protected) | No performance entries are created. | See [Privacy Protections](../../privacy-protections/tests/REQUIREMENTS.md) | automated | covered there, in part |
| SC-37 | [#privacy-protected](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#privacy-protected) | "No special behavior in private browsing modes." | manual.https.html, test 11 | manual | manual |
| SC-38 | [#questionnaire](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#questionnaire) | A document restored from the back/forward cache "is painted for the current state". | none | none | n/a (non-normative). It follows from being visible |
| SC-39 | [#intro](https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/#intro) | The introduction, the platform note, the rest of the privacy and security considerations, alternate proposals, open issues, and the questionnaire. | none | none | n/a (non-normative, or no behavior of their own) |

## Changes to existing subtests

No subtest was renamed, and no assertion was removed or loosened. One subtest can now end without a result about the browser, in two cases: the project owner approved both.

| Subtest or file | Kind | Old | New | Why |
| --- | --- | --- | --- | --- |
| screen-capture.html "a <source media> under screen-capture: active is never chosen" | added precondition | The `<source>` isn't chosen. | First proves that the feature is known. | It passed in a browser without the feature, where the query is unknown. |
| screen-capture.html "style sheets whose media query uses screen-capture are fetched whether or not it matches" | added precondition | Both sheets are fetched. | The same. | The same: browsers also fetch a sheet whose query is unknown. |
| screen-capture-display-media.https.html, its only subtest | added precondition | It began with `getDisplayMedia()`, and a stock browser timed out. | First proves that the feature is known. | It now ends in a clear failure without the feature. Its assertions are unchanged. |
| screen-capture-display-media.https.html, its only subtest | changed, approved by the project owner (2026-12-24) | Where the runner doesn't accept `getDisplayMedia()`, it waited until the file timed out. | After 5 seconds without an answer it ends with `assert_implements_optional()`, so with PRECONDITION_FAILED. | A timeout says nothing about the browser, and looks like a failure. |
| screen-capture-display-media.https.html, its only subtest | added precondition, approved by the project owner (2026-12-30) | Where the runner accepts `getDisplayMedia()` but gives a stream that doesn't show the page, the last assertion failed. | A strip of black and white squares at the top of the page must show in the captured frame. If it doesn't, the subtest ends with PRECONDITION_FAILED. Its assertions are unchanged. | Chromium's content_shell answers with a made-up picture, so the captured color says nothing about how the browser paints. painted.https.html already checks this. |
| screen-capture-manual.html | changed (manual page) | Steps, a log, and conditions to compare by eye, with no buttons and no check of whether the browser knows the feature. | [screen-capture-manual.https.html](screen-capture-manual.https.html): eleven tests, each with its own Pass and Fail, because not every tester has the devices for all.<br><br>The tester types codes that only the right painted style shows, in three documents. Pass is disabled until all are right and script saw nothing change. | A person could judge it in a browser without the feature. `.https.` because `getDisplayMedia()` needs a secure context, which WPT gives only to files with that name. |

Where each condition of the old manual page is now, in screen-capture-manual.https.html:

| Old step or condition | Now |
| --- | --- |
| Step 1: share this tab with `getDisplayMedia()` | Test 1 |
| Step 1: …or into a video call in the same browser | Test 3, with a video call or a second copy of the page |
| Step 2: share the whole screen or this window | Test 2, both |
| Step 3: the operating system's screen recording | Test 6 |
| Step 3: mirror the screen to another display | Test 7 |
| Step 4: a single screenshot | Test 4: the tester types the codes that the image shows |
| Step 4: the screen magnifier, and the screen reader | Test 5, a step for each |
| Step 5: turn the feature off for that capture while it runs | Test 9 |
| Step 6: hide this tab during a capture, and show it again | Test 1, step 3, and test 2, step 5 |
| In steps 1 to 3 the balance is covered in the capture and on the tester's own screen | The tester types the codes on the page, compares the video, and in tests 1, 2, and 11 script checks the frames |
| …"from the first captured frame to the last" | Tests 1, 2, and 11: script checks every frame that the video element gives it, until the capture ends. Test 6: by eye, from the moment the system tells the browser, because #timing asks no more there: "as soon as it can" |
| …"and readable again when the capture ends" | The last step of every test. #timing says "should" for the next rendering opportunity, so a tester whose browser waits may press "Paint again" |
| Step 5: "the balance becomes readable at once" | Test 9, step 2, with the same note |
| Step 4: the balance stays readable | Tests 4 and 5 |
| The balance is still in the same place, because `display: none` has no effect | Every test: the rule for the samples has `display: none`, `width`, `padding`, and `font-weight`. Script compares sizes and computed styles in three documents, and the tester sees the words "Code 1" |
| The sharing indicator says that content is hidden (recommended) | The note after test 1 |
| The log shows no `change` event and no layout change | Script checks it in every test, in three documents, and Pass is disabled when it finds one |

New in the page: casting (test 8), turning the feature off for every page (test 10), a private window (test 11), and no request for an image of a painted rule (every test).

## Polyfill expected failures

All 53 subtests fail with the polyfill; [polyfill/expected-failures.json](../polyfill/expected-failures.json) is new and lists them. The numbers are
the differences in the [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Subtests | Label | Why |
| --- | --- | --- |
| frames.html: "a cross-origin frame sees none", "a cross-origin frame that is allowed display-capture sees none", "a frame inside a cross-origin frame sees none", "a sandboxed frame sees none"; painted.https.html: "a frame with an opaque origin in a captured tab is painted as captured", "a cross-origin frame in a captured tab is painted as captured" | limit of script | A script can't change `matchMedia()` or style sheets in a frame of another origin (5). |
| screenshot.html | polyfill gap | The page's own boxes are right. The frame is a document without script, which the polyfill could reach and doesn't (5). |
| painted.https.html: "every captured frame, from the first one, has the painted style" | polyfill gap | `matchMedia()`, as below. Besides, the polyfill repaints when the capture has started, up to half a second late (6). |
| Every other subtest (45) | polyfill gap | The polyfill rewrites `@media` rules of the page only. It doesn't replace `matchMedia()`, which these subtests read, at least to prove that the feature is known (4). |

## Mutation check

Copies of a reference model of a native implementation, run in every frame. The model also paints: while `getDisplayMedia()` captures the tab, it shows a
clone of each document with the painted style, over the document itself, which keeps the observable style. The correct model passes all 53 subtests.
Each mutant was caught.

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| Rules under `active` are never painted (as in the Chromium patch today) | display-media.https.html, and all 8 subtests of painted.https.html |
| The new style is painted 300 milliseconds after the capture starts | painted.https.html "every captured frame, from the first one …", "the actual value of a captured document …" |
| Only the top-level document is painted as captured | painted.https.html: two of the frame subtests |
| Documents without script are left out | painted.https.html "a document without script …", "a same-origin frame …" |
| Only the newest capture counts | painted.https.html "while any capture runs …", "a capture whose first track was stopped …" |
| The first capture that ends turns the feature off | painted.https.html "while any capture runs …", "a capture whose first track was stopped …" |
| A capture ends with its first track, though a clone is live | painted.https.html "a capture whose first track was stopped …" |
| `matchMedia()` follows the capture | display-media.https.html; painted.https.html "the actual value of a captured document …" |
| Computed style follows the capture, and `matchMedia()` doesn't | display-media.https.html |
| `change` events fire though `matches` stays false | display-media.https.html |
| Everything follows the capture, as for an ordinary media feature | display-media.https.html; painted.https.html "the actual value of a captured document …" |

The manual page was checked with a script that types what each model paints. The correct model enables Pass in all
eleven tests.

For test 1, Pass stays disabled in a browser without the feature, and for models that never paint, paint 400
milliseconds late, paint only the top-level document, leave out documents without script, let `matchMedia()`, computed
style, or both follow the capture, fire `change` events, request the image of a painted rule, or stop painting while
another tab is in front.

For tests 9 and 10 it stays disabled in a browser that has no way to turn the feature off.

## Ambiguities and possible problems in the spec

None are open. The spec now settles the earlier questions: a document in several captures, and a capture of a tab that is behind another one.
