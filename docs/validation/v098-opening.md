# 0.98 opening candidate verification — 4 December 2026

Local candidate on feat/v095-worker-harvest, based on committed 4a27368 (0.97).

Changes: presentation clock, 0.85 playback rate and maximum 4-second final-frame hold; funeral about 11.75 seconds with one concise verse. Continue control, pause/visibility/buffering-aware timing. 3D preparation behind the opening and cover until first rendered city frame; 2D fallback retained. Suppress automatic motto and both legacy startup controls announcements. No new generated film; existing dawn frame reused as loading cover.

Passed: five Node test files (story pace, startup v098/v096, work audio v097, legacy camera v097). Real Chromium t_v98.py with ?intro=1: preload ready while world unpainted, visible cover, funeral duration bounds, pause clock, Skip, first-painted city/no uncovered blank frame, resumed simulation, no automatic controls hint and no page errors. Browser tests require sandbox escalation for Chromium.

Artifact comparison: existing script blocks changed only sc73Game, sc73Loader, sc50OpeningStoryModule, sc50Intro, sc65BannerModule and sc71DisplayPresentation. All audio/music/media/people/worker blocks byte-identical to 0.97. The derivative dawn WebP is the only new visual.

Broader existing regression passed with ?proverbs=1&motto=1: farm staff and independent motions, workplace cleanup, Keep selection/recruitment camera stability, saved-game return/resume, zoom-dependent work audio, film map suppression/resume, pan, Shift selection and right rotation; no page errors. Real funeral-end holding was also observed before its presentation interval ended. first attempt omitted required proverbs=1 debug flag and stopped at unavailable status hook, not a game failure. Do not claim that attempt passed. Existing source CI for 4a27368 was in_progress when inspected; no new game push while it runs.

Scope limits: new opening panorama, succession cutaway, later intermediate films and illustrated proverb authors remain future media work. Current proverb timing unchanged in this slice. No merged/live 0.98 release.
