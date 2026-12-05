# World map next —5December2026

## Owner decisions
Initially six settlements total,one per existing cultural continent:Romans,Greeks,Celts,Vikings,Arabs,Chinese. Later up to128settlements per continent (supersedes ambiguous older128global interpretation). Map must support expansion. Owner authorizes planning/creating continent graphics now and future war/travel design. City names remain owner choices;stable save IDs must survive display/art changes. All21approved music recordings remain global,no culture filtering yet.

## Existing evidence
Read docs/CULTURES_V073.md:latest six peoples/continents/capitals already recorded,olderseven/Ottoman plan superseded. assets/v029/world-map.webp visually inspected:old top-down terrain art,not a suitable clean six-region briefing. Do not equate this brief with audited current selection routing;world/capital mapping code is partly embedded and needs extraction/read before implementation. src/v066/world.js is building upgrades,not global map logic. Existing55model inventory includes dock,fishery,fishing_boat,galley,frigate,horse,siege;do not claim naval assets missing. World campaign naval transport/blockades/arrival battles are NOT thereby implemented.

## Recommended geography/art approach
One approved master landscape16:9with six recognisable large geographic regions,connected through a deliberate mix of narrow land isthmuses and navigable straits. Preserve six continent IDs even if geography forms a connected supercontinent. Region-scale crops/details derived or generated consistently only after master acceptance. Avoid six independent random maps that cannot join. Terrain art has no labels,cities,roads,borders,icons or dots;interactive markers/ownership/routes are code overlays and actual graph edges must agree with land/water geometry.

Stable world extent and coordinates with progressive zoom/detail/revealed provinces supports eventual128per continent;do not redraw shores/move existing cities every growth step. New settlements are unlocked/added at stable locations. No dummy clickable cities,arbitrary war teleporting or invented city names. Begin with exactly six selectable real settlements,show owner city and five rivals clearly. Validate each marker reaches correct saved city/culture before release. Land route requires passable connection;sea route later requires port/transport. War systems need explicit travel,army/cargo,costs,arrival/battle/save rules and tests before release. First prototype may deliver one land-connected rival confrontation before naval campaigning.

## Immediate owner production step
Leonardo Image,16:9,StyleNone,one generation,no portrait reference. Generate a single master world map:orthographic hand-painted medieval strategy atlas,exactly six broad regional lobes arranged legibly around an inland sea,mixture of land links/straits,distinct but natural climates,readable coastlines/rivers/mountain passes. Earthy green/olive/gold/brown with muted blue sea,subtle parchment atmosphere. No isometric towns,perspective horizon,text,labels,borders,markers,emblems or UI. Assess spatial layout first;no promise a model obeys exact count without inspection. Then choose region/culture assignments and marker coordinates on accepted art. No game asset generated or map code changed yet.

## Other approved playtest corrections retained
Opening0.99.4better but owner wants3–4seconds observation before first subtitle,consistent Shakespeare-inspired voice and smooth final score fade-out followed by game-musicfade-in. Current intro cleanup calls scMusic.next abruptly;needs audio transition API/ownership test. Record as outstanding,not completed. Existing new-wisdom/gameplay plans remain NEXT_VERSION_SLICE_2026-12-05.md.

## Continuation
Branch docs/world-six-settlements,documentation-only. No new release/live deploy. Next:owner master-map still;agent audits existing embedded map/city routing,then implement six-marker layout with save-safe stable identifiers. Finish agreed intro/audio corrections as a separate narrow patch.
