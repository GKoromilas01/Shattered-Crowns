# Local performance and uninterrupted films implementation plan

**Goal:** Keep existing graphics choices; add an optional 30/20 FPS lightweight mode and measured recommendations that the player explicitly applies.
**Architecture:** A small performance controller gates drawing, never simulation time. Full-screen story films suspend map drawing and background media conversion. Existing Settings hosts all controls; no permanent HUD panel.
**Tech stack:** Existing JavaScript, Three.js, Node tests and Python Playwright.
**Spec / approval:** Owner approved lightweight mode, optional recommendations and manual High/Low overrides in chat on 4 December 2026. Latest clarification: films stutter; gameplay afterward is relatively smooth. Prioritize films.

## Constraints
- Base on the uploaded 0.93, preserving its resource variety and effects.
- Preserve saves, left-drag pan, Shift-drag selection and right-drag rotation.
- No paid generation, automatic quality changes, merge, or push while game CI runs.
- Headless performance numbers are not predictions for the owner's GPU.

## Tasks
1. Establish baseline controls and film/background-render reproduction. Recover exact uploaded presentation and 3D source instead of embedding stale sources.
2. Test controller: 30/20 FPS cadence, no movie rendering, resume, persistent preferences, malformed/blocked storage, measurements exclude hidden/film/loading and intentional FPS cap. Implement controller and Settings controls; recommendation requires explicit apply and can be overridden.
3. Gate the main drawing call independently of simulation; disable shadows and lower render resolution only in lightweight mode. Stop eager conversion of every film. Preserve existing film playback/captions.
4. Build split web and standalone artifacts. Run controller, browser video/settings tests, controls before/after, relevant existing tests. Document evidence, update handoffs, push a new branch/PR without merging; publish via the authorized public process when checks permit.

## Review focus
Storage failures must not break startup; films paused/buffering must still suppress the map; leaving films must resume rendering; 20 FPS must not produce a false low recommendation; manual High must remain available after applying a recommendation.

## Execution ledger
- Existing isolated linked worktree reused on perf/v094-local-test-mode; original source worktrees untouched.
- Owner's proceed instruction authorizes execution without another approval round. Implement in this session to limit context/credit cost.
- Baseline control test launched against the exact untouched uploaded 0.93.

- Tasks1–3 complete: exact0.93 recovered; controller, Settings, draw gate and external web media implemented. Targeted Node/Python and browser checks passed.
- Review: overview/modal measurement reset corrected with RED→GREEN regression. Browser stale-checkbox issue corrected with immediate shared control refresh, RED→GREEN.
- Task4 local artifacts and handoff complete. Publication pending: single CI check returned verify IN_PROGRESS; owner's no-push rule prevents remote push/deployment. No merge performed.
- Source/gameplay/control preservation: the full viewport input and hunt blocks compare byte-identical to the owner0.93 source. All39 media exports compare SHA-256 equal to originals.
