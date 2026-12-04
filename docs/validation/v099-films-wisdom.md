# 0.99 films and illustrated wisdom — validation, 4 December 2026

## Verified locally
- Six supplied films: originals retained; receipt CRC/hash/metadata checks and runtime VP9 derivatives. All22existing music values and18existing film values byte-identical to0.98. Worker,people,work-audio and3D renderer script blocks unchanged.
- Ten quotations checked by normalized substring against the full public-domain Chase/Legge source editions; sources and chapter/context recorded in PROVERB_SOURCES_V099.md.
- t_v99_wisdom.py:600/1200active-second schedule; Read more/source context; own-pause restoration and pre-existing-pause retention; hidden/film exclusion; per-city persisted clock; both portrait layouts; no page errors.
- t_v99_queue.py: sequential overlays;90active-second gap; paused cooldown exclusion; video manual pause retained on visibility; city-change cancellation; no page errors.
- Four focused Node files passed: story-pace-v098,startup-v098,work-audio-v097,legacy-camera-v097. Syntax and whitespace checks passed.

## Integration findings and retests
Actual-city testing found the old pause curtain intercepted the Read more dialog return button. Added scoped CSS hiding only that curtain while the context dialog exists. The farm-choice modal is excluded from automatic proverb timing/presentation. A forced debug card during that modal was a test setup problem, not an automatic schedule event. Full-city integration and broader gameplay regression are being rerun after these changes; see final delivery evidence below when complete.

## Scope
Opening and milestone captions use original poetic Shakespeare-inspired English; historical quotations preserve source wording. School retains3seconds of old exterior then new interior. Old theatre/shipyard films retained. Remote-monastery movie available via replay; no new mountain-placement/building system claimed. Major construction times, new terrain and full portrait expansion remain future work.

## Publication
Previous source CI4a27368 was observed completed/cancelled (not cancelled by us). New source/hub commits and ZIP publication pending at this checkpoint. No merge or live0.99deployment claimed. The complete ZIP is over GitHub’s tracked-file100MiB limit; retain all media and distribute as a release asset, not a split ZIP or broken local artifact link.

## Completed integration checks
Actual-city t_v99.py passed: first-paint cover, new opening preload, funeral pause/end hold/Skip, real pointer Read more and Return to city, hidden legacy pause curtain, school exterior-to-interior transition, film Skip/resume and cooldown queue; no page errors. Slow software-GPU scroll-into-view caused test automation stalls; real pointer coordinates were used for the card/dialog buttons.

Existing gameplay regression passed on0.99: three independent staffed farm animations, workplace pause/cleanup, Keep selection/recruitment camera stability, saved-game return/resume, zoom-dependent work audio, film map suppression/resume, pan,Shift selection and right rotation; no page errors.

Final fixture logs retained under docs/validation/v099-*-checks.txt. No FPS performance claim. Full remote CI remains separate from these targeted checks.

## Standalone verification completed
The full standalone passed with every request except the HTML response blocked: city entry, all24film/22music catalogue values, decoding a new embedded film,Skip/resume and zero page errors. Managed Chromium blocked file:// by administrator policy; therefore this test used a normal local HTML response with all further requests blocked. No external files/server are required by the artifact itself. A giant DevTools route.fulfill response was unsuitable for this155MB artifact and was replaced by normal serving; not a game defect.

Source implementation38ada67; final test/handoff checkpoint follows. Targeted local checks passed; remote CI is pending the new push and is not claimed green.

## Actual uploaded delivery state — 4 December 2026
Game source1aecfba pushed to feat/v095-worker-harvest; implementation38ada67; PR98 updated and open. Public hub6d7b207 on publish/crowns-095, PR92 updated/open; not merged/live. Do not push this final documentation-only checkpoint over running source CI.

Working owner ZIP: https://codeload.github.com/GKoromilas01/Sand-Labs-Public/zip/refs/heads/downloads/crowns-0.99-play . Distribution branchb6c078c, generated folder at /workspace/crowns-099-download. Public ZIP downloaded successfully:106,004,785bytes; CRC,exact packaged HTML and all46media hashes passed. Extract complete folder and open index.html; keep media beside it. Models/scripts/portraits inline; native media local, no model XHR. Original single-HTML ZIP also retained locally at deliverables/Shattered-Crowns-0.99-Play.zip,106,602,543bytes.

Release-asset upload attempts returned Forbidden on uploads.github.com; gh rolled back the unsuccessful release and no prerelease publication is claimed. Automatic branch ZIP is the successful alternative, no split ZIP or removed media. All targeted local checks passed. Remote source CI remains separate/pending, never labelled green. Final local record may be committed without pushing until CI idle.

Owner next step: test new opening,Menu film replays,school sequence and wisdom cards (first10active minutes,next20). Future: expand portraits only after pilot feedback;major-work pacing and secluded monastery placement remain staged. No further Leonardo generation needed for this version.
