# 0.99.1 local-file music and opening caption correction

Owner reported no music in downloaded0.99 and misunderstood “Ere crowns were broken” over the peaceful village. Authorised priority fix,plus unhurried coherent story assessment. Branch fix/v0991-music-captions from f06ad02.

Cause: offline distribution externalized MP3s to local media files while createMediaElementSource still routed them through WebAudio. Local-file origin security can mute that output. New file:// path plays the native audio element without MediaElementSource; preferences,fade gain,track selection and visibility pause still apply. HTTP/online retains existing WebAudio graph. Work effects remain on their prior graph and levels.

Opening chapter labels now make chronology explicit,beginning “Before the kingdom fell to strife.” Original poetic verses/visuals retained. No new film required for this repair; owner asks to recommend additional footage only for a concrete missing story link,not rush the sequence.

Verification: t_v991_audio.py uses a forced local-mode fixture (file:// navigation itself blocked by managed-browser policy),real recorded MP3 and captureStream analyser:nonzero PCM,progress,mute/unmute,volume and track selection passed; online mode passed too. Artifact comparison confirms only scAudioController/sc50OpeningStoryModule changed; media,3D,work effects,scene/proverb scripts unchanged. Relevant Node checks passed.

Publication pending: source fix branch,updated offline-folder ZIP and Sand Labs review candidate must be uploaded. Do not claim live release or merge. Source0.99 remains1aecfba,hub6d7b207 until delivery record updated. Previous release-asset uploads were Forbidden; automatic branch ZIP is the established working route.

## Actual delivery
Sourcea1c59b9 uploaded on isolated fix/v0991-music-captions,game PR99 open against feat/v095-worker-harvest; prior long CI run left untouched. Distribution11dd7b5 uploaded on downloads/crowns-0.99.1-play. Corrected public ZIP downloaded:106,005,337bytes; CRC,exact corrected HTML and all46media hashes passed.

ZIP https://codeload.github.com/GKoromilas01/Sand-Labs-Public/zip/refs/heads/downloads/crowns-0.99.1-play . Extract entire folder,open index.html,keep media alongside. Public hub2a2df86 uploaded on publish/crowns-095,PR92 updated to0.99.1; no merge/live deployment. Source correction review remains necessary; no remote CI success claimed.

Next owner playtest music and clear story chronology. No new film requested now; assess continuous narrative before recommending a specific additional shot. Existing poetic verses and pacing retained.
