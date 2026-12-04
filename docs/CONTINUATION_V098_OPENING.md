# Continuation: opening work and future visual requests

4 December 2026. Branch `feat/v095-worker-harvest`; last committed game checkpoint `4a27368` (0.97). The 0.98 changes are local and uncommitted; no 0.98 publication or release is claimed.

Read [owner roadmap](PLAYTEST_ROADMAP_2026-12-04.md), [narrative direction](NARRATIVE_DIRECTION.md), and [opening plan](superpowers/plans/2026-12-04-v098-opening.md). Latest owner specifically reaffirmed future intermediate films and author busts replacing proverb initials. Those remain future work.

Local implementation underway: bounded story presentation pacing/Continue control, loading cover until the first city frame, preloading during the opening, automatic motto/renderer control-toast suppression. Existing 0.97 audio is retained. The additional controls hint is now suppressed by a bounded build patch; the rest of the older presentation block is preserved.

Verification on this checkpoint: Node command `node --test tests/story-pace-v098.test.cjs tests/startup-v098.test.cjs tests/startup-v096.test.cjs` exited 0 (three test files passed). Real Chromium opening/first-paint test and audio/media/people artifact comparison passed; see validation/v098-opening.md. Broader gameplay regression passed (farm actors, camera, save/resume, distance audio, film draw gate, pan/selection/rotation). Real funeral-end holding passed too. Run the version-specific build only; do not rebuild from an ancient baseline.

Next: package the verified artifact and prepare public review/download branch. Source commit remains local while existing CI runs. Inspect existing source CI before any game push. Do not merge. No new Leonardo generation has been made; discuss grand opening and succession cutaway footage with owner when ready.

## Delivery checkpoint
Game implementation committed locally as `62039aa`. Public hub/download candidate pushed as `2bb026a` on `publish/crowns-095`, PR92 open/unmerged. Full ZIP 103,590,048 bytes, CRC verified; registry parity and 12 projects verified. Source push deferred while 4a27368 CI runs. No live Sand Labs update claimed. Owner reaffirmed GitHub/Sand Labs delivery and wants one Leonardo step at a time; proposed grand realm panorama, then separate succession scene, existing funeral preserved.
