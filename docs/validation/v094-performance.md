# v0.94 performance candidate — 4 December 2026

## Verified
- 31 targeted Node tests and 3 Python tests passed. Browser tests cover a real scene video, draw suppression/resume, shadow/pixel ratio, three controls, explicit recommendation application, manual override and remembered preferences.
- Original 0.93 reproduced rendering behind a scene film. Its pan/Shift-selection/right-rotation controls passed before changes. Candidate draw counter is0 while a scene film is held, resumes on closing it; same three controls pass afterward. No page errors.
- 39 original media files match the owner's bytes (17 films,22 tracks). Web no longer synchronously loads/parses the85,256,030-byte combined media catalogue; it requests individual files. Offline still embeds media; full original media fidelity retained.
- Python join roundtrip preserves game module, model data, animated people and media; Node join fixture covers the new layout. ZIP CRC passes.
- Independent focused review found measurement during a covered Kingdom overview; fixed with a regression observed RED→GREEN. Browser test also caught stale checkbox after manual High; immediate UI synchronization fixed it, RED→GREEN.

## Limits and publication
The headless browser uses software rendering: its FPS is not the owner's computer's FPS, and owner smoothness is not claimed verified. Browser inputs after the patch use real field handlers via PointerEvents; the baseline also passed with real mouse input. Earlier coordinate-only checks were inconclusive and are not counted as passes.

One PR97 CI observation: head c42c860, quick CANCELLED, verify IN_PROGRESS, live-smoke SUCCESS. In accordance with the owner's explicit no-push-while-CI-running rule, no game push, merge, or Sand Labs publication was attempted. Public remains hub4.49/game0.92. A local0.94 ZIP is ready for owner testing. No user confirmation was requested just to continue implementation.

## Repeat
- `node --test --test-isolation=none tests/performance-v094.test.cjs tests/join-web-v094.test.cjs tests/pipeline.test.cjs`
- `python tests/split_media_v094_test.py`
- Serve `web/` on localhost and run `python docs/tests-headless/t_v94.py http://localhost:8767/index.html`.
- `python docs/tests-headless/t_v94_settings.py` (small intercepted local UI fixture; no asset/network load).
- Build: `python scripts/build-v094.py /path/to/owner-0.93/index.html /path/to/standalone/index.html web`.
- Offline recovery from committed web: `python scripts/join-web.py web index.html` or `node scripts/ensure-index.cjs` when root index is absent.

See v094-performance.json for hashes and structured evidence. The generated root index.html is ignored and must never be pushed.

## Delivery fallback
Owner screenshots show the100MB ZIP artifact download itself failing; the earlier Save as menu guidance was incorrect for this client. No configured HTTP/SSH portal exists. A149KB standalone updater at `/workspace/deliverables/update-shattered-crowns-0.94.html` reads the owner's local0.93 index.html and downloads a new0.94 HTML without uploading or modifying the original. Playwright verified that its downloaded148,558,978-byte output exactly matches the tested0.94 standalone SHA-256. Client delivery of the smaller helper still needs owner confirmation.
