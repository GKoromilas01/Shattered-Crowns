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
Add real work-event PCM tests first (run 47567262365 pending at checkpoint).
Then restore decoder/sample handling with pause/map/intro/mute/effects guards,
bounded cleanup and audible but restrained near-camera mix; no global music gain.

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
