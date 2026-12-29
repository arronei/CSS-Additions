# link-delegation: :delegates (2026-12-29)
- Decided: add `:delegates`, and give the hand only to areas that match it.
- link-delegation.patch is made against Chromium 82d80ef58c and applies there and on dc3b9634bb. It was NOT compiled yet. Reviewed independently on 12-29; what the review found is fixed.
- patch.json has the new summary, gaps and changes; its gates are still those of the published patch.
- Spec, tests, demo and polyfill notes: HTML-Additions, branch claude/project-thread-k30ylt, not on main.
- Expected: 159/159 proposal tests (12 new, all in delegates.html) and edge-cases.html.
- It adds one CSSSelector::PseudoType value and no PseudoId.
- When it passes: spec, tests and patch go to main together, after Local's full run, without the No-Design-Change trailer.
