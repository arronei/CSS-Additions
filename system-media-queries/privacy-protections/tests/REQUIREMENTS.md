# Privacy protections for media features: requirements and tests

Every testable requirement in the [Privacy Protections for Media Features spec](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/),
with the subtests that check it. Rows marked "Derived" follow from other specs.

The spec defines no media feature. Its tests use one of the family that has the protection:

- **Protected evaluation** is tested here, with [`screen-capture`](../../screen-capture/). Every document uses protected evaluation for it, so the tests need no
  setting, and a test can change its actual value by capturing its own tab. What `screen-capture` itself says is in
  [its requirements](../../screen-capture/tests/REQUIREMENTS.md). Each subtest first proves that the browser knows the feature.
- **Delayed change delivery, frame-scoped exposure, and reduced exposure** are tested where a feature uses them. The rows here name those tests, and
  nothing is checked twice.

How it's checked:

- **automated** (testharness.js)
- **manual** (a person with a browser and a device, and script checks what it can)

Summary: 56 requirements.

- **37 covered** (6 of them by another proposal's tests)
- **1 partly**
- **14 manual**
- **no gaps**
- **3 untestable**
- **1 n/a**

Before this work the tests had 2 manual pages, and no automated test. Now there are 157 subtests in 3 files and 3 manual pages. In a stock browser none of
them passes, so [baseline-passes.json](baseline-passes.json) is empty.

Short names: `evaluation.html`, `capture.https.html`, and `painted.https.html` are `protected-evaluation.html`, `protected-evaluation-capture.https.html`,
and `protected-evaluation-painted.https.html`. The last two need a runner that accepts a capture of the tab:
[the screen-capture tests](../../screen-capture/tests/README.md#capture-tests) say how.

**The change tests** in the rows for delayed change delivery are
[delayed-change-delivery-manual.html](delayed-change-delivery-manual.html) here, for any feature that uses it, and a
page for each of them: [network](../../network/tests/connection-change-manual.html), [power
saver](../../power-saver/tests/prefers-reduced-power-change-manual.html),
[keyboard](../../keyboard/tests/keyboard-change-manual.html), and [accessibility
preferences](../../accessibility-preferences/tests/accessibility-preferences-change-manual.html).

They share [support/delayed-delivery.js](../../../support/delayed-delivery.js), which measures when each document gets
a change. The requirements of those proposals say what each step checks, and what script can't tell.

**Why the same checks run twice.** Without a capture, evaluation.html finds a browser that doesn't know the feature,
or gets its observable value wrong, in any runner.

It passes in a browser that would show a capture to the page. capture.https.html runs the same checks
([support/protected.js](support/protected.js)) while the tab is captured, and first proves with a captured frame that
the painted style is on the screen.

| ID | Section | Requirement | Subtests and pages | How | Status |
| --- | --- | --- | --- | --- | --- |
| PP-1 | [#protected-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#protected-definitions) | In full evaluation, "every query uses its actual value". | See [Accessibility preferences](../../accessibility-preferences/tests/REQUIREMENTS.md), [Network](../../network/tests/REQUIREMENTS.md), and [Power saver](../../power-saver/tests/REQUIREMENTS.md) | automated + manual | covered there: `screen-capture` never uses full evaluation |
| PP-2 | [#protected-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#protected-definitions) | A rule depends on a feature that is in the query of an `@media` rule that contains it (also an outer one, and one nested in a style rule), of an `@import` rule, or of a `<link>` element. | painted.https.html: the four "painted: a rule that has the media query …" subtests | automated | covered, where the runner accepts a capture |
| PP-3 | [#protected-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#protected-definitions) | …"including through a custom media query that uses the feature". | none | none | untestable today: no browser that runs these tests has `@custom-media` |
| PP-4 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | "When the user agent paints an element, it uses the painted style for the paint-only properties, and the observable style for every other property." | painted.https.html: every subtest; protected-evaluation-manual.https.html | automated + manual | covered, where the runner accepts a capture |
| PP-5 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | When the actual values equal the observable values, the two styles are the same. | [Screen capture](../../screen-capture/tests/REQUIREMENTS.md): screen-capture-screenshot.html (a reftest) | automated | covered there |
| PP-6 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 1. `matchMedia()`, and other APIs that report whether a query matches, use the observable value. No `change` event tells of a change. | evaluation.html, and capture.https.html during a capture: every subtest first checks `matchMedia()` in the document it looks into; capture.https.html: "the start and the end of a capture cause no events, …" | automated | covered |
| PP-7 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 1. The `media` attributes of `<source>` use the observable value. | evaluation.html, and capture.https.html during a capture: "a source element is chosen by the observable value" | automated | covered |
| PP-8 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 1. So do other queries outside style rules: the `sizes` attribute of an image, and the `media` attribute of a preload. | evaluation.html, and capture.https.html during a capture: "the sizes attribute of an image, and the media attribute of a preload, use the observable value" | automated | covered |
| PP-9 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 1. So does `<meta name=theme-color media>`. | protected-evaluation-manual.https.html, step 2 | manual | manual, by eye, in a browser whose toolbar takes the page's color: script can't read that color |
| PP-10 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 2. `getComputedStyle()`, the Typed OM, and other APIs that return style values return the observable style: for every paint-only property, for others, for custom properties, and for pseudo-elements. `checkVisibility()` uses it too. | evaluation.html, and capture.https.html during a capture: "the APIs that return styles return the observable style" | automated | covered |
| PP-11 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 3. Box generation, layout, scrolling, hit testing, focus, and selection use the observable style. | evaluation.html, and capture.https.html during a capture: "layout, scrolling, focus, selection, and hit testing use the observable style" (with `innerText`) | automated | covered |
| PP-12 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 3. So does the accessibility tree. | evaluation.html and capture.https.html: "the accessibility tree uses the observable style" (the computed role and name) | automated | covered |
| PP-13 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 4. "Resources are fetched only as the observable style requires": images in backgrounds, lists, borders, `content`, cursors, `fill`, `filter`, and custom properties, and fonts. | evaluation.html, and capture.https.html during a capture: "no image or font is fetched for a rule under the feature"; protected-evaluation-manual.https.html and protected-evaluation-preferences-manual.html, where script watches for a request while the actual value differs; native demo "The attack from the introduction …" | automated + manual | covered |
| PP-14 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 4. A sheet of a `<link>` element or an `@import` rule is fetched "whether or not the query matches". No image is fetched for its rules. | evaluation.html, and capture.https.html during a capture: "a style sheet whose media query uses the feature is fetched either way", "no image or font is fetched …" | automated | covered |
| PP-15 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 5. Transitions and animations "are created, run, and reported only from the observable style". | evaluation.html, and capture.https.html during a capture: "transitions and animations start only from the observable style" | automated | covered |
| PP-16 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 5. When the actual value changes, the new painted style is painted "without a transition". | [Screen capture](../../screen-capture/tests/REQUIREMENTS.md): screen-capture-painted.https.html "every captured frame, from the first one, has the painted style" (it has a transition of 100 seconds); protected-evaluation-manual.https.html, step 2 | automated + manual | covered there |
| PP-17 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 5. A declaration under the feature that wins the cascade of the painted style is painted "even while a transition or an animation of the observable style runs on that property". One that loses isn't, and the transition is painted. | painted.https.html: "painted: a declaration that wins, while a transition …", "painted: a declaration that wins, while an animation …", "not painted: a declaration that loses the cascade, while a transition …" | automated | covered, where the runner accepts a capture |
| PP-18 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 6. "A document that is shown as an image, such as an SVG image in an `<img>` element or a style sheet, is painted with its observable style." | painted.https.html: "not painted: a rule under the feature in an SVG image in an `<img>` element", "not painted: a rule under the feature in an SVG image in a style sheet"; protected-evaluation-manual.https.html, second table | automated + manual | covered, where the runner accepts a capture |
| PP-19 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 7. An API that gives script pixels of document content uses the observable style. | evaluation.html and capture.https.html: "an SVG image drawn into a canvas shows the observable style" | automated | covered for the one such API that browsers have |
| PP-20 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 7. "This doesn't apply to captures of the screen, window, or tab that the user starts through the user agent's own interface." | painted.https.html: every "painted: …" subtest; [Screen capture](../../screen-capture/tests/REQUIREMENTS.md) | automated | covered, where the runner accepts a capture |
| PP-21 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 8. Performance entries, `requestAnimationFrame()` callbacks, and other observable effects don't differ. | capture.https.html: "the start and the end of a capture cause no events, observer callbacks, or performance entries" (layout shift, largest contentful paint, paint, element, and resource entries; resize and intersection observers) | automated | partly: whether there are more `requestAnimationFrame()` callbacks isn't checked, because the capture itself makes the browser produce frames |
| PP-22 | [#two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | 9. The work where a document can time it doesn't depend on the actual value (also all of #constant-work, and its limit on the number of elements). | none | none | untestable here: a difference in time is small, and noise in a test runner hides it. It needs a review of the implementation, or a statistical benchmark |
| PP-23 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | `color`, `background-color`, the border colors with their logical equivalents, `outline-*`, `box-shadow`, and `text-shadow` are paint-only. | painted.https.html: one "painted: …" subtest for each | automated | covered, where the runner accepts a capture |
| PP-24 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | `background-image` is paint-only when every layer is `none` or a gradient. | painted.https.html: the five "painted: background-image: …" subtests with gradients, and "painted: background-image: none, over an image" | automated | covered, where the runner accepts a capture |
| PP-25 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | …"If any layer is another image, the observable value is used", also when a gradient loses the cascade to it. | painted.https.html: "not painted: background-image: url()", "not painted: background-image: a gradient over a url()", "not painted: a gradient that loses the cascade to an image; the observable value is used" | automated | covered, where the runner accepts a capture |
| PP-26 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | The `text-decoration-*` longhands (line, style, color, thickness), `text-underline-offset`, `text-underline-position`, `-webkit-text-fill-color`, `-webkit-text-stroke-*`, `text-emphasis-color`, and `column-rule-color` are paint-only. | painted.https.html: one subtest for each | automated | covered, where the runner accepts a capture |
| PP-27 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | `accent-color` and `scrollbar-color` are paint-only. | painted.https.html: "painted: accent-color", "painted: scrollbar-color" | automated | covered, where the runner accepts a capture and the system's scrollbars always show |
| PP-28 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | `caret-color`, `caret-animation`, and `caret-shape` are paint-only. | protected-evaluation-manual.https.html, step 2, last row of the first table; computed values in evaluation.html | manual | manual: a caret shows in one focused field, and blinks |
| PP-29 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | `fill`, `stroke`, and their opacity, width, and dash properties are paint-only, with a paint server of the same document. | painted.https.html: nine subtests | automated | covered, where the runner accepts a capture |
| PP-30 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | …with a `url()` that doesn't point into the same document, "the observable value is used". | painted.https.html: "not painted: fill: url() …", "not painted: stroke: url() …" | automated | covered, where the runner accepts a capture |
| PP-31 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | Shorthands set the paint-only longhands; "their other longhands keep their observable values". | painted.https.html: the eight "painted: … shorthand …" subtests | automated | covered, where the runner accepts a capture |
| PP-32 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | No other property is painted from the painted style: sizes, `display`, `visibility`, positions, fonts, text spacing, border widths and styles, transforms, `clip-path`, `mask-image`, `backdrop-filter`, blending, generated content, and others. | painted.https.html: the "not painted: …" subtests; protected-evaluation-manual.https.html, second table | automated + manual | covered, where the runner accepts a capture. A sample of the properties, not every one |
| PP-33 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | Custom properties and other properties take part in the cascade of the painted style: `var()`, `currentcolor`, `em`, and (derived) inheritance and `!important`. | painted.https.html: "painted: var() …", "painted: currentcolor", "painted: a color that a child inherits", "painted: em units …", "painted: a declaration with !important" | automated | covered, where the runner accepts a capture |
| PP-34 | [#paint-groups](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-groups) | `opacity` is paint-only on an element that is a stacking context in its observable style, whatever makes it one. | painted.https.html: the nine "painted: opacity, on an element with …" subtests | automated | covered, where the runner accepts a capture |
| PP-35 | [#paint-groups](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-groups) | `filter` is paint-only on an element that is also a containing block for fixed and absolutely positioned descendants. | painted.https.html: the four "painted: filter, on an element with …" subtests | automated | covered, where the runner accepts a capture |
| PP-36 | [#paint-groups](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-groups) | On any other element, the observable value is used. | painted.https.html: "not painted: opacity, …", and the six "not painted: filter, on an element with …" subtests | automated | covered, where the runner accepts a capture |
| PP-37 | [#paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | `filter` with a `url()` is never paint-only. | painted.https.html: "not painted: filter: url(#flood), …", "not painted: filter: blur(1px) url(#flood), …" | automated | covered, where the runner accepts a capture |
| PP-38 | [#paint-groups](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-groups) | Paint order, hit testing, and layout come from the observable style. | evaluation.html, and capture.https.html during a capture: "opacity and filter under the feature don't change which element is hit, or the layout of fixed descendants"; native demo "A pointer hits the same card …" | automated | covered |
| PP-39 | [#security](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#security) | "A pointer hits an element where its observable box is, even if the painted style has made it transparent." | evaluation.html, and capture.https.html during a capture: the hit tests of the two subtests above | automated | covered |
| PP-40 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | "Each page has a delivered value for the feature, which is the value that the media queries of all of its documents use": one for a top-level document and its frames, whatever their origins. They get a change "in the same rendering update". | The change tests: script compares the page with four frames of other origins | manual | manual |
| PP-41 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | "A document created later, such as in a new frame, uses the delivered value that its page has then, not the actual value." | The change tests: script adds frames while a change is waiting | manual | manual |
| PP-42 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A page starts with the actual value. That isn't a delivery, "so the minimum interval doesn't apply to the first change after it". | The change tests, step 1: the change arrives soon after the page was loaded | manual | manual |
| PP-43 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A page that another page's script opened starts with that page's delivered value, and then has a delay of its own. | The change tests, step 2: the windows that the test opens | manual | manual |
| PP-44 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | When the user navigates or reloads the page, it gets the actual value, and a pending delivery is canceled. | The change tests, step 1: the tester reloads the page after a change of the setting, and it starts with the new value | manual | manual, in part: a canceled delivery can't be seen, because the delivered value is right already |
| PP-45 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | When script or `<meta http-equiv=refresh>` navigates or reloads the page, its delivered value, the time of the last delivery, and a pending one stay as they are. | The change tests, step 2: script reloads the windows that the test opens | manual | manual, for a reload by script |
| PP-46 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A hidden page gets no change. When it becomes visible, also from the back/forward cache, it gets the change in the task that fires `visibilitychange`, if the minimum interval is over. | The change tests, step 1 and its optional variants | manual | manual |
| PP-47 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A visible page gets a change after a delay chosen "uniformly at random between zero and the maximum delay, independently for this page and this change", if the value still differs then. | The change tests, step 2: the delays of the page and of two windows | manual | manual: a few delays can show that they are too long, too short, or alike, and not that they are uniform |
| PP-48 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | At least the minimum interval passes between two deliveries. A change that had to wait for its end gets a random delay, also when the page was shown in between. | The change tests, step 2 and the optional round | manual | manual |
| PP-49 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | To deliver a value is to cancel a pending delivery, restyle all documents of the page, and fire `change` events. | The change tests, both steps, and an optional variant of step 1 for the pending delivery | manual | manual |
| PP-50 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | "If a delivery to the page is already pending, stop": another change doesn't start a new delay. | none | none | untestable: a delay that started again differs only in how likely each length is |
| PP-51 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | "A document that uses protected evaluation for the feature doesn't observe its value, so the delay doesn't apply to its painted style, which changes as #constant-work says." | [Screen capture](../../screen-capture/tests/REQUIREMENTS.md): screen-capture-painted.https.html "every captured frame, from the first one, has the painted style"; [Accessibility preferences](../../accessibility-preferences/tests/REQUIREMENTS.md): accessibility-preferences-private-manual.html | automated + manual | covered there |
| PP-52 | [#frame-scoped](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#frame-scoped) | A policy-controlled feature with the default allowlist `'self'`, the restricted value in a frame that isn't allowed it, the `allow` attribute, and the `Permissions-Policy` header. | [Window focus](../../window-focus/tests/REQUIREMENTS.md), [Form factor](../../form-factor/tests/REQUIREMENTS.md), [Keyboard](../../keyboard/tests/REQUIREMENTS.md), [Accessibility preferences](../../accessibility-preferences/tests/REQUIREMENTS.md): their frames and policy tests; native demo "A frame from another origin sees less, unless the page allows more" | automated | covered there, for each feature that uses it |
| PP-53 | [#frame-scoped](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#frame-scoped) | …or "the document uses protected evaluation for it". | [Accessibility preferences](../../accessibility-preferences/tests/REQUIREMENTS.md); protected-evaluation-preferences-manual.html (the frame from another origin) | automated + manual | covered there |
| PP-54 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#reduced-exposure) | In a reduced-exposure context a feature takes a fixed value, or uses protected evaluation. | The manual pages of [Network](../../network/tests/REQUIREMENTS.md), [Power saver](../../power-saver/tests/REQUIREMENTS.md), [Keyboard](../../keyboard/tests/REQUIREMENTS.md), [Form factor](../../form-factor/tests/REQUIREMENTS.md), and [Accessibility preferences](../../accessibility-preferences/tests/REQUIREMENTS.md); native demo "A private window gives fixed values" | manual | manual: the user agent decides which of its modes count |
| PP-55 | [#user-control](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#user-control) | When a feature is under user control, "the user agent must give the user a way to stop exposing it", which acts as a reduced-exposure context. | The manual pages and native demos of [Network](../../network/tests/REQUIREMENTS.md), [Power saver](../../power-saver/tests/REQUIREMENTS.md), [Keyboard](../../keyboard/tests/REQUIREMENTS.md), [Form factor](../../form-factor/tests/REQUIREMENTS.md), [Accessibility preferences](../../accessibility-preferences/tests/REQUIREMENTS.md), and [Screen capture](../../screen-capture/tests/REQUIREMENTS.md) | manual | manual: a setting of the user agent |
| PP-56 | [#terms](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#terms) | The threat model, how fingerprinting is measured, the choice of protections, the residual risks, the implementation notes, the privacy considerations, and the open issues. | none | none | n/a (non-normative, or requirements for other specifications) |
| PP-57 | [#delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A user agent that can't tell who started a navigation, such as a move through the session history, treats it as started by script: the delivered value stays. | none | none | untestable: only the user agent knows what it can tell, and both values are right for some user agent |
| PP-58 | [#developer-tools](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#developer-tools) | A value that is chosen in developer tools or through WebDriver is used as in full evaluation, without the delay. | none | none | optional, and no standard command chooses a value of these features yet. Chromium's own tests cover its developer tools |

## Changes to existing tests

There were no automated subtests. Both manual pages were rewritten, because they had no Pass button, and a person could judge them in a browser without the features: a log that must stay empty stays
empty there too.

| Page | Kind | New |
| --- | --- | --- |
| delayed-change-delivery-manual.html | changed | One feature at a time, chosen on the page. The shared script measures when the change arrives, and Pass is disabled until every check is right. |
| protected-evaluation-manual.html | changed, and now [protected-evaluation-manual.https.html](protected-evaluation-manual.https.html) and [protected-evaluation-preferences-manual.html](protected-evaluation-preferences-manual.html) | The first uses `screen-capture`, and the second the accessibility preferences. The tester types codes that only the right painted style shows, and script watches three documents. `.https.` because `getDisplayMedia()` needs a secure context. |

Where each condition of the old protected-evaluation-manual.html is now ("capture page" and "preferences page" are the two new ones):

| Old step or condition | Now |
| --- | --- |
| Step 1: with sharing off, turn on one of the five settings | Preferences page, test 1, step 2. Each setting with a sample of its own: [accessibility-preferences-private-manual.html](../../accessibility-preferences/tests/accessibility-preferences-private-manual.html) |
| Step 2: turn it off again | Preferences page, test 1, step 3 |
| Step 3: share this tab with `getDisplayMedia()` or a video call, then stop | Capture page, steps 2 and 3. A video call: [screen-capture-manual.https.html](../../screen-capture/tests/screen-capture-manual.https.html), test 3 |
| Step 4: in a private window, repeat step 1 | Preferences page, test 2, with its own Pass and Fail |
| Step 4: in a cross-origin frame, repeat step 1 | Preferences page: the second sample, in every test |
| The first box turns green "at once", with outline, shadow, underline, and stripes, without a 2-second transition | Both pages: the samples have the same properties, with a transition of 10 seconds. Capture page: also each property by itself, in the first table |
| …"and turns back at once" | Both pages. A tester whose browser waits may press "Paint again", and then it must have turned back. #constant-work allows that: "the new painted style is used the next time the affected elements are painted for some other reason" |
| The second box keeps its size, weight, and padding, and doesn't disappear | Both pages: the rule for the samples has the same four declarations (`width`, `font-weight`, `padding`, `display: none`), and script compares sizes and computed styles in three documents. Capture page: the second table |
| No request for never-fetched.png, in the developer tools | Both pages: script watches the requests of three documents, while the setting is on and during the capture. Also automated in evaluation.html and capture.https.html |
| The log shows no change event, transition, resize, or computed style | Both pages: script checks it in three documents, and Pass is disabled when it finds one |
| Then share a setting: the second box changes, a `change` event comes 0 to 60 seconds after the setting changed, and the image is fetched | Preferences page, test 3, which script measures |

## Polyfill expected failures

The polyfill here is an engine without a feature, so with `--polyfill` no feature is known, and all 157 subtests fail at their first assertion.
[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new and lists them. All are a **polyfill gap**: the engine rewrites `@media` rules only, and
doesn't replace `matchMedia()` (difference 1 in the [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec)).

## Mutation check

Copies of a reference model of a native implementation. It keeps the observable style in the document, and while
`getDisplayMedia()` captures the tab, it shows a clone of the document with the painted style over it.

The correct model passes all 157 subtests: in three runs out of three, in one with 8 busy processes on 4 cores, and,
for the two files with captures, at device scale factors 1.25, 1.5, 2, and 2.625.

A script can't reach the document of an SVG image or its painting, so the model answers the queries in a `data:`
image's text.

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| Rules under the feature are never painted (as in the Chromium patch today) | all of painted.https.html and capture.https.html |
| `width` is painted too | painted.https.html "not painted: width" |
| `font-weight` and the border widths are painted too | painted.https.html: 3 subtests |
| `mask-image`, `clip-path`, and `backdrop-filter` are painted too | painted.https.html: 3 subtests |
| `-webkit-text-fill-color` or `text-emphasis-color` isn't painted (2 mutants) | painted.https.html: the subtest for each, and the text-emphasis shorthand |
| `text-emphasis-style` is painted too | painted.https.html "not painted: text-emphasis-style", and the shorthand |
| A running transition or animation wins over the declaration | painted.https.html "painted: a declaration that wins, while a transition …", "… an animation …" |
| The end value of a transition is painted, and not where it is | painted.https.html "not painted: a declaration that loses the cascade, while a transition …" |
| Generated content is painted too | painted.https.html "not painted: generated content" |
| `outline-style`, `border-inline-start-color`, or `text-underline-position` isn't painted (3 mutants) | painted.https.html: the subtest for each, and the outline shorthand |
| Images in `background-image`, `fill`, and `stroke` are painted | painted.https.html: 5 subtests |
| `opacity` and `filter` are painted on every element | painted.https.html: 7 subtests |
| `opacity` and `filter` are never painted | painted.https.html: 13 subtests |
| `filter` is painted on every stacking context | painted.https.html: 5 subtests |
| Everything follows the capture, as for an ordinary media feature | all of capture.https.html; painted.https.html: 43 subtests |
| `matchMedia()` follows the capture, and style doesn't | all of capture.https.html |
| Style follows the capture, and `matchMedia()` doesn't | capture.https.html: 16 subtests; painted.https.html: 43 subtests |
| `change` events fire though nothing changed | capture.https.html "the start and the end of a capture …" |
| An SVG image shows the actual value, on the page and to a canvas | painted.https.html: the two SVG image subtests; capture.https.html "an SVG image drawn into a canvas …" |
| `sizes`, or the `media` attribute of a preload, uses the actual value (2 mutants) | capture.https.html "the sizes attribute of an image, and the media attribute of a preload …" |
| Typed OM shows the actual value | capture.https.html "the APIs that return styles …" |
| A capture causes a request in a frame | capture.https.html "the start and the end of a capture …" |
| Documents without script aren't painted | capture.https.html: 17 subtests |

Not shown by a mutant: that capture.https.html notices a paint or layout entry that only the painted style causes, or that `checkVisibility()` or the accessibility tree alone leaks.

Both protected evaluation pages were checked with a script that types what each model paints. The correct model
enables Pass.

It stays disabled without the feature, and for models that never paint, paint late, paint only the top-level document,
let style follow the actual value, or request the image of a painted rule.

Test 3 of the preferences page also stays disabled when the change comes too late or never.

## Ambiguities and possible problems in the spec

None are open. The spec now settles the earlier questions: transitions, SVG images, and `-webkit-text-fill-color` with `text-emphasis-color`.
