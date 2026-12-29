# `outline-radius`: requirements and tests

Every testable requirement in the [CSS Outline Radius
spec](https://arronei.github.io/CSS-Additions/outline-radius/spec/), section by section, with the subtests that check
it.

It covers the explicit statements of what a user agent does and the requirements the spec states as plain
declaratives: the terms, the property definition table, the values, the four steps of the shape, a negative offset,
outlines that aren't one rectangle, and what doesn't change.

Rows marked "Derived" follow from CSS Values, CSSOM, CSS UI, CSS Transitions, or Web Animations rather than from a
sentence of this spec.

How it's checked:

- **automated** (testharness.js, no input)
- **reftest** (a screenshot compared with a reference page drawn without `outline-radius`)
- **manual** (a person, with [outline-radius-manual.html](outline-radius-manual.html) or the [native demo](../demo/))

**How it is drawn.** Script can't see the shape of an outline, so the shape is checked by reftests. Most references
draw the expected ring as an outline that follows a `border-radius` on an empty box the size of the outline's inner
edge, with `outline-offset: 0`.

That is the browser's own drawing, so a correct implementation matches it closely; it gives the spec's shape whenever
every radius is 0 or at least the outline width, where the spec's outer radius is r + w (#shape step 3) and browsers
already draw r + w.

Where a radius is smaller than the width, [outline-radius-outer-small-ref.html](outline-radius-outer-small-ref.html)
draws the ring as an SVG path from the spec's formula, and allows a larger antialiasing difference (up to 128 of 255
per pixel; a wrong shape differs by 255).

Summary: 52 requirements.

- **37 covered**
- **6 partly** (OR-28, the used outline width, tested with whole pixels only; OR-32, separate outlines around
  fragments, tested for an inline box and for columns but not for pages; OR-34 and OR-35, one outline around several
  boxes, which the user agent may choose not to draw, checked by hand; OR-42, ink overflow, which script can't read: a
  reftest checks that the ring isn't cut off, and a scroll subtest is only a no-regression proxy; OR-45, forced
  colors, a manual step)
- **no gaps**
- **4 untestable** (OR-31, the limit CSS UI 4 puts on a negative offset, a "should" with no exact rule; OR-36 and
  OR-37, `outline-style: auto`, which a user agent "may" draw its own way; OR-49, privacy)
- **5 n/a** (OR-38, OR-47, OR-48, OR-50, OR-51: an open question, advice, the introduction and examples, the open
  questions, and a note)

Before this work, the tests had 31 subtests in 8 files (1 testharness file with 24 subtests and 7 reftests) and there
was no requirement list; 11 of them passed in a browser without the feature: the 10 invalid-value checks, and
outline-radius-auto.html, which compared two pages that are the same when the property is ignored.

Now there are 107 automated subtests in 28 files (4 testharness files with 83 subtests, and 24 reftests) and a manual
page with 3 steps, and the 20 subtests that pass without the feature are the invalid-value guards in
[baseline-passes.json](baseline-passes.json).

Subtest names are quoted exactly; file names drop the `outline-radius-` prefix. "(guard)" marks a subtest in
baseline-passes.json.

Every other subtest that asserts that something doesn't change first proves, in the same subtest, that the
`outline-radius` it sets reaches the element (`assert_outline_radius_active()` in
[support/helpers.js](support/helpers.js)), and every reftest of something that doesn't change draws, on the same page,
an explicit radius that only a browser with the feature draws, so it fails in a browser without the feature.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| OR-1 | [#terms](https://arronei.github.io/CSS-Additions/outline-radius/spec/#inner-edge) | The inner edge is the border edge moved outward by the computed `outline-offset`, inward if it is negative. | offset.html, scale.html (the 80px box with a 20px offset), percent.html, percent-ellipse.html, negative-offset.html, box-unchanged.html (reftests) | reftest | covered |
| OR-2 | [#terms](https://arronei.github.io/CSS-Additions/outline-radius/spec/#outer-edge) | The outer edge is the inner edge moved outward by the computed `outline-width`. | every reftest: the ring's width; outer-small.html (24px) and negative-offset.html (a 10px outline around an empty inner edge) | reftest | covered |
| OR-3 | [#terms](https://arronei.github.io/CSS-Additions/outline-radius/spec/#outline-radii) | The outline radii are the horizontal and vertical radius of each of the four corners of the inner edge (not of the border edge). | offset.html (12px with a 10px offset gives 12px inner corners, not 22px), corners.html | reftest | covered |
| OR-4 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | Value: `auto`, or one to four non-negative length-percentages, optionally a `/` and one to four more. | parsing.html: "e.style['outline-radius'] = …  should set the property value" for `auto`, `0`, `10px`, `50%`, `1px 2px 3px 4px`, `10px / 20px`, `1px 2px / 3px 4px 5px`, `calc(1px + 2%)`, `1px 2px`, `1px 2px 3px`, `0px 12px`, `50% / 30%`, `1px 2px 3px 4px / 5px 6px 7px 8px`, `1px / 2px 3px 4px 5px`, `1em`, `10px/20px`, `AUTO`, `10px / 10px`; "CSS.supports agrees with parsing"; "a style rule keeps a valid outline-radius declaration and drops an invalid one"; "@supports (outline-radius: …) applies in a style sheet" | automated | covered |
| OR-5 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#outline-radius-length-percentage-0-1-4--length-percentage-0-1-4) | "Negative values are invalid", and nothing outside the grammar is valid. | parsing.html: "… should not set the property value" for `none`, `-1px`, `1px -1px`, `1px 2px 3px 4px 5px`, `/ 1px`, `1px /`, `1px / 2px / 3px`, `auto 1px`, `1px auto`, `auto / 1px`, `1px, 2px`, `10`, `10deg`, `auto auto`, `1px 2px / -3px`, `1px / 1px 2px 3px 4px 5px`, `none 1px`, and the negative percentages `-1%`, `1px / -50%`, `10px -0.5%` (guards); "CSS.supports agrees with parsing", "CSS.supports rejects a negative percentage", and "a style rule keeps a valid outline-radius declaration and drops an invalid one" (each with a valid value first) | automated | covered |
| OR-6 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | Derived (CSS Values): a `calc()` outside [0,∞] is valid, and is clamped to 0 at computed-value time; so is an interpolated value. | parsing.html: "e.style['outline-radius'] = \"calc(-5px)\" should set the property value"; computed.html: "Property outline-radius value 'calc(-5px)'", "… 'calc(10px - 1em)'"; animation.html: "an interpolated radius below zero is clamped to zero" | automated | covered |
| OR-7 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | "Initial: auto". | parsing.html: "The initial value is auto"; computed.html: "Property outline-radius has initial value auto"; auto.html (reftest: the precondition box) | automated | covered |
| OR-8 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | "Applies to: all elements", replaced elements and pseudo-elements included. | computed.html: "outline-radius applies to pseudo-elements", "outline-radius applies to replaced elements, inline boxes, table cells, SVG elements, and display: contents"; replaced.html, replaced-elements.html (reftests: `img`, `canvas`, `video`, `input`, `svg`); fragments.html (an inline box) | automated + reftest | covered |
| OR-9 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius), [#unchanged](https://arronei.github.io/CSS-Additions/outline-radius/spec/#unchanged) | "Inherited: no" (restated in #unchanged: Inheritance); `inherit` still takes the parent's value. | parsing.html: "outline-radius is not inherited"; computed.html: "Property outline-radius does not inherit" | automated | covered |
| OR-10 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | Percentages refer to the inner edge: horizontal radii to its width, vertical radii to its height, "whatever the outline-offset is". | percent.html (50% with a 20px offset is a circle), percent-ellipse.html (50% on a 160 by 80 box with a 20px offset is a 200 by 120 ellipse; `25% / 50%`; `10% 50%`), negative-offset.html (25% and 50% with a negative offset) | reftest | covered |
| OR-11 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | "Computed value: auto, or four pairs of computed <length-percentage> values": lengths absolute, percentages kept. | computed.html: "Property outline-radius value '0'", "… '1em'", "… '2em / 3em'", "… '50%'", "… '50% / 30%'", "… '1px 2px 3px'", "… '1px 2px 3px 4px / 5px 6px 7px 8px'", "… 'calc(10% + 1em)'"; parsing.html: "Property outline-radius value 'auto'", "… '10px'", "… '10px / 20px'"; serialization: parsing.html: "e.style['outline-radius'] = \"10px / 10px\" should set the property value" (it serializes as `10px`) | automated | covered (serialization: Ambiguity 1) |
| OR-12 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | "Animation type: by computed value type, if both values are not auto": each corner's horizontal and vertical radius interpolates as a length-percentage, and values add. | animation.html: "a length interpolates", "a length and a percentage interpolate to a calc()", "each corner interpolates separately", "horizontal and vertical radii interpolate separately", "em lengths interpolate as computed lengths", "values add", "a CSS animation interpolates outline-radius from @keyframes", "a CSS transition interpolates outline-radius" | automated | covered |
| OR-13 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | "otherwise discrete": between `auto` and a value the change flips at the midpoint; a transition from `auto` runs only with `allow-discrete` (Derived, CSS Transitions). | animation.html: "an animation from auto is discrete", "an animation to auto is discrete", "a transition from auto doesn't run without allow-discrete", "a transition from auto with allow-discrete flips at the midpoint" | automated | covered (Ambiguity 6) |
| OR-52 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#propdef-outline-radius) | Derived (CSS UI 4): `outline-radius` is a property of its own, not a longhand of the `outline` shorthand, which sets only `outline-color`, `outline-style`, and `outline-width`; so a later `outline` declaration, or setting `style.outline`, doesn't reset it. | computed.html: "the outline shorthand doesn't reset outline-radius" | automated | covered (numbered last; added after review) |
| OR-14 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#valdef-outline-radius-auto) | `auto`: the radii are as without this spec; the outline follows `border-radius`, "This specification doesn't change that behavior", and the shape steps apply only to other values ("When outline-radius isn't auto"). | auto.html (reftest, with a precondition box), auto-cases.html (reftest: a 10px offset, a 5px `border-radius` with a 24px outline, which the spec's step 3 would draw differently, and a negative offset with elliptical corners, each the same as with no `outline-radius`, plus a precondition box) | reftest | covered |
| OR-15 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#outline-radius-length-percentage-0-1-4--length-percentage-0-1-4) | Other values: the outline radii are the given values, assigned to corners as for `border-radius`: one to four horizontal radii, an optional `/` and one to four vertical radii, with the same rules for omitted values. | corners.html (reftest: `0 12px`, `4px 12px 20px`, `4px 8px 12px 16px`, `20px / 10px`, `16px 8px / 4px 12px`, `12px 24px / 24px 12px 6px`); explicit.html, not-border.html (mismatch), zero.html (reftests); animation.html: "each corner interpolates separately" | reftest + automated | covered |
| OR-16 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#property) | "It doesn't affect the element's border-radius". | unchanged.html: "outline-radius doesn't change border-radius"; box-unchanged.html (reftest) | automated + reftest | covered |
| OR-17 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#property) | It doesn't affect the element's background. | box-unchanged.html (reftest: a background and a border keep square corners) | reftest | covered |
| OR-18 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#property) | It doesn't affect the element's clipping. | unchanged.html: "outline-radius doesn't round the clip of overflow: hidden" (a child is hit in all four corners); box-unchanged.html (reftest: content in the corners of an `overflow: hidden` box shows) | automated + reftest | covered |
| OR-19 | [#property](https://arronei.github.io/CSS-Additions/outline-radius/spec/#property), [#unchanged](https://arronei.github.io/CSS-Additions/outline-radius/spec/#unchanged) | It doesn't affect hit testing, and "Outlines aren't hit tested". | unchanged.html: "outline-radius doesn't change hit testing" (the corner of the border box hits the element; the ring outside it doesn't), "outline-radius with a negative offset doesn't change hit testing inside the border box" | automated | covered |
| OR-20 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape) | Step 1: the inner edge, a rectangle for an outline around one box, has its corners rounded by the outline radii. | explicit.html, corners.html, offset.html, replaced.html, replaced-elements.html (reftests) | reftest | covered |
| OR-21 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape) | Step 2: when two adjacent radii add up to more than a side, every radius is scaled down by the same factor, the smallest that makes every side fit. | overlap.html (1000px on a square is a circle); scale.html (`80px 80px 40px 40px` becomes `50px 50px 25px 25px`, not only the top two; `100px` on a 160 by 60 box becomes 30px circles, not 80px by 30px; `100px / 20px` on a 100px box becomes `50px / 10px`) | reftest | covered |
| OR-22 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape) | Step 2 applies "to the inner edge and not to the border box". | scale.html (60px on an 80px box with a 20px offset is a 120px circle, not scaled to 40px); negative-offset.html | reftest | covered |
| OR-23 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape) | Step 3: the outer edge has the same corners moved outward by `outline-width`, separately for each corner's horizontal and vertical radius: r + w when r is at least w. | explicit.html, corners.html, offset.html, scale.html, percent-ellipse.html, outer-small.html (the 24px and 40px corners) | reftest | covered |
| OR-24 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape) | Step 3: otherwise r + w × (1 + (r / w − 1)³), so a radius of 0 gives an outer radius of 0. | outer-small.html (reftest, SVG reference: `8px`, `0 4px 24px 40px`, `12px / 2px`, `1px` with a 24px outline); zero.html (reftest: 0 on a box with a `border-radius` is square) | reftest | covered |
| OR-25 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape), [#example-shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#example-shape) | "an animation of the radius from zero doesn't jump": the outer corner grows continuously from square. | outer-small.html (the formula at 0, 1px, 2px, 4px, 8px); manual step 3; native demo "An animation from 0 rounds the outer corners gradually, with no jump" | reftest + manual | covered |
| OR-26 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape) | Step 4: the outline is the area between the two edges, painted with the outline's style and color. | styles.html (reftest: `dashed`, `dotted`, `double`, and a green `solid` outline follow the radii as they follow the same `border-radius`) | reftest | covered |
| OR-27 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape) | Step 3 uses the radius after step 2 (the scaled radius). | scale-thick.html (a 20px outline on a 100px box with `300px 100px`: scaled to 75px and 25px, the outer corners are 95px and 45px, not the 101.8px and 38.2px of growing before scaling); scale.html, overlap.html (the outer edge of the scaled corners) | reftest | covered |
| OR-28 | [#shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#shape) | Step 3 uses "the used outline-width". | every reftest, with whole-pixel widths | reftest | partly: widths that the user agent snaps or rounds (`thin`, fractional widths) aren't tested (Ambiguity 5) |
| OR-29 | [#negative-offset](https://arronei.github.io/CSS-Additions/outline-radius/spec/#negative-offset) | With a negative offset, the radii are resolved and scaled against the smaller inner edge that results, "so percentages stay in proportion to the ring that is drawn". | negative-offset.html (25% of a 120px box with a −20px offset is 20px; 50% of a 160 by 100 box with a −10px offset is a 140 by 80 ellipse); native demo "With a negative offset, 25% refers to the smaller inner edge" | reftest | covered |
| OR-30 | [#negative-offset](https://arronei.github.io/CSS-Additions/outline-radius/spec/#negative-offset) | "If the inner edge has no width or no height, every outline radius in that direction is zero, and step 3 gives the outer edge." | negative-offset.html (a 40 by 100 box with a −20px offset and a 10px outline has an inner edge with no width: the outline is a solid 20 by 80 rectangle with square corners, though `outline-radius` is 10px) | reftest | covered (Ambiguity 3) |
| OR-31 | [#negative-offset](https://arronei.github.io/CSS-Additions/outline-radius/spec/#negative-offset) | "[[CSS-UI-4]] limits how far an outline can shrink, and that limit applies first." | — | — | untestable: the limit is a "should" in CSS UI 4, with no exact rule for where the inner edge ends up, so a reference can't be drawn without assuming one (Ambiguity 7). The tests keep every inner edge at zero size or larger |
| OR-32 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | When the user agent draws a separate outline around each fragment, each one is drawn as #shape says, with that fragment's own inner edge. | fragments.html (reftest: an inline box wrapped onto two lines far enough apart that its outlines can't meet, so either drawing gives one ring per fragment); fragments-columns.html (reftest: a 100 by 160 box broken across two columns into 100 by 100 and 100 by 60 fragments, each with a ring rounded at all four corners, the corners at the break included) | reftest | partly: inline boxes and columns are tested; pages aren't, since the runner has no print reftests (Ambiguity 4) |
| OR-33 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments), [#example-inline](https://arronei.github.io/CSS-Additions/outline-radius/spec/#example-inline) | A wrapped link gets the radii at each outward corner, "whether the browser draws one ring around both lines or one around each". | fragments.html (reftest); manual step 2; native demo "A wrapped link has round corners at every outward corner of its outline" | reftest + manual | covered |
| OR-34 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | When the user agent draws one outline around several boxes, its inner edge is a polygon with right angles; percentages resolve against the polygon's bounding rectangle. | manual step 2 (lengths only) | manual | partly: which drawing a user agent uses is its choice, and a reftest compares with one reference, so this is checked by hand; percentages against the bounding rectangle aren't checked (Ambiguity 8) |
| OR-35 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | In that polygon, each convex corner is rounded with the radii of the bounding rectangle's nearest corner; each concave corner is left to the user agent, which should keep the ring's width; no radius is more than half the shorter of its two edges. | manual step 2; native demo "A wrapped link has round corners at every outward corner of its outline" | manual | partly: as OR-34 |
| OR-36 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | A user agent that draws its own focus ring for `outline-style: auto` "may ignore outline-radius for that ring". | — | — | untestable: either result conforms |
| OR-37 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | "A user agent that draws the ring as an ordinary outline uses outline-radius for it." | — | — | untestable: a page can't tell whether the user agent draws `auto` as an ordinary outline |
| OR-38 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | How an outline follows a `corner-shape` with `auto` is [[CSSWG-12194]]'s question. | — | — | n/a (left open) |
| OR-39 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | `outline-style: none` and `hidden`: there is no outline, so the property has no visible effect. | style-none.html (reftest: `none`, and a zero `outline-width`, draw nothing; a precondition box draws an explicit radius) | reftest | covered (`hidden` isn't a valid `outline-style`: Ambiguity 2) |
| OR-40 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | "outline-radius produces round corners, whatever the element's corner-shape is." | corner-shape.html (reftest: `bevel` with a matching `border-radius`, `scoop` with a different one, and `bevel` with no `border-radius`); native demo "Explicit radii are round even on a box with corner-shape: bevel" | reftest | covered |
| OR-41 | [#unchanged](https://arronei.github.io/CSS-Additions/outline-radius/spec/#unchanged) | Layout: "An outline takes no space, and a radius doesn't change that." | unchanged.html: "outline-radius doesn't change layout" (the element, its next sibling, and its shrink-to-fit parent) | automated | covered |
| OR-42 | [#unchanged](https://arronei.github.io/CSS-Additions/outline-radius/spec/#unchanged) | Ink overflow: the outline's contribution is its outer edge's bounding rectangle, which a radius never enlarges, "so it can't make a page scroll that didn't before". | ink-overflow.html (reftest: the element has `will-change: transform`, so it is painted into a layer the size of its ink overflow, and a ring with `0 40px 40px` must not be cut off); unchanged.html: "outline-radius doesn't make a scroller scroll" (a ring 30px wide and 30px outside its scroller's only child, with `0px 200px`) | reftest + automated | partly: script can't read ink overflow. The reftest checks that the ink rectangle isn't too small.<br><br>That a radius doesn't enlarge it is untestable: scrollable overflow never includes outlines, so the scroll subtest can't fail because of the ink rectangle; it is a no-regression proxy (a radius that made the element take space or scroll would fail it) |
| OR-43 | [#unchanged](https://arronei.github.io/CSS-Additions/outline-radius/spec/#unchanged) | Hit testing: "Outlines aren't hit tested." | as OR-19 | automated | covered |
| OR-44 | [#unchanged](https://arronei.github.io/CSS-Additions/outline-radius/spec/#unchanged) | Painting order: "An outline is painted where [[CSS-UI-4]] says, and a radius doesn't move it." | painting-order.html (reftest: a later positioned sibling and a later in-flow sibling, both lime on the black ring so a wrong order differs by 255 per pixel, overlap the ring as they overlap an outline that follows the same `border-radius`) | reftest | covered |
| OR-45 | [#unchanged](https://arronei.github.io/CSS-Additions/outline-radius/spec/#unchanged) | Forced colors: "The shape applies, and only the colors are replaced by the user agent." | manual step 1; native demo "Forced colors replace the color, and keep the shape" | manual | partly: WPT has no portable way to turn on forced colors, so this is a manual step |
| OR-46 | [#a11y](https://arronei.github.io/CSS-Additions/outline-radius/spec/#a11y) | Non-normative, and checked anyway: "A radius doesn't change an outline's width, color, offset, or style." | unchanged.html: "outline-radius doesn't change the other outline properties" | automated | covered |
| OR-47 | [#a11y](https://arronei.github.io/CSS-Additions/outline-radius/spec/#a11y) | Non-normative: a large radius on a small box is still visible; pages should check focus-indicator contrast and size. | — | — | n/a (advice to authors) |
| OR-48 | [#intro](https://arronei.github.io/CSS-Additions/outline-radius/spec/#intro), [#example-intro](https://arronei.github.io/CSS-Additions/outline-radius/spec/#example-intro), [#example-forms](https://arronei.github.io/CSS-Additions/outline-radius/spec/#example-forms), [#example-shape](https://arronei.github.io/CSS-Additions/outline-radius/spec/#example-shape) | Non-normative: the introduction and examples.<br><br>Their values are in the tests (the forms in parsing.html and corners.html; 8px with a 3px outline and a 2px offset, the shape example, follows OR-3 and OR-23), and the card, image, and pill are rows of the native demo. | native demo "A square card gets a ring with 12px corners, and keeps its own square corners", "An image gets a round ring: 50% of its inner edge", "A 999px radius on a text field is scaled down to a pill" | manual | n/a (informative) |
| OR-49 | [#privacy](https://arronei.github.io/CSS-Additions/outline-radius/spec/#privacy) | Non-normative: the property exposes nothing about the user and adds no clickjacking surface. | — | — | untestable: a statement that nothing is exposed can't be proven by a test |
| OR-50 | [#open](https://arronei.github.io/CSS-Additions/outline-radius/spec/#open) | Open questions: the 2014 resolution, longhands, the `auto` shape, animation from `auto`, an outline corner shape. | — | — | n/a (open questions; not tested) |
| OR-51 | [#fragments](https://arronei.github.io/CSS-Additions/outline-radius/spec/#fragments) | Note: step 3 is the whole `box-shadow` spread rule, and the spec "doesn't say how to do it for auto". | as OR-14 (auto-cases.html checks that the rule isn't applied to `auto`) | — | n/a (a note; its consequence is OR-14) |

## Changes to existing subtests (needs owner approval)

These subtests existed before this work. None was renamed, and no assertion was removed or loosened. New cases are in
new subtests and new files.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| auto.html (reftest, "looks like outline-radius-auto-ref.html") | One box with `border-radius: 20px; outline-radius: auto`, compared with the same box without `outline-radius`. | A second box, square, with `outline-radius: 20px`, is added to the test, and the same box with `border-radius: 20px` to the reference. The first box is unchanged. | Vacuous on stock: in a browser without the feature, `outline-radius: auto` is dropped and the page is the reference, so it passed. Now the second box makes it fail there, and the first box still checks `auto`. |
| parsing.html: "The initial value is auto", "outline-radius is not inherited", "CSS.supports agrees with parsing" | Assertions without messages. | The same assertions, with messages that say what the spec expects and which section says so. | — |
| parsing.html (file) | — | 24 subtests were added after the existing ones (11 valid values, 10 invalid values, a style rule, `@supports`, and "CSS.supports rejects a negative percentage").<br><br>The existing subtests don't use anything new; `-1%` went into a new subtest rather than into "CSS.supports agrees with parsing". | — |

[outline-radius-percent.html](outline-radius-percent.html) has no `<meta name="fuzzy">`, so it allows no difference at
all; the reference model below (an outline drawn by the browser on a box at the inner edge) differed from its
reference in 1 pixel, by 2 of 255.

A native implementation that draws the ring through the same code as an outline along `border-radius` should match
exactly, so it is unchanged; if it doesn't, a fuzzy tolerance like the other reftests'
(`maxDifference=0-64;totalPixels=0-400`) is the change to approve.

**Owner note: the reftest tolerances are tuned to one drawing path.** Every reference but outer-small-ref.html draws
the ring as the browser's own outline along a `border-radius`, and the tolerances (`maxDifference=0-64` with a few
hundred pixels) were set so that a ring drawn the same way passes.

A correct ring drawn another way doesn't: the reference model drawing every ring as an SVG path, with the spec's
geometry, fails 13 reftests (auto, auto-cases, corner-shape, corners, explicit, fragments-columns, ink-overflow,
overlap, replaced, scale, scale-thick, style-none, styles) on antialiasing alone, by at most 63 to 95 per pixel, in
119 to 1904 pixels (at most 67 to 76 in the 10 of them that existed before the review; it fails percent.html too,
which the model fails by 1 pixel anyway).

A native implementation that draws an explicit radius through the same code as an outline along `border-radius` passes
them; one with a separate path may need looser tolerances, and raising them to `maxDifference=0-128` (as
outer-small.html has) is the change to approve then. A wrong shape still differs by 255.

## Polyfill expected failures

[polyfill/expected-failures.json](../polyfill/expected-failures.json) is new; it was written with
`--update-expectations` after every failure was triaged. Before this work, 20 of 31 subtests failed with the polyfill
and none was listed. Now 87 of 107 fail, all listed, and `--polyfill` exits 0.

The 20 that pass are the guards. The labels say which kind of difference each is: **limit of script** (impossible in
JS), **polyfill gap** (possible, not done), **polyfill bug** (wrong). The numbers are the polyfill's differences in
the [proposal README](../README.md#polyfill).

Each subtest is listed under the reason it fails first; where it would also fail for another reason, that is said too.

| Subtests | Label | Why |
| --- | --- | --- |
| parsing.html: the 28 that aren't guards. computed.html: all 15. animation.html: all 13. unchanged.html: all 7 (their precondition) | polyfill gap | The property isn't in CSSOM (difference 6): the polyfill rewrites `outline-radius` in style sheet text to `--outline-radius`, a custom property registered with syntax `*`, so `CSS.supports()`, `@supports`, `style.outlineRadius`, `getPropertyValue('outline-radius')`, `replaceSync()`, and `getComputedStyle().outlineRadius` don't know it, nothing is computed (`1em` stays `1em`), and it animates only discretely.<br><br>A script could wrap those APIs and register per-corner length-percentages, as the reference model below does. |
| All 24 reftests | polyfill gap | Only the focused element gets a ring (difference 1): no element of a reftest is focused, so every outline keeps its native shape. A script could draw a ring for every element that has an outline and an `outline-radius`, as the reference model does. |
| outer-small.html (also) | polyfill bug | A radius smaller than the outline width (difference 7): the ring is an outline along a `border-radius`, which Chromium grows by the whole width (8px with a 24px outline gives 32px, not about 24.9px).<br><br>Checked by focusing that element with the polyfill: 545 pixels differ, by up to 255. A script could draw the ring as a path, as the reference model does. |
| fragments.html, fragments-columns.html (also) | polyfill bug | One ring around a wrapped inline box or a box broken across columns (difference 8): the ring is drawn from `getBoundingClientRect()`, one rectangle around every line or column fragment, not one per fragment. `getClientRects()` gives the fragments. |
| painting-order.html (also) | polyfill bug | The ring is painted above everything (difference 9): it has `z-index: 2147483647` in `<body>`, so content that is painted over an outline is under the ring.<br><br>Checked by focusing the element with the polyfill: the siblings (green then, lime now) are covered.<br><br>Inserting the ring next to the element, as the reference model does, keeps the order in these cases. |

## Mutation check

The polyfill passes only the 20 guards (above), so mutants of it would prove little.

To test the subtests of the feature, a reference model of the spec's script-visible behavior and shape was written in
a scratch folder (it isn't a polyfill, and isn't in the repository) and swapped in for `polyfill/outline-radius.js`
for each `--polyfill` run; the file was restored and checked with `cmp` after each.

The model wraps `CSS.supports()`, the `CSSStyleDeclaration` accessors and methods, `getComputedStyle()`,
`Element.animate()`, and `replaceSync()`; rewrites `outline-radius` in style sheets, style attributes, `@supports`,
`@keyframes`, and `transition` lists to nine registered custom properties (the specified value, discrete, and eight
non-inherited `<length-percentage>` radii); and draws a ring for every element whose outline has an explicit radius,
after resolving percentages against the inner edge, scaling by one factor, and growing the outer radii by step 3, as
an outline on a box at the inner edge (or an SVG path when a radius is smaller than the width), inserted after the
element, with the element's own outline hidden.

The correct model passes 103 of 107 subtests.

It fails 3 transition subtests, because it transitions nine custom properties where a browser transitions one property
("a CSS transition interpolates outline-radius" and "a transition from auto with allow-discrete flips at the midpoint"
count 8 transitions; in "a transition from auto doesn't run without allow-discrete" the radii transition from 0), and
percent.html by 1 pixel (above): limits of the model, not of the tests.

Each of these thirty-six broken variants was caught (subtests that the correct model passes and the variant fails; a
reftest is named by its file).

After the review, the suite was rerun against all of them, including the reviewer's, and the new subtests were added
until each was caught.

A control variant draws every ring as an SVG path with the spec's geometry: it fails 13 reftests on antialiasing alone
(the owner note above). The three variants marked † draw their rings the same way, so only the reftests outside those
13, or a difference of 255 inside them, count as catching them; those are the ones listed.

| Mutant (the tempting mistake) | Caught by |
| --- | --- |
| Percentages refer to the border box, as for `border-radius` | percent-ellipse.html, negative-offset.html |
| Percentages refer to the outer edge | percent-ellipse.html, negative-offset.html |
| Vertical percentages refer to the width too | percent-ellipse.html, negative-offset.html |
| With a negative offset, percentages refer to the border box | negative-offset.html |
| The outer radius is always r + w (r = 0 stays 0), as browsers draw an outline along `border-radius` | outer-small.html (and, through its antialiasing, the 13 reftests of the owner note) |
| † The outer edge is grown before it is scaled: the unscaled radii are grown by the width, then scaled to fit the outer edge | scale-thick.html (1646 pixels differ, by up to 255) |
| † The outer corner keeps the inner corner's proportions | outer-small.html, negative-offset.html, percent-ellipse.html |
| † The radii are the outer edge's, and the inner edge's are r − w | box-unchanged.html, fragments.html, negative-offset.html, offset.html, outer-small.html, painting-order.html, percent-ellipse.html, replaced-elements.html |
| Radii are scaled to fit the border box, not the inner edge | scale.html, percent-ellipse.html |
| Horizontal and vertical radii are scaled by separate factors | scale.html |
| Each radius is clamped to half the shorter side, not scaled by one factor | scale.html, scale-thick.html, percent-ellipse.html, negative-offset.html |
| An inner edge with no width keeps its radii (a capsule) | negative-offset.html |
| The radii are applied at the border edge and grown by the offset, as for `auto` | offset.html, percent-ellipse.html, box-unchanged.html, fragments.html, fragments-columns.html, ink-overflow.html |
| The corners are assigned starting at the top right | corners.html, offset.html, scale.html, scale-thick.html, percent-ellipse.html, outer-small.html, corner-shape.html, replaced-elements.html, ink-overflow.html; computed.html: "… '1px 2px 3px'", "… '1px 2px 3px 4px / 5px 6px 7px 8px'", "outline-radius applies to pseudo-elements"; animation.html: "each corner interpolates separately", "a CSS animation interpolates outline-radius from @keyframes"; unchanged.html: "outline-radius doesn't make a scroller scroll" (15) |
| Three values give the bottom left the top left's radius, not the top right's | corners.html, ink-overflow.html; computed.html: "… '1px 2px 3px'" |
| The property is inherited | computed.html: "Property outline-radius does not inherit"; parsing.html: "outline-radius is not inherited" |
| Negative values are accepted (taken as positive) | parsing.html: "-1px", "1px -1px", "1px 2px / -3px", "-1%", "1px / -50%", "10px -0.5%", "CSS.supports agrees with parsing", "CSS.supports rejects a negative percentage", "a style rule keeps a valid outline-radius declaration and drops an invalid one", "calc(-5px)"; computed.html: "… 'calc(-5px)'" (11) |
| Negative percentages are accepted (lengths are checked, percentages aren't) | parsing.html: "-1%", "1px / -50%", "10px -0.5%", "CSS.supports rejects a negative percentage" |
| A `calc()` or interpolated radius below zero isn't clamped | computed.html: "… 'calc(-5px)'"; animation.html: "an interpolated radius below zero is clamped to zero" |
| The computed value is the specified value (`em` isn't made absolute) | computed.html: "… '1em'", "… '2em / 3em'", "… 'calc(10% + 1em)'", "… 'calc(-5px)'", "… 'calc(10px - 1em)'"; animation.html: 7 subtests (12) |
| `composite: add` replaces instead of adding | animation.html: "values add" |
| `auto` interpolates, as 0 | animation.html: "an animation from auto is discrete", "an animation to auto is discrete" |
| `auto` is drawn by the spec's shape rules too | auto-cases.html |
| The `outline` shorthand resets `outline-radius` to `auto` | computed.html: "the outline shorthand doesn't reset outline-radius"; replaced.html (a more specific rule than the one with `outline-radius` sets `outline`) |
| `outline-radius` also rounds the element's border, background, and clip | box-unchanged.html |
| … and does so through the element's own style, so hit testing and the clip change too | box-unchanged.html; unchanged.html: "outline-radius doesn't change hit testing", "outline-radius with a negative offset doesn't change hit testing inside the border box", "outline-radius doesn't round the clip of overflow: hidden" |
| A radius makes the element take space | 22 reftests; unchanged.html: "outline-radius doesn't change layout", "outline-radius doesn't make a scroller scroll" |
| A radius changes `outline-offset` | 21 reftests; unchanged.html: "outline-radius doesn't change the other outline properties" |
| `outline-style: none` still draws the ring | style-none.html |
| Dashed, dotted, and double outlines keep square corners | styles.html |
| The ring follows `corner-shape` | corner-shape.html |
| Replaced elements are skipped | replaced.html, replaced-elements.html |
| A wrapped inline box gets one ring around its bounding box | fragments.html, fragments-columns.html |
| Fragments are sliced as with `box-decoration-break: slice`: the corners at a break are square | fragments.html, fragments-columns.html |
| The ring is painted above everything | painting-order.html |
| The ring is painted below the element's own content and siblings | painting-order.html |

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **Serialization.** The computed value is "four pairs", but neither it nor the specified value says how to serialize.
   The tests (as the existing ones did) take `border-radius`'s: the shortest form that gives the same four pairs, so
   `10px / 10px` is `10px` (parsing.html: "e.style['outline-radius'] = \"10px / 10px\" should set the property value")
   and `1px 2px / 3px` stays as it is.
2. **`outline-style: hidden`.** #fragments covers `none` and `hidden`, but CSS UI 4 doesn't allow `hidden` for
   `outline-style` (`<outline-line-style>` excludes it), so `outline-style: hidden` is dropped and the case can't occur.
   Only `none` is tested.
3. **An inner edge with no width.** Step 2 already scales every radius to zero when a side of the inner edge is zero (the
   factor is 0), in both directions, while #negative-offset says the radii "in that direction" are zero. The two give
   the same drawing only because a corner with one zero radius is square, which the spec takes from `border-radius`
   without saying so.
4. **Fragments that don't touch.** The one-outline drawing makes the inner edge "a polygon with right angles", which
   isn't defined when the fragments don't meet. fragments.html and fragments-columns.html use fragments far apart and
   expect one ring each, which is what both drawings give if a polygon is only drawn around boxes that touch.
5. **"The used outline-width".** User agents snap outline widths to device pixels; the spec doesn't say whether step 3
   uses the snapped width. The tests use whole pixels at a device scale of 1.
6. **Transitions from `auto`.** "Otherwise discrete" means, by CSS Transitions, that a change from `auto` doesn't
   transition without `transition-behavior: allow-discrete`. The tests assume so. The open question about interpolating
   from the element's `border-radius` (#open) would change these subtests.
7. **The CSS UI 4 limit on a negative offset** is a "should" ("should not become smaller than twice the computed value
   of the outline-width"), so "that limit applies first" has no exact result to test. Not tested.
8. **Percentages in the one-outline drawing** resolve against the polygon's bounding rectangle, and in the
   per-fragment drawing against each fragment's inner edge, so `outline-radius: 50%` on a wrapped link gives different
   rings depending on the user agent's choice, which the spec leaves to it. Not tested.
9. **Pseudo-elements.** "Applies to: all elements" is checked on `::before`; whether outlines (and so
   `outline-radius`) apply to `::marker`, `::first-line`, or `::selection` follows CSS UI 4 and isn't said here. Not
   tested.
