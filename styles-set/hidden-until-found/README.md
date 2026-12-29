# visibility: hidden-until-found (2026-12-29)
- Decided: a new CSS-Additions proposal, `visibility: hidden-until-found`, in place of content-visibility: collapsed.
- visibility-hidden-until-found.patch applies on top of CSS-Additions' visibility-visually-hidden.patch (`depends_on`), Chromium 82d80ef58c, and applies on dc3b9634bb too. A computer that stacks needs that patch's files in its git objects, as for the four other patches with `depends_on`. It was NOT compiled yet. Reviewed independently on 12-29; what the review found is fixed.
- patch.json has no gates yet: this is a first patch.
- Spec, tests, demo and polyfill: CSS-Additions, branch claude/project-thread-k30ylt, not on main.
- Expected: 34/34 proposal tests, with VisibilityHiddenUntilFound and VisibilityVisuallyHidden on.
- `visibility` now has five keywords, so its field takes 3 bits instead of 2: 159 of the 160 bits kept directly in ComputedStyleBase in the full stack, if it was 158. Check with style-size.sh.
- When it passes: spec, tests and patch go to main together, after Local's full run.
