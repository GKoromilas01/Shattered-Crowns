#0.97 narrow owner-requested fixes —4December2026

Owner approved0.96 as working well and requested another30% reduction in stone/wood/other work hits, unpaused entry, and investigation of a lost first selection/order. No other feature work.

## Reproduction and fix
Real Chromium on0.96: one visible-worker body click selected unit2 correctly; the first right click with1pixel mouse movement produced no order and legacy scRightDragDistance70.37. The2Dviewport capture handler recorded synthetic map-space down coordinates, then compared native screen-space pointer movement against them. That falsely classified a click as a drag.0.97 disables the old2Ddown/move handlers while3D owns input. Its own rotation threshold and2Dfallback remain. Same real-pointer test now selects on first click and issues move on first right click; legacy distance0. No enlargement of pick radii or new input rules.

Return to Game previously deliberately restored paused. Its explicit entry now resumes after successful restore. New Game completion similarly ensures running after intro. Low-level restore/import remains unchanged and may still pause for inspection; manual Pause remains under player control.

Work-hit sample gain and synthetic fallback gain are each multiplied by0.7 relative to0.96, superseding the earlier0.9 request. No change to music, voice, notification or global volume. Exact two-anchor build preserves embedded audio bytes.

## Scope and verification
Three Python tests passed: gain ratio across distances; only legacy guards added; exact preservation of sc47Media/sc73People/sc73Game/poetic scene tables/caption timing/performance/proverbs blocks from complete0.96. Real first-click reproduction recorded before and after. Full local real-city regression includes return/save/pause, farm staffing and cleanup, pan/Shift-selection/right rotation and decoded-film render gate. Result must pass before ZIP delivery.

Reproduce: python scripts/build-v097.py FULL_096.html OUTPUT_097.html web. No game-source push while prior0.95 CI is still in_progress (observed once before publication preparation); no cancellation, merge or deployment. Prepared Sand Labs PR92 and direct full ZIP are separate from protected game release.

## Legacy-system audit added at owner's request
The obsolete2Dcamera also ran a per-frame getBoundingClientRect/elementFromPoint/scroll-read-write loop under3D. The same controller now yields before that DOM/scroll work under3D, hidden tabs, visible opening/milestone films and the welcome screen. Focused VM tests measured0layout/hit/scroll operations in those modes;2Dfallback still performs its normal movement and3Dactivation clears a stale2Ddrag distance. No claimed FPS percentage: this removes proven duplicate work, not every possible bottleneck.

Media:0.94lazy web film/music loading and film-map draw gate retained. All current film/music payloads, character assets, scene prose and renderer module are byte-identical to0.96. WorkSFXdecode is one-time cached, not a second continuing music engine. Existing2Doverlay/ground capture and fallback are still required by3Dmap projection and older saves; they were not deleted. Unused stored horse/ship/siege models remain asset inventory, not grounds to remove future content or rewrite loaders in this narrow patch. Larger lazy-model parsing and hidden-panel snapshot caching need profiling before a later patch.

New owner notes from40minutes of play are staged in PLAYTEST_ROADMAP_2026-12-04.md: marketBuy feedback,10/20minute illustrated proverbs with historical context, smarter roads, finite Keep-led progression/real construction and caravan films. Those are future work, not silently included or claimed complete in0.97.

Latest scope override: work gains are0.7of0.96 (not0.9), with view-distance factor1at<=350world units, linear fade to0at>=850. Thresholds are a first listening-test choice.2Dfallback keeps its previous distance mix. Far work hits return before decoding/starting sample sources; music/voice/global settings untouched. Cinematic CSS suppresses the PAUSED overlay beneath opening/milestone fade-outs; a deliberate prior manual pause remains respected.7focused patch/camera/audio checks passed. Final real-city run passed save-return/manual pause, near/far work mix, unchanged music preferences and film banner/render gates, plus controls.

Final source publication preflight observed previous run47295996624 completed/cancelled, not running. It was not cancelled by this task. Source upload is now permitted by the no-push-during-running-CI rule; the new source run will be a separate pending gate, not claimed green. The full standalone-block comparison uses the owner artifacts; on a clean checkout without those files that one integration test explicitly skips, while the two patch fixture tests and4Nodecamera/audio checks remain portable.
