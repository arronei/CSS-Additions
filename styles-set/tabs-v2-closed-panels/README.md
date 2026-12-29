# tabs-element-v2: closed content takes up no room (2026-12-29)
- Decided: closed content uses `visibility: hidden-until-found` (new CSS-Additions proposal). The spec says so; this patch gets the same result with other declarations in html.css, so it needs no other patch.
- tabs-element-v2.patch is made against Chromium 37b5b9c89f and applies there and on dc3b9634bb. Only the user agent style sheet and the tests changed. NOT compiled yet. Reviewed independently on 12-29; what the review found is fixed.
- patch.json has the new gaps and changes; its gates are still those of the published patch.
- Expected: every result as before, and one new subtest in rendering.html passes (tabs-element-v2: "an inactive panel takes no space, whatever padding, border, and margin the page gives every panel").
- When it passes: spec, tests and patch go to main together, after Local's full run.
