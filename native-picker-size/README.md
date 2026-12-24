# Native picker size

**Stage 0: Proposal.** [What the stages mean](../process/)

## Disclaimer

This proposal is an early draft. It builds on CSS Form Control Styling's `::picker()` pseudo-element, and asks the
CSS Working Group whether a `native` argument can give the browser's native picker a pseudo-element of its own. It
hasn't been discussed there yet.

---

The drop-down list a browser shows for a `<select>` is as wide as its longest option, and a page can't change that
without replacing the whole picker with `appearance: base-select`, which also gives up the native picker on phones and
the platform's own menus. This proposal lets a page set the width and keep the native picker.

```css
select::picker(select native) {
  max-inline-size: anchor-size(self-inline);  /* never wider than the select */
}
```

- **The opt-in is the selector.** `::picker(select)` already matches native pickers, so a style sheet written for base
  appearance already cascades onto them. `::picker(select native)` is a different pseudo-element: rules for one never
  apply to the other, so nothing written for base appearance can resize a native picker, and the two pickers can
  have different widths.
- **The properties a page already knows.** `inline-size`, `min-inline-size`, and `max-inline-size`, with the meaning
  they have for a picker with base appearance. `anchor-size()` is the width of the `select`.
- **The browser keeps its limits.** It places the picker, keeps it on the screen, and can make it wider than asked so
  that it stays usable. A page can't make it cover more of the screen than a long option already can.
- **Long options wrap.** On a platform whose list can't wrap, they're truncated with an ellipsis and shown in full
  while highlighted. The accessible name is always the full text.
- **Percentages and `em`.** Percentages refer to the viewport, as for a picker with base appearance, though a native
  picker can be wider than the window. A picker that draws its text at another size scales `em` lengths to its own
  text.
- **A request, not a promise.** `@supports selector(::picker(select native))` says the selector parses, not that
  the platform's picker takes a width. There is no way to find out, on purpose.
- **Not included:** height, colors, fonts, position, and pickers for controls other than `select`. A phone's sheet or
  wheel ignores the properties.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [polyfill/](polyfill/) | [native-picker.js](polyfill/native-picker.js), the [Polyfill demo](polyfill/demo.html), a self-checking [test page](polyfill/test.html), and [expected-failures.json](polyfill/expected-failures.json), the conformance subtests it can't pass. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |
| [patch/](patch/) | An experimental Chromium patch, [provided as is](../daily-patch/#patches-are-provided-as-is): what it implements, its [test results](patch/RESULTS.md), its [changes side by side](../diff/?patch=native-picker-size), and the [patch file](patch/native-picker-size.patch). |

## Polyfill

No script can size the browser's native picker, so the polyfill stands in the closest thing that can be sized. A
`select` that a `::picker(select native)` rule matches gets `appearance: base-select`, and the rule's sizes go to its
`::picker(select)`. The polyfill rewrites `X::picker(select native)` to `X[data-picker-native]::picker(select)` in the
page's `<style>` elements and same-origin `<link>` style sheets, keeps only `inline-size`, `min-inline-size`,
`max-inline-size`, and their physical forms, and adds the result as a new `<style>`. It reverts the page's own
`::picker(select)` rules on those pickers, because the spec keeps them away from the native picker. Long options wrap.

```html
<script src="native-picker.js"></script>
<style>
  select::picker(select native) { max-inline-size: anchor-size(self-inline); }
</style>
```

Where it differs from the spec:

1. **The stand-in has base appearance.** The list and the select's button look like the browser's base picker, not its
   native one.
2. **It works only where `appearance: base-select` does, and only with a fine pointer.** Elsewhere it does nothing,
   which on a phone is what the spec says too.
3. **Matching is checked at load, and when a `select` is added.** After a class or media change, call
   `NativePickerPolyfill.update()`.
4. **Style sheets.** Constructed style sheets and `@import` aren't read.

The conformance tests found this too. It is listed in [expected-failures.json](polyfill/expected-failures.json), and
[tests/REQUIREMENTS.md](tests/REQUIREMENTS.md) says which subtests fail and why. "Limit of script" means a script can't
do it, "polyfill gap" that it could but doesn't, and "polyfill bug" that it does something wrong.

5. **The selector isn't in CSSOM** (polyfill gap, a deliberate non-goal: the polyfill stands in a base-select picker
   and doesn't emulate CSSOM; a script could wrap CSSOM, as the reference model in
   [tests/REQUIREMENTS.md](tests/REQUIREMENTS.md#mutation-check) shows). The browser's parser drops
   `::picker(select native)`, and the polyfill doesn't wrap `CSS.supports()`, `@supports selector(…)`, `querySelector()`,
   the page's style sheets, or `getComputedStyle(select, '::picker(select native)')`, so none of them knows it. Every
   conformance subtest of the feature (33 of 43) fails with the polyfill for that reason; the 10 that pass are guards that malformed forms of the
   selector stay invalid. Because of 1, a select the polyfill sizes also changes its look, and its picker is the in-page base
   picker rather than the native one, which the spec keeps as it is.

To try the demos, serve the repository over HTTP (for example `python -m http.server`) and open
`native-picker-size/polyfill/demo.html` (the Polyfill demo) and open each list, or `native-picker-size/demo/` (the
Native demo, no polyfill, for a browser that implements the selector). To run the polyfill's own tests, open
`polyfill/test.html` the same way. All 12 pass in Chrome 156.

To rebuild the spec after editing `index.bs`, run this from this folder:

```sh
pip install bikeshed
bikeshed spec spec/index.bs spec/index.html
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
