# Window focus media query: requirements and tests

Every testable requirement in the [Window Focus Media Query
spec](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/), with the subtests that check
it: the explicit "must" statements, the requirements the spec states as plain declaratives, and the part of [Privacy
Protections for Media
Features](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#frame-scoped) that it
uses.

Rows marked "Derived" follow from Media Queries, CSSOM View, HTML, or Permissions Policy rather than from a sentence
of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (testdriver.js, run by `tools/run-tests.mjs`)
- **manual** (a person, with [window-focus-manual.html](window-focus-manual.html) or the [native demo](../demo/))

Summary: 39 requirements.

- **28 covered**
- **4 partly**
- **5 manual**
- **no gaps**
- **1 untestable**
- **1 n/a**

Before this work there was one file with 18 subtests, a manual page that checked nothing by itself, and no requirement
list. Now there are 72 automated subtests in nine files, and a manual page that enables Pass only after its script has
seen the whole sequence.

**What an automated run can't show.** A test can't take the focus away from its own window. Most test runners give
every page the focus, so there a browser that is always `active` in documents that follow the window passes every
automated subtest.

The automated subtests make the value change in frames that aren't allowed `window-focus-state`, where it is
`document.hasFocus()`, by moving the focus in and out of them.

**Run the manual page too**: only it (and window-focus-windows.html, in a runner where a new window takes the focus)
shows that the window's own value changes, when it changes, and that a document without script stays `active`
meanwhile. window-focus-windows.html has two subtests that show more in a real window: run them in a runner that
doesn't emulate the focus.

Most subtests need a window that has system focus. In a window without it they end as PRECONDITION_FAILED, not as a
failure. Every subtest first needs the feature to be known, so none passes in a browser without it, and
[baseline-passes.json](baseline-passes.json) is empty.

The names of files are in this folder; subtest names are quoted exactly, with "…" for a part that is left out.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| WF-1 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | `window-focus` is a media feature with the values `active` and `inactive`: style rules and `matchMedia()` know it. | window-focus.html: "(window-focus: active) is known", "(window-focus: inactive) is known", "style rules and matchMedia() agree about window-focus" | automated | covered |
| WF-2 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | "Type: discrete": there is no range form. | window-focus-syntax.html: "(window-focus = active) is unknown", "(active = window-focus) is unknown", "(window-focus >= inactive) is unknown", "(window-focus < active) is unknown"; window-focus.html: "(min-window-focus: active) is unknown", "(max-window-focus: active) is unknown" | automated | covered |
| WF-3 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | The two values are the only ones. | window-focus-syntax.html: "other names for the values and the feature are unknown"; window-focus.html: "(window-focus: no-such-value) is unknown" | automated | covered (eleven likely inventions) |
| WF-4 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | Derived (Media Queries): the value is one keyword, not a number, string, list, CSS-wide keyword, or nothing. | window-focus-syntax.html: "(window-focus: initial) is unknown", "(window-focus: active, inactive) is unknown", "(window-focus: active inactive) is unknown", "(window-focus:) is unknown", "(window-focus: 1) is unknown"; window-focus.html: "(window-focus: 0) is unknown", "(window-focus: \"active\") is unknown", "(window-focus: active active) is unknown" | automated | covered |
| WF-5 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | Derived (CSS syntax): the name and keywords are ASCII case-insensitive, and white space and comments don't matter. | window-focus-syntax.html: "the feature and its keywords match in any case, and with any white space and comments"; window-focus.html: "(window-focus: ACTIVE) is known" | automated | covered |
| WF-6 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | Exactly one value matches: `inactive` is "Otherwise". The other is false, not unknown, so its negation is true. | window-focus-syntax.html: "the value that isn't the current one is false, not unknown, and (window-focus) means active"; window-focus.html: "exactly one value of window-focus matches"; every call of `assert_state()` | automated | covered |
| WF-7 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | Derived (Media Queries): an unknown value follows three-valued logic, and drops only its own query from a list. | window-focus-syntax.html: "an unknown value takes part in and, or, and not as unknown", "an unknown value drops only its own query from a list"; window-focus.html: "not (window-focus: no-such-value) is unknown" | automated | covered |
| WF-8 | [#valdef-media-window-focus-inactive](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#valdef-media-window-focus-inactive) | `inactive` "evaluates to false in a boolean context, so (window-focus) means active". | window-focus.html: "(window-focus) is false only when the value is inactive"; window-focus-changes.html and window-focus-frames.html: every subtest, through `assert_state()`, in both states | automated | covered |
| WF-9 | [#valdef-media-window-focus-active](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#valdef-media-window-focus-active) | `active` when the document's top-level traversable has system focus: the top-level document. | window-focus.html: "in the top-level document, window-focus is active when document.hasFocus() is true"; window-focus-changes.html: "moving the focus into a frame and back leaves documents that follow the window active" | automated | covered |
| WF-10 | [#valdef-media-window-focus-active](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#valdef-media-window-focus-active) | …wherever in the page the focus is, so also while it is in a frame, or on no element. | window-focus-changes.html: the same subtest | automated | covered |
| WF-11 | [#valdef-media-window-focus-active](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#valdef-media-window-focus-active) | …also in a same-origin frame, nested or not, whatever its own focus. | window-focus.html: "a same-origin frame follows the window, not its own focus"; window-focus-frames.html: "a same-origin frame inside a same-origin frame follows the window", "an initial about:blank document follows the window"; window-focus-changes.html: the same subtest | automated | covered |
| WF-12 | [#valdef-media-window-focus-active](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#valdef-media-window-focus-active) | …of its own top-level traversable, not of another window. | window-focus-windows.html: "the documents of each window follow that window's own focus" | testdriver (`bless()`, to open a window) | partly: a runner that gives every page the focus never makes a window inactive |
| WF-13 | [#valdef-media-window-focus-inactive](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#valdef-media-window-focus-inactive) | `inactive` when the window doesn't have system focus, because another application has it, or "while the user types in the user agent's own interface, such as its address bar". | window-focus-manual.html, steps 1 and 4 to 6; native demo "The title bar and the selection dim when you leave the window"; window-focus-windows.html, where opening a window moves the focus | manual | manual: a WPT test can't give another application or the address bar the focus |
| WF-14 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | "A background tab and a minimized window don't have system focus, so their documents are inactive." | window-focus-manual.html, steps 2 and 3 | manual | manual. WPT's `test_driver.minimize_window()` could automate part of it; this repository's runner doesn't have that command |
| WF-15 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | When system focus changes, the value changes in the task that fires the `focus` and `blur` events for it, "and before it fires the first of them, so the events' listeners see the new value", in style rules too. | window-focus-manual.html: in each event, from the first one, at the text field, the value and the rules agree with `document.hasFocus()`; window-focus-windows.html: "when the window loses the focus while a frame has it, every document has the new value in the first blur event"; native demo "The value has changed by the time the blur and focus events arrive" | manual + testdriver | partly: automated only where opening a window takes the focus; otherwise manual (script-checked) |
| WF-16 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | "The events are fired at the document that has the user's focus, which can be in a frame; the value changes in every document all the same." | window-focus-manual.html, step 6, for the page and a frame of its origin, and step 5 for the page; window-focus-windows.html: "when the window loses the focus while a frame has it, every document has the new value in the first blur event" | manual + testdriver | partly, as above. A frame in another process is checked a little later, not during the event |
| WF-17 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | "The user agent must not change it earlier." | window-focus-manual.html: a task that sees a new value before the first event fails the test, with the focus in the page or in frame 4 | manual | manual (script-checked every 50 ms) |
| WF-18 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | Derived (CSSOM View): a change fires `change` at `MediaQueryList` objects, once for each change, and restyles. | window-focus-changes.html: "in a frame that isn't allowed window-focus-state, the value changes when the focus enters and leaves it"; window-focus-manual.html for the window | automated + manual | covered |
| WF-19 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | The feature uses frame-scoped exposure with "window-focus-state", whose default allowlist is `'self'`: a cross-origin frame isn't allowed. | window-focus-frames.html: "a cross-origin frame with no allow attribute is active only with the focus", "a cross-origin frame whose allow attribute names another feature is active only with the focus" | automated | covered |
| WF-20 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | …nor is a frame allowed only for another origin, or with `'none'`, or a sandboxed frame, whose origin is opaque. | window-focus-frames.html: "a cross-origin frame allowed only for another origin is active only with the focus", "a same-origin frame with allow=\"window-focus-state 'none'\" is active only with the focus", "a sandboxed frame with an opaque origin is active only with the focus"; window-focus.html: "a frame that isn't allowed window-focus-state gets document.hasFocus()" | automated | covered |
| WF-21 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | …nor a frame inside a frame that isn't allowed, even with the page's own origin or an `allow` attribute. | window-focus-frames.html: "a frame with the page's own origin, inside a cross-origin frame that isn't allowed, is active only with the focus", "a frame with an allow attribute, inside a frame that isn't allowed, is active only with the focus" | automated | covered |
| WF-22 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | A cross-origin frame that the page allows (by name, by origin, or with `*`) follows the window, and so does a same-origin frame in it. | window-focus-frames.html: "a cross-origin frame with allow=\"window-focus-state\" follows the window", "a cross-origin frame allowed by its origin follows the window", "a sandboxed frame with allow=\"window-focus-state *\" follows the window", "a frame of the same origin inside a cross-origin frame that is allowed follows the window"; window-focus-manual.html, frame 2 | automated + manual | covered; that it also becomes inactive with the window is manual |
| WF-23 | [#frame-scoped](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#frame-scoped) | "A site can also turn the feature off for itself and all of its frames with a Permissions-Policy header." | window-focus-policy-header.html: "a same-origin frame, in a page that isn't allowed window-focus-state, is active only with the focus", "a cross-origin frame with allow=\"window-focus-state\", in a page that isn't allowed window-focus-state, is active only with the focus"; window-focus-frames.html: both "… turns window-focus-state off with a Permissions-Policy header is active only with the focus" | automated | covered |
| WF-24 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | Derived (Permissions Policy): an `allow` attribute can't allow an origin that the page's own header leaves out. | window-focus-policy-header-self.html: both subtests | automated | covered |
| WF-25 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | Derived (Permissions Policy): when the page's header lists the frame's origin, an `allow` attribute allows the frame, and without one the default allowlist, `'self'`, still leaves it out. | window-focus-policy-header-delegates.html: all three subtests | automated | covered |
| WF-26 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | Derived (HTML): the policy is fixed when the document is created, so a changed `allow` attribute waits for the next document. | window-focus-frames.html: "a changed allow attribute has no effect until the frame loads another document" | automated | covered |
| WF-27 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | The restricted value is `active` if the has focus steps return true for the document, and `inactive` otherwise. "The value changes whenever that result does", so also during `focus` and `blur` events, and in style rules that were already there. | window-focus-frames.html: every "… is active only with the focus" subtest that isn't nested: before, with, and after the focus; window-focus-changes.html: "in a frame that isn't allowed window-focus-state, the value changes when the focus enters and leaves it", "in a frame that isn't allowed window-focus-state, the value agrees with document.hasFocus() during focus and blur events"; window-focus-manual.html, frame 1 | automated + manual | covered |
| WF-28 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | …so it is `active` in a document around the focused frame, and `inactive` in a frame beside it (HTML's has focus steps). | window-focus-changes.html: "a document that isn't allowed window-focus-state is active while the focus is in a frame inside it" | automated | covered |
| WF-29 | [#frames](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#frames) | …and in a top-level document the restricted value is the same as the actual value. | window-focus-policy-header.html: "a top-level document that isn't allowed window-focus-state has the value of document.hasFocus()" | automated | covered |
| WF-30 | [#no-script](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#no-script) | Where scripting is disabled, the feature is always `active`, whatever the policy and the focus. | window-focus-changes.html: "a document without script stays active when the focus enters and leaves it"; window-focus-policy-header.html: "a document without script, in a page that isn't allowed window-focus-state, is still active"; window-focus.html: "a document without script is always active" | automated | covered |
| WF-31 | [#no-script](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#no-script) | …also in a frame of such a document. | window-focus-frames.html: "a frame inside a document without script is active too" | automated | covered |
| WF-32 | [#no-script](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#no-script) | …and in an SVG image, whose document has no script (HTML: scripting is disabled for a node whose node document's browsing context is null). | window-focus-frames.html: "an SVG image, which has no script, is active" | automated | covered |
| WF-33 | [#privacy-correlation](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#privacy-correlation) | "The value never changes" there, also while the window is inactive. | window-focus-changes.html: the same subtest (no change event); window-focus-manual.html, frame 3, while the window is inactive | automated + manual | partly automated: with the window inactive it is manual |
| WF-34 | [#reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#reduced-exposure) | In a reduced-exposure context with scripting, the feature behaves the same. | window-focus-manual.html, run in such a mode | manual | manual: the user agent decides which modes count, and no test can turn one on |
| WF-35 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | Derived (Media Queries): it works, and follows the value, in nested `@media`, `@supports`, and `@layer`, in `@import`, in the `media` attributes of `link`, `style`, and `source`, and in constructed style sheets. | window-focus-contexts.html: all five subtests | automated | covered |
| WF-36 | [#feature](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#feature) | Derived: with media types and other features. | window-focus-syntax.html: "window-focus combines with media types and other media features" | automated | covered |
| WF-37 | [#example-title-bar](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#example-title-bar) | The introduction's examples dim a title bar and a selection. | native demo "The title bar and the selection dim when you leave the window" | manual | manual: derived from the rows above |
| WF-38 | [#security](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#security) | "The feature can't give a window focus or take it away." | none | none | untestable: the feature has no way to act |
| WF-39 | [#alternate-proposals](https://arronei.github.io/CSS-Additions/system-media-queries/window-focus/spec/#alternate-proposals) | Alternate proposals, open issues, and the questionnaire (which also says that a page restored from the back/forward cache gets the current value). | none | none | n/a: not requirements |

## Changes to existing subtests (needs owner approval)

None. All 18 existing subtests are as they were; the new cases are in new files.

The manual page window-focus-manual.html is rewritten. It keeps its steps and its rule that each event finds the value
already changed.

It adds steps for minimizing the window and for two frames, and checks what a person can't see: the frames, the
document without script, `change` events, style rules during the events, and that the value doesn't change before the
first event. It no longer asks the person to read the log.

## Polyfill expected failures

All 72 subtests fail with the polyfill, and are listed in
[polyfill/expected-failures.json](../polyfill/expected-failures.json). "Limit of script" means a script can't do it,
"polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong.

| Subtests | Label | Why |
| --- | --- | --- |
| Every subtest not in the next row (58) | polyfill gap | The polyfill only rewrites `@media` rules in the style sheets of its own document. It doesn't replace `matchMedia()`, which every subtest uses, at least to prove that the feature is there.<br><br>A script could replace it, rewrite the media of `@import`, `link`, `style`, `source`, and constructed style sheets, read the policy of same-origin frames, and reach those frames, with or without script. |
| window-focus-frames.html: the nine subtests whose reporting frame is cross-origin or sandboxed; window-focus-policy-header.html and window-focus-policy-header-self.html: the subtest with a cross-origin frame in each; window-focus-policy-header-delegates.html: all three (14 in all) | limit of script | A page's script can't reach into a frame of another origin. (Such a frame can load the polyfill itself; these don't.) |

## Mutation check

The polyfill fails every subtest, so the tests were checked with a script that models a native implementation in every
frame and window.

All 72 subtests pass on it, in headless Chrome and in a real window, where opening a second window takes the focus
away. These copies of it each have one plausible mistake, and each fails at least one subtest.

The first 20 ran before the last five subtests were added, so their counts are out of 67.

| Mistake | Caught by |
| --- | --- |
| Ignores the policy: every frame follows the window | 21 subtests |
| Doesn't apply the default allowlist to cross-origin frames | four frame subtests |
| Never lets a cross-origin frame follow the window | the frame subtests with an `allow` attribute |
| Every frame gets its own `document.hasFocus()`, allowed or not | 10 subtests |
| Ignores the `Permissions-Policy` header | the four header subtests |
| Lets an `allow` attribute allow what a `(self)` header leaves out | window-focus-policy-header-self.html |
| Reads the `allow` attribute when a query is evaluated | "a changed allow attribute has no effect …" |
| Follows `blur` and `focus` events at the top-level window, which also fire when the focus moves into a frame | "moving the focus into a frame and back …", and frames |
| Restricted value always `inactive` | 19 subtests |
| Restricted value `active` only in the focused document itself, not in one around it | "a document that isn't allowed … while the focus is in a frame inside it" |
| Restricted value `active` only while an element has the focus | 18 subtests |
| …or whenever `document.activeElement` isn't the body, focused window or not | 18 subtests |
| Documents without script get the restricted value | the subtests without script |
| Checks only a frame's own `sandbox` attribute for script | "a frame inside a document without script is active too" |
| Doesn't re-evaluate when the focus moves between frames | 38 subtests |
| An unknown value is false, not unknown | 13 subtests |
| Accepts `(window-focus = active)` | "(window-focus = active) is unknown" |
| `(window-focus)` is always true | 14 subtests |
| Case-sensitive keywords | "the feature and its keywords match in any case, …" |
| Ignores the `media` attribute of `source` | "window-focus in the media attribute of source" |
| An SVG image is `inactive`, because its page never has the focus | "an SVG image, which has no script, is active" |
| A `Permissions-Policy` header that lists a frame's origin allows it without an `allow` attribute | "a frame of the listed origin with no allow attribute …" |
| Ignores the origins that the header lists | "a frame of the listed origin with an allow attribute …" |
| Evaluates style sheets again only after the `focus` and `blur` events | "… agrees with document.hasFocus() during focus and blur events" |
| The value changes one task after the events | four subtests in frames, and both of window-focus-windows.html in a real window |
| Only the document where the events fire changes | the first subtest of window-focus-windows.html, only in a real window |
| Listens for the events only at the top-level window | the same, only in a real window |
| Always `active` in documents that follow the window | both subtests of window-focus-windows.html, only in a real window |

The manual page was run in a real window too, with a script that opens and closes another window to move the focus.
That window stood in for the other application, the other tab, the minimized window, and the address bar, and the
page's `document.hidden` was simulated.

It enables Pass on the model, and not on five wrong copies: always `active`, late by a task, style sheets evaluated
only after the events, a change only in the document where the events fire, and events heard only at the top-level
window.

## Ambiguities and possible problems in the spec

None left. The spec now settles the earlier ones: typing in the address bar makes the page `inactive`, so do a
background tab and a minimized window, the value changes before the first `focus` or `blur` event and in every
document, and the restricted value changes whenever the result of the has focus steps does.

A header that lists a frame's origin doesn't allow the frame by itself: this spec refers to "allowed to use", and
Permissions Policy requires the `allow` attribute then (WF-25). The form-factor spec has another rule, because its
policy is that of a client hint.
