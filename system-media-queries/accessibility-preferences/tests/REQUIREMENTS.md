# Accessibility preference media queries: requirements and tests

Every testable requirement in the [Accessibility Preference Media Queries spec](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/),
with the subtests that check it, and the parts of
[Privacy Protections for Media Features](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/)
that it uses. Rows marked "Derived" follow from Media Queries, CSSOM, or CSS Syntax.

How it's checked:

- **automated** (testharness.js, and one reftest)
- **manual** (a person with a device, with a `*-manual.html` page or the [native demo](../demo/), and script checks
  what it can)

Summary: 58 requirements.

- **8 covered**
- **15 partly**
- **28 manual**
- **no gaps**
- **5 untestable**
- **2 n/a**

Before this work the tests had 74 subtests in 1 file and no manual page. Now there are 140 subtests in 8 files and 3 manual
pages. In a stock browser none of them passes (2 did before), so [baseline-passes.json](baseline-passes.json) is empty.

**What an ordinary machine can't show.** On a machine with every setting off, a correct browser and one that reveals
the settings to every document give the same results: `no-preference` everywhere.

There the tests find a feature that is missing, unknown, always on, or wrong in its syntax or its policy, and nothing
about privacy. No test API turns a setting on, or shares it.

So run the automated tests three times on a machine that has at least one of the settings:

1. With every setting off.
2. With the settings on, and not shared. This finds a browser that lets a page measure a private setting.
3. With the settings on, and shared, in a window that isn't private. This finds a browser that ignores the policy, the
   header, or missing script.

Every automated test must pass each time. They never show what is painted: only a person, or a screenshot made with a setting
turned on, can. A reftest can't assume the setting, so the one here checks what must *not* be painted, and needs run 2
or 3 to find a mistake. "Partly: the same" in the table means this limit.

Subtest names are quoted exactly.

`main` stands for `accessibility-preferences.html`, and `syntax.html`, `contexts.html`, `frames.html`, `policy.html`,
`policy-header.html`, `protected.html`, `protected-paint.html`, `private-manual.html`, `sharing-manual.html`, and
`change-manual.html` for `accessibility-preferences-syntax.html` and so on.

Every subtest that asserts that something is unknown, doesn't match, isn't fetched, or doesn't change first proves
that the features are known.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| AP-1 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | Each feature takes `no-preference` and one other value: `bold`, `show`, `differentiate`, `show`, `reduce`. | main: "(prefers-…: no-preference) is known", and the same for the other value of each | automated | covered |
| AP-2 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | They take nothing else. Derived (Media Queries 5): another value makes the condition unknown, not false. | main: the "(prefers-…) is unknown" and "not (prefers-…: no-such-value) is unknown" subtests; syntax.html: "the features take no other feature's value, and none that says whether a setting is shared", "the features take no CSS-wide keywords, numbers, strings, functions, or lists" | automated | covered |
| AP-3 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | Their type is discrete: no `min-` and `max-` prefixes and no range syntax. | main: the "(min-prefers-…) is unknown" and "(max-prefers-…) is unknown" subtests; syntax.html: "the features are discrete, so range syntax is unknown" | automated | covered |
| AP-4 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | `no-preference` is false in a boolean context, and the other value is true. | main: the five "(prefers-…) is known" and "(prefers-…) is false only when the value is no-preference" subtests; every report from a frame; accessibility-preferences-sharing-manual.html | automated + manual | partly: with every setting off, tests see only the false case |
| AP-5 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | Exactly one value of each feature matches. | main: the five "exactly one value of prefers-… matches" subtests; every report from a frame | automated | covered |
| AP-6 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | Derived (CSS Syntax, CSSOM, Media Queries 5): the features are case-insensitive, serialize as `(prefers-bold-text: bold)`, and combine with `not`, `and`, `or`, and lists, with three-valued logic for an unknown value. | syntax.html: "the features and their values are case-insensitive", "the features serialize as other features do", "the features combine with not, and, or, and lists, also with an unknown value"; main: the "(prefers-…: NO-PREFERENCE) is known" subtests | automated | covered |
| AP-7 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | For `@media`: they work wherever a media query does, and are unknown in `@container`. | contexts.html: all 30; main: the five "style rules and matchMedia() agree about prefers-…" subtests | automated | covered |
| AP-8 | [#bold-text](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#bold-text) | `bold` when the user has asked for heavier text, and `no-preference` otherwise. | private-manual.html, steps 2 and 3 with this setting; native demo, "What is painted" | manual | manual: needs a device with the setting (iOS, iPadOS, Android) |
| AP-9 | [#button-shapes](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#button-shapes) | `show` when the user has asked for links and buttons to have a visible shape, also with a browser setting that always underlines links, and `no-preference` otherwise. | private-manual.html, steps 2 and 3 with this setting; native demo, "What is painted" | manual | manual: needs a device with the setting (iOS, iPadOS, macOS) |
| AP-10 | [#differentiate-without-color](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#differentiate-without-color) | `differentiate` when the user has asked for information shown with color to be shown in another way too, and `no-preference` otherwise. | private-manual.html, steps 2 and 3 with this setting; native demo, "What is painted" | manual | manual: needs a device with the setting (iOS, iPadOS, macOS) |
| AP-11 | [#on-off-labels](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#on-off-labels) | `show` when the user has asked for switches to show a label, and `no-preference` otherwise. | private-manual.html, steps 2 and 3 with this setting; native demo, "What is painted" | manual | manual: needs a device with the setting (iOS, iPadOS) |
| AP-12 | [#reduced-caret-blink](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#reduced-caret-blink) | `reduce` when the user has turned off blinking of the caret, and `no-preference` when it blinks at any rate, and `no-preference` otherwise. | private-manual.html, steps 2 and 3 with this setting; native demo, "What is painted" | manual | manual: needs a device with the setting (Windows, macOS, GNOME). The page doesn't ask for a slow or fast blink rate |
| AP-13 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | "The user agent must derive each feature's actual value only from the setting it describes", not from another setting. | private-manual.html, step 2: only the sample of the setting that was turned on changes | manual | manual |
| AP-14 | [#features](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#features) | It "must not derive any of them from whether assistive technology is running" (also #privacy-at). | — | — | untestable in a page: turn a screen reader on with every setting off, and the samples of private-manual.html must not change. No page of the tests asks for it, because a screen reader isn't needed for any other step |
| AP-15 | [#sharing](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#sharing) | "The user agent must let the user change" the sharing choice, for all five features or for each. | sharing-manual.html, steps 1 and 2; native demo "When you share a setting, the page can change its layout" | manual | manual: script requires documents that see a setting, and then stop seeing it |
| AP-16 | [#sharing](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#sharing) | The default "should" be private, unless the user agent has published evidence that one in sixteen of its users has the setting on. | sharing-manual.html (a note says to look in a new profile) | manual | manual: a "should", so no page fails it |
| AP-17 | [#sharing](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#sharing) | A user agent "must not start collecting which of its users have a setting on in order to decide this". | — | — | untestable: a page can't see it |
| AP-18 | [#which-evaluation](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#which-evaluation) | "accessibility-preferences" is a policy-controlled feature whose default allowlist is `'self'`. | policy.html: "accessibility-preferences is a policy-controlled feature that a page may use", "the default allowlist of accessibility-preferences is 'self'" | automated | covered in browsers that show a document's policy to script (`featurePolicy` in Chromium). The subtests are optional elsewhere |
| AP-19 | [#which-evaluation](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#which-evaluation) | A document that isn't allowed uses protected evaluation: a cross-origin frame, one allowed for another origin only, a sandboxed one, a same-origin one with `'none'`, and one inside a frame that isn't allowed (also #privacy-third-party). | frames.html: the five "… sees no-preference" subtests; main: "a frame that isn't allowed accessibility-preferences sees no-preference"; sharing-manual.html, step 1 | automated + manual | partly: see "What an ordinary machine can't show". The manual page requires a frame that sees nothing in a page that sees a setting |
| AP-20 | [#which-evaluation](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#which-evaluation) | A document that is allowed uses full evaluation for a shared setting: a same-origin or `about:blank` frame, and a cross-origin frame that the `allow` attribute names, alone, by origin, or with `*`, and a frame of the same origin inside it. | frames.html: the five "… sees what the page sees" subtests, "the features work in an about:blank frame"; sharing-manual.html, step 1 | automated + manual | partly: the same |
| AP-21 | [privacy: #frame-scoped](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#frame-scoped) | A site can turn the feature off "for itself and all of its frames with a Permissions-Policy header". | policy-header.html: its three subtests | automated | partly: the same, but the policy itself is checked where script can read it |
| AP-22 | [#which-evaluation](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#which-evaluation) | A document without script uses protected evaluation (also #privacy-without-script). | main: "a document without script sees no-preference"; protected.html: the six "a document without script: …" subtests; sharing-manual.html, step 1 | automated + manual | partly: the same |
| AP-23 | [#which-evaluation](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#which-evaluation) | A document in a reduced-exposure context, such as a private window, uses protected evaluation, also for a shared setting. | private-manual.html (optional: a private window); native demo "Until you share a setting, the page can't detect it" | manual | manual: the user agent decides which of its modes count |
| AP-24 | [#which-evaluation](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#which-evaluation) | With the private choice, the document uses protected evaluation. | private-manual.html: script watches `matchMedia()`, `change` events, computed style, box sizes, and transitions in three documents while the tester turns a setting on and off; sharing-manual.html, step 2 | manual | manual |
| AP-25 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | Protected evaluation paints the paint-only properties of the painted style, in every document, whatever is shared. | private-manual.html, steps 2 and 3; sharing-manual.html, step 2; native demo, "What is painted" and "Frames that can't detect a setting are painted with it" | manual | manual: script can't see it, and a reftest can't assume that a setting is on. The tester proves it by typing codes that only a correct browser paints |
| AP-26 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | Every other property is painted from the observable style. | protected-paint.html (a reftest: size, border width, display, visibility, an image, an image under a gradient, `opacity` and `filter` where they aren't paint-only, clip-path, transform); private-manual.html, the table "These never change" | automated + manual | partly: the same |
| AP-27 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | `matchMedia()`, and the `media` attribute of `<source>`, use the observable value. | main: the two "… sees no-preference" subtests; protected.html: "… a source element is chosen by the observable value" (two) | automated | partly: the same. `<meta name=theme-color media>` has no result that a test can read, but a person can look at the browser's toolbar |
| AP-28 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | `getComputedStyle()`, the Typed OM, and all other APIs that return style values return the observable style. | protected.html: "… the APIs that return styles return the observable style" (two: 36 properties, a custom property, each feature) | automated | partly: the same |
| AP-29 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | "Box generation, layout, scrolling, hit testing, focus, selection, and the accessibility tree use the observable style." | protected.html: "… layout, focus, and hit testing use the observable style" (two); private-manual.html watches box sizes | automated + manual | partly: the same. Selection and the accessibility tree aren't checked |
| AP-30 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | No resource is fetched for a rule that only the painted style needs. | main: the two "… doesn't fetch an image that only a preference would show" subtests; protected.html: "… no image or font is fetched for a rule under a preference" (two: seven uses of `url()`, and a font) | automated | partly: the same |
| AP-31 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | A style sheet whose media query list uses the feature is fetched whether or not the query matches, from `<link>` and `@import`. | protected.html: "… a style sheet whose media query uses a feature is fetched either way" (two) | automated | covered |
| AP-32 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | Transitions and animations start only from the observable style. | protected.html: "… transitions and animations start only from the observable style" (two); private-manual.html watches `getAnimations()` and transition events | automated + manual | partly: the same |
| AP-33 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | When the actual value changes, the new painted style is painted "without a transition". | private-manual.html, step 2: its boxes have a transition of 3 seconds; native demo "A change of the setting is painted in one step, with no fade" | manual | manual, by eye |
| AP-34 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | An API that renders content into pixels that script can read uses the observable style. | protected.html: "an SVG image drawn into a canvas shows the observable style" | automated | partly: the same. A browser that has another such API, such as `drawElementImage()`, needs its own test |
| AP-35 | [privacy: #two-styles](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#two-styles) | Performance entries, `requestAnimationFrame()` callbacks, and other effects don't differ with the painted style. | — | — | untestable here: a difference shows only as a statistical one in timing, on a machine whose setting is turned on and off many times |
| AP-36 | [privacy: #constant-work](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#constant-work) | The user agent does the same work for every actual value, computes the painted style also when it equals the observable one, and limits elements only by the document. | — | — | untestable: a test of the implementation's code path. A page could only time many loads with a setting on and off |
| AP-37 | [privacy: #paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | The paint-only properties, with gradients in `background-image` and paint servers of the same document. | private-manual.html, the first table: each property off, now, and on | manual | manual, by eye: 18 rows for all the properties that the browser supports, except `text-underline-position`, `fill-opacity`, `stroke-opacity`, and `stroke-dashoffset` |
| AP-38 | [privacy: #paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | Shorthands set the paint-only longhands, and "their other longhands keep their observable values". | protected-paint.html (a border width under a preference); private-manual.html, both tables | automated + manual | partly: the same |
| AP-39 | [privacy: #paint-only](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-only) | A `background-image` with a layer that isn't a gradient keeps the observable value. | protected-paint.html; private-manual.html, the table "These never change" | automated + manual | partly: the same |
| AP-40 | [privacy: #paint-groups](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#paint-groups) | `opacity` and `filter` are paint-only on a stable paint group, and keep the observable value on any other element. | private-manual.html, both tables; protected-paint.html (the elements that aren't groups); protected.html (computed style of ones that are) | automated + manual | partly: the same |
| AP-41 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#changes) | With full evaluation, delayed change delivery: a page starts with the actual value, also when the user navigates or reloads it, and that isn't a delivery. | change-manual.html (its first step reloads with the setting off) | manual | manual |
| AP-42 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A hidden page gets no change. When it becomes visible, all of its documents get the change in the task that fires `visibilitychange`. | change-manual.html, step 1 | manual | manual, checked by script in five documents. Script can hardly tell a value that a timer with no delay brings, just after the task, from one that comes in it |
| AP-43 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A visible page gets a change after a random delay between zero and the maximum delay, 60 seconds (#changes), chosen "independently for this page and this change". | change-manual.html, step 2 and its windows | manual | manual: script measures the delay of the page, and of two other windows.<br><br>It fails a delay of the page over 65 seconds, two pairs of windows, one after the other, that share a delay or a moment (within 0.45 seconds; chance: once in about 1,100 tests), and delays that are all short, such as three under 4.8 seconds (once in 2,000).<br><br>Pass needs the windows, unless the browser can't open them or keep them visible. That the delay is uniform isn't checked |
| AP-44 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | At least the minimum interval, 10 minutes (#changes), passes between two values delivered to a page, also when it is shown again. A delivery cancels a pending one. | change-manual.html, step 2, the optional round, and the second optional variant of step 1 | manual | manual, measured by script in five documents |
| AP-45 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A delivery restyles all documents of the page that use full evaluation, and fires `change` events. A value that changes, and changes back before the delay is over, delivers nothing. | change-manual.html, both steps, and the first optional variant of step 1 | manual | manual. For the second sentence the tester reads the log |
| AP-46 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Restored from the back/forward cache, a page gets the change as it becomes visible. | change-manual.html, the last optional variant of step 1 | manual | manual |
| AP-55 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | All documents of a page, whatever their origins, get a change in the same rendering update. | change-manual.html, step 1 and step 2 | manual | manual: script compares the page and its four cross-origin frames, and fails two that are more than 1 second apart. A smaller difference isn't found, because a frame in another process can report a moment later |
| AP-56 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A document created later, such as in a new frame, "uses the delivered value that its page has then, not the actual value". | change-manual.html, both steps | manual | manual: about once a second, script adds a frame, reads its value, and removes it: by turns `about:blank`, `srcdoc` with the page's origin, and sandboxed.<br><br>It fails one that differs from the page.<br><br>It can't find a frame that has the change less than a second before the page, or a leak while the browser stops the timers of a hidden page.<br><br>Automated tests can't see this, because without a change every value is the same |
| AP-57 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A page that another page's script opens starts with that page's delivered value, and not with the actual one. It then gets the change after a delay of its own, without waiting for the minimum interval. | change-manual.html, the windows of step 2 | manual | manual: script reads the window's first document as soon as it opens, and the value again when it has loaded |
| AP-58 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A page that is navigated or reloaded by script, or by `<meta http-equiv=refresh>`, keeps its delivered value, a pending delivery, and the time of the last one. | change-manual.html, the windows of step 2 | manual | manual: each window reloads itself once while it waits. Script fails the browser if every window has the change after that. Only the value and only `location.reload()` are checked |
| AP-47 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#changes) | With protected evaluation, a change is painted without the delay, "but only as [Privacy Protections] allows: the next time the affected elements are painted for some other reason, or in a repaint that the document can't detect". | private-manual.html, steps 2 and 3 | manual | manual: codes by eye, and script watches that nothing else changes. The browser may wait for a reason to paint, so the page has a button that gives it one |
| AP-52 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#changes) | When the user stops sharing, or turns the feature off, "documents that use full evaluation for the feature stop doing so immediately, without the delay". | sharing-manual.html, steps 2 and 4; native demo "When you share a setting, the page can change its layout" | manual | manual: script fails the page or the allowed frame if it still sees the setting 5 seconds after the tester says so, or if one stops 5 seconds after the other.<br><br>If the tester changes the choice in another tab, showing the page again would also bring a delayed change, so a wrong delay shows only where the page stays visible |
| AP-53 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#changes) | When the sharing choice becomes shared, "a document that already exists keeps using protected evaluation until it is loaded again". | sharing-manual.html, step 3 | manual | manual: script requires 10 seconds in which the open documents see nothing, and after a reload two that see the setting |
| AP-54 | [#changes](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#changes) | After sharing stops, an open document uses protected evaluation: the setting is still painted with paint-only properties, and its layout is that of `no-preference`. | sharing-manual.html, step 2 | manual | manual: the tester types the codes that four documents paint, and script checks the width of the boxes |
| AP-48 | [#user-control](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#user-control) | The user can turn a feature off for the web without changing the setting, and its actual value is then `no-preference` in every document, also in what is painted. | sharing-manual.html, step 4; native demo "You can turn the features off for the web" | manual | manual: the tester types the codes that four documents paint |
| AP-49 | [privacy: #protected-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#protected-definitions) | Rules depend on a feature also "through a custom media query that uses the feature". | — | — | untestable today: no browser ships `@custom-media` |
| AP-50 | [privacy: #residual-risks](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#residual-risks) | A capture that the user lets the page make of its own tab may show what was painted. | — | — | n/a (non-normative: nothing is required) |
| AP-51 | [#intro](https://arronei.github.io/CSS-Additions/system-media-queries/accessibility-preferences/spec/#intro) | The introduction, the comparison with existing features, authoring guidance, privacy analysis, security, alternate proposals, open issues, and questionnaire. | — | — | n/a (non-normative, or no behavior of their own) |

## Changes to existing subtests

No subtest was renamed, and no assertion was removed or loosened. 72 of the 74 existing subtests are as they were.
One check of a manual page was reversed, because the spec was.

| Subtest in accessibility-preferences.html, or page | Kind | Old | New | Why |
| --- | --- | --- | --- | --- |
| "a frame that isn't allowed accessibility-preferences doesn't fetch an image that only a preference would show" | added precondition | Nothing is fetched. | First proves that the frame knows each feature. | It passed in a browser without the features, where nothing is fetched because the rules are unknown. |
| "a document without script doesn't fetch an image that only a preference would show" | added precondition | The same. | The same. | The same. |
| accessibility-preferences-change-manual.html | changed | Expected each of the five documents to get the change at its own random moment, and failed four that got it within 1 second of each other. | The page and its four frames must get it together, new frames must have the page's value, and two more windows show that each page has a random delay of its own. Every other check is as it was. | The spec changed: "Choose a delay uniformly at random between zero and the maximum delay, independently for this page and this change", and a page is "a top-level traversable, with the documents in it and in its frames, whatever their origins" (Privacy Protections, #delivery-definitions). Approved by the spec's editor, 2026-12-24. |

## Polyfill expected failures

All 140 subtests fail with the polyfill; [polyfill/expected-failures.json](../polyfill/expected-failures.json) is new and lists
them. The numbers are the differences in the [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Subtests | Label | Why |
| --- | --- | --- |
| frames.html: the four subtests with a cross-origin frame or a sandboxed one that see no-preference, and the four with such a frame that is allowed; policy-header.html: "the frames of that page see no-preference, whatever their allow attribute" | limit of script | A script can't change `matchMedia()` or style sheets in a frame of another origin (2). |
| Every other subtest (131) | polyfill gap | The polyfill rewrites `@media` rules of the page only.<br><br>It doesn't replace `matchMedia()`, which these subtests read, at least to prove that the features are known, and it doesn't handle media attributes, `@import`, SVG images, same-origin frames, or the policy-controlled feature (2, 3, and 4). |

## Mutation check

Copies of a reference model of a native implementation, run in every frame. The correct model passes all 140 subtests, with the
settings off, and with them on and shared. The model has no painted style, so it can't stand for run 2 above. These copies
each have one plausible mistake:

| Mutant (the tempting mistake) | Settings | Caught by |
| --- | --- | --- |
| `(prefers-bold-text)` is always true | off | 26 subtests |
| The features are unknown, instead of `no-preference`, in protected evaluation | off | 25 subtests: main, frames, policy-header, protected, protected-paint |
| An unknown value is false, so `not` makes it true | off | main: 15 subtests, syntax.html: 3 |
| `(prefers-bold-text = bold)` is accepted | off | syntax.html "the features are discrete, so range syntax is unknown" |
| The five features share one list of keywords | off | syntax.html "the features take no other feature's value, …" |
| The policy-controlled feature isn't registered | off | policy.html: both, policy-header.html: 1 |
| Its default allowlist is `*` | off | policy.html: 1. On and shared: frames.html: 4 more |
| Every document sees a setting | on, shared | 24 subtests |
| Style rules use the actual value, and only `matchMedia()` is protected | on, shared | 20 subtests |
| The policy is ignored | on, shared | 16 subtests |
| A document without script sees a setting | on, shared | main: 2 subtests, protected.html: 6 |
| An origin in the `allow` attribute is ignored: naming the feature is enough | on, shared | policy.html: 1, frames.html: 1 |
| An `about:blank` frame uses protected evaluation, or a sandboxed one full evaluation | on, shared | frames.html: 1 each |
| Only `prefers-reduced-caret-blink` is seen by every document | on, shared | 24 subtests |
| No frame ever sees a setting | on, shared | frames.html: 6 subtests, policy-header.html: 1 |
| The `Permissions-Policy` header is ignored | on, shared | policy-header.html: 2 subtests |
| `<source media>` uses the actual value | on, shared | protected.html: both "… a source element is chosen by the observable value" subtests |
| An SVG image uses the actual value | on, shared | protected.html "an SVG image drawn into a canvas shows the observable style" |

The manual pages were run with the model too, and a script in the tester's place. private-manual.html enables Pass
when the codes are right with the setting on and then off, also when the page is reloaded in between, and not in a
browser where a document learns of the change. sharing-manual.html enables Pass for a correct browser; it doesn't
where the frame that isn't allowed sees the setting, where a document that is open goes on seeing the setting after
sharing stops, where the page and the allowed frame stop at different moments, or where an open document begins to see
a setting as soon as it is shared. change-manual.html shares its script with the page of `connection`, which was
checked with a scaled model of delayed change delivery and many wrong ones: [its
requirements](../../network/tests/REQUIREMENTS.md#mutation-check) list them.

With `prefers-bold-text` the correct model enables Pass (6 runs), and a delay for each document, new frames that get
the actual value, and a constant delay are failed. The painted style itself hasn't been tested with any browser,
because none that we could run has one.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged, and the tests avoid the case. The two that the first version of these tests listed are settled in
the spec: when an open document moves between full and protected evaluation (AP-52 to AP-54), and when a change is painted
(AP-47).

1. **"Its painted style updates immediately".** Privacy Protections (#delivery-definitions) still says that "a
   document that uses protected evaluation for the feature doesn't observe its value, so its painted style updates
   immediately".

   That contradicts #constant-work there ("The new painted style is used the next time the affected elements are
   painted for some other reason, or in a repaint that is produced off the document's main thread") and #changes in
   this spec. The tests follow the last two.

   "So the delay doesn't apply to its painted style, which changes as #constant-work says" would settle it.
