# Performance on any PC (owner request, 30 Nov 2026)
Owner: the game must run well on any computer, from a weak PC to a very strong one. He suggested a control that recommends the best setting and still lets him choose.

Plan for v0.74 (to agree with the owner before building):
- Menu: **Graphics: Auto (recommended) / High / Medium / Low**. Auto stays the default and shows what it picked.
- Auto measures real frame rate after the 3D layer starts (and re-checks if play slows down later), then sets 3D resolution scale (0.75x to 1.5x of the screen), shadow quality and effects. No guessing from the GPU name.
- The 2D view stays as the fallback (Menu switch and automatic fallback if WebGL fails). Low = 2D-light.
- Everything the player picks by hand is remembered per device; Auto never overrides a manual choice.
- Test on a throttled headless browser (software GL) to prove Low/Medium stay playable.
Existing in v0.71: Graphics Auto/High/Low (frame-rate check, lighter look, skips automatic films); the 3D layer has fixed resolution (up to 1.5x).
