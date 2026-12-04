> **Latest owner playtest backlog:** [Staged roadmap](PLAYTEST_ROADMAP_2026-12-04.md). Implement gradually; preserve the approved working game. Future proverb timing is10minutes first/20minutes later, superseding older6minute rules.

## Local0.97 candidate —4December2026
Owner approved0.96 and requested narrow audio/pause/input fixes. Read validation/v097-audio-input.md for real-pointer reproduction (1pxmovement misread as70pxdrag) and bounded patch. Build on full0.96 with scripts/build-v097.py; never replace the whole historical audio/controller core from older sources. Keep Oath story/music/motions. Prior gameCI still running at last observation; no game push/cancellation. Publication remains prepared PR92 pending owner/Claude merge.

## Current local0.96 candidate —4December2026
Owner approved The Oath of the Homeless and all-film poetic rewrite. Source changes committed; see NARRATIVE_DIRECTION.md and validation/v096-oath.md. New funeral retained,18cinematic real-media checks and real-city startup/camera/worker/film controls passed. Complete ZIP includes narrative handoff. Sand Labs PR92 prepared for0.96; not claimed live. Prior0.95 gameCI was still running when inspected, so no additional game push/cancellation. Do not lose this local0.96 continuation or overwrite with old compact HUD branches.

> **Current owner-approved story and subtitle direction (4 December2026):** Read [The Oath of the Homeless](NARRATIVE_DIRECTION.md) before changing story, films or captions. Applies to every game video: emotionally rich original Shakespeare-inspired English, consistent existing visual style, maximum reuse of old clips, preserved approved music/motions. Includes succession crisis, village sheltering refugees, destruction, shared exile and founding oath. Distinguish approved direction from shipped code.

# v0.74 "A Real 3D World" — handoff for any AI engine (1 Dec 2026)

Branch `work/v073-3d` (local commits only, no PR yet). Owner: Ioannis "Giannis" Koromilas (replies in Greek; he wants honesty about what is real 3D).
**Rules from the owner:** gameplay, economy, saves and panels must not change — only the graphics layer is replaced. No Sand Labs publication of Shattered Crowns until he has reviewed ZIP builds and agrees. Experimental builds go to him as ZIPs only. Test step by step (move a villager, build a farm, then each building family). No self-merge.

## What v0.74 is
The game view is now a real 3D world (Three.js) instead of the old fixed 2.5D layer:
- Real terrain (height grid), river valley and sea carved from the game's own painted ground, water plane with the Leonardo water texture, hills/mountains skirt outside the map, sky/fog, real shadows.
- Free perspective camera: right-drag = rotate/tilt, middle-drag = pan, game zoom buttons/wheel = zoom, on-screen buttons (rotate, tilt, N = reset) bottom-right.
- Buildings, sites, trees, rocks, gold, people are the existing kit/GLB models standing on the terrain.
- Health bars, flags, selection rings and construction progress are drawn on a screen overlay (`#sc74Ov`) projected from world to screen.
- Start/menu screens have a Settings button and a hardware recommendation (CPU cores, memory, GPU name, real frame-rate measurement); Auto picks Low/Medium/High, user can override. Loading overlay appears only if loading takes > 1.2 s.

## How it works (src/v073/game3d.js, loader.js)
- World units = game pixels: X = game x, Z = game y, Y = height. `hAt(x,z)` gives terrain height (inside map from a grid built from the painted ground colours; outside from `skirtH`).
- Input: capture-phase listeners on `<main>` take pointer/mouse events on `#field`, ray-cast to the terrain, and re-dispatch synthetic events to `#field` with `clientX/Y` chosen so the game's own `mouse(e)` returns the true ground point. Game input code is untouched. Right-drag (>7 px) and middle-drag are swallowed by the camera; a right *click* still gives orders.
- Overlays the game paints on `#field` (build preview, ranges, selection box, projectiles, damage numbers) are copied to a texture laid over the terrain, so they are flat on the ground. `#field` itself is `opacity:0` but still receives events.
- Camera target (`tx,ty`) is owned by the 3D layer; the game's `<main>` scroll is pushed to follow it (keeps the DOM minimap frame roughly right). The camera starts on the keep and follows it until the player moves the camera.
- `window.sc73.debug()` (rig, goal, cam, scene, renderer, reg, hAt, groundAt, ...) exists for tests.
- Quality: `window.sc71Effective()` → 'high' (shadows 2048, dpr up to 1.5), 'medium' (1024, ×.75), 'low' (no shadows, ×.55). Settings code: src/v071/presentation.js (probe, measurement, start-screen panel `#sc74StartSettings`, buttons `#sc74Settings`, `#sc74Rec`).

## Build and test
`node scripts/embed-v026.cjs && node scripts/embed-v047.cjs && node scripts/embed-v026.cjs --check` (index.html ≈ 118 MB, inline media; do NOT use EXTERNAL_MEDIA for owner ZIPs: audio is silent on file://).
Tests: `tests/v074-3d-browser.py <url>` (render, click-select, farm placement, rotate, pan, start Settings) and `tests/v073-3d-browser.py` (2D/3D toggle). Headless needs `--use-gl=swiftshader` (it will measure ~7–12 FPS and recommend Low; that is expected).

## Known limits (be honest with the owner)
- People are static kit figures (no skeletal animation yet); flat overlays (projectiles, damage numbers, harbour marks) lie on the ground.
- Terrain relief inside the map is gentle on purpose (game logic is flat); the big hills are outside the map edges.
- Game features that scroll the map by themselves (e.g. "jump to") are not followed by the 3D camera yet. Minimap frame is approximate.
- Not yet verified on a real GPU at High quality by the owner; only headless.
- Building labels are not drawn in 3D.

## Owner decisions / roadmap
1. Fantasy world, 6 continents/islands, 6 peoples (Roman-like, Viking-like, Greek-like, Egyptian-like, Persian-like, Chinese-like — own names, original lore; the 128 existing cities are kept aside, build on the 6 playable ones), each on its own island with a castle, ships to attack across the sea. Music (7 tracks now) to be split across the 6 peoples; Vikings need a new track, Celtic missing. A real-world historical map (Rome Total War style) is a possible later second mode; keep map data driven.
2. Next versions: step-by-step building checks (farms and upgrades, houses, then all buildings), animated people (skinned meshes), hunting/wild animals, farm animals, siege/ships, per-culture graphics, then 3D map of the world.
3. Pending checks: Meshy commercial licence, PR #96 CI failures, close Chrome tabs.
4. Always update Sand Labs hub for apps with new versions — but NOT Shattered Crowns until the owner agrees.

## Owner decisions and plan, 1 Dec 2026 (read this first)

**Inventory facts (verify before saying numbers; an earlier AI claim of "7 tracks" was WRONG):**
- Music: about 20 unique tracks exist (4 base v047, 7 in v062, 3 in v070, 6 new in v074). See docs/MUSIC_CULTURES.json for the culture tags. Celtic exists. Only Vikings have no track yet.
- 3D: 55 Meshy GLBs in assets/v073/glb; Meshy prompts 1-52 were all executed. The 3D layer (src/v073/game3d.js) only uses about 21 building types, 3 trees and a procedural cylinder worker. Barracks, blacksmith, stables, hospital, jail, tavern, monastery, windmill, animals, siege units, ships exist as models but the game has no such entities; wiring them is gameplay work (owner said graphics only for now).
- Textures: only ground_meadow, water_river, sky are used (assets/v074/tex). Unused: tex_road/shore/dry/desert/snow/river, terrain_*. Leonardo textures still to make: dirt, cobble, sand, snow, rock, shallow and deep water, shore foam, clouds (prompts in docs/MESHY_PROMPTS_V073_PART2.md).
- Roads are still painted on the old 2D ground; upgrades (levels 2/3) exist only as 2D images; people have no animation.

**Owner decisions:** six peoples, one continent and one capital each: Roman, Greek, Celts, Vikings, Arabs, Chinese (Ottomans removed; no Egyptians/Persians). All six continents active, player picks one at the start, the other five are rivals; the 128 old cities stay in the data, hidden. City names come from the owner. Music: everything plays everywhere for now, tags only; all oriental/Egyptian/Ottoman-style tracks go to Arabs; Vikings and Arabs get new originals (2 one-minute Viking tracks planned, made with Leonardo Music, owner wants Claude to generate them itself). Owner wants the 3D to look genuinely excellent ("10x better than the 0.73 preview"), not primitive; stop and say so if the approach cannot get there.

**Plan (one version at a time, ZIP for owner review, tell contents and get agreement first):**
- v0.75 real 3D ground with textures, 3D roads and bridge, hide Settings during cutscenes, fix the dark top-left rectangle (unresolved: not a DOM element, not drawn in #sc74Ov / #sc73Gl / ovc at default zoom; appears after zoom change, so something that scales with zoom).
- v0.76 water, sun/shadows, fog, sky, post effects (code only).
- v0.77 animated people (Meshy rigging).
- v0.78 better buildings and level 2/3 upgrades (Meshy), one people first.
- v0.79 six-continent world, people selection screen, per-people buildings and music.
- Quality gate: after each version the owner compares with the 0.73 preview; stop before spending credits if it is not clearly better.

## v0.75.1 fixes (1 Dec 2026, after owner test of v0.75)
- Owner report: red "Diagnostics: open dialog" label bottom-left; start screen background ended early (teal strip) in full screen; game "not full screen"; graphics looked bad / worse over time; "recommended Low (about 4 FPS)" on the start screen.
- Root cause (graphics): Auto-quality measured FPS at 0.9 s and 6 s after page load, i.e. during the 125 MB decode / intro film, and could only LOWER the level. A load-time dip therefore locked the whole session on Low (55% resolution, no shadows). Fix: src/v071/presentation.js measures only when sc73 state is ready, no intro/menu/film, 4 s warm-up + 3 s sample, can go up or down, re-checks once after 30 s; software GL still forces Low.
- Diagnostics banner removed (src/v074/boot.js now console.warn only).
- Fullscreen: also requested on New Game / city start clicks; respects a manual Esc for the rest of the session.
- Measured here (software GL): 3D off = 60 fps, 3D on = 3 fps, JS is ~5% of frame time, so the cost is GL. If the owner's real GPU still measures Low after this fix, the 3D layer itself must be optimised (next task, before v0.76).
- Not reproduced: start-screen teal strip (welcome is 100dvh; likely stale paint while the page was frozen loading).
- Reminder: sc73 silently falls back to 2D if 3D fails or localStorage 'shattered-crowns-view'='2d'.

## v0.75.2 (1 Dec 2026): pilot look in the game
- Owner: game looked flat vs the pilot artifact. Cause: pilot camera pitch 38 deg / yaw 25 deg, shadows always on, full resolution; game had pitch 55 / yaw 0 and shadows off + 55% resolution on Low.
- Changes: default camera yaw 20 / pitch 38 (src/v073/game3d.js); shadows on for every tier (map 1024 on low/medium, 4096 high); render scale high 1.0, medium .9, low .8. Added Full screen toggle button (sc74FsBtn) above Settings; Settings button shows the effective quality level.
- Tests v073/v074 3D browser pass. Real-GPU FPS still unmeasured; if low on the owner machine, optimise the 3D layer next.
- Models (people, trees) are unchanged and still simple; buildings upgrade is v0.77/0.78.

## v0.76.1 (1 Dec 2026): closer camera, decorative forest, people scale, High by default
- Camera: dist * CLOSE(.55) in game3d.js (buildings ~1.8x bigger on screen; game zoom buttons still work). Default yaw 20 / pitch 38.
- Decorative forest: instanced real tree models (oak/birch/pine, ~1.5k tris each), cosmetic only, hidden near buildings/sites/resource nodes/roads, none within 300 units of the start city; counts scale with quality (1 / .65 / .4).
- Graphics default is High (not Auto) and never lowered automatically; saved prefs from older versions are ignored once (v76 flag). Owner wants to see everything on his PC and lower it himself.
- Full screen button moved above the camera buttons (it had covered them).
- Villager/soldier procedural figures scaled 24 -> 11 (they were taller than the keep).
- Test tests/v074-3d-browser.py: farm-site placement now scans several world offsets (closer camera moved the old fixed point off-screen). In headless swiftshader the run is slow and flaky ("select"/"farm-site"); manual screenshots confirm select, ghost and BLOCKED/placement logic work. Needs a rerun on a real GPU.
- NEXT (owner priority): wire the 7 rigged animated characters (docs/ASSET_INVENTORY.md section 1) into the 3D layer.

## v0.77.0 — animated people + wheel zoom
- Plain mouse wheel zooms the 3D camera (factor zoomF .22–2.6); Shift+wheel tilts. Ctrl+wheel still uses the 2D game's zoom.
- The 7 rigged Meshy characters (assets/v073/people/*.glb, optimized, skins+clips kept) are embedded (sc73People), loaded via bundled GLTFLoader/SkeletonUtils, cloned per unit with AnimationMixer. Mapping: worker id%3 → worker/woman/worker_b; archer; soldier team0 → soldier/knight, team1 → enemy_soldier. Clips by state: Walking/Carry, Idle, chop/mine/Heavy_Hammer_Swing from u.order (gather/build), attack clips, dead. Fallback to old figures if loading fails.
- Verified headless (software GL): characters render animated, wheel zoom works. NOT verified: real-GPU FPS, long play, combat/dead clips in a real fight.
- Missing/not animated: horses, cattle, siege machines are static GLBs (horse, cow, sheep, chicken, deer, catapult, ram, trebuchet, siege_tower, stables all exist in assets/v073/glb).

## v0.77.1
- Loading screen (#scBootLoading, animated bar, "The game is loading, please wait…") removed on window load.
- Full screen: entered automatically on New/Enter/Start/Continue clicks (saved "off" preference no longer blocks it; Esc/X exits and stays exited that session). The Full screen button is hidden on start screens and while in full screen.
- Camera move: W/A/S/D or arrow keys pan (Shift = faster), mouse at screen edge pans. Wheel = zoom, Shift+wheel = tilt, right-drag = rotate, middle-drag = pan.

## v0.77.2
- Left-drag on the map pans the 3D camera (click without moving still selects/orders). Not active while a build tool is armed (window.scBuildArmed(), added to the game script), in box-select mode, or with Shift held. Right-drag rotates, wheel zooms, Shift+wheel tilts, WASD/arrows pan. Edge scrolling and the ▲▼↺↻N buttons were removed.
- Start splash now: "Shattered Crowns / Loading the game…" with an animated bar (no MB text). Duplicate overlay removed.

## v0.77.3
- Road: building panel now has one "Build road · N stone" button (no preview/confirm step).
- Unit movement (game script move()): remembers which side of a building to walk around (u.scAvoid) so workers no longer oscillate in front of the keep.
- Full screen + Settings buttons moved to the top-right corner; Idle workers button (left, under minimap) selects the next idle worker and centres the camera (window.sc73.focus). Splash has a crown (♕) again.
- Decorative forest reduced ~45% (DQ .55/.4/.25). HUD bars/rings fade when a decor tree is in front. Gold nodes glow (sprite). Water mask blurred more so river ends are rounded.
- Gold nodes are at x≈1370-1440, y≈650-760 (keep at 1060,530) — grey rocks with gold specks; easy to confuse with stone.

## v0.77.4
- Settings is now a small ⚙ icon (top-right, tooltip shows graphics level); the floating Full screen button is gone (toggle stays in Settings; Esc/X exits).
- Multi-select: Shift + left-drag draws the selection rectangle (tested: 2 units selected). One-time tip toast on city start. Left-drag without Shift pans.
- Music: all tracks incl. the 2 Viking tracks (assets/v074/music-new) are in the playlist; start track is random each session. Culture tags remain only in docs/MUSIC_CULTURES.json.

## v0.77.5
- "Words for the road" sayings: every line now shows its author/source underneath (real public-domain quotes: Virgil, Caesar, Marcus Aurelius, Socrates/Plato, Delphi, Laozi, Sun Tzu, Hávamál, Aesop, Shakespeare, Protagoras); the game's own lines are labelled "Original saying of this game". One saying every 10 minutes (first at 60 s), never overlapping the city motto.
- Next planned (owner agreed): river from snowy mountain to lake/sea, building upgrades gated by keep level, animals/ships/horses animated, UI redesign (AoE/Caesar style), small graphics upgrade each version.

## v0.77.6
- Sayings: only real attributed quotes (22), no "original" lines; one every 10 minutes.
- Splash: large gold crown (SVG, pulsing) above "Loading the game…" with a bar.
- Full screen: requested on the first trusted pointer/key event anywhere (window capture), until the player exits with Esc/X.
- Graphics default is Auto again (measured FPS in the running 3D city picks High/Medium/Low); the owner can choose in ⚙ Settings; choice saved with v77 flag.
- Publishing to Sand Labs: index.html is ~148 MB; GitHub rejects files >100 MB, so the game needs its media split out (music/video/GLB people) into separate files before it can be hosted on the Sand Labs Pages site.
- Greek vocal candidate for removal: assets/v074/music/greek_byzantine_mystras_vocal_3m.mp3 (playlist name leo_greek_mystras) — waiting for owner to listen and confirm.

## v0.78.0 (2026-12-02)
- Keep 1.25x in city mode (px 80 -> 100; 150 was too big, 0.78.0 first build in src/v073/game3d.js). Other buildings unchanged; full per-building scale review still to do.
- New loading crown (detailed SVG, 230px) in `sc71Splash` in index.html. Leonardo not reachable from the session; owner may supply a Leonardo crown to replace it.
- Snow shader above y~130 and a snow mountain behind each narrow river that leaves the map edge (`riverSrc`, `skirtH` peak, skirt grid subdivided every 200 units). Unverified visually (no such river reached an edge in the test city).
- Construction-site label ("37% · 1 builder") drawn in screen space by drawHud (`site.scLabel` set in sc39SiteMarkers when `window.__sc3dHud` is fresh) so it stays sharp when zoomed.
- Fullscreen: after `fullscreenchange` a synthetic `resize` fires at 60/200/500/1000 ms so the map height is recomputed (gray strip at bottom; cause unconfirmed).
- Films: removed the MutationObserver in src/v071/presentation.js that sent Escape to `#sc62Scene` on Low graphics (the theatre film flashed and closed).
- Coast: the painted sea started at y~910 but the game's naval rules (shipyard y=755, fishery 720..780, berth y=840, non-fishery blocked y>=785) assume y~800-840. In city scenario the water mask now forces water for z>=805, so the visible shore is ~y790. Rules not changed (saves stay valid). `window.sc73HeightAt(x,z)` exposed for tests.
- NOT done, owner requested: wall as free-placed Lego segments around the keep; simpler building panels (less text, "More" button); "Build road" button not visible in building panel (not diagnosed; panel `#sc69Building` in src/v069/presentation.js, host `#scCityInspection`); building upgrades gated by keep level; animals/ships; scale review of all buildings; real-GPU verification of FPS/fullscreen.

### v0.78.1
- Keep reduced to 100 (150 was too large per owner). Workers moving test (orders E/W/N from the keep, headless) showed no stuck workers; owner reports workers stuck at the keep, not reproduced (maybe hidden behind the big model). Ask for a screenshot if it persists.
- Fullscreen: headless Chrome enters fullscreen on the first plain click; owner's Chrome does not. Not reproduced. Added `{navigationUI:'hide'}` and a one-time "Press F11 for full screen" toast after repeated refusals.

### v0.78.2
- IMPORTANT build note: the audio playlist lives in src/v070/audio-controller.js and autosave in src/v050/entry.js; embed-v047 overwrites those regions of index.html, so edits must be made in src/. Earlier Viking/random-start edits made directly in index.html had been lost; now in src. Playlist = 22 tracks, random start, no repeat of the last 8 (`scPickNext`).
- Autosave: quota failure now falls back to 1 slot (owner saw "Autosave failed", likely full file:// localStorage from several versions).
- Site labels (construction) stack so they do not overlap (drawHud `labels`).
- House width 59->50, keep city 100->110; units avoid the keep with radius >=50.
- Wheel zoom now zooms toward the cursor; max zoom-out 2.6 -> 4.2.
- Idle worker: headless test shows button selects the idle worker and a right-click on a tree issues `gather`; owner's failure not reproduced.
- `window.sc73Screen(x,y)` returns client coords of a world point (tests).
- Not reproduced/unfixed: green square flash on selection, gray strip flash, units "passing through buildings" only partly addressed (keep radius).

### v0.78.3
- Scale balance after owner screenshots: house width 50->40, well 38->28, keep (city) 115; trees unchanged (owner: tree/keep ratio at top right was right). Other small buildings (garden 40, plaza 44, clinic 48, bakery 52) not yet reviewed.
- Owner: music OK, idle worker button OK (earlier failure likely a worker stuck at keep). Graphics: only micro-changes, ask first.

## v0.79.0
- Building panel: "Build road · N stone" section moved to the top of #scCityInspection (src/v069/presentation.js `place()`); in compact mode the long "Settlement needs" block is hidden (More/Show full details shows it). Verified with screenshot (house selected).
- Walls: wall-to-wall spacing 50 (scBuildingSpacing in index.html) so segments can be placed side by side like Lego. Verified via scCanPlace (30/40 blocked, 50/60 allowed, house blocked).
- Unit avoidance check: worker crossing past keep, farm, house, well never entered the radius and arrived (move() avoidance).
- NOT done: wall gate (portcullis that raises), drag-to-draw wall lines, panel simplification beyond the road button. Gate planned next (procedural 3D first, Meshy only if needed).

## v0.80.0
- Start zoom doubled (zoomF 2 in src/v073/game3d.js). Keep unit-avoidance radius 72 (was 50) so units visibly walk around the keep model.
- Removed the two "(Greek)" instrumental tracks from the playlist (src/v070/audio-controller.js); files kept.
- Wall: R turns the piece 90° (site.rot -> building.rot, saved as optional `rot`, validated; in-progress sites lose rot on save/load). 3D root rotated in mkBuilding.
- Gate: wall variant (b.gate=1, same cost as wall; Construction card "Gate", hidden #gate button sets scWallGate then clicks wall). Own units skip avoidance for own gates; enemies blocked. 3D: BUILD.gate in kit.js + portcullis group in game3d.js that rises when a friendly unit is within 70 (headless screenshot verified, no page errors). Saved as optional `gate`.
- NOT done: gray flash on New game (not reproduced), new crown (needs Leonardo), world map redo (discussion), visible footprint of keep vs walk radius unverified by owner.

## v0.80.1
- Music: restored leo_greek_hall and leo_greek_folk; removed leo_greek_mystras from playlist (owner wanted the opposite of 0.80.0).
- Wall/Gate placement shows a visible button "↻ Turn piece: press R or click here" (#scWallHint, top centre) while mode==='wall'. Element/version verified headless; visibility in wall mode not exercised (needs 60 stone).

## v0.81.0
- Units: units that started inside the keep avoidance zone (workers spawn ~60 from keep centre, R=72) used to skip avoidance and cut through the model. move() now slides them along the circle instead (no inward motion). Headless: min distance of workers/soldiers to keep centre 44 -> 60 over 150 samples.
- Roads: 3D road mask now also strokes lines between neighbouring road tiles (<=46 apart) so a built road is a continuous path (src/v073/game3d.js captureGround). NOT visually verified: roads never render in the headless run (even before the change); owner screenshot showed dotted pink dashes.
- Wall preview: ghost swaps width/height when R/rotate is on (src/v026/overlays.js); construction sites rotate and gate sites use the gate model.
- Gate: shorter towers (5.4), portcullis opens only within 36 (close at 52) of a friendly unit.
- Autosave: failure message now includes the reason; corrupt/oversized autosave key is removed and retried. Headless autosave works (8 KB); cause on owner PC unknown, likely shared file:// localStorage quota.
- Gray flash on New Game: NOT reproduced (headless screencast of New Game -> Enter city shows no gray). Needs owner screen recording.
- Road construction is instant (addBuilding), idle workers do not build roads; button greys out after use.

## v0.81.1
- Gray flash cause (from owner screenshot): fullscreen is requested on the first trusted click (tryFs in src/v071/presentation.js); during the transition the welcome overlay/artwork is still sized to the old 606px viewport, leaving a flat strip (body colour rgb(16,38,36)) over the bottom ~21%.
- Mitigation only (browser frame timing cannot be controlled): html/body behind the welcome screen now #06170f, and a fixed bottom gradient fades the artwork into that colour (style #sc81Seam). Not confirmed on the owner PC.

## v0.82.0
- Autosave fix: construction sites may carry `rot`/`gate` (validator whitelist). Verified headless: autosave ok with rotated wall sites.
- Wall drag: with Wall armed, drag ≥80px draws a rectangle (pieces every ~51 units, rot per side, preview+cost in overlays.js). Pieces start as wood/stone allow; rest wait in `window.scWallQueue` and start automatically (1.5 s tick). Queue is NOT saved. Pieces blocked by trees/buildings are dropped (gaps). Verified headless: 17 pieces, 5 started, 12 queued, rest started when resources given.
- House "Upgrade" block removed (v066/world.js eligible()).
- Debug hook window.scWallDebug().
- NOT verified: roads render, "Build road" feedback, gray strip, visual continuity of wall (gaps where obstacles).

## v0.82.1
Age of Empires controls: left-drag on ground = box select (no longer pans; canPan=false in game3d.js). Pan: arrow keys/WASD, screen edge, middle-drag, minimap. Double-click a unit = select all of that type on screen (existing). Not tested by hand.

## v0.82.2
- Build road: button no longer disabled when only some route spots are blocked; builds the free ones, label shows skipped count; if none free says "Road blocked: move trees, rocks or wall pieces".
- Autosave: could NOT reproduce headless (ok with soldiers/archers/walls). Owner's screenshot shows Year 479-480 (calendar season ~1913). Failure message now appends `@line:col` of the validator fail() caller (window.scLastSaveFail) -> ask owner for the exact message.

## v0.82.3
Proverb popup: header "Words for the road" removed (index.html main script ~line 7903); journal/chronicle headings unchanged.

## v0.83.0
- ROAD ROOT CAUSE: road mask CanvasTexture was vertically flipped (flipY) -> roads were painted at mirrored positions. Fixed (`rmTex.flipY=false`). Also thicker mask + fallback mask when ground painter not ready. Verified headless: dirt road visible between house and keep. window.sc73dbg() debug.
- Gate: opens only for moving friendly units within 44, closes ~0.7 s after the last one (not verified by hand; no headless gate test).
- Real choppable trees get a pale ring marker; the rest of the forest is cosmetic (v0.76 decor). Not tested whether owner's clicks work on them.
- Camera: left-drag = box select; pan with arrows/WASD, screen edge, middle-drag, minimap. Not yet shown in-game.

## v0.83.1–0.83.2
- Start camera: yaw 34°, pitch 36°, zoomF 2.25 (approximation of owner's screenshot, not exact).
- Right-drag pans map (Alt+right-drag rotates); left click on empty ground with nobody selected re-centres camera; controls hint notification after 6 s.
- Flicker on new game: could not reproduce (headless saw one 10 px HUD shift). Added window.scHudSet guard (freezes --sc-hud-height for 6 s after >4 flips in 2.5 s). Unverified on owner's PC.

## v0.83.3
Controls: right-drag = rotate/tilt (restored), left-drag = box select, Space+left-drag = pan, arrows/WASD, edge, middle-drag, click empty ground with nobody selected = recentre. Tip text updated. Flicker on New Game not reproduced (mutation log showed no toggling elements); needs owner screen recording. Verified headless: Space-drag and right-drag both change view.

## v0.83.4
Controls: with nobody selected, left-drag on ground pans (headless verified, view changes). Drag starting on a unit, Shift-drag or having units selected = box select. Space+drag, arrows/WASD, right-drag rotate, click-empty-ground recentre. New cover div #sc83Cover hides stale-layout frame during fullscreen entry (not testable headless). Start zoomF 2.7 (reference screenshot keep ~195px wide).

## v0.83.5
Loading splash crown replaced with owner Leonardo image (shattered crown, assets/v083/crown_shattered_1024.jpg; whole-crown alternative kept as crown_whole_1024.jpg). Edges feathered into #0c0c0a. Verified by screenshot (class forced in headless). Start angle: owner said to leave it.

## v0.83.6
- Wall drag: blocked pieces slide along the line (±8..48); wall–wall spacing 36 and wall–small building spacing max(26,radius+14) so gaps can be closed by hand; message shows skipped spots. Verified headless: box drag 17 sites + autosave ok. NOT verified: house exactly on the line (test inconclusive).
- Idle workers button/O/I/N/U no longer move the camera.
- Autosave failure message now also shows offending key(s) and caller (`key:...`), cause still unknown.

## v0.83.7
- Default graphics High (stored pref honoured only with v837 flag). Left-drag on ground always pans; box select starts on own unit (<42px) or Shift. Clicking a decorative forest tree spawns a real tree node (140 wood, radius 22) via window.scSpawnNode; verified headless (nodes 37→38, autosave ok). FPS meter button in Settings. Media videos converted to blob URLs in background (verified blob after load). Wall nudge limited to ±16. Panel jump: defensive anchoring in v069 place() + overflow-anchor none; cause NOT found (recordings show panel/road box alternating offset; headless can't reproduce).
- Walls do not block unit movement (panel text says so); making units use gates needs pathfinding — not done.
- Corrected earlier note: animated people already exist since v0.77.
- Not done: keep-level upgrade gating (spec unclear), fullscreen flicker root cause, resources other than forest trees (rocks/gold are real nodes already).


## v0.83.8
- move(): walls are solid for everyone except own gates. Blocked team-0 units route via nearest friendly gate (u.scVia, 14 s cap); blocked enemies target the blocking wall piece.
- canPlace / scDefenseReason: defense types (wall/tower/fortress) no longer need a worker within 180.
- Headless test: worker ordered across a wall line walked along it, used the gate piece, crossed; never entered wall column away from gate. Not tested: enemy behaviour vs walls, large crowds, buildings (non-wall) blocking.


## v0.83.9
- move(): all non-road/plaza/garden buildings are solid (radius+3) unless target inside; stuck >0.6 s (3 s while routing to gate) -> sidestep scDet 80px on a free side. Gate routing now stages 52px in front of the gate on the unit's side (u.scStage/scNorm), then passes through and continues 70px beyond.
- Panel flicker root cause (measured headless): --sc-hud-height (scHudSet) toggled ~94<->137, moving #scCityInspection top by 43px. scHudSet now shrinks only after 5 s of stable smaller value. scBuildingMenus no longer re-anchors between ops/strong.
- Not found: any distance limit on wall placement (scCanPlace true broadly). Autosave key and New Game flicker still open.


## v0.83.10
- game3d.js: faunaBuild/faunaTick - cosmetic wandering cow/sheep/chicken/horse/deer clones of GLB[k] (scale 9, chicken 7), 23 animals, avoid buildings/water. Patched in src and index.html (JSON-escaped).
- Backlog from owner (2026-12-03, later, not now): sound effects (woodcutter chop, stone breaking, gold mining, near units), nodes shaking when worked, ideas for more sounds/animations everywhere.


## v0.83.11
- Fauna facing: per-kind yaw offsets (chicken PI, deer -PI/2, horse +PI/2; cow/sheep 0) verified by screenshot.
- sc47MediaLoader: video blob warm-up now starts 4 s after sc-city-started and runs one video at a time (was 1.5 s after parse: likely blocked main thread so first click's user activation expired -> fullscreen/audio needed 2-3 clicks). Unverified on owner PC.
- Fullscreen retry limit 60 -> 400.
- Owner OK'd: look for free-licence sound libraries first; fall back to Meshy/Leonardo.


## v0.83.12
- Full screen no longer forced (removed trusted-event retry listeners and sc74FullEnter auto call). #sc74FsBtn was created but never appended; now appended at right:46px top:4px and only hidden during films. Verified headless: no auto fullscreen, button at title and in game, click enters fullscreen.


## v0.83.13
- game3d.js shakeTick: gathered nodes (tree wobble, stone/gold pulse) and dispatches sc-work-hit {type,near} every 0.95 s per node (snapshot order.target is a node object with x,y,type, NOT kind/index). Audio controller listens and synthesizes chop/stone/gold hits (temporary; replace with CC0 recordings: OpenGameArt '100 CC0 metal and wood SFX', '75 CC0 breaking/falling/hit SFX', '80 CC0 RPG SFX' by rubberduck - opengameart.org is blocked from the sandbox, owner must download).
- Audio retry loop: after first trusted gesture, unlock() retried every 0.8 s until context running (page was still loading when owner clicked).
- Headless: 38 hits in 110 s for one chopping worker, no page errors. Audio itself not audible-tested.

## v0.83.14
- Work sounds: real CC0 recordings (tree: wood_hit, stone: hammer/metal, gold: metal pitched up) from "100 CC0 metal and wood SFX" by rubberduck (opengameart.org, CC0) embedded as tiny mp3s (~35 KB); synth kept as fallback.
- Loading bar: visible immediately, min ~2.6 s, fills smoothly.
- Idea list for more sounds from the same pack: wood_cracking/breaking (building collapse/construction), hammer (builders), metal_slam (gate/portcullis), door/lock/keys (open/close gate, buy), metal_spring.
- v0.83.14 follow-up: work sounds only within ~325 px of camera focus (near>=.5), max gain ~0.6 (about 40% quieter), quadratic falloff. Loading: one screen (crown + bar + %), bar no longer hidden by scStarting rule or covered by splash.
- Loading % is now monotonic (never goes back), capped by real checkpoints, slow creep while the big media block loads.

## Agreed roadmap for v0.83.15+ (owner approved 2026-12-03)
1. More sounds from CC0 pack: hammer while building, wood cracking/breaking on building collapse, gate metal_slam/door/lock, keys on purchase, small UI click; quiet and close-camera only.
2. Hunting v1: only wild deer huntable (right-click with worker), deer flee faster when worker near, worker gives up if lost, kill gives food into existing stock, slow respawn. No hunter building at first. Fauna are static GLBs (no leg animation): fake gallop with speed + sway; workers reuse attack clip. Consider animated Meshy animals later.
3. Small graphics upgrade: dust puff when deer run, simple carcass (no gore).
4. Fixes from 0.83.13 testing: music first click, tree shake, panel flicker, New Game flicker, autosave message (need full text).
- v0.83.14 fix: removed sc83Cover call from the global start-button click handler. The opaque cover (leftover from forced full screen) blocked clicks for 1-3.5 s after New Game / Enter city, so Enter city seemed stuck. Verified headless: no cover, map dialog opens.
- v0.83.14 hotfix: my earlier `:not(#sc74Boot)` in the scStarting visibility rule raised specificity and hid the opened world-map dialog (Enter city seemed dead). Reverted; boot bar now made visible with a tripled-id rule instead. Verified with screenshot (file:// load): map opens and is visible.
- v0.83.14: a game script (sc81Seam block) removed the sc71Loading splash class at ~45% load, exposing the start screen early; call removed, splash now stays until the boot bar finishes (100%). Work sounds: audible only when near>=.55, max gain .42 (about 30% quieter again).

## v0.83.15
- Sounds: CC0 hammer (builders), wood breaking/falling/cracking (building destroyed, roads excluded) via sc-work-hit types build/collapse; work sounds ~10% quieter, audible only when camera very close (near>=.6). Gate/buy/UI sounds NOT done (no gate-state or purchase event exists yet; would need hooks).
- Deer hunting: select worker(s), right-click a deer (game3d onEv hook). Workers get a move order that tracks the deer; deer flee at 85% worker speed for ~5 s stamina then 40%; kill at <17 px gives +18 food (window.scHuntFood, in game scope next to scSpawnNode); carcass lies 14 s then hides; deer respawn at home after 100 s. Hunts are not saved. Debug: window.sc73Hunt.{fauna(),hunts}.
- Graphics: dust puffs while deer run / at kill, lying carcass (no gore).
- Verified headless: right-click starts hunt, deer flee/stamina, kill gives +18 food and lies down. Not verified: build/collapse sounds, audible levels, full chase to the end at real speed.

## v0.83.16 (3 Dec 2026)
- Hunting: persistent chase (order re-asserted each frame), 3 hits with hunter strike animation + thud sound, red hp bar over the deer, deer re-flees after each hit, +18 food on kill. Verified headless with teleport (hp 3→2→1→0, food 120→138).
- All rigged characters share worker_rigged chop/mine/Heavy_Hammer_Swing clips (position tracks stripped), so woman/worker_b/soldiers can do every job. Verified: every rig lists chop|mine|Heavy_Hammer_Swing.
- Fauna halved (sheep 3, cow 2, chicken 3, horse 1, deer 4). Full screen / Recommended toast hidden until loading reaches 100%.
- Not verified: real-time chase feel on a GPU, deer yaw (long axis is X; offset -PI/2 assumes head at +X), deer legs (static GLB; needs rigged quadruped).
- Hand-off for other agents: docs/CODEX_HANDOFF.md.

## v0.83.17 (3 Dec 2026)
- Owner report: after one hit the hunter stopped and the deer stood still. Fix: hunt is cancelled only by a real player command (non-move order, or a move >80 from the deer); a game-made move near the deer is re-adopted; deer flee for 5 s after each hit even if the hunt list entry is lost (fleeFrom = last hitter); removal reasons logged in window.sc73Hunt.log. Verified headless: after a hit the deer moves away (dist 33→112), hunt stays active, no re-click.
- Work sounds another 10% quieter (gain .342*nn^2+.018). No animal-death sound: the CC0 pack has no animal sounds, left out on purpose.

## v0.83.18 (3 Dec 2026)
- Quadruped legs without new assets: gaitify() clones each animal's material and bends the lower 40% of the mesh in a vertex shader (diagonal leg pairs swing with a per-animal clock; amplitude follows real speed; idle = still). Applies to deer, sheep, cow, horse, chicken. Verified: shader compiles, no console errors; visual quality of the swing NOT yet judged by the owner.
- Smooth heading (turnTo) for wandering and fleeing animals; flee direction is persistent and sidesteps obstacles with a consistent turn, removing the zig-zag the owner saw.
- Observed (not a bug): hunters cannot cross rivers, so a deer on the far bank is not reachable.
- Still open: hunter with spear/bow (needs an asset), farm animals only near farms, harbour/water look (Sea of Conquest target), Meshy-rigged quadruped if the shader legs look poor.
- ASSET_INVENTORY.md section 1 heading is outdated: the rigged characters ARE wired since 0.77.

## v0.84.0 (3 Dec 2026) — bridges only, farm herds, carried meat
- **River rule** (index.html, game core): `move()` is now a wrapper around `scMoveCore()`. Land units of every team cross the river only on the bridge corridor (x 458-542, y 292-338; river centre/width from `scRiverRule`, same formula as the painted river). Different-bank orders route unit -> bridge entrance (444/556, 315) -> exit -> target; units never end inside the water (push-back slide). `window.scRiverRule.wet(x,y)` / `onBridge` for tests. Ships and y>=785 (sea) are exempt; `u.scNoRiver=true` opts a unit out.
- **Carried meat** (game3d.js `carryStart/carryTick`): on a deer kill the last striker walks (Carry_Heavy_Object_Walk clip, `u._meat`) with a small meat bundle to the nearest Granary (preferred) or Keep, and the 18 food is added on arrival (old instant award if no storage).
- **Farm herds** (game3d.js `farmTick`): sheep/cow/chicken no longer wander the whole town; each Farm gets a herd in turn (sheep 3, cow 2, chicken 4) that roams around it and disappears with the farm. Wild deer and one horse stay outside. No pig model exists yet (candidate for a Meshy pilot together with the spear hunter).
- Not done yet (see docs/OWNER_IDEAS_NEXT.md): hunter with spear/bow (archer_rigged.glb has shoot_bow; spear needs a new asset), separate crop farms, world-map redesign.

## v0.85.0 (2026-12-03)
Autosave fix (scLabel non-enumerable); all hunters carry a share of the 18 food; right-click on a dead deer with workers selected sends them to carry the remaining meat (a.meat). Tested: t_hunt9 (employed worker, real hunt, food +18), t_hunt10 (carcass click). NOT done: farm types, new graphics, spear/bow hunter.

## v0.86.0 (2026-12-03) controls
Age of Empires style: left-drag on the ground = box select (canPan only with Space held). Pan: screen edges, WASD/arrows, middle-drag, Space+left-drag. Right-drag rotates. Tested t_box.py: drag rectangle selected units (6 in the box). Supersedes the 2026-12-02 'left-drag pans when nobody selected' rule (owner 2026-12-03 asked for AoE behaviour).

## v0.86.1 (2026-12-03) controls final
Left-drag on empty ground pans the map (as owner wants). Box select: Shift+left-drag, or a drag that starts within 70 px of one of your people. Edge scroll/WASD/arrows/middle-drag unchanged. Tested t_box2.py: plain drag panned (+196,+66 px), Shift-drag selected units with the map unmoved. Supersedes v0.86.0 notes above. Owner is very frustrated by control regressions: never change this again without testing both pan and select.

## v0.86.2 (2026-12-03)
Full screen button hidden while #sc74Boot loader exists, shown from the start screen (hide logic in the 300 ms interval near `sc74FsBtn`). Hunt: a hunter within 70 px of the deer for 2.5 s counts as a hit (deer cornered at the river bend froze both; video f7679493). Tested t_fs.py, t_hunt8.py (food +18 still works). The cornered-deer fix is NOT reproduced in-browser: owner to re-check at the river bend.

## v0.87.0 (2026-12-03) farm types
Farm panel (menuFor in the upgrade module, index.html + src/v066/world.js): a new Farm (level 1) asks "Choose what this farm grows": Wheat farm (30 wood, +5 food/min), Cornfield (60 wood 30 gold, +8 food/min), Animal farm (50 wood 20 gold, +4 food +3 gold/min). Type stored in localStorage key shattered-crowns-farmtype-v1 (per city/building id), window.scFarmType(b). Existing level-2/3 farms keep the old upgrade ladder. game3d.js: wheat/corn get a procedural crop field (soil + stalks, fieldSync), only Animal farms get herds, dead deer hides 2.5 s after its meat is taken. Tested t_farm.py: buttons, type set, field created, no herd for corn, screenshot OK. NOT done: harvest animation, field sway, pig model, ready-made art (fields are procedural boxes).

## v0.87.2 (2026-12-03)
Farm types final: production Wheat +5 food +1 trade goods/min, Cornfield +9 food, Animal farm +3 food +3 trade goods (wool, sold at Market). W.gain supports goods; W.inspect(b) opens a building's panel. A finished farm without a type opens its own panel once per session with a message (interval in the upgrade module). Tested: t_farm3 (goods +5 via gain), t_ask (panel with "Choose what this farm grows" opens by itself). Production over time not measured (headless game time too slow).

## v0.88.0 (2026-12-03)
Farm type is asked in a centred pop-up (3 cards: Wheat / Cornfield / Animal farm; greyed if unaffordable; "Ask me again later" when none affordable; re-asked every 25 s until chosen). Crop fields sway in the wind (carryTick rotates field groups). Tested: popup appears about 55 s after start with the starter farm (t_ask3.py, screenshot). NOT in this build: scarecrow/crop-head extra meshes (planned, not applied).

## v0.89.0 (2026-12-03)
Crop fields: second instanced mesh (wheat ears / corn cobs), scarecrow and two hay bales per field (fieldSync). Tested t_farm4.py (field created after choosing Cornfield, screenshot OK, no errors). Scarecrow hard to see at default zoom: check it closer.

## v0.90.0 (2026-12-03)
Effects bus gain 2.2 -> 1.87 (-15%) in the audio graph (`effects.gain.value`). Proverbs every 6 min (EVERY=360, FIRST=60) with a round gold initials badge above the text (no portraits yet). Market sells Trade Goods automatically: each staffed, trade-access Market sells 1 basket per economy tick for 4 gold (cap 80), so farm trade goods turn into gold only with a Market. Tested: proverb badge (t_prov.py, ?proverbs=1). Sound level not auditioned (owner to judge).

## v0.91.0 (2026-12-03)
Fences: makeFence/ringPts/rectPts in game3d.js; wheat/corn fields get a rectangular fence with a gate gap on the farm side; Animal farms get a ring fence (r=104, gate at the north). Seasonal farm output (module near the bonus interval, index.html): autumn x1.25, winter x0.5 (x0.75 with a Granary), season read from #scCalendarBadge, a message on season change. Tested t_farm5.py (wheat field + fence screenshot, no errors). NOT tested: Animal farm ring fence, season multiplier over time.

## v0.92.0 (2026-12-03) — farm sizes, no-build zones, crop choice before building
- Field 13x8 -> 8x5 crops (fence follows), field starts 52 units from the farm; animal pen ring r=104 -> 66, sheep spawn/wander at r 40-54 (own farm excluded from `blocked`, see `blocked(x,z,own)` in game3d.js).
- House width 40 -> 26 (`WIDTH.house` in game3d.js). Other buildings unchanged.
- Fence gate: tall posts + beam + small lantern at the fence gap (makeFence).
- No-build zones: `window.scFarmZoneHit(type,p)` (game3d.js `fields[*].zone`) used by `canPlace` (index.html). Houses/others cannot be placed inside a field rect or pen ring; roads are blocked only inside field rects. `window.scInFarmZone(id,p)`: clicking the field/pen selects the farm (pointerup building filter in index.html).
- Crop choice before building: capture-phase click on `[data-action="farm"]` opens the #sc88Farm modal in `pre` mode (costs = farm + crop must be affordable); choice stored in `pendingFarm`, crop cost paid when the farm finishes (interval assigns type to the next typeless farm). The old after-build pop-up only appears when some crop is affordable and at most every 90 s; "Not now" closes it.
- Events: decision countdown now pauses while the card is open (data-sc50-open), default deadline 45 s, timeout message names the event; top-bar pill shortened (`⚠ title · 22 s`, max 230 px, ellipsis) so the button row no longer overflows.
- Tested (t_v92.py, t_v92b.py headless): pre-build modal text, zone hits (house/road in field true, outside false, canPlace false), click-through true, animal ring zone r=70, no page errors. NOT verified: sheep wandering over time (headless runs ~1 fps so timers barely advance), real placement of a farm through the pre-build flow end to end, event pause behaviour in a real play session.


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

## v0.95 worker integration — 4 December 2026
Owner confirmed0.94 performs well, then authorized worker integration and GitHub upload after checks. Branch feat/v095-worker-harvest. See docs/validation/v095-worker-harvest.md and docs/superpowers/plans/2026-12-04-worker-harvest.md for scope, tests, limitations and delivery. Prepared GLB retains owner geometry/color/66-joint rig, strips horizontal clip travel, adds rotation-only legacy work/idle clips. No new generations. Three farm actors represent current economic staff, not additional population or orders. New retreat AI, cavalry and unused ship3D assets are out of scope. Never merge own PR.

## v0.93.0 (2026-12-03 late) - rock/gold variety + mining effects
- src/v073/game3d.js (+ paired JSON copy in index.html): nodeObj0 now picks 4 rock shapes (boulder, jagged slab, spires, cluster), 3 rock tints, size 0.8-1.4x, 3 gold-vein layouts x 3 gold materials, chosen by hash of node x,y.
- hitFx(nd)/chipTick(): chips + dust fly at each 950 ms sc-work-hit (stone grey, gold sparks, tree wood chips). Exposed window.sc73Hunt.hitFx / nodes().
- Headless test /tmp/t_v93.py ran with no page errors; visual check was blocked by the farm modal (not confirmed by eye). Owner should check rocks/effects by playing.
- Pending: farm modal icons (wait for Leonardo wheat/corn/sheep images), seasonal events pop-up, harvest animation.
