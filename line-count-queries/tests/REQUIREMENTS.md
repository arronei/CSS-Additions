# Line count queries: requirements and tests

Every testable requirement in the [CSS Line Count Queries spec](https://arronei.github.io/CSS-Additions/line-count-queries/spec/), with the subtests that check it. It covers
the explicit statements and the plain declaratives. "Derived" marks what follows from a spec this one builds on:
[css-conditional-5](https://drafts.csswg.org/css-conditional-5/), [css-inline-3](https://drafts.csswg.org/css-inline-3/),
css-contain, css-transitions, or CSSOM.

**How it is measured.** A container holds an element that every `lines = N` query, N from 0 to 24, gives the custom
property `--n`. Its value is the line count, or "none" when no query matches, so 0 lines and an unknown query differ.

The new tests draw in Ahem, where a 200px line holds ten characters of 20px. "(guard)" marks a subtest in
[baseline-passes.json](baseline-passes.json); every other subtest fails in a browser without the feature. File names
drop the `line-count-` prefix.

Summary: 64 requirements.

- **58 covered**
- **1 partly** (which properties a rule can set, checked on a sample)
- **no gaps**
- **2 untestable automatically** (printed pages, and the user's text size; both have manual steps)
- **3 n/a**

Before this work there were 36 subtests in 3 files, and 6 of them passed without the feature. Now there are 225 in 11 files, and a manual page with
3 steps. The 4 that pass without the feature are the guards.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| LC-1 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | `container-type` accepts `line-count`; its computed value is the keyword; it isn't inherited; `@supports` knows it. | parsing: "e.style['container-type'] = \"line-count\" should set the property value", "e.style['container-type'] = \"LINE-COUNT\" should set the property value", "Property container-type value 'line-count'", "Property container-type does not inherit", "Property container-type has initial value normal" (guard), "line-count in @supports and CSS.supports()" | automated | covered |
| LC-2 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | "It can be combined with scroll-state, and with one of size and inline-size", in any order. | parsing: "e.style['container-type'] = \"inline-size line-count\" should set the property value", "e.style['container-type'] = \"scroll-state line-count\" should set the property value", "e.style['container-type'] = \"size line-count\" should set the property value", "Property container-type value 'inline-size line-count'", "container-type: line-count combines with the other types in any order" | automated | covered (Ambiguity 1) |
| LC-3 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | Nothing else combines with it: not `normal`, both size types, or itself. | parsing: "container-type: line-count doesn’t combine with normal, with both size types, or with itself", and the guards "e.style['container-type'] = \"line-count line-count\" should not set the property value", "e.style['container-type'] = \"normal line-count\" should not set the property value", "e.style['container-type'] = \"lines\" should not set the property value" | automated | covered |
| LC-4 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | Derived (css-conditional-5): the `container` shorthand takes it after the slash. | parsing: "line-count in the container shorthand" | automated | covered |
| LC-5 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | It establishes a query container for line-count queries. | query: "the nearest container is asked, or the nearest with the name"; and every subtest that reads an answer | automated | covered |
| LC-6 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | And for those only: alone, it isn't a container for size queries (or container units) or scroll-state queries. With `scroll-state` it is one for both. | containment: "line-count alone isn’t a container for size queries", "line-count alone isn’t a container for scroll-state queries, and scroll-state line-count is one for both" | automated | covered |
| LC-7 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | A container without `line-count` isn't one for line-count queries. | query: "only containers with line-count answer, and one container answers the whole condition" | automated | covered |
| LC-8 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | It applies style containment to the principal box. | containment: "style containment: counters", "style containment: quotes" | automated | covered |
| LC-9 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | It applies inline-size containment, on the container's own inline axis. | containment: "inline-size containment, and no size containment in the block axis", "inline-size containment is on the container’s own inline axis"; base: "the container has inline-size containment" | automated | covered |
| LC-10 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | Combined with `size`, size containment. | containment: "size line-count applies size containment", "each combination with line-count answers line-count queries" | automated | covered |
| LC-11 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | The box establishes an independent formatting context. | containment: "the container establishes an independent formatting context" | automated | covered |
| LC-12 | [#container-type](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#container-type) | Derived: "as with inline-size", there is no layout, paint, or block-axis size containment. | containment: "the container has no layout or paint containment", "inline-size containment, and no size containment in the block axis" | automated | covered |
| LC-13 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | `line-count()` is written in the condition of an `@container` rule, with the grammar of `scroll-state()`: a feature, or `and`, `or`, and `not` of conditions in parentheses. | query: "and, or, and not in the parentheses", "conditions that aren’t in the grammar, and their negations, don’t match" | automated | covered |
| LC-14 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | Its one feature is `lines`, an `<integer>`. | query: "integers: negative, signed, zero, and calc()", "conditions that aren’t in the grammar, and their negations, don’t match" | automated | covered |
| LC-15 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | Type: range. Comparisons on either side or both, a plain value, and `min-` and `max-`. | query: "a comparison after the name", "a comparison before the name", "two comparisons", "a value, and the min- and max- forms" | automated | covered |
| LC-16 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | Derived (Media Queries): in a boolean context, 0 is false. | query: "line-count(lines) is true unless there are 0 lines" | automated | covered |
| LC-17 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | Derived: names are ASCII case-insensitive. | query: "the names are case-insensitive" | automated | covered |
| LC-18 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | Derived (css-conditional-5): an unknown feature or a malformed condition is unknown, and so is its negation; `lines` is only a feature inside `line-count()`. | query: "conditions that aren’t in the grammar, and their negations, don’t match" | automated | covered |
| LC-19 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | Derived: it combines with size, style, and scroll-state queries, names, lists, and nested rules, and one container answers a whole condition. | query: "line-count() with size and style queries in one condition", "line-count() with a scroll-state query in one condition", "a list of conditions", "nested @container rules", "the nearest container is asked, or the nearest with the name", "only containers with line-count answer, and one container answers the whole condition" | automated | covered |
| LC-20 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | Derived (CSSOM): the condition serializes so that it gives the same answer. | parsing: "@container line-count() is parsed and serialized", "a serialized line-count() condition gives the same answer as the original" | automated | covered |
| LC-21 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | "The value of lines is the base line count of the container." | as #base below; query: "a comparison after the name" | automated | covered |
| LC-22 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | "A query for a container that isn't a block container is unknown, so neither it nor its negation matches." The container is still the one that is asked. | query: "a flex container isn’t a block container, so neither a query nor its negation matches" and the same for "an inline flex container", "an inline grid container", "a grid container", "an inline box", "a display: contents element", "a display: none element", and "a table row"; "an unknown line-count() combined with a size query, and a container that changes display"; counting: "a flex container has no line count" | automated | covered (tables, cells, and multicol containers: Ambiguities 2 and 3) |
| LC-23 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | Any block container answers, block-level or not. | query: "a container that is a block container answers: display: flow-root", and the same for "display: list-item", "display: inline-block", "float: left", "position: absolute", and "overflow: auto" | automated | covered |
| LC-24 | [#query](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#query) | "The rules apply to what is inside the container and not to the container itself"; derived: its pseudo-elements ask it. | query: "the rules apply inside the container, and to its pseudo-elements, not to the container itself" | automated | covered |
| LC-25 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | A block container's own line boxes count. | counting: "one line", "no lines", "forced breaks", "wrapping", "different sizes on one line", "a tight line height"; lines: "a line that is exactly as wide as the container doesn’t wrap", "text wraps where the container’s content box ends", "white-space: nowrap", "a word that breaks over three lines", "direction: rtl", "twenty lines", "a container with 300 lines", "a line made tall by its content counts once"; boxes: "a ruby annotation is part of its line" | automated | covered |
| LC-26 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | Plus those of each in-flow, block-level child that is a block container, recursively, anonymous blocks and generated boxes included. | counting: "blocks inside", "nested blocks, and an anonymous one", "text around a block"; boxes: "lines in anonymous blocks count, at every depth", "list items count", "relatively and sticky positioned boxes are in flow, so their lines count", "the children of a display: contents element count", "lines in a shadow tree and its slotted content count", "lines in generated content that is block-level count", "inline generated content is part of its line, and makes one alone" | automated | covered |
| LC-27 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | "Whether or not the child establishes an independent formatting context." | counting: "a block that is an independent formatting context counts"; boxes: "a child that establishes a formatting context counts: display: flow-root" and the same for `overflow: auto`, `contain: layout`, `container-type: inline-size`, `container-type: line-count`, and `contain: size; height: 5px` | automated | covered |
| LC-28 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | "Phantom line boxes don't count", as css-inline-3 defines them; a line with inline padding, a forced break, preserved white space, or an atomic inline isn't one. | boxes: "a line with only an empty inline box is a phantom line box", "a line with only an absolutely positioned box is a phantom line box", "a line with only a float is a phantom line box", "a line with only collapsed white space is a phantom line box", "an empty inline box after a forced break is on a phantom line box", "a container with only a phantom line box has 0 lines", "an empty inline box with inline padding makes a line that counts", "a line with only a forced break counts", "an empty line between two forced breaks counts", "a preserved newline at the end adds no line", "a line with only preserved white space counts", "a line that holds only an empty inline-block counts" | automated | covered |
| LC-29 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | "Lines that aren't shown do count: those after the clamp point of line-clamp." | counting: "lines after the clamp point count"; lines: "-webkit-line-clamp on a child: the lines after the clamp point count", "-webkit-line-clamp on a child with blocks in it: the lines after the clamp point count", and the same two for "line-clamp" | automated | covered |
| LC-30 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | "… and those that overflow clips"; derived: also lines hidden in other ways or with no height. | counting: "lines that are clipped count", "display: none"; lines: "lines that the container clips count", "lines that aren’t shown count: visibility: hidden" and the same for `opacity: 0`, `height: 0; overflow: clip`, `height: 20px; overflow: scroll`, `clip-path: inset(50%)`, and `transform: scale(0)`; "lines with no height count", "an element with no box has no lines" | automated | covered |
| LC-31 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | Derived: it is a count of lines, not a height divided by a line height. | lines: "margins, borders, padding, and min-height add no lines", "different line heights", "the container’s own height doesn’t matter" | automated | covered |
| LC-32 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | Lines in floats and absolutely positioned boxes don't count. | counting: "floats don’t count", "absolutely positioned boxes don’t count"; boxes: "a float in an inline box adds no line", "blocks nested in a float don’t count", "a fixed box is out of flow, so its lines don’t count" | automated | covered |
| LC-33 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | Lines in tables and in flex and grid containers don't count. | counting: "flex containers don’t count", "grid containers don’t count"; boxes: "blocks and text in a flex or grid container don’t count, at any depth", "lines in a table don’t count", "lines in a table’s caption don’t count", "lines in a table cell with no table around it don’t count", "a flex container in an inline box adds no line" | automated | covered (captions: Ambiguity 11) |
| LC-34 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | Lines in inline blocks don't count, and "a line that holds an inline block counts once"; derived: so with any atomic inline. | counting: "an inline block counts as part of its line"; boxes: "a line that holds an inline-block box counts once, and the lines in the box don’t count" and the same for "inline-flex", "inline-grid", and "inline-table" | automated | covered |
| LC-35 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | "In a container that is broken over columns …, the lines of every fragment count." | fragments: "the lines of every fragment of the container count", "the lines of blocks inside a broken container count, each once", "a query that changes how a container is broken" | automated | covered |
| LC-36 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | "… or pages." | manual step 2; the columns subtests are the nearest automated check | manual | untestable automatically here: the runner has no print tests |
| LC-37 | [#counting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#counting) | "In a block with a block in an inline box, the lines before, in, and after the block all count." | counting: "a block in an inline box"; boxes: "the lines before, in, and after a block in an inline box count", "a block in an inline box isn’t itself a line", "two blocks in nested inline boxes", "a block in an inline box that establishes a formatting context" | automated | covered |
| LC-38 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | It is counted "at its final inline size". | base-queries: "the container’s final inline size: a flex item that gets the space that is left" and the same for "a flex item that shrinks", "a grid item", "a percentage", "a max-width", "a table cell’s content", "set by a size query on a container around it", and "beside a scrollbar" | automated | covered (the container's own scrollbar: Ambiguity 4) |
| LC-39 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "With the styles its contents have if every container line-count query on this container is unknown": rules that shrink, hide, or add text don't change the answer. | base: "styles that make the text fit don’t turn the query off", "lines that the query hides still count", "lines that the query adds don’t count"; base-queries: "a style query that depends on a line-count query’s rule", "a query’s rules can add generated content" | automated | covered |
| LC-40 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | Unknown, not false: a negated query doesn't apply in the base styles, and `unknown or true` does. | base: "a negated query"; base-queries: "the base styles don’t have the rules of a query that matches few lines: not line-count(lines > 1)" and the same for `line-count(not (lines > 1))`, `line-count(lines < 2)`, and `not (line-count(lines > 1) or line-count(lines > 2))`; "a line-count query is unknown in the base styles, and a condition that is true all the same applies there" | automated | covered |
| LC-41 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "With every other query … evaluated as usual." | base-queries: "the base styles have the rules of a size query on the container", "the base styles have the rules of a style query on the container", "the base styles have the rules of a media query" | automated | covered (scroll-state queries aren't checked in the base styles: Ambiguity 5) |
| LC-42 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "… including line-count queries on containers inside it and around it." | base: "a container inside another uses the outer one’s answer"; base-queries: "the outer container’s base styles have the rules of queries on a container inside it", "the inner container’s base styles have the rules of queries on a container around it", "an outer query changes the inner container’s width, and the inner query adds a line", "three nested containers, each with an answer that depends on the one inside", "a query’s rules can make an element inside a line-count container" | automated | covered |
| LC-43 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "A container has one base line count in each layout", for all its queries. | base-queries: "every query on a container is given the same base line count" | automated | covered |
| LC-44 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | It is found before the queries are evaluated, and the contents are laid out again: the answer isn't a frame late. | changes: "the answer is there in the same layout as the content", "the answer follows each change in the same layout", "no frame shows the base styles of a query that matches"; manual step 1 | automated + manual | covered |
| LC-45 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "The result doesn't depend on what the page looked like a moment ago." | changes: "the answer doesn’t depend on the text there was before", "the answer doesn’t depend on the width there was before", "text that the query’s rule hides is still counted, and comes back", "rules, the container type, and the container’s box come and go"; base: "the count follows the text, the width, and the font" | automated | covered |
| LC-46 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "There's no limit on the properties that the rules can set." | base-queries: "a query’s rules can set display" and the same for `font-size`, `padding-left`, `white-space-collapse`, `text-wrap-mode`, `writing-mode`, `float`, `position`, `width`, `letter-spacing`, `line-height`, and `container-type` | automated | partly: a sample of the properties |
| LC-47 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | What it costs: at most two layouts for a container, four for one in another, 16 at the nesting limit, none extra without a query (a note). | — | — | n/a (a note; script can't count layouts) |
| LC-48 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "If it were shown there and hidden by a query, its own line would count": a button that is a block has a line. | boxes: "the line of a button that is a block counts" | automated | covered |
| LC-49 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "Transitions and animations started by a line-count query's rules don't affect the base line count." | animations: "a transition that a query’s rule starts doesn’t affect the count", "an animation that a query’s rule starts doesn’t affect the count" | automated | covered (the transition back: Ambiguity 6) |
| LC-50 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | "An animation that runs in the base styles does, at its current value." | animations: "an animation in the base styles affects the count", "an animation that script starts affects the count" (derived: the spec doesn't name script's animations) | automated | covered |
| LC-51 | [#base](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#base) | Derived (css-transitions): the base styles are never the computed style, so finding the count starts no transition and restarts no animation. | animations: "finding the base line count starts no transitions", "an animation that a query’s rule starts isn’t restarted when the lines are counted again" | automated | covered |
| LC-62 | [#nesting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#nesting) | With four or more ancestors that have `line-count` in their computed `container-type`, a container has no base line count, so a query for it is unknown. | base-queries: "a container with four line-count containers around it has no line count", "only ancestors whose container-type includes line-count are counted, and the count follows changes" | automated | covered |
| LC-63 | [#nesting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#nesting) | It is still the query container, so a query doesn't look further out, and it has the same containment. | base-queries: "a container with four line-count containers around it has no line count" | automated | covered |
| LC-64 | [#nesting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#nesting) | The ancestors are those in the flat tree, and are counted whether or not they are block containers and whether or not a query asks for them. | base-queries: "an ancestor that isn’t a block container counts toward the limit", "the ancestors in the flat tree are counted" | automated | covered |
| LC-52 | [#interaction](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#interaction) | `line-clamp` on a child: `lines > 3` with a clamp at 3 asks "is anything cut off?". | lines: "-webkit-line-clamp on a child: the lines after the clamp point count", "line-clamp on a child: the lines after the clamp point count"; native demo | automated + demo | covered |
| LC-53 | [#interaction](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#interaction) | On the container itself, the contents are cut off after the clamp point, and still count. | lines: "-webkit-line-clamp on the container itself: the lines after the clamp point count", "line-clamp on the container itself: the lines after the clamp point count" | automated | covered |
| LC-54 | [#interaction](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#interaction) | `text-wrap: balance` and `pretty`: "the lines are counted as they are laid out". | lines: "text-wrap: balance: the lines are counted as they are laid out" and the same for `pretty` and `stable` | automated | covered |
| LC-55 | [#interaction](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#interaction) | When a web font loads, the count can change. | changes: "the count follows a font that loads" | automated | covered |
| LC-56 | [#interaction](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#interaction) | "Line boxes are counted in the same way in every writing mode." | counting: "vertical-rl", "vertical-lr"; lines: "writing-mode: vertical-rl" and the same for `vertical-lr`, `sideways-rl`, and `sideways-lr`; "a child with another writing mode counts" | automated | covered |
| LC-57 | [#interaction](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#interaction) | There is no unit for a number of lines. | — | — | n/a (nothing to test) |
| LC-58 | [#cssom](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#cssom) | No API is added; "a script can listen for a change by transitioning a custom property that the query sets". | animations: "a script can listen for a change with a transition of a custom property" | automated | covered |
| LC-59 | [#privacy](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#privacy) | "It counts only text in the document, and not in frames." | boxes: "a line that holds a frame counts once, and the lines in the frame don’t count", "a block-level replaced element has no lines" | automated | covered |
| LC-60 | [#a11y](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#a11y) | Non-normative: the query answers for the user's own font and size. | manual step 3 | manual | untestable automatically: script can't change the user's text size |
| LC-61 | [#intro](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#intro), [#open](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#open), [#alternatives](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#alternatives) | Introduction, open questions, and alternatives. | native demo "“Show more” shows only when something is cut off" (the first example) | demo | n/a (informative) |

## Changes to existing subtests (needs owner approval)

None was renamed, and no assertion was removed or loosened.

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| counting: "a flex container has no line count" | Checked that no query matches in a flex container. | First checks that the same container has two lines while it is a block container, then makes it a flex container. | Vacuous: it passed without the feature. Removed from baseline-passes.json. |
| counting: "no lines" | Checked that no query for 1 or more lines matches an empty container. | First checks that it has one line, then removes the text. | As above. |
| parsing: "@container line-count() is parsed and serialized" | Compared `containerQuery` with the text. | First checks that `line-count(lines = 2)` matches a container with two lines (so it is now a `promise_test`). | Vacuous: an unknown condition keeps its text too. Removed from baseline-passes.json. |
| Every subtest in counting and base, and the one above | Most assertions had no message. | Messages say what the spec expects, and the section. | Messages only. |

## Polyfill expected failures

169 of 225 subtests pass with the polyfill; [expected-failures.json](../polyfill/expected-failures.json) lists the other 56 (3 before this work).
None is a limit of script: the reference model below is a script, and passes all of them. Numbers are the differences in the
[proposal README](../README.md#polyfill).

| Subtests | Label | Why |
| --- | --- | --- |
| parsing: all 12 | polyfill gap | CSSOM, `CSS.supports()`, and `@supports` don't know the value (5). |
| changes: "rules, the container type, and the container’s box come and go" | polyfill gap | It sets `el.style.containerType` (5). |
| changes: "the answer is there in the same layout as the content", "the answer follows each change in the same layout", "no frame shows the base styles of a query that matches" | polyfill gap | The answer comes at the next frame (6). |
| animations: the 5 that fail | polyfill gap | Lines are counted on the live contents, so transitions restart, and an animation moved by script isn't noticed (3). |
| boxes: "an empty inline box with inline padding makes a line that counts", "a line that holds only an empty inline-block counts", "lines in a shadow tree and its slotted content count", "lines in generated content that is block-level count", "inline generated content is part of its line, and makes one alone" | polyfill gap | Only rectangles of text and of boxes with a size, in the light tree, are read (2). |
| lines: the three "line-clamp" subtests | not run | They need a browser with unprefixed `line-clamp`, and report PRECONDITION_FAILED in one without it. With Chrome's `CSSLineClamp` feature on, they pass with the polyfill (4). |
| query: the 8 "… isn’t a block container, so neither a query nor its negation matches", "an unknown line-count() combined with a size query, and a container that changes display". base-queries: the 3 with `not` that fail, "a line-count query is unknown in the base styles, and a condition that is true all the same applies there" | polyfill bug | A style query for a property with no value is false, not unknown, so its negation matches (7). |
| query: "conditions that aren’t in the grammar, and their negations, don’t match" | polyfill bug | `lines > 1.5` is accepted (8). |
| query: "only containers with line-count answer, and one container answers the whole condition". containment: "line-count alone isn’t a container for size queries" | polyfill bug | The number is an inherited property, and the container is an `inline-size` one (9). |
| fragments: all 3 | polyfill bug | A line in a new column isn't below the last one, so it isn't counted (10). |
| base-queries: "the outer container’s base styles have the rules of queries on a container inside it" | polyfill bug | The outer container is counted before the inner one has an answer (11). |
| base-queries: "a container with four line-count containers around it has no line count", "only ancestors whose container-type includes line-count are counted, and the count follows changes", "an ancestor that isn’t a block container counts toward the limit", "the ancestors in the flat tree are counted" | polyfill gap | The polyfill has no nesting limit (13). |
| boxes: "lines in a table cell with no table around it don’t count". lines: "lines with no height count", "lines that aren’t shown count: transform: scale(0)" | polyfill bug | (12) |

## Mutation check

The polyfill fails too many subtests to test them, so a reference model was written in a scratch folder (it isn't in
the repository): a script that evaluates whole conditions with three values, counts lines on a copy of the container,
settles nested containers from the outside in, and wraps CSSOM and the layout getters.

It passes all 225 subtests, the three "line-clamp" ones in Chrome with `CSSLineClamp` on. Each broken variant below is
caught (the number is how many more subtests fail).

| Mutant | Caught by |
| --- | --- |
| No style containment | "style containment: counters" (2) |
| Layout containment added | "the container has no layout or paint containment" (1) |
| Size containment instead of inline-size | "the base styles have the rules of a style query on the container" (20) |
| `line-count` alone also answers size queries | "line-count alone isn’t a container for size queries" (2) |
| No independent formatting context | "the container establishes an independent formatting context" (1) |
| An `inline-size` container is asked too | "only containers with line-count answer, and one container answers the whole condition" (1) |
| A flex container is skipped, and the one around it asked | "a flex container isn’t a block container, so neither a query nor its negation matches" (8) |
| A flex container has 0 lines, instead of being unknown | "rules, the container type, and the container’s box come and go" (9) |
| A malformed condition is false, so its negation matches | "conditions that aren’t in the grammar, and their negations, don’t match" (1) |
| `lines > 1.5` is accepted | "conditions that aren’t in the grammar, and their negations, don’t match" (1) |
| `line-count(lines)` is always true | "line-count(lines) is true unless there are 0 lines" (1) |
| The count is the height divided by the line height | "an animation in the base styles affects the count" (44) |
| Lines in child blocks don't count | "a transition that a query’s rule starts doesn’t affect the count" (154) |
| Children that establish a formatting context are skipped, as `max-lines` does | "the outer container’s base styles have the rules of queries on a container inside it" (20) |
| Flex, grid, and table contents count | "a flex container in an inline box adds no line" (11) |
| Floats count | "a line with only a float is a phantom line box" (4) |
| Lines in inline blocks count | "a line that holds an inline-block box counts once, and the lines in the box don’t count" (5) |
| Phantom line boxes count | "a transition that a query’s rule starts doesn’t affect the count" (134) |
| A block in an inline box is counted as a line of its own (Blink has a line box for it) | "the lines before, in, and after a block in an inline box count" (6) |
| Only lines that show count | "line-count alone isn’t a container for scroll-state queries, and scroll-state line-count is one for both" (9) |
| Only the first fragment counts | "the lines of every fragment of the container count" (3) |
| The lines that show now are counted | "a transition that a query’s rule starts doesn’t affect the count" (32) |
| The answer is kept until the lines that show pass it (hysteresis) | "a transition that a query’s rule starts doesn’t affect the count" (14) |
| The answer comes a frame late | "the answer is there in the same layout as the content" (3) |
| Queries see 0 lines in the base styles, so negated ones apply | "the base styles don’t have the rules of a query that matches few lines: not line-count(lines > 1)" (5) |
| Rules with `line-count()` are skipped whole in the base styles | "a line-count query is unknown in the base styles, and a condition that is true all the same applies there" (1) |
| Queries on inner containers are unknown in the outer one's base styles | "the outer container’s base styles have the rules of queries on a container inside it" (2) |
| Animations from a query's rules run in the base styles | "a transition that a query’s rule starts doesn’t affect the count" (2) |
| No animation runs in the base styles | "an animation in the base styles affects the count" (2) |
| `size line-count` never answers | "each combination with line-count answers line-count queries" (1) |
| A query that names a container that doesn't exist is false, so its negation matches | "the nearest container is asked, or the nearest with the name" (1) |
| Each count restarts the animations of a query's rules | "an animation that a query’s rule starts isn’t restarted when the lines are counted again" (1) |
| An inline grid container answers | "an inline grid container isn’t a block container, so neither a query nor its negation matches" (1) |
| Finding the count starts transitions | "finding the base line count starts no transitions" (1) |
| No nesting limit | "a container with four line-count containers around it has no line count" (4) |
| The nesting limit is one level less, or one more | "a container with four line-count containers around it has no line count" (4 each) |
| Only block containers count toward the nesting limit | "an ancestor that isn’t a block container counts toward the limit" (1) |
| The nesting limit counts the ancestors in the DOM, not the flat tree | "the ancestors in the flat tree are counted" (1) |

## Ambiguities and possible problems in the spec

Listed for the editor. The spec is unchanged, except for 10. None of these is asserted, except the order in 1.

1. **The order of the keywords.** "New values: line-count" doesn't say where it goes in the grammar, so its place in a serialized value isn't
   defined. Three subtests from before this work, and those added beside them, expect it last (`inline-size line-count`, `scroll-state line-count`).
2. **Multicol containers.** css-multicol-1 calls one a block container whose contents are "multicol lines", block-level boxes that aren't block containers. So
   the lines in a container that has `columns` itself, or in a child that has, don't clearly count. They probably should.
3. **Tables and cells as containers.** A table's principal box, its wrapper, is a block container in CSS 2, and so is a table cell, but
   inline-size containment has no effect on either, so their width can depend on their text.
4. **The container's own scrollbar.** With `overflow: auto`, a query's rules can remove or add the scrollbar, and so change the inline size after
   the count. "Final inline size" could mean either.
5. **Scroll-state queries in the base styles.** They are "evaluated as usual", but use a snapshot, and the base layout can have other scroll
   ranges. A rule for `scrollable` that changes the count could still take a frame to settle.
6. **The transition back.** When a query stops matching, a transition in the base styles runs from the query's value to the base one. It isn't said
   whether it is "started by a line-count query's rules". Also, the last sentence of #base covers animations in the base styles, but doesn't name transitions there.
7. **Skipped and discarded contents.** Lines in a `content-visibility: hidden` child, in a closed `details`, or after a `continue: discard` point aren't mentioned.
8. **Boxes with internal boxes.** A rendered `legend`, a block-level `textarea`, and an empty list item with an outside marker aren't settled. A block-level
   button is, by #base.
9. **`var()` in the condition**, and which element relative values refer to, isn't said. css-conditional-5 says it only for size and style queries.
10. **An outer query and its cost.** Settled: the cost is 2 to the power of the depth, so [#nesting](https://arronei.github.io/CSS-Additions/line-count-queries/spec/#nesting) now sets a limit of four levels.
11. **Captions.** By the definition of the line count, a caption counts: a table's wrapper box is a block-level block container, and the caption is a block
    container in it. The list below the definition says that lines in tables don't count. The caption subtest follows the list.
12. **"Final inline size" can depend on the query.**

    Inline-size containment doesn't prevent it: a rule that makes the contents taller can give a scroller around the
    container a scrollbar, which makes the container narrower and can add a line, so that the rule no longer matches.

    "At its final inline size" and "doesn't count again after that" can't both hold then. It could be the inline size
    at the time of the count, whatever happens later. No test covers this.
13. **Animations of another container's query.** "A line-count query's rules" covers every line-count query, but queries on containers inside and
    around this one are "evaluated as usual" in the base styles, which includes their animations.
14. **An animation in the base styles that a query's rule replaces** has no current value to use, for example with `animation: none` or `display: none`.
15. **"In each layout."** An inner container can have one count in the base layout of the outer one, and another in the final layout.
16. **"Exactly 'is anything cut off?'"** holds if the clamped child has all of the container's lines and only lines are cut off.
17. **Pages of different widths** give a broken container more than one final inline size.
