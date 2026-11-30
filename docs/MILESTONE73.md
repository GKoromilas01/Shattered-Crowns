# v0.73 — first real-3D city view (preview slice)
Owner decision (30 Nov 2026): the game must become real 3D (it is 2.5D canvas now). Backup of the 2D game: git tag `backup-2d-v0.71`.
- `src/v073/city3d.js`: Three.js (MIT) scene: terrain with river and sea, roads, 14 procedural original building types, trees/rocks (instanced), villagers, smoke, windmills, day/dusk lighting with shadows, free camera, click-select, click-to-place.
- `scripts/build-3d-preview.cjs` builds one self-contained HTML (`dist/city3d-preview.html`, three.js embedded from a checkout of github.com/mrdoob/three.js `build/`).
- This is a preview slice: it does NOT yet read the live game state, units, combat or saves. Next: bind the renderer to the real game world (positions, selection, orders), keep films/music/gameplay.
- Art plan: code-built buildings first; then a free Meshy test (3–4 buildings) judged against `docs/visual-references` in the private repo; paid generation needs owner approval.
