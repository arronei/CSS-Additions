# The `::tooltip` pseudo-element: requirements and tests

Every testable requirement in the [CSS Tooltip Pseudo-element
spec](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/), section by section, with the subtests that check
it.

It covers the explicit *must*s and the requirements the spec states as plain declaratives: the selector, which
tooltips it styles and when the pseudo-element exists, its content, box, placement and bounds, the cascade, the early
fetch of images, computed values, the tooltip properties, the delay and the effect, the user agent style sheet and the
system colors, forced colors, and the behavior a styled tooltip keeps.

Rows marked "Derived" follow from Selectors, CSSOM, CSS Cascade, or CSS Scoping rather than from a sentence of this
spec.

The non-normative sections (#interactions, #privacy, #security, #alternate-proposals, #integration) and the open
issues aren't requirements; where #privacy repeats a *must* of another section, the row of that section covers it.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (the accessibility tree, through testdriver.js, run by `tools/run-tests.mjs`)
- **manual** (a person, with [tooltip-manual.html](tooltip-manual.html), whose steps check by script that `::tooltip`
  parses and that the step's rule reaches its element, and disable Pass and Fail without it, or with the [native
  demo](../demo/))

**How it is measured.** The user agent shows a tooltip, and nothing about a displayed tooltip is visible to script:
not its box, its size, its position, or its events (#computed, #privacy).

So the automated tests read the style that `getComputedStyle(element, '::tooltip')` returns, which is the style the
tooltip would have if it were displayed (#computed), and what the page can see around it: its layout, the
accessibility tree, and the requests it makes (Resource Timing).

No test sends pointer input, so no tooltip is displayed while they run. Everything about a displayed tooltip (its
look, its delay and fade, where it goes, dismissing it, its events) is manual.

Summary: 78 requirements.

- **60 covered** (23 of them only by the manual page, and by eye in the native demo, because they need a displayed
  tooltip or user input: TP-5, TP-9, TP-11, TP-15, TP-18, TP-20, TP-23, TP-47, TP-49, TP-53, TP-54, TP-56, TP-57,
  TP-66 to TP-73, TP-75, TP-76)
- **9 partly** (TP-6, TP-8, TP-13, TP-16, TP-19, TP-21, TP-30, TP-38, TP-51, each saying which part is untested and
  why)
- **no gaps**
- **3 untestable** (TP-34, a resource still loading when a person sees the tooltip; TP-60, user-agent-defined
  maximums; TP-62, whether the platform supplies tooltip colors)
- **6 n/a** (TP-7, TP-35, TP-52, TP-74, TP-77, TP-78: scope statements, permissions, and non-normative text)

Before this work, the tests had 79 subtests in 2 files and no requirement list, and 31 of them passed in a browser
without the feature: 7 guards (malformed selectors) and 24 vacuous subtests (listed in the approval table below). The
manual page had no Pass or Fail and no preconditions.

Now there are 200 subtests in 8 automated files, and a manual page with 20 steps. In a stock browser 10 pass, all of
them no-regression guards listed in [baseline-passes.json](baseline-passes.json); `node tools/run-tests.mjs --baseline
tooltip-pseudo` exits 0.

Every other subtest fails in a stock browser at a positive assertion or a precondition, with no harness error or
timeout.

Subtest names are quoted exactly; file names drop the `tooltip-` prefix. "(guard)" marks a subtest in
baseline-passes.json.

Every subtest that asserts that something doesn't apply, isn't exposed, or doesn't change first proves, in the same
subtest, that `::tooltip` parses and that a `::tooltip` rule reaches the element's tooltip (a tooltip property in the
same rule applies: `assert_tooltip_rule_applies()` in [support/helpers.js](support/helpers.js), or the `color: rgb(9,
8, 7)` marker in computed-style.html and properties.html).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| TP-1 | [#pseudo](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#pseudo) | `::tooltip` is a pseudo-element.<br><br>It ends a compound selector, after a type, class, attribute, or pseudo-class selector, a combinator before it, or `::part()`.<br><br>Derived (Selectors): ASCII case-insensitive. A selector needn't mention `:hover`, and `[title]:hover::tooltip` is still valid. | parsing.html: "CSS.supports(selector(::tooltip))", "\"::tooltip\" should be a valid selector", "\"abbr[title]::tooltip\" …", "\".toolbar button::tooltip\" …", "\"::part(button)::tooltip\" …", "\"::TOOLTIP\" …", "\"[title]:hover::tooltip\" …", "\"svg rect::tooltip\" …", "\".toolbar ::tooltip\" …" | automated | covered |
| TP-2 | [#pseudo](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#pseudo) | Derived (Selectors): nothing follows `::tooltip`, it takes no arguments, it has no single-colon form, and it isn't a pseudo-element of another pseudo-element. | parsing.html: the 10 "… should be an invalid selector" subtests (guards) | automated | covered |
| TP-3 | [#pseudo](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#pseudo) | Derived (CSSOM, CSS Conditional): `@supports selector(::tooltip)` is true and a style rule keeps the selector and its declarations. | parsing.html: "@supports selector(::tooltip) applies in a style sheet", "a style rule keeps the ::tooltip selector and its declarations" | automated | covered |
| TP-4 | [#sources](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#sources), [#terms](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#terms) | It styles the tooltip for an HTML element's `title`; the originating element is the element with the attribute, even when the pointer is on a descendant. | manual.html step 1, step 9 (`.origin b::tooltip` doesn't style the tooltip of the `b` under the pointer); native demo "The element with the title is the originating element"; cascade.html: "the selector before ::tooltip chooses which tooltips a rule styles, and the cascade orders rules by specificity" (each element's own style) | manual + automated | covered (the display only by hand) |
| TP-5 | [#sources](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#sources) | It styles the tooltip for an SVG `title` child: the originating element is the parent of the first `title` child, and the text is its text content. | manual.html step 10; native demo "An SVG title is styled too"; cascade.html: "::tooltip alone styles the tooltips of every element" (an SVG `rect`) | manual | covered (manual only) |
| TP-6 | [#sources](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#sources) | It doesn't style other boxes: the user agent's own interface, form validation messages, a file input's text, a range input's readout. | manual.html step 11 (a validation message, and a file input's tooltip, aren't styled by a rule for their element); native demo "Not other boxes: a validation message and a file input aren’t styled" | manual | partly: the browser's own interface and a range readout aren't in a page a test can style |
| TP-7 | [#lifecycle](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#lifecycle) | The user agent decides when a tooltip shows; the spec adds no triggers and no pseudo-classes. | — | — | n/a: a statement of scope; the delay is TP-49 |
| TP-8 | [#lifecycle](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#lifecycle) | The pseudo-element exists only while a tooltip is displayed; its style is computed when it is shown. | no-box.html: "a ::tooltip rule doesn't change the layout or the scroll area of the page", "no element matches ::tooltip"; manual.html step 1 (it goes at once) | automated + manual | partly: when its style is computed, and what it costs, aren't observable |
| TP-9 | [#lifecycle](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#lifecycle) | Step 2: a title that is empty or only ASCII whitespace shows no tooltip. | manual.html step 4 (a title of spaces, and an empty title inside an element with a title); native demo "Line feeds, direction, and empty titles" (also an empty title inside an element with a title) | manual | covered (manual only) |
| TP-10 | [#lifecycle](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#lifecycle) | Steps 4 and 5: the box is generated with its style and the starting style of any `@starting-style` rule, and its transitions begin as it is shown. | manual.html steps 1 and 2; native demo "A styled tooltip fades in"; cascade.html: "@starting-style rules for ::tooltip don't change its computed style" (nested and top-level `@starting-style` give only the starting style) | manual + automated | covered |
| TP-11 | [#lifecycle](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#lifecycle) | When the tooltip stops, the box is removed at once, with no exit transition. | manual.html step 1; native demo "A styled tooltip fades in" | manual | covered (manual only) |
| TP-12 | [#content](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#content), [#excluded](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#excluded) | The box contains the tooltip text and nothing else; `content` doesn't apply, so an author can't replace, add to, or remove the text. | computed-style.html: "content is ignored on ::tooltip"; accessibility.html: both subtests (`content: "Free gift"` changes no name); manual.html step 3; native demo "Properties that don’t apply are ignored" | automated + testdriver + manual | covered |
| TP-13 | [#content](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#content) | The text is exposed to assistive technology only through the originating element, as its description, or as its name if it has none; the pseudo-element doesn't change the accessibility tree. | accessibility.html: "the title is still the accessible name of an element with no other, whatever ::tooltip declares", "an element's own name, and a name from content around it, don't include the tooltip" | testdriver | partly: testdriver.js reads the name and the role, not the accessible description |
| TP-14 | [#content](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#content), [#ua-sheet](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#ua-sheet) | A line feed in the text ends a line: the user agent sets `white-space: pre-line`. | computed-style.html: "the user agent style, with or without a title", "the user agent's fixed values replace the ones the originating element would pass on" (under a parent with `white-space: nowrap`), "white-space is ignored on ::tooltip"; manual.html step 4; native demo "Line feeds, direction, and empty titles" | automated + manual | covered |
| TP-15 | [#content](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#content) | The text takes the language and the directionality HTML defines for the `title` attribute. | manual.html step 4 (`lang=ar`, and `dir=auto` with an Arabic title on English content); native demo "Line feeds, direction, and empty titles" | manual | covered (manual only) |
| TP-16 | [#box](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#box) | The box is a block container that establishes an independent formatting context; its `display` and position are the user agent's. | computed-style.html: "the user agent style, with or without a title", "display is ignored on ::tooltip", "position is ignored on ::tooltip", "float is ignored on ::tooltip", "!important doesn't make a property apply"; properties.html: "contain is ignored on ::tooltip" | automated | partly: the independent formatting context needs a displayed box |
| TP-17 | [#box](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#box), [#excluded](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#excluded) | The user agent places the box near the pointer or the element; placement isn't exposed, and the page can't change it: `position`, the insets, the anchor positioning properties, and `margin` don't apply. | computed-style.html: "position …", "top …", "inset-inline-start …", "margin-top …", "position-anchor …", "position-area … is ignored on ::tooltip", "shorthands of tooltip properties apply, and others don't"; properties.html: "right …", "bottom …", "inset-block-start …", "margin-bottom …", "margin-inline-end …", "anchor-name …", "position-try-fallbacks …", "position-visibility … is ignored on ::tooltip"; no-box.html: "with no tooltip displayed, getComputedStyle gives the computed values of ::tooltip, not a size or a position"; manual.html steps 1 and 3 | automated + manual | covered |
| TP-18 | [#box](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#box) | The box is painted above all page content, including the top layer. | manual.html step 8; native demo "It is drawn above the top layer" | manual | covered (manual only) |
| TP-19 | [#box](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#box) | The box isn't part of the document and doesn't affect its layout or scroll area. | no-box.html: "a ::tooltip rule doesn't change the layout or the scroll area of the page", "no element matches ::tooltip" | automated | partly: checked with no tooltip displayed; while one is displayed, only by eye |
| TP-20 | [#bounds](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#bounds) | The box must not paint outside the tooltip area: it is moved back in, clipped, or made smaller. | manual.html step 7; native demo "It stays inside the window, and a frame’s inside the frame" | manual | covered (manual only) |
| TP-21 | [#bounds](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#bounds) | The used maximum inline size is the smaller of the computed `max-inline-size` and the user agent's maximum; `none` means the user agent's maximum. | computed-style.html: "max-inline-size applies to ::tooltip"; no-box.html: "with no tooltip displayed, …" (`50%` stays `50%`); manual.html step 7 | automated + manual | partly: the used size isn't exposed (#computed), so only the computed value, and by eye the window's edge |
| TP-22 | [#bounds](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#bounds), [#excluded](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#excluded) | The other size properties aren't tooltip properties, so a page can't set a minimum size. | computed-style.html: "width …", "max-height …", "min-inline-size … is ignored on ::tooltip"; properties.html: "height …", "inline-size …", "block-size …", "min-width …", "min-height …", "max-block-size …", "aspect-ratio …", "box-sizing … is ignored on ::tooltip", "in a vertical writing mode, max-height applies to ::tooltip and max-width doesn't" | automated | covered |
| TP-23 | [#bounds](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#bounds) | For an element in a nested browsing context, the tooltip area is that context's viewport. | manual.html step 7 (a frame); native demo "It stays inside the window, …" | manual | covered (manual only) |
| TP-24 | [#cascade](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#cascade) | The pseudo-element is a child of its originating element for inheritance, and inherits every inherited property from it. | computed-style.html: "::tooltip inherits from its originating element"; cascade.html: "::tooltip inherits from the originating element itself, not from its parent", "::tooltip inherits properties that aren't tooltip properties from its originating element too", "inherit on ::tooltip takes the originating element's value, also for properties that don't inherit", "the spec's example: a tooltip takes the font and the custom properties of the element it describes", "the tooltip's style follows changes to the originating element's class, attributes, and inherited style" | automated | covered |
| TP-25 | [#cascade](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#cascade), [#excluded](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#excluded) | Author and user declarations for `::tooltip` apply only for the tooltip properties; any other declaration is ignored, also with `!important`. | computed-style.html: the 22 "… is ignored on ::tooltip" subtests and "!important doesn't make a property apply"; properties.html: the 43 "… is ignored on ::tooltip" subtests; cascade.html: "inherit on ::tooltip …" (`margin-top` and `position`) | automated | covered (author origin; a test can't add a user style sheet) |
| TP-26 | [#cascade](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#cascade) | A shorthand sets only the longhands that are tooltip properties. | computed-style.html: "a shorthand sets only the longhands that are tooltip properties" (`all: unset`), "shorthands of tooltip properties apply, and others don't"; properties.html: "the shorthands of the core set apply to ::tooltip" | automated | covered |
| TP-27 | [#cascade](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#cascade), [#ua-sheet](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#ua-sheet) | The user-agent origin isn't limited: it sets `visibility`, `white-space`, and the other fixed values. | computed-style.html: "the user agent style, with or without a title", "the user agent's fixed values replace the ones the originating element would pass on" (`text-align`, `text-indent`, `white-space`, and `visibility` under a parent that sets other values, so a value that merely inherited would show) | automated | covered |
| TP-28 | [#cascade](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#cascade) | A selector in a shadow tree that ends in `::tooltip` styles the tooltips of elements in that tree, with the usual scoping rules. Derived (CSS Scoping): `:host::tooltip` styles the host's. | computed-style.html: "shadow trees and ::part()"; cascade.html: "a rule in a shadow tree styles only the tooltips of that tree, and :host::tooltip the host's" | automated | covered |
| TP-29 | [#cascade](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#cascade) | A rule in the outer tree reaches an element's tooltip through a part: `x-foo::part(button)::tooltip`. | computed-style.html: "shadow trees and ::part()"; parsing.html: "\"::part(button)::tooltip\" should be a valid selector" | automated | covered |
| TP-30 | [#images](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#images), [#privacy](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#privacy) | Displaying a tooltip must not start a fetch. | images.html: all four subtests (every resource is fetched with no tooltip displayed: the test sends no input); manual.html step 18 (no request in the Network panel as the tooltip appears); native demo "No request when a tooltip is displayed" | automated + manual | partly: that displaying makes no second request is only seen by hand |
| TP-31 | [#images](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#images) | Step 1: when an element with tooltip text is rendered and a `::tooltip` rule that could apply to it needs a fetch, the user agent computes the tooltip's style and starts the fetches: images, and fonts the text needs. | images.html: "an image that a ::tooltip rule names is fetched when the element is rendered", "a font that the tooltip's text needs is fetched when the element is rendered"; native demo "An image in a ::tooltip rule was fetched when the element was rendered" | automated | covered |
| TP-32 | [#images](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#images) | It does the same when the element's style changes so that another resource is needed. | images.html: "a new image is fetched when the element's style changes so that its tooltip needs it" | automated | covered |
| TP-33 | [#images](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#images) | Step 2: the fetch has the timing of the element's own `background-image`: it depends on the element being rendered and on its style, never on the pointer, on focus, or on a tooltip being displayed. | images.html: "an element that isn't rendered doesn't fetch its tooltip's image until it is" (with a precondition that a rendered element's is fetched), and the other three (no input) | automated | covered (Ambiguity 6) |
| TP-34 | [#images](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#images) | Step 3: a tooltip displayed before its resource has loaded is shown without it, and repainted when it loads. | — | — | untestable: needs a resource still loading at the moment a person sees the tooltip, and the request is made at page load |
| TP-35 | [#images](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#images) | A user agent needn't do step 1 when no rule needs a fetch; gradients and `data:` URLs need none. | — | — | n/a: a permission |
| TP-36 | [#computed](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#computed) | `getComputedStyle(element, '::tooltip')` returns the style the pseudo-element would have if the tooltip were displayed, for any element. | every subtest of computed-style.html, properties.html, cascade.html, and system-colors.html; computed-style.html: "the user agent style, with or without a title" (an element without a title); cascade.html: "the tooltip's style follows changes to the originating element's class, attributes, and inherited style" (the style is that of the element as it is now) | automated | covered |
| TP-37 | [#computed](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#computed) | When no tooltip is displayed, resolved values equal computed values. | no-box.html: "with no tooltip displayed, getComputedStyle gives the computed values of ::tooltip, not a size or a position" (`padding: 10% 5%`, `max-inline-size: 50%`, `border-top: 2px solid`, `width`, `height`, `top`, `left`) | automated | covered (Ambiguities 5 and 13) |
| TP-38 | [#computed](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#computed), [#privacy](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#privacy) | Nothing about the used size or the position of a tooltip is exposed to script. | no-box.html: "with no tooltip displayed, …" | automated | partly: checked with no tooltip displayed; a test can't display one |
| TP-39 | [#core-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#core-set) | Fonts and text: every CSS Fonts property and `font`, `line-height`, `text-transform`, `letter-spacing`, `word-spacing`, `direction`, `unicode-bidi`, `writing-mode`, `text-orientation`, `text-combine-upright` apply. | computed-style.html: the 13 "… applies to ::tooltip" subtests from `font-size` to `text-combine-upright`; properties.html: the 16 font longhand subtests ("font-stretch applies to ::tooltip" … "font-palette applies to ::tooltip"), "the shorthands of the core set apply to ::tooltip" (`font`) | automated | covered |
| TP-40 | [#core-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#core-set) | Box styling: `background` and its longhands, `color`, `box-shadow`, `text-shadow`, `border-radius`, `border` and its longhands, `padding` and its longhands, `opacity` apply. | computed-style.html: the 11 subtests from "background-color applies to ::tooltip" to "opacity applies to ::tooltip"; properties.html: the 18 subtests from "background-position-x …" to "padding-block-end applies to ::tooltip", "the shorthands of the core set apply to ::tooltip"; and, for "its longhands" meaning the shorthands' longhands only, properties.html: "border-collapse …", "border-spacing …", "background-blend-mode … is ignored on ::tooltip" | automated | covered |
| TP-41 | [#core-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#core-set) | Width: `max-inline-size`, and `max-width` or `max-height` when it is the property that `max-inline-size` maps to. | computed-style.html: "max-inline-size applies to ::tooltip", "max-height is ignored on ::tooltip"; properties.html: "max-width applies to ::tooltip in a horizontal writing mode, where it is max-inline-size", "in a vertical writing mode, max-height applies to ::tooltip and max-width doesn't", "the writing mode of ::tooltip itself decides whether max-width or max-height applies" | automated | covered (Ambiguity 3) |
| TP-42 | [#core-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#core-set) | Transitions: `transition` and its longhands. | computed-style.html: "transition-property …", "transition-duration …", "transition-delay applies to ::tooltip"; properties.html: "transition-timing-function …", "transition-behavior applies to ::tooltip", "the shorthands of the core set apply to ::tooltip" | automated | covered |
| TP-43 | [#core-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#core-set) | Transforms: `transform`, `transform-origin`, `rotate`, `scale`, `translate`. | computed-style.html: the 5 subtests from "transform applies to ::tooltip" to "scale applies to ::tooltip"; cascade.html: "inherit on ::tooltip …" (`translate`) | automated | covered |
| TP-44 | [#core-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#core-set) | Custom properties. | computed-style.html: "--tooltip-theme applies to ::tooltip", "::tooltip inherits from its originating element"; cascade.html: the spec's example | automated | covered |
| TP-45 | [#core-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#core-set) | Every user agent that supports `::tooltip` must support all of the core set. | TP-39 to TP-44 | automated | covered |
| TP-46 | [#extended-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#extended-set) | The extended set (`clip-path`, `filter`, `backdrop-filter`, `mix-blend-mode`, `border-image`, `outline`, `text-decoration`, `fill`, `stroke`, `animation`, `color-scheme`, with their longhands) is at risk: a user agent supports all of it or none of it. | computed-style.html: "the extended set applies entirely or not at all"; properties.html: "every longhand of the extended set applies, or none does", "the shorthands of the extended set apply with it, or not at all"; system-colors.html: "color-scheme on ::tooltip, where the extended set applies, chooses its system colors"; for "with their longhands" meaning the shorthands' longhands only, properties.html: "text-decoration-skip-ink …", "text-underline-offset … is ignored on ::tooltip"; manual.html step 16 passes as not applicable when no property of the extended set applies, and fails when `animation` doesn't but another does | automated | covered (Ambiguity 11) |
| TP-47 | [#extended-set](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#extended-set) | Properties that aren't tooltip properties are ignored in a keyframe, so an animation can't escape the list. | manual.html step 16 (needs the extended set; in a user agent that omits all of it, the step passes as not applicable); native demo "Keyframes can’t escape the list" | manual | covered (manual only: an animation runs only on a displayed tooltip) |
| TP-48 | [#excluded](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#excluded) | `content`, `position`, the insets, the anchor positioning properties, `margin`, `display`, `visibility`, `overflow`, `float`, the size properties other than `max-inline-size`, `pointer-events`, `user-select`, `forced-color-adjust`, and `cursor` don't apply, nor does any other property that isn't listed. | computed-style.html: the 22 "… is ignored on ::tooltip" subtests; properties.html: the 43 "… is ignored on ::tooltip" subtests | automated | covered |
| TP-49 | [#delay](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#delay) | The tooltip delay is the computed `interest-delay-start` of the originating element: `normal` is the platform's delay, a `<time>` is that time, zero is at once. | manual.html step 2, step 20 (a delay the element inherits: its precondition checks that `interest-delay-start` inherits, which it doesn't in Chromium 158; Ambiguity 12); native demo "The delay is the element’s interest-delay-start, and the fade comes after it", "The delay inherits" | manual | covered (manual only) |
| TP-50 | [#delay](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#delay), [#excluded](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#excluded) | Derived: the delay is the element's, so `interest-delay-start` and `interest-delay-end` on `::tooltip` are ignored. | properties.html: "interest-delay-start is ignored on ::tooltip", "interest-delay-end is ignored on ::tooltip" | automated | covered |
| TP-51 | [#delay](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#delay) | `interest-delay-end` on the element is how long the tooltip stays after the pointer leaves the element and the box; `normal` is long enough to make it hoverable, and a smaller `<time>` must not make it shorter than that. | manual.html step 6 (hoverable, with `normal`) | manual | partly: a small `interest-delay-end` isn't checked: what is "long enough" is user-agent-defined |
| TP-52 | [#delay](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#delay) | The delay applies to a pointer tooltip; a keyboard tooltip has none defined. | — | — | n/a: defines nothing for keyboard |
| TP-53 | [#delay](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#delay) | The pseudo-element doesn't exist during the delay; its transitions start when the delay has passed. | manual.html step 2 (the fade starts after three seconds) | manual | covered (manual only) |
| TP-54 | [#effect](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#effect) | A transition with a `@starting-style` value is the effect; it begins when the box is shown. | manual.html steps 1 and 2; native demo "A styled tooltip fades in" | manual | covered (manual only) |
| TP-55 | [#effect](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#effect), [#ua-sheet](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#ua-sheet) | The user agent style sheet sets no transition and no delay, so a tooltip appears at once when its delay has passed. | computed-style.html: "the user agent style, with or without a title"; manual.html step 2 ("Fast") | automated + manual | covered |
| TP-56 | [#effect](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#effect) | The pointer is over a tooltip only if its used `opacity` isn't zero; a transparent box doesn't stop the user reaching what is under it. | manual.html step 12; native demo "A transparent tooltip doesn’t take the pointer" | manual | covered (manual only) |
| TP-57 | [#effect](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#effect), [#privacy](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#privacy) | The user agent must not dispatch transition or animation events for `::tooltip`, and `getAnimations()` doesn't return its transitions and animations. | manual.html step 15 (the page logs any event with a `pseudoElement`; its precondition is the transition, so it applies without the extended set too, where only the fade runs); native demo "No transition or animation events" (gated the same way) | manual | covered (manual only: the events and the animations would come from a displayed tooltip; `getAnimations()` is checked only by the Chromium patch's own displayed-not-exposed.html) |
| TP-58 | [#ua-sheet](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#ua-sheet) | Fixed values an author can't set: `display: block`, `white-space: pre-line`, `text-align: start`, `text-indent: 0`, `visibility: visible`. | computed-style.html: "the user agent style, with or without a title", and "display …", "white-space …", "text-align …", "text-indent …", "visibility … is ignored on ::tooltip"; properties.html: "text-wrap-mode is ignored on ::tooltip"; computed-style.html: "the user agent's fixed values replace the ones the originating element would pass on" | automated | covered |
| TP-59 | [#ua-sheet](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#ua-sheet), [#system-colors](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#system-colors) | Settable defaults: `color: TooltipText`, `background: TooltipBackground`, `font-size: .8rem`, `padding: .25em .5em`, a `box-shadow`; a user agent can use other values for its platform. | system-colors.html: "the default colors of a tooltip are those of its originating element's color scheme" | automated | covered for the colors, which #system-colors relies on; the other values may differ by platform, so aren't checked (Ambiguity 1) |
| TP-60 | [#ua-sheet](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#ua-sheet), [#bounds](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#bounds) | `max-block-size` and the maximum inline size are user-agent-defined. | — | — | untestable: user-agent-defined, and the used size isn't exposed |
| TP-61 | [#system-colors](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#system-colors) | `TooltipText` and `TooltipBackground` are `<system-color>` keywords, valid wherever a color is. Derived (CSS Color): case-insensitive, serialized in lowercase. | parsing.html: the 7 "e.style[…] = … should set the property value" subtests, "TooltipText and TooltipBackground resolve to colors", "a style rule keeps the ::tooltip selector and its declarations" | automated | covered |
| TP-62 | [#system-colors](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#system-colors) | If the operating system doesn't supply one, `TooltipText` is `ButtonText` and `TooltipBackground` is `ButtonFace`. | — | — | untestable: a page can't tell whether the platform supplies tooltip colors |
| TP-63 | [#system-colors](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#system-colors) | They depend on the used `color-scheme` of the element they apply to. | system-colors.html: "TooltipText and TooltipBackground follow the used color-scheme" | automated | covered (Ambiguity 2) |
| TP-64 | [#system-colors](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#system-colors) | So a tooltip's default colors are those of the originating element's color scheme, whatever the operating system's; with the extended set, `color-scheme` on `::tooltip` chooses them. | system-colors.html: "the default colors of a tooltip are those of its originating element's color scheme", "color-scheme on ::tooltip, where the extended set applies, chooses its system colors"; manual.html step 5; native demo "Default colors follow the element’s color scheme" | automated + manual | covered |
| TP-65 | [#forced-colors](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#forced-colors), [#excluded](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#excluded) | In forced colors mode the box's colors are forced, `forced-color-adjust` doesn't apply, and `box-shadow` and `text-shadow` are `none`. | computed-style.html: "forced-color-adjust is ignored on ::tooltip"; manual.html step 17 (also for an element with `forced-color-adjust: none`); native demo "Forced colors apply, with no shadows" (both elements) | automated + manual | covered (forcing only by hand: the runner can't turn forced colors on; Ambiguity 7) |
| TP-66 | [#wcag](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#wcag) | A styled tooltip must be dismissible without moving the pointer or the focus, for example with Escape, and doesn't come back until the pointer or the focus leaves and returns. | manual.html step 6 item 1; native demo "Dismissible, hoverable, persistent, …" | manual | covered (manual only) |
| TP-67 | [#wcag](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#wcag) | It must be hoverable: it stays while the pointer moves from the element to the box, and goes when it leaves both. | manual.html step 6 item 2 | manual | covered (manual only) |
| TP-68 | [#wcag](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#wcag) | It must be persistent: it stays until the pointer leaves the element and the box, the focus moves, the user dismisses it, or the information in it is no longer valid, and doesn't disappear after a time. | manual.html step 6 items 3 and 7 (item 7: the title changes while the tooltip shows, and the old text stops showing); native demo "Dismissible, hoverable, persistent, and a press isn’t delivered" | manual | covered (manual only; Ambiguity 14) |
| TP-69 | [#wcag](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#wcag) | A user agent should do the same for every tooltip, styled or not. | manual.html step 13; native demo "Every tooltip should be persistent, styled or not (recommended)" | manual | covered (manual only; a *should*) |
| TP-70 | [#input](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#input) | The box isn't focusable, isn't in the tab order, and doesn't receive events. | manual.html step 6 items 4 and 5; native demo "Dismissible, hoverable, persistent, and a press isn’t delivered" (Tab and a press) | manual | covered (manual only) |
| TP-71 | [#input](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#input) | A press on it dismisses the tooltip and isn't delivered to the document or to anything under the box. | manual.html step 6 item 5 (the page logs presses and clicks); native demo "Dismissible, hoverable, persistent, and a press isn’t delivered" | manual | covered (manual only) |
| TP-72 | [#input](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#input) | Selecting the text is the user agent's choice; if the user can, selecting doesn't dismiss the tooltip. | manual.html step 6 item 6; native demo "Dismissible, hoverable, persistent, …" | manual | covered (manual only) |
| TP-73 | [#focus](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#focus) | A user agent should show a focusable element's tooltip when it gets keyboard focus, and hide it when focus goes. | manual.html step 14; native demo "Keyboard focus shows the tooltip (recommended)" | manual | covered (manual only; a *should*) |
| TP-74 | [#touch](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#touch) | A user agent needn't show a tooltip on a device that can't hover. | — | — | n/a: a permission |
| TP-75 | [#touch](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#touch) | When a user agent shows the text without hover in a box of its own near the element, `::tooltip` styles it; a tap outside dismisses it and isn't delivered; it stays until dismissed, a scroll, or a focus change. | manual.html step 19; native demo "Without hover (touch screens)" | manual | covered (manual only: needs a touch screen) |
| TP-76 | [#touch](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#touch) | Text shown in the user agent's own interface, such as a menu or a sheet, isn't a tooltip and isn't styled. | manual.html step 19; native demo "Without hover (touch screens)" | manual | covered (manual only) |
| TP-77 | [#privacy](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#privacy), [#security](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#security) | No `env()` value for the box; the other statements (spoofing, covering the page, clickjacking, lying, cost). | (the *must*s are TP-20, TP-30, TP-38, TP-57, TP-71) | — | n/a: non-normative statements about the design |
| TP-78 | [#interactions](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#interactions), [#integration](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#integration), [#alternate-proposals](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#alternate-proposals), [#open-issues](https://arronei.github.io/CSS-Additions/tooltip-pseudo/spec/#open-issues) | `popover=hint`, printing, suggested changes to other specifications, alternatives, open issues. | — | — | n/a: non-normative |

The manual page's 20 steps each check by script that `::tooltip` parses and that the step's `::tooltip` rule reaches
its element (and, for the delay steps, that `interest-delay-start` computes as the step says, which for step 20 means
that it inherits; for step 7, that the frame's rule applies), and disable Pass and Fail when they don't.

Step 16 also checks whether the extended set applies: if `animation` does, the step runs; if no property of the
extended set does (a user agent can omit all of it, #extended-set), the step passes at once as not applicable, with
its buttons disabled; if `animation` doesn't but another one does, it fails.

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no assertion was removed or loosened. New cases are in
new subtests and six new files (properties.html, cascade.html, no-box.html, system-colors.html, images.html,
accessibility.html), with [support/helpers.js](support/helpers.js) and [support/tip.svg](support/tip.svg).

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| computed-style.html: the 22 "<property> is ignored on ::tooltip" subtests (`content`, `position`, `top`, `inset-inline-start`, `margin-top`, `display`, `visibility`, `overflow-x`, `float`, `width`, `max-height`, `min-inline-size`, `pointer-events`, `user-select`, `forced-color-adjust`, `cursor`, `position-anchor`, `position-area`, `white-space`, `text-align`, `text-indent`, `z-index`) | Compared the property on `#subject::tooltip` with and without a rule that declares it. | The rule also declares `color: rgb(9, 8, 7)`, a tooltip property, both without the property (the "before" value) and with it. Each subtest first asserts that `::tooltip` parses and that the color applies, then the same comparison. | Vacuous on stock: in a browser without the feature, `getComputedStyle(element, '::tooltip')` returns empty strings both times, so all 22 passed. |
| computed-style.html: "the extended set applies entirely or not at all" | Counted the extended properties whose value a declaration changed, and accepted none or all. | First asserts that `::tooltip` parses and that `color`, a core property, applies; then the same. | Vacuous on stock: none applied, which the subtest accepts. |
| parsing.html: "TooltipText and TooltipBackground resolve to colors" | Set `color: TooltipText` and `background-color: TooltipBackground` on an element and checked that each computed value is an `rgb()`. | First asserts that the element's style keeps the keyword (it is valid), then the same; the declaration is removed afterwards. | Vacuous on stock: the invalid keyword is dropped and the computed value is the inherited color, an `rgb()`. |
| computed-style.html: every other subtest; parsing.html: "CSS.supports(selector(::tooltip))" | Assertions without messages, or with one-word messages. | The same assertions, with messages that say what the spec expects and cite the section. | Messages only. |
| File-level | — | computed-style.html has a helper for the marked rule; parsing.html has an `@supports selector(::tooltip)` rule and its probe element, for a new subtest. The existing subtests don't use them. | For the new subtests. |
| tooltip-manual.html (no subtests before) | Ten sections to read, with no Pass or Fail and no check that the feature was there. | 20 steps, each a subtest with Pass and Fail buttons and a script precondition.<br><br>The ten old sections are steps 1–7, 14, 15, and 17, with the same elements and rules, plus: the `#ignored` rule declares a color (its precondition), step 4 adds a `dir=auto` element with an Arabic title and an empty title inside a titled element, step 6 adds Tab, text selection, and a title that changes while its tooltip shows, the frame's rule adds `interest-delay-start: 0s`, and forced colors (step 17) has its own elements.<br><br>The old delay section's element that inherits its delay is step 20, with its own precondition. | The brief's template for manual pages. |

## Polyfill expected failures

[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new; it was written with
`--update-expectations` after every failure was triaged.

Before this work, 48 of 79 subtests failed with the polyfill and none was listed (the 31 that passed were the ones
that pass with no feature at all). Now 190 of 200 fail, all listed, and `--polyfill` exits 0.

The 10 that pass are the guards. The numbers are the polyfill's differences in
[polyfill/README.md](../polyfill/README.md#where-the-polyfill-differs-from-the-spec).

| Subtests | Label | Why |
| --- | --- | --- |
| parsing.html: the 19 that aren't guards. computed-style.html: all 64. properties.html: all 85. cascade.html: all 10. no-box.html: all 3. system-colors.html: all 3. accessibility.html: both (their precondition) | polyfill gap | `::tooltip` and the tooltip system colors aren't in CSSOM (difference 9): `getComputedStyle(element, '::tooltip')` returns an empty declaration, `CSS.supports()` and `@supports` don't know the selector or the colors, `querySelector()`, `matches()`, `insertRule()`, and `replaceSync()` reject the selector, and `el.style` drops `TooltipText`.<br><br>A script could wrap those APIs and compute the style, as the reference model below does. |
| images.html: all 4 | polyfill gap | Images and fonts are fetched when a tooltip is displayed (difference 7): the polyfill's box doesn't exist until then. A script could fetch them for the rendered elements that a rule's selector matches, as the reference model does. |

## Mutation check

The polyfill passes only the guards (above), so its broken copies would prove nothing. So the mutation check used a
**reference model**: a script, kept outside the repository, of the spec's script-visible behavior.

It maps `::tooltip` to `::before` (which, like `::tooltip`, inherits from its originating element) in the page's style
sheets, in shadow roots, and in `CSS.supports()`, `querySelector()` and its relatives, `matches()`, `closest()`,
`insertRule()`, `replaceSync()`, and `selectorText`; keeps only the tooltip properties in those rules, and expands
`all`; adds the user agent style sheet in a low layer; maps `TooltipText` and `TooltipBackground` to `ButtonText` and
`ButtonFace` in style text, `CSS.supports()`, and `el.style` (keeping the keyword for serialization); answers
`getComputedStyle(element, '::tooltip')` from the element's `::before`, with `max-width` or `max-height` ignored by
the tooltip's writing mode; and fetches the images and fonts a rule names for the rendered elements with a title that
it matches.

It names the tooltip properties as custom properties, every `font-*` property (all CSS Fonts properties are named so),
and the other properties and shorthands of #core-set and #extended-set with each shorthand's real longhands spelled
out, so `border-collapse`, `border-spacing`, `background-blend-mode`, `text-decoration-skip-ink`,
`text-underline-offset`, and `outline-offset` are not tooltip properties in it.

(An earlier version matched prefixes such as `border-*`, which let `border-collapse`, `background-blend-mode`, and
`text-decoration-skip-ink` through; it is now one of the mutants.)

For each run it was swapped in for `polyfill/tooltip.js`, which was then restored and checked with `cmp` against a
copy of the original (sha256 2118643f…).

The correct model passes 197 of 200 subtests.

Its 3 failures are limits of the model, not of the tests: computed-style.html "transform applies to ::tooltip"
(Chromium resolves `transform` of a pseudo-element with no box to `none`; Ambiguity 5), cascade.html "a rule in a
shadow tree styles only the tooltips of that tree, and :host::tooltip the host's" (the model's user agent rules are
author rules in the document, which beat `:host` rules from inside a shadow tree), and parsing.html "a style rule
keeps the ::tooltip selector and its declarations" (the model doesn't keep the `TooltipText` keyword in a rule's
declarations).

A mutant is caught when a subtest that the model passes fails with it. Each of these 15 was caught:

| Mutant (the tempting mistake) | Caught by (subtests the model passes and the mutant fails) |
| --- | --- |
| No property filter: every property applies to `::tooltip`, as to `::before` | 65: 59 of the 60 "… is ignored on ::tooltip" (not "max-height is ignored on ::tooltip", which the model handles with `max-width`), "!important doesn't make a property apply", both shorthand subtests of computed-style.html, cascade.html "inherit on ::tooltip …", and both accessibility.html subtests (`content` adds "Free gift" to the tree) |
| The fixed user agent values can be overridden (the filter lets `display`, `white-space`, `text-align`, `text-indent`, `visibility` through) | 8: "display …", "white-space …", "text-align …", "text-indent …", "visibility … is ignored on ::tooltip", "text-wrap-mode is ignored on ::tooltip", "!important doesn't make a property apply", "a shorthand sets only the longhands that are tooltip properties" |
| `all` is dropped as a whole, because it isn't a tooltip property | computed-style.html "a shorthand sets only the longhands that are tooltip properties" |
| Only the tooltip properties are inherited; other inherited properties start from their initial values | cascade.html "::tooltip inherits properties that aren't tooltip properties from its originating element too" |
| The user agent style keeps the old delay, `transition: visibility 0s 2s` | computed-style.html "the user agent style, with or without a title" |
| `max-width` and `max-height` never apply (only `max-inline-size`: the Chromium patch's known gap) | properties.html: the three `max-width`/`max-height` subtests |
| `getComputedStyle()` lays out a hidden box and returns used values | no-box.html "with no tooltip displayed, getComputedStyle gives the computed values of ::tooltip, not a size or a position" |
| Images and fonts are fetched when the tooltip is displayed (the polyfill's behavior) | images.html: all 4 |
| Only part of the extended set (no `animation`, `color-scheme`, `fill`, `stroke`, `mix-blend-mode`) | computed-style.html "the extended set applies entirely or not at all"; properties.html "every longhand of the extended set applies, or none does", "the shorthands of the extended set apply with it, or not at all" |
| `TooltipText` and `TooltipBackground` are fixed colors that ignore `color-scheme` | system-colors.html: all 3 |
| Document rules reach the tooltips of elements in shadow trees | computed-style.html "shadow trees and ::part()" |
| `@starting-style` rules in a `::tooltip` rule are applied as ordinary rules | cascade.html "@starting-style rules for ::tooltip don't change its computed style" |
| `::tooltip::before` is accepted, as if the tooltip had generated content of its own | parsing.html "\"::tooltip::before\" should be an invalid selector" (guard) |
| The user agent style doesn't reset `text-align`, `text-indent`, and `visibility`, so they inherit from the originating element | computed-style.html "the user agent's fixed values replace the ones the originating element would pass on" |
| The tooltip properties are matched by prefix (`border-*`, `background-*`, `text-decoration-*`), so properties that aren't longhands of those shorthands apply | properties.html "border-collapse …", "background-blend-mode …", "text-decoration-skip-ink … is ignored on ::tooltip" (`border-spacing` is two `-webkit-` longhands in Chromium, which no prefix matched, and `text-underline-offset` matches none: they guard other mistakes) |

An independent review added 21 more mutants of the model (no reset of the user agent's text values; a box in the
document; `!important` or CSS-wide keywords getting past the filter; logical sizes, insets, and margins getting
through; `max-width` as a plain alias, or chosen by the element's writing mode; no tooltip style without a `title`
attribute, or for SVG; fixed default colors, or the root's color scheme; an early fetch only once per element, without
fonts, for elements that aren't rendered, or for elements without a title; part of the font properties; no custom
properties; percentages resolved; no logical core properties; `color-scheme` that computes but isn't used; no
`::part()::tooltip`).

Rebuilt on the current model, 20 are caught. The one that isn't, fetching for an element a rule matches that has no
title, is Ambiguity 6. A model that leaves out the whole extended set, as #extended-set allows, passes all 197
subtests that the model passes, as it should.

The native demo was also loaded with the model and with each of these 35 mutants injected (through `page.route`, never
by the page): with the model, all 18 automated checks pass.

21 mutants fail at least one check, among them the text-reset mutant, which the user agent style check now catches
because it reads an element whose parent sets other values; the other 14 are caught only by the tests, which check far
more than the demo's 18 rows.

With the model that leaves out the extended set, all 18 pass, "No transition or animation events" stays open (it is
gated on the transition), and "Keyframes can’t escape the list" is disabled as not applicable.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **Which default values a user agent can change.** #ua-sheet says "A user agent can use different values to match
   its platform's tooltips", after a sheet split into values an author can't set and values an author can.

   The tests assume the first group (`display`, `white-space`, `text-align`, `text-indent`, `visibility`) is fixed,
   and that the default colors are `TooltipText` on `TooltipBackground`, which #system-colors relies on ("The default
   colors of a tooltip are then those of the originating element's color scheme"); they don't check `font-size`,
   `padding`, or `box-shadow`.
2. **Do the tooltip system colors have to differ between light and dark?** #system-colors says they depend on the used
   `color-scheme`, but a platform could supply one color for both. The tests assume they differ, as `ButtonText` and
   `ButtonFace`, the fallbacks, do.
3. **Whose writing mode decides between `max-width` and `max-height`.** #core-set says "when it is the property that maps
   to it". The tests use the writing mode of `::tooltip` itself (a tooltip property, so a rule can change it), not that
   of the originating element.
4. **"The style it would have if the tooltip were displayed"** with a transition: at the moment of display a transition
   from a `@starting-style` value would be at its start. The tests check `@starting-style` only without a transition,
   where the answer is unambiguous.
5. **Resolved values "as they do for an element with `display: none`".** Chromium resolves `transform` of such an
   element to `none`, while CSS Transforms serializes the computed value as a `matrix()`, which the existing subtest
   "transform applies to ::tooltip" expects. The tests keep the `matrix()`.
6. **The early fetch for elements that aren't rendered or have no title.** #images says the timing "depends on the
   element being rendered", which the tests read as "an element with `display: none` doesn't fetch"; whether an element
   with no tooltip text may fetch isn't said, and isn't tested.
7. **`forced-color-adjust` inherits.** An element with `forced-color-adjust: none` passes that value to its
   `::tooltip`, whose own declaration is ignored. #forced-colors says the property "doesn't apply", so the tooltip is
   still forced, but its computed value isn't said. The manual step checks the forcing; no test reads the value.
8. **Scoping.** "The usual scoping rules" don't say whether `::slotted(…)::tooltip` is valid. The tests check
   `:host::tooltip` (which styles the host's tooltip) and don't use `::slotted()`.
9. **What may follow `::tooltip`.** The spec defines no pseudo-element of it and no pseudo-class after it; the guards
   treat `::tooltip::before`, `::tooltip.x`, and `::tooltip[title]` as invalid, and the tests don't use `::tooltip:hover`.
10. **An empty title inside an element with a title.** Step 2 of #lifecycle covers an empty text, but which element is
    the originating element then isn't said; HTML says an empty `title` means no tooltip, which the manual step follows.
11. **The longhands of `outline` and `animation`.** `outline-offset` isn't a longhand of the `outline` shorthand, and
    `animation-timeline` and `animation-range` are reset-only sub-properties of `animation`. Whether they are in the
    extended set isn't said, and they aren't tested.

    The tests do read "and its longhands" as the shorthand's longhands only: `border-collapse`, `border-spacing`,
    `background-blend-mode`, `text-decoration-skip-ink`, and `text-underline-offset`, named like longhands but not
    longhands of `border`, `background`, or `text-decoration`, are checked as ignored.
12. **`interest-delay-start` inherits** in CSS UI 4 (the note in #delay relies on it), and Chromium 158 doesn't inherit
    it. Manual step 20 and the native demo's "The delay inherits" follow CSS UI 4: their precondition checks that the
    element inherits `0s`, so in Chromium 158 they fail before a person can answer.
13. **What the computed `width`, `height`, `top`, and `left` of `::tooltip` are.** #computed says resolved values
    equal computed values when no tooltip is displayed, and the sheet in #ua-sheet sets none of these, so they compute
    to `auto`, which no-box.html expects.

    But #ua-sheet also lets a user agent "use different values to match its platform's tooltips"; one that set, say,
    `width: max-content` in its sheet would fail without exposing a used size. The tests keep `auto`: a check for "not
    a length" would be no safer, since a user agent sheet could also set a length.
14. **"The information in it is no longer valid."** #wcag lists it as one of the ends of persistence, which reads as a
    permission to close, not a requirement. Manual step 6 item 7 expects that a tooltip whose title changes stops
    showing the old text (it closes, or shows the new one), which is how WCAG 2.1 SC 1.4.13 reads it.
