# `visibility: hidden-until-found`: requirements and tests

Every testable requirement in the [CSS Hidden Until Found Visibility
spec](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/), section by section, with the subtests
that check it.

Summary: 26 requirements.

- **21 covered**
- **1 partly**
- **4 gaps**

30 subtests in 6 files, and one manual test. 3 pass without the feature: they check that near misses of the keyword stay invalid.
The file names below leave out `visibility-hidden-until-found-`.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| HUF-1 | [#the-value](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-value) | `hidden-until-found` is a value of `visibility`, in any case, and computes to itself. | parsing.html: "CSS.supports agrees with parsing", "Property visibility value 'hidden-until-found'" | automated | covered |
| HUF-2 | [#the-value](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-value) | It inherits like every other value, and a descendant's own value is kept. | parsing.html: "hidden-until-found is inherited" | automated | covered |
| HUF-3 | [#the-value](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-value) | Boxes with the value aren't painted. | paint.html | reftest | covered |
| HUF-4 | [#the-value](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-value) | They can't be hit. | root.html: "a descendant can't show itself" | automated | covered |
| HUF-5 | [#the-value](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-value) | They can't be focused, the root included. | root.html: "neither a root nor anything in it can be focused" | automated | covered |
| HUF-6 | [#the-value](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-value) | They aren't exposed to assistive technology. | accessibility.html: "hidden contents aren't exposed to assistive technology" | testdriver | covered |
| HUF-7 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | A root has the value, isn't `display: none`, and its parent element doesn't have the value. | root.html: "only an element whose parent doesn't have the value is a root", "whether an element is a root follows its parent", "the display of a root is blockified" | automated | covered |
| HUF-8 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | The document element, which has no parent element, can be a root. | — | — | gap: needs a page of its own |
| HUF-9 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | `::before` and `::after` can be roots. | root.html: "a ::before pseudo-element can be a root" | automated | covered |
| HUF-10 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | An element-backed pseudo-element can be a root. | root.html: "the ::details-content of a closed details element can be a root" | automated | covered |
| HUF-11 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | `content-visibility` of a root computes to `hidden`, so its contents are skipped and a descendant can't show itself. | root.html: "a descendant can't show itself", "the position of a root computes to absolute"; paint.html | automated, reftest | covered |
| HUF-12 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | `position` computes to `absolute`, unless it is `fixed`. | root.html: "the position of a root computes to absolute" | automated | covered |
| HUF-13 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | `display` is blockified, and `contents` computes to `block`. | root.html: "the display of a root is blockified", "a hidden table cell or row leaves its table" | automated | covered |
| HUF-14 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | The box takes up no space, with its padding, border, and margin. | root.html: "a root takes up no space", "a root leaves no gap in a flex or grid container"; paint.html | automated, reftest | covered |
| HUF-15 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | The box adds no scrollable overflow. | root.html: "a root adds no scrollable overflow" | automated | covered |
| HUF-16 | [#the-root](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#the-root) | Without the value, the box is as it was. | root.html: "the value can come and go" | automated | covered |
| HUF-17 | [#find-in-page](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#find-in-page) | Find-in-page searches the text if the host language can open every root around it, and then opens it. | find-in-page-manual.html steps 1 and 2; native demo | manual | partly: find-in-page has no web-exposed API |
| HUF-18 | [#find-in-page](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#find-in-page) | Otherwise it must not match the text. | find-in-page.tentative.html: "find doesn't match text in an element that nothing can open"; find-in-page-manual.html step 3 | automated (proxy), manual | covered |
| HUF-19 | [#find-in-page](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#find-in-page) | Navigation to a fragment opens the contents, also through several roots. | opening.html: "a link to a fragment opens an element with hidden="until-found"", "every root around the target is opened", "a plain element stays hidden" | automated | covered |
| HUF-20 | [#find-in-page](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#find-in-page) | So does navigation to a text fragment. | — | — | gap: the browser needs a user activation for it |
| HUF-21 | [#find-in-page](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#find-in-page) | An element that still has the value after it is opened stays hidden. | opening.html: "an element that still has the value after it is opened stays hidden" | automated | covered |
| HUF-22 | [#other-features](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#other-features) | `innerText` and a selection leave the text out. | root.html: "innerText and a selection leave out the hidden text" | automated | covered |
| HUF-23 | [#other-features](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#other-features) | `checkVisibility()` is false for the descendants, and for the root when it is asked about `visibility`. | root.html: "a descendant can't show itself" | automated | covered |
| HUF-24 | [#other-features](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#other-features) | An animation to the value is `visible` until its end, and the other computed values change with it. | root.html: "an animation to the value is visible until its end" | automated | covered |
| HUF-25 | [#other-features](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#other-features) | A root in the top layer is invisible too. | — | — | gap |
| HUF-26 | [#other-features](https://arronei.github.io/CSS-Additions/visibility-hidden-until-found/spec/#other-features) | Inside visually hidden content, and around it, the value hides from everyone. | — | — | gap: needs both proposals |

## Expected failures with the polyfill

15 of 30 subtests pass with the polyfill. The 15 in [expected-failures.json](../polyfill/expected-failures.json) fail for these reasons:

- **Limit of script** (8): the browser drops the value, so parsing (5 in parsing.html) and the end of an animation can't
  work; the box adds scrollable overflow; and `checkVisibility()` can't know the value ("a descendant can't show itself").
- **Polyfill gap** (7): author rules win over the declarations that take its place (paint.html, and "the position of a root
  computes to absolute"); `display: contents` isn't changed; the element itself can take focus; nested roots aren't
  told apart ("whether an element is a root follows its parent"); and style sheets added by script take effect a moment too late
  for "a ::before pseudo-element can be a root" and "the ::details-content of a closed details element can be a root".
