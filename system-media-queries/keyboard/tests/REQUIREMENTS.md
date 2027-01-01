# Keyboard media queries: requirements and tests

Every testable requirement in the [Keyboard Media Queries spec](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/),
with the subtests that check it, and the parts of
[Privacy Protections for Media Features](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/)
that it uses. Rows marked "Derived" follow from Media Queries, CSSOM, or CSS Syntax.

How it's checked:

- **automated** (testharness.js)
- **manual** (a person with a device, with a `*-manual.html` page or the [native demo](../demo/), and script checks
  what follows where it can)

Summary: 56 requirements.

- **18 covered**
- **6 partly**
- **27 manual**
- **no gaps**
- **4 untestable**
- **1 n/a**

Before this work the tests had 31 subtests in 1 file and a manual page without checks. Now there are 84 subtests in 7 files
and 3 manual pages. In a stock browser none of them passes (1 did before), so [baseline-passes.json](baseline-passes.json)
is empty.

**What a computer can't show.** On a computer, the actual value of `keyboard` and the platform default are both
`physical`, and without an on-screen keyboard `virtual-keyboard` is `hidden` in every document.

So there keyboard-frames.html catches a wrong restricted value (`none`, or no value), but not a browser that ignores
the policy. keyboard-policy.html reads the policy itself, where the browser has an API for it.

On a phone or tablet whose `User-Agent` string says what it is, with a keyboard connected and reported,
keyboard-frames.html catches an ignored policy too. Where script can't tell a tablet from a laptop, only
[keyboard-manual.html](keyboard-manual.html) does. No test API connects a keyboard, folds a laptop, or shows an
on-screen keyboard.

Two things a tester can't see on any one device: how the browser decides that keyboards are rare, and that a delay is
uniform.

Subtest names are quoted exactly. `syntax.html`, `contexts.html`, `frames.html`, `computer.html`, `policy.html`, and
`policy-header.html` stand for `keyboard-syntax.html` and so on. Every subtest that asserts that something is unknown,
hidden, doesn't apply, or doesn't change first proves that the feature is known.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| KB-1 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | `keyboard` takes `none` and `physical`. | keyboard.html: "(keyboard: none) is known", "(keyboard: physical) is known" | automated | covered |
| KB-2 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | It takes no other value: nothing about layout, language, manufacturer, connection, or number (also #privacy-keyboard-exposed), no CSS-wide keyword, number, string, function, or list.<br><br>Derived (Media Queries 5): such a value makes the condition unknown, not false. | keyboard.html: the "(keyboard: …) is unknown" and "not (keyboard: no-such-value) is unknown" subtests; syntax.html: "keyboard has no values that say more about the keyboard", "keyboard takes no CSS-wide keywords, numbers, strings, functions, or lists" | automated | covered |
| KB-3 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | Its type is discrete: no `min-` and `max-` prefixes and no range syntax. | keyboard.html: "(min-keyboard: none) is unknown", "(max-keyboard: none) is unknown"; syntax.html: "keyboard is discrete, so range syntax is unknown" | automated | covered |
| KB-4 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | Derived (CSS Syntax, CSSOM, Media Queries 5): it is case-insensitive, serializes as `(keyboard: physical)`, and combines with `not`, `and`, `or`, and lists, with three-valued logic for an unknown value. | keyboard.html: "(keyboard: NONE) is known"; syntax.html: "keyboard and its values are case-insensitive", "keyboard serializes as other features do", "keyboard combines with not, and, or, and lists, also with an unknown value" | automated | covered |
| KB-5 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | For `@media`: it works wherever a media query does, and is unknown in `@container`. | contexts.html: the five "keyboard in …" subtests, "keyboard is unknown in a container query"; keyboard.html: "style rules and matchMedia() agree about keyboard" | automated | covered (`<meta name=theme-color media>` has no result that a test can read) |
| KB-6 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | Exactly one of the two values matches. | keyboard.html: "exactly one value of keyboard matches"; every report from a frame | automated | covered |
| KB-7 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | `none` is false in a boolean context, so `(keyboard)` means physical. | keyboard.html: "(keyboard) is false only when the value is none"; manual and demo | automated + manual | partly: a computer, where tests usually run, only shows the true case. A tablet or a phone shows the other one |
| KB-8 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | `physical` when a hardware keyboard is connected and can be used, and `none` otherwise. | keyboard-manual.html, part 1; native demo "The shortcut hints appear when a keyboard is connected, and disappear without one" | manual | manual: needs a device with a keyboard that comes off or folds away. Script requires both changes, in the page and in an allowed cross-origin frame |
| KB-9 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | A keyboard that the operating system has turned off, such as that of a laptop folded into a tablet, doesn't count. | keyboard-manual.html, part 1, on such a laptop | manual | manual |
| KB-10 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | Switch devices, braille displays, and communication devices, game controllers, remote controls, and barcode scanners "when the user agent can tell" don't count, even when they send key events (also #privacy-keyboard-at). | keyboard-manual.html, part 2 | manual | manual: script waits until a change could have arrived, and requires that part 1 has shown that the browser reports keyboards |
| KB-11 | [#keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-feature) | "On a desktop or laptop computer, where the operating system doesn't report whether a keyboard is connected, the user agent reports physical." | computer.html: "keyboard is physical on a desktop or laptop computer"; native demo | automated | partly: checked on computers without a touchscreen.<br><br>On another device script can't tell what it is, so the subtest is an optional one that can't run there.<br><br>It needs a computer with a keyboard: without one, `none` is right where the operating system reports that |
| KB-12 | [#keyboard-rare](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-rare) | On a kind of device where keyboards are rare, the user agent "should report the platform default unless the user has chosen to let sites know". | keyboard-manual.html, part 4 (on a phone) | manual | manual: script requires a load with `none`, a key of the connected keyboard, and 15 seconds without a change. It's a "should", which the old page already required |
| KB-13 | [#keyboard-rare](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-rare) | "It must not start collecting which users have a keyboard connected in order to decide", and without evidence it should treat phones, watches, televisions, and cars as devices where keyboards are rare. | — | — | untestable: a page can't see how the user agent decides |
| KB-14 | [#keyboard-changes](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-changes) | Delayed change delivery: a page starts with the actual value, also when the user navigates or reloads it. That isn't a delivery, "so the minimum interval doesn't apply to the first change after it". | keyboard-change-manual.html (its preparation reloads with and without the keyboard; the change of step 1 comes right after a load) | manual | manual |
| KB-15 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A hidden page gets no change. | keyboard-change-manual.html, step 1 | manual | manual, checked by script in five documents |
| KB-16 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | When it becomes visible, all of its documents get the change in the task that fires `visibilitychange`. | keyboard-change-manual.html, step 1 | manual | manual, checked by script in five documents. Script can hardly tell a value that a timer with no delay brings, just after the task, from one that comes in it |
| KB-17 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A visible page gets a change after a random delay between zero and the maximum delay, 10 seconds (#keyboard-changes), chosen "independently for this page and this change". | keyboard-change-manual.html, step 2 and its windows; native demo "A page that is open gets a change late, and its frames at the same moment" | manual | manual: script measures the delay of the page, and of two other windows.<br><br>It fails a delay of the page over 15 seconds, two pairs of windows, one after the other, that share a delay or a moment (within 0.075 seconds; chance: once in about 1,100 tests), and delays that are all short, such as three under 0.8 seconds (once in 2,000).<br><br>Pass needs the windows, unless the browser can't open them or keep them visible. That the delay is uniform isn't checked |
| KB-18 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | At least the minimum interval, 60 seconds (#keyboard-changes), passes between two values delivered to a page. | keyboard-change-manual.html, step 2 | manual | manual, measured by script in five documents |
| KB-19 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A delivery restyles all documents of the page and fires `change` events at the affected `MediaQueryList` objects. | keyboard-change-manual.html, both steps | manual | manual, checked by script in five documents |
| KB-20 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Showing a page within the minimum interval doesn't deliver a value, and the change that comes after the interval has a random delay. | keyboard-change-manual.html, the optional round | manual | manual: script fails a change within the interval, and shows the delay after it |
| KB-21 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Delivering a value cancels a pending delivery. | keyboard-change-manual.html, the first optional variant of step 1 | manual | manual: script fails a second change within the interval |
| KB-22 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Restored from the back/forward cache, a page gets the change as it becomes visible. | keyboard-change-manual.html, the second optional variant of step 1 | manual | manual |
| KB-23 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A value that changes, and changes back before the delay is over, delivers nothing, and a pending delivery isn't restarted by another change. | — | — | untestable here: a keyboard can't be connected and disconnected surely within a delay of at most 10 seconds. The manual pages of `connection` and `prefers-reduced-power` check the first part for the shared mechanism |
| KB-53 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | All documents of a page, whatever their origins, get a change in the same rendering update. | keyboard-change-manual.html, step 1 and step 2; native demo "A page that is open gets a change late, and its frames at the same moment" | manual | manual: script compares the page and its four cross-origin frames, and fails two that are more than 1 second apart. A smaller difference isn't found, because a frame in another process can report a moment later |
| KB-54 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A document created later, such as in a new frame, "uses the delivered value that its page has then, not the actual value". | keyboard-change-manual.html, both steps | manual | manual: about once a second, script adds a frame, reads its value, and removes it: by turns `about:blank`, `srcdoc` with the page's origin, and sandboxed.<br><br>It fails one that differs from the page.<br><br>It can't find a frame that has the change less than a second before the page, or a leak while the browser stops the timers of a hidden page.<br><br>Automated tests can't see this, because without a change every value is the same |
| KB-55 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A page that another page's script opens starts with that page's delivered value, and not with the actual one. It then gets the change after a delay of its own, without waiting for the minimum interval. | keyboard-change-manual.html, the windows of step 2 | manual | manual: script reads the window's first document as soon as it opens, and the value again when it has loaded |
| KB-56 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A page that is navigated or reloaded by script, or by `<meta http-equiv=refresh>`, keeps its delivered value, a pending delivery, and the time of the last one. | keyboard-change-manual.html, the windows of step 2 | manual | manual: each window reloads itself once while it waits. Script fails the browser if every window has the change after that. Only the value and only `location.reload()` are checked |
| KB-24 | [#keyboard-frames](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-frames) | Frame-scoped exposure: "keyboard-state" is a policy-controlled feature whose default allowlist is `'self'`. | policy.html: "keyboard-state is a policy-controlled feature that a page may use", "the default allowlist of keyboard-state is 'self'" | automated | covered in browsers that show a document's policy to script (`featurePolicy` in Chromium). The subtests are optional elsewhere |
| KB-51 | [#virtual-keyboard-frames](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-frames) | "keyboard-state" and "virtual-keyboard-state" are two features: allowing one doesn't allow the other. | policy.html: "allowing one of the two policy-controlled features doesn't allow the other"; frames.html: "a cross-origin frame allowed only keyboard-state has …", "a cross-origin frame allowed only virtual-keyboard-state has …" | automated | covered in browsers that show a document's policy to script, and elsewhere on a tablet with a keyboard |
| KB-25 | [#keyboard-frames](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-frames) | In a document that isn't allowed to use it, `keyboard` is the platform default: a cross-origin frame, one allowed for another origin only, a sandboxed one, a same-origin one with `'none'`, one inside a frame that isn't allowed, and one without script. | frames.html: the six "… has the restricted values" subtests, "the style rules of documents without script follow the same policy"; keyboard-manual.html, part 1 | automated + manual | partly: see "What a computer can't show". The manual page requires that such a frame keeps its value while the page's changes |
| KB-26 | [#keyboard-frames](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-frames) | A document that is allowed has the page's value: a same-origin or `about:blank` frame, and a cross-origin frame that the `allow` attribute names, alone, by origin, or with `*`, and a frame of the same origin inside it. | frames.html: the five "… has the page's values" subtests, "both features work in an about:blank frame"; keyboard.html: "a same-origin frame has the same values as the page"; keyboard-manual.html, part 1 | automated + manual | partly: the same |
| KB-27 | [privacy: #frame-scoped](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#frame-scoped) | A site can turn the feature off "for itself and all of its frames with a Permissions-Policy header". | policy-header.html: its three subtests | automated | partly: the same, but the policy itself is checked where script can read it |
| KB-28 | [#keyboard-reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-reduced-exposure) | Under user control: the user can stop exposing the feature, and every document then has the platform default. | keyboard-manual.html, part 3; native demo "The browser has a setting that stops exposing the keyboard" | manual | manual: script requires a load that shows more than the platform default, and after it one in the same tab that doesn't |
| KB-29 | [#keyboard-reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#keyboard-reduced-exposure) | In another reduced-exposure context it is the platform default. | keyboard-manual.html, part 3 (optional: a private window) | manual | manual: the user agent decides which of its modes count |
| KB-30 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | `virtual-keyboard` takes `hidden` and `visible`. | keyboard.html: "(virtual-keyboard: hidden) is known", "(virtual-keyboard: visible) is known" | automated | covered |
| KB-31 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | It takes no other value, and doesn't reveal the keyboard's size or kind (also #privacy-virtual-exposed). | keyboard.html: the "(virtual-keyboard: …) is unknown" and "not (virtual-keyboard: no-such-value) is unknown" subtests; syntax.html: "virtual-keyboard has no values that say more about the keyboard", "virtual-keyboard takes no CSS-wide keywords, numbers, strings, functions, or lists" | automated | covered |
| KB-32 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | Its type is discrete. | keyboard.html: "(min-virtual-keyboard: hidden) is unknown", "(max-virtual-keyboard: hidden) is unknown"; syntax.html: "virtual-keyboard is discrete, so range syntax is unknown" | automated | covered |
| KB-33 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | Derived: it is case-insensitive, serializes as `(virtual-keyboard: visible)`, and combines with other conditions. | keyboard.html: "(virtual-keyboard: HIDDEN) is known"; syntax.html: "virtual-keyboard and its values are case-insensitive", "virtual-keyboard serializes as other features do", "virtual-keyboard combines with not, and, or, and lists, also with an unknown value" | automated | covered |
| KB-34 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | For `@media`: it works wherever a media query does, and is unknown in `@container`. | contexts.html: the five "virtual-keyboard in …" subtests, "virtual-keyboard is unknown in a container query"; keyboard.html: "style rules and matchMedia() agree about virtual-keyboard" | automated | covered |
| KB-35 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | Exactly one value matches, and `hidden` is false in a boolean context. | keyboard.html: "exactly one value of virtual-keyboard matches", "(virtual-keyboard) is false only when the value is hidden"; native demo | automated + manual | covered (automation sees the false case, which is the one an engine gets wrong) |
| KB-36 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | `visible` while an on-screen keyboard is shown, types into a text control or an editing host in the page, and covers part of the viewport, by overlapping it or by making it smaller. | virtual-keyboard-manual.html, steps 1 and 3; native demo "The blue bar goes when the on-screen keyboard comes, and returns when it closes" | manual | manual: no test API shows an on-screen keyboard, and headless and desktop browsers have none. Script compares each document's value with its focused field |
| KB-37 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | `visible` in every document of the same top-level traversable that is allowed, also when the keyboard types into another one of them. | virtual-keyboard-manual.html, steps 1 and 4 | manual | manual, checked by script in the page and an allowed cross-origin frame |
| KB-38 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | `hidden` otherwise: with no text field focused. | keyboard.html: "virtual-keyboard is hidden when no editing host or text control in the page has focus" | automated | covered |
| KB-39 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | `hidden` with a field focused but no on-screen keyboard shown: typing with a hardware keyboard, after the user closed the keyboard, and in a viewport that is small for another reason. | computer.html: the three "virtual-keyboard stays hidden while a hardware keyboard types into …" subtests, "virtual-keyboard stays hidden when a viewport with a focused text field becomes smaller"; virtual-keyboard-manual.html, step 2 | automated + manual | covered on computers without a touchscreen. The subtests are optional on other devices, which can show an on-screen keyboard |
| KB-40 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | `hidden` while the keyboard types into the user agent's interface (address bar, find in page, password and autofill prompts), another app, also in a split view, or the system's dialogs. | virtual-keyboard-manual.html, steps 6 (the address bar) and 7 (find in page), and its optional steps for the others; native demo "Typing into the browser itself, or into another app, doesn't count" | manual | manual: script requires 10 seconds with no field focused and all three documents hidden, and the tester says that the keyboard was open |
| KB-41 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | `hidden` in another window: a document "whose … top-level traversable is the same". | virtual-keyboard-manual.html, optional (two windows) | manual | manual, by eye |
| KB-42 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | The value changes in a rendering update in which the viewport or the visual viewport is resized because of the keyboard. If the keyboard slides, that is the first of them when it opens, and the last when it closes. | virtual-keyboard-manual.html, the last check | manual | manual: in every rendering update, script reads the value and both sizes together.<br><br>It fails a value that changes in another update than the size, or while 120 pixels or more of the movement came before `visible` or are still to come after `hidden`. A smaller difference can be the browser's toolbar |
| KB-52 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | It "isn't under user control, and has no other value in a reduced-exposure context". | virtual-keyboard-manual.html, step 8 (a private window); native demo, "The blue bar goes …" | manual | manual: in the private window script checks the first two steps, and the tester says so in the first window |
| KB-43 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | If neither is resized, it changes in the rendering update in which `geometrychange` would fire. | virtual-keyboard-manual.html says "doesn't apply" there | — | untestable: "would fire" can be seen only where the page lets the keyboard overlay its content, and the browser then fires the real event, whose time the page can't compare with an event that isn't fired |
| KB-44 | [#virtual-keyboard-feature](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-feature) | A change fires `change` events and restyles the document, with no delayed change delivery. | virtual-keyboard-manual.html, "Each change in the page fires a change event", "Style rules agree", and the check of the rendering update | manual | manual, checked by script |
| KB-45 | [#virtual-keyboard-frames](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-frames) | "virtual-keyboard-state" is a policy-controlled feature whose default allowlist is `'self'`. | policy.html: "virtual-keyboard-state is a policy-controlled feature that a page may use", "the default allowlist of virtual-keyboard-state is 'self'"; policy-header.html: "the Permissions-Policy header turns both policy-controlled features off" | automated | covered in browsers that show a document's policy to script |
| KB-46 | [#virtual-keyboard-frames](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-frames) | A document that isn't allowed is `hidden` while the keyboard types into another document (also #privacy-virtual-third-party). | keyboard.html: "a frame that isn't allowed virtual-keyboard-state is hidden while the user types into the page around it"; frames.html: the six "… has the restricted values" subtests; virtual-keyboard-manual.html, steps 1, 3, and 4 | automated + manual | partly: without an on-screen keyboard every document is hidden. The manual page requires a hidden frame in a visible page |
| KB-47 | [#virtual-keyboard-frames](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-frames) | It is `visible` while the keyboard types into that document itself. | virtual-keyboard-manual.html, step 5; native demo "The frame that isn't allowed knows only about its own typing" | manual | manual, checked by script |
| KB-48 | [#virtual-keyboard-frames](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#virtual-keyboard-frames) | It is `visible` only "if the feature is visible": a focused field in it isn't enough. | computer.html: "a frame that isn't allowed virtual-keyboard-state stays hidden when its text field has focus and there is no on-screen keyboard" | automated | covered on computers without a touchscreen |
| KB-49 | [#security](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#security) | Neither feature can type, read keystrokes, or open or close a keyboard. | — | — | untestable: a statement about design |
| KB-50 | [#intro](https://arronei.github.io/CSS-Additions/system-media-queries/keyboard/spec/#intro) | The introduction, privacy analysis, alternate proposals, open issues, and questionnaire. The questionnaire says that a document restored from the back/forward cache has `virtual-keyboard: hidden`; virtual-keyboard-manual.html has an optional step for it. | — | — | n/a (non-normative, or no behavior of their own) |

## Changes to existing subtests

No subtest was renamed, and no assertion was removed or loosened. 30 of the 31 existing subtests are as they were.

| File or subtest | Kind | Old | New | Why |
| --- | --- | --- | --- | --- |
| keyboard.html: "a same-origin frame has the same values as the page" | added precondition | Compared `matchMedia()` in the frame and in the page, which are both false in a browser without the features. | First proves that each query is known. | It passed without the features, and so proved nothing. |
| keyboard-manual.html | changed (needs approval) | One page for both features, with no buttons and no check of whether the browser knows them. The tester compared one line of text with the steps. | `keyboard` only, in three parts. Script watches the page, an allowed frame, and a frame that isn't, and enables Pass only after it has seen each expected change.<br><br>The steps for `virtual-keyboard` are in virtual-keyboard-manual.html, and delayed change delivery has keyboard-change-manual.html. | A person could judge the page in a browser where nothing can be right. Every condition of the old page is on one of the new pages, and none is looser: see below. |
| keyboard-change-manual.html | changed | Expected each of the five documents to get the change at its own random moment, and failed four that got it within a sixth of a second of each other. | The page and its four frames must get it together, new frames must have the page's value, and two more windows show that each page has a random delay of its own. Every other check is as it was. | The spec changed: "Choose a delay uniformly at random between zero and the maximum delay, independently for this page and this change", and a page is "a top-level traversable, with the documents in it and in its frames, whatever their origins" (Privacy Protections, #delivery-definitions). Approved by the spec's editor, 2026-12-24. |

Where each condition of the old keyboard-manual.html is now:

| Old condition | New place |
| --- | --- |
| `virtual-keyboard` is visible while the keyboard types into the text field, and into the editable text. | virtual-keyboard-manual.html, steps 1 and 3 |
| It is hidden while the keyboard types into the address bar, and into find in page. | virtual-keyboard-manual.html, steps 6 and 7 |
| It "changes as the keyboard opens and closes, not before". | virtual-keyboard-manual.html, the last check, and the second of the conditions for passing, by eye |
| The frame says visible only while its own field is being typed into. | virtual-keyboard-manual.html, steps 1, 3, 4, and 5 |
| `keyboard` is physical while a hardware keyboard can be used, and none while it is folded away or disconnected. | keyboard-manual.html, part 1 |
| "On a phone, it stays none unless you have chosen to let sites know when a keyboard is connected." | keyboard-manual.html, part 4 |
| A braille display, a switch device, a game controller, or a barcode scanner never makes `keyboard` physical. | keyboard-manual.html, part 2; for a barcode scanner, only when the browser can tell |

## Polyfill expected failures

All 84 subtests fail with the polyfill; [polyfill/expected-failures.json](../polyfill/expected-failures.json) is new and lists
them. The numbers are the differences in the [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Subtests | Label | Why |
| --- | --- | --- |
| frames.html: the ten subtests with a frame that has another origin or an opaque one (not the one about "a frame with the page's own origin", which script can reach); policy-header.html: "the frames of that page have the restricted values, whatever their allow attribute" | limit of script | A script can't change `matchMedia()` or style sheets in a frame of another origin (5). |
| Every other subtest (73) | polyfill gap | The polyfill rewrites `@media` rules of the page only.<br><br>It doesn't replace `matchMedia()`, which these subtests read, at least to prove that the feature is known, and it doesn't handle media attributes, `@import`, sheets added without a call to `update()`, same-origin frames, or the two policy-controlled features (4 and 5). |

## Mutation check

Copies of a reference model of a native implementation, run in every frame. The correct model passes all 84 subtests as a
computer. As a phone, a tablet with and without a keyboard, and a folded laptop with a touchscreen, it passes 78, and the 6 of
computer.html are optional ones that can't run there. These copies each have one plausible mistake:

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| The restricted value of `keyboard` is always `none` | frames.html: 7 subtests, policy-header.html: 1 |
| `keyboard` is unknown where it is restricted | frames.html: 7, policy-header.html: 3 |
| `keyboard` is `none` on a computer, because the system doesn't report a keyboard | computer.html "keyboard is physical on a desktop or laptop computer", and frames |
| `virtual-keyboard` is `visible` whenever a text field has focus | computer.html: 5 subtests, keyboard.html: 1 |
| A focused text field with a viewport that became smaller counts as an on-screen keyboard | computer.html "… when a viewport with a focused text field becomes smaller" |
| A frame that isn't allowed is `visible` when its own field has focus, without looking for a keyboard | computer.html "a frame that isn't allowed … when its text field has focus and there is no on-screen keyboard" |
| `(keyboard)` and `(virtual-keyboard)` are always true | 15 subtests |
| An unknown value is false, so `not` makes it true | keyboard.html, syntax.html: 12 subtests |
| `(keyboard = physical)` is accepted | syntax.html: both range subtests |
| `keyboard` also takes `virtual` | syntax.html "keyboard has no values that say more …" |
| The policy-controlled features aren't registered | policy.html: all four, policy-header.html: 1 |
| Their default allowlist is `*` | policy.html: both allowlist subtests |
| The `Permissions-Policy` header is ignored | policy-header.html: 1 as a computer, 2 as a tablet with a keyboard |
| `keyboard` ignores the policy | as a phone with a keyboard: frames.html: 7, policy-header.html: 1. As a computer: not caught by the values (see "What a computer can't show") |
| `keyboard` checks "virtual-keyboard-state", so one policy governs both features | as a tablet with a keyboard: frames.html: both "… allowed only …" subtests |
| An origin in the `allow` attribute is ignored: naming the feature is enough | policy.html: both allowlist subtests. As a tablet with a keyboard: frames.html: 1 more |
| An `about:blank` frame, or a sandboxed one, is treated wrongly by the policy | as a tablet with a keyboard: frames.html: 1 each |
| No cross-origin frame ever gets the page's value | as a tablet with a keyboard: frames.html: 4 |
| A document without script always gets the platform default | as a tablet with a keyboard: frames.html "the style rules of documents without script …" |

The manual pages were run with the model too, and a script in the tester's place. keyboard-manual.html enables Pass
for a tablet and for a laptop that folds, and in part 4 for a phone.

It doesn't where the frame that isn't allowed follows the keyboard, where the allowed frame doesn't, where the
platform default is the wrong one, in part 3, where the setting does nothing, or in part 4, where a phone reports a
keyboard. virtual-keyboard-manual.html enables Pass for a correct browser, also for one whose keyboard doesn't resize
the viewport.

It doesn't where the value changes in the middle of the keyboard's slide, in the last update of an opening keyboard,
in the first of a closing one, or after it, where no `change` event fires, where the frame that isn't allowed learns
about the page's typing or never becomes visible, where the allowed one is always hidden, and where typing into the
address bar or find in page counts.

keyboard-change-manual.html shares its script with the page of `connection`, which was checked with a scaled model of
delayed change delivery and many wrong ones: [its requirements](../../network/tests/REQUIREMENTS.md#mutation-check)
list them.

With this feature the correct model enables Pass, in 20 scaled runs and 3 with the real times.

It is failed with a delay for each document, also with the real times, with no delay, with a constant one, without a
minimum interval, and where new frames, or windows that script reloads, get the actual value.

## Corrected condition

One condition of the old keyboard-manual.html was stricter than the spec: a barcode scanner must never make `keyboard`
`physical`. The spec excludes barcode scanners only "when the user agent can tell" (#keyboard-feature), so the page failed a
correct browser that can't. Part 2 now says "when the browser can tell that it is one". The spec's editor approved this on 2026-12-24.

## Ambiguities and possible problems in the spec

None. The two that the first version of these tests listed are settled in the spec: which rendering update changes
`virtual-keyboard` when the keyboard slides (KB-42), and `virtual-keyboard` in reduced-exposure contexts (KB-52).
