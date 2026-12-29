# Native picker size: requirements and tests

Every testable requirement in the [CSS Native Picker Size
spec](https://arronei.github.io/CSS-Additions/native-picker-size/spec/), section by section, with the subtests that
check it.

It covers the explicit "must" and "should" statements and the requirements the spec states as plain declaratives: the
grammar, the matching and cascade rules of the new pseudo-element, the definitions, the resolution of values, the user
agent's rule and limits, and the list of what doesn't change.

Rows marked "Derived" follow from CSS Syntax or CSSOM rather than from a sentence of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real clicks and keys, and the accessibility tree, through testdriver.js, run by
  `tools/run-tests.mjs`)
- **manual** (a person, with [picker-native-manual.html](picker-native-manual.html) or the [native demo](../demo/))

**What can be observed.** The native picker is drawn outside the document, and the spec says on purpose that its used
size isn't exposed (#unchanged, #detecting, #privacy). So no automated test can see the width, wrapping, position, or
limits of a native picker.

What script *can* observe, and the tests check, is everything up to the computed style: the selector's grammar and
CSSOM, where `::picker(select native)` matches, that declarations don't cross between it and `::picker(select)`,
inheritance from the `select`, `em` resolution and the logical/physical mapping, that `getComputedStyle()` reports
computed and never used sizes (also while the picker is open), and the behavior around the picker that must not
change: the `select`'s own box, the picker staying native, a picker with base appearance keeping its own width (its
options are boxes in the document, so their width is measurable), keyboard and events, and accessible names and roles.

The width itself is checked by the manual page, whose steps first check by script that the feature is supported, that
the step's rule reaches its `select`, and that the `select` has a native picker, and disable Pass and Fail otherwise.

A browser's own tests aren't limited to what a page can see: in Chromium, the patch's
`wpt_internal/native-picker-size` tests could read the open popup's width through Chromium-internal automation
(`internals`, and `internals.pagePopupWindow` for the popup Chromium draws as a page), and so automate much of the
manual page there.

Those hooks aren't web-exposed or in WPT, so these tests don't use them.

Summary: 51 requirements.

- **22 covered**
- **7 partly** (the rest of "other properties have no effect", `anchor-size()` and percentages beyond their computed
  values, the user agent's rule, the accessible name in the picker itself, the absence of any other way to read the
  width, and assistive technology beyond names and roles)
- **no gaps**
- **20 untestable automatically** (the used size and rendering of the native picker, which the spec keeps from the
  page; 19 of them have manual steps)
- **2 n/a** (the "Changes to other specifications" section restates rows above; the accessibility and privacy sections
  are non-normative)

Before this work, the two automated tests had 14 subtests and there was no requirement list; 6 of the subtests passed
in a browser without the feature (5 of them deliberate guards, 1 vacuous), and the manual page didn't check that the
feature was there.

Now there are 43 automated subtests in three files, and the 10 that pass without the feature are the guards in
[baseline-passes.json](baseline-passes.json).

Subtest names are quoted exactly; file names drop the `picker-native-` prefix. "(guard)" marks a subtest in
baseline-passes.json.

Every other subtest that asserts that something doesn't apply, doesn't change, or isn't exposed first proves, in the
same subtest, that a `::picker(select native)` rule reaches the element (`assert_native_rule_matches()` in
[support/helpers.js](support/helpers.js)), so it fails in a browser without the feature, where `getComputedStyle()`
returns an empty declaration for the unknown pseudo-element.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| NPS-1 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | `::picker( <form-control-identifier>+ native? )`: `::picker(select native)` parses, alone and after a compound selector, and serializes canonically. | parsing.html: "CSS.supports(selector(::picker(select native)))", "\"::picker(select native)\" should be a valid selector", "\"select::picker(select native)\" should be a valid selector", "\"#country::picker(select native)\" should be a valid selector", "\"select.country:enabled::picker(select native)\" should be a valid selector" | automated | covered |
| NPS-2 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | Derived (CSS Syntax): the keyword is ASCII case-insensitive, and white space inside the parentheses doesn't matter. | parsing.html: "\"::picker(SELECT NATIVE)\" should be a valid selector", "\"::picker(select Native)\" should be a valid selector", "\"::picker(  select   native  )\" should be a valid selector" | automated | covered (the case it serializes in isn't specified: Ambiguity 1) |
| NPS-3 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | "The keyword native comes last", at most once (`native?`). | parsing.html: "\"::picker(native select)\" should be an invalid selector", "\"::picker(select native native)\" should be an invalid selector", "\"::picker(select native select)\" should be an invalid selector" (guards) | automated | covered |
| NPS-4 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | "It isn't a <form-control-identifier>, and can't become one." | parsing.html: "\"::picker(native)\" should be an invalid selector", "\"::picker(native native)\" should be an invalid selector" (guards) | automated | covered |
| NPS-5 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | Derived: only that keyword is added; near misses, a comma, a string, and a combinator after the pseudo-element stay invalid. | parsing.html: "\"::picker(select natives)\"…", "\"::picker(select nativ)\"…", "\"::picker(select \\\"native\\\")\"…", "\"::picker(select, native)\"…", "\"::picker(select native) option\" should be an invalid selector" (guards) | automated | covered |
| NPS-6 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | A style rule for it is kept with its declarations, and (the note) a selector list with `::picker(select)` and `::picker(select native)` is valid where the feature is. | parsing.html: "a style rule for ::picker(select native) keeps its sizing declarations, anchor-size() included" | automated | covered |
| NPS-7 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | "It matches when ::picker(select) does: when the originating element supports basic appearance and has a popup picker": a drop-down `select`, not a list box or another element, and it follows the `select` as it changes. | computed.html: "::picker(select native) matches exactly where ::picker(select) does: a drop-down select, not a list box or another element", "whether ::picker(select native) matches follows the select as it changes between a drop-down box and a list box" | automated | covered (`<select multiple size=1>` left out: Ambiguity 2) |
| NPS-8 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | "Whether it matches doesn't depend on appearance, so nothing a rule sets on it can change whether the rule matches." | computed.html: "::picker(select native) matches a select with base appearance too", "::picker(select native) matches whatever the appearance of the select and its ::picker(select), even one its own rule sets" | automated | covered |
| NPS-9 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument), [#why-separate](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#why-separate) | "A declaration for ::picker(select) doesn't apply to ::picker(select native)", whatever its specificity or importance, and `appearance: auto` on `::picker(select)` isn't an opt-in. | computed.html: "a rule for ::picker(select) doesn't apply to ::picker(select native)", "declarations for ::picker(select) don't reach ::picker(select native), whatever their specificity or importance", "appearance: auto on ::picker(select) doesn't make its sizes reach the native picker"; manual step 1 | automated + manual | covered |
| NPS-10 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | "A declaration for ::picker(select native) doesn't apply to ::picker(select)", for a native select and one with base appearance. | computed.html: "a rule for ::picker(select native) doesn't apply to ::picker(select)", "declarations for ::picker(select native) don't reach the ::picker(select) of a select with base appearance"; rendering.html: "a rule for ::picker(select native) doesn't size a picker with base appearance" | automated + testdriver | covered |
| NPS-11 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | "Each inherits from the select, its originating element" (not from `::picker(select)`), also through `inherit`. | computed.html: "::picker(select native) inherits from the select", "::picker(select native) inherits from the select, not from ::picker(select), also through inherit", "declarations for ::picker(select) don't reach ::picker(select native), whatever their specificity or importance" (color) | automated | covered |
| NPS-12 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument), [#integration](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#integration) | "It is never a box in the document" ("is never rendered"): `display`, `content`, size, padding, margin, and border on it change neither the `select` nor the page. | rendering.html: "::picker(select native) is never a box in the document: a rule for it changes neither the select nor the page", "anchor-name on ::picker(select native) makes no anchor, so anchor-size() can't read the picker's size, closed or open"; native demo | automated + testdriver | covered |
| NPS-13 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument), [#applies](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#applies) | "Other properties of it have no effect." | rendering.html: "appearance on ::picker(select native) doesn't give the picker base appearance", "anchor-name on ::picker(select native) makes no anchor, so anchor-size() can't read the picker's size, closed or open"; manual step 8 (colors, border, padding, margin, `position-area`, `max-block-size`, `font-size`) | testdriver + manual | partly: the native picker's look isn't observable by script |
| NPS-14 | [#native-argument](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-argument) | "The pseudo-element has no effect when the picker has base appearance." | rendering.html: "a rule for ::picker(select native) doesn't size a picker with base appearance" (the open picker's options, and its resolved `width`, are measured); manual step 13 | testdriver + manual | covered |
| NPS-15 | [#terms](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#native-picker) | A native picker is the list shown when "the select or its ::picker(select) pseudo-element doesn't have a computed appearance of base": base appearance on the `select` alone leaves the picker native. | rendering.html: "appearance on ::picker(select native) doesn't give the picker base appearance" (`#self-base` has base appearance on the `select` only; its open picker's options aren't boxes, while the control's are) | testdriver | covered |
| NPS-16 | [#terms](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#picker-sizing-properties) | The picker sizing properties include "the physical properties … that map to the picker's inline axis under its writing mode". | computed.html: "the physical sizing properties map to the inline axis of ::picker(select native) under the writing mode it inherits"; parsing.html: "a style rule for ::picker(select native) keeps its sizing declarations, anchor-size() included" (`width`); manual steps 16 (`width`, `max-width`) and 17 (a vertical `select`: `max-height` sizes it, `width` doesn't); native demo "The physical max-width is a picker sizing property too" | automated + manual | covered (their effect on the width is NPS-19) |
| NPS-17 | [#terms](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#drop-down-picker), [#applies](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#applies) | A sheet, modal list, or wheel isn't a drop-down picker; "the picker sizing properties have no effect on a native picker that isn't a drop-down picker". | manual step 15 | manual | untestable automatically: no API says what kind of picker a platform shows |
| NPS-18 | [#terms](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#picker-area) | The picker area is the area a native picker can already use. | manual step 6 (through NPS-34) | manual | untestable: deliberately not exposed (#values note) |
| NPS-19 | [#applies](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#applies) | "A user agent must" size a drop-down picker it draws itself with the picker sizing properties of `::picker(select native)`. | manual steps 2–12 and 16–19; native demo checks by eye | manual | untestable automatically: the native picker isn't in the document, and its used size isn't exposed, by design (#unchanged) |
| NPS-20 | [#applies](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#applies) | For a picker the operating system draws, "it should do as much of this as the platform allows". | manual steps 2–12 and 16–19, on such a platform | manual | untestable: a "should" whose extent depends on the platform |
| NPS-21 | [#applies](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#applies) | Other properties "still have their computed values, and getComputedStyle(select, "::picker(select native)") reports them". | computed.html: "other properties of ::picker(select native) keep their computed values, which getComputedStyle() reports" | automated | covered |
| NPS-22 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | A drop-down picker is sized as an absolutely positioned box whose default anchor is the `select` and whose containing block is the viewport. | manual steps 2–12 and 16–19 | manual | untestable automatically (as NPS-19) |
| NPS-23 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | `anchor-size()` "resolves against the border box of the select"; `anchor-size(self-inline)` is its width. | parsing.html: "a style rule for ::picker(select native) keeps its sizing declarations, anchor-size() included"; manual steps 2, 8 | automated + manual | partly: the resolved width is used, not computed, and what `getComputedStyle()` reports for `anchor-size()` here isn't specified (Ambiguity 3) |
| NPS-24 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | "Percentages refer to the inline size of the viewport." | computed.html: "getComputedStyle() reports computed sizes for ::picker(select native), never the picker's used size" (a percentage stays a percentage); manual step 9; native demo "Percentages refer to the window" | automated + manual | partly: what it resolves against is only visible in the picker |
| NPS-25 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | Font-relative lengths "resolve against the computed font of ::picker(select native), which it inherits from the select". | computed.html: "font-relative lengths resolve against the computed font of ::picker(select native), inherited from the select", "getComputedStyle() reports computed sizes for ::picker(select native), never the picker's used size" (`calc(10px + 2em)`) | automated | covered |
| NPS-26 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | The user agent "should multiply" values written only in font-relative lengths by the ratio of the picker's font size to the computed one. | manual step 11 (240px, or 240px scaled by the font ratio, passes: the scaling is only a "should"); native demo "em follows the picker's text" | manual | untestable automatically: a used value, and the picker's font isn't exposed (issue-font) |
| NPS-27 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | Intrinsic sizes are the options' text plus the picker's decorations; `max-content` shows every option on one line. | manual step 12; native demo "max-content shows every option on one line" | manual | untestable automatically |
| NPS-28 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | `auto` is the fit-content size: max-content, no more than the picker area. | manual steps 1, 6 | manual | untestable automatically |
| NPS-29 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | The values size the whole picker, edge to edge; "box-sizing has no effect". | manual step 10; native demo "The size is the whole picker, whatever box-sizing says" | manual | untestable automatically |
| NPS-30 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values), [#integration](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#integration) | The user agent style sheet has `::picker(select native) { min-inline-size: anchor-size(self-inline); }`. | manual steps 1 and 5 (a list with no rule of the page's is at least as wide as the `select`) | manual | partly: no automated subtest, because the computed value of `anchor-size()` on a pseudo-element that is never a positioned box isn't specified (Ambiguity 3) |
| NPS-31 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | With the user agent's rule and none of the page's, the native picker is the width it is today. | manual steps 1, 5, 20 | manual | untestable automatically |
| NPS-32 | [#values](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#values) | `min-inline-size: 0` lets the picker be narrower than the `select`. | manual step 5 | manual | untestable automatically |
| NPS-33 | [#limits](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#limits) | The user agent can make the picker wider than asked (an unspecified minimum), but not wider than it would be if the page set none of its sizing properties. | manual steps 7 and 20 (a narrow `select` that the page doesn't size) | manual | untestable: a "can", of an unspecified amount |
| NPS-34 | [#limits](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#limits) | "The picker never extends past the picker area"; it is moved first, then narrowed; it never covers more than a long option could. | manual steps 6 and 19 (a `select` at the window's inline-end edge with a 600px floor: moved, not narrowed, while the screen has room) | manual | untestable automatically |
| NPS-35 | [#overflow](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#overflow) | A narrower picker wraps an option's text as `white-space: normal; overflow-wrap: anywhere` would, and the row grows. | manual steps 2, 3, 16, 17 and 18 (a long word with no break opportunity breaks, as `overflow-wrap: anywhere` would) | manual | untestable automatically |
| NPS-36 | [#overflow](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#overflow) | Where the platform can't wrap: an ellipsis at the inline end, and the full text "should" show while highlighted. | manual step 2 | manual | untestable automatically: depends on the platform's list, and a "should" |
| NPS-37 | [#overflow](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#overflow) | "Either way, an option's accessible name is its full text." | rendering.html: "an option of a sized native picker keeps its full text as its accessible name, and roles don't change"; manual step 14 | testdriver + manual | partly: testdriver reads the option in the page's accessibility tree, not the popup's |
| NPS-38 | [#detecting](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#detecting) | `@supports selector(::picker(select native))` says the user agent parses the selector. | parsing.html: "CSS.supports(selector(::picker(select native)))", "@supports selector(::picker(select native)) is true in a style sheet" | automated | covered |
| NPS-39 | [#detecting](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#detecting) | "There is deliberately no way to find out" whether the picker will be sized. | computed.html: "getComputedStyle() reports computed sizes for ::picker(select native), never the picker's used size"; rendering.html: "the used size of the native picker isn't exposed, even while it is open", "anchor-name on ::picker(select native) makes no anchor, so anchor-size() can't read the picker's size, closed or open" | automated + testdriver | partly: `getComputedStyle()` and `anchor-size()` are checked; that no other API reveals it can't be proven by a test |
| NPS-40 | [#detecting](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#detecting) | Authors "should treat these properties as a request". | — | — | untestable: advice to authors |
| NPS-41 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged) | Pages with no rule for the native picker see no change. | manual steps 1, 5, 20 | manual | untestable automatically (used size) |
| NPS-42 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged) | `::picker(select)` "matches as it does today, it is rendered only with base appearance, and its declarations never reach the native picker". | computed.html: "::picker(select native) matches exactly where ::picker(select) does: …" (compares with `::picker(select)`), the NPS-9 subtests; rendering.html: "appearance on ::picker(select native) doesn't give the picker base appearance" (the control); native demo "::picker(select) still parses …" (unchanged) | automated + testdriver | covered |
| NPS-43 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged) | Position stays the user agent's; `position-area`, `inset`, and `margin` have no effect. | manual step 8 | manual | untestable automatically |
| NPS-44 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged) | Block size is the user agent's. | manual step 8 (`max-block-size: 1em`) | manual | untestable automatically |
| NPS-45 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged) | Look: fonts and colors come from where they do today; `color`, `padding`, and others have no effect. | manual step 8 | manual | untestable automatically |
| NPS-46 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged) | "Opening, closing, keyboard use, events … don't change." | rendering.html: "opening, closing, keyboard use and events are the same for a select whose native picker is sized" (compared with a `select` without a rule, after checking that ArrowDown fires events at all) | testdriver | covered |
| NPS-47 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged) | "What is exposed to assistive technology" doesn't change. | rendering.html: "an option of a sized native picker keeps its full text as its accessible name, and roles don't change"; manual step 14 | testdriver + manual | partly: names and roles only; testdriver.js has no command for states or the popup's tree |
| NPS-48 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged) | List boxes (`multiple`, or `size` greater than 1) have no picker, and nothing here applies. | computed.html: "::picker(select native) matches exactly where ::picker(select) does: …", "whether ::picker(select native) matches follows the select …" | automated | covered |
| NPS-49 | [#unchanged](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#unchanged), [#privacy](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#privacy) | "The used size of a native picker isn't exposed to the page"; computed values are what the page wrote. | computed.html: "getComputedStyle() reports computed sizes for ::picker(select native), never the picker's used size"; rendering.html: "the used size of the native picker isn't exposed, even while it is open", "anchor-name on ::picker(select native) makes no anchor, so anchor-size() can't read the picker's size, closed or open" | automated + testdriver | covered |
| NPS-50 | [#integration](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#integration) | Changes to CSS Forms and HTML: restate NPS-1, NPS-4, NPS-7, NPS-12, and NPS-30; the HTML note is editorial. | as those rows | — | n/a |
| NPS-51 | [#a11y](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#a11y), [#privacy](https://arronei.github.io/CSS-Additions/native-picker-size/spec/#privacy) | Non-normative: wrapping keeps options readable, the minimum keeps the picker usable, the page can't move the picker over browser UI. | as NPS-33 to NPS-37, NPS-43, NPS-49 | — | n/a (informative) |

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no assertion was removed or loosened. New cases are in
new subtests. Every assertion message now says what the spec expects and which section says so.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| computed.html: "a rule for ::picker(select native) doesn't apply to ::picker(select)" | Checked only that `max-inline-size` of the native `select`'s `::picker(select)` is `none`. | Same check, after two preconditions: the `select::picker(select native)` rule reaches `::picker(select native)` (240px), and the `select::picker(select)` rule reaches `::picker(select)` (300px). | Vacuous on stock: without the feature the whole native rule is dropped, so `none` passed. #native-argument. |
| computed.html: the other four subtests; parsing.html: "CSS.supports(selector(::picker(select native)))" | — | Messages only. computed.html now loads [support/helpers.js](support/helpers.js) and links #values and #unchanged; parsing.html links #detecting. | — |
| picker-native-manual.html (manual page) | Eleven sections a person read and judged, with no way to record a result and no check that the feature was there. | Each section is a testharness.js step with Pass and Fail buttons, which are disabled, and the step fails, when a script precondition fails (the selector parses, the step's rule reaches its `select`, and the `select` has a native picker; step 13 checks base appearance instead).<br><br>Old sections 1–8 keep their numbers and expectations; old 9 is now 13 (its "skip this section" became a precondition), old 10 is 15, old 11 is 14.<br><br>Two titles changed to name what the step now also checks: step 2 "Exactly as wide as the select" is now "Exactly as wide as the select, and long options wrap", and step 5 "Narrower than the select" is now "Narrower than the select, and the user agent's rule".<br><br>Step 5 adds a `select` with no rule (the user agent's rule), step 8 adds `max-block-size` and `font-size` to the ignored properties.<br><br>New steps 9–12: percentages, `box-sizing`, `em`, `max-content`; 16–19: the physical `width` and `max-width`, a vertical `select`, a long word with no break opportunity, and a picker moved before it is narrowed (#limits).<br><br>The first press of Pass or Fail is the answer: both buttons are then disabled and the step says which was chosen. | Template item 4: manual pages self-check their preconditions. A list of the usual width looks right in a browser without the feature. |

## Polyfill expected failures

[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new; it was written with
`--update-expectations` after every failure was triaged. Before this work, 8 of 14 subtests failed with the polyfill
and none was listed. Now 33 of 43 fail, all listed; `--polyfill` exits 0. The 10 that pass are the guards.

| Subtests | Label | Why |
| --- | --- | --- |
| All 33: every subtest in computed.html and rendering.html, and the 10 parsing.html subtests that aren't guards | polyfill gap (deliberate non-goal: the polyfill stands in a base-select picker and doesn't emulate CSSOM; a script could wrap CSSOM as the model shows) | The browser's CSS parser drops `::picker(select native)`, and the polyfill doesn't wrap CSSOM, so `CSS.supports()` is false, `querySelector()` and `insertRule()` throw, `@supports selector(…)` blocks don't apply, the rules are dropped from the style sheets, and `getComputedStyle(select, '::picker(select native)')` returns an empty declaration, so every positive precondition fails (difference 5 in the [proposal README](../README.md#polyfill)).<br><br>A script could wrap those APIs to give the spec's answers, as the reference model in the mutation check below does, so this isn't a limit of script; the polyfill leaves it out on purpose, because it sizes a base appearance stand-in for the native picker rather than emulating the pseudo-element.<br><br>Beyond the preconditions, the stand-in has base appearance (difference 1), so "never a box", "appearance on ::picker(select native) …" and "opening, closing, keyboard use and events …" would fail with it anyway. |

## Mutation check

The polyfill passes no subtest of the feature (above), so mutants of it would prove nothing.

Instead, a reference model of the spec's script-visible behavior (in a scratch folder, not in the repository) was
swapped in for `polyfill/native-picker.js` for each run and the file restored and checked with `cmp`: it rewrites
`X::picker(select native)` to an attribute-marked `::after` on drop-down selects and wraps `CSS.supports()`,
`querySelector()`, `insertRule()`, `replaceSync()`, `selectorText`, and `getComputedStyle()`.

The correct model passes all 43 subtests. Each of these eleven broken variants was caught:

| Mutant (the tempting mistake) | Caught by (examples) |
| --- | --- |
| Native rules also reach `::picker(select)` | computed.html: "a rule for ::picker(select native) doesn't apply to ::picker(select)"; rendering.html: base picker sized, `appearance` (4 failures) |
| `::picker(select)` rules also reach the native picker (the spec's rejected first draft) | computed.html: "a rule for ::picker(select) doesn't apply …", specificity, `appearance: auto`, inheritance, `em` (7) |
| Matches only while the picker is native (the rejected alternative in #alt-opt-in) | computed.html: base appearance matching; rendering.html: base picker (5) |
| Matches list boxes and other elements too | computed.html: "matches exactly where ::picker(select) does …", the dynamic subtest (2) |
| `native` and `select` compared case-sensitively | parsing.html: the two upper-case subtests (2) |
| `native` accepted anywhere (`::picker(native)`, `::picker(native select)`) | parsing.html: the two guards (2) |
| Serializes as `::picker(select)`, dropping `native` | parsing.html: every valid-selector subtest (8) |
| Inherits from `::picker(select)`, not from the `select` | computed.html: inheritance, specificity (color), other properties (3) |
| Reports the used width while the picker is open | rendering.html: "the used size of the native picker isn't exposed, even while it is open" (1) |
| `appearance` on `::picker(select native)` gives the picker base appearance | rendering.html: "appearance on ::picker(select native) doesn't give the picker base appearance" (1) |
| The rule's declarations size the `select` itself | rendering.html: "never a box …", "anchor-name on ::picker(select native) makes no anchor …"; computed.html: inheritance (4) |

An independent review added twelve more variants to a second copy of the model, and each is caught too (failures in
parentheses):

- only an allowlist of sizing properties computes (10)
- `auto` reported as a used width (3)
- native rules reach `::picker(select)` only on base-appearance selects (2)
- `change` events suppressed on sized selects (1)
- physical properties always map horizontally (1)
- physical properties dropped (2)
- the pseudo-element's own `font-size` ignored (1)
- percentages reported resolved (2)
- the rule makes a real box next to the `select` (2, one of them the `anchor-name` subtest)
- `size` ignored when matching (2)
- matching not updated after a change (1)
- `@supports selector(…)` false in a style sheet (1).

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **How `::picker(SELECT NATIVE)` serializes.** Neither this spec nor CSS Forms says whether the arguments of
   `::picker()` serialize lowercased. Chromium lowercases `::picker(SELECT)`. The tests accept either form.
2. **"Matches when ::picker(select) does" against "list boxes have no picker".** In Chromium, `::picker(select)`
   matches `<select multiple size="1">`, which HTML renders as a list box, so #native-argument (match where
   `::picker(select)` does) and #unchanged ("a select with multiple … has no picker") disagree for it. The tests leave
   that case out.
3. **The computed value of `anchor-size()` on a pseudo-element that is never a box.** CSS Anchor Positioning makes
   `anchor-size()` valid only on an absolutely positioned box, and `::picker(select native)` computes to `position:
   static` unless something sets it (the spec says it is sized "as if" it were absolutely positioned).

   So what `getComputedStyle()` reports for the user agent's `min-inline-size: anchor-size(self-inline)`, or an
   author's `inline-size: anchor-size(self-inline)`, isn't defined: the Chromium patch reports the initial value. The
   tests don't assert it; the user agent's rule is checked only by eye.
4. **`display` and `position` of the pseudo-element.** The spec says it is never a box but not what `display` or
   `position` compute to (the patch uses `display: none !important` in its user agent style sheet). Authors and tests
   can see the difference in `getComputedStyle()`.
5. **Resolved values.** CSSOM's resolved value of `width` and similar is the used value for a rendered box. The spec
   says the used size isn't exposed (#unchanged, and the non-normative #privacy) but could say directly that
   `getComputedStyle()` returns computed values for `::picker(select native)` even while the picker is open.
6. **Pseudo-classes after it.** Whether `::picker(select native):hover` or `:open` is valid isn't said. Not tested.
7. **Comments as separators.** `::picker(select/**/native)` has no white-space token between the identifiers; whether
   that parses isn't said. Not tested.
8. **More than one identifier** (issue-grammar) and **mixed font-relative values** (issue-font) are open issues in the
   spec, and not tested.
9. **Transitions and animations on the pseudo-element.**

   The spec doesn't say whether a `transition` or an `@keyframes` animation of `inline-size` on `::picker(select
   native)` animates the native picker's width, or runs at all on a pseudo-element that is never a box (CSS
   Transitions doesn't start transitions on an element that isn't rendered).

   If one runs, its `transitionrun`, `transitionend`, and `animationend` events, and `getAnimations({ subtree: true
   })`, would tell a page when the picker opened or closed, which #unchanged says doesn't change. Not tested.
10. **A vertical `select` whose platform list is horizontal.** #terms maps the physical properties to the picker's
    inline axis "under its writing mode", which it inherits from the `select`.

    If the platform draws the list horizontally anyway, the spec doesn't say whether `max-height` (the
    pseudo-element's `max-inline-size`) limits the list's width, its height, or nothing.

    Manual step 17 asks only that `width`, the block size, has no effect then.
11. **`anchor-size()` with a fallback, or a named anchor.** #values says `anchor-size()` resolves against the border
    box of the `select`, but not whether the fallback of `anchor-size(self-inline, 100px)` is ever used (for example,
    when the `select` isn't an acceptable anchor for a box whose containing block is the viewport), nor what
    `anchor-size(--name inline)` or `position-anchor` on `::picker(select native)` resolves to. Not tested.
