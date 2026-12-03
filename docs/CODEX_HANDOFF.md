# Hand-off for Codex (or any agent) — Shattered Crowns

Read this file first, then docs/V074_HANDOFF.md (full version-by-version log), docs/ASSET_INVENTORY.md (all assets; never claim something is missing before reading it) and CLAUDE.md.

## State (3 Dec 2026)
- Branch `work/v073-3d`, local commits only. Current candidate: **0.83.16**. Delivered to the owner as a ZIP (index.html ~148 MB + Greek START-HERE.txt). Not merged, not published.
- index.html is generated and self-contained. The 3D layer (src/v073/game3d.js) is embedded in it as a JSON string, so **every change must be applied to both** src/v073/game3d.js and index.html (raw text in src; `json.dumps(text)[1:-1]` in index.html). See /tmp-style helper pattern in the git history of the v0.83.x commits.
- Test: serve the repo with `python3 -m http.server`, drive with Playwright (headless swiftshader, slow ~2 fps, so use teleports for timing-sensitive checks). Hooks: window.sc73 (focus/status), window.scRTSUnits, window.scRTSSelected, window.sc73Screen, window.sc73HeightAt, window.sc73Hunt.

## What 0.83.14–0.83.16 added
- Loading screen: one screen, monotonic % bar, start screen only after 100%. Full screen / Recommended-graphics toast hidden until loading ends.
- CC0 work sounds (build, collapse, tree, stone, gold), quiet and distance-gated.
- Deer hunting: right-click a deer with workers selected → persistent chase, 3 hits (hp bar above the deer), deer flees, +18 food on kill. Ambient animals halved.
- Animated workers: the 7 rigged Meshy characters (assets/v073/people/*.glb) are wired since 0.77. 0.83.16 shares chop/mine/Heavy_Hammer_Swing clips from worker_rigged to the woman and worker_b, so every worker does every job with the same moves (owner request).

## Owner rules (important)
- Reply in short Greek. Tell him what a version will contain and get agreement first; bundle several visible changes per version; each version must be checkable by playing in ~30 s.
- Graphics start at High and are never lowered automatically. New art must be clearly better than existing art, original, commercially usable. Pilot one asset in the real engine before generating many. Do Meshy/Leonardo generation yourself; ask him only if Meshy credits < 1000.
- No self-merge. Game is NOT yet on Sand Labs: index.html is >100 MB (GitHub limit), media must be split out first (music, video, GLB) — owner now wants it on Sand Labs + GitHub, planned as its own version.
- Not done yet / ideas: deer legs (static GLB, needs rigged quadruped via Meshy), hunter with spear/bow, farm animals near farms, gate/buy/UI sounds, world-map redesign, keep-level gating, ships, autosave "invalid or unsupported city data" message (need full text), music first click.

## Command to give Codex when Claude's limit is near
"Read docs/CODEX_HANDOFF.md in the Shattered Crowns repo, then docs/V074_HANDOFF.md and docs/ASSET_INVENTORY.md, branch work/v073-3d, and continue from the 'Not done yet' list. Follow the owner rules in that file."

## Web build / GitHub (3 Dec 2026)
GitHub rejects files >100 MB, so on GitHub the game lives split in `web/` (index.html shell + web/data/glb.txt, people.txt, media.json). `python3 scripts/join-web.py web out.html` rebuilds the single-file index.html (verified byte-identical), `python3 scripts/split-web.py index.html web <version>` splits it. The single-file index.html is the working source (edited by paired replacements, see above) and the owner's ZIP/file:// build. Sand Labs hosts the split build at previews/shattered-crowns-0.83/ (hub 4.46).
