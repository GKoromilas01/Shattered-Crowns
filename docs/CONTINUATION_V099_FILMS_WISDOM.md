# 0.99 continuation — films and illustrated wisdom, 4 December 2026

Branch feat/v095-worker-harvest; based on local 0.98 checkpoint62039aa/3c66d93. Current 0.99 work is local until the delivery section below is updated. Existing source PR98 and public hub PR92 remain review routes; never claim an unmerged candidate is live.

## Owner-approved scope
Integrate the six supplied films (realm dawn, empty throne, founding fire, first caravan, monastery hospitality and school learning), coherent old footage where useful, unified original Shakespeare-inspired English captions, two author portraits and ten checked quotations with optional Read more. Preserve existing music, work sounds, economy, camera/input fixes and saves. No mass regeneration. Monastery high-ground placement, slower major construction and other large systems remain staged future work.

Cutscene direction supersedes the older ten-minute cooldown proposal: major works should take meaningful time, and simultaneous milestones can play1–2active minutes apart. This slice uses a90active-second queue gap and never overlays automatic films. Manual replay remains available. The remote mountain monastery itself is not a newly implemented building system; its movie is replayable and supports the future completion event.

## Local implementation
- Six original MP4s preserved under assets/v099/originals with receipts; silent1120px VP9 runtime derivatives under assets/v099/runtime. All18old films and22music values retained. Opening now follows homeland,funeral,succession,refuge,destruction,exile,newland and founding oath. Houses/market/raiders remain stored, rather than forecasting later milestones in the opening.
- School combines3seconds of the old exterior with the new interior. Theatre/shipyard remain original. Caravan milestone now uses the supplied film. Menu replays include all milestone films and the monastery.
- Illustrations: supplied Aristotle and Confucius. No false Marcus likeness used. Portraits use a head-focused card viewport; original files unmodified. Confucius identified as traditional modern artistic interpretation.
- Ten source-checked excerpts (five per author), public-domain Chase/Legge editions; see PROVERB_SOURCES_V099.md. Historical quotations are not rewritten in Shakespeare’s voice. Cinematic captions are original verse.
- Wisdom clock: first600active seconds, then1200; pause,hidden,loading,opening/films do not count. Per-city clock preserved in local storage. Read more shows work,translator,context,portrait caveat and external source; restores only a pause it owns.

## Verification and outstanding
Five source files and generated HTML have been edited; new focused browser fixtures are in docs/tests-headless/t_v99*.py. Isolated wisdom schedule/dialog/persistence test passed. Actual-city interaction, multi-shot playback, cooldown and offline ZIP verification still being completed. Do not copy previous tests’ success into a new release claim.

Full ZIP must remain simple to extract/open offline. The new standalone exceeds GitHub’s100MiB tracked-file limit when zipped; do not silently drop old media or music to squeeze it in. Use an authorised release-asset download route if required, while keeping source/hub review status explicit.

## Next
Finish relevant browser checks, check source CI once before push, commit implementation/evidence, prepare complete owner ZIP and hub review update. No self-merge. Owner need not generate anything more now. Future portrait expansion follows the two-author pilot.

Earlier school still upload generation_1f1efedc was also recovered and preserved as assets/v099/originals/school-learning.jpg; ZIP CRC passed. No source originals intentionally discarded.

Targeted actual-city integration, broader existing gameplay regression, isolated wisdom schedule/context and cinematic queue fixtures now passed. Scoped pause-curtain fix is included. See validation/v099-films-wisdom.md and adjacent check logs. Source CI previously cancelled/completed, not cancelled by us; next source push may proceed after local checkpoint. Offline/self-contained package check remains in progress.

## Final local checkpoint
Implementation38ada67, all targeted checks now passed including self-contained standalone with external requests blocked. Test source corrected to use ordinary HTML response rather than huge DevTools injection; managed file:// restriction documented. Package contains all24films and22music values. Next operation: single game source push after previous CI completed, public hub candidate push, and full ZIP prerelease asset upload. No merge/live deployment. Future mountain placement and major construction balancing remain staged.

## Actual uploaded delivery state — 4 December 2026
Game source1aecfba pushed to feat/v095-worker-harvest; implementation38ada67; PR98 updated and open. Public hub6d7b207 on publish/crowns-095, PR92 updated/open; not merged/live. Do not push this final documentation-only checkpoint over running source CI.

Working owner ZIP: https://codeload.github.com/GKoromilas01/Sand-Labs-Public/zip/refs/heads/downloads/crowns-0.99-play . Distribution branchb6c078c, generated folder at /workspace/crowns-099-download. Public ZIP downloaded successfully:106,004,785bytes; CRC,exact packaged HTML and all46media hashes passed. Extract complete folder and open index.html; keep media beside it. Models/scripts/portraits inline; native media local, no model XHR. Original single-HTML ZIP also retained locally at deliverables/Shattered-Crowns-0.99-Play.zip,106,602,543bytes.

Release-asset upload attempts returned Forbidden on uploads.github.com; gh rolled back the unsuccessful release and no prerelease publication is claimed. Automatic branch ZIP is the successful alternative, no split ZIP or removed media. All targeted local checks passed. Remote source CI remains separate/pending, never labelled green. Final local record may be committed without pushing until CI idle.

Owner next step: test new opening,Menu film replays,school sequence and wisdom cards (first10active minutes,next20). Future: expand portraits only after pilot feedback;major-work pacing and secluded monastery placement remain staged. No further Leonardo generation needed for this version.
