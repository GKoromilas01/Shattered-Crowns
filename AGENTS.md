> **CURRENT: [0.99.7 six cultural homelands](docs/CONTINUATION_V0997_SIX_CULTURES.md), branch `feat/v0997-six-cultures-atlas`, draft PR #105.** Continue from exact accepted 0.99.6; one village per region, English historical names, visible reused emblems. All audio/story/media and five old save IDs preserved; sixth native Celtic start added. Read actual verification state. No merge/deploy. Older entries below are historical.

> **CURRENT: [0.99.6 work sound and dramatic opening](docs/CONTINUATION_V0996_WORK_SOUND_STORY.md), branch `fix/v0996-work-sound-story`.** Owner-approved narrow successor to complete 0.99.5: restore original work-event sounds and strengthen opening verse. Use `scripts/build-v0996.cjs` with exact 0.99.5; package all media with `scripts/package-v0996.cjs`. No merge/deploy. Read current evidence/limitations. Future six-region culture placement and limited southern terrain adjustment are recorded there, NOT implemented by the sound patch. Older entries below are historical.

> **Atlas predecessor: [0.99.5 / complete-media repair and SIX-continent target](docs/CONTINUATION_V0995_ATLAS.md), branch `work/v0995-three-village-atlas`, draft PR #103.** Future: six cultures/continents (Romans, Greeks, Celts, Vikings, Arabs, Chinese), one village each, differentiated art/emblem/music BY CONTINENT. Current map still has three starts, not six. Never rebuild from older main/release.json. No merge/deploy.

> Latest opening candidate: [0.99.4 continuation](docs/CONTINUATION_V0994_OPENING.md). New narrative edit;other staged features remain separate.

> Next-version scope and asset step: [5December plan](docs/NEXT_VERSION_SLICE_2026-12-05.md). Planned,not shipped;4–5new wisdom authors per version.

> Latest future opening edit: [reuse existing films and step-by-step deathbed bridge](docs/OPENING_REEDIT_NEXT.md). Not yet integrated;0.99.3remains current candidate.

> Latest: [0.99.3 ordered music-loop correction](docs/CONTINUATION_V0993_MUSIC_LOOP.md). Owner excludes Mystras;one unified21-track list.

> **Latest owner playtest work:** [0.99.2 flow/audio/work continuation](docs/CONTINUATION_V0992_FLOW_AUDIO_WORK.md). Local verification/publication status must be checked before release claims.

> **Latest correction:** [0.99.1 music/captions continuation](docs/CONTINUATION_V0991_MUSIC_CAPTIONS.md). Read actual verification/publication state before continuing.

> **Latest continuation:** [0.99 films and illustrated wisdom](docs/CONTINUATION_V099_FILMS_WISDOM.md). Local candidate; consult verification/delivery status before claiming publication.

> **Latest local continuation:** [0.98 opening checkpoint](docs/CONTINUATION_V098_OPENING.md). Work in progress; future films/proverb portraits are recorded, not shipped.

> **Latest owner playtest backlog:** [Staged roadmap](docs/PLAYTEST_ROADMAP_2026-12-04.md). Implement gradually; preserve the approved working game. Future proverb timing is10minutes first/20minutes later, superseding older6minute rules.

> **Current owner-approved story and subtitle direction (4 December2026):** Read [The Oath of the Homeless](docs/NARRATIVE_DIRECTION.md) before changing story, films or captions. Applies to every game video: emotionally rich original Shakespeare-inspired English, consistent existing visual style, maximum reuse of old clips, preserved approved music/motions. Includes succession crisis, village sheltering refugees, destruction, shared exile and founding oath. Distinguish approved direction from shipped code.

> **ASSETS: read [docs/ASSET_INVENTORY.md](docs/ASSET_INVENTORY.md) before claiming anything is missing.** It lists the 7 rigged animated characters (not yet wired), 55 models, textures, sprites, ~22 music tracks and videos.

# Working agreement for AI agents (Codex, ChatGPT, Claude)

Project: Shattered Crowns, a browser RTS and city builder by Sand Labs (owner: Giannis). It is sold commercially, so everything must be original and legally usable. Read `docs/HANDOFF.md`, `docs/ROADMAP_IDEAS.md`, `docs/ART_DIRECTION.md`, `docs/ASSET_LOG.md` and `RELEASE_NOTES.md` first.

## Roles
- **Claude**: owns releases, art/music/video integration, reviews and merges pull requests, and sets version priorities.
- **Codex**: engineering on its own branch: bug fixes with tests, performance, refactors, new systems. One topic per branch, one pull request per topic, never merge your own.
- **ChatGPT**: ideas, story and dialogue, balance numbers, naming, text. Output goes into a markdown file in `docs/` (for example `docs/IDEAS_<topic>.md`), not into code.

## Hard rules
1. Never push to `main`. Branch from `main`, open a PR, and let the owner and Claude merge it.
2. `index.html` is a single large generated file. Edit sources in `src/` and run `node scripts/embed-v026.cjs && node scripts/embed-v047.cjs && node scripts/embed-v026.cjs --check`. Do not hand-edit embedded art, music or video blocks (`sc47Art`, `sc47Media`).
3. Run the tests relevant to your change (`node --test tests/<name>.test.cjs`) and say which you ran. CI (quick, live-smoke, verify) must be green.
4. Do not release or deploy. The owner approves releases himself.
5. Art, music and video: do not add new art. The game's look is the painted Leonardo style (see `docs/ART_DIRECTION.md`). Any new asset must be logged in `docs/ASSET_LOG.md`.
6. Each version should bring a few visible changes that can each be checked in about 30 seconds. Ask the owner before starting a version. Add an idea only if it is genuinely valuable; the aim is an addictive, balanced game, not the most detailed one.
7. Building menus belong inside that building's own panel; keep the global UI light.
8. Write conclusions down. If you discussed a decision with the owner, put it in `docs/` so it is not lost.
