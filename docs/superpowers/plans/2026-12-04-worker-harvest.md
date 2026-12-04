# Worker and harvest integration implementation plan

> Execute inline in this existing isolated worktree. Owner explicitly approved proceeding; no further permission round. Preserve one agent editing at a time.

**Goal:** Integrate the owner-created colored low-poly worker and appropriate harvest variants, with independent worker animation phases and rates.
**Architecture:** Add a prepared worker GLB, pure animation selection helpers, and farm staff visualization tied to existing economy staffing. RTS commands, city economics/save schema, controls and 0.94 performance gates stay unchanged. One male appearance uses the new model; other appearances remain stable and all change animation by job.
**Tech stack:** Existing Three.js, glTF/Mixamo assets, Node tests, Python asset/build scripts and headless Chromium.
**Spec/authority:** Owner approved the new worker, three generated motions assessed by context, existing work clips reused, asynchronous timing, and implementation in chat. Running during hunting/retreat is an idea; no new retreat AI or ranged-hunting rules in this slice.

## Constraints / design decisions
- Build0.95 on approved0.94. No new menus, purchases, assets or AI generations.
- Preserve woman/original male appearances. Same unit keeps appearance across jobs.
- Existing farming staff is abstract economy data; display it as at most3 farm workers per crop farm. These represent existing jobs, do not add population or alter production. No stealing manually ordered RTS workers.
- Original six owner clips remain; add missing idle/chop/mine/carry/hammer rotations from existing worker. Preserve new skeleton and textures. Remove horizontal root travel; do not copy source translations in centimetres into the metre-scale new skeleton.
- Harvest_sickle=cut, harvest_cut=low gathering. Harvest_crop may be carrying/handling only after inspection, not mislabelled as cutting. Stable per-worker phase and rate variations; no random reset each frame.
- Scope is worker integration, not ships/horses. No merge. Observe CI once before push; no push while it runs.

## Review focus
Mixed skeleton scales; phase reset causing synchronization; manual unit commands/appearance being overwritten by staff rendering; old/paused/destroyed farms retaining worker clones/mixers; shipping an updater that silently drops0.94 changes or original media.

## Tasks
1. Baseline controls; validate new asset and clip motions; prepare combined GLB with tests on root motion, rotation-only sharing and original geometry/material retention.
2. Tests first for job clip choice, deterministic phase/rate/variants, caps and farm staffing. Implement helper and renderer integration, tools, per-worker phase/rate and bounded staff lifecycle. Farm actors pause with game.
3. Build from0.94 with prepared asset. Headless checks: old/new appearances, crop staff count, multiple phases/rates, pause/destroy/staff removal, mixed work animations, controls and films. Preserve saves/economics.
4. Update handoffs and deliver a small offline updater (the working download route), with byte-exact browser output validation. Focused code review, local commits, no self-merge. Publication only when existing owner rules permit.

## Ledger
- Starting cf81a48, clean. Branch feat/v095-worker-harvest. Existing asset originals preserved.
- Baseline headless0.94 control/film test started before source changes.
- Completed focused tests, independent review and actual city/film/controls integration; fixed cumulative spine-pose mutation and checked quaternion stability during pause.
- Local HTML updater verified byte-identical to built standalone. No deployment/self-merge. Owner additionally authorized GitHub upload after local checks.
