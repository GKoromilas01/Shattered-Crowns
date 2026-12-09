# Shattered Crowns — ASSET INVENTORY (owner-made assets that must NOT be forgotten)
Written 1 Dec 2026 after the owner (rightly) found that Claude had lost track of animated characters. Claude AND Codex: read this before saying "we don't have X". Paths are relative to the repo root. If you add or find an asset, update this file in the same commit.

## 0. Owner re-sent 113 Leonardo files on 3 Dec: 102 were already here, see docs/LEONARDO_UPLOADS_2026-12-03.md

## 1. ANIMATED CHARACTERS (Meshy, rigged, Mixamo animations) — WIRED since v0.77 (see V074_HANDOFF)
Folder: `assets/v073/glb-people-pending/src/` (9-13 MB each, textures embedded; full-size sources, need optimizing before embedding). Git history has the "Add/Update rigged ..." commits (38ec671, 4efbda3, c911bc4, 48688d2, b0ab361, 3f9c1a3, bd8d152).
| File | Animations inside |
|---|---|
| worker_rigged.glb | Running, Walking, mine, chop, Carry_Heavy_Object_Walk, Heavy_Hammer_Swing, Idle_02, Idle_7 |
| worker_rigged_b.glb | Running, Walking, Carry_Heavy_Object_Walk, Heavy_Hammer_Swing, Idle, Idle_02, Scheming_Hand_Rub, Wave_for_Help |
| woman_rigged.glb | Running, Walking, Carry_Heavy_Object_Walk_inplace, Carry_Water_Bucket_Walk, Idle, Idle_4, Sword_Parry_Backward_4 |
| archer_rigged.glb | Running, Walking, Catching_Breath, Dead, Idle_5, Left_Short_Hook_from_Guard, shoot_bow |
| soldier_rigged.glb | Running, Walking, Axe_Spin_Attack, Dead, Double_Combo_Attack, Idle, Run_02 |
| knight_rigged.glb | Running, Walking, Charged_Slash, Electrocuted_Fall, Fall_Dead_from_Abdominal_Injury, Idle_02, Left_Slash, Right_Hand_Sword_Slash, Sword_Shout, Unsteady_Walk |
| enemy_soldier_rigged.glb | Running, Walking, Axe_Spin_Attack, Fall_Dead_from_Abdominal_Injury, Head_Hold_in_Pain, Idle, Idle_4 |
Static (no animation) optimized versions also exist: `assets/v073/glb-people-pending/woman.glb`, `enemy_soldier.glb`. The owner says he supplied more (about 100 animations, men and women villagers, archers in 2-3 variants, soldiers, siege machines); the owner's uploads folder also holds `Meshy_AI_*_animated_mixamo_All_animation*.glb` — search there and in claude.ai chat uploads before claiming something is missing. Wired into the 3D layer since v0.77 (SkeletonUtils.clone + AnimationMixer). Some stored clips, including Running, are not yet selected by the current role logic.

## 2. STATIC 3D MODELS (embedded; only some instantiated by current gameplay) — `assets/v073/glb/` (optimized, ~20 MB) and `glb-src/` (full size, 173 MB)
archery_range, bakery, barracks, blacksmith, bridge, catapult, chapel, chicken, clinic, cow, crop_field, deer, dock, farm, fence, fishery, fishing_boat, fortress, frigate, galley, garden, gold, granary, horse, hospital, house_a, house_b, jail, keep, longhouse, lumberyard, market, merchant_cart, monastery, pasture, plaza, ram, rock, scaffold, school, sheep, siege_tower, stables, stump, tavern, theater, tower, trebuchet, tree_birch, tree_oak, tree_pine, wallseg, well, windmill, workshop (55). Several (barracks, animals, siege, ships, longhouse...) are not yet placed by gameplay. `glb-pending/garden_needs_redo.glb` needs redoing.

## 3. TEXTURES (Leonardo, owner-generated) — `assets/v074/tex/`
ground_grass_2048, ground_rock_2048, road_dirt_2048, ground_meadow, water_river, sky. Still to make: cobble, sand, snow, shore foam, clouds.

## 4. PAINTED SPRITES / ART (the old 2D look; still used for UI icons, cards and 2D fallback) — `assets/v047/originals/` (70 files)
All building pictures (keep, house, market, farm, ...), unit pictures (unit_archer, unit_healer, unit_raider, unit_soldier, unit_woman_asian/baker/dark/field/water, unit_worker, unit_worker_asian/dark), trees, resource icons, banners, stories (story_ash/peace/raid), trails. Plus `assets/v047/runtime`, `assets/v062/art-candidates`, `assets/v066`.

## 5. MUSIC (~22 tracks, all play everywhere for now; culture tags in `docs/MUSIC_CULTURES.json`)
v047: dawn, hearth, march, road. v062: byzantine, celtic, crown, greek, host, nile, silkroad. v070: Crown Anthem I, Crown Anthem II, Roman Rebuilding. v074 (`music-new/`): arab_al_qahira, chinese_lijiang, greek_byzantine_hall, greek_byzantine_mystras, greek_medieval_folk, roman_mediolanum, viking_nordic_atmosphere (1 min, not yet in playlist), viking_warband_march (1 min, not yet in playlist). There are MORE than 7; do not repeat that mistake.

## 6. VIDEOS — `assets/v047/video` (9: attack, calm, dawn, hill, house, march, market, raiders, village), `assets/v062/video` (4: chapel, school, shipyard, theater), `assets/v070/video` (4 owner films: Homes/Market/Growth/Parade), intro films in `assets/v026`..`v028`.

## 7. Six peoples decision (1 Dec 2026) — see docs/CULTURES_V073.md: Romans, Greeks, Celts, Vikings, Arabs, Chinese; Ottomans removed.

## Owner upload — Woodland Sentinel low-poly (4 December 2026)
`assets/v095/incoming/woodland_sentinel_low_poly.glb`: owner-generated Meshy7.5 asset,4,480 triangles,4,267,068 bytes. Inspected GLB material graph: only a normal texture; white baseColorFactor, no baseColorTexture or vertex colors. No skeleton/animations yet. NOT integrated. Need inspect the existing colored sibling from the same Meshy generation; do not generate a duplicate character. SHA256/inspection in incoming/inspection.json. Owner-approved direction: one worker keeps his appearance and changes tools/animations by job, including hunting.

Colored sibling received: `assets/v095/incoming/woodland_sentinel_textured.glb`; 865204 triangles, 32660656 bytes, 0 skins, 0 animations. Material graph and hash: incoming/textured-inspection.json. Incoming only, not integrated.

Texture transfer completed locally: `assets/v095/worker-pilot/woodland-worker-colored.glb` has the existing4,480-triangle low mesh with transferred original color,1024 normal/color textures,1,713,324 bytes. Source/read-only originals preserved. Static pilot only: rig/animations still pending, not in the game. Existing inventory includes reusable Walking/Running/chop/mine/carry/hammer clips and archer shoot_bow, to inspect/reuse after skeleton setup instead of generating duplicates.

## Audit + animated worker received — 4 December 2026
All55 static GLBs checked against embedded web/data/glb.txt; see docs/validation/asset-audit-2026-12-04.json for byte comparisons. Horse exists, spawned as one decorative wandering animal with shader leg movement; no skinned horse animation in its GLB. fishing_boat,galley,frigate exist and are embedded, but current game3d lacks dedicated vessel-model instantiation. Siege models/cart and several military/civic buildings are stored/embedded but not mapped into current3D renderer. Do not ask for wholesale re-downloads; only a genuinely different/unavailable asset needs owner export. Cannot identify unreceived Meshy variants solely by thumbnail.
New owner export `assets/v095/incoming/woodland_worker_animated.glb`:3,294,144 bytes,4,480 triangles,1 skin,66 joints,embedded base color. Clips confirmed: Running,Walking,shoot_bow,harvest_crop,harvest_cut,harvest_sickle. chop/mine/build/carry/idle are not in this export; existing worker assets contain reusable versions. Not yet integrated. Owner approved testing all3 harvest clips in context (cut/gather/carry if appropriate) and varying per-worker start phase/rate to avoid synchronized motion.

### v0.95 integrated worker candidate (4 December2026)
Eighth rigged appearance: assets/v095/people/woodland_worker_rigged.glb;4,480 triangles,66 joints,12 clips with original textures. Added to web people payload. Three owner harvest variants used for existing staffed crop-farm jobs. Horses and ship assets unchanged; audit docs/validation/asset-audit-2026-12-04.json remains authoritative.

## New opening realm film received — 4 December 2026
Owner generated realm-dawn.mp4 in Leonardo from the approved village reference: 10.125s,1344x768,H264/AAC. Original preserved at assets/v099/originals/realm-dawn.mp4; receipt.json records hash/size. ZIP CRC and metadata passed; midpoint frame visually inspected. Not yet integrated or published; full motion review pending. Next proposed media: empty-throne succession shot, then founding/refuge oath.

## 0.99 film and wisdom candidate
Six received originals and silent runtime derivatives in assets/v099 (realm-dawn,empty-throne,founding-fire,first-caravan,monastery-hospitality,school-learning), each owner source about10.125seconds. Two original still busts: Aristotle and Confucius. Sources/receipts in same directory; no new generation by agent. Current integration/verification/publication state: docs/CONTINUATION_V099_FILMS_WISDOM.md. All old films/music retained; monastery movie does not imply new terrain-placement mechanics.

## Owner Leonardo upload 2026-12-09
`assets/leonardo-uploads-2026-12-09/blacksmith_concept_from_first_armory_try.jpg`: first Armory attempt (Lucid Origin, 1024x1024). Does not read as an armory (looks like a half-timbered house/blacksmith with anvil, barrels, spear rack) but the style/palette is good. KEEP as the concept for a future BLACKSMITH building. Not integrated.
`assets/leonardo-uploads-2026-12-09/armory_concept_original.jpg` + `armory_concept_cleaned_for_meshy.png`: second Armory try (second prompt, Lucid Origin 1024x1024). Owner finds it close; Claude agrees (crenellated stone depot, red shields with gold emblem, banners, weapon racks). Cleaned copy has the flying bird and a leaf removed. Known issues: includes a ground slab with grass, front props are cluttered, a parapet wraps around the roof. Next: Meshy image-to-3D. Not integrated.

## Owner Meshy Armory — 9 December 2026 (WIRED in 0.99.35)
`assets/v0998/armory/meshy_redstone_keep_workshop_original.zip`: owner's Meshy 7.5 export (OBJ+MTL+2K-4K PNG, Quad, 9,253 faces, name "Redstone Keep Workshop"). Meshy offered no GLB for this model (only fbx/obj/usdz/stl/blend/3mf/dxf), so `scripts/obj2glb_cut.py` converts OBJ to GLB: texture to 2048 JPEG, normals computed, grass base slab removed (all triangles below y=-0.345), feet at y=0. Result `assets/v0998/armory/armory_game.glb` (15,648 triangles, 2.45 MB) is embedded in index.html as key `armory` (width 9) inside `<script id="sc73Glb">`; the engine replaces BUILD.armory with it automatically. WIDTH.armory raised 66 to 76. Source concept images: assets/leonardo-uploads-2026-12-09/.

## Meshy workspace audit — 9 December 2026 (page 1 of 4 only; Chrome session dropped)
Page 1 groups: Redstone Keep Workshop, woodland-worker-colored-low-poly, The Woodland Sentinel, horse, fishery, sheep, cow, deer, merchant_cart, frigate, galley, trebuchet, siege_tower, catapult, ram, scaffold, bridge, fence (+2 unnamed). All have matching files in assets/v073/glb. NOT instantiated by gameplay yet: frigate, galley, fishing_boat (ships are code-built), trebuchet, siege_tower, catapult, ram (no siege units), merchant_cart, scaffold, bridge. Pages 2-4 not read: next agent should list them (list view groups by name) and compare with assets/v073/glb.
