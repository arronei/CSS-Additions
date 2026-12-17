# Scroll synchronization: tests

Conformance tests for the [Scroll synchronization spec](../spec/), for browsers that implement it. They test the spec,
not the polyfill, and load no polyfill. The polyfill has its own self-checking tests: see [the polyfill](../#polyfill).

## Automated tests

These use [testharness.js](https://web-platform-tests.org/writing-tests/testharness.html), so they run from a
web-platform-tests server, not from this site. [Running the tests](../../#tests) says how. None of them needs trusted
input. `support/fixture.js` has helpers that the group tests share.

| Test | What it checks |
| --- | --- |
| [scroll-sync-parsing.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-parsing.html) | scroll-sync-name, scroll-sync-axis, scroll-sync-mode, scroll-sync-scope, and the scroll-sync shorthand accept their grammars and nothing else: dashed names only, no none in a list, and the shorthand's name, axis, mode order. |
| [scroll-sync-computed.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-computed.html) | The computed values are as specified, with lists neither trimmed nor repeated. None of the properties is inherited. The shorthand sets the three longhands, filling in both and offset. |
| [scroll-sync-groups.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-groups.html) | Members with the same name scroll together, before the scroll returns, on the axes their entries cover: one group per axis, the later entry winning, and x and y. scroll-sync-scope keeps a name in its subtree, proportional needs both members, only the axes that moved are copied, targets stop at their ends, aren't snapped, and don't scroll the source back. A media query can turn syncing off. Names are tree-scoped, and ::part() can join a pane in a shadow tree to a page group. |
| [scroll-sync-group-position.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-group-position.html) | A member stopped at its end moves the group by the distance the user scrolls it, and a scroll to a position on it puts the group there. An element that joins a group is moved to the group's position at the next frame. When a member's content changes size, the group lines up again with the member that was scrolled last. Scroll anchoring doesn't run in synced panes. The first subtest sends a trusted wheel scroll with `testdriver.js`, so run it with `./wpt run`. |
| [scroll-sync-viewport.html](https://github.com/arronei/CSS-Additions/blob/main/scroll-sync/tests/scroll-sync-viewport.html) | The properties on the root element apply to the viewport. |
