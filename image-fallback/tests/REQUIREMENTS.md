# The `::fallback` pseudo-element: requirements and tests

Every testable requirement in the [CSS Image Fallback Pseudo-element
spec](https://arronei.github.io/CSS-Additions/image-fallback/spec/), section by section, with the subtests that check
it.

It covers the explicit statements of what a user agent does and the requirements the spec states as plain
declaratives: the selector, when the pseudo-element is generated and for which elements, the box of an element showing
fallback, the values of `content`, the properties that apply and their limits, inheritance, accessibility, and
privacy.

Rows marked "Derived" follow from CSS Syntax, Selectors, or CSSOM rather than from a sentence of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (the accessibility tree, through testdriver.js, run by `tools/run-tests.mjs`)
- **reftest** (a screenshot compared with a reference page drawn without `::fallback`)
- **manual** (a person, with [fallback-manual.html](fallback-manual.html) or the [native demo](../demo/))

**How it is measured.** The tests draw in Ahem, where every glyph and the space are squares as wide as the font size,
so in `font: 20px/1 Ahem` the text "abc" is 60px by 20px.

A failed image whose only content is its `::fallback` box is as wide as that box, so the width of the image says what
`::fallback` drew; a `::fallback` box of `display: inline-block; width: 37px` makes a failed image exactly 37px wide,
which no other rendering is.

Subtests wait for the image's `error` or `load` event, for Ahem, and for two frames before they measure. What is
painted, the order of the boxes, the absence of the browser's icon, and clipping are checked by reftests.

Summary: 52 requirements.

- **38 covered** (IF-17 and IF-38 through the rows they restate)
- **2 proxy** (IF-14 and IF-15, the video poster and the SVG `image`, where the absence of `::fallback` is read from
  the element's own box or painting)
- **5 partly** (IF-23, the properties that don't apply to the box, where `image-rendering` has nothing to act on;
  IF-31, what `content: normal` draws, the icon being the user agent's choice; IF-39, "all properties that apply to
  `::before`", checked on a sample; IF-45, the alt text announced once, where testdriver reads the accessible name but
  not what a screen reader says; IF-48, the privacy statement about `:broken`, whose timing is checked but not what a
  page can learn)
- **no gaps**
- **4 untestable automatically** (IF-8, images turned off by the user, and IF-47, forced colors, which have manual
  steps; IF-49 and IF-50, privacy guarantees that need a browser setting, or a cross-origin error response from a
  handler of this proposal's own)
- **3 n/a** (IF-29, a note restating IF-27; IF-51, the introduction and examples; IF-52, the open issues)

Before this work, the two automated tests had 19 subtests and there was no requirement list; 5 of them passed in a
browser without the feature (4 guards and 1 vacuous), the width measurements didn't wait for Ahem, and there was no
manual page.

Now there are 82 automated subtests in 12 files (7 testharness files and 5 reftests) and a manual page with 5 steps,
and the 7 subtests that pass without the feature are the guards in [baseline-passes.json](baseline-passes.json).

Subtest names are quoted exactly; file names drop the `fallback-` prefix. "(guard)" marks a subtest in
baseline-passes.json.

Every other subtest that asserts that something isn't generated, doesn't apply, or doesn't change first proves, in the
same subtest, that `::fallback` is generated and styled for a failed image (`assert_fallback_active()` in
[support/helpers.js](support/helpers.js), or a measurement of the element itself), so it fails in a browser without
the feature.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| IF-1 | [#pseudo](https://arronei.github.io/CSS-Additions/image-fallback/spec/#pseudo) | `::fallback` is a pseudo-element that ends a compound selector, with or without `:broken` before it; `@supports selector(::fallback)` is true; a style rule keeps it and its declarations. | parsing.html: "CSS.supports(selector(::fallback))", "\"img::fallback\" should be a valid selector", "\"img:broken::fallback\" should be a valid selector", "\".card img::fallback\" should be a valid selector", "\"::fallback\" should be a valid selector", "\"picture > img.photo::fallback\" should be a valid selector", "@supports selector(::fallback) applies in a style sheet", "a style rule for ::fallback keeps its selector and declarations" | automated | covered |
| IF-2 | [#pseudo](https://arronei.github.io/CSS-Additions/image-fallback/spec/#pseudo) | Derived (CSS Syntax, CSSOM, DOM): the name is ASCII case-insensitive and serializes in lower case; a pseudo-element matches no element in `querySelectorAll()`, and an `img` showing fallback doesn't match `img::fallback` in `matches()`. | parsing.html: "\"img::FALLBACK\" should be a valid selector", "querySelectorAll() returns no element for ::fallback" (with an `img` that is showing fallback on the page) | automated | covered |
| IF-3 | [#pseudo](https://arronei.github.io/CSS-Additions/image-fallback/spec/#pseudo) | Derived (Selectors): it is a pseudo-element, not a pseudo-class or a function, and nothing follows it: no class, combinator, or other pseudo-element. | parsing.html: "\":fallback\" should be an invalid selector", "\"::fallback()\"…", "\"::fallback span\"…", "\"::fallback::before\"…", "\"img::fallback.photo\"…", "\"img::fallback > span\"…", "\"::fallback::fallback\" should be an invalid selector" (guards) | automated | covered |
| IF-4 | [#pseudo](https://arronei.github.io/CSS-Additions/image-fallback/spec/#selectordef-fallback) | "It is generated for an element that is showing fallback, and for no other element." | generation.html: "an element that isn't an image has no ::fallback", "an object never has ::fallback", "a video's failed poster never generates ::fallback"; out-of-scope.html (reftest) | automated + reftest | covered |
| IF-5 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | A failed `img`, which HTML renders as its alternative text, is showing fallback and generates `::fallback`. | generation.html: "a failed img generates ::fallback"; parsing.html: "A failed img generates ::fallback and takes author style"; box.html: "a failed img with no size is as long as its ::fallback content"; and every subtest that measures a failed image | automated | covered |
| IF-6 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | "This includes an img in a picture, where the img is the element that fails." | generation.html: "an img in a picture whose image fails generates ::fallback" (the selected source fails, the `img`'s own `src` would load), "an img in a picture whose selected source loads has no ::fallback" (the other way round) | automated | covered |
| IF-7 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | "An input element whose type attribute is in the Image Button state" and whose image fails is showing fallback. | generation.html: "an image button whose image fails generates ::fallback" (a `::fallback` box 40px wider makes the button 40px wider, whatever its decoration); box.html: "an image button that fails has a ::fallback" | automated | covered |
| IF-8 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | An element is showing fallback "when the user has told the user agent not to show images". | manual step 1 (done last, since it needs a reload; with images off, Chromium holds image requests back, so the step checks only that the selector parses and that its rule reaches an image, and steps 2 to 5 accept an image that neither loaded nor failed); native demo "Images turned off: ::fallback is drawn too" | manual | untestable automatically: no web API turns images off |
| IF-9 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | An element "with no source at all" is showing fallback, and "a selector doesn't need :broken": `img::fallback` styles it. | generation.html: "an img with no src attribute generates ::fallback", "an img with an empty src generates ::fallback"; box.html: "an img with no src is showing fallback without :broken in the selector" | automated | covered (an empty `src` is taken as no source: Ambiguity 3) |
| IF-10 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | Not showing fallback "while its image is loading, including an image with loading=lazy that hasn't been fetched yet". | generation.html: "an img whose image is loading has no ::fallback until it fails" (measured in the same task that adds an `img` with an HTTP URL no request has used, so its request can't have finished; then again once it fails), "an img with loading=lazy that hasn't been fetched has no ::fallback" | automated | covered (a new request after a failure: Ambiguity 10).<br><br>The loading state is checked synchronously, so it needs no server that delays a response; the runner's server could delay one only through another proposal's handler (external-queries/tests/support/answer.py), which these tests don't depend on |
| IF-11 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | Not showing fallback "when its image loaded", including after it had failed. | generation.html: "an img whose image loaded has no ::fallback", "an img generates ::fallback while its image is failed, and stops once a new image loads"; box.html: "an img that loaded isn't showing fallback"; parsing.html: "An img that loads has no ::fallback" | automated | covered |
| IF-12 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when), [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | Not showing fallback "when its content property gives it an image that loaded, which replaces the element's own image", although its `src` failed. | generation.html: "an img whose content property gives it an image that loaded has no ::fallback" | automated | covered (a `content` image that fails too: Ambiguity 11) |
| IF-13 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | `object` is out of scope and never has a `::fallback`; its fallback is its child elements. | generation.html: "an object never has ::fallback" (failed `data`, and no `data`); out-of-scope.html (reftest) | automated + reftest | covered |
| IF-14 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | `video`, for its poster image, never has a `::fallback`. | generation.html: "a video's failed poster never generates ::fallback"; out-of-scope.html (reftest) | automated + reftest | proxy: the absence of `::fallback` is read from the video's 300 by 150 box and from painting, and the poster's failure from a separate request for the same URL, since a poster has no event of its own |
| IF-15 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when) | The SVG `image` element never has a `::fallback`. | out-of-scope.html (reftest: a rule that would draw red text on it draws nothing) | reftest | proxy: the absence of `::fallback` is read from painting only, and the SVG `image`'s failure isn't observed by script |
| IF-16 | [#when](https://arronei.github.io/CSS-Additions/image-fallback/spec/#when), [#issue-ua](https://arronei.github.io/CSS-Additions/image-fallback/spec/#issue-ua) | "The usual reason is that the image failed to load, which is when :broken matches": a failed `img` matches `:broken`, one that loaded doesn't. Which other cases `:broken` matches is left open. | parsing.html: "A failed img generates ::fallback and takes author style", "An img that loads has no ::fallback" | automated | covered (the open cases aren't tested: issue-ua) |
| IF-17 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | An element showing fallback "isn't a replaced element. It generates a box as HTML's rendering rules for an image that represents its alternative text say." | The rows IF-18 to IF-24, which check that box | automated + reftest | covered (through IF-18 to IF-24) |
| IF-18 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | A computed `display` of `inline` "behaves as inline-block when the element's computed width, height, or aspect-ratio isn't auto", so a sized image keeps its size; the computed value stays `inline`. | box-model.html: "a failed inline img with only a width behaves as inline-block", "… only a height …", "… only an aspect-ratio …", "the computed display of a sized failed img stays inline"; box.html: "a failed img with a width and height keeps them"; sized-clip.html, order.html (reftests); native demo "Only a width, only a height, or only an aspect-ratio is enough to make it behave as inline-block" | automated + reftest | covered |
| IF-19 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | With no size, it is "an inline box that is as long as its text and wraps with the line". | box.html: "a failed img with no size is as long as its ::fallback content"; box-model.html: "an unsized failed img is an inline box that wraps with the line" | automated | covered |
| IF-20 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | Its `display` is otherwise the element's computed `display`. | box-model.html: "a failed img with display: block is a block box", "a failed img with display: inline-block and no size fits its content" | automated | covered |
| IF-21 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | `width`, `height`, `aspect-ratio`, the min- and max- sizes, and the box model properties apply "as they apply to any non-replaced box of its display type". | box-model.html: "min- and max- sizes apply to a failed img that behaves as inline-block", "padding and border apply to the box of a failed img", "margin applies to the box of a failed img", "box-sizing applies to the box of a failed img"; alt-empty.html, sized-clip.html (reftests: background) | automated + reftest | covered |
| IF-22 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | "On an inline box, the size properties don't apply", and min- and max- sizes don't make it inline-block. | box-model.html: "min- and max- sizes don't apply to an unsized failed img, which is an inline box" | automated | covered (Ambiguity 4) |
| IF-23 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | "object-fit, object-position, and image-rendering don't apply, because there is no replaced content." | sized-clip.html (reftest: `object-fit: none; object-position: 30px 10px; image-rendering: pixelated` change nothing) | reftest | partly: `image-rendering` has no image to act on in the box, and whether it reaches a `url()` in `::fallback` content isn't said (Ambiguity 7) |
| IF-24 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | `overflow` is `clip` in the user agent style sheet for an element showing fallback that isn't an inline box, "so text longer than the box is clipped"; "an author can change it". | box-model.html: "overflow is clip on a failed img that isn't an inline box" (a sized inline image, and a `display: block` image 300 by 100 in a 300px container), "an author can change overflow on a failed img"; sized-clip.html (reftest: clipped, and not clipped with `overflow: visible`) | automated + reftest | covered (Ambiguity 8) |
| IF-25 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | "The contents of the box are, in order, the element's ::before pseudo-element, its ::fallback pseudo-element, and its ::after pseudo-element." | box.html: "::before and ::after generate boxes on either side of ::fallback"; order.html (reftest, with and without a size) | automated + reftest | covered |
| IF-26 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | "::fallback always generates a box while the element is showing fallback, unless its content is none." | generation.html (a `content: ""` box of 37px in each); box-model.html: "a failed img with display: block is a block box" (an empty block 37px tall); content.html: "with an empty alt, content: normal draws nothing, and the box keeps its size" (precondition) | automated | covered |
| IF-27 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | "::before and ::after generate boxes as they do for any element, when their content isn't none or normal", also when `::fallback` has none. | box.html: "::before and ::after generate boxes on either side of ::fallback"; content.html: "with content: none, the box holds only ::before and ::after"; order.html (reftest) | automated + reftest | covered |
| IF-28 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | "The ::fallback box is an inline box by default. Its display can be set." | properties.html: "::fallback is an inline box by default, and its display can be set" (`block`, `inline-block` with its width, `flex`) | automated | covered |
| IF-29 | [#box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#box) | Note: Chromium and Firefox already generate `::before` and `::after` for a failed image, and a user agent that doesn't needs to start. | as IF-25 and IF-27 | — | n/a (a note restating IF-27) |
| IF-30 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | "The initial value of content on ::fallback is normal." | box.html: "::fallback inherits from the img, and its content is normal by default"; content.html: "content: normal draws the alt text, styled by ::fallback" (precondition) | automated | covered |
| IF-31 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | `normal` "computes to the user agent's default rendering: the broken-image icon, if the user agent draws one, and the value of the alt attribute", which `::fallback` styles. | content.html: "content: normal draws the alt text, styled by ::fallback" (four more characters of alt are 120px wider in the 30px font of `::fallback`, whatever the icon); manual step 2; native demo "content: normal is the browser's own drawing, styled by ::fallback" | automated + manual | partly: whether and which icon is drawn is the user agent's choice, so it is checked by eye |
| IF-32 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | "Any other value replaces the default rendering": neither the icon nor the alt text is drawn. | replaces-default.html (reftest); content.html: "a string and attr(alt) replace the default rendering" | automated + reftest | covered |
| IF-33 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | `content: none`: "nothing is drawn, and ::fallback generates no box. The element's box is empty unless ::before or ::after has content." | box.html: "content: none draws nothing"; content.html: "content: none draws nothing, and the element's box is empty", "with content: none, the box holds only ::before and ::after"; replaces-default.html (reftest) | automated + reftest | covered |
| IF-34 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | `content: attr(alt)`: "the alt text without the icon". | content.html: "content: attr(alt) draws the alt text without the icon"; replaces-default.html (reftest) | automated + reftest | covered |
| IF-35 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | `content: url(icon.svg) attr(alt)`: "the author's icon and the alt text". | content.html: "content: url() attr(alt) draws the author's icon and the alt text"; replaces-default.html (reftest) | automated + reftest | covered |
| IF-36 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | "When the element has an empty alt attribute, content: normal draws nothing", and "the element's own box still exists, so a decorative image can still have a background and a size". | content.html: "with an empty alt, content: normal draws nothing, and the box keeps its size"; alt-empty.html (reftest) | automated + reftest | covered (HTML says an empty `alt` represents nothing: Ambiguity 1) |
| IF-37 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | "For an input in the Image Button state, content: normal is the text HTML says the button shows": its alt text. | content.html: "for an image button, content: normal draws its alt text, styled by ::fallback"; manual step 3 | automated + manual | covered (Ambiguity 9) |
| IF-38 | [#content](https://arronei.github.io/CSS-Additions/image-fallback/spec/#content) | The `content` property on the `img` itself "replaces the image, and if the image it names loads, the element isn't showing fallback." | as IF-12 | automated | covered (by IF-12) |
| IF-39 | [#properties](https://arronei.github.io/CSS-Additions/image-fallback/spec/#properties) | "All properties that apply to ::before apply to ::fallback." | properties.html: "properties that apply to ::before apply to ::fallback" (`font-size`, `color`, `background-color`, padding, border, margin, in computed values and in the box's width); content.html: "content: normal draws the alt text, styled by ::fallback" (`font-size`); replaces-default.html (reftest: `color`) | automated + reftest | partly: a sample of the properties |
| IF-40 | [#properties](https://arronei.github.io/CSS-Additions/image-fallback/spec/#properties) | "position computes to static when its specified value is absolute or fixed", "so the box can't leave the image's box". | box.html: "::fallback can't be positioned out of the box, floated, or given display: none"; properties.html: "position: absolute and fixed on ::fallback compute to static" | automated | covered |
| IF-41 | [#properties](https://arronei.github.io/CSS-Additions/image-fallback/spec/#properties) | Derived: only `absolute` and `fixed` compute to `static`; `relative` and `sticky` are kept. | properties.html: "position: relative and sticky on ::fallback are kept" | automated | covered |
| IF-42 | [#properties](https://arronei.github.io/CSS-Additions/image-fallback/spec/#properties) | "float computes to none." | box.html: "::fallback can't be positioned out of the box, floated, or given display: none" (`left`); properties.html: "float: right and inline-start on ::fallback compute to none" | automated | covered |
| IF-43 | [#properties](https://arronei.github.io/CSS-Additions/image-fallback/spec/#properties) | "display values that generate no box or change the box tree, none and contents, compute to inline. content: none is the way to draw nothing." Other values are kept. | box.html: "::fallback can't be positioned out of the box, floated, or given display: none" (still drawn); properties.html: "display: contents on ::fallback computes to inline", "::fallback is an inline box by default, and its display can be set" | automated | covered |
| IF-44 | [#properties](https://arronei.github.io/CSS-Additions/image-fallback/spec/#properties) | "::fallback inherits from its originating element, so a page that sets color on the image changes the alt text too." | box.html: "::fallback inherits from the img, and its content is normal by default"; properties.html: "::fallback inherits from its originating element, also through inherit" (`color`, `font-size` and `em`, `inherit` for `background-color` and `border-top-width`, not from `::before`); replaces-default.html (reftest: the `img`'s color); manual step 2 (the alt text drawn by `content: normal` in the `img`'s color) | automated + reftest + manual | covered |
| IF-45 | [#accessibility](https://arronei.github.io/CSS-Additions/image-fallback/spec/#accessibility) | "The alt attribute is still the image's accessible name. Content generated for ::fallback is presentation", "so the alt text is never announced twice and an author's replacement text can't contradict the accessible name". | accessibility.html: "the alt attribute stays the accessible name when ::fallback content replaces what is drawn", "with content: normal, the alt text is the name once", "a link around a failed img is named by its alt, not by ::fallback content"; manual step 5; native demo "A screen reader reads the alt text once …" | testdriver + manual | partly: testdriver reads the accessible name; what a screen reader announces is checked by hand |
| IF-46 | [#accessibility](https://arronei.github.io/CSS-Additions/image-fallback/spec/#accessibility) | "An image with no alt attribute still has no accessible text. ::fallback can't be used to give it one." | accessibility.html: "an img with no alt gets no name from ::fallback content", "a link or button around a failed img with an empty alt gets no name from ::fallback content", "a link or button around a failed img with no alt gets no name from ::fallback content" | testdriver | covered (Ambiguities 1 and 2) |
| IF-47 | [#accessibility](https://arronei.github.io/CSS-Additions/image-fallback/spec/#accessibility) | "forced-color-adjust and forced colors apply as for any other box"; the author's colors can't take the alt text below the contrast forced colors mode guarantees. | manual step 4; native demo "Forced colors apply to ::fallback" | manual | untestable automatically: WPT has no portable way to turn on forced colors |
| IF-48 | [#privacy](https://arronei.github.io/CSS-Additions/image-fallback/spec/#privacy) | "For a failed image, ::fallback exists when :broken matches, and :broken matches only when the error event fires." | parsing.html: "A failed img generates ::fallback and takes author style" (both at the `error` event); generation.html: "an img whose image is loading has no ::fallback until it fails", "an img with loading=lazy that hasn't been fetched has no ::fallback" (none before the `error` event) | automated | partly: that a page learns nothing more than from the `error` event can't be proven by a test |
| IF-49 | [#privacy](https://arronei.github.io/CSS-Additions/image-fallback/spec/#privacy) | With images turned off, the pseudo-element's existence "isn't exposed except through the same layout"; a user agent that keeps the image's box at the image's size "has to keep doing so whatever ::fallback contains". | — | — | untestable: needs images turned off and a user agent that hides the setting |
| IF-50 | [#privacy](https://arronei.github.io/CSS-Additions/image-fallback/spec/#privacy) | A cross-origin `no-cors` image "doesn't expose its HTTP status through :broken any more than it does through error". | — | — | untestable here: needs a cross-origin response that carries an image body with an error status.<br><br>The runner's server can send one only through another proposal's handler (external-queries/tests/support/answer.py, which takes `status`, `type`, `body`, and `delay`), and these tests don't depend on another proposal's files; a WPT checkout would need a handler of this proposal's own.<br><br>And it is a statement about `:broken`, which this spec doesn't define (issue-ua) |
| IF-51 | [#intro](https://arronei.github.io/CSS-Additions/image-fallback/spec/#intro), [#example-intro](https://arronei.github.io/CSS-Additions/image-fallback/spec/#example-intro), [#example-box](https://arronei.github.io/CSS-Additions/image-fallback/spec/#example-box) | Non-normative: the introduction and the examples. The second example (a sized `inline-grid` with the fallback centered) is a row of the native demo. | native demo "The spec's example: a sized box with the alt text centered in it" | manual | n/a (informative) |
| IF-52 | [#issues](https://arronei.github.io/CSS-Additions/image-fallback/spec/#issues) | Open issues: the name, Image Preview, other elements, selection of the alt text, `:broken` not yet specified. | — | — | n/a (open questions; not tested) |

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no assertion was removed or loosened. New cases are in
new subtests. Every assertion message now says what the spec expects and which section says so.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| box.html: the seven subtests that use `broken()` ("a failed img with no size is as long as its ::fallback content", "content: none draws nothing", "a failed img with a width and height keeps them", "::before and ::after generate boxes on either side of ::fallback", "::fallback can't be positioned out of the box, floated, or given display: none", "::fallback inherits from the img, and its content is normal by default", "an image button that fails has a ::fallback") | Measured as soon as the image's `error` event fired. | `broken()` also waits for Ahem (`document.fonts.load('20px Ahem')`) before it resolves. The assertions are unchanged. | Wrong in a conforming browser: the `error` event can come before Ahem has loaded, and the widths are then of a fallback font (27.8px for "abc" in the reference model, not 60px), so the subtests failed or passed by timing. |
| box.html: "an img with no src is showing fallback without :broken in the selector" | A synchronous `test()` that measured the image as soon as it was added. | A `promise_test()` that waits for Ahem, then makes the same assertion. | As above: measured before Ahem loads, it fails in a conforming browser. |
| box.html: "an img that loaded isn't showing fallback" | Checked that the loaded image is 4px wide and that its `::fallback` color isn't the rule's. | First, a positive precondition: an `img` with no `src` and the same classes is 60px wide and its `::fallback` takes the rule's color (#when, #pseudo). Then the same two assertions. | Vacuous on stock: in a browser without the feature it passed, since a loaded image is 4px wide and the rule is dropped. |
| parsing.html: "CSS.supports(selector(::fallback))", "A failed img generates ::fallback and takes author style", "An img that loads has no ::fallback" | — | Messages only. | — |
| parsing.html (file) | — | A `@supports selector(::fallback)` rule and its probe element were added for the new subtest "@supports selector(::fallback) applies in a style sheet"; support/helpers.js, Ahem, and a `#shown::fallback` rule (an id, so it wins over the file's `img:broken::fallback` rule) were added for the new subtest "querySelectorAll() returns no element for ::fallback", which measures an `img` showing fallback. The existing subtests don't use them. | — |

## Polyfill expected failures

[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new; it was written with
`--update-expectations` after every failure was triaged. Before this work, 13 of 19 subtests failed with the polyfill
and none was listed. Now 70 of 82 fail, all listed, and `--polyfill` exits 0.

The 12 that pass are the 7 guards and 5 checks of sized images, whose size the polyfill's flex box keeps: "a failed
img with a width and height keeps them", "min- and max- sizes apply to a failed img that behaves as inline-block",
"box-sizing applies to the box of a failed img", "an author can change overflow on a failed img", and "with an empty
alt, content: normal draws nothing, and the box keeps its size".

The numbers in the last column are the polyfill's differences in the [proposal README](../README.md#polyfill).

Each subtest is listed under the reason it fails first; where a later assertion would fail for another reason, that is
said too.

| Subtests | Label | Why |
| --- | --- | --- |
| parsing.html: the 12 that aren't guards. properties.html: "display: contents on ::fallback computes to inline", "position: absolute and fixed on ::fallback compute to static", "float: right and inline-start on ::fallback compute to none", "properties that apply to ::before apply to ::fallback". box.html: "::fallback can't be positioned out of the box, floated, or given display: none", "::fallback inherits from the img, and its content is normal by default". content.html: "content: normal draws the alt text, styled by ::fallback". generation.html: "an img in a picture whose selected source loads has no ::fallback", "an img whose image is loading has no ::fallback until it fails", "an img with loading=lazy that hasn't been fetched has no ::fallback", "an img whose image loaded has no ::fallback", "an img whose content property gives it an image that loaded has no ::fallback", "an object never has ::fallback", "a video's failed poster never generates ::fallback", "an element that isn't an image has no ::fallback". accessibility.html: "with content: normal, the alt text is the name once", "an img with no alt gets no name from ::fallback content", "a link or button around a failed img with an empty alt gets no name from ::fallback content", "a link or button around a failed img with no alt gets no name from ::fallback content" | polyfill gap | The selectors aren't in CSSOM (difference 4): `CSS.supports()` is false, `querySelector()` and `matches(':broken')` throw, `insertRule()` and `replaceSync()` drop the rule, and `getComputedStyle(img, '::fallback')` returns an empty declaration.<br><br>A script could wrap those APIs, as the reference model below does.<br><br>The generation and accessibility subtests here stop at their positive precondition, `CSS.supports()`. |
| box-model.html: all 11 that fail ("… only a width …", "… only a height …", "… only an aspect-ratio …", "the computed display of a sized failed img stays inline", "an unsized failed img is an inline box that wraps with the line", "min- and max- sizes don't apply to an unsized failed img, which is an inline box", "padding and border apply to the box of a failed img", "margin applies to the box of a failed img", "a failed img with display: block is a block box", "overflow is clip on a failed img that isn't an inline box", and "a failed img with display: inline-block and no size fits its content", where the page's `display` beats the polyfill's and the browser's own drawing shows: difference 6). box.html: "a failed img with no size is as long as its ::fallback content", "content: none draws nothing" (also difference 6). content.html: "content: none draws nothing, and the element's box is empty", "content: attr(alt) draws the alt text without the icon", "a string and attr(alt) replace the default rendering", "content: url() attr(alt) draws the author's icon and the alt text". generation.html: "a failed img generates ::fallback", "an img in a picture whose image fails generates ::fallback", "an img generates ::fallback while its image is failed, and stops once a new image loads". properties.html: "::fallback is an inline box by default, and its display can be set", "position: relative and sticky on ::fallback are kept", "::fallback inherits from its originating element, also through inherit" (and difference 4 after them). accessibility.html: "the alt attribute stays the accessible name when ::fallback content replaces what is drawn", "a link around a failed img is named by its alt, not by ::fallback content" (their precondition). out-of-scope.html (its first line, the failed `img`) | polyfill bug | A failed image becomes a flex box (difference 5): `display: flex; flex-direction: column; overflow: hidden; box-sizing: border-box` on every failed image of a page with a `::fallback` rule.<br><br>An image with no size is a block as wide as the line (784px here), not an inline box as long as its content; a sized one reports `display: flex` and `overflow: hidden` and puts padding and border inside its size.<br><br>A script could leave `display` alone and size the box itself (the reference model keeps it inline and makes a sized one inline-block), so this isn't a limit. |
| replaces-default.html, alt-empty.html, sized-clip.html (reftests) | limit of script | The browser's icon and alt text can't be removed (difference 6): Chromium draws them inside the failed image, where no style sheet reaches.<br><br>The polyfill clips them below its box, which leaves them visible when the page sets `overflow: visible` or the box has no height, and an image with an empty `alt` and a size still gets Chromium's icon and border.<br><br>The reference model, which hides the alt text with `font-size: 0`, can't hide the icon either. |
| box.html: "::before and ::after generate boxes on either side of ::fallback". content.html: "with content: none, the box holds only ::before and ::after". order.html (reftest) | limit of script | `::before` is used up (difference 7): an image has two generated boxes and the spec needs three, so the page's `::before` and `::fallback` share one box and the order can't be kept. (The two subtests also fail first on difference 5.) |
| generation.html: "an image button whose image fails generates ::fallback". box.html: "an image button that fails has a ::fallback". content.html: "for an image button, content: normal draws its alt text, styled by ::fallback" | limit of script | Image buttons (difference 8): Chromium generates no `::before` or `::after` for an `input`, so no script can put a box in a failed image button. (The computed-style subtest also fails on difference 4.) |
| generation.html: "an img with no src attribute generates ::fallback", "an img with an empty src generates ::fallback". box.html: "an img with no src is showing fallback without :broken in the selector", "an img that loaded isn't showing fallback" (its precondition, an image with no `src`) | polyfill gap | Images with no source (difference 9): the polyfill marks an image only when a request failed, so an image with no `src`, or an empty one, isn't given the flex box, and the browser's own icon and alt text draw next to the rewritten `::before`. |

## Mutation check

The polyfill passes only the guards and five checks of sized images (above), so mutants of it would prove little.

To test the subtests of the feature, a reference model of the spec's script-visible behavior was written in a scratch
folder (it isn't a polyfill, and isn't in the repository) and swapped in for `polyfill/fallback.js` for each
`--polyfill` run; the file was restored and checked with `cmp` after each.

The model wraps `CSS.supports()`, `querySelector()` and its relatives, `insertRule()`, `replaceSync()`,
`selectorText`, and `getComputedStyle()`; rewrites `::fallback` to `::before` and `:broken` to an attribute in the
page's style sheets; marks an `img` as showing fallback when it has failed or has no source, and not while it loads,
once it has loaded, or when `content: url()` gave it an image; hides Chromium's alt text with `font-size: 0` and makes
up for its 16px icon in the layout; makes a sized inline image inline-block while reporting `inline`; and clamps
`position`, `float`, and `display` on the box.

The correct model passes 64 of 82 subtests.

It fails the 5 reftests (Chromium's icon still paints), the 3 image button subtests (no generated boxes on an
`input`), the 2 testharness subtests that need `::before` beside `::fallback`, the 2 `content: none` subtests that
measure an empty box (Chromium then draws only its icon), and 6 that need the box to be a real inline box or to have
no icon in its line (wrapping, `min-width` on an inline box, the height of an inline-block with no size, of one with
only an aspect-ratio, and of `display: block`, and an empty `alt` with only a width): all limits of Chromium's own
rendering of a failed image, which the model builds on, not of the tests.

Each of these fourteen broken variants was caught (subtests that the correct model passes and the variant fails, with
examples):

| Mutant (the tempting mistake) | Caught by (examples) |
| --- | --- |
| `::fallback` is generated for every element, as `::before` is | generation.html: "an element that isn't an image has no ::fallback", "an object never has ::fallback"; box.html: "an img that loaded isn't showing fallback" (10) |
| Only a failed request shows fallback: an image with no source doesn't (the polyfill's behavior) | generation.html: no `src`, empty `src`; box.html: no `src`, and the loaded-image subtest's precondition (4) |
| Only the image's own `src` is checked: an `img` in a `picture` never shows fallback | generation.html: "an img in a picture whose image fails generates ::fallback" (1) |
| A sized failed image stays inline and ignores its size (what Chromium does today) | box-model.html: width, height, min/max, padding and border, box-sizing, overflow, computed display; box.html: "… keeps them" (9) |
| The computed `display` of a sized failed image becomes `inline-block` | box-model.html: "the computed display of a sized failed img stays inline" (1) |
| No user agent `overflow: clip` on a failed image's box | box-model.html: "overflow is clip on a failed img that isn't an inline box" (1) |
| No limits on `::fallback`: `position`, `float`, and `display` as on `::before` | box.html: "::fallback can't be positioned …"; properties.html: position, float, `display: contents` (4) |
| `position: relative` also computes to `static` | properties.html: "position: relative and sticky on ::fallback are kept" (1) |
| `display: none` and `contents` are kept (so `display: none` hides the fallback) | box.html: "::fallback can't be positioned …"; properties.html: "display: contents on ::fallback computes to inline" (2) |
| `::fallback` and `::before` are one pseudo-element: rules for `::before` reach the fallback box | properties.html: "::fallback inherits from its originating element, also through inherit" (the `::before` rule's color) (1) |
| `::fallback` inherits from the image's parent, as a box in the parent's flow would | properties.html: inheritance, "properties that apply to ::before …"; box.html: inheritance (5) |
| The `::fallback` content is exposed to assistive technology, added to the name | accessibility.html: the four subtests of a named image or link, and the two of a link or button around an image with an empty or no `alt` (6) |
| A failed image with `display: block` shrinks to its content, as an inline-block would | box-model.html: "overflow is clip on a failed img that isn't an inline box" (its 300px container); box.html: "a failed img with a width and height keeps them" (2) |
| `::fallback` matches the image itself in `querySelectorAll()` and `matches()` | parsing.html: "querySelectorAll() returns no element for ::fallback" (and, as a side effect of how the variant rewrites selectors, five of the guards) (6) |

A fifteenth variant, an image that is showing fallback while its image loads, couldn't be built on the model: Chromium
generates no `::before` for a loading image, so the variant draws nothing different, and its run matched the correct
model's.

In a browser, generation.html's "an img whose image is loading has no ::fallback until it fails" (measured in the task
that adds the image) and "an img with loading=lazy that hasn't been fetched has no ::fallback" target it.

The reftests can't be run against the model, which can't hide Chromium's icon.

Each compares with a reference drawn without `::fallback`, so the variants they target show as differences in the
screenshot:

- the browser's icon or alt text still drawn, or `content: none` drawing the default (replaces-default.html)
- `::fallback` before `::before`, or the `::before` rule's color on the fallback box (order.html)
- no clipping, or `object-fit`/`object-position` moving the content (sized-clip.html)
- an icon or border drawn for an empty `alt`, or no fallback for it at all (alt-empty.html)
- a `::fallback` drawn on an SVG `image`, a video, or an `object` (out-of-scope.html, whose last three lines were
  checked to match their reference in stock Chromium, so only `::fallback` can make them differ).

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **An empty `alt`.** HTML says an `img` with `alt=""` represents nothing, and its rendering rules treat a failed one
   as a replaced element with zero natural dimensions, not as one "rendered as its alternative text", which is how
   #when defines showing fallback. #content assumes it is showing fallback ("content: normal draws nothing … the
   element's own box still exists"). The tests follow #content.
2. **No `alt` attribute.** #accessibility says an image with no `alt` "still has no accessible text", which suggests it
   can be showing fallback, but HTML renders a failed `img` with no `alt` as a replaced element (with its dimensions)
   or an icon, not as alternative text. The tests check only that `::fallback` doesn't give it a name.
3. **"No source at all".** It isn't said whether an empty `src` (for which HTML fires `error`) is "no source", a
   failure, or both, nor whether `srcset` without `src` counts. The tests treat an empty `src` as no source; either
   reading makes it show fallback.
4. **What makes an inline box behave as inline-block.** #box names `width`, `height`, and `aspect-ratio`, so min- and
   max- sizes don't, and the tests assume so. The `width` and `height` attributes also map to `aspect-ratio: auto w /
   h`, which "isn't auto"; it is always set together with `width` and `height`, so it doesn't matter, but the spec could
   say that only the `<ratio>` part counts.
5. **`getComputedStyle()` for an element that isn't showing fallback.** CSSOM returns a computed style for a
   pseudo-element whether or not it generates a box, and the spec only says `::fallback` isn't generated.

   The existing subtest box.html "an img that loaded isn't showing fallback" asserts that a `::fallback` rule without
   `:broken` doesn't give a loaded image's `::fallback` its color, which assumes the pseudo-element doesn't exist for
   `getComputedStyle()` either.

   The spec could say what `getComputedStyle(img, '::fallback')` returns then.

   This also bears on #privacy, which says the pseudo-element's existence "isn't exposed except through the same
   layout": if `getComputedStyle()` answers differently for an image showing fallback (as that subtest assumes), it
   exposes whether `::fallback` exists, with images off too, without reading layout.
6. **The height of an inline failed image.** The height of an inline box is its font's, and the icon of `content:
   normal` sits in the line; none of this is specified, and the tests don't measure the height of an inline image.
7. **`image-rendering` "doesn't apply".** It is inherited, so the spec could say whether it reaches a `url()` image in
   `::fallback` content (it would, as for `::before`). Not tested.
8. **`overflow: clip` on "an element that is not an inline box".** A sized inline image computes to `display: inline`
   but is an inline-block box, and the tests take the box, so it gets `clip`. `overflow-clip-margin`, which HTML's
   style sheet sets to `content-box` for images, isn't mentioned; with it, padding would clip content too.
9. **An image button's box.** #box says an element showing fallback "isn't a replaced element", while HTML renders a
   failed image button as "a replaced element consisting of a button" with button-like decoration.

   The tests compare two buttons, so the decoration doesn't matter, but the spec could say which wins, and what
   `content: normal` is for an image button with no `alt` (a user agent string, in HTML).
10. **An image whose new request is loading after a failure.** When `src` changes on a failed image, HTML keeps the old
    request's state until the new one has data. Whether the element is still showing fallback, or is "loading", isn't
    said. Not tested; the plain loading state is (IF-10).
11. **A `content: url()` image that fails too.** #when covers a `content` image that loaded; if it fails, it isn't said
    whether the element is showing fallback (the Chromium patch has `:broken` match it). Not tested.
12. **Pseudo-classes after `::fallback`.** `img::fallback:hover` isn't mentioned (the Chromium patch accepts user-action
    pseudo-classes, as for `::file-selector-button`). Not tested.
13. **The role of a failed image.** #accessibility keeps the name, but not whether the role stays an image while
    `::fallback` replaces what is drawn. Not tested.
14. **Selection of the alt text** and **when `:broken` matches** are open issues (issue-select, issue-ua), and not
    tested.
