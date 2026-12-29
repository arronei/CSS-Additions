# touch-action-axes (2026-12-29)
- Decided: a new CSS-Additions proposal, `touch-action: pan-inline-axis` and `pan-block-axis`.
- touch-action-axes.patch is made against Chromium 82d80ef58c and applies there and on dc3b9634bb. It was NOT compiled yet. Reviewed independently on 12-29; what the review found is fixed.
- patch.json has no gates yet: this is a first patch.
- Spec, tests, demo and polyfill: CSS-Additions, branch claude/project-thread-k30ylt, not on main. The branch's tools/run-tests.mjs sends touches, which main's doesn't, so use the branch's to run the tests.
- Expected: 27/27 proposal tests, with TouchActionLogicalAxes on.
- When it passes: spec, tests and patch go to main together, after Local's full run.
