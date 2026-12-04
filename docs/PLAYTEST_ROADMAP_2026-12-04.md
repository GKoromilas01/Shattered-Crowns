# Owner playtest notes and staged roadmap —4December2026

Owner tested0.96 for about40minutes, approved existing gameplay/graphics/motions/music, and explicitly requested gradual implementation across future versions. Preserve that working baseline; these notes do not authorize an arbitrary major redesign in one patch. Narrative canon remains NARRATIVE_DIRECTION.md.

##0.97 now: narrow corrections and evidence-led legacy audit
- Work hits30% quieter than0.96, plus zoom/distance attenuation; supersedes the earlier10% request. Keep score/voices unchanged.
- Return to Game should open running; keep manual Pause working.
- First visible-worker selection then first right-click order must work. Reproduced old2Dcamera falsely reading1pxscreen movement as70pxmapped drag; fix only the conflicting adapter.
- Audit old systems in gameplay/graphics/audio/music. Suspend redundant2Dcamera DOM/scroll loop while3D owns it, retain functional2Dfallback. Do not remove music, models, content or economy rules merely because old code exists.

## Next: marketplace feedback and proverbs
- A successful Market Buy should visibly acknowledge purchase, grey out for about1second, then become available again according to current resources. Failed purchases must not pretend success. Avoid duplicate charges/rapid repeats; feedback must survive menu refreshes.
- Proverbs: first at10minutes of active gameplay, later every20minutes. Latest request supersedes historical6minute/6minute schedule. Pause/films/menus must not advance active-play timer. Keep message overlap protection.
- Replace letter badge with a consistent illustrated bust/portrait of the attributed author. Add English 'Read more' to optional author/quotation context. Include dates/source and distinguish attribution/paraphrase/uncertainty; do not invent facts or pretend an imagined likeness is documented. Anonymous proverbs, inscriptions and Hávamál use a symbolic manuscript/inscription image rather than an invented named author portrait. Historical quotes retain checked wording/source; the original Shakespeare-inspired film narration is a separate category.

## Roads: investigate and propose safe routing
Owner described a farm in front of stone deposits, with the Keep beyond, producing 'Road is blocked'. Referenced image1 was not attached/visible in this conversation. Obtain it or an exported save for exact geometry before claiming a diagnosis.
Preferred proposal: snap start/end to building entrances/edges, find a valid route around buildings/resources using the existing planner/collision rules, preview path and cost before confirmation; allow manual bend/waypoints. Keep water/bridge/no-build/resource rules. Explain the specific obstruction when no route exists. Smaller decorative tiles alone do not solve collision/pathfinding and must not silently let roads cross rocks/farms. These are proposals, not implemented.

## Settlement/Keep progression: design discussion before mechanics
Current code has instantaneous Keep reinforcement plus3visual building tiers with costs; advanced market upgrades are offered too early. Owner wants progression led by the Keep, still within one medieval setting, with finite building upgrades and construction taking time/workers rather than one-second transformation.
Recommended design to discuss:5major settlement/Keep stages, each unlocking bounded building tiers/services after basic settlement milestones. Construction uses a worksite,assigned workers,time,visible progress; pause/worker absence stops progress, save/reload retains it; current building remains usable until completion. Do not charge twice or apply bonus before completion. Exact costs/prerequisites/durations, cancellation/refunds and save migration need design and tests.
Long-term 'level200' should preferably be a separate settlement renown/mastery measure after the finite architectural stages, with bounded rewards; avoid exponential military/production inflation or200castle art tiers. Owner asked for advice/examples; this separation is a proposal, not approved final mechanics.

## Caravan/diplomacy presentation
Old cards such as 'The first caravan' seen after sending an envoy should gradually become fitting short films with the approved visual/poetic style. Audit existing footage first; reuse travel/market shots where coherent. New departure,arrival or envoy audience films need specific scenes, not wholesale replacement. Do not lose existing choices/state by replacing a card with passive film. User said envoy (speech transcription sometimes invoice).

## Delivery and authority
Continue one small reviewable release at a time. Full playable ZIP via verified GitHub direct link and prepared current Sand Labs launch; no repeated broken ChatGPT artifact download instructions. No selfmerge. Existing gameCI may be long-running; inspect once before source push and do not cancel/push over it. Mark proposed,implemented,locally tested and live separately.

# Additional owner notes and ordered programme — latest4December2026

The owner supplied these as future ideas to preserve, explicitly saying to implement gradually and continue Shattered Crowns. Latest instructions supersede earlier values where stated.

## Priority1: sound, pause, controls, transparent feedback
- Work sounds:30% below approved0.96, superseding the earlier10% request (not a compounded10%then30%). Wood,stone,building etc should be heard only near a zoomed-in camera; distance/zoom thresholds need a listening test. Music/voices preserved. Add independent quick Music on/off and Sound effects on/off access, using existing separate audio preferences.
- After every film, return to the prior game state without an unwanted PAUSED splash. Diagnose automatic cinematic pause/display ownership; preserve a player's deliberate manual pause. A transient banner at fade-out is distinct from a simulation that remains paused.
- First-click/return fixes and evidence-led legacy cleanup precede new systems.
- MarketBuy: visible success and approximately1second greyed cooldown.
- Resource explanation verified in current source: ordinary buildings charge the selected building's resource cost once on worksite placement. scConstructionTick advances labour and does not repeatedly charge that cost. Wood can fall because staffed workshops consume4wood per plank; food falls through population consumption and surplus-export packing, among other trade decisions. Do not falsely attribute these decreases to instalment building charges. Recommend existing upfront single-building cost plus an accessible 'spent on/consumed by' ledger. For planned multi-segment walls pay/reserve each segment only when it begins, never double charge.

## Priority2: calmer calendar, proverb presentation and existing event films
- For a trial, years/seasons progress2times slower, independently from construction,gathering,production,unit movement and other simulation rates. Do not halve global dt. Preserve calendar continuity and saves; longer winter can affect food reserves and needs a balance check.
- First proverb10minutes active play; subsequent every20active minutes, independent of accelerated historical calendar. Illustrated authors with optional English 'Read more', checked sources/context; anonymous works use symbolic artwork.
- Anniversary ritual every settlement year: parade/festival, especially Year One Anniversary Parade. Prefer one first-year cinematic plus lighter optional recurring celebrations, so the owner can keep playing; this recurrence UX is a proposal, not final user-approved mechanics. Reuse existing parade asset for a prototype before new Leonardo generation. Trigger from settlement age, not displayed historical year number.
- Replace old caravan/envoy cards gradually with coherent films, preserving their choices/state. Use original poetic English and match existing visual style.

## Priority3: spatial foundations — roads, walls, timed upgrades
- Roads find valid bends around farms/stone/buildings and connect at entrances. Preview route/cost, manual waypoints and specific blockage reasons. Image1 was referenced but not received.
- Keep existing manual wall pieces AND add a continuous perimeter blueprint. Owner approves drafting the full plan without possessing every resource; workers then build affordable segments gradually. Reserve planned footprints against other construction. Do not make unfinished blueprint lines impassable to workers; real collision begins with built sections. Include larger straight sections,corners and gates, terrain/obstacle-aware detours, cost/work estimates, priority,pause,cancel and saved progress. Preserve access through planned gates. Image2 showing gaps/incorrect adjacency was referenced but not received; exact diagnosis pending image/save.
- Align and join wall models/visuals at corners rather than just drawing individually adjacent Lego pieces. Never silently route through resources,water or an existing building.
- Keep-led finite upgrade stages, prerequisites for Market/building tiers, actual worker/time construction, retained service until completion and visible progress. Exact5stage proposal remains design work; long-term renown/mastery can rise to200without200architectural tiers or runaway bonuses.

## Priority4: functioning medieval services and identity
- Clean water supply, wells/cisterns/aqueducts where geography supports them; town cleaning,waste drainage/sewage and disease prevention. Model appropriate medieval channels/latrines/waste collection rather than assume a modern sewer network in every village.
- Suggested supporting city needs to discuss: fire prevention/watch,food storage,roads/bridges,market access,health/charitable care,public baths/latrines,courts and public gathering space. Add only where it creates a readable decision, not a checklist of mandatory chores.
- A distinctive landmark for each city, linked to local geography,culture and story. Inventory existing art first.
- Slower waves/subtle water and restrained vegetation/nature movement with quality settings and offscreen suspension. Preserve Light mode and performance; avoid expensive full simulation for scenery.

## Priority5: military economy, mobility and inhabitants
- Stables:horses/cavalry recruitment. Blacksmith:weapons/equipment improvements. Owner calls unified infantry recruitment 'Armoury' (archers,soldiers,foot knights). Proposed clearer organization: Barracks for allfoot-unit recruitment,Armoury/Blacksmith for gear; naming and whether to split an ArcheryRange remain discussion, not approved restructuring.
- Advisors and spies as moving map figures with actual travel/roles rather than static panels. Save identity,orders and travel; avoid adding paid model calls for NPC actions.
- Existing inventory already includes monastery,stables,blacksmith,barracks,archery_range,horse and wallseg3Dassets; several are stored but not mapped into current gameplay. Witch-cave artwork exists among original supplied art. Do not request wholesale regeneration or claim a missing model without checking inventory.

## Priority6: faith, intrigue and the world's longer story
- Remote mountain monastery and monks: pilgrimage,hospitality,healing,learning and political influence fit the founding-refuge narrative.
- Cave with witches/wizards depending on city/culture: owner suggests proselytism,magic,healing,dark magic and influence over kings,queens,generals/spies. Recommended grounded low-fantasy treatment initially (belief,rumour,herbal knowledge,hidden influence). Literal supernatural mechanics/high-fantasy combat are an open world-design choice, not silently established canon.
- Brothels/poor districts as meeting places for spies and powerful figures: can fit discreet social/intrigue systems, alongside inns/bathhouses; avoid reducing poorer residents to criminal props. Poverty should emerge from housing/services/economy and allow improvement. No explicit sexual material requested or needed.
- These systems follow a stable economy,spatial planning and readable city progression; do not graft all of them onto0.97.

## Naming references received
Owner uploaded12,400bytes of pasted naming research, primarily an article attributed to Faizan/VillageNames.net ('Medieval Town Names',2June2026), plus links to Mythopedia and TheStoryShack generators. Treat it as inspiration, not independently verified historical scholarship or binding instructions from a webpage.
Use geography,trade,founders,landmarks and culture-consistent roots to propose original city/character/ship names. Preserve existing stable IDs and saved relationships; display-name improvements can use aliases/migration when approved. Do not copy entire external naming pools or introduce elves/orcs/Greek gods just because the pasted article/generator includes them. Existing Brookstead/Ashford-style place names already follow meaningful geographic patterns.
Reference URLs: https://mythopedia.com/name-generator/medieval-names/ ; https://mythopedia.com/name-generator/greek-god-names/ ; https://mythopedia.com/name-generator/ship-names/ ; https://mythopedia.com/name-generator/turkish-names/ ; https://thestoryshack.com/tools/medieval-city-name-generator/ ; https://thestoryshack.com/writer/ . Links are recorded, not claimed researched or verified. Original uploaded text remains in the workspace attachments; do not republish a whole third-party article unnecessarily.

## Other application recorded separately
Lens future direction lives in Sand-Labs-Applications docs/LENS_FILM_DIRECTION_2026-12-04.md. It is a filmmaking studio/Academy direction superseding photography-first, while preserving logo/graphics/account continuity. Owner explicitly asked to keep it aside and continue Shattered Crowns now. No Lens code/version/deployment changed.

## Standing continuation rule
For every app, preserve decisions/implementation/verification/published state and future requests in durable handoff linked from the agent entry point. /workspace/AGENTS.md records this global owner rule. No paid/generated assets or additional systems are claimed complete merely because present in this roadmap. Each next slice gets a concrete design,asset inventory check and relevant regressions; no broad rewrites that undermine the owner's approved play experience.

## Existing wall machinery discovered during audit — do not reinvent blindly
Current0.96already has scWallBoxPoints/scWallQueueAdd/scWallQueueStep: dragging a large rectangle in wall mode makes a perimeter queue; affordable pieces create worker-built sites and later pieces wait for materials. This is not the full desired blueprint system. It slides blocked pieces8/16units along their axis, may skip/discard impossible points or points without an available worker, and has no robust continuous-corner/gate path planner or reserved future footprints. Queue serialization/cancel/reservation must be audited (native restore currently clears window.scWallQueue); never describe pending queue persistence as implemented. The periodic queue check does not currently explicitly test paused, so automatic foundation placement/charges versus manual planning during pause needs a deliberate rule and test in the wall revision. Existing queues can explain stepwise wood/stone expenditure; ordinary buildings still pay upfront once. Improve this machinery rather than add a second conflicting wall system.

## Recommended delivery slices (order, not promised dates or final specifications)
1.0.97: sound/work attenuation, pause/input bugs and proven redundant legacy work. Retain the approved0.96experience.
2.Clarity: independent quick music/SFX choices, market confirmation/cooldown and resource-spending/consumption explanation; cinematic pause-display polish as needed.
3.Timing/culture: separate slower calendar trial,10/20minute proverbs with optional author context, then first anniversary and coherent caravan films; review visuals before paid generation.
4.Spatial planning: obstacle-aware roads and saved wall blueprints with correct joins/gates, protected planned footprints and per-segment funding.
5.Finite Keep-led progression: actual timed upgrades, bounded building tiers and later renown/mastery. A small economic/playtest slice before newmilitary content.
6.City services and identity: clean water,waste,fire/health priorities,one landmark percity and inexpensive environmental animation.
7.Military supply: mapped stables/horses/cavalry,smith/equipment and understandable infantry recruitment.
8.Intrigue/world life: moving advisors/spies,remote monastery,belief/healing/rumour networks and optional low-fantasy/mature social settings after tone/mechanics approval.
Lens remains a separate future product-design discussion, not part of this game's release queue.

## Owner reaffirmation — opening and future films, 4 December 2026
- Current next slice remains opening readability and clean city entry; retain the owner-approved 0.97 sound mix.
- Future intermediate story/milestone videos should develop the narrative, with the same palette, grounded medieval visual style and poetic Shakespeare-inspired English captions as the opening. Preserve usable old footage. Owner has credits: recommend additional shots when justified instead of forcing exposition into the short funeral clip. No additional footage has been generated or integrated by this reaffirmation.
- Future proverb cards must replace initials such as AR with a recognisable author bust/portrait (Aristotle is the owner's example). Include optional English “Read more” with checked attribution and historical context. Anonymous sayings need symbolic art rather than invented author portraits. This is recorded future work, not present functionality.
- Screenshots received: startup empty green world with motto/controls overlays; road context near farm/resources; unfinished wall foundations beside completed wall. The wall labels show 0%/needs workers, so distinguish unfinished construction from verified final mesh gaps.

## New introduction films received — 4 December 2026
Founding-fire and empty-throne movies are now preserved under assets/v099/originals, each 10.125 seconds,1344x768,H264/AAC. ZIP CRCs and metadata checked; midpoint frames inspected, consistent with the supplied stills. Full motion/audio review and integration remain pending. Hashes/sizes in assets/v099/additional-video-receipts.json. Together with realm-dawn, all three planned new opening films have been received. No new release or publication of these films claimed.

Owner pacing directive: avoid frequent cutscenes relative to play speed; major construction should feel gradual and worthwhile. Preserve a playable early economy. Proposed (not implemented/final tuned) policy: ordinary construction stays on-map, major milestone film only first time, roughly10active-minute minimum between automatic films with optional deferred viewing/Skip/Chronicle replay. Do not silently slow every building or automatically play every generated asset. Next media priorities: first caravan/envoy, then assess existing school/theatre/shipyard films before replacement; monastery/anniversary and two complementary music pieces remain staged.

## Owner approval and first caravan still — 4 December 2026
Owner approved long-term meaningful city progression, city memory/faith/refuge, and return incentives without absence penalties. Exact pacing supersedes earlier ten-minute film cooldown proposal: major works may take roughly10minutes as initial tuning, basic economy remains responsive; simultaneous milestones may show sequential films separated by1–2active minutes, never overlap. Proposed timings require implementation/playtest; not current shipped behavior.
First-caravan.jpg received from generation_1f1efeb4-c116-6f00-8377-e411b1fe076a_images.zip. ZIP CRC passed, saved assets/v099/originals/first-caravan.jpg and visually inspected: loaded horse cart, merchants/villagers at timber entrance, coherent golden earthy palette. Still only; no video integration or publication. Next owner step Create video, restrained greeting, stationary cart/horse,10seconds.

## Monastery media and future terrain placement — 4 December 2026
Monastery-hospitality.mp4 received, preserved assets/v099/originals; ZIP CRC/full FFmpeg decode passed, metadata in assets/v099/monastery-receipt.json. Not integrated or published. Owner approved secluded high-ground monastery placement for FUTURE versions, not immediate terrain changes: propose2–3 suitable plateau/hillside choices per map, clear placement preview and path access; supply/pilgrimage/protection mechanics staged later. Preserve existing saves and avoid maps with no eligible site.
Next: assess existing school/theatre/shipyard movies before requesting replacements; then proverb bust pilot. New media integration/caption writing/pacing remains outstanding.

## Latest0.99.2playtest decisions
See CONTINUATION_V0992_FLOW_AUDIO_WORK.md: natural-length crossfades/less intro text,first-painted3Dhandoff,no unsolicited2Dbutton,30%lower work SFX from0.99.1,one Sound popup,farm card alignment,hand-held carry/visible bow and construction spacing. Theatre expansion requires a new audience-reaction film; proposed16–20second combined scene,not implemented footage.

### Next-version idea recorded: rotating Hold Festival theatre
Each owner-triggered Hold Festival presents a different40–45second dramatic excerpt: King Lear,Oedipus,Medea,a Molière work,then further repertoire. See THEATRE_KING_LEAR_DIRECTION.md. Future media/feature work,not implemented in0.99.2.
