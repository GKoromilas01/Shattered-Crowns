# 0.99.5 — Three beginnings (work in progress)

## Authoritative baseline: do not regress the owner's game
Owner played offline 0.99.4 from Sand-Labs-Public commit
`28638f8bb301fc51acf7970c292d4f7b62493a30` (confirmed by screenshot path).
Its index.html Git blob is `21243bb1b3ce8b3278b86e978dde79c03945dfc6`,
68,765,342 bytes. Downloaded and hash-verified locally.
Source reference: Shattered-Crowns commit `28834ad99173338bf99da78ae8d44f2cd410e550`.
Do NOT rebuild from main (older 0.70), or assume release.json (stale 0.97)
identifies the delivered standalone. Hash-guarded additive builder:
`node scripts/build-v0995.cjs <verified-owner-0.99.4.html> index.html`.

## Owner-approved scope, 5 December 2026
- Supplied painted Leonardo world map, preserving its full framing.
- Three visible starting-village banners: one on each main habitable continent.
  No 128 dots, locked choices or future-region catalogues.
- Supported profiles: home/Aurelia, briar-3/Verdance, saffron-3/Emberreach.
  All five profiles, 16 kingdoms and 128 settlements remain intact.
  Brookstead and Stormhaven saves must still restore.
- Village card: actual profile population/resources, existing kingdom banner,
  ruler/history, optional details, explicit start/return action.
- Native city layout, 3D models, controls, roads, music, opening films,
  save codecs, economies and city IDs unchanged.
- Existing camp art is a decorative founding illustration, not a purported
  screenshot. New individual leader portraits and culture-specific architecture
  are future art, not claimed delivered.

## Cultural and multiplayer handoff (future, not implemented)
Keep the 16-kingdom/128-settlement data for gradual expansion. Five broad
cultural families are the design direction, not 16 independently engineered
games. Distinct architecture, clothes, instruments/music, names, customs,
history and individual kingdom heraldry/mottos; original fictional identities
with historical influences. Complete one family to a coherent standard first.
Future team multiplayer uses fixed balanced sides (2v2, 3v3, 4v4); civilisation
count is independent of team size. No multiplayer mechanics shipped here.

## Preservation and validation
Builder rejects any input except the exact owner artifact. Output differs only
by the version literal and one appended style/data/module bundle.
188 inline JavaScript blocks syntax-checked; two Node preservation tests passed.
Original artifact remains untouched. New map SHA256:
`8a87b00b1fd6e98d3da9fa765ef0b74c703d77fd1b0b1e4f4b39bfc1ad0cf97a`.

Local browser verification BLOCKED, not passed: pinned Playwright Chromium
download returned network 403/400; /usr/bin/chromium points to a missing binary.
Seven new real-browser cases plus entry regressions are authored, not executed.
Do not label ready or replace working 0.99.4 until desktop/mobile map, all three
starts, cancel/return/pause, hidden-origin saves and actual 3D are verified.
Historical atlas UI tests target the deliberately replaced presentation and need
review before a full-suite success claim. Separate candidate workflow performs
focused checks; it does not replace required release verification.

No merge or production deployment authorized.

## GitHub checkpoint and current continuation
Owner explicitly approved upload of the isolated testing branch. Remote branch:
`work/v0995-three-village-atlas`; initial remote commit
`72bc2e3b8ec87c0d651b83859a07d7d4a1839dde` (same tree as local `248b85d`).
Git CLI has no configured push credentials; use the configured GitHub connector
for authorized branch writes, never extract or ask for account passwords.

Initial run: https://github.com/GKoromilas01/Shattered-Crowns/actions/runs/47462587704
Chromium installation and hash-guarded build passed remotely. Browser suite was
still running when this checkpoint was written; do not infer success.
Follow-up separates preservation, new UI/3D and historical regression steps so
a failed new-UI check is not hidden behind long legacy timeouts. Ordinary new-UI
locator timeout reduced to 15 seconds; navigation and 3D readiness retain their
separate limits. No assertions removed.

Audited minor description fix: home init in pinned 0.99.4 actually has 220 food,
although its old profile says 100. New card displays 220; no simulation change.
Still to do: read final CI logs, fix confirmed failures, inspect desktop/mobile
screenshots, validate hidden-origin saves and 3D, then record exact tested head.
Only after that prepare an owner preview. Do not overwrite or release 0.99.4.

## Confirmed findings after CI run 2
5/7 new browser cases passed: desktop/mobile map and all three start/save-codec
checks. Screenshot review found a real new-UI bug: the old global header-hiding
rule also hid the new dialog header/Return button. Use a scoped div instead;
add explicit title/Return visibility and real pointer-click checks.

The Brookstead case was blocked by the original farm-choice popup, not a save
failure. The fixture now waits for boot completion and chooses its real Not now
button before measuring atlas cancellation and state preservation. No farm code
changed. Actual 3D had reached ready/enabled before hitting the hidden Return.

Initial historical tests also failed before reaching most assertions: their
shared fixture only set a localStorage 2D preference, but owner-played 0.99.4
uses the explicit ?view=2d mode instead. Updated test-only initialization adds
that query through same-origin history before game code runs. Native 3D case
opts out with view3d:true. No production renderer changes or removed assertions.
Remote screenshot evidence for run 2: artifact 15908451961; no page JS errors.
These corrections require a fresh exact-head CI run; not yet claimed passed.

## Corrected map checks
Run 47538080494 at game-code commit
`ec8fe22adc95b6c560154c7b36cfa1411987ac44` passed baseline preservation and
all seven new atlas/browser cases, including real pointer Return controls and
3D. Legacy regressions were still running at this checkpoint.
The focused workflow now sets SC_TEST_TRACES=0 to avoid repeatedly snapshotting
the 69 MB embedded-media DOM. All assertions, browser errors and screenshots
remain; the shared helper defaults to full tracing for other workflows. This is
test-diagnostics-only, not a production change or a removed acceptance gate.
