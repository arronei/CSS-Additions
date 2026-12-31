# The `::tooltip` pseudo-element

**Archived on December 31, 2026.** Tooltips should use the standard [`popover=hint`](https://html.spec.whatwg.org/multipage/popover.html), opened with [`interestfor`](https://open-ui.org/components/interest-invokers.explainer/), instead. Nothing here is updated anymore, and its patch is no longer built or tested. The [last version](https://github.com/arronei/CSS-Additions/tree/aaf0279988b23275467ef0d5b8b7a8e3ca3b99ff/tooltip-pseudo) is from commit `aaf0279988`. [Other archived proposals](../archive/)

## Disclaimer

This proposal is an early draft. It follows the CSS Working Group's July 2023 resolution to standardize a
`::tooltip` pseudo-element ([csswg-drafts #8930](https://github.com/w3c/csswg-drafts/issues/8930)) and defines the
open details that resolution left, including the property list from
[#9447](https://github.com/w3c/csswg-drafts/issues/9447). In November 2026 its original author opened
[#14763](https://github.com/w3c/csswg-drafts/issues/14763), which asks whether `::tooltip` should be built on interest
invokers instead. That question is open, and the spec lists it as its first open issue.

---

The tooltip a browser shows for a `title` attribute can't be styled: not its font, its colors, its border, or how long
it takes to appear. Most sites replace it with a script. This proposal lets a page style the native one.

```css
::tooltip {
  font-family: system-ui;
  color: white;
  background: #1d1d1f;
  border-radius: .4em;
  padding: .35em .7em;

  /* Fade in over .3s. */
  transition: opacity .3s;
  @starting-style { opacity: 0; }
}

/* How long the pointer rests before a tooltip appears. Without this, it is the platform's own delay. */
.toolbar { interest-delay-start: .5s; }
```

```html
<button title="Save the document">💾</button>
```

- **The user agent keeps the tooltip's behavior.** It decides when the tooltip shows, where it goes, and what it
  says (always the `title`). The page styles it. It can't change the text, the trigger, or the position.
- **The delay is the element's, the fade is the tooltip's.** `interest-delay-start` on the element sets how long the
  browser waits, and defaults to the platform's own tooltip delay. A `transition` on `::tooltip` is only the effect,
  so adding a fade can't remove the delay.
- **A short list of properties.** Fonts, text, colors, border, padding, shadows, `opacity`, transitions, transforms,
  and custom properties, plus an at-risk extended set (`clip-path`, filters, `outline`, `color-scheme`, and a few more).
  Everything else is ignored, and the spec says why for each likely request.
- **The pseudo-element exists only while a tooltip is displayed.** It costs nothing on elements that never get one, and
  a selector doesn't need `:hover`.
- **Colors that follow the page.** Two new system colors, `TooltipText` and `TooltipBackground`, resolve with the
  element's `color-scheme`, so a dark operating system no longer puts a dark tooltip on a light page.
- **Safe by construction.** Clipped to the window (and to an iframe's own viewport), no pointer or timing information
  exposed, no events, and the tooltip stays dismissible, hoverable, and persistent so the page can't take away what
  WCAG 1.4.13 requires.
- **Not included:** custom content, author-chosen triggers, author positioning, interactive tooltips (use
  `popover="hint"`), and tooltips for form validation or range inputs.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A JavaScript implementation of `::tooltip` and tooltip templates, the [Polyfill demo](polyfill/demo.html), tests, notes on where it differs from the spec, and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks of the tooltip's style and checks by eye of a displayed tooltip. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/tooltip-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=tooltip-pseudo), and the [patch file](patch/tooltip-pseudo.patch). |

A companion proposal, [Tooltip templates](../tooltip-template/), adds a `tooltip-template` property that gives the tooltip an
arrow, an icon, or a header.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [The `::tooltip` pseudo-element](https://github.com/arronei/CSS-Additions/tree/main/tooltip-pseudo) by Arron Eicholz
