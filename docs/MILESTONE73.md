# v0.73 — first real-3D city view (preview slice)
Owner decision (30 Nov 2026): the game must become real 3D (it is 2.5D canvas now). Backup of the 2D game: git tag `backup-2d-v0.71`.
- `src/v073/city3d.js`: Three.js (MIT) scene: terrain with river and sea, roads, 14 procedural original building types, trees/rocks (instanced), villagers, smoke, windmills, day/dusk lighting with shadows, free camera, click-select, click-to-place.
- `scripts/build-3d-preview.cjs` builds one self-contained HTML (`dist/city3d-preview.html`, three.js embedded from a checkout of github.com/mrdoob/three.js `build/`).
- This is a preview slice: it does NOT yet read the live game state, units, combat or saves. Next: bind the renderer to the real game world (positions, selection, orders), keep films/music/gameplay.
- Art plan: code-built buildings first; then a free Meshy test (3–4 buildings) judged against `docs/visual-references` in the private repo; paid generation needs owner approval.

## First real-game 3D version (30 Nov 2026, 12:5x GMT+2)
- `src/v073/game3d.js` + `kit.js` + `loader.js`: Three.js layer behind the transparent 2D canvas; fixed oblique orthographic camera maps game pixel (x,y) to world (x, y/sin52°), so all input, UI, advisor, films and music are unchanged. The game's own 2D ground (river, sea, bridge, roads) is painted once as the 3D ground texture.
- 3D now: buildings (kit + Meshy GLBs house_a/house_b), construction stages (foundation, frame, rising building), trees, rocks, gold, workers and soldiers (placeholder humanoids). Health bars, selection rings, labels stay 2D overlays.
- Menu has "3D view: On/Off"; `?view=2d` or localStorage `shattered-crowns-view=2d` forces 2D; any 3D failure falls back to 2D. Engine test suites run in 2D (tests/support/browser.cjs); `tests/v073-3d-browser.py` covers the 3D layer.
- Embedding: `scripts/embed-v047.cjs` stores three.js + modules + GLBs as inert text blocks (`THREE_BUILD` env, default /tmp/three/build, or reuses the embedded copy). `embed-v026.cjs` now inserts modules before the media block so `--check` passes.
- Not done: Meshy models for the other buildings, nature and units (prompts in docs/MESHY_PROMPTS_V073.md); seamless terrain textures; building animation; seven cultures (docs/CULTURES_V073.md).
- Published as Sand Labs 4.44 (public PR #79), preview previews/shattered-crowns-0.73. Full CI not yet run; pipeline unit tests have 4 pre-existing failures that also fail without this change.

## Agreed with owner (30 Nov 2026, evening)
- Construction visuals, all in code (no credits): foundation with material piles, timber scaffolding, the real model revealed bottom-to-top with a clipping plane (no stretching), dust and a finish flash. Optional Meshy scaffolding model later.
- Walls: docs/WALLS_PLAN.md. Building scenes: docs/BUILDING_SCENES_IDEA.md. Performance/quality: docs/PERFORMANCE_V074.md. Songs stored in assets/v074/music-new.
- Order: v0.74 worlds, cultures and graphics quality; then walls; then animated people and building scenes.
- Owner is still sending Meshy models (done: house_a/b, longhouse, keep, market, chapel, school, farm, granary, windmill, tower; people woman and enemy_soldier waiting).

## Owner reminders (30 Nov 2026, 15:52)
- Buildings must be upgradable, so each building will need more than one model (levels). REMIND the owner when planning v0.74 / before any per-culture art, and ask which buildings get levels and how many.
- Order rule: design and build upgradable buildings FIRST; only then create graphics for other civilizations, so each culture's look is made once per level.
- Size warning: index.html is now about 83 MB; plan to load models lazily or compress (meshopt) before it grows further.
