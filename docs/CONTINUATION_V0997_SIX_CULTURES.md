# 0.99.7 — six homelands and historical village names

## DELIVERY CHECKPOINT — owner requests ZIP before remaining credits expire
Current runtime/test commit: 2bf0fa881f0a741c3edabb23196706dd8d76d236.
Draft PR: https://github.com/GKoromilas01/Shattered-Crowns/pull/105
Candidate run: https://github.com/GKoromilas01/Shattered-Crowns/actions/runs/47573456116
Job 145841334056: build/preservation and SIX-VILLAGE BROWSER STEP PASS.
Eight browser cases pass: desktop/mobile markers, six independent native starts,
export/restore and return-to-current-village. 128 settlements/16 kingdoms retained.
Local two Node preservation/catalogue cases and complete ZIP/media test pass.
Current exact game HTML SHA256:
34e197c2ee505207d272dd8369eb63590cdd766f6b7c2cfd559aed1f9c381a3c
69,635,172 bytes; all 188 inline JS scripts parse.

IMPORTANT: Owner requested immediate delivery. Existing entry/save/road regression
step is STILL RUNNING; later offline/HTTP sound and actual 3D/film steps have NOT
RUN YET in this candidate run. Do NOT report 41/41 or a fully green workflow.
No known failure in the current map/start slice, but this is a PARTIALLY VERIFIED
OWNER PREVIEW, not final production approval. Preserve accepted 0.99.6 and exported
saves. Audio/story/media are byte-identical to accepted 0.99.6, not independently
reverified by the pending browser steps. Full local npm test attempted, blocked
before execution by Chromium download 403/400. No merge/deploy. Next AI should
inspect this exact run/job, record actual results, inspect final screenshots,
and only fix observed failures. Do not rebuild from old main or start over.

Earlier red run 47571821878 correctly found only three visible starts and missing
native sixth option. Intermediate compact-map checks caught overlapping targets;
current eight browser cases pass. Save fixture now pauses through native control
to avoid the existing 1.5-second farm crop-choice dialog intercepting map clicks;
crop gameplay itself is unchanged. Earlier browser screenshots inspected; final
passing screenshot artifact is pending completion of the remaining checks.

Reproduce from the immutable owner 0.99.4 HTML (Sand-Labs-Public commit
28638f8bb301fc51acf7970c292d4f7b62493a30) using build-v0995, then build-v0996,
then build-v0997. All three scripts hash-guard their predecessor. Do not edit
generated art/media blocks. Complete package: scripts/package-v0997.cjs;
retain media/ beside index.html and all 47 original recordings/films.

## Earlier scope checkpoint
Owner accepts 0.99.6 music/effects and approves next map slice. Work branch
feat/v0997-six-cultures-atlas starts from EXACT accepted predecessor head
809d0b4f28b540e3f4613793bf692d0997f4f000, NOT older main/release.json.
Runtime build input SHA256:
345ea34fe63de7dbd44482ef416a5f8eb1a5e209b88186548e7b179ac39bd99d.
No merge or live deployment. Actual delivery/verification status is ABOVE;
older planning paragraphs below are historical and must not override it.

## Owner decisions (5 December 2026)
Six regions, six cultures, ONE starting village each. Same painted map, original
coastlines and all 128 archived settlements/16 kingdoms retained, hidden from the
primary interface. No new map, generation or credits. Choose historical names
without revisiting old naming discussions; all UI in English/Latin characters.

| Region | Culture | Village | Stable native save ID |
|---|---|---|---|
| Western mainland / Aurelia | Romans | Mediolanum | home |
| Southwestern forests / Verdance | Celts | Bibracte | briar-4 |
| Eastern dry continent / Emberreach | Arabs | Al-Hira | saffron-3 |
| Northern snow / Frostward | Vikings | Birka | briar-3 |
| Central islands / Storm Isles | Greeks | Corinth | stormhaven-2 |
| Southern mountains / Southveil | Chinese | Chang'an | brookstead |

These are fictional founding villages with historical names, NOT reconstructions
of these cities or a claim that all six cultures belong to one historical era.
Existing realm banners/charges reused as fictional village emblems, NOT authentic
historical coats of arms. Selected card displays the charge separately from the
banner. Existing camp art reused on map; culture-specific architecture, clothing,
portraits and separate soundtracks remain future work. Shared ordered 21-track
playlist, work effects, original footage/subtitles UNCHANGED byte for byte.
South still snowy on supplied image: limited green valleys below peaks remain
future art work, NOT silently regenerated here. City biomes retain old working
layouts (northern Viking uses proven woodland starter, not snow simulation).

## Engineering boundaries
src/v0997/villages.json owns the six display names/placements/culture/crest links.
src/v0997/atlas.js replaces only the 0.99.5 scoped atlas module; retains public
sc995Atlas compatibility selectors/API so current entry, audio-map guards and
controls continue working. src/v0997/atlas.css is additive scoped styling.
scripts/build-v0997.cjs accepts ONLY exact accepted 0.99.6 HTML. Adds one real
Celtic native profile (briar-4, already an archived settlement) by reusing the
proven woodland starter data; no fake button aliasing another origin. Preserves
all five previous IDs and every previous economy/layout/resource value. Changes
their display names only; old saves still address stable IDs. Archived realm
records/lore are not rewritten to pretend that old political history moved.
No economy rebalance, schema change, multiplayer, roads/worker/control changes.
The stock market's existing default region pricing also applies to the new
Celtic start, like the prior woodland start; no paid advantages introduced.

## Naming provenance (checked 5 December 2026)
- Mediolanum: Milan civic archaeological museum, Roman city:
  https://www.museoarcheologicomilano.it/it/-/vivere-a-mediolanum
- Bibracte: French Ministry of Culture, capital of the Celtic Aedui:
  https://archeologie.culture.gouv.fr/sources-archeologie/en/glossary/bibracte
- Birka: UNESCO Viking Age settlement:
  https://whc.unesco.org/en/list/555
- Al-Hira: Encyclopaedia Iranica, capital of Lakhmid Arab dynasty:
  https://www.iranicaonline.org/articles/hira/
- Corinth: Greek Ministry of Culture, ancient Greek city:
  https://archaeologicalmuseums.culture.gov.gr/en/museum/5df34af3deca5e2d79e8c1b9/archaeological-museum-of-ancient-corinth
- Chang'an: UNESCO Han/Tang capital and Silk Roads corridor:
  https://whc.unesco.org/en/list/1442

## Verification / continuation gate
Node red before implementation: five playable profiles, expected six; preservation
case passed. Implemented Node suite now passes both catalogue/economy compatibility
and reverse byte-preservation checks. All 188 inline JS scripts parse.
Browser red/green, six native starts/export/restore, mobile marker geometry,
existing save/road/entry and real audio/3D checks must be recorded before delivery.
Local full npm test requires unavailable Chromium; use focused remote candidate
workflow and report limitations, never claim all production gates passed.
Package WHOLE versioned folder including all 47 original external media files;
verify against tests/fixtures/owner-v0994-media.json. Do not lose music again by
shipping index.html alone. Keep 0.99.6 accepted ZIP untouched.

## Next, not shipped
Culture-specific painted architecture/clothes/emblem refinements and six music
identities BY CONTINENT. Preserve all old data for staged expansion. Multiplayer
teams should be balanced/even (1v1/2v2/3v3); six cultures do not automatically
prevent alliances or make multiplayer fair. No online implementation promised.
