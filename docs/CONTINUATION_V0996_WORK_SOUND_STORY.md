# 0.99.6 — work sound restoration and dramatic opening (WIP)

## Authorised scope and preservation
Owner says work effects are inaudible, asks to restore them quietly, and wants
the original Shakespeare-inspired dramatic voice in subtitles. No map redesign,
music replacement, generation, economy/save/controls change or deployment.
Build ONLY from exact complete 0.99.5 (HTML SHA256
3f01cc11399f2bdd97cd3b7133be5007cf78e7fb757a2bb564c77e6639d701b0),
including all 47 external media files. Keep owner-played city, map and paid media.
Work branch fix/v0996-work-sound-story, based on atlas/media head
90d49c86df033312857496c66ec08fe629dc8658, NOT old main.

## Confirmed diagnosis
Current renderer emits sc-work-hit for wood/stone/gold/build/collapse. Current
scAudioController has NO listener, decoder or original work samples. Selection
cues still work; the previous selection-only test did not cover these sounds.
The 0.99.1 replacement of the controller from a stale source dropped the inline
work-SFX block; later volume-only math tests could not detect the missing hookup.
Original real sample block is preserved in f06ad02:web/index.html, scWorkSfx.
Reuse its exact sample bytes, CC0 rubberduck provenance recorded in V074_HANDOFF.
Do not roll back the fixed 21-track playlist or local-file music security path.
Red run 47567262365 confirmed five failed work cases, each RMS exactly 0;
the silence-guard case passed. The restored 18 original MP3 payloads are all
byte-identical to f06ad02:web/index.html (local deep comparison passed).
Controller now warms the one-time decoder after unlock, listens to work events,
tracks sources in existing effect lifecycle for immediate off/cleanup, gates
pause/map/intro/mute/effects and limits voices/rate. The distance mix already
contains .7, applied ONCE rather than compounded. Music/selection gains unchanged.
First restoration run 47568106439 passed work fixtures, package/local/HTTP sound
and real opening caption display, but failed actual 3D work audio. Diagnostic
run 47568548266 showed 25 genuine tree events, near=1, context running, effects
on, no pause, yet mix=0 and PCM=0. Current normal camera is ~1300 world units
away; the old 350..850 distance envelope silenced it completely.
New sc97WorkAudio implementation in src/v0996/work-distance.js keeps normal
views audible through 1400, then fades to zero at 2400; retains .7 reduction,
focus proximity and all mute/pause/film guards. No camera movement/zoom change.
Node regression failed on the old distance mix and passes on the corrected
built artifact. The new actual 3D rerun must pass before delivery.

## Subtitle review
Opening 0.99.4 was coherent original verse but comparatively plain narration.
0.99.6 strengthens dramatic imagery/cadence while preserving the ten original
films/order and story facts. Original English, not Shakespeare quotations or
an attribution claim. Keep the approved shared-bread line and hearth-before-
throne promise. Existing milestone poetry already fits and is left unchanged.
Each cue fits actual ffprobe film duration with .5s end margin, no more than
two lines, and <=3 words/second after fades. No new freezes/longer films or
render/layout changes. Same transparent italic subtitle treatment.

## Build and local verification
Narrow hash-guarded build from 0.99.5, replacing only scAudioController,
sc97WorkAudio and sc50OpeningStoryModule plus declared version. Reverse comparison
proves every other city/map/model/music/video/save/control byte unchanged.
188 inline scripts syntax-checked. Six Node cases passed (preservation,
cue timing, 21-track cycle and distance mix). Actual ZIP integrity test passed
all 47 original external media hashes. Exact 0.99.6 HTML SHA256:
345ea34fe63de7dbd44482ef416a5f8eb1a5e209b88186548e7b179ac39bd99d.
Full npm test attempted, blocked before tests: pinned Chromium download hosts
403/400 and local browser missing. Do NOT report a full npm-suite pass. Remote
candidate checks cover the work PCM, actual original films/3D worker events,
offline/HTTP music/effects and existing atlas/entry/save/road cases separately.

## Owner-approved world placement, NEXT world slice (not this fix)
Keep the supplied painted map/coastlines. Six regions already exist visually:
western mainland Romans; southwestern green land Celts; eastern dry land Arabs;
northern icy land Vikings; central island group Greeks; southern mountain land
Chinese. ONE visible starting village per region, six total. Owner accepts a
limited future terrain adjustment in the South: habitable green valleys/forest
below snowy peaks, not an entirely polar farming village. No wholesale map
regeneration or unauthorised credits. Preserve original image and all old data.
Current map still has only three choices: do not claim six implemented.
Distinct architecture/clothes/emblem (not merely flag)/story/music identity PER
CONTINENT is the confirmed later target. Chosen six are Romans, Greeks, Celts,
Vikings, Arabs, Chinese, already documented 1 December in CULTURES_V073.md.
Keep old 128 settlements/16 kingdoms hidden, not deleted. Current shared ordered
21-track playlist stays until a separately tested culture-music slice.

## Continuation gate
Record actual red/green outcomes, build preservation, complete ZIP checks and
real city work-event evidence before delivery. No self-merge or live deployment.
