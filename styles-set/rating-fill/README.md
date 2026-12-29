# rating-input: ::rating-fill (2026-12-29)
- Decided: add the ::rating-fill pseudo-element only; the browser sets how much is filled.
- rating-input.patch is made against Chromium 37b5b9c89f and applies there and on dc3b9634bb. It was NOT compiled yet. Reviewed independently on 12-29; what the review found is fixed.
- patch.json has the new summary, gaps and changes; its gates are still those of the published patch.
- Spec, tests, demo and polyfill notes: HTML-Additions, branch claude/project-thread-k30ylt, not on main.
- Expected: 242/242 proposal tests (8 new: 5 in rating-fill.html, 2 reftests, 1 in clearable.html for `:clearable`) and edge-cases.html.
- It adds one PseudoId (kPseudoIdRatingFill) and two CSSSelector::PseudoType values (the other is kPseudoClearable, shared with patch-notes/clearable-pseudo/). Remote's tree has no PseudoId left: it needs grid-decoration's 7-bit StyleType, or this patch on its own.
- When it passes: spec, tests and patch go to main together, after Local's full run, without the No-Design-Change trailer.
