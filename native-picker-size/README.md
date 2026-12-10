# Native picker size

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
- **Not included:** height, colors, fonts, position, and pickers for controls other than `select`. A phone's sheet or
  wheel ignores the properties.

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it. |

There is no polyfill. The native picker is drawn outside the page, where no script can reach it.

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
