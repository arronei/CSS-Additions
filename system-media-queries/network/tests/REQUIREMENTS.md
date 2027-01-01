# Network media queries: requirements and tests

Every testable requirement in the [Network Media Queries spec](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/),
with the subtests that check it, and the requirements of delayed change delivery in
[Privacy Protections for Media Features](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/)
that `connection` uses. Rows marked "Derived" follow from Media Queries, CSSOM, or CSS Syntax.

How it's checked:

- **automated** (testharness.js)
- **manual** (a person changes the network, with a `*-manual.html` page or the [native demo](../demo/), and script
  checks what follows where it can)

Summary: 46 requirements.

- **18 covered**
- **3 partly**
- **21 manual**
- **no gaps**
- **3 untestable**
- **1 n/a**

Before this work the tests had 30 subtests in 1 file and a manual page without checks. Now there are 65 subtests in 4 files
and 2 manual pages. In a stock browser none of them passes, before and after, so [baseline-passes.json](baseline-passes.json)
is empty.

Subtest names are quoted exactly. `syntax.html`, `contexts.html`, and `frames.html` stand for `network-syntax.html`,
`network-contexts.html`, and `network-frames.html`. Every subtest that asserts that something is unknown, doesn't apply, or doesn't change first
proves that the feature is known.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| NET-1 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | `network` takes `online` and `offline`. | network.html: "(network: online) is known", "(network: offline) is known" | automated | covered |
| NET-2 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | It takes no other value: no kind of network, no CSS-wide keyword, number, string, function, or list. Derived (Media Queries 5): such a value makes the condition unknown, not false. | network.html: the six "(network: …) is unknown" and "not (network: no-such-value) is unknown" subtests; syntax.html: "network has no values that say more about the network", "network takes no CSS-wide keywords, numbers, strings, functions, or lists" | automated | covered |
| NET-3 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | Its type is discrete: no `min-` and `max-` prefixes and no range syntax, also not `(network = online)`. | network.html: "(min-network: online) is unknown", "(max-network: online) is unknown"; syntax.html: "network is discrete, so range syntax is unknown" | automated | covered |
| NET-4 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | Derived (CSS Syntax, Media Queries 5): names and keywords are case-insensitive. | network.html: "(network: ONLINE) is known"; syntax.html: "network and its values are case-insensitive" | automated | covered |
| NET-5 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | Derived (CSSOM): the condition serializes as `(network: online)`. | syntax.html: "network serializes as other features do" | automated | covered |
| NET-6 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | Derived (Media Queries 5): it combines with `not`, `and`, `or`, and lists, with three-valued logic for an unknown value. | syntax.html: "network combines with not, and, or, and lists, also with an unknown value" | automated | covered |
| NET-7 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | For `@media`: it works wherever a media query does: `@import`, `<link media>`, `<style media>`, `<source media>`, media lists in CSSOM, and nested rules. | contexts.html: the five "network in …" subtests; network.html: "style rules and matchMedia() agree about network" | automated | covered (`<meta name=theme-color media>` has no result that a test can read) |
| NET-8 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | For `@media` only: it is unknown in `@container`. | contexts.html: "network is unknown in a container query" | automated | covered |
| NET-9 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | `online` when `navigator.onLine` would return true, and `offline` when it would return false: exactly one matches. | network.html: "exactly one value of network matches", "network matches navigator.onLine"; network-change-manual.html for `offline` | automated + manual | partly: test runners can't turn the network off, so `offline` is checked by the manual page and the native demo |
| NET-10 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | `offline` is false in a boolean context, so `(network)` means online. | network.html: "(network) is false only when the value is offline"; native demo "(network) means online" | automated + manual | partly: as the row above, `(network)` is only seen true by automation; the native demo runs the check again offline |
| NET-11 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | The value is `navigator.onLine`'s in every document: cross-origin frames, nested frames, sandboxed frames, about:blank. | frames.html: the four "network matches navigator.onLine in …" subtests, "both features work in an about:blank frame" | automated | covered |
| NET-12 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | …and documents without script, in `matchMedia()` and in style rules. | network.html: "network matches navigator.onLine in a document without script"; frames.html: "the style rules of a document without script use both features" | automated | covered |
| NET-13 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | The value changes when `navigator.onLine` changes. HTML queues a task to fire `online` or `offline` at that moment, "so the new value is already in place when the event is fired". | network-change-manual.html; native demo "The page changes the moment it goes offline, and back" | manual | manual: only a person or a developer tool can change the network.<br><br>In three documents, script compares `network`, and the style rules, with `navigator.onLine` in the same task: at each event, at each change, and ten times a second. A change before the event is right, and so is one after it |
| NET-14 | [#network-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#network-feature) | "…and never at another time": an event that script fires doesn't change it. | contexts.html: "online and offline events that script fires do not change network"; network-change-manual.html (it always agrees with `navigator.onLine`) | automated + manual | covered |
| NET-15 | [#privacy-network](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#privacy-network) | No delayed change delivery and no reduced exposure for `network`. | network-change-manual.html (the new value is there with `navigator.onLine`'s); use a private window for the second part | manual | manual |
| NET-16 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | `connection` takes `unmetered` and `metered`. | network.html: "(connection: unmetered) is known", "(connection: metered) is known" | automated | covered |
| NET-17 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | It takes no other value, and reveals nothing else about the network: no type, speed, or name. | network.html: the "(connection: …) is unknown" and "not (connection: no-such-value) is unknown" subtests; syntax.html: "connection has no values that say more about the network", "connection takes no CSS-wide keywords, numbers, strings, functions, or lists" | automated | covered |
| NET-18 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | Its type is discrete. | network.html: "(min-connection: unmetered) is unknown", "(max-connection: unmetered) is unknown"; syntax.html: "connection is discrete, so range syntax is unknown" | automated | covered |
| NET-19 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | Derived: case-insensitive, serializes as `(connection: metered)`, and combines with other conditions. | network.html: "(connection: UNMETERED) is known"; syntax.html: "connection and its values are case-insensitive", "connection serializes as other features do", "connection combines with not, and, or, and lists, also with an unknown value" | automated | covered |
| NET-20 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | For `@media`: it works wherever a media query does, and is unknown in `@container`. | contexts.html: the five "connection in …" subtests, "connection is unknown in a container query"; network.html: "style rules and matchMedia() agree about connection" | automated | covered |
| NET-21 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | Exactly one of the two values matches. | network.html: "exactly one value of connection matches" | automated | covered |
| NET-22 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | `metered` when the operating system reports that the network is metered or constrained. | connection-change-manual.html; native demo "A network that the operating system treats as metered gives “metered”" | manual | manual: a setting of the operating system |
| NET-23 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | `unmetered` otherwise, also when the user agent doesn't know. | connection-change-manual.html (its start and end) | manual | manual |
| NET-24 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | `unmetered` when the user agent is offline. | connection-change-manual.html, the optional variant of step 2 | manual | manual |
| NET-25 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | `unmetered` is false in a boolean context, so `(connection)` means metered. | network.html: "(connection) is false only when the value is unmetered"; frames.html: "the style rules of a document without script use both features"; native demo | automated + manual | covered (on a machine with an unmetered network, automation sees the false case, which is the one an engine gets wrong) |
| NET-26 | [#connection-feature](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-feature) | The value comes only from the operating system's reports and from a setting of the user agent, not from the network's type, speed, name, or address. | — | — | untestable: a page sees only the value, not where it came from |
| NET-27 | [#connection-changes](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-changes) | Delayed change delivery: a page starts with the actual value, also when the user navigates or reloads it. That isn't a delivery, "so the minimum interval doesn't apply to the first change after it". | native demo "A network that the operating system treats as metered gives “metered”" (it says to reload); connection-change-manual.html, step 1 (its change comes within 10 minutes of loading) | manual | manual |
| NET-28 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A hidden page gets no change. | connection-change-manual.html, step 1 | manual | manual, checked by script in five documents |
| NET-29 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | When it becomes visible, all of its documents get the change in the task that fires `visibilitychange`. | connection-change-manual.html, step 1 | manual | manual, checked by script in five documents. Script can hardly tell a value that a timer with no delay brings, just after the task, from one that comes in it, so that mistake isn't found |
| NET-30 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A visible page gets a change after a random delay between zero and the maximum delay, 60 seconds, chosen "independently for this page and this change". | connection-change-manual.html, step 2 and its windows; native demo "A page that is open gets a change late, and its frames at the same moment" | manual | manual: script measures the delay of the page, and of two other windows.<br><br>It fails a delay of the page over 65 seconds, two pairs of windows, one after the other, that share a delay or a moment (within 0.45 seconds; chance: once in about 1,100 tests), and delays that are all short, such as three under 4.8 seconds (once in 2,000).<br><br>Pass needs the windows, unless the browser can't open them or keep them visible. That the delay is uniform would need hundreds of changes: not checked |
| NET-31 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | At least the minimum interval, 10 minutes, passes between two values delivered to a page. | connection-change-manual.html, step 2 | manual | manual, measured by script in five documents |
| NET-32 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Restored from the back/forward cache, a page gets the change as it becomes visible. | connection-change-manual.html, optional variant of step 1 | manual | manual |
| NET-38 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A delivery restyles all documents of the page and fires `change` events at the affected `MediaQueryList` objects. | connection-change-manual.html, both steps | manual | manual: script waits for a `change` event, and reads a style rule, in each of five documents for each delivery |
| NET-39 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Showing a page within the minimum interval doesn't deliver a value. When the interval ends, the steps start again "as for a change of the actual value and not of the visibility state", so the change then has a random delay. | connection-change-manual.html, the optional round | manual | manual: script fails a change within the interval, and shows the delay after it for the tester to judge |
| NET-40 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A value that changes, and changes back before the delay is over, delivers nothing: "if … its delivered value still differs from the actual value". | connection-change-manual.html, the first optional variant of step 1 | manual | manual: the tester reads the log. A page whose delay was under 2 seconds may have the change |
| NET-41 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | Delivering a value cancels a pending delivery, so an old one can't bring a second change within the minimum interval. | connection-change-manual.html, the second optional variant of step 1 | manual | manual: script fails a change within the interval |
| NET-42 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A pending delivery isn't restarted by another change: "If a delivery to the page is already pending, stop." | — | — | untestable: a restarted delay differs from a delay that isn't only in how likely each length is, and a correct browser can also deliver late when the value was back for a moment |
| NET-43 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | All documents of a page, whatever their origins, get a change in the same rendering update. | connection-change-manual.html, step 1 and step 2; native demo "A page that is open gets a change late, and its frames at the same moment" | manual | manual: script compares the page and its four cross-origin frames, and fails two that are more than 1 second apart. A smaller difference isn't found, because a frame in another process can report a moment later |
| NET-44 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A document created later, such as in a new frame, "uses the delivered value that its page has then, not the actual value". | connection-change-manual.html, both steps | manual | manual: about once a second, script adds a frame, reads its value, and removes it: by turns `about:blank`, `srcdoc` with the page's origin, and sandboxed.<br><br>It fails one that differs from the page.<br><br>It can't find a frame that has the change less than a second before the page, or a leak while the browser stops the timers of a hidden page.<br><br>Automated tests can't see this, because without a change every value is the same |
| NET-45 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A page that another page's script opens starts with that page's delivered value, and not with the actual one. It then gets the change after a delay of its own, without waiting for the minimum interval. | connection-change-manual.html, the windows of step 2 | manual | manual: script reads the window's first document as soon as it opens, and the value again when it has loaded |
| NET-46 | [privacy: #delivery-definitions](https://arronei.github.io/CSS-Additions/system-media-queries/privacy-protections/spec/#delivery-definitions) | A page that is navigated or reloaded by script, or by `<meta http-equiv=refresh>`, keeps its delivered value, a pending delivery, and the time of the last one. | connection-change-manual.html, the windows of step 2 | manual | manual: each window reloads itself once while it waits. Script fails the browser if every window has the change after that. Only the value and only `location.reload()` are checked |
| NET-33 | [#connection-reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-reduced-exposure) | Under user control: the user can stop exposing the feature, and it is then `unmetered`. | native demo "The browser has a setting that stops exposing the feature"; connection-change-manual.html, optional last step | manual | manual: a setting of the user agent |
| NET-34 | [#connection-reduced-exposure](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#connection-reduced-exposure) | In a reduced-exposure context it is `unmetered`. | connection-change-manual.html, optional last step (a private window) | manual | manual: the user agent decides which of its modes count |
| NET-35 | [#privacy-third-party](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#privacy-third-party) | `connection` has the same value in cross-origin frames as in the top-level document, and no permissions policy restricts either feature. | frames.html: the four "connection is the same as in the top-level document in …" subtests, and the four for `network` | automated | partly: on an unmetered network, a frame that always gets `unmetered` passes; the manual page watches four cross-origin frames get `metered` |
| NET-36 | [#security](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#security) | Neither feature changes the network. | — | — | untestable: a statement about design |
| NET-37 | [#intro](https://arronei.github.io/CSS-Additions/system-media-queries/network/spec/#intro) | The introduction, privacy analysis, alternate proposals, open issues, and questionnaire. | — | — | n/a (non-normative, or no behavior of their own) |

## Changes to existing subtests

No subtest was renamed, and no assertion of a subtest was removed or loosened. One check of a manual page was reversed, because the spec was.

| File or subtest | Old | New | Why |
| --- | --- | --- | --- |
| network.html, a comment | "The spec doesn't make unmetered false in a boolean context, so by the rules of Media Queries 4 both values are true." | The spec's sentence: "This value evaluates to false in a boolean context, so (connection) means metered." | The comment contradicted the spec (#connection-feature) and the code under it, which already expected false. The subtests are unchanged. |
| network-change-manual.html | Logged events and changes of one document, with no buttons and no check of whether the browser knows the feature. | The same steps. The condition for passing follows the current spec: `network` agrees with `navigator.onLine` whenever both are read, and may change before the event.<br><br>Script now checks that in three documents, and Pass and Fail are disabled in a browser without the feature. Pass is enabled after both events and no difference. | A person could judge the page in a browser where the log can't be right.<br><br>The old condition, that each change follows an event, would fail a correct browser: "it changes when that changes", and the event comes after (#network-feature). Approved by the spec's editor, 2026-12-23. |
| connection-change-manual.html | Expected each of the five documents to get the change at its own random moment, and failed four that got it within 1 second of each other. | The page and its four frames must get it together, new frames must have the page's value, and two more windows show that each page has a random delay of its own. Every other check is as it was. | The spec changed: "Choose a delay uniformly at random between zero and the maximum delay, independently for this page and this change", and a page is "a top-level traversable, with the documents in it and in its frames, whatever their origins" (Privacy Protections, #delivery-definitions). Approved by the spec's editor, 2026-12-24. |

## Polyfill expected failures

All 65 subtests fail with the polyfill, before and after this work; [polyfill/expected-failures.json](../polyfill/expected-failures.json) is
new and lists them. The numbers are the differences in the [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Subtests | Label | Why |
| --- | --- | --- |
| frames.html: the eight subtests with a cross-origin or opaque-origin frame | limit of script | A script can't change `matchMedia()` or style sheets in a frame of another origin (4). |
| Every other subtest (57) | polyfill gap | The polyfill rewrites `@media` rules of the page only.<br><br>It doesn't replace `matchMedia()`, which these subtests read, at least to prove that the feature is known, and it doesn't handle media attributes, `@import`, sheets added without a call to `update()`, or same-origin frames (3). |

## Mutation check

Ten broken copies of a reference model of a native implementation, run in every frame. Each was caught.

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| `network` is `offline` in cross-origin frames | frames.html: three `network` subtests |
| `network` gated by a permissions policy with the default allowlist `'self'` | frames.html: all four `network` subtests |
| `network` is `offline` where script is disabled | network.html "… in a document without script", frames.html "the style rules of a document without script …" |
| `network` follows `online` and `offline` events, whoever fires them | contexts.html "online and offline events that script fires …" |
| `(connection)` is always true, as for features with no false value | network.html "(connection) is false only when …", frames.html "the style rules of a document without script …" |
| `connection` also takes `cellular` and `low-data` | syntax.html "connection has no values that say more …" |
| An unknown value is false, so `not` makes it true | network.html, syntax.html: 12 subtests |
| `(network = online)` is accepted | syntax.html: both range subtests |
| The conditions of `@import` ignore the features | contexts.html: both `@import` subtests |
| `<source media>` ignores the features | contexts.html: both `<source>` subtests |

The manual pages were checked the same way. network-change-manual.html ran with the network turned off by the browser's
developer protocol. It enables Pass for the model, also when the change comes before the event, and not for models whose
value stays as it was at load, comes 500 milliseconds late, has no `change` event, or doesn't reach the style rules.

connection-change-manual.html ran with a scaled model of delayed change delivery, and so did the pages of the other
features that share its script.

The scaled model has one delay for a page and its frames, and one for each window, with a maximum delay of 6 seconds
and a minimum interval of 20 seconds.

The correct model enables Pass: 100 runs, 20 more with windows that cover the page, as on a phone, and 20 of the
optional round had no failure.

It isn't failed either when the browser opens no window, when a window is closed or hidden, or when the tester makes a
mistake (hides the page, forgets the button, changes the setting too early or too late): the page says what to do.
These wrong ones don't enable Pass:

- documents: a delay for each of them, frames, one frame, or the page a quarter of the delay late, no delivery in
  frames, and the rule before the spec changed;
- new documents: a new frame, a window that script opens, or a window that script reloads gets the actual value;
- the delay: none, a twentieth of it, a constant one, one for each change that all pages share, one that is longer than
  the maximum, and a window that never gets the change, or waits for the interval of the page that opened it;
- the interval and visibility: no minimum interval, delivery while hidden, and a random delay or 100 milliseconds after
  the page is shown;
- no `change` event at all, in frames, or as the page is shown, and style rules that stay as they were;
- in the optional steps, a change when the page is shown within the interval, and a pending delivery that isn't
  canceled.

By a simulation of the limits, a correct browser is failed by chance once in 500 tests or less.

A browser with one timer for all windows that wait was failed in 8 of 10 runs. It passes when the timer ends before
the second window opens, which is likelier with these short times than with the real ones.

One that delivers in a timer with no delay after the page is shown passes, as the table says, and so does one where
the change after the optional round has no random delay, which the page shows for the tester to judge.

## Ambiguities and possible problems in the spec

None is open. The spec has settled the one listed here before: a page and all of its frames get a change of `connection`
together, so "the same value in cross-origin frames" (#privacy-third-party) is always true.
