# Copying truncated text

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft. It changes what a browser offers in its context menu, not what CSS does, and
the right home for it may be a CSS module, an HTML or UI specification, or a browser feature with no
specification at all. It lives here so the idea has a definition to react to.

---

When a page truncates text with `text-overflow: ellipsis` or `line-clamp`, the user can't select or copy the
text the ellipsis hides. This proposal makes the ellipsis a selectable unit and adds a second copy command beside
the ordinary one.

```html
<div style="width: 12em; overflow: hidden; white-space: nowrap; text-overflow: ellipsis">
  quarterly-report-final-v3-reviewed-by-legal.pdf
</div>
```

The user selects from "report" through the ellipsis and opens the context menu:

| Command | Copies |
| --- | --- |
| Copy | `report-final-v` (unchanged: what the user sees) |
| Copy with hidden text | `report-final-v3-reviewed-by-legal.pdf` (the selection plus everything the ellipsis hides) |

- **The ellipsis is selectable**, as one atomic unit. It highlights like selected text and takes the page's
  `::selection` style. A select-all or triple click that already covers the whole block is unchanged.
- **Copy is unchanged.** An endpoint that lands on the ellipsis stops where the visible text stops. Nobody who
  doesn't use the new command gets a different result.
- **Copy with hidden text** extends the selection over the hidden run of every ellipsis it includes, which is
  exactly the text that ellipsis hides: the rest of the line for `text-overflow`, and the rest of the box for
  `line-clamp`. It is offered only when the selection includes
  an ellipsis.
- **Selecting only the ellipsis:** plain Copy copies nothing. Copy with hidden text copies the word the ellipsis
  is attached to plus the hidden text, so `the thi…` gives `third quarter of the year.`
- **Nothing new is exposed.** The hidden text is already in the document. `user-select: none` and
  `display: none` text stays out, because the command copies only what a normal selection of the same range would.
- **Script** sees one ordinary `copy` event and can't tell the commands apart, add them, or turn them off. They
  are browser commands, not page features.
- **Not included:** an author-controlled property to opt out, a flag on the copy event, and clicking the ellipsis
  to expand. The spec says why.

| Folder | Contents |
| --- | --- |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format and a [manual test page](tests/truncated-text-copy-manual.html), with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks, checks after your drag or paste, and checks by eye. |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | A JavaScript implementation that offers the command as a button and a shortcut, the [Polyfill demo](polyfill/demo.html), tests, notes on where it differs from the spec, and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=truncated-text-copy), and the [patch file](patch/truncated-text-copy.patch). |

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License and credit

You can use, change and share anything here under the [BSD 3-Clause License](../LICENSE), as long as you keep its
copyright notice. If keeping the notice isn't practical, a credit to Arron Eicholz with a link is enough.
To give credit, you can copy this line:

> Based on [Copying truncated text](https://github.com/arronei/CSS-Additions/tree/main/truncated-text-copy) by Arron Eicholz
