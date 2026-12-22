# CSS Event State

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft. It lets a style sheet change an attribute in the DOM, which CSS has never done, so the
limits it sets matter as much as the feature. It lives here so the idea has a definition to react to.

---

CSS can style what the user is doing now, with `:hover`, `:focus`, and `:active`, but not what the user has done. A page
that wants to remember a click listens for it in script and sets a class or an attribute. This proposal adds two
properties that do that step in a style rule:

```html
<button class="photo"><img src="harbor.jpg" alt="Enlarge: the harbor at dawn"></button>
```

```css
.photo {
  event-attribute: data-zoomed;
  event-fire: toggle click, set data-seen click, clear keydown(Escape);
}
.photo[data-zoomed] { scale: 2; }
.photo[data-seen] { outline: 2px solid gray; }
```

- **An item is an action, an optional attribute, and an event.** The actions are `set`, `clear`, and `toggle`. An item
  that names no attribute changes the one that `event-attribute` names.
- **There is no cycle.** Computing styles never changes an attribute. An event does, once, after it is dispatched, and
  the attribute then stays until something removes it.
- **Only `data-*` attributes can be changed.** A style sheet can't remove `sandbox` from an `<iframe>` or add `disabled`
  to a button.
- **Only events that the user causes count:** `click`, `dblclick`, `change`, `focusin`, `focusout`, `pointerenter`,
  `pointerleave`, and `keydown()` with one of a list of keys. Keys that type text aren't in the list, because a style
  sheet could use them to send what the user types to a server.
- **It behaves like a default action.** Events from descendants count, a link or a button in a card keeps its clicks to
  itself, only the nearest of nested cards toggles, and `preventDefault()` stops the change.
- **It's for presentation, not for widgets.** Assistive technology can't know what a `data-*` attribute means. Use
  `<details>`, a popover, or a checkbox for something that opens or is pressed.
- **Related work:** [csswg-drafts#13579](https://github.com/w3c/csswg-drafts/issues/13579) proposes `state-trigger`, which
  changes custom states from [animation triggers](https://drafts.csswg.org/animation-triggers-1/). The spec
  [compares the two](spec/index.bs), and says what it learned from the withdrawn
  [CSS Toggles](https://tabatkins.github.io/css-toggle).

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A polyfill, [event-state.js](polyfill/event-state.js); the [Polyfill demo](polyfill/demo.html), with photos, messages, nested cards, and a sticker; self-checking tests, [test.html](polyfill/test.html); and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

## Polyfill

```html
<script src="event-state.js"></script>
<style>
  .photo { event-fire: toggle data-zoomed click; }
</style>
```

Browsers drop the two properties as unknown, so the polyfill renames them, in the page's `<style>` elements, same-origin
or CORS `<link>` style sheets, and `style` attributes, to custom properties that are registered as not inherited. The
cascade, media queries, `@supports`, and `var()` then work. An invalid declaration isn't renamed, so the browser drops it
as the spec asks. For each event, a listener on the window reads the computed values before the page's own listeners
run, and another makes the changes after them. The polyfill does nothing in a browser that supports `event-fire`.

To run the polyfill's own tests, from the repository's root:

```sh
node tools/run-polyfill-tests.mjs event-state
```

All 11 tests pass in Chrome 159.

The conformance tests in [tests/](tests/) also run against it: `node tools/run-tests.mjs --polyfill event-state`. 93 of
their 131 subtests pass. The other 38 are in [expected-failures.json](polyfill/expected-failures.json): 36 are in the
parsing test, which needs the real properties, and the other two are the first two limits below.

Limits:

- If a listener calls `stopPropagation()`, the change is made in a separate task just after the event, and not before
  `dispatchEvent()` or `click()` returns.
- It can't see into closed shadow trees, so a button in one doesn't keep its click.
- `el.style.eventFire`, `CSS.supports()`, and `getComputedStyle(el).eventFire` don't work, because the browser doesn't
  know the property. Set the `style` attribute instead.
- Style sheets in shadow roots, `@import`ed sheets, and constructed style sheets aren't read.
- `all: initial` and similar don't reset the properties, because `all` doesn't affect custom properties.
- `@keyframes` can set them, because custom properties can be animated. The spec's properties can't.
