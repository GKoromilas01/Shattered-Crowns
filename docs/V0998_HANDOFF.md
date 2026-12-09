# 0.99.8 - culture colours on the six-homelands screen
Built by Claude on 2026-12-08 as a small patch of the EXACT accepted owner 0.99.7 (HTML sha256 34e197c2ee505207d272dd8369eb63590cdd766f6b7c2cfd559aed1f9c381a3c). Output sha256 fbd8494767a1b70fe0f0484246333b5d5161a2fe942a832b57e20e12e8739117.
- Change: Romans red, Celts green, Arabs gold, Vikings blue, Greeks teal, Chinese rose on the selection card, village glow and Begin button. Reproduce: `python3 scripts/build-v0998.py <0.99.7 index.html> <out index.html>`.
- Tested in headless Chromium: version 0.99.8, all six selections set the right colour, no page errors, screenshot checked (Vikings). NOT run through the full CI or the long save/road/audio/3D tests. Owner ZIP: Shattered_Crowns_0.99.8_Preview.zip.
- Owner decision: continue on the Codex 0.99.x line. My older 0.93 line (rocks, mining effects, branch work/v073-3d, PR #97) is NOT merged into 0.99.x; PR #97 CI timed out (see private ATLAS-HANDOFF section 9). Decide with the owner whether to port the 0.93 rocks/effects.
- Not done (needs art/credits, owner has not supplied): green valleys in the snowy south of the map; farm-window icons (wait for Leonardo wheat image); culture-specific buildings and music.

## 0.99.9 (same night): culture colour on clothes
scripts/build-v0999.py patches the exact 0.99.8 HTML (output sha256 9175bfb1657e96a232016382ce69f7e79c1057d71dafb2a5dc5208a5607c844f). Team-0 rigged characters get cloned materials tinted 55% toward the culture colour (cultCol() reads scCampaign.status().originId); the fallback procedural people use the colour too. Enemy (team 1) untouched, stays red; Romans use violet in-game so they never match the enemy red. Tested: version 0.99.9, starts a Vikings village, no page errors. NOT inspected up close and NOT in the full CI. Owner asked that war sides be distinguishable; check zoomed screenshots first.
Note: 0.99.7 already contains the v0.93 rock/gold variants and mining effects (checked in the HTML), so nothing to port.

## 0.99.10: village pill, soldier rings, keep flag
scripts/build-v09910.py patches the exact 0.99.9 HTML. (1) DOM pill #sc9910Village top-left shows "<city> · <culture>" from scCampaign.status().originId + sc995Atlas.starts(). (2) Ring under every non-worker unit: red for team 1, culture colour for team 0 (reg.u create callback). (3) Waving cloth flag on the team-0 keep (reg.b update callback, culture colour). Tested in headless Chromium: starts a Vikings village, no page errors, flag and rings visible in a screenshot. NOT in full CI. Open item from owner: workers' clothes still look brown in game (tint of 0.99.9 is subtle on their textures); soldiers look fine. Look at it later, maybe use an explicit sash/vest mesh instead of material tint.

## 0.99.11: crest on keep flag + shadow refresh
scripts/build-v09911.py patches exact 0.99.10 HTML (output sha256 e25f00c82c5cf3b168fe0ec378c4aa213cf97bc102bfa83d7833138d062ee3ce). Flag cloth gets a canvas texture (colour + frame + the SVG crest from scKingdomUI.bannerFor). Shadow map is disposed/recreated at frames 60, 240, 900 as a guess against an INTERMITTENT start-up glitch the owner saw on his PC (dark rectangle over the terrain, black trees, old camera buttons visible; probably the shadow map, not reproducible in headless). Owner decision: no separate instructions needed for Atlas, he and Claude/Atlas work together; Claude records state here at the end of every session. Existing Leonardo banners: assets/v047/runtime/banner_{blue,green,crimson}.webp (only 3, not per culture); owner offered to generate new culture flags in Leonardo if wanted.

## 0.99.12: house pennants, stronger worker tint, clickable village label
scripts/build-v09912.py patches exact 0.99.11 HTML. Pennant on every team-0 house (reg.b update callback, culture colour, waving); tintMat now takes strength: workers .9, soldiers .55 (experiment: watch worker skin); #sc9910Village click opens sc995Atlas. Tested headless Chromium: starts, no page errors, pennant seen near the house chimney. NOT in full CI. Next ideas (not started): worker sash/vest mesh instead of material tint; six Leonardo culture flags (only banner_blue/green/crimson exist); southern map valleys art; culture-specific buildings/music.

## 0.99.13 (2026-12-08)
- All 6 Leonardo culture flags (assets/culture-flags, crops in README + scripts/build-v09913.py) on keep flag, house pennants, selection card, village pill. Chinese = chinese_rose_dragon.jpg (key brookstead).
- Workers: tint .9 -> .6 plus small cultural belt (torus on holder). Soldiers unchanged.
- Shadow start glitch NOT fixed; need owner phone video. No diagnostic added.
- Plan stages for war: no war until after first-10-minutes pass; 0.99.16-18 threat/choice, 0.99.19-22 raids, post-1.0 big war.
- Base: exact 0.99.12 html (sha e34d72a0...); out sha b3da014b...

## 0.99.14 (2026-12-08)
- Flags on selection-map pins (replace old crest shield); circular emblem top-right of selection card removed (owner request). In-game start banner (scStartBanner) still old crest: candidate for next.
- Owner clarified two modes: Against computer and Online (massive persistent, needs new-player shield; async Travian-style recommended). War already exists in code (scWarTick: warning at 480 game-s = ~24 real min, first raid +240, waves every 360, max 6; game pace 1/3). Proposed for 0.99.15 (awaiting owner OK): warning ~10 real min with visible scout, first small raid ~15 min (2 units), growing waves; start menu gets Against computer / Online (coming soon).

## 0.99.15 (2026-12-08)
- Keep Upgrade: cost 300 gold + 250 stone (was 80/100); button hidden until gold>=400 and stone>=300 (reads #resGold/#resStone; game rewrites those each frame so test via window.sc9915Check()).
- Shadow start glitch: headless cannot reproduce (brightness constant). Mitigation UNVERIFIED: sun.shadow.intensity 0 for first 90 frames then ramps to .62.
- Intro music: owner opens file:// so nativeFileMusic path; fileEl.volume used smoothed music gain (.32 for non-playlist styles -> 1.2), causing quiet start. Now constant 1.2 while file track plays. UNVERIFIED by ear.
- Start-screen banner (#scStartBanner) replaced by culture flag image.
- Owner praised flags/colours. King image idea: advised against for now (card already has camp art + flag).

## 0.99.16 (2026-12-08)
- Owner screenshot of glitch (persisted in 0.99.15): all GLB models (trees, keep) BLACK, terrain without grass texture, a lighter rectangle at top-left; i.e. likely terrain/model textures (async-decoded images, U.tG/tR/tD via texIn) not yet uploaded -> WebGL samples incomplete textures as black, plus shadow map allocation on his GPU. Headless cannot reproduce (swiftshader loads instantly).
- Mitigation (unverified on his PC): #sc73Gl canvas opacity 0 until ground textures loaded AND intro finished AND >150 frames AND >2.5 s since (failsafe 8 s), then .7 s fade. Retriggers on sc-city-started/restored. Shadow-intensity ramp from 0.99.15 kept.
- If glitch persists: ask owner for phone video; next idea = renderer.initTexture() on all model textures + renderer.compile() during intro.
- Worker belt bigger (torus 3.4/1.15) with emissive. Owner: music OK in 0.99.15; war postponed ("later"), Online mode design deferred.

## 0.99.17 (2026-12-08)
- ROOT CAUSE of start-up flash: the intro film (and the game's own startup cover) end on window event 'sc73-painted', dispatched by sc73 wrapper as soon as the first 3D frame returns drawn. That is before terrain/ground textures/shadows are ready on owner's PC -> 1-3 s of black models / empty scene. NOTE headless (navigator.webdriver) SKIPS the intro unless ?intro=1 — all earlier headless tests never exercised this path.
- Fix: 'sc73-painted' now held until the 3D canvas veil reports ready (#sc73Gl.__shown===true: ground textures loaded, >90 frames, >1.2 s; failsafe 9 s in wrapper, 6 s in veil). Veil from 0.99.16 kept; renderer.initTexture/compile pre-warm at frames 5/40.
- Verified headless both normal and ?intro=1 (skip click): painted flips only when canvas opacity reaches 1.
- A separate black "Loading game" overlay was tried and dropped (z-index below game UI; redundant).
- "Year 765" badge = old governance real-time calendar (localStorage sc_calendar_v110, shared across file:// previews). Key removed on every load via script right after <head>.
- Not yet confirmed on owner PC. Do not claim fixed.

## 0.99.18 (build09918.py, base 0.99.17 sha 24fdb08a…)
- Farm popup icons: Leonardo image assets/farm-icons/farm_icons_source.jpg (Lucid Origin), background keyed out -> 128px transparent PNG data URIs (icon_wheat/corn/animals.png).
- Farm popup is delayed: a farm is first asked about 30 s after it is first seen (window.__scFarmSeen), then every 90 s as before.
- First-goal banner #sc9918Goal: goals house x2, farm, road, counted from baseline taken 6 s after entering the game (starter buildings also fire sc:built). Hidden on entry/intro screens. Hook: window.sc9918Goal.status().
- Output sha 562c8cd7e5c6408491a746f1a9d8eb8a105da925608551b46b712bef17af29ee. Tested headless (popup at ~25 s, goal sequence, no page errors). Not tested with ?intro=1 (no intro code touched).
- Next ideas: green valleys in the southern map (needs art), culture buildings/music, ruler portrait in keep panel, Against computer / Online (coming soon) buttons. War and online stay postponed by owner.

## 0.99.19 (build09919.py, base 0.99.18)
- Audit of all 6 cities (window.scRTSNodes): home 20 tree/14 stone/7 gold, brookstead 20/12/5 were fine; briar-4, briar-3 had 5/2/2, stormhaven-2 4/2/2, saffron-3 2 trees/2/2. Owner rule: no city may lack any of the 3 basics (wood/stone/gold); amounts may vary by map.
- Fix: after the 'kept' filter in the city start, top-up to min tree 10, stone 6, gold 4 by cloning around existing same-type nodes (ring 36-116 px, 60-250 px from keep, spacing checks). Result: all 6 cities >= 10/6/4.
- Goal banner 4th step 'Gather 20 stone' (cumulative gains of #resStone from baseline; hook window.sc9919Feed(v)).
- Portraits: waiting for a Leonardo image of the 6 rulers (owner to supply). Output sha 075af6085be4d82b813068409434afc96d38571253b37480115e70443c0a3ea2.

## 0.99.19 REVISED: balanced profiles (replaces the plain top-up above)
- Generic step before el('pause') in city start; targets [tree,stone,gold] 22 nodes each, node amounts tree 700/stone 650/gold 750 (totals ~15.1-15.6k): home 8/10/4 (stone), briar-4 Celts 12/6/4 (wood), saffron-3 Arabs 7/6/9 (gold), briar-3 Vikings 11/8/3 (wood+stone), stormhaven-2 Greeks 8/8/6, brookstead Chinese 10/6/6. Excess nodes removed farthest-first; shortfall cloned near existing nodes. Verified all 6 via window.scRTSNodes.
- Owner decision pending his images: ruler portraits go in the keep panel (main) + small on the start banner next to the flag. Output sha ad20385f37cd2246def4cb0d33b3a5137d1e43785659289bfb1e2c5a960465a6.

## 0.99.20 (build09920.py, base 0.99.19) — sha 47bb451f00127b66965d77cf11d96fc8f31105be217f416099c23af11052b9c9
- Ruler portraits (assets/rulers/*.jpg from Leonardo batch1 Roman+Celt, batch2 Arab/Viking/Greek/Chinese; spare frames kept in assets/rulers/ for future cultures — owner wants many more cultures per continent later). window.SC_RULERS data URIs; modal tale via window.sc9920Tale(id). Names: Aurelian Valerius (Roman Emperor), Brannoc Ravenhair (Celt Chieftain), Karim ibn Zayd (Arab Sultan), Halvard Bluecloak (Viking King), Kallias of Corinth (Greek Archon), Han Wuyi (Chinese Emperor). Stories fictional, tied to each culture's origin.
- Equal start for all 6: only Keep, gold 240/wood 220/stone 60/food 120, population 8 (origin JSON patched, runtime removal of non-keep team-0 buildings before el('pause')). HUD counter ignores init-time sc:built via window.__scCityLive.
- Keep upgrade cost/gate 10,000 stone+wood+gold (owner order). Deposits today total ~4-6k per resource so unreachable; owner must decide: regrowing deposits / bigger deposits / markets.
- OWNER REQUIREMENTS (must do, plan with owner): queens, advisors, spies etc. trained from Keep or new Armory building together with soldiers; generals made by war AND by military academies/schools; new buildings (Armory, Academy). Propose design next.

## 0.99.21 (build09921.py, base 0.99.20) — sha 9fbe83ff4ad6dbf02516f681d97e90eda5f067965e0521526cd30b1ae315f725
- Deposits regrow after 600 game-s (≈30 real min at pace 1/3) with tree 200 / gold 160 / stone 200 (was 45 s with 240/300/260 — i.e. resources were effectively infinite, so the 10k keep upgrade was reachable too easily). UI strings updated.
- Correction: my earlier note that 10k was unreachable was wrong (see above).
- Still TODO (owner agreed): Armory building (soldiers/archers/spies/advisors trained there, not at Keep), Academy (generals), queens/advisors/spies; culture-specific castle+house models, pilot Vikings + Arabs via Meshy, then other 4. No barracks/armory/academy building exists in code yet (only ROLE map entries) — needs: construction menu entry, cost table, placement, 3D model mapping, train queue spawn at that building.

## 0.99.21 re-issue — sha 31e913d2be889243565a409d3d083e62062021eafc067872db60d01caee61083
- Bug: tale modal on the culture selection screen was invisible because the start screen is a top-layer <dialog id=scKingdomPanel> and body is visibility:hidden. Fix: modal uses popover=manual + showPopover() + inline visibility:visible!important (works in-game and on the selection screen).

## 0.99.21 re-issue 2 — sha 4af5b2c1d92f4158218d77e61832efb125ecc8b6da087784463cb65f26b830c3
- The selection screen is a modal <dialog id=scKingdomPanel>: everything outside it is inert, so the tale modal must be appended INSIDE the open dialog (no popover) with inline display:flex/visibility:visible !important; outside a dialog it uses popover=manual. Close button verified. Known quirk: Esc closes the whole selection dialog (page's own handler fires first); Close button is the intended way.

## 0.99.22 (build09922.py, base 0.99.21) — sha 75d9cd3f07f9b95289931599ba46c4c4ac7f1d4a294dc2c394d49ee8943443a8
- Owner wants version checks delivered as the on-screen GOALS (not Advisor Tester). Goals now: read ruler tale, 2 houses, farm, road, gather 20 stone, well, market. Banner top follows #sc73Gl top (header height varies).
- #sc65Banner (old 3-banner picker in keep menu) hidden via CSS; culture flag is the banner.
- Music: setMusicStyle reset playlistIndex=0 and scPickNext was sequential, so only host/byzantine/celtic ever played. Now random start + shuffle bag over all 21 tracks (verified 21 distinct in 45 nexts). Owner will split music by culture later when more tracks exist.
- ARMORY (owner decisions pending design agreement): new building type 'armory' needs ~25 touch points (quickDock button, civicCosts, scConstructionTimes/Radii, addBuilding hp/radius, paint tables, buildingTypes list, scBuildingMenus.register, 3D model mapping, train queue spawn at armory). Plan: soldiers/archers trained only at Armory after a starting allowance of 3; later advisors/spies/queens/generals and Academy.

## 0.99.23 (build09923.py, base 0.99.22) — sha 4f8bed8053b081c488701161ea9011c590989cd382cacd709d1c0ec03b208e16
- NEW building `armory`: quickDock button + palette entry, cost 100 wood/80 gold/40 stone (civicCosts), build time 60, radius 26, placement lists, save list, 2D art (armoryArt + ctx branch), PLACEHOLDER 3D model `BUILD.armory` (clay-tile roof, red shields) inside the JSON-escaped game3d blob (newlines there must be the two characters backslash-n, a real newline breaks JSON.parse and 3D falls back to 2D!). Owner wants Leonardo/Meshy quality: replace with a Meshy model (KIT.armory) next.
- Armory panel via scBuildingMenus.register('armory'): Soldier/Archer buttons call the Keep's #soldier/#archer spawn; Advisor/Spy/Generals shown as "coming later" (not built).
- Keep gate: first 3 soldiers/archers free (window.scFreeMil, reset on sc-city-started); afterwards an alive team-0 armory is required; recruits spawn beside the Armory. Label #sc9923Free next to #archer.
- Goals extended: armory built, soldier trained inside it (event sc9923-train).
- Film: SCENES.armory in sc62FirstScenes ("What We Forge to Keep the Peace", two Shakespearean lines), media/video/armory.webm (assets/videos/armory.webm), made with vidIQ MiniMax H3 (30 credits; 30 left, renews 2026-12-20), graded to the palette of the other films (warm brown, sat ~0.45, 960x540 24fps VP9). Film only plays when not headless unless ?intro=1; tested.
- Tests: /tmp/t9928 (flow), t9930 (render), t9932 (real click placement: costs deducted), t9933 (film). Errors none.
- OWNER IDEAS (2026-12-08): many more graphics wanted, static and video, same style/palette: more proverb cards (about 10 exist), more first-building films, animations. Leonardo credits available; the same art may be reused in other Sand Labs apps. Candidates to propose: films for house/farm/well/granary/bakery/clinic/Academy, proverb cards per culture, ruler portraits for queens/advisors/spies/generals, Armory per-culture art. Owner never wants Leonardo for the Armory film; I make video with vidIQ (cannot download from videogen.vidiq.com in the sandbox: owner downloads and attaches).
- STILL TODO: Meshy Armory model; Vikings+Arabs castle/house pilot; advisors/spies/queens; Academy/generals; green valleys; PR/CI.

## 0.99.23 re-issues (same build script)
- r2: Armory card cost+icon (cost tables keyed by label exist in 6 scripts; keys map in sc27; commandIcon branch), tale goal text shortened and banner clickable (pointer-events set per goal).
- r3/r4: New Game used window.confirm() when a save exists; the browser dialog drops the page out of full screen and the menu reset to home. r3 used a two-click in-page confirm (owner disliked it); r4 removes the confirm entirely (New Game only opens the culture screen, nothing is destroyed). Never use window.confirm/alert in this game.
- OPEN: owner asks whether more builders speed construction (code: 1/1.6/2.1/2.5 per game-s for 1/2/3/4+ builders, only workers within radius+13 count); my headless test could not select different workers per site — measure properly next version.

## 0.99.23 r5 — start screen + single advisor (owner request)
- Start menu: New Game (one click) / Continue previous game (latest save) / Load saved game (file picker, same codec as Save & resume).
- Advisor: only the "New player" advisor remains (Tester option removed, scAdvisorMode forced to 'player'). On/off lives in-game: checkbox "Open the Advisor when I start a new game" next to the advisor panel (localStorage shattered-crowns-advisor-on-v1).
- Headless test /tmp/t9941.py: 3 buttons, culture dialog opens, no dialogs/errors. Full screen button untouched.

## 0.99.24 — builders time-left readout
- Measured with direct ticks (not real time; headless runs ~0.01x speed): 1 builder 4.5 progress/5s, 2 builders 7.2-8.1 (1.6x), 3 builders ~2.1x, cap 4 builders (2.5x). House needs 36 progress. So the engine DOES scale; owner's impression of equal speed is likely because only 1-2 workers were actually assigned (selection) or travel time dominates.
- Added: assign message and Worksites panel show "about Ns left (more builders = faster, up to 4)". Version string 0.99.24. Same patch script (build-v09923.py, ends with the 0.99.24 reps; bump string done by hand after build).
- Still open: Armory 3D Meshy model, advisors/spies/generals, Academy, culture castles, more proverb cards/films.

## 0.99.24 (final) — "The Builders"
- Owner request: linear build speed, house 60s/1 worker, 30s/2, 15s/4, all buildings. Done: rate [0,1,2,3,4], required = old time ×5/3 (scStartConstruction). Verified by ticks: 1 worker 9.5/10s, 2 workers 19/10s, 3 workers 28.6/10s (60 needed).
- NEW: auto-crew — placing a building with no worker selected sends the 4 nearest non-building workers. Goal added. Time-left readout kept.
- Gathering rates NOT changed (owner said "all resources" — clarify whether he meant gather speed; ask).
- Existing saved foundations keep old required time.

## 0.99.25 — idle workers only
- Owner correction: auto-crew must take ONLY idle workers (!u.order); workers gathering/working keep their job. Fixed.
- NEW: idle workers auto-join the nearest unfinished foundation (max 4 per site), checked every ~1 s in scConstructionTick.
- Test (direct ticks): 3 workers, 1 gathering -> 2 assigned at placement; when the gatherer became idle it joined (3). Version string 0.99.25 set by hand after build (build script outputs 0.99.23).
- Open: gather-speed meaning of "all resources" unclarified; Armory Meshy model; advisors/generals; Academy.

## 0.99.26 — Advisor hire in the Armory
- Armory panel: "Hire Advisor" (150 gold, 20 game-s, max 1 per city) -> +25% construction speed (multiplier in scConstructionTick). Persisted in localStorage `sc9926-adv:<cityId>`. New goal 'hire'.
- Test via direct ticks: hire pays 150, after 25 s window.scAdvisorHired true, panel shows "Advisor hired". No JS errors.
- BLOCKER: sandbox cannot reach api.meshy.ai (proxy 403, no key). Armory Meshy 3D model needs owner to generate in Meshy and attach GLB (or a network allowlist for api.meshy.ai + key). Proverb cards need Leonardo (owner) too.
- Next: Spy, Generals (Academy), ships movement/graphics phase 1, more proverb cards, culture castles.

## 0.99.27 — save fix, Armory-only army, slower film
- BUG (owner screenshot "Autosave failed… invalid or unsupported city data"): scPrepareCity required b.required===scConstructionTimes[type]; my x5/3 build-time change broke it. Validator now accepts old or round(x5/3).
- Keep no longer trains soldiers/archers (tiles hidden via CSS in #sc140Commands; spawn() blocked unless window.__armoryTrain set by Armory panel). 3 starting units remain. Owner idea: Keep later gets Advisors/Spies; Advisor currently hired in Armory.
- Armory film slowed 2x with ffmpeg (setpts=2*PTS, minterpolate blend, vp9 crf33): assets/videos/armory.webm now 10.2 s.
- Test: save() ok with armory+house sites, Keep soldier click spends 0, Armory queues soldier, Keep tiles display none.

## 0.99.28 — Scout + fog of war (pilot)
- NEW unit type 'scout' (scUnitTypes, addUnit stats [60,118,0,0,9], cost 60 gold, 10 s, trained at Keep; tile 'Scout · 60 gold'; 3D model worker_rigged_b — placeholder look). Not a worker, so idle-worker auto-build ignores it.
- Fog: module sc9928Script. 40px grid over the 2450x1600 field; scFogTick (called from scConstructionTick) reveals r=110 around friendly units, 150 buildings, 330 keep, 260 scouts. Persisted in localStorage 'sc9928-fog:<cityId>'. 3D: dark CanvasTexture veil plane at y=42 inserted after scene.fog in startGame3D (renders over trees/buildings; parallax offset a few tens of px). 2D fallback via scFogPaint in draw().
- Known: veil darkens rather than hides objects; outside the W×H map area no darkness; nodes/trees in fog still visible (dim). Next: hide nodes in fog, dim "previously explored" areas, minimap fog, scout-only resource discovery.
- Test: tile click queues scout; explored cells 216→475 after scout moved; save() ok with scout. Real-time movement not testable headless (game ~0.01x), used direct ticks + debug hooks.
- Owner ideas to schedule: culture-specific castles + houses (Leonardo concept → Meshy image-to-3D, pilot Vikings + Arabs), ships movement/graphics phase 1, more proverb cards, Armory Meshy model (needs owner-generated GLB; sandbox cannot reach api.meshy.ai), Spy (needs rival kingdoms on world map), maybe Healer unit linked to houses.

### 0.99.28 r2 — Scout feedback fix (owner: "Scout does nothing, no click sound")
- Cause: the Scout tile had no click-sound/affordability wiring, and the 'Not enough resources' / 'queued' messages only went to #status (not visible). Owner had ~53-77 gold (Scout 60).
- Fix: sound handler regex now /Worker|Scout/; sc31 'scout' for affordability colour; new window.scToast (bottom-centre toast) used by spawn() for queued / not enough resources.

## 0.99.29 — Η Άγνωστη Γη
- Dark map: only Scout reveals fog; workers don't. Resources in dark are gated until found.
- ~90 gather nodes seeded deterministically (cityId hash) on far land (x100–2300, y120–690) once per city; old saves get them too. Node objects keep strict keys (found-state in WeakSet, not on node).
- Scout discovery reward (gold + toast), minimap fog overlay, goal "explore".
- Checked headless: seeding 22→~90, save ok, resume ok, no page errors. Map size unchanged.
- Next: 0.99.30 naval exploration + first overseas kingdom.

## 0.99.29 r2 — Scout fix
- Scout tile had no ICON entry (looked grey/blank) → telescope SVG added.
- Added window.scSelectScout + floating "Scout" button under "Idle workers" (selects/cycles scouts).
- Next: 0.99.30 naval exploration/overseas kingdom (see above); owner asked for suggestions.

## 0.99.30 — Beyond the Sea
- Boats (window.scHarbour.boats()) reveal fog r=300 (throttled 400ms).
- Overseas kingdom "Aldmark": 3D island group at (1500,1180) in the south sea (hidden under fog veil until explored); on discovery +200 gold, toast, gold diamond on minimap; persisted in localStorage 'sc9930-k:<cityId>'.
- 6 ancient ruins on land (deterministic by cityId, scCanPlace-validated, >470 from keep); Scout discovery gives 90–120 of gold/wood/stone/food; found state in 'sc9930-r:<cityId>'; 3D ruin pillars via hAt in the water-add rep.
- Verified headless: rewards, minimap marker, mesh counts (island 13, ruins 30), no page errors. NOT visually verified: island/ruin appearance (couldn't move camera headlessly); ship-driven reveal not tested with a real ship.
- Not done: animals, actual diplomacy/trade with Aldmark, map size unchanged (owner agreed to keep it).
- Next ideas: Aldmark trade via port, ship graphics, Spy/Generals.

## 0.99.30 r2 — goal click fix
- Owner (Chang'an save) clicked keep but bottom-left stayed on a labourer, so couldn't open the ruler's tale. Tested sc66World.inspect(keep) in home/briar-3/brookstead: ruler link present in all. Fix: goal banner "Click your Keep…" is now clickable (calls inspect(keep)), shows "— click here". Root cause of the mis-click (worker under cursor) not reproduced.
- Loading screen dark bottom band: likely transient fullscreen resize; overlay is position:fixed inset:0; not changed.

## 0.99.30 r3 — keep panel stale fix
- Owner: clicking keep (Celts, continue-from-save) left bottom-left on a labourer; ruler link only appeared after training a Scout (i.e. after a UI refresh). Not reproducible headless (tested home, briar-3, briar-4, brookstead, saffron-3, also after resume). Fix: 250ms watcher in main closure calls updateUI() whenever inspectedBuilding/selected change, and clears unit selection when a keep is newly inspected. Also fixed CSS "u2014" literal in the clickable goal.

## 0.99.31 — Aldmark trade
- Root cause of keep-click failing: unit pick radius max(43,r+32) beats buildings; workers standing at the door got selected. Fix: if click within building.radius and nearest unit >22 away, prefer the building.
- Aldmark trade panel (button appears once kingdom seen; needs scHarbour.boats().length>0): 4 fixed offers via sc66World.pay/gain, 15 s delay, one at a time. Simple prototype, not tied to ports/boat missions or saves (timer lost on reload; cargo paid up front!).
- Island upgraded: 7 cottages, pier, moored ship.
- Tested headless: click priority, no-ship message, pay+delivery. Island visuals unseen.
- Not done: ship model graphics, Spy (needs rival kingdoms), animals.

## 0.99.31 r2
- Real root cause of keep click ignored: building-panel code `showBuilding(b){if(menu==='build')return;...}` and `showKeep(force)` skip when Construction menu is active (menu==='build'), which is the state after selecting a worker. Fix: keep/fortress now bypass that guard and call showKeep(true). (Not reproduced headless; verified by code reading + owner symptom: Units tab showed the ruler.)
- Scout tile now shows price via the sc1362 prices map.

## 0.99.31 r3 — map-edge shadow
- Owner's long-standing "shadow before the game starts": fog veil only covered the 2450x1600 map; terrain outside stayed bright, giving a hard diagonal edge. Added 4 dark outer planes (opacity .6, renderOrder 998) around the veil. Fog now also ticks every 600ms via the minimap interval (paused start used to leave the keep area dark).
- Not confirmed: whether this is the same "shadow" the owner sees on the loading screen (dark band at bottom 20% during 'Preparing your settlement'); loading overlay is position:fixed inset:0 and fills the viewport in headless.

## 0.99.31 r4 — soldier/archer flash
- Cause (by code reading, flash not reproduced headless): Keep soldier/archer tiles were hidden via CSS on data-sc31, which paint() sets after the panel re-renders, so for a frame they showed. Fix: MutationObserver on #sc140Commands hides tiles whose label starts with Soldier/Archer synchronously (before paint). Verified per-frame log: only Worker, Scout visible after clicking Worker.

## 0.99.31 r5 — keep click area
- Owner: clicking the keep body failed, clicking the flag worked. Cause (inferred): building pick uses distance on the ground plane (<max(62,radius+28)=66 for keep radius 38) while the castle's upper parts project further. Fix: keep/fortress pick radius 130. Headless clicks at centre/top-tower/left-wall/right-tower all open the keep.

## 0.99.31 r6 — revert worker-pick regression
- Owner: workers at the keep door could not be selected (clicking them opened the keep/ruler instead). Cause: my 0.99.31 rule `if(u&&dist(u,p)>22&&building within b.radius)u=null` (wrong hypothesis for the keep-click bug; real cause was the Construction-menu guard fixed in r2). Rule removed. Keep pick radius now 100 (was 130 in r5, 66 originally).
- Could NOT verify by headless click test (click grid hit nothing because the camera/screen mapping differs); needs owner confirmation.
- LESSON: don't change unit/building pick logic without a real-click test that selects a worker at the door.

## 0.99.31 r7 — selection fixes (root causes)
- The two selection paths: (a) legacy 2D `locate()`+pointerup handler in sc140UI (uses 2D canvas coords, garbage in 3D) — neutralised (`const hit=null`); (b) `sc150SelectionSync` sync() for 'sc-selection-changed' — keep branch called showKeep() without force, which returns early when menu==='build' (state after selecting a worker). Now showKeep(true). Reproduced state headless (menu=build) and verified Royal Keep appears.
- Owner request: big right "Selected building" panel (#scCityInspection: taxes, First Winter, etc.) no longer opens by itself (CSS display none); "Details" button (bottom right) toggles class sc9931Open. Tax controls live there, so they are one click away.
- Pick radius for keep: 100. u=null rule removed (r6).

## 0.99.31 r8 — Advisor no longer auto-opens
- Root cause: sc50 entry `start()` callback after the intro film did `if(advisor)document.getElementById('sc1310AdvisorBtn')?.click()`. Replaced by explicitly hiding the panel. Verified headless (new game, 6/10/16 s: panel hidden; button still opens it).

## 0.99.31 r9 — Keep Units palette
- Removed Soldier/Archer/Upgrade from the `keep` array in sc140UnifiedUI (units palette = Worker, Scout). 'Upgrade Keep' (upgradeKeep) appended to `building` (Construction palette). Verified headless: no Soldier/Archer/Upgrade ever visible while toggling Units/Construction 3x.

## 0.99.32
- Upgrade Keep ('upgradeKeep', cost 10k wood/gold/stone already in engine) lives only in the keep palette (Worker, Scout, Upgrade Keep); sc9915 upd() now greys+disables it (disabled, grayscale) instead of hiding; MutationObserver on #sc140Commands so no flash. Soldier/Archer removed from keep array (Armory trains them; first 3 free per handoff).
- Close X on #scCityInspection: CSS now `.sc9931Open:not([hidden])`, click handler removes class + sets hidden. Details button reopens (note: livingCityInspection `dismissed` id means same building stays closed until reselected).
- sc9931Trade: pending trip stored in localStorage 'sc9931-pending' {until,gain,city}; resumed after reload if same city.
- OWNER OPEN ITEMS (2026-12-09): (a) opening film: owner says a last scene is missing (warning: "beware, they come, danger is far away") after founding_fire (families sharing by the river). Code has 10 shots ending founding_fire; no 11th step found in git/docs/media. Ask owner for the wording; raiders.webm exists unused in intro. (b) overseas kingdom island appears in the sea; owner wants it on land on another continent across the sea (needs terrain). (c) owner wants more kingdoms. (d) Music: intro keeps leo_host anthem; in-game random start + shuffle all ~21 tracks (already implemented 0.99.2x; owner wants to verify by ear). (e) Owner asked Armory to build all menu items/military units except first 3 soldiers: unclear what 'menu items' means; soldiers/archers already Armory-only.

## 0.99.33 — opening film 11th shot
- Owner confirmed raiders.webm (19.75 s) is the missing final intro scene. No original subtitles found anywhere, so new Shakespearean cues written (owner approved writing them): "Sweet peace is but a candle in the gale; / The wolf doth wait beyond the farthest vale." (1.2-9.4 s) and "For danger ever lurketh at the door, / And watchful must we be for evermore." (10.6-18.6 s), title "The Shadow Beyond the Hills". Appended to window.sc50OpeningStory. Intro does not run under webdriver (needs ?intro=1), so only story length 11 + media key verified, not visually.

## 0.99.33 additions (2026-12-09)
- Aldmark island: added a large sand/grass ellipse (radius 300x180) with 46 cone trees around the castle (in the 3D island group, sc9930 patch). Still surrounded by sea: a real separate continent needs terrain work. Cone trees are basic; improve with proper tree models later.
- Music: after the opening film's callback `window.scMusic.next()` picks a random track (leo_host anthem only plays during the intro). Verified headless: start -> leo_march; 45 nexts cover 21 distinct tracks.
- OWNER STYLE RULE (2026-12-09): all new videos, graphics, sounds and character animation must keep the same style/palette as the existing ones. Owner uses Leonardo.ai and Meshy for generation and will make whatever assets Claude asks for; Claude should propose assets (opening film scenes, graphics, sounds, character movements) and list them in this hands-off doc.
- Armory: owner confirmed soldier/archer are built only at the Armory (done); nothing more for now.
- NEXT: more kingdoms; Spy (needs rival kingdoms); Academy/generals; real continent terrain; culture castles; ship graphics; proverb cards.

## 0.99.34
- Aldmark island group hidden (isl.visible=false) until window.__kingSeen (set when scout/ship explores KX,KY or on load if saved). Verified headless. Owner asked: not in the sea at the start; if shown, show on land (open: still an island once visible).
- NEXT PROPOSAL (owner to agree): second rival kingdom on land + Spy; scout-arrives-at-Aldmark film (owner generates in Leonardo, same style).

## 2026-12-09 Armory model plan
- Armory is still a code-built placeholder (BUILD.armory); building/ship GLBs in assets/v073/glb are NOT loaded by the 3D engine (only people GLBs), so a static-GLB loader is needed. Owner generating a neutral Armory concept in Leonardo; culture variants planned in docs/ARMORY_CULTURE_PROMPTS.md (pilot Vikings+Arabs after the neutral one passes). Style rule: keep existing style/palette.
- 2026-12-09: Armory concept image chosen (see ASSET_INVENTORY). Next step: owner runs Meshy image-to-3D with armory_concept_cleaned_for_meshy.png; then Claude needs a static-GLB loader for buildings (engine loads only people GLBs) and must remove the ground slab from the model.
- 2026-12-09: Meshy warned 'no single clear subject' on the beige-background image; made armory_concept_transparent_for_meshy.png (background removed). Meshy settings agreed: Smart Topology, ~9,900 polys, texture 2K, Image Enhancement Off.

## 0.99.35 — Meshy Armory (9 Dec 2026)
Built by patching idx9934: insert `"armory":{"width":9,"b64":...}` at the start of the sc73Glb JSON, WIDTH.armory 66 to 76, version 0.99.35 (no chain script; earlier build09923 chain starts at idx9922). Tested in headless Chromium: game starts, test armory pushed into `window.sc66World.buildings()` renders the new model on grass, no page errors; screenshot crop showed stone, battlements, red roof, gates with shields. Not yet checked by owner in real play (construction scaffold, selection circle size, Armory menu films).
Open: Armory culture variants (Vikings+Arabs pilot), blacksmith from kept concept, animations: none needed for static buildings; consider smoke/forge glow + banner sway as cheap shader effects, flags on keep. Graphics-quality question from owner (promo trailers look newer than our game): answered in chat: promos are pre-rendered; our real-time limits are poly budget, PBR/shadows/post-processing, texture size; next steps = better lighting/shadows, bloom/SSAO/colour grading, ground detail, higher-res textures on key buildings. Not started.

## 0.99.36 — owner-reported fixes (9 Dec 2026)
Patch: scripts/patch-v09936.py (idx9935 to idx9936) plus unstick patch applied by hand (see code `sc9936Unstick` before `scMoveCore`).
1. Construction label stale: `sc39SiteMarkers` skipped sites unless `sc54SiteDetails` (hover/selected) was true, so `site.scLabel` was only refreshed on hover. Now label is computed for all sites; ring and 2D label drawn only when details are wanted.
2. Armory selection: sc150SelectionSync fell back to `showConstruction()` for any non-keep building. Added `sc140UI.showArmory` (Soldier/Archer buttons use the same `__armoryTrain` path as the sc9923 menu).
3. Minimap `navigate` only scrolled the 2D viewport; now also calls `sc73.focus(x,y)`. Verified: camera moves on click.
4. Stuck units: `scMoveCore` tracks displacement; if a unit with a move target stays within 5 px for 1.2 s of game time it is moved to the nearest free spot (no tree/building/water), biased toward the target, with a toast. Tested with a ring of 14 fake trees around a soldier (freed, then walked on). Owner recordings showed soldiers stuck on the river bank between river and trees and next to a gold deposit.
5. English full-screen toast. Chrome's own Greek "Press Esc" bubble is browser UI and cannot be changed.
Open: soldiers selected show the Construction palette in the bottom bar (showMilitary returns while menu==='build'), not yet fixed. Graphics upgrade plan (lighting, bloom, textures) awaiting owner go-ahead and cost summary.

## 0.99.37 — bar per selection (9 Dec 2026)
Owner rule: the bottom bar shows ONLY what belongs to the selected thing. Keep = Worker/Scout/Upgrade Keep; Armory = Soldier/Archer; any other building = name, HP, Details button (no construction palette; build via Construction tab or "."). `sc140UI.showBuildingInfo` added; sc150SelectionSync routes by building.type. The old 2D "castle sprite click" handler (sc146) now returns when sc73 3D is enabled, and otherwise only calls showKeep if no other building is inspected. Reproduction of the Armory-next-to-Keep real click was not achieved in headless (my click hit a worker); fix is by code reading plus event-level test (house, armory, keep each show the right bar).
TODO design: per-building specific actions (owner wants each building to offer only its own things: e.g. Shipyard ships, School, Academy generals, Spy). Define list with owner first.

### 0.99.37 update (same day)
Owner correction: every non-keep building must open ITS OWN panel (Build road / info), not Keep's. Done: showBuildingInfo bar + the sc9931 inspection panel auto-opens for non-keep/armory buildings (the 300ms interval in sc9931Panel used to remove the open class; now it keeps it open). Armory = Soldier/Archer bar. New bottom-left buttons #sc9937Find: Find soldier (cycles, camera focus), Select all army, Find scout via sc66World.findUnits(kind,all). Spy unit does not exist yet.

## 0.99.38 (9 Dec 2026)
Road: scConnectPlan falls back to sc9938Route (grid BFS step 44 around trees/rocks/water, goal = within reach of road/keep/market) when the L-shaped route has blocked spots. Floating #sc9931Details permanently hidden (it sat under the open inspection panel and looked dead); Details lives only in the bottom bar. #sc9937Find buttons are placed by a 500ms layout: in the empty strip under the HUD if one exists (gap>=34px, owner's window), else a row above the bottom bar at left 92px. Farm harvesters scaled 0.72 (sc73Game harvestTick; relative to the small farm house/crops). Owner says an empty bar exists under the top toolbar on his screen; could not reproduce headless (HUD height 68px); root cause unknown, buttons use it when present. Chrome's fullscreen Esc hint is browser-native.

## 0.99.39 (9 Dec 2026)
Click selection: legacy pointerup unit pick radius max(43,r+32) was larger than building footprints; now if a friendly building is under the click (dist < radius+14) units must be within max(16,r+10), so the building wins. Building inspection panel is compact by default (CSS .sc9939More toggled by #sc9939MoreBtn; resets per selected building id): keeps Build road, building menu buttons, staff/harvest lines; hides needs, workplace controls, policies, growth requirements and descriptions behind More details. Idea backlog for next version offered to owner: sickle/tool animations polish, hover tooltip card per building, per-building menus (shipyard/school/academy), Spy unit, bigger farm (house vs workers scale), minimap unit dots.

## 0.99.40 (9 Dec 2026)
Farm WIDTH 66->80 and farm harvesters scale .62 (owner: workers on farms look much bigger than elsewhere). Minimap unit dots: #sc9940MiniDots overlay over #scFloatingMinimap using sc66World.mapSize(). Hover building card already exists (#scBuildingTooltip). Graphics: sun 0xffe9c4/3.0, hemi .92, shadow intensity .78, exposure 1.06, CSS grade/vignette #sc9940Grade (subtle). Next graphics step needs EffectComposer (SSAO/bloom) - measure FPS first; owner wants graphics up each version.
Owner design for building menus (agreed concept, to be built): Shipyard builds 2-3 ship types (trade ship, galley, frigate; galley/frigate GLBs exist). School upgrades people/children with levels that contribute more to society. Academy builds advisors, generals, plus Claude's suggestions (e.g. Spy, researching upgrades). Owner asked Claude to propose changes.

## 0.99.41 attempt (NOT shipped, 9 Dec 2026)
Tried contact-shadow blobs (AO fake) injected in the sc73Game building sync callback (idx9941, kept at /tmp/p998 only, not committed): no visible change in close-up screenshots, so it was dropped rather than shipped as a fake improvement. three.js post-processing (EffectComposer/UnrealBloomPass/GTAOPass) is NOT in the bundle and cannot be downloaded (no network). Real bloom/SSAO needs either owner attaching the three/examples/jsm postprocessing files or writing custom passes with WebGLRenderTarget + ShaderMaterial, then FPS measurement (High default, never auto-lowered). Current shipped build stays 0.99.40.
Agreed order for building menus: Shipyard (trade ship, galley, frigate) -> Academy (advisors, generals, spy, research) -> School (3 education levels boosting worker output, gold cost).

## 0.99.41 — Shipyard: trade ship, galley, frigate
- scNavalKinds: trade, warship (label now "Galley", same stats), frigate (150 wood / 100 gold / 50 s / 300 hp, attack 26 vs 16 per second), fishing. Internal kind id 'warship' kept for save compatibility. Mission mapping (guard/attack) accepts warship and frigate; save validator maps both to 'war'. Frigate sprite drawn 1.3x with a warm filter on the 2D harbour layer. Voice lines/tone added (shipFrigate).
- Verified headless: 3 build buttons in shipyard panel, frigate + galley built, both accept guard, save export/import round trip keeps both ships and missions, no console errors.
- Post-processing NOT shipped: three 0.187 EffectComposer/UnrealBloomPass produced an empty canvas in swiftshader (even at strength 0); GTAOPass drew dark streaks on the gold glow sprites. Code present behind ?post=1 (assets in script#sc73Post, sc41Render in sc73Game). Needs testing on the owner's GPU or a different bloom approach before enabling by default.
- Next agreed order: Academy (advisors, generals, spy, research) then School (3 education levels).

## 0.99.42 — 3D ships
- Owner found ships were a blurry 2D sprite ~3x the shipyard. Now boats are 3D in sc73Game: mkVessel/updVessel + reg.v, using GLB galley (warship), frigate, fishing_boat; trade uses galley scaled .94 (NO trade-ship model exists). Bow assumed at model -x; heading math atan2(-dy,dx)+PI (not visually verified in motion). 2D sprite skipped when window.sc42Boats3D is true. Lengths: frigate 64, galley 52, trade 48, fishing 32.
- Shipyard: WIDTH.shipyard 92->130, but GLB `dock` is only a small pier with a tarp (renders like a tent). Real shipyard art exists as Leonardo image assets/v047/originals/shipyard.jpg (slipway with ship in frame). NEEDS Meshy image-to-3D by owner (sandbox cannot reach api.meshy.ai). Replace assets/v073/glb/dock.glb mapping (KIT shipyard:'dock') with new 'shipyard' GLB when supplied.
- three.js post-processing still hidden behind ?post=1 (bloom blanks canvas in swiftshader, GTAO streaks on glow sprites).


## 0.99.43 — new shipyard + trade ship models (Meshy)
- Meshy Image-to-3D (Meshy 7, 35 credits each, remeshed free to 10K tris): `assets/v0998/ships/shipyard.glb` (from assets/v047/originals/shipyard.jpg) and `trade_ship.glb` (cropped from assets/v047/originals/ship.jpg). Both optimized (base 1024 JPEG, normal 512 JPEG, metallic 0) ~1 MB each; originals ~15 MB were on owner's PC only.
- Embedded as GLB entries `shipyard` (width 110) and `trade_ship`; `KIT.shipyard` now uses own model (loop `['school','clinic','theater','shipyard']`); `mkVessel` uses `trade_ship` for kind 'trade' (galley fallback).
- Verified in-engine: shipyard built, 3 ships ordered, new models render. Bow direction assumed same as galley (left in viewer) — not visually confirmed while sailing.
- Meshy credits left ~2,343. Still no reference art for Academy/spy/general/culture buildings; ask owner/Leonardo before spending.

## 0.99.44 — Build road feedback
- Root cause of "no message": feedback `<p data-road-feedback>` in `#sc69Road` was hidden by `#scCityInspection:not(.sc9939More) #sc69Road>p` (compact view). Fixed with a higher-specificity CSS override.
- `scSettlementAccess` gained `stone()`; `sc69` panel `refresh()` disables the road button (greyed) and shows "Not enough stone: the road needs N, you have M." when stone < cost. Applies to every building (single shared panel).
- Test: shipyard selected with negative stone → button disabled, message visible. Other buildings' own "not enough resources" buttons not audited.

## 0.99.45 — progress bars
- 3D HUD (sc73Game, site loop in `reg.s`): construction bar enlarged (>=72px, 13px high, border, % inside), no longer faded to .25 when occluded (.6).
- Shipyard production bar (blue) over `shipyard` buildings from new `scHarbour.orders()` ({yardId,kind,p}); label "<Kind> NN%".
- Other producers (farms, bakery, etc.) have no production bar; add only if useful.

## 0.99.46 — ship selection feedback, land guard, cost toast
- 3D HUD draws ring + dashed line + destination ring for the ship selected via `scHarbourUI.selected()` (2D selection ellipse was invisible in 3D, so ships felt "randomly" ordered).
- `sc73.isWater(x,y)` = hAt<WL+.6; used by `scNavalWater` (command validation) and the boat movement tick (stops with message when next step is land).
- Unaffordable build buttons (class sc1350Unavailable) show a 6 s toast with cost and missing amounts on click.
- Road button no longer shows "(N blocked spots skipped)".
- OPEN: owner screenshot 3 ("Aldmark trade" low-poly island view) reportedly shows a ship entering enemy land — could not reproduce on city map (south of y=800 all water on 'home' and 'briar-3'); likely the sea-trade/world view. Need owner to say which screen.
