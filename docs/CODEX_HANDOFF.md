> **Latest owner playtest backlog:** [Staged roadmap](PLAYTEST_ROADMAP_2026-12-04.md). Implement gradually; preserve the approved working game. Future proverb timing is10minutes first/20minutes later, superseding older6minute rules.

## Local0.97 candidate —4December2026
Owner approved0.96 and requested narrow audio/pause/input fixes. Read validation/v097-audio-input.md for real-pointer reproduction (1pxmovement misread as70pxdrag) and bounded patch. Build on full0.96 with scripts/build-v097.py; never replace the whole historical audio/controller core from older sources. Keep Oath story/music/motions. Prior gameCI still running at last observation; no game push/cancellation. Publication remains prepared PR92 pending owner/Claude merge.

## Current local0.96 candidate —4December2026
Owner approved The Oath of the Homeless and all-film poetic rewrite. Source changes committed; see NARRATIVE_DIRECTION.md and validation/v096-oath.md. New funeral retained,18cinematic real-media checks and real-city startup/camera/worker/film controls passed. Complete ZIP includes narrative handoff. Sand Labs PR92 prepared for0.96; not claimed live. Prior0.95 gameCI was still running when inspected, so no additional game push/cancellation. Do not lose this local0.96 continuation or overwrite with old compact HUD branches.

> **Current owner-approved story and subtitle direction (4 December2026):** Read [The Oath of the Homeless](NARRATIVE_DIRECTION.md) before changing story, films or captions. Applies to every game video: emotionally rich original Shakespeare-inspired English, consistent existing visual style, maximum reuse of old clips, preserved approved music/motions. Includes succession crisis, village sheltering refugees, destruction, shared exile and founding oath. Distinguish approved direction from shipped code.

# Handoff for Codex (Claude -> Codex), 2026-12-03

Read first: AGENTS.md, docs/ASSET_INVENTORY.md, docs/V074_HANDOFF.md (v0.84.0 section), docs/OWNER_IDEAS_NEXT.md. Branch: work/v073-3d. Last commit 77bb308 (v0.84.0). Owner is Greek: reply in short Greek. Do not self-merge. Before each new version, tell the owner what it contains and get his OK. Each version = small visible graphics upgrade + several checkable changes.

## State
- v0.84.0 delivered as ZIP (index.html ~148 MB + Greek START-HERE.txt). NOT yet published to Sand Labs (Sand-Labs-Public: previews + projects.json + embedded project-data JSON in index.html, bump pageVersion, AI-CONTINUATION.md) and NOT pushed to GitHub (PR #97 branch release/v0.83.17-web or a follow-up). Owner asked to be asked first.
- Game logic lives only in the single index.html (minified); 3D layer is src/v073/game3d.js embedded as a JSON string: every 3D change must be applied twice (raw in src, json.dumps(s)[1:-1] in index.html).
- v0.84.0 contains: river crossing only via bridge (move() wrapper before scMoveCore, bridge corridor x 458-542, y 292-338), meat carried to Granary/Keep after a deer kill (carryStart/carryTick in game3d.js), farm herds (farmTick: sheep 3 / cow 2 / chicken 4).
- Tests: /tmp/t_river.py, /tmp/t_hunt8.py via /tmp/run.sh (Playwright, serves repo on :8766; page load takes ~45-240 s). /tmp may be wiped; recreate if needed.

## Owner feedback on 0.84.0 (to fix in 0.85, agreed in principle, awaiting his OK)
1. Bridge: he wrote "1. Η γέφυρα" without saying what is wrong. ASK him (or ask for a screenshot) before changing it.
2. Hunting: after a kill the worker stayed idle. Cause suspected: up to 3 hunters go; only the killer (huntKill -> carryStart) carries, the other two get order=null in huntTick and idle at the carcass. Fix: every hunter carries a share (3 x 6 food) then returns to previous job. Test with 3 workers WITHOUT teleport.
3. Autosave error "invalid or unsupported city data ... key:scLabel": root cause is `site.scLabel=txt` assigned on construction-site objects (main script, searched via `site.scLabel=`), which then get serialized and rejected by the save validator. Fix: define it non-enumerable (Object.defineProperty(site,'scLabel',{value:txt,writable:true,configurable:true,enumerable:false})); game3d reads b.scLabel only. Verify autosave no longer errors while a house is under construction.
4. Farms: owner wants different farm types instead of "Smallholding -> Upgrade to Cornfield" (Look 1 of 3). Proposal sent to him: on placing Farm ask type: Wheat farm (cheap, steady food), Cornfield (more food, more cost, road needed), Animal farm (choose sheep/chickens in the building panel; meat, sheep also give Trade Goods). Different ground look per crop. Info stays inside the building panel, no new floating menus. Pigs only after a clearly better model exists (art must beat existing quality). Growing fields on the map = later.

## Later list (see OWNER_IDEAS_NEXT.md)
Spear/bow hunter graphic (Meshy pilot first), pig/chicken/sheep walk animations, bridge/ford graphic, open map + world map, Sea of Conquest-style graphics, harbour look, UI sounds, music first click, ships.

## Rules from owner (memory)
Graphics start at High and are never lowered automatically; visible Full screen button (no forced fullscreen); no MB sizes on loading screen; building info only inside that building's panel; no frequent CI polling (check once after 1.5 h); Sand Labs text in English, times as GMT+2; do the Meshy/Leonardo generating yourself; credits floor 1,000 for Meshy.

## Delivery recipe
Build index.html, zip with Greek START-HERE.txt (30-second checks, what is new, what is NOT done), send to owner, then publish on Sand Labs and GitHub only after his OK. Update this file at the end of every session.

## Update 19:30 (uncommitted-then-committed, UNTESTED in browser)
Applied in index.html + game3d.js (paired): (a) scLabel made non-enumerable (autosave fix), (b) all hunters carry a share of the 18 food (carryStart(u,a,share), huntKill loops over hunters). Version string still 0.84.0: bump to 0.84.1/0.85.0, run /tmp/t_hunt8-style test with 3 workers and check autosave while a house is being built. NOT done: farm types + their ground graphics, bridge (waiting for owner), new graphics (owner said "make any graphics needed": do a small Meshy/Leonardo pilot for crop-field looks first, per owner rules).

## Owner clarification 19:29
- Bridge: works fine, owner is happy. Item 1 CLOSED, do not touch the river rule.
- Hunting symptom (precise): the worker kills the deer, then STOPS and does nothing: does not pick up/carry the meat. Owner re-clicked to make him collect it; the worker walked next to the carcass and again did nothing. So the carry did NOT happen in real play even for the killer (my teleport test passed, real play did not): root cause still unknown. Reproduce first: run a real hunt with 3 workers (no teleport; deer outruns workers at low fps, use hp=1 only, no teleport), log u.order/u._meat/window.sc73Hunt.carries after the kill; check whether carryStart returned false (window.scHoverBuildings keep/granary team===0?) or whether the main script clears the move order.
- Planned robust design: kill leaves a carcass with meat; right-click on carcass with workers selected = walk to it, pick up (visible prop), deliver to Granary/Keep (+food on arrival). Auto-assign nearest hunter after a kill as well. Re-clicking a dead deer must not fall into huntStart (a.dead) and silently idle.

## Update 19:50: v0.85.0 built (ZIP /tmp/shattered-crowns-0.85.0.zip, may be wiped; rebuild from index.html + Greek START-HERE.txt)
Hunting hypothesis: only the killer carried, others idled (matches owner symptom incl. re-click on dead deer doing nothing). Fixed: all hunters carry; right-click carcass carries leftover meat. Still to verify by owner. NEXT: farm types (Wheat/Cornfield/Animal) + crop ground graphics (small pilot), animal walk/pig model, publish 0.85 on Sand Labs/GitHub after owner OK.

## Owner confirmation 19:48: v0.85.0 hunting WORKS (worker killed deer, walked to the keep carrying meat, food rose). Closed. Owner will re-check the 2-3 worker case himself.
Small leftover: dead deer stays on the ground after delivery (owner unsure whether more meat is left). Make the carcass fade out/disappear when a.meat reaches 0 and all carries are delivered (huntKill/carryTick in game3d.js, paired edit).
## NEXT VERSION (owner said: proceed; graphics + some animation each time, test together)
Suggested 0.86 scope (tell the owner and get his OK first): (1) farm TYPES chosen at build time (Wheat / Cornfield / Animal farm) instead of the Smallholding->Cornfield->Mill upgrade ladder. Implementation pointer: building table entry `farm:{label:'Farm',art:[null,'farm','upgrade_farm_2','upgrade_farm_3'],cost:[...],perMin:[...],names:['','Smallholding','Cornfield farm','Mill farm']}` in index.html (search `names:['','Smallholding'`); the panel text "Look N of 3" comes from the generic upgrade panel nearby (search `Look '+lv+' of 3`). Keep the generic upgrade code for other buildings. (2) crop ground graphics (wheat yellow, corn tall green) as a small pilot first, (3) carcass fade, (4) one small animation (e.g. worker harvesting crops). Farm herds already exist (farmTick in game3d.js: sheep 3 / cow 2 / chicken 4) and can become the Animal farm.

## Update 20:05: v0.86.0 = AoE controls (left-drag box select; pan via edges/WASD/arrows/middle-drag/Space+drag). Owner was furious about drag-panning; do NOT revert to left-drag panning. Video showed he could only click-select one worker. Confirm with owner that edge scroll feels right; still pending: farm types, graphics, carcass fade.

## Update 20:10: v0.86.1 controls FINAL: left-drag pans, Shift+drag (or drag starting on/near own people) = box select. Both tested (t_box2.py). Do not change controls without testing both. Never revert to v0.86.0 AoE-only.

## Update 20:35: v0.86.2 built. Owner: controls (pan/box) work perfectly now, do not touch. Fixed Full screen button during loading; cornered-deer stuck hit (unreproduced).
Owner wants the next version to have "5 things" with graphics + animation, quickly (credits almost gone). Suggested 0.87 list (confirm with owner): 1) farm types Wheat/Cornfield/Animal (see pointers above) 2) crop ground graphics pilot 3) carcass fades after delivery 4) worker harvest animation 5) deer cornered/stuck check at river bend. Keep it testable in 30 s each.

## Update 20:55: v0.87.0 built = farm types (see V074_HANDOFF v0.87.0). Owner said leave the cornered deer. Remaining: harvest animation + field sway/growth, better crop graphics (Meshy/Leonardo pilot; owner gave access, do generating yourself), pig model, Granary/Keep carry tested only with Keep.

## Update 21:05: v0.87.2 = farm types final (see V074_HANDOFF). Verify at Market that Trade Goods from Animal/Wheat farms actually turn into gold (not checked). Graphics wanted next: better crop fields (wheat/corn), pig model, worker harvest animation, sheep/chicken walk, bridge. 

## Update 21:25: v0.88.0 (farm pop-up + sway). NOTE: during this session another process edited the same working copy (the v0.88 pop-up appeared uncommitted while I was working): only one agent may edit at a time.
## OWNER REQUESTS FOR THE VERSION AFTER NEXT (0.90): (1) lower all sound effects by at least 15% more (they sit too much on top of the music; balance to be tuned together); (2) proverbs appear much more slowly, one every 6 minutes, and show a small graphic with each (bust/portrait of the person who said it). Also next (0.89): scarecrow + crop heads on fields (planned), harvest animation, pig model, better crop graphics.

## Update 21:40: v0.89.0 = crop heads, scarecrow, hay bales. Correction: Codex did not work today; the parallel edit seen earlier was another instance of this same Claude session. Next (0.90): sounds -15% more, proverbs every 6 min with a small portrait; then harvest animation, pig model, Market sells Trade Goods check.

## Update 21:45: v0.90.0 = effects -15%, proverbs every 6 min + initials badge. Meshy workspace is open/logged-in in owner's Chrome, but files downloaded there land on his PC, not in the sandbox: a model for the game must be given to the agent as a file (or via API key). Pending art: pig (Meshy text-to-3D + rig + walk), real proverb portraits (Leonardo), crop field art, bridge. Owner wants richer versions: graphics + gameplay, not single-topic ones.

## Update 21:50: v0.90.0 published to GitHub on branch release/v0.83.17-web (PR #97, web/ split build, commit 21a2f46). The work branch work/v073-3d is local only (root index.html is 148 MB, never push it; publish via a worktree of the PR branch + scripts/split-web.py index.html web 0.90.0, then copy src/, docs/, release.json). Sand Labs publication of 0.90 still NOT done (owner opens it from Sand Labs). CI (required-ci) will run on the PR; earlier failure was a cancelled VERIFY job, not code. Next version: seasons gameplay (winter lowers farm yield, Granary buffers), seasonal events pop-up, crop/animal icon art for the farm pop-up (replace emoji; Leonardo images attached by owner), pig model when owner attaches Meshy GLB.

## Update 22:10: v0.91.0 = fences + seasonal harvest. Check the Animal farm ring fence (r=104 may be too large/cross buildings) and the winter/autumn multipliers in play. Publishing recipe is in the 21:50 update; owner wants EVERYTHING pushed to GitHub from now on. Next: icon art for the farm pop-up (waiting for owner's Leonardo images), seasonal event pop-ups, pig model (owner attaches Meshy GLB).

## Update 22:50: v0.92.0 (see docs/V074_HANDOFF.md). Check in real play: pre-build crop modal then placing a farm (crop cost paid at completion), no building inside field/pen, click on field opens farm menu, smaller houses, event card pause. Pending: icon art for the farm modal (owner sends Leonardo images), seasonal events, pig model.


## v0.93.0 — recovered owner ZIP
- Owner supplied four 30 MiB-or-smaller parts, joined to 100,149,456 bytes. ZIP CRC passed; SHA-256 `f838c8904a9ea4df0c0e658841c15cb1d4ff65429480488807b37b052be788e4`.
- Contains `index.html` + `START-HERE.txt`; no extra handoff or Leonardo upload inventory. Game declares 0.93.0. Exact embedded 3D source recovered into src/v073/game3d.js; 0.93 rock/gold variation and mining chips retained.

## v0.94.0 candidate — owner-approved performance work (4 December 2026)
- Owner clarification: gameplay after films is relatively smooth; the main stalls happen in films. No hunting/animal/crop changes requested or made.
- `src/v094/performance.js`: map drawing stops behind opening/scene film overlays, including paused/buffering films, and during boot/start screens/hidden tabs. Simulation tick remains outside the draw gate; story players retain their existing pause ownership and captions.
- Settings (both start screen and in-game) add optional Light test mode, 30/20 map FPS, Check performance and Apply recommendation. Light mode disables shadow rendering, uses 0.65 map pixel ratio and low decoration density. Manual High/Medium/Low exits Light mode; normal existing graphics remain selectable.
- Automatic check measures browser frame delivery only after the real 3D city is ready, with 1.5 s warmup + 4 s sample. Loading, films, paused city, hidden tabs and changed settings restart/exclude samples. Measurement/recommendation never applies itself. Existing Auto remains an explicit player choice. Results cannot claim a higher untested tier when measured on Low or in Light mode.
- `src/v094/media-loader.js`: no eager conversion of every film, and no timer parsing the entire music/video catalogue during playback.
- Web build: all 17 films and 22 tracks stored as original individual media files; the catalogue is small and inline. No transcoding/quality loss/new assets. Removes the old 85 MB all-media synchronous fetch/JSON parse from web startup. Offline standalone still contains original embedded media.
- Rebuild from owner HTML: `python scripts/build-v094.py /path/to/0.93/index.html /path/to/standalone/index.html web`. Recover standalone from committed web via `node scripts/ensure-index.cjs` or `python scripts/join-web.py web out.html`. Never commit generated root index.html (~149 MB).
- Verification and outstanding publication status: see `docs/validation/v094-performance.md`. No merge authorized. No game push while the observed PR97 verify job is running.

## Woodland worker asset pilot — 4 December 2026
Owner approved one worker changing tools/animations by job, retaining identity/clothes. New Leonardo reference and Meshy7.5 generated model received as two GLBs in assets/v095/incoming. Low-poly was gray (normal only), high-poly contains color. Texture transfer to low succeeded: assets/v095/worker-pilot/woodland-worker-colored.glb,4,480 triangles,1,713,324 bytes,1024 color and normal textures. scripts/check-worker-pilot.py passes and front/back comparisons visually checked. Sources preserved; no new paid AI generation. Branch art/worker-texture-pilot is an asset-only pilot based on the0.94 performance branch, not a released0.95. Blender scene files ignored; reproduce with scripts/bake-worker-pilot.py and scripts/render-worker-pilot.py. Delivery copy /workspace/deliverables/woodland-worker-colored-low-poly.glb. Next requires a skeleton/rig: user can upload the small colored GLB to Meshy via existing Upload and share rigging UI; no need to generate or texture another character. Reuse existing worker/archer animation clips where compatible. No game code integration, version bump, remote push or merge performed.

## Latest owner asset audit / animation export
Received `assets/v095/incoming/woodland_worker_animated.glb` (Mixamo,All Added,Single file,Rigged Character):6 clips Running,Walking,shoot_bow,harvest_crop,harvest_cut,harvest_sickle;66 joints;4,480 triangles;3.3MB with color. Inspection JSON alongside it. No game integration yet. Owner wants3 animation variants used only where appropriate (cutting/gathering/carrying), desynchronized start/rate. Also suggests existing Running for hunting pursuits and retreat under attack; don't claim implemented. Current request was audit including horses,ships,and other graphics, not just animations: docs/validation/asset-audit-2026-12-04.json. Keep existing graphics, never re-download all Meshy assets blindly.

## v0.95 worker integration — 4 December 2026
Owner confirmed0.94 performs well, then authorized worker integration and GitHub upload after checks. Branch feat/v095-worker-harvest. See docs/validation/v095-worker-harvest.md and docs/superpowers/plans/2026-12-04-worker-harvest.md for scope, tests, limitations and delivery. Prepared GLB retains owner geometry/color/66-joint rig, strips horizontal clip travel, adds rotation-only legacy work/idle clips. No new generations. Three farm actors represent current economic staff, not additional population or orders. New retreat AI, cavalry and unused ship3D assets are out of scope. Never merge own PR.

## Already verified by the owner (2026-12-03) — never re-ask
Google login via Bios works (incognito test passed), Supabase URL config and redirects are correct, account-saves SQL migration applied (sand_app_saves 1/1/1), bright-processor function deployed. Full list: private repo docs/ATLAS-HANDOFF.md section 8.
