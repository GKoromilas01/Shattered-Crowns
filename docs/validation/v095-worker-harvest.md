# v0.95 worker/harvest candidate — 4 December2026

Owner approved integration, asynchronous farm animations and GitHub upload after checks.0.94 performance was owner-tested and approved. No paid generation by this agent.

## Behavior
- One of three stable RTS worker appearances uses the colored Woodland model. Existing woman and male retained; changing a job changes animation/tool, not identity.
- Existing farm economic staff determines 0–3 visual actors on typed wheat/corn farms. These are representations of existing jobs; no population, output, orders or save fields added.
- Three motion variants represent sickle cutting, low gathering and bundle handling; deterministic different phase and .92–1.08 speed per actor.
- City pause freezes animation; closing/unstaffing/removing a farm clears corresponding actors/mixers. Display still respects0.94 film/hidden/start rendering gates.
- New worker reuses rotation-only original idle/chop/mine/carry/hammer clips, preventing centimetre/metre translation mismatch. Model has66 joints,4,480 triangles and original color. Root X/Z motion is removed to avoid skating.
- Hunting uses existing running/bow clips visually. Existing damage/range rules remain; no retreat AI or new combat system.

## Validation
- Baseline0.94 real-city browser controls/film test passed before product edits.
- Python asset tests2: geometry retained, required clips/joints/tracks valid, horizontal Hips stationary, borrowed clips rotations only.
- Animation policy Node checks: job choice, immutable gameplay input, deterministic independent timing, farm staff cap/type/pause/death rules.
- Build snapshot guard test and3media split tests passed. Performance controller regression suite passed.
- Real Chromium/SwiftShader city test: original/new/female models,66 joints;3actors for3staff;3different motions/phases/rates; workforce close/reopen cleanup; city pause; left-drag pan, Shift selection, right-drag rotation; real film paused after decode draws0mapframes then resumes; no page errors.
- Focused review found cumulative spine bend during pause. Fixed by restoring the base quaternion before mixer update and applying an absolute per-frame overlay; regression checks both mixer time and actual spine quaternion.
- Local HTML updater output SHA checked against Python-built standalone, preserving all embedded media. Managed Chromium blocks file URLs, so test serves exact updater HTML on localhost; owner uses downloaded HTML locally as with0.94.

## Delivery / limits
`python scripts/build-v095.py OWNER_FULL_094.html OUTPUT_095.html web` reproduces tested web/standalone. `python scripts/build-worker-updater.py` creates the small helper at /workspace/deliverables/update-shattered-crowns-0.95.html. User downloads HTML then opens locally and chooses complete0.94HTML. Rawbinaryartifact Save as is unreliable in their client.

0.95 remains an unmerged review candidate. Owner/Claude decide release/merge. No automatic public deployment. Existing horse model and unused3Dship assets audited separately; no asset regeneration needed now.

Final local result: 13 Node policy/performance checks,22 release pipeline checks,2 asset tests,1 build guard test,3 media tests and the real-city browser test passed. The paused spine quaternion remains identical across frames. Updater output SHA256:0019b5ab5ba303ce4fbd3de366d782b55981a9e30c161c38f3c5b6cce9b5e113. Full GitHub CI is a separate pending gate after upload, not claimed green. Latest owner release e90eec1 integrated; all renderer additions from that release are retained verbatim.
