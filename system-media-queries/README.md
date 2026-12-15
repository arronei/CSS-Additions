# System media queries

**Stage 0: Proposal.** [What the stages mean](https://arronei.github.io/HTML-Additions/process/)

## Disclaimer

These system media query proposals are exploratory ideas and are likely to be controversial. Several of them could
expose new privacy and security risks. Some mitigations are described, but they are neither exhaustive nor complete.
Treat these specifications as starting points to build on and refine if any of these features prove useful or
necessary.

Media features that describe the user's system rather than the viewport: power saving, the network, window focus, screen
capture, keyboards, accessibility settings, regional preferences, the platform, and the kind of device. Each is its own
proposal, in its own folder.

A media feature is readable without script: a style sheet can load a resource only when a query matches, and so report
the value to a server from an email, a page with script blocked, or a CSS injection. Every spec here therefore has a
detailed privacy analysis of its own features, security considerations, and answers to the W3C security and privacy
questionnaire, built on a shared set of protections.

---

| Proposal | What it adds | Main protections | Read&nbsp;and&nbsp;try |
| --- | --- | --- | --- |
| [Privacy protections](privacy-protections/) | The shared threat model and mechanisms: protected evaluation, delayed change delivery, frame-scoped exposure, and reduced-exposure contexts | — | [Spec](privacy-protections/spec/) · [Polyfill](privacy-protections/polyfill/) · [Tests](privacy-protections/tests/) |
| [Reduced power preference](power-saver/) | `(prefers-reduced-power: reduce)` | Delayed change delivery; no battery level | [Spec](power-saver/spec/) · [Polyfill](power-saver/polyfill/) · [Demo](power-saver/polyfill/demo.html) · [Tests](power-saver/tests/) |
| [Network](network/) | `(network: offline)`, `(connection: metered)` | Matches `navigator.onLine`; `connection` is delayed and fixed when the IP address is hidden | [Spec](network/spec/) · [Polyfill](network/polyfill/) · [Demo](network/polyfill/demo.html) · [Tests](network/tests/) |
| [Window focus](window-focus/) | `(window-focus: inactive)` | Matches `focus`/`blur` timing; frame-scoped; fixed without script | [Spec](window-focus/spec/) · [Polyfill](window-focus/polyfill/) · [Demo](window-focus/polyfill/demo.html) · [Tests](window-focus/tests/) |
| [Screen capture](screen-capture/) | `(screen-capture: active)` | Always protected: the page can hide content but can't detect the capture | [Spec](screen-capture/spec/) · [Polyfill](screen-capture/polyfill/) · [Demo](screen-capture/polyfill/demo.html) · [Tests](screen-capture/tests/) |
| [Keyboard](keyboard/) | `(keyboard: physical)`, `(virtual-keyboard: visible)` | Assistive technology excluded; rare values opt-in; frame-scoped; delayed | [Spec](keyboard/spec/) · [Polyfill](keyboard/polyfill/) · [Demo](keyboard/polyfill/demo.html) · [Tests](keyboard/tests/) |
| [Accessibility preferences](accessibility-preferences/) | `prefers-bold-text`, `prefers-button-shapes`, `prefers-differentiate-without-color`, `prefers-on-off-labels`, `prefers-reduced-caret-blink` | Protected unless the user shares; still adapts in private browsing | [Spec](accessibility-preferences/spec/) · [Polyfill](accessibility-preferences/polyfill/) · [Demo](accessibility-preferences/polyfill/demo.html) · [Tests](accessibility-preferences/tests/) |
| [Regional preferences](regional-preferences/) | `hour-cycle`, `measurement-system`, `temperature-unit`, `first-day-of-week` | Matches `Intl`; only `Accept-Language` without script; fixed per document | [Spec](regional-preferences/spec/) · [Polyfill](regional-preferences/polyfill/) · [Demo](regional-preferences/polyfill/demo.html) · [Tests](regional-preferences/tests/) |
| [Platform](platform/) | `(platform: macos)` | Must match the `User-Agent` header, so it adds nothing; closed keyword list; fixed per document | [Spec](platform/spec/) · [Polyfill](platform/polyfill/) · [Demo](platform/polyfill/demo.html) · [Tests](platform/tests/) |
| [Form factor](form-factor/) | `(form-factor: tv)` | Frame-scoped by the client hint's own policy; falls back to the mobile bit; closed list; fixed per document | [Spec](form-factor/spec/) · [Polyfill](form-factor/polyfill/) · [Demo](form-factor/polyfill/demo.html) · [Tests](form-factor/tests/) |

The specs link to the privacy protections spec for the mechanisms they use. Every spec has a polyfill in its own
`polyfill/` folder and conformance tests in its own `tests/` folder. Where page script can't observe the state a
feature describes, as for power saving, other apps' screen captures, and accessibility settings, the polyfill lets a
page pretend it, and implements the privacy protections around it.

To build every spec, run this from this folder:

```sh
pip install bikeshed
for spec in */spec/index.bs; do bikeshed spec "$spec" "${spec%.bs}.html"; done
```

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
