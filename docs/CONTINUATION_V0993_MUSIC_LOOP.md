#0.99.3 music-loop correction —4December2026

Owner reports music stops after approximately30minutes while effects continue. Latest decision: one unified playlist,all21approved recordings in fixed order,no shuffle,no civilisation filtering;Mystras remains excluded. Loop last to first indefinitely. Supersedes0.99.2shuffle decision.

Implementation: playlist begins at index0;next wraps modulo21. Recorded-track progress/fades use HTMLMediaElement.currentTime and ended,not the separate AudioContext clock. This removes a clock-divergence failure path;original owner30minute session was not captured,so its precise trigger is not proven. Missing/failed media advances after a bounded fallback instead of trapping the list. Native local-file audio output and existing mixes remain unchanged.

Verification: Node full-cycle checks from every start;Chromium real short audio files through two complete21-track cycles plus restart on native and WebAudio outputs;real MP3 native capture contains nonzero PCM;mute/unmute/volume/track selection and online output passed. Short files exercise actual media-ended transitions,not a30minute soak. Logs: validation/v0993-playlist.txt and v0993-audio.txt. Models/media/gameplay unchanged.

Branch fix/v0993-music-loop;publication pending. Sourcebuild scripts/build-v0993.py takes verified0.99.2standalone. Next: upload review candidate and offline ZIP,verify public archive,owner long-session playtest. Theatre repertoire remains future,not part of this fix.

## Actual uploaded state
Implementation7cc225d on fix/v0993-music-loop,review PR https://github.com/GKoromilas01/Shattered-Crowns/pull/101 . Hub75e7ec3 on publish/crowns-095,existing PR https://github.com/GKoromilas01/Sand-Labs-Public/pull/92 . Distributione74ca86 on downloads/crowns-0.99.3-play. Public archive downloaded: CRC,exact HTML,all46media SHA256 hashes passed. Download https://codeload.github.com/GKoromilas01/Sand-Labs-Public/zip/refs/heads/downloads/crowns-0.99.3-play . Only audio controller/version differ from0.99.2;hub inline registry exact and other11apps unchanged. Review upload,not live merge/deployment. Next owner long-session playtest;do not claim a30minute soak was run.
