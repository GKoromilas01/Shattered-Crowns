# 0.99.5 — Three beginnings (owner map preview; not production)

## AUTHORITATIVE FUTURE WORLD TARGET — owner reconfirmed 5 December
Six continents, six cultures, ONE starting village per continent (six villages):
**Romans, Greeks, Celts, Vikings, Arabs, Chinese**. These were already recorded
in docs/CULTURES_V073.md (1 December) and docs/V074_HANDOFF.md, not a new guess.
Codex initially missed that record while interpreting the painted map as three
main habitable landmasses; do not repeat or preserve that mistaken target.
The owner explicitly reconfirms differentiation BY CONTINENT: architecture,
workers/soldiers/clothing, emblem distinct from a flag, local story/atmosphere,
and cultural music identity. Keep fictional realm lore and stable save IDs.
No Ottomans, Egyptians or Persians added to the chosen six; old proposals stay
historical. Future culture music is not six new purchases or six total tracks:
reuse/tag existing approved tracks; the historical target was three per culture.
Current shared fixed 21-track loop remains unchanged until that later slice.
Keep all 128 older settlements/16 kingdoms archived in data, not in primary UI.
Do not silently count arbitrary islands as new continents, add two villages per
continent, or claim six starts shipped. Current preview has THREE starts; proper
six-continent geography/starts and emblem-in-card are the next separately tested
world slice after this audio repair. Do not lose approved current city graphics,
controls, music or save data. No paid generation without separate cost approval.

## Owner audio report — complete-media package correction
Owner likes the map/interface but reports no music; also asks to check effects.
Root cause proven: delivered ZIP had only HTML/docs, while sc47Media references
47 external files under media/. These files existed unchanged in web/media and
the pinned owner 0.99.4 distribution. Original ZIP regression failed specifically
with Missing offline media: media/music/dawn.mp3. Hash-guarded packager restores
all 22 MP3s and 25 WebMs, checking every original Git blob against immutable
Sand-Labs-Public commit 28638f8bb301fc51acf7970c292d4f7b62493a30.
Corrected ZIP integrity/media test passes 47/47, with identical HTML SHA256 below.
No audio-controller, effects, world-map, economy, controls or save changes.
First packaged browser run: HTTP real recording PCM, selection-effect PCM,
music/effects toggles and mute/volume passed. Native file decoded and played,
but its meter fixture failed: Chrome forbids captureStream() for file-origin
media. This is expected browser security, not a game failure; do not bypass it.
Native rerun asserts actual decoding, advancing playback, unmuted/nonzero native
output and effects PCM; HTTP measures nonzero PCM for the identical original MP3.
Final run 47565606631 at commit
`1a0f7307985673b6d35723cbf2573f0ae4e68566` completed the offline-media
job successfully: ZIP integrity/original hashes 1/1 plus native-file and HTTP
sound cases 2/2. Confirmed real recording progress/decoding, native unmuted output,
HTTP nonzero PCM, selection-effect nonzero PCM with music off, independent
music/effects switches, mute/unmute and volume. This is measured browser evidence,
not a claim to have listened through the owner's speakers. Full atlas/save rerun
in that workflow is still in progress at this checkpoint; unchanged runtime
already passed 29/29 in 47540564943. All package media bytes match pinned 0.99.4.
Full npm test attempted locally but cannot start: Chromium absent and download
hosts blocked (403/400). Use CI evidence, never present that as a green full suite.
Previous 29/29 verifies unchanged game, not completeness of the faulty package;
the new ZIP-level gate addresses that blind spot. No new media/costs.
Owner emblem-in-card request is recorded for later; not in this audio-only fix.
LATEST OWNER CLARIFICATION: **6 CONTINENTS**, not six towers (speech transcription
was corrected by explicit English). The six named cultures are recovered above.
Current 0.99.5 still has three starts; world expansion is separate from audio.
Online equal team sizes remain independent of geographical/culture count.
Do not merge/deploy. Deliver repaired 0.99.5 media ZIP, then await owner feedback.

## Latest verification finding
Final run 47540564943 at test commit
`6759fddc9063ff77a32736070480b723e6e8c6f7` completed successfully:
preservation 2/2, atlas 7/7 and historical entry/save/road 20/20: **29/29**.
The separate corrected Return-to-Game job also passed 3/3 (duplicate coverage,
not three additional unique tests). Final artifacts: atlas 15941980758,
resume 15941123703. Logs confirm zero failures in all three suites.
Desktop/mobile atlas and actual 3D screenshots from run 47539258657 were
visually inspected: title, Back, three flags and familiar city are present.
This remains an owner preview, not production release approval.

Run 47539258657 completed: 26/29 passed. All atlas, road/Undo, codec, corruption,
portable import/export, storage denial, cross-tab and ten-simulated-minute
checks passed. The three failures are old Menu resume expectations. The pinned
0.99.4 `src/v050/entry.js` already calls resumeCity() after restore, intentionally
unpausing Return to Game. Do not change production behavior to satisfy old tests.
Two narrow assertions now expect resumed play. The reload test records the
snapshot synchronously immediately after the original restore returns, before
the deliberate unpause can advance gathering and timers; it still asserts the
entire snapshot exactly and verifies restore was paused, then play resumes.
A focused three-case job and the final consolidated rerun both verify this.
No additional production JavaScript or game-file byte changed.

## Current checkpoint — read this before historical notes
Draft PR: https://github.com/GKoromilas01/Shattered-Crowns/pull/103
Branch: `work/v0995-three-village-atlas`.
Game-code head: `ec8fe22adc95b6c560154c7b36cfa1411987ac44`.
Diagnostic/test-only follow-up: `5c870c2a5a9de2ff34f780697a2eaa5b19bd5974`.
Standalone SHA256: `3f01cc11399f2bdd97cd3b7133be5007cf78e7fb757a2bb564c77e6639d701b0`.

Baseline preservation and ALL SEVEN new atlas/browser cases passed remotely,
including desktop/mobile, all three starts/save-codec roundtrips, hidden-origin
cancellation/state preservation, visible Return and actual 3D return.
Run 47539258657 repeated these successfully with lighter diagnostics. Its final
26/29 result preceded the final corrected 29/29 run detailed above.
The candidate-specific workflow is green. This is not a claim that every
repository suite, production smoke or live deployment has been verified.
Earlier failed runs and fixes below remain recorded intentionally, not hidden.

Owner requested a ZIP to test, then a pause before further features. Deliverable:
`Shattered_Crowns_0.99.5_Preview.zip`, with a separate versioned folder,
standalone index.html, READ_ME_FIRST.txt, HANDOFF.md and BUILD_INFO.json.
The original 0.99.4 is untouched and recoverable from the pinned public commit.
No merge, production deployment, paid generation or other app changes.

Next AI: preserve this exact tested baseline and all hidden data. Candidate
checks passed and screenshots were reviewed; broader production gates are not
run by this owner-preview workflow. npm ci reports one moderate development-
dependency audit warning; investigate separately, no forced lockfile upgrade.
Wait for owner's playtest feedback before expanding features. Do NOT resume
from main, release.json, old 0.70/0.74 handoffs, or regenerate existing media.

## Authoritative baseline: do not regress the owner's game
Owner played offline 0.99.4 from Sand-Labs-Public commit
`28638f8bb301fc51acf7970c292d4f7b62493a30` (confirmed by screenshot path).
Its index.html Git blob is `21243bb1b3ce8b3278b86e978dde79c03945dfc6`,
68,765,342 bytes. Downloaded and hash-verified locally.
Source reference: Shattered-Crowns commit `28834ad99173338bf99da78ae8d44f2cd410e550`.
Do NOT rebuild from main (older 0.70), or assume release.json (stale 0.97)
identifies the delivered standalone. Hash-guarded additive builder:
`node scripts/build-v0995.cjs <verified-owner-0.99.4.html> index.html`.

## Owner-approved scope, 5 December 2026
- Supplied painted Leonardo world map, preserving its full framing.
- Three visible starting-village banners: one on each main habitable continent.
  No 128 dots, locked choices or future-region catalogues.
- Supported profiles: home/Aurelia, briar-3/Verdance, saffron-3/Emberreach.
  All five profiles, 16 kingdoms and 128 settlements remain intact.
  Brookstead and Stormhaven saves must still restore.
- Village card: actual profile population/resources, existing kingdom banner,
  ruler/history, optional details, explicit start/return action.
- Native city layout, 3D models, controls, roads, music, opening films,
  save codecs, economies and city IDs unchanged.
- Existing camp art is a decorative founding illustration, not a purported
  screenshot. New individual leader portraits and culture-specific architecture
  are future art, not claimed delivered.

## Cultural and multiplayer handoff (future, not implemented)
Keep the 16-kingdom/128-settlement data for gradual expansion. Five broad
cultural families are the design direction, not 16 independently engineered
games. Distinct architecture, clothes, instruments/music, names, customs,
history and individual kingdom heraldry/mottos; original fictional identities
with historical influences. Complete one family to a coherent standard first.
Future team multiplayer uses fixed balanced sides (2v2, 3v3, 4v4); civilisation
count is independent of team size. No multiplayer mechanics shipped here.

## Preservation and validation
Builder rejects any input except the exact owner artifact. Output differs only
by the version literal and one appended style/data/module bundle.
188 inline JavaScript blocks syntax-checked; two Node preservation tests passed.
Original artifact remains untouched. New map SHA256:
`8a87b00b1fd6e98d3da9fa765ef0b74c703d77fd1b0b1e4f4b39bfc1ad0cf97a`.

Local browser verification BLOCKED, not passed: pinned Playwright Chromium
download returned network 403/400; /usr/bin/chromium points to a missing binary.
Seven new real-browser cases plus entry regressions are authored, not executed.
Do not label ready or replace working 0.99.4 until desktop/mobile map, all three
starts, cancel/return/pause, hidden-origin saves and actual 3D are verified.
Historical atlas UI tests target the deliberately replaced presentation and need
review before a full-suite success claim. Separate candidate workflow performs
focused checks; it does not replace required release verification.

No merge or production deployment authorized.

## GitHub checkpoint and current continuation
Owner explicitly approved upload of the isolated testing branch. Remote branch:
`work/v0995-three-village-atlas`; initial remote commit
`72bc2e3b8ec87c0d651b83859a07d7d4a1839dde` (same tree as local `248b85d`).
Git CLI has no configured push credentials; use the configured GitHub connector
for authorized branch writes, never extract or ask for account passwords.

Initial run: https://github.com/GKoromilas01/Shattered-Crowns/actions/runs/47462587704
Chromium installation and hash-guarded build passed remotely. Browser suite was
still running when this checkpoint was written; do not infer success.
Follow-up separates preservation, new UI/3D and historical regression steps so
a failed new-UI check is not hidden behind long legacy timeouts. Ordinary new-UI
locator timeout reduced to 15 seconds; navigation and 3D readiness retain their
separate limits. No assertions removed.

Audited minor description fix: home init in pinned 0.99.4 actually has 220 food,
although its old profile says 100. New card displays 220; no simulation change.
Still to do: read final CI logs, fix confirmed failures, inspect desktop/mobile
screenshots, validate hidden-origin saves and 3D, then record exact tested head.
Only after that prepare an owner preview. Do not overwrite or release 0.99.4.

## Confirmed findings after CI run 2
5/7 new browser cases passed: desktop/mobile map and all three start/save-codec
checks. Screenshot review found a real new-UI bug: the old global header-hiding
rule also hid the new dialog header/Return button. Use a scoped div instead;
add explicit title/Return visibility and real pointer-click checks.

The Brookstead case was blocked by the original farm-choice popup, not a save
failure. The fixture now waits for boot completion and chooses its real Not now
button before measuring atlas cancellation and state preservation. No farm code
changed. Actual 3D had reached ready/enabled before hitting the hidden Return.

Initial historical tests also failed before reaching most assertions: their
shared fixture only set a localStorage 2D preference, but owner-played 0.99.4
uses the explicit ?view=2d mode instead. Updated test-only initialization adds
that query through same-origin history before game code runs. Native 3D case
opts out with view3d:true. No production renderer changes or removed assertions.
Remote screenshot evidence for run 2: artifact 15908451961; no page JS errors.
These corrections require a fresh exact-head CI run; not yet claimed passed.

## Corrected map checks
Run 47538080494 at game-code commit
`ec8fe22adc95b6c560154c7b36cfa1411987ac44` passed baseline preservation and
all seven new atlas/browser cases, including real pointer Return controls and
3D. Legacy regressions were still running at this checkpoint.
The focused workflow now sets SC_TEST_TRACES=0 to avoid repeatedly snapshotting
the 69 MB embedded-media DOM. All assertions, browser errors and screenshots
remain; the shared helper defaults to full tracing for other workflows. This is
test-diagnostics-only, not a production change or a removed acceptance gate.
