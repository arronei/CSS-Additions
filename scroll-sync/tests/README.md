# Scroll synchronization: tests

Conformance tests for the [Scroll synchronization spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../polyfill/).
These are in [web-platform-tests](https://web-platform-tests.org/) format, so they run from a WPT server or this
repository's runner: [Running the tests](../../tests/) says how.

- [REQUIREMENTS.md](REQUIREMENTS.md) lists every testable requirement in the spec, the subtests that check it, what is
  manual or untestable, and the choices in the spec that could go the other way.
- [baseline-passes.json](baseline-passes.json) lists the only subtests that pass in a browser without the feature: 21
  invalid values that are never set, and one check that elements with none of the properties scroll on their own. Every
  other subtest first checks that the group moves, so it fails without the feature. If another one passes there, that
  subtest is broken: `node tools/run-tests.mjs --baseline scroll-sync`, in a stock Chrome, fails and names it.
- With the polyfill (`--polyfill`), 100 of 244 subtests fail, as
  [polyfill/expected-failures.json](../polyfill/expected-failures.json) lists. All are a **polyfill gap** (a script could
  do it, and the polyfill doesn't): the CSSOM doesn't know the properties (75), shadow trees aren't read (7), a pane that
  follows still snaps (5), the group moves a frame late (4), the wheel and keys do nothing at the end of a pane (4),
  scroll anchoring stays on (3), an element that joins in an animation frame waits for the next (1), and it guesses what
  caused a scroll (1). None is a **limit of script**. One more subtest depends on timing with the polyfill, so
  [polyfill/varying-results.json](../polyfill/varying-results.json) accepts either result. The
  [polyfill README](../polyfill/README.md#where-the-polyfill-differs-from-the-spec) says more.
- [support/reference-model.js](support/reference-model.js) is **not a polyfill**, and no test or page loads it: it is the
  reference model of the spec that the mutation check in REQUIREMENTS.md swaps in for the polyfill, to check that the
  tests pass for a correct implementation and catch broken ones.
- To see the behavior by hand, open the demos:

| Demo | What it shows |
| --- | --- |
| [Native demo (no polyfill)](../demo/) | The browser's own implementation only. Each behavior is checked by script where script can see it, and by eye where it can't. Without the feature, the banner says so and nothing passes. |
| [Polyfill demo](../polyfill/demo.html) | A diff, repeated diffs, an editor and preview, and a frozen header row and column, in any browser. It doesn't check a native implementation. |

## Manual tests

- [scroll-sync-user-scrolling-manual.html](scroll-sync-user-scrolling-manual.html): what only a person can do or see. The
  panes move in the same frame with the wheel, a fling, a scrollbar, the keyboard, and find-in-page; a pane that follows
  isn't snapped; touch panning, a scrollbar button, the thumb, and an animated wheel notch on a pane stopped at its end;
  and panning a pinch-zoomed page. The page first checks by script that a group moves, and turns its Pass and Fail
  buttons off in a browser without the feature.

## Automated tests

Select a test to read it. Each assertion message says what the spec expects and which section says so. They share
[support/fixture.js](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/support/fixture.js). The viewport's
tests are in files of their own, because each one needs a root element or a body of its own.

| Test | What it checks |
| --- | --- |
| [scroll-sync-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-parsing.html) | scroll-sync-name, scroll-sync-axis, scroll-sync-mode, scroll-sync-scope, and the scroll-sync shorthand accept their grammars and nothing else: dashed names only, no none in a list, and the shorthand's name, axis, mode order. An invalid value leaves an earlier valid one in place. |
| [scroll-sync-computed.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-computed.html) | The computed values are as specified, with lists neither trimmed nor repeated. None of the properties is inherited. The shorthand sets the three longhands, filling in both and offset. |
| [scroll-sync-animation.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-animation.html) | The animation type of every property is discrete: an animation goes from one value to the other halfway. |
| [scroll-sync-groups.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-groups.html) | Members with the same name scroll together, before the scroll returns, on the axes their entries cover: one group per axis, the later entry winning, and x and y. scroll-sync-scope keeps a name in its subtree, proportional needs both members, only the axes that moved are copied, targets stop at their ends, aren't snapped, and don't scroll the source back. A media query can turn syncing off. Names are tree-scoped, and ::part() can join a pane in a shadow tree to a page group. |
| [scroll-sync-axes.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-axes.html) | Each entry covers the logical axes that its axis gives, in the element's own writing mode. Offsets are measured from the start edges, and axes are matched between members by their logical names. The axis list is repeated or cut to the length of the name list, and the last entry that covers an axis gives its group. |
| [scroll-sync-modes.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-modes.html) | Two members keep the same proportion of their scroll ranges only if the entries that give each its group name on that axis are both proportional. Otherwise they keep the same offset. |
| [scroll-sync-scope.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-scope.html) | Two elements are synced only if they have the same sync scope for the name: the nearest inclusive ancestor in the flat tree whose scroll-sync-scope is all or lists the name. The names in both properties are tree-scoped. |
| [scroll-sync-one-document.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-one-document.html) | A group contains elements of one document. A pane, or the page, in a frame with the same name takes no part. |
| [scroll-sync-synchronizing.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-synchronizing.html) | The members of a group are moved in tree order while the source is scrolled, each at most once, instantly, and only if they aren't in place already. They fire scroll and scrollend, and elements without a synced box are skipped. |
| [scroll-sync-triggers.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-triggers.html) | A scroll moves the group whatever caused it: the scroll methods, scrollIntoView(), focus, fragment navigation, the keyboard, the wheel, and layout that clamps the member scrolled last. With real wheel and key input. |
| [scroll-sync-group-position.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-group-position.html) | A member stopped at its end moves the group by the distance the user scrolls it, and a scroll to a position on it puts the group there. An element that joins a group is moved to the group's position at the next frame, and when a whole group forms at once, the others move to the member scrolled last. When a member's content changes size, the group lines up again with the member that was scrolled last. Scroll anchoring doesn't run in synced panes. The first subtest sends a trusted wheel scroll with `testdriver.js`, so run it with `./wpt run`. |
| [scroll-sync-held.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-held.html) | A member stopped at its end remembers the group's position, on each axis. A scroll by a distance on it, with the wheel or the keyboard, moves the group by that distance, and any other scroll puts the group at its new offset. The held offset is dropped when the member's range reaches it, and when its group name, its sync scope, or its box changes. |
| [scroll-sync-held-user-input.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-held-user-input.html) | The wheel, the arrow keys, and the page keys on a member stopped at its end move the group by the distance scrolled, either way, up to the end of the longest member. The Home key puts the group at the start. With real wheel and key input, so run it with `./wpt run`. |
| [scroll-sync-joining.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-joining.html) | At the next rendering update after an element joins a group, it is moved to the group's position, which the leader gives: the settled member scrolled most recently on that axis, or the first in tree order. If the whole group forms at once, the leader of all of them stays. The scroll that lines the group up doesn't change the leader. |
| [scroll-sync-layout-changes.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-layout-changes.html) | When a member's maximum scroll offset changes, the member that was scrolled last stays still and the others are lined up with it again, on that axis. A member that is clamped moves no one, unless it was scrolled last, and one with nothing to scroll doesn't lead. |
| [scroll-sync-snap-and-anchor.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-snap-and-anchor.html) | A member that follows isn't snapped on the axis it follows on, not even when its content changes. The member that was scrolled last snaps as usual, and the others follow it. Scroll anchoring doesn't run in a box synced on its block axis, and runs as usual in every other box, without making it the leader. |
| [scroll-sync-viewport.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-viewport.html) | The properties on the root element apply to the viewport. The viewport follows at once even with `scroll-behavior: smooth`, fires its `scroll` event at the document, isn't scroll anchored, and leaves the group when the name goes. |
| [scroll-sync-viewport-quirks.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-viewport-quirks.html) | In quirks mode too, the synced box of the root element is the viewport, although `document.scrollingElement` is the body. |
| [scroll-sync-viewport-body.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-viewport-body.html) | The synced box of the document element is the viewport, and the properties on the body element don't apply to it. |
| [scroll-sync-viewport-joining.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-viewport-joining.html) | When the root element gets a group name, the viewport joins that group and is moved to its position. |
| [scroll-sync-viewport-writing-mode.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-viewport-writing-mode.html) | The viewport's axes are those of the principal writing mode, which comes from the body element. |
| [scroll-sync-examples.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-examples.html) | The style sheets in the spec's examples do what the examples say. |
| [scroll-sync-example-minimap.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-example-minimap.html) | With scroll-sync: --page block proportional on the root element and an outline, the outline keeps the page's proportion, on the block axis only. |
