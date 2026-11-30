# v0.71 — Screen & graphics (candidate)
Changes (each checkable in about 30 seconds):
1. Short screens (height 760 px or less): the top HUD and bottom bar are 20% smaller. At 1366×607 the map area grows from 70% to 77% of the window.
2. Menu → Screen & graphics → "Hide menus" (or press H) hides both bars; map area 100%. A "Show menus" button appears top right. Choice is remembered (localStorage key shattered-crowns-display-v1).
3. Menu → Screen & graphics → Graphics: Auto / High / Low. Low turns off the ambient layers (daylight, atmosphere, birds, life) and skips automatic films; films still play from Menu → Films & new music. Auto measures about 3 seconds of frame rate after start and switches to Low below 30 fps.
4. Instant "Loading the game…" screen while the 71 MB page downloads (class sc71Loading, removed when loading ends).
No economy, save-format or schema change. Tests: tests/v071-layout-browser.py (needs a server on :8766), tests/kingdom.test.cjs unchanged and passing.
Known limit: the page is one 71 MB file (62 MB embedded media). A real fix is splitting media into files loaded on demand — proposed for v0.72, not done here.
