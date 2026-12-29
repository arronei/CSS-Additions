# toggle-button: the default look (2026-12-29)
- Decided: pressed is filled with AccentColor (AccentColorText for the text), mixed is plain with a dashed accent-colored border. Fill only: no line inside it, which would look like a focus indicator.
- toggle-button.patch is made against Chromium 37b5b9c89f and applies there and on dc3b9634bb. Only html.css, forced_colors.css and the tests' notes changed. NOT compiled yet. Reviewed independently on 12-29; what the review found is fixed.
- patch.json has the new summary, gaps and changes; its gates are still those of the published patch.
- Expected: every result as before. The six reftests only ask for a difference, so none changed. No existing web test covers forced colors here.
- When it passes: spec, picture, polyfill and patch go to main together, after Local's full run.
