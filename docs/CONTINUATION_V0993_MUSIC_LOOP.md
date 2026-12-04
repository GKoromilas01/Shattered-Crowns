#0.99.3 music-loop correction —4December2026

Owner reports music stops after approximately30minutes while effects continue. Latest decision: one unified playlist,all21approved recordings in fixed order,no shuffle,no civilisation filtering;Mystras remains excluded. Loop last to first indefinitely. Supersedes0.99.2shuffle decision.

Implementation: playlist begins at index0;next wraps modulo21. Recorded-track progress/fades use HTMLMediaElement.currentTime and ended,not the separate AudioContext clock. This removes a clock-divergence failure path;original owner30minute session was not captured,so its precise trigger is not proven. Missing/failed media advances after a bounded fallback instead of trapping the list. Native local-file audio output and existing mixes remain unchanged.

Verification: Node full-cycle checks from every start;Chromium real short audio files through two complete21-track cycles plus restart on native and WebAudio outputs;real MP3 native capture contains nonzero PCM;mute/unmute/volume/track selection and online output passed. Short files exercise actual media-ended transitions,not a30minute soak. Logs: validation/v0993-playlist.txt and v0993-audio.txt. Models/media/gameplay unchanged.

Branch fix/v0993-music-loop;publication pending. Sourcebuild scripts/build-v0993.py takes verified0.99.2standalone. Next: upload review candidate and offline ZIP,verify public archive,owner long-session playtest. Theatre repertoire remains future,not part of this fix.
