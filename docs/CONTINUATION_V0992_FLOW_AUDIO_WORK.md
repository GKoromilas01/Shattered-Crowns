# 0.99.2 owner playtest corrections — 4 December 2026

Branch fix/v0992-cinematic-flow continues correction branch fix/v0991-music-captions. Current work local until the delivery section below is filled. Preserve existing source/hub review boundaries; no self-merge or live claim.

## Owner decisions (latest supersedes earlier)
- Intro first film has too much text/held final frames. Choose LESS TEXT,not an extra opening film. Keep natural movie duration; no reading-time extension. Predecode next shot and crossfade; no black gap. Keep founding-fire ending if narratively coherent.
- Loading screenshot shows the old village cover and Use2Dview. Owner never requested this choice. Remove the unsolicited button; retain the final movie frame until the actual3D city frame exists. Real failure must be clear,retryable and not silently presented as a chosen2Dexperience.
- Work SFX now30% quieter relative to0.99.1,NOT10% followed by another30%. Music unchanged; keep zoom-distance attenuation.
- Farm cards: all three Choose buttons at equal position/size; align text rows without filler or cost changes.
- ONE Sound toolbar button,with independent Music and Sound effects switches plus next-track inside it. Remove separate music controls from the toolbar.
- Hunting must visibly show bow/arrow before a kill; reuse existing shoot_bow. Meat bundle must touch the hands rather than float. Three builders must not stand inside one another.
- Theatre feels short: proposed16–20s two-shot scene,existing stage plus NEW8–10s audience reaction. Additional owner-generated footage is needed; no such film received or integrated yet. Preserve old stage film and uniform palette/poetic captions.

## Local implementation
Natural-duration two-video intro with predecode and700ms dissolve. One concise opening verse; other captions consolidated. Paused/hidden states respected. During final handoff,performance gate permits3D painting while the last movie frame stays visible; fade only after sc73-painted. Loading cover uses a derivative of the new realm film,not old village image. No normal2Dbutton.

Work audio browser output is0.7times the previous distance-mixed level. Farm card CSS aligns comparison rows/buttons. Sound popup hides both old Music and Next toolbar buttons and keeps existing scAudio preferences.

Legacy carry/work animation Hips tracks retain vertical motion but freeze horizontal root travel. Bundle uses an existing simple ellipsoid geometry and follows the midpoint of world-space hands after mixer updates. Construction workers already within work radius get small bounded separation on valid ground; orders/work costs unchanged,paused units untouched. Hunting adds aim/arrow-flight before existing damage/food handling,and shoot animation starts at time0instead of random phase. Carry animation takes priority after kill. These movement changes still require final real-city regression before delivery.

## Verification
Passed initially: real decoded-video fixture (native length,no reading hold,overlapping crossfade,pause,painted-world handoff); actual3D firstframe handoff/no blank; farm button alignment. Node checks for startup,no unsolicited2Dbutton,-30%work mix,worker policy and separation. Expanded actual-city Sound/hunting/carry checks running. Do not mark unfinished checks complete.

Prior0.99.1native-music correction remains intact. No new music/video generation. Models/portraits retained. Full raw sources and original supplied media stay preserved.

## Theatre clarification
Owner clarified optional King Lear scene,not a summary of the entire work; quality may justify45–60seconds. Optional Explore the play should link to a verified real performance/full text. Proposed storyboard and verification boundaries: THEATRE_KING_LEAR_DIRECTION.md. No footage for this feature received yet.

## Verified refinements
Hunting reproduction showed a slow rendered frame could skip a wall-time-only shot window. Aim/flight now advance with capped rendered animation time;aim flag keeps shoot_bow visible. Actual-city focused check passed bow,arrow-launch event,in-place carry clip,hand-midpoint bundle and fixed horizontal root travel. Three-hit count and food reward retained;visible windup/flight precedes damage. Pause stops staged hunt/transport timers.

Work separation is constrained to the native active construction radius(target radius+13),so workers are not pushed out of labour range;orders,costs and assignments retained. Unit tests cover separation,pause/invalid-ground exclusion and retained active radius.

Sound popup real-city test passed one toolbar trigger,independent switches and Escape without changing game pause. Farm buttons real-city rectangles match y,width,height. Broader gameplay regression passed farm actors,workplace cleanup,Keep camera,save/return,updated near-camera work gain0.7,distant silence,film draw gating and map controls. Final combined test running on latest build;do not claim remote CI green.

## Latest owner music decision — 4 December 2026
Owner explicitly excludes Mystras; retain all other 21 recorded tracks, including the anthems, with no style filter. Previous random picker avoided only eight recent tracks and could repeat before the full library was heard. Replaced with shuffled remaining-track bag: all 21 play before a repeat. Settings label corrected from stale 14 to 21. Mystras original asset preserved but excluded from playback. Source/local build change; publication pending with the 0.99.2 candidate. Test: node tests/playlist-v0992.test.cjs checks every initial track, unique cycle, anthem inclusion and Mystras exclusion.

## Final candidate verification
Final combined real-city test passed all startup, Sound popup, farm alignment, bow/arrow/carry checks (docs/validation/v0992-city-checks.txt). Flow and broader gameplay checks passed. Node checks passed again including the21-track shuffle cycle and Mystras exclusion. Packaged models, portraits, media and proverb/event-film blocks byte-identical to0.99.1. No remote CI success or live merge claimed. Publication identifiers are recorded after upload.

## Uploaded owner delivery
Implementation e09d7c1 on fix/v0992-cinematic-flow; game review PR https://github.com/GKoromilas01/Shattered-Crowns/pull/100 . Sand Labs candidate7147d0b on publish/crowns-095, PR https://github.com/GKoromilas01/Sand-Labs-Public/pull/92 . Offline distribution3ea0003 on downloads/crowns-0.99.2-play. Public codeload ZIP downloaded and verified: CRC,exact HTML,all46media SHA256 hashes passed. Download https://codeload.github.com/GKoromilas01/Sand-Labs-Public/zip/refs/heads/downloads/crowns-0.99.2-play . Review branches uploaded; no self-merge or live deployment. Next: owner playtest,independent review/CI,then approved release; optional theatre footage remains future.

## Future next-version request — Hold Festival repertoire
Owner requests a different40–45second theatrical excerpt on each Hold Festival activation: King Lear,Oedipus,Medea,Molière and later additional works. This supersedes prior45–60second duration suggestions. Details and unresolved title/scene choices: [theatre direction](THEATRE_KING_LEAR_DIRECTION.md). Recorded only;0.99.2code/media unchanged.
