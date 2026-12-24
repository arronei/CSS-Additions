# Scroll synchronization polyfill

A working JavaScript implementation of [Scroll synchronization](../spec/index.bs). It exists to show that the spec's
behavior is useful. It isn't meant as a production library.

| File | What it is |
| --- | --- |
| [scroll-sync.js](scroll-sync.js) | The polyfill. One script, no dependencies, no build step. |
| [demo.html](demo.html) | The polyfill demo: a diff, repeated diffs, an editor and preview, and a frozen header row and column. The [native demo](../demo/) uses no polyfill. |
| [test.html](test.html) | Self-checking tests of the polyfill. |
| [expected-failures.json](expected-failures.json) | The [conformance tests](../tests/) that fail with the polyfill. |
| [varying-results.json](varying-results.json) | The one conformance test whose result with the polyfill depends on timing. |

[The proposal's README](../#polyfill) says how to use it and how it works.

## Where the polyfill differs from the spec

"Limit of script" means a script can't do it, and "polyfill gap" that it could but this one doesn't. The numbers are the
conformance subtests that fail for it: 100 of 244 in all.
[tests/REQUIREMENTS.md](../tests/REQUIREMENTS.md#polyfill-expected-failures) names them. None is a limit of script: the
tests can't see the one real limit, in 2.

1. **The CSSOM doesn't know the properties** (polyfill gap; 75). It reads `<style>` elements, `<link>` style sheets, and
   `style` attributes. `el.style.setProperty()`, `CSS.supports()`, `getComputedStyle()`, `insertRule()`, and animations
   don't work with them. `@import`ed and constructed style sheets aren't read.
2. **The group moves when the `scroll` event fires**, a frame later than the spec says (polyfill gap; 4). Right after
   `a.scrollTop = 100` the others haven't moved, two scrolls in one task count as one, and the source's `scroll` event
   comes before the others'. A script could wrap the scroll methods. It can't put the group in the same frame as a
   user's scroll in a browser that scrolls on a separate thread (limit of script; no test can see it, so a person
   checks it).
3. **A pane that follows, or is stopped at its end, still snaps** (polyfill gap; 5).
4. **The wheel and keys do nothing at the end of a pane** (polyfill gap; 4). The page scrolls instead of the longer panes,
   and a scroll by more than the pane can move counts only as far as the pane moved.
5. **Shadow trees aren't read**, so `::part()` and `:host` don't join a group, and the scope is found in the DOM tree,
   not the flat tree (polyfill gap; 7).
6. **It guesses what caused a scroll** (polyfill gap; 1). A scroll within 200 milliseconds of a wheel, touch, or key
   event counts as a scroll by a distance, even if a script made it. Scrollbar buttons count as scrolls to a position.
7. **Joining and layout changes are handled when it next looks at the page**: in an animation frame after a DOM change, a
   resize, or a scroll that layout caused, or in `ScrollSync.update()`, not in every frame (polyfill gap; 1, and the
   varying result, not counted in the 100). A change it can't see, such as a `:hover` rule that changes a name, isn't
   noticed.
8. **Scroll anchoring stays on** in synced panes (polyfill gap; 3). A pane that follows is lined up again. The pane that
   was scrolled last keeps its adjustment, and the others line up with it.

A `scroll` event doesn't say which axes moved, so it compares each pane with the offsets it saw last. It also reads
every element's style on each change, which is slow on a big page.
