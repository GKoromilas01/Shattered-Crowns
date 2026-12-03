# Atlas handoff — Sand Labs and all 12 apps (written 2026-12-03, GMT+2 evening)

Audience: Atlas (ChatGPT / Codex), taking over from Claude. Everything below was checked against GitHub or a recorded test on 2026-12-03. Where something could NOT be verified it says so. No passwords, API keys, tokens or personal data are in this file; never add any. Do not merge or deploy because of this file.

## 0. How to work (read first)
- Owner: Ioannis Koromilas (Greek, writes Greek; direct; wants short answers in Greek). Credits for Claude are nearly out, so Atlas must be able to continue from files alone.
- Only ONE agent edits a working copy at a time. Agents exchange work through GitHub files and branches, never through each other's chats. Each agent needs its own authorized repository connection.
- Order of truth: (1) the live public site and GitHub `main` of Sand-Labs-Public, (2) open PRs, (3) these handoff files. The PRIVATE repo records were last updated on 2026-11-30 and are BEHIND the public site (see section 1).
- Standing owner rules (do not break): one Play/Open button per hub card with no version in the label; the 12 projects stay alphabetical; hub text in English, times written as GMT+2; no paid plans, no charging users; new experimental builds go to the owner as ZIP only (no public test buttons); no AI calls or credit-bearing calls from public visitors; no secrets in any repo; Chronoscope stays retired and X-squared stays removed; keep the simple project gallery.
- Tools the owner pays for: **Leonardo.ai** (images/artwork/animation; Private Mode must stay ON) and **Meshy.ai** (3D models, rigging, animation). The owner has credits in both and wants them used before month end. For the game: every version should include at least a small graphics upgrade; give the owner ONE complete copy-ready prompt block at a time; ask him to attach generated files from his PC; test a small pilot in the real engine before asking for many assets; ask him only if Meshy credits fall below 1,000. For the other Sand Labs apps the older rule still applies: explicit owner approval before each new media generation.
- Other audio/media tools the owner used: he downloaded sound effects from a free sound-effects website (the name was unclear in dictation; ask him for the source and the licence before shipping any of them) and records gameplay with a free online screen recorder, sending the videos to the agent. Use only original or properly cleared audio.
- Any anthem or song lyrics, in any language (Persian, Greek, English, ...) must be in a medieval-style form of that language, not the modern one.
- Game workflow rules: tell the owner what a version will contain and get his agreement BEFORE building; bundle graphics + gameplay in every version (never a tiny single-topic version); every change must be checkable by playing about 30 seconds; push each version to GitHub and write the hands-off doc every time without being asked; do not poll CI frequently (check once after about 1.5 hours).

## 1. Repositories, branches, heads, PRs (GitHub, checked 2026-12-03)
| Repository | Visibility | Default branch head | Open PRs |
|---|---|---|---|
| GKoromilas01/Sand-Labs-Public (live hub + apps, GitHub Pages) | public | `main` 38c9540 (automatic Pitch Lab data commits); last human commit c905119 "Pitch Lab: ClubElo fetch tries https..." (#90) | #67 `fix/crowns-map-space` 5656929 "Publish compact Shattered HUD and larger map viewport" (open, not merged) |
| GKoromilas01/sand-labs-applications (private source of truth for apps + handoffs) | private | `main` 334d2e6 (2026-11-30, #98) | #94 `fix/no-flash-2`, #86 `fix/crowns-map-space`, #70 `docs/daily-paper-sql-release` (all open; check before reusing) |
| GKoromilas01/Shattered-Crowns (game) | public | `main` 14df429 "Integrate reviewed Shattered Crowns v0.68-v0.70 (#94)" (2026-11-28) | #97 `release/v0.83.17-web` head a67a1d7 (v0.92.0 web build, the newest game state); #96 `work/v073-3d` 50a33d8 (old); #95, #91, #90, #89, #88, #87, #86, #85, #30, #29, #26, #24, #23 (older, mostly historical) |
| GKoromilas01/coinintel-beta (Coin Intel) | private | `main` 817decc "Keep Coin Intel left navigation visible..." (#15) | #12 `fix/no-start-flash-2` bceacd6 |

IMPORTANT drift: private `projects.json` still says hub 4.39 / Shattered Crowns 0.70.0 / Pitch Lab 0.14.2, while the PUBLIC `projects.json` says **hub 4.48**, Shattered Crowns **0.83.18**, Pitch Lab **0.14.3**. Reconcile the private records from the public repo before relying on them (the generated `docs/handoff/INDEX.md` comes from `python3 scripts/make-handoff-index.py`).

## 2. The 12 apps: status and live links
Live base: https://gkoromilas01.github.io/Sand-Labs-Public/ . App pages: `apps/<slug>/index.html` (hub 4.48 appends `?v=<version>&account=1&focus=1`). Versions below are from the PUBLIC `projects.json` (hub 4.48, 2026-12-03).

| App (slug) | Live version | State | What changed in these days (verified from commit subjects / recorded notes) | Notes / next |
|---|---|---|---|---|
| Agora (`isegoria`) | 0.6 | Published | Headline browsing, reading list, local discussion drafts (4.14). Account header added in 4.38. | Shared public forum/polls NOT built (needs backend). |
| Bios (`bios`) | 0.7 | Published | 0.7 start screen with menu of choices and a Sign up button (4.35); hero artwork as first screen (4.43); hero art on signed-in menu and unified top-right Sign in/Sign up/My account/Sign out (a83b00e, 2026-12-01); flash-on-open fixes (4.40/4.41). | No connected AI. Private story saves depend on the account-saves migration (section 5). |
| Chess (`chess`) | 0.2.1 | Published | 0.2.0 computer opponent with levels, lessons/replays, 3D-style view, optional music, guest profiles; 0.2.1 turn clarity. | Online accounts/matches: backend set up by owner per his report, but never verified with two real accounts. |
| Coin Intel (`coin`) | 10.83.5 | Published externally (Railway) | Own repo; PR #6 merged (collector artwork); #13/#15 startup gating and left navigation. | Live URL https://coinintel-beta-production.up.railway.app/ — direct live UI was not observed by Claude. PR #12 open. |
| Go (`go`) | 0.2.1 | Published | Same board-games package as Chess; distinct local music in 0.2.1. | Same online caveat as Chess. |
| IT Consultant (`softone-advisor`) | 0.5 | Published | Nine categories (4.9); yellow notice removed (7a30244). | Keyword/library guidance, not a connected AI or real ERP. |
| Lens (`lens`) | 0.2 | Published | Local photo studio, collections, challenges, digital book. | Public galleries, other-user comments, voting are NOT built (need secure shared backend). |
| Ninth Door (`ninth-door`) | 0.1.1 | Published | Owner Leonardo artwork (4.21). | Scenario still undecided; do not invent a plot. |
| Pavlos O Ellinaras (`pavlos`) | 0.4 | Published | Festival story (4.16); no-flash fix (4.41). | Keep save key `pavlos-adventure-v1`, original audio only, no YouTube radio. |
| Pitch Lab (`pitchlab`) | 0.14.3 | Published | 0.14 daily ledger + history database; 0.14.3 recovers 2026-11-29 matches and never shows less history than the published ledger; 4.48 Sources text; ClubElo added as second automatic forecast source (4.48b, bddabd5) and its fetch fixed (c905119). Daily cap is 10 matches (owner decision), selection from 07:00 GMT+2. Paper ticket idea: 10 EUR per day, no real bets. | See flag below about the schedule. |
| Shattered Crowns (`shattered-crowns`) | live 0.83.18; newest 0.92.0 | 0.83.18 published; 0.84.0-0.92.0 implemented but NOT published to the hub | 4.44 first real-3D version (0.73), 4.45 0.73.1, 4.46 0.83.17 web build, 4.47 0.83.18 (animal legs, smoother deer). Then (this Claude session) 0.84 to 0.92: bridge/hunting fixes, farm types and pop-up, left-drag pans map + Shift-drag box select, Full screen button, autosave fix, sounds -15%, proverbs every 6 min, farm fences and seasons (0.91), smaller fields/pens, no-build zones, crop choice before building, smaller houses, event card fixes (0.92). Exact detail per version: `docs/V074_HANDOFF.md` and `docs/CODEX_HANDOFF.md` on branch `release/v0.83.17-web`. | ZIPs of every version were delivered to the owner only. Publishing 0.92.0 needs the owner's go-ahead (he previously said everything built for Sand Labs apps should also be published there). |
| Zoetica (`zoetica`) | 0.9 | Published | Adaptation paths (4.15). | Do not change the 0.30 evolution pace or generate media without direction. |

**(Resolved, see the late-evening update) Flag, Pitch Lab schedule:** older private notes say "no scheduled refresh / workflow_dispatch only". The CURRENT public workflow `.github/workflows/pitchlab-provider.yml` has cron triggers (`17 * * * *`, `47 * * * *`, `5 5-10 * * *`) and has been running (runs on 2026-12-03 at about 16:45, 17:32, 18:09 UTC, all successful). Ask the owner which is intended before changing it either way. No AI calls, no real bets.

### Hub releases (public repo, non-bot, newest first; hub version in the subject)
| Commit | Date | Subject |
|---|---|---|
| c905119 | 2026-12-03 | Pitch Lab: ClubElo fetch tries https and logs the real network error (#90) |
| bddabd5 | 2026-12-03 | Pitch Lab: add ClubElo as second automatic forecast source (Sand Labs 4.48b) (#89) |
| 7aeb291 | 2026-12-03 | Pitch Lab: accurate Sources intro text (Sand Labs 4.48) (#88) |
| 819d510 | 2026-12-03 | Pitch Lab 0.14.3: recover 2026-11-29 matches, never show less history than the published ledger, add market-favourite so |
| cfa892c | 2026-12-03 | Sand Labs 4.47: Shattered Crowns 0.83.18 (animal legs, smoother deer) (#86) |
| 31fcb8e | 2026-12-03 | Sand Labs 4.46: Shattered Crowns 0.83.17 web build (split data files); remove superseded game previews (#85) |
| be2f561 | 2026-12-02 | Pitch Lab: keep the daily cap at 10 matches (owner decision); selection still starts from 07:00 GMT+2 (#84) |
| 919fee3 | 2026-12-02 | Pitch Lab: pick the day's matches from 07:00 GMT+2 (cap 50, more cron triggers) instead of 12:00 with cap 10 (#83) |
| a83b00e | 2026-12-01 | Bios: use the shared top-right Sign in / Sign up / My account / Sign out buttons like the other apps (#82) |
| 7a30244 | 2026-12-01 | Bios hero art on the signed-in menu; remove IT Consultant yellow notice (#81) |
| 4671a7e | 2026-11-30 | Sand Labs 4.45: Shattered Crowns 0.73.1 (3D keep/longhouse/market, caption unity, music resume) (#80) |
| 214948f | 2026-11-30 | Sand Labs 4.44: Shattered Crowns 0.73 first real-3D version (#79) |
| c26cb90 | 2026-11-30 | Sand Labs 4.43: Bios hero first screen (#78) |
| 1f49ace | 2026-11-30 | Sand Labs 4.42: Pitch Lab faster first screen (#77) |
| 75d5f1d | 2026-11-30 | Restore hub index.html and projects.json (emptied by a faulty 4.41 script); version 4.41 (#76) |
| bdbeef9 | 2026-11-30 | Sand Labs 4.41: no start-screen flash in Bios and Pavlos (#75) |
| 24a3002 | 2026-11-30 | Sand Labs 4.40: remove header/landing flash on open (#74) |
| 3203df8 | 2026-11-30 | Sand Labs 4.39: consistent account dialog, Pitch Lab 0.14.2 |
| c2764ef | 2026-11-30 | Sand Labs 4.38: visible account buttons and Remember me on every app |
| ea8230d | 2026-11-30 | Sand Labs 4.37: Pitch Lab 0.14.1 no header flash from hub |
| 16b20b1 | 2026-11-30 | Pitch Lab: ship final daily script with 12:00 GMT+2 selection phase |
| d685e81 | 2026-11-30 | Sand Labs 4.35: Bios 0.7 start screen and menu |
| e8c2757 | 2026-11-30 | Refresh Pitch Lab provider observations |
| fb4fbc2 | 2026-11-29 | Refresh Pitch Lab provider observations |
| 78c5572 | 2026-11-29 | Refresh Pitch Lab provider observations |
| 69e089e | 2026-11-29 | Publish focused apps Bios simplicity and Shattered presentation fixes |
| 6f001a3 | 2026-11-29 | Refresh Pitch Lab provider observations |
| 7f2ad1f | 2026-11-29 | Publish explicit Bios keep/discard and reliable account resume |
| b462cfb | 2026-11-28 | Publish shared Continue with Google entry |
| 59f6d84 | 2026-11-28 | Publish private account saves and remembered sign-in |
| 2dd43f1 | 2026-11-28 | Enable final owner-approved hourly provider collection without AI |
| c7099e3 | 2026-11-28 | Refresh Pitch Lab provider observations |
| 7edbe8d | 2026-11-28 | Honor latest owner instruction: disable recurring provider collection |
| a04a262 | 2026-11-28 | Activate owner-approved hourly provider snapshot collection |
| f77eb19 | 2026-11-28 | Prepare provider relay with a reviewed initial snapshot and inactive automation proposal |
| 25add77 | 2026-11-28 | Publish Pitch history preservation and source diagnostics |
| ba451e2 | 2026-11-28 | Include explicit server grants in Pitch database setup |
| ef60f79 | 2026-11-28 | Finish account placement and use the configured Pages build |
| ecdedd1 | 2026-11-28 | Publish clear shared accounts and Pitch Lab refresh repair |
| 6aca5bc | 2026-11-28 | Show only one latest-version launch per application (#55) |
| cf253c8 | 2026-11-28 | Publish owner media0.70 playtest and direct game ZIP download (#54) |
| 999bce2 | 2026-11-28 | Add Shattered Crowns0.69 playtest to Sand Labs4.28 (#53) |
| dacb8ff | 2026-11-28 | Publish daily numbered paper trials and SQL setup on Sand Labs4.27 (#52) |
| cab187d | 2026-11-28 | Publish28Nov Pitch Lab EUR10 paper experiment and verified prior finals (#51) |
| 84e4845 | 2026-11-28 | Publish Chess and Go computer opponents and configured online client on Sand Labs4.26 (#50) |
| ac21f4d | 2026-11-28 | Provide browser copy-button setup guide for board-game owner (#49) |
| 231f8e3 | 2026-11-28 | Restore simple twelve-project Sand Labs gallery (#48) |
| 0513e43 | 2026-11-28 | Offer First Winter browser playtest directly on Sand Labs (#47) |
| 0f6af2b | 2026-11-28 | Link First Winter candidate review from Shattered Crowns card (#46) |
| 1818321 | 2026-11-28 | Use owner artwork for Chess Go and Ninth Door on Sand Labs 4.21 (#45) |
| e258f0b | 2026-11-28 | Publish three new games and alphabetical Sand Labs 4.20 (#44) |
| f70f3d8 | 2026-11-28 | Publish Sand Labs 4.19 Lens card artwork fix (#43) |
| 9692df5 | 2026-11-28 | Publish new Lens 0.2 app and Sand Labs 4.18 (#42) |
| 6dd3bc4 | 2026-11-28 | Remove Chronoscope hosted app and publish Sand Labs 4.17 (#41) |
| 7c8ac7c | 2026-11-28 | Publish Pavlos 0.4 and Sand Labs 4.16 (#40) |
| eb1cbbc | 2026-11-28 | Publish Zoetica 0.9 and Sand Labs 4.15 (#39) |
| e992698 | 2026-11-28 | Publish Bios Agora 0.6 and Sand Labs 4.14 (#38) |
| 0bbf483 | 2026-11-28 | Publish Pavlos 0.3.6 with original music only (#37) |
| f1fb512 | 2026-11-28 | Publish Pitch Lab 0.12.0 and Sand Labs 4.12 (#36) |
| 2986c13 | 2026-11-28 | Publish Pavlos 0.3.5 with visible initial subtitles (#35) |
| 6fe1767 | 2026-11-28 | Publish Pavlos café radio and updated Sand Labs launch link |
| 545ab97 | 2026-11-27 | Publish game UI, match statistics and nested IT navigation in Sand Labs 4.9 |
| def2613 | 2026-11-27 | Point public AI instructions to current app versions |
| 547cf0e | 2026-11-27 | Publish Bios and Agora 0.5 on Sand Labs 4.8 |
| a01693e | 2026-11-27 | Show supplied Crowns settlement artwork on Sand Labs |

(Live Pages deploys for 38c9540 and earlier were `success` on 2026-12-03. A bot commits "Pitch Lab daily run" data files; ignore them when reading history.)

## UPDATE 2026-12-03 late evening — owner decisions and what was done (supersedes earlier lines in this file)
- **Shattered Crowns 0.92.0 is now PUBLISHED**: Sand-Labs-Public PR #91 squash-merged as bd78abf ("Sand Labs 4.49"); Pages deploy for bd78abf finished `success`. Hub pageVersion 4.49; `previews/shattered-crowns-0.83/` (folder name kept on purpose) is a straight copy of the game repo web build, branch `release/v0.83.17-web` commit 82a4640; iframe `apps/shattered-crowns/index.html?...?v=0.92.0`. Live bytes were NOT fetched from this workspace (the sandbox cannot reach the live site); confirm in a browser.
- **Pitch Lab schedule decided by the owner: ONE run per day at 03:00 Greek time.** Workflow `.github/workflows/pitchlab-provider.yml` now has only `cron: '0 1 * * *'` (01:00 UTC = 03:00 GMT+2 in winter; GitHub cron is UTC-only so it runs at 04:00 local in Greek summer time) plus manual dispatch. `scripts/pitchlab-daily.cjs` selects the day's matches at the first run after 03:00 Athens time (was 07:00); hub/app texts say 03:00 GMT+2. Risk to tell the owner: GitHub sometimes skips scheduled runs, and a dated entry can only be created before kickoff, so a skipped run can lose that day; start the workflow manually (Actions tab, Run workflow) if needed. This replaces the hourly schedule flagged above.
- **Account-saves SQL migration:** the owner says he ran everything Claude asked. NOT verifiable from this workspace (Supabase is unreachable here). Verification query for the owner (Supabase SQL editor, read-only): `select to_regclass('public.sand_app_saves') as table_ok, (select count(*) from pg_proc where proname='sand_app_save') as rpc_count, (select count(*) from storage.buckets where id='sand-account-files') as bucket_count;` Expected: `sand_app_saves`, 1, 1. Then sign in on two devices and check a Bios draft appears on both.
- **Chess/Go two-real-accounts online test: postponed** by the owner (do it later). **Pig GLB (Meshy): postponed** (owner has not tested it; look at it with Codex/Atlas or later with Claude).
- **Sound effects source:** https://opengameart.org/content/100-cc0-metal-and-wood-sfx — title "100 CC0 metal and wood SFX", author rubberduck, license CC0 (public domain), verified on the page 2026-12-03. Keep this attribution note in the asset inventory even though CC0 does not require it.
- **Google login and Supabase redirect URLs:** still need the owner's steps in `docs/google-signin-setup.md`; a plain-language Greek walkthrough was given in chat (see below). Not verified as done.
- **Owner idea (not built):** several different rock and gold-ore models (size/texture/structure, like the different trees) plus a mining animation/effects when a worker digs.
- Owner works with Claude and Atlas in parallel and does not know when Claude's credits end: if Claude stops mid-task, Atlas must read the newest commits/branches (`release/v0.83.17-web` in the game repo, Sand-Labs-Public `main`) and the files above, not the chat.

### How Atlas synchronises the private records (do this first, about 30 minutes, no new features)
1. Clone `GKoromilas01/Sand-Labs-Public` main and `GKoromilas01/sand-labs-applications` main. Public is the truth for what is live; private is the source/handoff archive that fell behind (private says hub 4.39, public says 4.49 now).
2. Compare `projects.json` of both. Copy versions and `pageVersion` from public into private `projects.json` and the embedded `<script id="project-data">` in private `index.html`, then run `python3 scripts/sync-projects.py` and `python3 scripts/make-handoff-index.py`.
3. Compare the app folders `apps/<slug>/` between the repos (public contains only the allowlisted client files; private contains sources and tests). For each app whose public files are newer (Bios 0.7 first screen and account buttons, Pitch Lab 0.14.3 and `scripts/pitchlab-*.cjs`, `apps/shared/*`, `apps/shattered-crowns/`), port the newer public files into the private repo in one reviewed PR; do not delete private-only files (`private-assets/`, `docs/private/`, tests).
4. Add one block to private `CHANGELOG.md`, `HANDOFF.md` and `docs/CONTINUE-HERE.md` listing hub 4.40 to 4.49 from the table in section 2 (commit subjects are the evidence) and Shattered Crowns 0.84 to 0.92.
5. Check private open PRs #94, #86, #70 and public #67: close or merge only with the owner's decision.
6. Verify, do not assume: open the live hub, check each of the 12 cards launches and the Pitch Lab workflow ran at about 01:00 UTC.
7. Write one new top-of-file entry in this file saying the sync is done, with the commit hashes.

## 3. Live links (verify with a browser before claiming)
- Hub: https://gkoromilas01.github.io/Sand-Labs-Public/?v=4.48
- Apps: `.../apps/<slug>/index.html?v=<version>` (slugs in section 2).
- Shattered Crowns live version 0.83.18 is served from the hub; the newest game build is NOT live (see section 2).

## 4. What was really tested (and what was not)
Shattered Crowns 0.84-0.92 (this Claude session), headless Chromium with Playwright, software GL, about 1 frame per second:
- Passed: hunting and carrying meat, river bridge, box select (Shift-drag) and map pan (left-drag), Full screen button hidden during loading, farm type pop-up, wheat field + fence screenshots, 0.92 no-build zones (`scFarmZoneHit`, `canPlace`), click-through to farm, pre-build crop modal text, animal pen ring zone, no page errors.
- NOT verified: production over time (timers barely advance headless), selling trade goods at a Market in real play, sheep wandering over time, seasonal output multipliers and messages over time, end-to-end placement of a farm through the pre-build flow, event-card pause in real play, sound level audition, scarecrow visibility at default zoom. The test scripts (`t_*.py`, `run.sh`) were only in the Claude machine's /tmp; copies are committed under `docs/tests-headless/` on branch `release/v0.83.17-web` of the game repo (see section 7).
- Known problem, not reproduced: a deer can get cornered at a river bend (owner said to leave it).
- Known recent owner report (0.91): "Fever in the Lanes" event card disappeared immediately and its top-bar pill pushed buttons into a scrollbar. 0.92 pauses the countdown while the card is open (45 s default), shortens the pill. Not yet confirmed by the owner in real play. Reproduce: wait for an event pill in the top bar, press it, read it.
Other apps: see each app's `CLAUDE.md` / `docs/projects/<id>.md` for recorded tests (for example 28 Node tests plus mocked-Supabase Chromium flows for account saves; Pitch Lab model tests). Those are mocked or local; they do NOT prove live Supabase behavior.

## 5. Supabase, SQL, functions, Google login, personal saves
Project URL (public config): https://ybixywvtgnwbyadkejbj.supabase.co . The publishable key lives in `apps/shared/online-config.js` (public client config, not a secret). Never ask for or store the service_role key or database password.
| Item | What is recorded | Verified live? |
|---|---|---|
| Chess/Go board-games SQL + Edge Function `bright-processor` | Owner reported SQL succeeded, function deployed, legacy JWT verification off, origin secret saved (28 Nov). Client calls `bright-processor` for all mutations; do not rename or add a second function. | Owner statement only; two-user online play never tested. |
| Auth redirects (Site URL, Chess/Go redirect paths) | Owner step listed in docs; status unknown. | No |
| Pitch Lab shared SQL (`pitchlab-data`, service-role grants repaired) | Owner confirmed a real successful save (28 Nov screenshot). Provider relay deployed per owner. | Owner statement; workspace cannot reach Supabase directly. |
| Account saves (`backend/account-saves/schema.sql`: table, compare-and-swap RPC, private asset bucket) | Built and tested only with mocked Supabase. Owner must run the migration in the Supabase SQL editor (copy from `account-setup.html`), then verify with two real accounts and a second device. | **Unknown whether the owner ran it. Ask.** |
| Google login | Button hides/explains when provider disabled. Needs owner setup per `docs/google-signin-setup.md` (Google OAuth client, Supabase provider, redirect URLs). | No evidence it is configured. |
| Email confirmation delivery | Code handles callbacks; production delivery never verified. | No |
| Personal data | Saves are private per account; guest play stays separate and optional in games. Coin Intel has its own separate account backend (not Sand Labs SSO). | n/a |

## 6. Agreements to keep
Game (Shattered Crowns): left-drag on ground ALWAYS pans the map; Shift-drag draws the selection box; right-drag rotates/tilts; wheel zooms; double-click selects all of a type; a fix to one control must never break another (owner is very frustrated by control regressions); Full screen is a visible button the owner presses (never forced; Esc exits); loading screen shows only "game is loading" and a progress bar; graphics default High and are never lowered automatically; building information lives in each building's own panel, essentials only; farm choice is made before building; no building inside fields/pens; sounds were lowered 15% in 0.90; proverbs every 6 minutes with a badge; new art must be clearly better than existing art, original and commercially usable; keep `docs/ASSET_INVENTORY.md` current (rigged animated characters, ~55 models, music tracks) and never claim assets are missing without reading it; only add ideas that are genuinely valuable and keep the game balanced and casual-friendly.
Planned/proposed (not built): icon art for the farm pop-up from the owner's Leonardo images (wheat first; then prompts for corn and sheep), seasonal event pop-ups, harvest animation, pig model (owner has a Meshy GLB), several different rock and gold-ore models plus mining dust/spark animation (owner idea 2026-12-03), real proverb portraits, more sound tuning, publication of 0.92.0 to Sand Labs.
Sand Labs: keep the simple 12-card gallery; protect old saves/keys (for example `pavlos-adventure-v1`); original audio; no automatic owner-credit AI use by visitors.

## 7. Local-only items (not on GitHub) and where they belong
- Game repo `work/v073-3d` local branch commits (v0.74-v0.92): the root `index.html` is about 148 MB and must NEVER be pushed. Its content is represented on GitHub by the split web build (`web/index.html` + `web/data/`) and sources (`src/`, `docs/`, `release.json`) on branch `release/v0.83.17-web` (PR #97, head a67a1d7).
- Headless test scripts and runner: committed to `docs/tests-headless/` on the same branch (copy from there to `/tmp`, run `run.sh script.py out.txt`; it serves the repo root on port 8766).
- ZIP builds `shattered-crowns-<ver>.zip` live only in the owner's Downloads (sent via chat); they equal the corresponding web build.
- Unrelated local dirty Pavlos/Zoetica files mentioned in older notes were not touched.

## Needs the owner
1. (Done) Publish Shattered Crowns 0.92.0: published as hub 4.49.
2. Confirm whether the account-saves SQL migration was run; run it if not (`account-setup.html`), then test two real accounts and a second device.
3. Google login setup (optional) and Supabase redirect URLs.
4. Test real two-player Chess/Go online.
5. Say whether Pitch Lab hourly GitHub collection is wanted.
6. Attach Leonardo images (wheat icon first) and the Meshy pig GLB when ready; give the name/licence of the sound-effects site used.

## Atlas continues from here
1. Read this file, then the app's `CLAUDE.md` and `docs/projects/<id>.md`; fetch GitHub, list open PRs, and compare private `projects.json` with the public one.
2. Update the private repo records (`projects.json`, `VERSIONS.json`, `CHANGELOG.md`, `HANDOFF.md`, `docs/CONTINUE-HERE.md`) to hub 4.48 from the public repo before any new work; run `python3 scripts/make-handoff-index.py`.
3. Game: clone the game repo branch `release/v0.83.17-web`, read `docs/V074_HANDOFF.md`, `docs/CODEX_HANDOFF.md`, `docs/OWNER_IDEAS_NEXT.md`, `docs/ASSET_INVENTORY.md`. The game logic is minified inside the large single-file build; the 3D layer lives in `src/v073/game3d.js` and `scripts/split-web.py` splits the build for GitHub. Do not break controls; run the headless tests before and after.
4. Next game version proposal to agree with the owner BEFORE building: farm modal icons (needs his Leonardo images), mining effects + rock/gold variants (Meshy pilot first), seasonal events, then publish to Sand Labs.
5. Check the 0.92.0 items marked NOT verified above with the owner in real play and fix regressions first.
6. Never merge PR #97 or any other without the owner's decision; never add secrets.
