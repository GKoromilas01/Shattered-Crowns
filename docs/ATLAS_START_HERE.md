# Atlas: start here (Shattered Crowns)
1. Read docs/ATLAS_HANDOFF_SAND_LABS.md (whole portfolio, rules, owner actions), then docs/V074_HANDOFF.md, docs/CODEX_HANDOFF.md, docs/OWNER_IDEAS_NEXT.md, docs/ASSET_INVENTORY.md.
2. This branch (PR #97, do not merge without the owner) holds the newest game: v0.92.0 as web/index.html + web/data/ (split build), sources in src/, notes in docs/. The 148 MB single-file index.html is never pushed.
3. Headless tests are in docs/tests-headless/ (copy to /tmp, `./run.sh script.py out.txt`; it serves the repo root on :8766; the game needs about 50 s to start). Some scripts expect the single-file index.html at the repo root, which you can rebuild from web/ (see scripts/split-web.py).
4. Leonardo.ai and Meshy.ai credits exist; propose a version to the owner BEFORE building, bundle graphics + gameplay, never change the map controls (left-drag pans, Shift-drag selects).
