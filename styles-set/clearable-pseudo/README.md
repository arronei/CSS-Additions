# clearable-attribute: :clearable, and ::clear-icon always there (2026-12-29)
- Decided: `::clear-icon` always exists, invisible while there is nothing to clear, and the new pseudo-class `:clearable`.
- clearable-attribute.patch is made against Chromium 82d80ef58c and applies there and on dc3b9634bb. It was NOT compiled yet. Reviewed independently on 12-29; what the review found is fixed.
- It shares code with patch-notes/rating-fill/rating-input.patch, which also has `:clearable`. They stack in both orders with apply-patches.py, and each shared piece ends up there once.
- patch.json has the new summary, gaps and changes; its gates are still those of the published patch.
- Spec, tests, demo and polyfill notes: HTML-Additions, branch claude/project-thread-k30ylt, not on main.
- Expected: 261 proposal subtests (23 new: 22 in clearable-pseudo.html, 1 reftest), less the ones the published patch fails today.
- It adds one CSSSelector::PseudoType value and no PseudoId.
- When it passes: spec, tests and patch go to main together, after Local's full run, without the No-Design-Change trailer.
