# Tooltip templates: requirements and tests

Every testable requirement in the [Tooltip templates
spec](https://arronei.github.io/CSS-Additions/tooltip-template/spec/), section by section, with the subtests that
check it.

It covers the explicit *must*s and the requirements the spec states as plain declaratives: the property, finding the
template, making the tree, the slot, encapsulation and `:host`, the box, inertness, the allowed elements and
attributes, fetching, accessibility, and hovering.

Rows marked "Derived" follow from CSS Scoping or CSSOM rather than from a sentence of this spec.

The non-normative sections (#intro, #authoring, #examples, #popover, #alternate-proposals, #privacy, #security, #integration), the open issues, and the questionnaire aren't requirements; where they repeat a requirement of another
section, that section's row covers it.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (the accessibility tree, through testdriver.js, run by `tools/run-tests.mjs`)
- **proxy** (an automated check of the tree as the user agent prepares it when an element is rendered, with no tooltip
  displayed, for a requirement about a displayed tree)
- **manual** (a person, with [tooltip-template-manual.html](tooltip-template-manual.html), whose steps check by script
  that `tooltip-template` is supported and that the step's template is used, or not used, as the step needs, and
  disable Pass and Fail otherwise, or with the [native demo](../demo/))

**How it is measured.** Script can't see a displayed tooltip or its tree: the tree isn't a shadow root, nothing
exposes it, and no test sends pointer input, so no tooltip is displayed while they run.

The automated tests read the style that `getComputedStyle(element, '::tooltip')` returns, which is the style the
tooltip would have if it were displayed (CSS-TOOLTIP #computed).

Whether the tooltip has a tooltip tree is read from the box's `white-space`: the user agent style sheet gives the box
`white-space: normal` when the tooltip has a tree and leaves `pre-line` when it doesn't (#slotting), and `white-space`
isn't a tooltip property, so no author rule changes it.

`assert_template_used()` and `assert_template_not_used()` in [support/helpers.js](support/helpers.js) read it. A
`:host` rule's declarations are read from the box's tooltip properties, and fetching from Resource Timing.

Everything about how a displayed tree looks and behaves (slots and fallback, the box's limits, focus, events,
hovering) is manual.

Summary: 72 requirements (TT-72 was added in review, and sits beside TT-65).

- **54 covered** (16 of them only by the manual page, and by eye in the native demo, because they need a displayed
  tooltip or user input: TT-19, TT-22, TT-24 to TT-26, TT-29, TT-42, TT-43, TT-45 to TT-50, TT-56, TT-67)
- **3 covered by a proxy** (TT-41, TT-52, TT-66: the automated subtests check the tree as prepared, with no tooltip
  displayed, and the displayed case is manual only)
- **3 partly** (TT-27, TT-55, TT-60, each saying which part is untested and why)
- **no gaps**
- **4 untestable** (TT-21, TT-23, TT-57, TT-65)
- **8 n/a** (TT-7, TT-58, TT-59, TT-62, TT-68 to TT-71: pointers, scope statements, summaries, and non-normative text)

Before this work, the tests had 25 subtests in 2 files and no requirement list. 9 of them passed in a browser without
the feature, all invalid values (sound guards, but not listed, so `--baseline` only warned). The manual page had no
Pass or Fail and no preconditions.

Now there are 108 subtests in 8 automated files, and a manual page with 19 steps. In a stock browser 19 pass, all of
them no-regression guards listed in [baseline-passes.json](baseline-passes.json); `node tools/run-tests.mjs --baseline
tooltip-template` exits 0.

Every other subtest fails in a stock browser at a positive assertion or a precondition, with no harness error or
timeout.

Subtest names are quoted exactly; file names drop the `tooltip-template-` prefix. "(guards)" marks subtests in
baseline-passes.json.

Every subtest that asserts that a template isn't used, or that something doesn't apply, isn't fetched, isn't
reachable, or doesn't change, also proves in the same subtest that the feature is there: the property is supported
(`assert_feature()`), a template is used (`white-space: normal`), or the template's image is fetched.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| TT-1 | [#property](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#property) | The value is `none` (any case) or an `<id-selector>`: a hash whose characters after `#` start an identifier, also `#none`, `#--x`, `#_x`, `#-x`, and escapes. The CSS-wide keywords are valid. | parsing.html: the 15 "e.style['tooltip-template'] = … should set the property value" subtests (`none`, `NONE`, `#bubble`, `#a-b_c`, `#\31 23`, `#Bubble`, `#none`, `#--bubble`, `#_bubble`, `#-bubble`, `inherit`, `initial`, `unset`, `revert`, `revert-layer`), "CSS.supports() knows the values of tooltip-template" | automated | covered |
| TT-2 | [#property](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#property) | Nothing else is valid: a bare identifier, `#`, a hash that isn't an identifier (`#123`, `#-`, `#-1`), a string, `url()`, two values, a list, a class, a compound selector, a function, a number. | parsing.html: the 19 "… should not set the property value" subtests (guards); "CSS.supports() knows the values of tooltip-template" | automated | covered |
| TT-3 | [#property](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#property) | Initial `none`; computed value as specified (the id keeps its case, an escape serializes canonically); a reference to a missing element still computes to it. | parsing.html: the 5 "Property tooltip-template value '…'" subtests, "tooltip-template on ::tooltip" | automated | covered |
| TT-4 | [#property](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#property) | Applies to `::tooltip`; not inherited: `::tooltip` doesn't take the element's value, a descendant's tooltip doesn't take it, `unset` is `none`, and `inherit` on `::tooltip` takes the originating element's value. | parsing.html: "tooltip-template on ::tooltip", "tooltip-template on ::tooltip cascades and inherits like a tooltip property" | automated | covered |
| TT-5 | [#property](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#property) | Animation type: discrete. | parsing.html: "tooltip-template animates discretely" | automated | covered |
| TT-6 | [#property](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#property) | It is a tooltip property, so it applies on `::tooltip` and takes part in the cascade there, `!important` included. | parsing.html: "tooltip-template on ::tooltip", "tooltip-template on ::tooltip cascades and inherits like a tooltip property" | automated | covered |
| TT-7 | [#property](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#property) | `none`: the tooltip is displayed as CSS-TOOLTIP describes. | white-space.html: "without tooltip-template, the box is pre-line"; resolving.html: "a template element found by its id is used, and none uses no template" | automated | n/a: a pointer to CSS-TOOLTIP, whose own tests cover the display; the rows here check that `none` makes no tree |
| TT-8 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | Steps 1 and 2: an id finds the element with that id, and a `template` with a tooltip slot is used. | resolving.html: "a template element found by its id is used, and none uses no template"; white-space.html: "with a template, the box is normal"; manual.html step 1; native demo "A template with a slot is used" | automated + manual | covered |
| TT-9 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | Step 2: if more than one element has the id, the first in tree order is used (even when it isn't a template). | resolving.html: "when two elements have the id, the first in tree order decides"; native demo "Of two elements with the id, the first decides" | automated | covered |
| TT-10 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | Step 2: a declaration in a document style sheet searches the document only, not its shadow trees, also when its rule reaches into a component through `::part()`. | white-space.html: "a document rule doesn't find a template in a shadow tree, so the box is pre-line"; resolving.html: "a document rule that reaches into a component through ::part() uses the document's templates" | automated | covered |
| TT-11 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | Step 2: a declaration in a shadow tree's style sheet searches that shadow root, not its host's tree; `:host::tooltip` finds the shadow tree's template. | resolving.html: "a rule in a shadow tree finds a template in that shadow tree", "a rule in a shadow tree doesn't find a template in the document", ":host::tooltip in a shadow tree finds the shadow tree's template for the host's tooltip"; manual.html step 14 (the spec's example); native demo "A component's rule finds the component's own template" | automated + manual | covered |
| TT-12 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | Step 2: the tree-scoped reference keeps the root of its declaration as it is inherited. | resolving.html: "the reference keeps the tree of its declaration as it is inherited" | automated | covered |
| TT-13 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | Step 3: no element with the id, or one that isn't an HTML `template` (a `div` with a slot, an SVG-namespace `template`), means no tooltip template. | white-space.html: "with an id that no element has, there is no tree, and the box is pre-line", "with the id of an element that isn't a template, the box is pre-line"; resolving.html: "only an HTML template element is a tooltip template"; manual.html step 2; native demo "A missing id, an element that isn't a template, …" | automated + manual | covered |
| TT-14 | [#terms](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#terms), [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | Step 4 and the tooltip slot's definition: the tooltip slot is the first `slot` in tree order with no `name` or an empty one, wherever it is in the tree; a tree with none isn't used. | slot.html: "a template with no tooltip slot isn't used: a named slot doesn't count, and an empty name does", "the tooltip slot can be anywhere in the tree, after a named slot, and inside any element a template can contain", "only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template"; white-space.html: "a template that has no slot isn't used, so there is no tree, and the box is pre-line"; manual.html step 4 | automated + manual | covered |
| TT-15 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving), [#slot-required](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#slot-required) | Step 4: a template whose tooltip slot, or an ancestor of it in the tree, has computed `display: none` or a `visibility` other than `visible` isn't used; nothing else refuses it (`display: contents`, `opacity: 0`, `display: block`). | slot.html: "a template that hides its slot isn't used", "a template that hides an ancestor of its slot isn't used", "only display: none and a visibility other than visible refuse a template", "only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template"; manual.html step 5; native demo "A template that hides its slot, or puts it in a button, isn't used" | automated + manual | covered |
| TT-16 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | Step 4 judges the tree that #instantiating would make: a slot inside an element that isn't a tooltip tree element is removed with it; removing other elements doesn't refuse the template. | slot.html: "a slot inside an element that a template can't contain is removed with it", "removing elements a template can't contain doesn't refuse a template whose slot is elsewhere" | automated | covered |
| TT-17 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving), [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | Step 4's computed styles are the tree's: its own style sheets, `style` attributes, HTML's user agent style, media queries, and inherited custom properties decide; the page's sheets, `::tooltip` and `:host` rules for properties that aren't tooltip properties, and a hidden originating element don't. | slot.html: "a template that hides its slot isn't used" (a style attribute), "a template that hides an ancestor of its slot isn't used" (the `hidden` attribute), "custom properties inherit into the tree from the tooltip box and the originating element", "a hidden originating element, a ::tooltip rule, or a :host rule can't hide the slot", "media queries in the tree's style sheets are evaluated against the document" | automated | covered |
| TT-18 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | The template is resolved when a tooltip is about to be displayed: adding, renaming, removing it, changing its contents or its slot's name are followed. | resolving.html: "the template is looked up each time: adding, renaming, changing, and removing it are followed"; white-space.html: "removing the template makes the box pre-line again" | automated | covered (through the computed style, the style a tooltip displayed now would have) |
| TT-19 | [#resolving](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resolving) | With no tooltip template the tooltip is the ordinary one, with the page's other `::tooltip` rules applied, not hidden or empty. | manual.html steps 2, 4, 5; native demo "A missing template gives the ordinary tooltip", "A template with no slot isn't used" | manual | covered (manual only; the automated rows above check that there's no tree) |
| TT-20 | [#instantiating](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#instantiating) | Steps 1 and 2: the tree is a deep clone of the template contents, not of the template element's children. | resolving.html: "the tree is made from the template contents, not from the template element's children" | automated | covered |
| TT-21 | [#instantiating](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#instantiating) | Step 2: the clone's node document is the originating element's, and its nodes aren't connected to the document. | — (that the tree isn't reachable is TT-41) | — | untestable: script can't obtain a node of the tree to ask |
| TT-22 | [#instantiating](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#instantiating) | The tree is made again for each display: a change to the template while a tooltip is displayed doesn't change it, and the next display shows the change. | manual.html step 18; native demo "A change to the template applies from the next display" | manual | covered (manual only) |
| TT-23 | [#instantiating](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#instantiating) | A user agent can keep the parsed template if no one can tell, and can refuse a very large template, with a limit it sets. | — | — | untestable: unobservable by definition, and the limit is the user agent's |
| TT-24 | [#slotting](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#slotting) | The text is rendered in the place of the tooltip slot, in a box that inherits from it; an author styles it through the slot (`display: contents` by default) or its ancestors. | manual.html steps 1 (bold from the slot, a block), 8 (green and bold from the slot); native demo "A template" | manual | covered (manual only) |
| TT-25 | [#slotting](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#slotting) | A named slot, and every unnamed slot after the first, shows its fallback content. | manual.html step 8 | manual | covered (manual only; which slot is the tooltip slot is TT-14) |
| TT-26 | [#slotting](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#slotting) | The text is a run of text, not an element: `::slotted()` doesn't select it. | manual.html step 8 | manual | covered (manual only) |
| TT-27 | [#slotting](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#slotting), [#integration](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#integration) | With a tree, the user agent style sheet gives the box `white-space: normal` and the tooltip slot `pre-line`: a line feed in the title ends a line, the template's line breaks and indentation collapse, and `white-space` on the slot changes how the text is laid out. | white-space.html: all 8; manual.html step 12; native demo "Line feeds end lines, and the template's markup doesn't" | automated + manual | partly: the box's value is automated; the slot's `pre-line` and the collapsed markup are only by hand, because the slot's style can't be read |
| TT-28 | [#slotting](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#slotting), [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | `white-space` isn't a tooltip property, so neither a page rule nor a `:host` rule changes the box's `normal`. | white-space.html: "white-space isn't a tooltip property, so an author's value doesn't apply to the box"; host.html: ":host declarations apply to the box only for the tooltip properties" | automated | covered |
| TT-29 | [#slot-required](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#slot-required) | The check is made while the tooltip is displayed too: if a style in the tree later hides the slot (at the end of an animation), the tooltip is displayed without the template from then on. | manual.html step 5 (the fading slot); native demo "A template that hides its slot isn't used, also when it hides it later" | manual | covered (manual only) |
| TT-30 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | The tree's style sheets are its own: their rules match only elements in the tree, not the page's, and aren't in `document.styleSheets`. | host.html: "the tree's style sheets don't match the page's elements"; inert.html: "the tree can't be reached through the document"; slot.html: every subtest where the tree's own rule hides the slot | automated | covered |
| TT-31 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | A `link` element in the tree and an `@import` in its style sheets are ignored: not fetched, not applied. | resources.html: "a link element and @import in a template aren't fetched and don't apply"; manual.html step 6; native demo "Its link and @import aren't fetched, …" | automated + manual | covered |
| TT-32 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | The page's style sheets, and those of the document's shadow trees, don't match the tree's elements, and the elements have no parts for `::part()`. | slot.html: "the page's style sheets don't reach the tree", "the style sheets of the document's shadow trees and ::part() don't reach the tree"; manual.html step 1; native demo "The page's rule that hides every slot doesn't reach the template" | automated + manual | covered |
| TT-33 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | Inheritance goes in: the tree inherits from the box, which inherits from the originating element: the font, the color, and every custom property, also one set on `::tooltip` or inherited by the element from its parent. | slot.html: "custom properties inherit into the tree from the tooltip box and the originating element"; host.html: "the box still inherits from the originating element"; manual.html steps 3, 13; native demo "A custom property of the element inherits into the tree" | automated + manual | covered (the font and the color of the tree's text by hand) |
| TT-34 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | Media queries in the tree's style sheets are evaluated against the originating element's document. | slot.html: "media queries in the tree's style sheets are evaluated against the document" | automated | covered |
| TT-35 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | A container query in the tree can't look out of the tree. | slot.html: "container queries in the tree's style sheets can't look out of the tree" | automated | covered |
| TT-36 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | `:host` matches the tooltip host: a rule in the tree with `:host` as its subject styles the box (custom properties too), only when the template is used. | host.html: "a :host rule in the template styles the tooltip box", ":host rules apply only when the template is used"; manual.html step 11; native demo "A :host rule styles the box, for tooltip properties only" | automated + manual | covered |
| TT-37 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | A `:host` rule is limited to the tooltip properties. | host.html: ":host declarations apply to the box only for the tooltip properties"; slot.html: "a hidden originating element, a ::tooltip rule, or a :host rule can't hide the slot" | automated | covered |
| TT-38 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | A normal `::tooltip` declaration in the page beats a normal `:host` declaration of the same property. | host.html: "a normal ::tooltip declaration in the page beats a normal :host declaration"; manual.html step 11; native demo "The page's ::tooltip rule beats the template's :host rule" | automated + manual | covered |
| TT-39 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | Derived (CSS Cascade, as a shadow host's `:host` rule): a `:host !important` declaration beats the page's normal and `!important` declarations. | host.html: ":host !important declarations take part in the cascade as a shadow host's do" | automated | covered (Ambiguity 9) |
| TT-40 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | Derived (CSS Scoping): rules of the tree without `:host` as their subject don't style the box. | host.html: "rules of the tree that don't have :host as their subject don't style the box" | automated | covered |
| TT-41 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation), [#privacy](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#privacy) | The tree can't be reached by script: it isn't a shadow root, no property exposes it, and `getComputedStyle()`, `elementFromPoint()`, `getAnimations()`, and `querySelector()` don't see its nodes. | inert.html: "the tree can't be reached through the document" (`querySelectorAll()`, `getElementById()`, `shadowRoot`, `document.styleSheets`), "getAnimations() doesn't see the tree's animations"; manual.html step 19 | proxy + manual | proxy (the tree as prepared, not as displayed): no tooltip is displayed while the subtests run, so they show that nothing of a template in use is exposed, not that a displayed tree is hidden.<br><br>The displayed case is manual only: in step 19 the page's script looks for a displayed tree's nodes and its animation with `querySelector()`, `getElementById()`, `shadowRoot`, `getAnimations()`, and `elementsFromPoint()` around the element, and logs what it finds |
| TT-42 | [#encapsulation](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#encapsulation) | The tree gets no hover state: a `:hover` rule in it has no effect. | manual.html step 17; native demo "No hover state in the tree" | manual | covered (manual only) |
| TT-43 | [#box](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#box) | The box is sized, placed, clipped, delayed, and transitioned as CSS-TOOLTIP says; the tree is laid out inside it as the children of a block container. | manual.html steps 1, 10; native demo "A template" | manual | covered (manual only) |
| TT-44 | [#box](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#box) | A template doesn't change any default of the box: the default background, padding, and shadow stay. | host.html: "a template doesn't change the default style of the tooltip box"; manual.html step 1 (the page removes them); native demo "A template doesn't change the box's defaults" | automated + manual | covered |
| TT-45 | [#box](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#box) | The box is the containing block of everything positioned in the tree, `position: fixed` included; an absolutely positioned arrow is placed relative to its nearest positioned ancestor in the tree, or the box. | manual.html steps 9, 10; native demo "An arrow outside the box …", "The box's limits …" | manual | covered (manual only) |
| TT-46 | [#box](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#box) | Nothing in the tree paints outside the tooltip area; a part can extend past the box's edge. | manual.html steps 9, 10 | manual | covered (manual only) |
| TT-47 | [#box](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#box) | The tree's size doesn't change the box's limit; the tree is clipped to it. | manual.html step 10 (a 2000-pixel bar) | manual | covered (manual only) |
| TT-48 | [#box](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#box) | The tree doesn't scroll; `overflow` that would scroll clips. | manual.html step 10 | manual | covered (manual only) |
| TT-49 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules) | No node of the tree is focusable or in the tab order. | manual.html step 6 (Tab, and a span with `tabindex` and `contenteditable`); native demo "Inert: …" | manual | covered (manual only) |
| TT-50 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules) | No node receives events, the pointer's included; a press on the tree dismisses the tooltip and isn't delivered. | manual.html step 6 (a click logs nothing and closes the tooltip); native demo "Inert: …" | manual | covered (manual only) |
| TT-51 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules), [#allowed](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#allowed) | Event handler content attributes have no effect. | resources.html: "event handler attributes in a template have no effect" (`onload`, `onerror`); manual.html step 6 (`onclick`); native demo "…, its script and onload don't run, …" | automated + manual | covered |
| TT-52 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules) | A `script` element in the tree isn't run and isn't rendered. | inert.html: "a script element in a template isn't run"; resources.html: "elements a template can't contain fetch nothing" (a `script` with a `src`, made with the DOM so that it could run, isn't fetched); manual.html step 6; native demo "…, its script … don't run, …" | proxy + manual | proxy (the tree as prepared, not as displayed): the subtests show that the script isn't fetched or run when the template's resources are fetched for a rendered element. That it isn't run and isn't rendered when a tooltip is displayed is manual only (step 6) |
| TT-53 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules), [#allowed](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#allowed) | Custom elements aren't upgraded and are unknown elements, so they are removed with their descendants. | inert.html: "a custom element in a template isn't upgraded, and is removed with its descendants"; native demo "…, and its custom element isn't upgraded" | automated | covered |
| TT-54 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules), [#allowed](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#allowed) | An element that isn't a tooltip tree element (one that runs, embeds, navigates, or takes input, an unknown element, one in another namespace, SVG `foreignObject`) is removed with its descendants and isn't rendered. | slot.html: "a slot inside an element that a template can't contain is removed with it" (14 kinds; the nested `template` holds its slot as a child and is given `display: block`, so only its removal counts), "an HTML element that isn't on the list is removed, with the slot in it" (35 elements that don't run, embed, navigate, or take input, such as `article`, `nav`, `ins`, `fieldset`, and HTML's `title`), "an HTML element with the name of a listed SVG element is removed, with the slot in it" (13), "an element in another namespace with the name of a listed HTML element is removed, with the slot in it" (8), "removing elements a template can't contain doesn't refuse a template whose slot is elsewhere"; resources.html: "elements a template can't contain fetch nothing" (also an `img` inside a `section` and inside a `button`: descendants go with the element); manual.html steps 6, 7 | automated + manual | covered |
| TT-55 | [#allowed](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#allowed) | The tooltip tree elements are rendered: the HTML text and grouping elements, `slot`, `style`, `img`, `picture`, `source` in `picture`, and the SVG elements of the list. | slot.html: "a slot inside each HTML element of the list is the tooltip slot" (52 elements), "the tooltip slot can be anywhere in the tree, …"; resources.html: "srcset on img and on a picture's source is fetched …"; manual.html steps 6, 7, 16 (`img`, and `svg`, `defs`, `rect`, `use`) | automated + manual | partly: the void elements and `rp` can't hold a slot (`rp` is `display: none` in HTML), and most SVG elements aren't checked one by one: a slot in SVG isn't rendered, so the `white-space` measure can't see them |
| TT-56 | [#allowed](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#allowed) | `a` is rendered as a plain element and isn't a link; a `use` renders when its reference is a fragment in the same tree. | slot.html: "the tooltip slot can be anywhere in the tree, …" (inside `a`); manual.html steps 6 ("a link" isn't styled or working as one), 7 (a `use` of a rectangle in the template) | manual | covered (manual only; that `a` is kept is automated) |
| TT-57 | [#allowed](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#allowed) | A `source` outside a `picture` isn't a tooltip tree element. | — | — | untestable: such a `source` fetches nothing and renders nothing either way |
| TT-58 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules) | Elements added to HTML or SVG later aren't on the list until it says so. | — (an unknown element is in TT-54) | — | n/a: a statement about the future of the list |
| TT-59 | [#inert](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert) | The tree is presentation, and treated as such. | — | — | n/a: the rules are the rows TT-49 to TT-66 and TT-72 |
| TT-60 | [#allowed](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#allowed) | `tabindex`, `contenteditable`, `autofocus`, `popover`, and `draggable` have no effect. | slot.html: "the popover attribute has no effect, so it doesn't hide a slot"; manual.html step 6 (`tabindex`, `contenteditable`) | automated + manual | partly: `autofocus` and `draggable` need a displayed tooltip, and nothing in the tree can be focused or dragged anyway (TT-49, TT-50) |
| TT-61 | [#allowed](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#allowed) | An attribute whose value is a URL has no effect, except `src` and `srcset` on `img` and `source` and a same-tree fragment reference on an SVG element. | resources.html: "URL attributes in a template have no effect, except src and srcset" (`background` on `td` and `table`, an external `use`, `feImage` in a filter that the tree uses; a fetch is recognized whatever fragment its URL has), "srcset on img and on a picture's source is fetched …"; manual.html steps 6, 7 | automated + manual | covered |
| TT-62 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules) | Images are allowed: `img`, `picture`, and `svg` render, and their resources are fetched early. | — (the rows TT-55, TT-63, TT-64) | — | n/a: a summary of TT-55 and #resources |
| TT-63 | [#resources](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resources) | Displaying a tooltip must not start a fetch.<br><br>A template's images, the images its style sheets name, and the fonts its text needs are fetched when an element that has tooltip text is rendered and its `tooltip-template` resolves to the template, whether or not a tooltip is displayed. | resources.html: "an img in a template is fetched when an element that uses the template is rendered", "srcset on img and on a picture's source is fetched …", "an image named by the template's style sheet is fetched …", "a font that the template's text needs is fetched …"; manual.html step 16 (no request on display); native demo "A template's image was fetched when the element was rendered, …", "No request when a tooltip is displayed" | automated + manual | covered |
| TT-64 | [#resources](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resources) | Nothing is fetched for an element that isn't rendered (until it is), whether it or an ancestor has `display: none`, for one that has no tooltip text or uses no template, or for a template that resolves to no tooltip template. | resources.html: "an element that isn't rendered doesn't fetch its template's image until it is", "an element inside a display: none ancestor isn't rendered, and doesn't fetch its template's image until it is", "a template's images are fetched only for a rendered element with tooltip text that uses it", "a template that isn't a tooltip template fetches nothing"; native demo "A template that no tooltip uses fetches nothing" (unchanged) | automated | covered (Ambiguity 2) |
| TT-65 | [#resources](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resources) | At most once for each template while it doesn't change; a tooltip displayed before a resource loads is shown without it and repainted. | — | — | untestable: the memory cache hides a second request, and the repaint is a moment no person or script can time |
| TT-72 | [#resources](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#resources), [#instantiating](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#instantiating) | "At most once … while the template doesn't change": a change to the template is followed.<br><br>A resource that the template gains after its first fetch is fetched too, with no tooltip displayed, because the next tooltip shows the change and displaying it must not start a fetch. | resources.html: "an image added to a template after its resources were fetched is fetched too, with no tooltip displayed" | automated | covered (Ambiguity 12) |
| TT-66 | [#inert-rules](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#inert-rules) | The accessibility tree is unchanged: the tree isn't exposed; the title is still the description (or the name, with no other); `alt`, `aria-label`, and `role` in the tree have no effect. | accessibility.html: both subtests; manual.html step 15 | proxy (testdriver) + manual | proxy (the tree as prepared, not as displayed): testdriver.js reads the name and the role with no tooltip displayed, and can't read the description.<br><br>The accessibility tree while a tooltip is displayed, and the description, are manual only (step 15, with a screen reader) |
| TT-67 | [#wcag](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#wcag) | The pointer is over the tooltip when it is over any visible part of the box or the tree, an arrow outside the box included. | manual.html step 9; native demo "An arrow outside the box, which keeps the tooltip open" | manual | covered (manual only) |
| TT-68 | [#intro](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#intro), [#examples](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#examples), [#authoring](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#authoring) | Non-normative. A template can add words of its own (#slot-required says so too). | manual.html steps 13, 14 (the examples "Data from the element" and "A component with its own template"); resolving.html and slot.html (the shadow and custom-property examples) | manual | n/a: examples and advice |
| TT-69 | [#privacy](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#privacy), [#security](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#security) | Non-normative; restates TT-3, TT-41, TT-54, TT-63, and #slot-required. "Style sheets in the tree are subject to the page's Content Security Policy" is said only here. | — | — | n/a: non-normative (Ambiguity 10) |
| TT-70 | [#popover](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#popover), [#alternate-proposals](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#alternate-proposals) | Non-normative. | — | — | n/a |
| TT-71 | [#integration](https://arronei.github.io/CSS-Additions/tooltip-template/spec/#integration) | Non-normative; restates TT-6 and TT-27. | — | — | n/a |

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no assertion was removed or loosened. New cases are in
new subtests and six new files (resolving.html, slot.html, host.html, resources.html, inert.html, accessibility.html),
with [support/helpers.js](support/helpers.js), [support/tip.svg](support/tip.svg), and
[support/hide-slot.css](support/hide-slot.css).

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| white-space.html: all 8 subtests; parsing.html: "tooltip-template on ::tooltip" | Assertions without messages, or with short ones ("with a template", "initial value", "on ::tooltip"). | The same assertions, with messages that say what the spec expects and cite the section. | Messages only. |
| parsing.html, file-level | — | Loads support/helpers.js, for the new subtests' fixtures and `assert_feature()`. The existing subtests don't use it. | For the new subtests. |
| tooltip-template-manual.html (no subtests before) | Nine sections to read, with no Pass or Fail and no check that the feature was there. | 19 steps, each a subtest with Pass and Fail buttons and a script precondition (the property is supported, and the step's template is used, or isn't, as the step needs).<br><br>The nine old sections are steps 1–4, 6, 9, 11, 12, and 18, with the same elements and templates, plus: every element has `interest-delay-start: 0s`; step 2's `#a-div` has a slot and is `hidden`, so that only "isn't a template" can refuse it; step 6 adds a `tabindex`/`contenteditable` span, Tab, and its log is in the step; steps 5, 7, 8, 10, 13–17, and 19 are new. | The brief's template for manual pages. |
| tooltip-template-manual.html, cosmetic edits to the old sections' templates and script | The arrow of `#arrow-template` was `top: -10px` with `border: 6px`. `.tip` in `#labelled` set no `color`. `log(text)` wrote to one `<pre id="log">` at the end of the page. | The arrow is `top: -18px` with `border: 9px`, big enough to rest the pointer on. `.tip` has `color: black`, so the text is readable on its pale background in a dark color scheme.<br><br>`log(id, text)` takes the id of the log to write to: the old log is inside step 6, as `<pre id="inert-log">` (testharness.js, which the page now loads, writes its results into an element with the id `log`), and step 19 has its own.<br><br>The click listener logs the same clicks as before (any outside a live element or a button). | Cosmetic. No expectation changes. |
| tooltip-template-manual.html step 4, "No slot" | Said the tooltip shows "Only this text" and "named fallback", and not "The title". | Says the template isn't used: the tooltip is the plain one and says "The title", and shows neither "Only this text" nor "named fallback".<br><br>The old sentence "A screen reader still reads "The title" as the description of the box" is gone from this step: step 15 checks the description, with a template that is used. | **Behavior change.** The old text was wrong per the spec: a template with no tooltip slot isn't a tooltip template (#resolving step 4, #slot-required). |

The four white-space.html subtests that expect `pre-line` ("a template that has no slot isn't used, …", "with an id
that no element has, …", "with the id of an element that isn't a template, …", "a document rule doesn't find a
template in a shadow tree, …") would pass in a browser that had `::tooltip` but not `tooltip-template`.

They aren't vacuous in a stock browser, where `getComputedStyle()` returns an empty value, so they were left
unchanged; the new subtests that expect a template not to be used assert the feature first.

## Polyfill expected failures

[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new; it was written with
`--update-expectations` after every failure was triaged.

Before this work, 16 of 25 subtests failed with the polyfill and none was listed (the 9 that passed are the
invalid-value guards). Now 89 of 108 fail, all listed, and `--polyfill` exits 0. The 19 that pass are the guards.

The numbers are the polyfill's differences in [polyfill/README.md](../polyfill/README.md).

| Subtests | Label | Why |
| --- | --- | --- |
| 81 subtests. parsing.html: the 24 that aren't guards. white-space.html: all 8. resolving.html: all 10. slot.html: all 19. host.html: all 9. inert.html: all 4. accessibility.html: both (their precondition). resources.html: 5 of 13 ("an img in a template is fetched …", "srcset on img and on a picture's source is fetched …", "an image named by the template's style sheet is fetched …", "a font that the template's text needs is fetched …", "an image added to a template after its resources were fetched is fetched too, …", which fail first at their `assert_feature()` precondition) | polyfill gap | `tooltip-template` isn't in CSSOM (difference 7): `CSS.supports()` doesn't know it, `el.style` drops it, and `getComputedStyle(element, '::tooltip')` returns an empty declaration, so the property, the box's `white-space`, and a `:host` rule's declarations can't be read.<br><br>A script could wrap those APIs, as the reference model below does. |
| resources.html: the other 8 | polyfill gap | A template's images are fetched when its tooltip is first displayed, not when an element that uses it is rendered (difference 5).<br><br>A script could fetch them for the rendered elements whose tooltips use the template, as the reference model does. All 13 subtests of the file would fail for this reason. |

Two of the slot.html subtests would also fail for a **polyfill bug** if they got past difference 7: "an HTML element
with the name of a listed SVG element is removed, …" and "an element in another namespace with the name of a listed
HTML element is removed, …".

The polyfill's list is matched by local name alone, so it keeps an HTML `title` or `g` and an SVG `div` (difference
9).

## Mutation check

The polyfill passes only the guards, so its broken copies would prove nothing.

So the mutation check used a **reference model**, a script kept outside the repository: the `::tooltip` reference
model used for tooltip-pseudo (which maps `::tooltip` to `::before` in style sheets, CSSOM, and `getComputedStyle()`,
keeps only the tooltip properties, and adds the user agent style sheet), with a template layer on top.

The layer registers `tooltip-template` as a custom property whose value records the root of the style sheet that
declared it; resolves it as #resolving says (the declaration's tree, the first element with the id, an HTML
`template`); clones its contents, removes what #allowed doesn't list, and strips the attributes that have no effect;
puts the clone in a closed shadow root on a hidden probe that inherits the tooltip box's custom properties, to compute
whether the tooltip slot is hidden; answers `white-space` and the `:host` rule's tooltip properties in
`getComputedStyle(element, '::tooltip')`; and fetches a used template's `src`, `srcset`, style-sheet images, and fonts
for the rendered elements with a title.

For each run it was swapped in for `tooltip-pseudo/polyfill/tooltip.js`, which was then restored and checked with
`cmp` against a copy of the original (sha256 2118643f…).

The `::before` mapping isn't what makes the template subtests pass: the model's user agent layer gives `::before`
`white-space: pre-line`, which an author rule can't change, so the model reports `normal` only when the template layer
has resolved a tooltip template, and the mutants below that break the layer fail those subtests.

The correct model passes all 108 subtests. It doesn't understand declarative shadow roots, so the manual page's step
14 fails its precondition with it, as it should.

A mutant is caught when a subtest that the model passes fails with it. Each of these 27 was caught; all 27 were run
again on the final suite of 108 subtests, and the table lists what catches each there:

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| The id is looked up in the document, whatever the declaration's tree | resolving.html: "a rule in a shadow tree finds a template in that shadow tree", "a rule in a shadow tree doesn't find a template in the document", ":host::tooltip in a shadow tree finds …", "the reference keeps the tree of its declaration as it is inherited"; slot.html: "the style sheets of the document's shadow trees and ::part() don't reach the tree" |
| The id is looked up in the originating element's tree | resolving.html: "a document rule that reaches into a component through ::part() uses the document's templates", ":host::tooltip in a shadow tree finds …", "the reference keeps the tree …" |
| Any hash is accepted, and `url(#x)` too | parsing.html: "#123", "url(#bubble)", "#-", "#-1" "… should not set the property value" (guards), "CSS.supports() knows the values of tooltip-template" |
| `tooltip-template` is inherited | parsing.html: "tooltip-template on ::tooltip" |
| Any element with the id is a template | resolving.html: "only an HTML template element is a tooltip template" |
| The slot's visibility isn't checked, only that one exists | slot.html: "only the first slot with no name …", "a template that hides its slot isn't used", "a template that hides an ancestor of its slot isn't used", "custom properties inherit into the tree …", "media queries …", "the popover attribute has no effect, …" (its `hidden` precondition); host.html: ":host rules apply only when the template is used" |
| The first slot, whatever its name, is the tooltip slot | slot.html: "a template with no tooltip slot isn't used: …"; resolving.html: "the template is looked up each time: …" |
| Any visible unnamed slot will do, not only the first | slot.html: "only the first slot with no name is the tooltip slot, so hiding it is enough to refuse the template" |
| Only the slot's own style is checked, not its ancestors' | slot.html: "only the first slot with no name …", "a template that hides an ancestor of its slot isn't used", "the popover attribute has no effect, …" (its `hidden` precondition) |
| A blocklist of dangerous elements instead of the allowlist | slot.html: "a slot inside an element that a template can't contain is removed with it", "an HTML element that isn't on the list is removed, …", "an HTML element with the name of a listed SVG element is removed, …", "an element in another namespace with the name of a listed HTML element is removed, …"; resources.html: "elements a template can't contain fetch nothing"; inert.html: "a custom element in a template isn't upgraded, …" |
| `script` and custom elements are kept | inert.html: "a script element in a template isn't run", "a custom element in a template isn't upgraded, …"; slot.html: "a slot inside an element that a template can't contain …" |
| The allowlist is missing some phrasing and table elements (`ruby`, `rt`, `bdi`, `bdo`, `data`, `time`, `dfn`, `samp`, `caption`, `tfoot`, `mark`) | slot.html: "a slot inside each HTML element of the list is the tooltip slot" |
| `popover` keeps its effect | slot.html: "the popover attribute has no effect, so it doesn't hide a slot" |
| The page's style sheets reach the tree | slot.html: "the page's style sheets don't reach the tree" |
| The style sheets of the originating element's shadow tree reach the tree | slot.html: "the style sheets of the document's shadow trees and ::part() don't reach the tree" |
| The tree's style sheets reach the page | host.html: "the tree's style sheets don't match the page's elements"; inert.html: "the tree can't be reached through the document" |
| Container queries see the originating element's containers | slot.html: "container queries in the tree's style sheets can't look out of the tree" |
| `link` and `@import` are honored | resources.html: "a link element and @import in a template aren't fetched and don't apply" |
| Event handler attributes are kept | resources.html: "event handler attributes in a template have no effect", "a template that isn't a tooltip template fetches nothing" |
| Every URL attribute is fetched | resources.html: "URL attributes in a template have no effect, except src and srcset" |
| Resources are fetched when a tooltip is displayed (the polyfill's behavior) | resources.html: all 13; inert.html: "a script element in a template isn't run", "a custom element in a template isn't upgraded, …" (their image control) |
| Resources are fetched for every element whose tooltip would use the template, rendered or not, with a title or not | resources.html: "an element that isn't rendered doesn't fetch …", "an element inside a display: none ancestor isn't rendered, …", "a template's images are fetched only for a rendered element with tooltip text …", "a template that isn't a tooltip template fetches nothing" |
| The result is cached per element and never looked up again | resolving.html: "the tree is made from the template contents, …", "the template is looked up each time: …"; white-space.html: "with a template, the box is normal", "white-space isn't a tooltip property, …", "removing the template makes the box pre-line again" |
| `:host` beats the page (the template's rules come last) | host.html: "a normal ::tooltip declaration in the page beats a normal :host declaration" |
| `:host` isn't limited to the tooltip properties | host.html: ":host declarations apply to the box only for the tooltip properties" |
| The tree's other rules style the box | host.html: "rules of the tree that don't have :host as their subject don't style the box", "a template doesn't change the default style of the tooltip box" |
| A template drops the box's default background, padding, and shadow | host.html: "rules of the tree that don't have :host …", "a template doesn't change the default style of the tooltip box" |

**Review round.** An independent review ran 39 more mutants of the same model. 33 were caught by the suite as it was,
and 6 survived; the subtests added or repaired for them catch all 6. Three more mutants were written for the subtests
that the review asked for. All 42 were run on the final suite, and each is caught:

| Mutant that survived the first suite | Now caught by |
| --- | --- |
| An SVG `use` with an external `href` is kept and fetched (the Resource Timing entry keeps the fragment, and the helper compared whole URLs, so no fetch through a URL with a fragment was ever seen) | resources.html: "URL attributes in a template have no effect, except src and srcset" (`fetched()` now ignores the fragment) |
| A `script` is kept (it survived in resources.html, where the script was made by `innerHTML`, never fetches, and proved nothing) | resources.html: "elements a template can't contain fetch nothing" (the script is made with the DOM); inert.html: "a script element in a template isn't run" |
| Images are collected for fetching before the elements a template can't contain are removed | resources.html: "elements a template can't contain fetch nothing" (an `img` inside a `section` and inside a `button`) |
| The allowlist also has the other HTML sectioning, edit, and obsolete phrasing elements (`article`, `nav`, `ins`, `big`, `fieldset`, …) | slot.html: "an HTML element that isn't on the list is removed, with the slot in it" |
| "Rendered" is read from the element's own `display`, not its ancestors' | resources.html: "an element inside a display: none ancestor isn't rendered, and doesn't fetch its template's image until it is" |
| A template is fetched once and never again, whatever changes in it | resources.html: "an image added to a template after its resources were fetched is fetched too, with no tooltip displayed" |

| New mutant | Caught by |
| --- | --- |
| A nested `template` element is kept | slot.html: "a slot inside an element that a template can't contain is removed with it" (the entry was a no-op before: its slot was in the nested template's contents, in no tree) |
| The list is matched by local name alone, whatever the namespace (the polyfill's behavior) | slot.html: "an HTML element with the name of a listed SVG element is removed, …", "an element in another namespace with the name of a listed HTML element is removed, …", "an HTML element that isn't on the list …" (HTML's `title`) |
| An HTML element is kept when its name is on either list | slot.html: "an HTML element with the name of a listed SVG element is removed, …", "an HTML element that isn't on the list …" (HTML's `title`) |

The other 33 of the review's mutants:

- an empty `name` counts as a name
- the first `template` with the id
- the id is found in any shadow tree
- `localName` alone makes a template
- `visibility: collapse` is accepted
- the template element's children are cloned too
- media queries always match
- `style` attributes are stripped
- `srcset` isn't fetched
- `iframe`, `video`, `audio`, `embed`, `object`, `input`, SVG `image`, `table` and `td` backgrounds, and `feImage`
  each keep their URL
- `:host !important` is dropped, or loses to the page
- the tree inherits the element's `visibility`, or its custom properties and not the box's
- a blank `title` fetches
- `:host` applies for a refused template
- the id is lowercased
- the tree stays attached, or is copied into the page
- `opacity: 0` refuses
- any removed element refuses
- the tooltip slot must be the first slot, or near the top
- `@import` alone is honored.

With the keep-everything mutant, the three "… is removed, with the slot in it" subtests report every one of their 35,
13, and 8 entries, so no entry of them is idle. (`textarea`, `progress`, `meter`, and `audio` were left out for that
reason: they render none of their children.)

The native demo was also loaded with the model (through `page.route`, never by the page): the banner is green, all 16
automated checks pass, the 2 unchanged checks stay unchanged, and the 16 checks by eye are enabled.

In a stock Chrome, and with the polyfill injected, the banner is red, the 16 checks are NOT SUPPORTED, the 2 unchanged
checks are UNCHANGED, and the checks by eye are disabled.

On the manual page, in a stock Chrome and with the polyfill, all 19 steps fail their precondition with their buttons
disabled; with the model, 18 are open and step 14 fails its precondition, as said above.

Step 19's script was checked too: it logs nothing with the model, and logs the tree's nodes and animation with the
mutant that copies the tree into the page.

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **When the images load.** #resources fetches a template's resources when an element that uses it is rendered, but
   the questionnaire says template images load "when the tooltip is displayed, as a :hover rule's would". The tests
   follow #resources.
2. **Whether a refused template fetches.** #resources fetches when `tooltip-template` "resolves to that template", but
   a template with no slot, or a hidden one, resolves to no tooltip template (#resolving step 4). The tests read it as:
   nothing is fetched for it (resources.html "a template that isn't a tooltip template fetches nothing").
3. **Cycles.** A `:host` rule can set a custom property that the tree uses to hide the slot, and a `:host` rule could
   set `tooltip-template` itself (it is a tooltip property). Whether a `:host` declaration counts in step 4, and what a
   `:host` `tooltip-template` does, isn't said. The tests check only that `:host` can't hide the slot with
   `display`/`visibility`, which aren't tooltip properties.
4. **`:host(<compound>)`** and `:host-context()` against a pseudo-element host aren't defined. Not tested.
5. **Container queries when no tooltip is displayed.** The tree's own containers have no size until it is laid out, so
   a container query inside the tree that decides whether the slot is hidden has no answer in step 4 before display.
   The tests check only that a query can't see out of the tree.
6. **An animation that hides the slot.** #slot-required checks the slot "while it is displayed", but step 4 runs
   before the display, when an animation in the tree hasn't started. The manual step expects the template first, then
   the plain tooltip.
7. **The `white-space` measure.**

   The tests read whether a tooltip has a tree from the box's computed `white-space`, which assumes
   `getComputedStyle(element, '::tooltip')` reflects step 4 with no tooltip displayed (the "style it would have if it
   were displayed").

   If an implementation resolved the template only on display, every automated subtest about resolution would fail.
   The spec could say so in #slotting.
8. **Inline style URLs.** "The images its style sheets name" doesn't say whether a `style` attribute in the tree counts.
   Not tested.
9. **`:host !important`.** #encapsulation says only that a normal page declaration beats a normal `:host` one. The
   tests derive from CSS Cascade that a `:host !important` declaration beats the page's normal and `!important`
   declarations, as it does for a shadow host.
10. **Content Security Policy.** Only #security, which is non-normative, says the tree's style sheets are subject to the
    page's CSP. Not tested.
11. **The allowlist and `rp`.** HTML's user agent style gives `rp` `display: none`, so a slot inside it hides the text
    and refuses the template, though `rp` is on the list. That is consistent, but worth a note in #allowed.
12. **A template that changes after its resources were fetched.** #resources fetches when `tooltip-template` "first
    resolves to that template", and "at most once for each template while the template doesn't change". It doesn't say
    in so many words that a changed template is fetched again.

    The tests read it that way (TT-72), because #instantiating says the next tooltip shows the change and #resources
    says displaying it must not start a fetch. When the fetch happens after a change (at once, or at the next
    rendering update) isn't said; the test waits up to two seconds.
13. **A slot in a listed element that renders none of its children.** Step 4 of #resolving looks only at computed
    `display` and `visibility`. A slot that script puts inside an `img` or a `br` with the DOM (the parser can't) has
    neither, though nothing in it is rendered, so step 4 accepts a template that doesn't show the text. Not tested.
