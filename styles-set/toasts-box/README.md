# toasts: ::toasts (2026-12-29)
- Decided: add `::toasts`, one box for the whole stack that pages can style.
- toasts.patch is made against Chromium 37b5b9c89f and applies there and on dc3b9634bb. It was NOT compiled yet. Reviewed independently on 12-29; what the review found is fixed. It is the riskiest patch of this round: displayed toasts are attached to the layout object of a pseudo-element of the root.
- patch.json has the new summary, gaps and changes; its gates are still those of the published patch.
- Spec, tests, demo and polyfill notes: HTML-Additions, branch claude/project-thread-k30ylt, not on main.
- Expected: 147/147 proposal tests (20 new, all in toasts-box.html) and edge-cases.html.
- It adds one PseudoId (kPseudoIdToasts). A tree where StyleType's 6 bits are full (64 ids, Remote after batch 7) needs grid-decoration's 7 bits too, or a run on its own.
- Look at first if something fails: Element::AttachLayoutTree (the redirect to the box), LayoutTreeBuilderTraversal's IsLayoutObjectReparented, StyleAdjuster (is_in_top_layer), ToastController::KeepDisplayedToastsOnTop.
- When it passes: spec, tests and patch go to main together, after Local's full run, without the No-Design-Change trailer.
