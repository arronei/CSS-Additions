# Form factor media query

**Stage 0: Proposal.** [What the stages mean](../../process/)

A media feature for the kind of device a page is shown on, for the designs that capability queries can't express: a
television read from across a room, a watch, a car, an e-ink reader.

```css
@media (form-factor: tv) { :root { font-size: 24px; } .hover-only-toolbar { display: none; } }
@media (form-factor: watch) { .sidebar, .related { display: none; } }
@media (form-factor: automotive) { button { min-block-size: 4rem; font-size: 1.5rem; } }
@media (form-factor: eink) { * { animation: none !important; } }
```

- **`form-factor`** is `desktop`, `mobile`, `tablet`, `tv`, `watch`, `xr`, `eink`, `automotive`, or `other`. A device
  can have several, so a keyword matches when it is one of them: on a watch, both `(form-factor: watch)` and
  `(form-factor: mobile)` match. To exclude one, write `(form-factor: mobile) and (not (form-factor: watch))`.

The values are the ones `Sec-CH-UA-Form-Factors` already defines, plus `tv`, which that client hint had and dropped in
2023. The spec flags that mismatch and asks for the hint to add it back. It also warns that browsers classify devices
coarsely today: Chromium, the only engine with the hint, reports little beyond mobile and desktop, and Safari on an
iPad presents itself as a Mac, so `tablet` matches almost nowhere yet.

## Privacy

Unlike [platform](../platform/), this feature does reveal more than every site gets today: the form factor is a
client hint a site has to request, and which isn't shared with cross-origin frames unless the top-level site
delegates it. The spec keeps both limits.

| Risk | Protection |
| --- | --- |
| Identifying users of rare devices, such as a watch or an e-ink reader | The closed list, plus the fact that watches and e-ink readers are already recognizable from viewport size and `update: slow`. Cars and headsets have no such signal, so for them the spec says plainly that the feature reveals something new. |
| Third-party tracking | The same `ch-ua-form-factors` permissions policy that delegates the client hint. Frames without it get only the coarse mobile or desktop value their own requests already carry. |
| Fingerprinting protection modes | The feature falls back to that same coarse value, so a watch looks like a phone rather than a watch. |
| Linking visits by a change | The value is fixed when the page loads. |
| Sites refusing to serve unusual devices | The spec says the feature is for adapting, never for excluding, and the fallbacks are built so an unrecognized device gets a usable layout. |

| Folder | Contents |
| --- | --- |
| [spec/](spec/) | The specification. [index.bs](spec/index.bs) is the Bikeshed source, and [index.html](spec/index.html) is the rendered spec. |
| [demo/](demo/) | The [Native demo (no polyfill)](demo/): checks a browser's own implementation, with automated checks and checks by eye. |
| [polyfill/](polyfill/) | A JavaScript implementation, the [Polyfill demo](polyfill/demo.html), tests, and notes on where it differs from the spec. |
| [tests/](tests/) | Conformance tests in [web-platform-tests](https://web-platform-tests.org/) format, with a page that says what each one checks and how to run it, and [REQUIREMENTS.md](tests/REQUIREMENTS.md), every testable requirement of the spec and the subtests that check it. |

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
