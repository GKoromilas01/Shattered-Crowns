#!/usr/bin/env python3
"""0.99.23: Armory (build menu, cost, placement, 2D+3D art, own panel that trains soldiers/archers). Keep trains only 3 free. argv: in out"""
import sys
s=open(sys.argv[1],encoding='utf8').read()
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,(s.count(old),old[:80]); s=s.replace(old,new)
rep("window.scGameVersion='0.99.22'","window.scGameVersion='0.99.23'")

# ---- build menu entries (quick dock + palette) ----
rep('<button data-action="school" title="90 wood, 60 gold, 30 stone">🎓 School</button>','<button data-action="school" title="90 wood, 60 gold, 30 stone">🎓 School</button><button data-action="armory" title="100 wood, 80 gold, 40 stone. Trains soldiers and archers">⚔ Armory</button>')
rep("['🎓','School','school'],","['🎓','School','school'],['⚔️','Armory','armory'],")
# ---- cost / time / radius / placement ----
rep("plaza:{stone:25,gold:35}};","plaza:{stone:25,gold:35},armory:{wood:100,gold:80,stone:40}};")
rep("school:60,chapel:60,clinic:60,tower:45","school:60,armory:60,chapel:60,clinic:60,tower:45")
rep("school:24,chapel:24","school:24,armory:26,chapel:24")
rep("'theater','school','chapel', 'workshop','shipyard'].includes(mode)","'theater','school','armory','chapel', 'workshop','shipyard'].includes(mode)")
rep("'theater','school','chapel','workshop','shipyard'].includes(mode)&&wallPointer","'theater','school','armory','chapel','workshop','shipyard'].includes(mode)&&wallPointer")
rep("'theater','school','chapel','workshop'].includes(mode)&&wallPointer","'theater','school','armory','chapel','workshop'].includes(mode)&&wallPointer")
rep("'bakery','theater','school','chapel','clinic','garden','plaza','tower'","'bakery','theater','school','armory','chapel','clinic','garden','plaza','tower'")
rep("school:[66,54]","school:[66,54],armory:[66,54]",2)
rep("school:66,chapel:62","school:66,armory:66,chapel:62",2)
# ---- 2D art ----
rep("'bakery','theater','school'].includes(b.type))continue;let x=b.x,y=b.y;","'bakery','theater','school','armory'].includes(b.type))continue;let x=b.x,y=b.y;")
rep("if(['garden','plaza','clinic','granary','bakery','theater','school'].includes(b.type)){","if(['garden','plaza','clinic','granary','bakery','theater','school','armory'].includes(b.type)){")
rep("}else if(b.type==='school'){\n  // Schoolhouse","""}else if(b.type==='armory'){
  // Armory: stone base, timber hall, dark slate roof, red shields by the door, spears and a pennant.
  ctx.fillStyle='#7d7a6e';ctx.fillRect(x-25,y-4,50,16);
  ctx.fillStyle='#a8895c';ctx.fillRect(x-23,y-15,46,11);
  ctx.fillStyle='#3d3226';ctx.fillRect(x-24,y-16,48,2);
  ctx.fillStyle='#4f4650';ctx.beginPath();ctx.moveTo(x-29,y-15);ctx.lineTo(x,y-31);ctx.lineTo(x+29,y-15);ctx.fill();
  ctx.fillStyle='#2d241b';ctx.fillRect(x-4,y-9,8,13);
  ctx.fillStyle='#b23a30';ctx.fillRect(x-20,y-12,8,10);ctx.fillRect(x+12,y-12,8,10);
  ctx.fillStyle='#d9a93c';ctx.fillRect(x-17,y-9,3,4);ctx.fillRect(x+15,y-9,3,4);
  ctx.strokeStyle='#8a603e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+27,y+9);ctx.lineTo(x+31,y-28);ctx.moveTo(x-27,y+9);ctx.lineTo(x-31,y-24);ctx.stroke();
  ctx.fillStyle='#b23a30';ctx.beginPath();ctx.moveTo(x+31,y-28);ctx.lineTo(x+40,y-25);ctx.lineTo(x+31,y-21);ctx.fill();
 }else if(b.type==='school'){
  // Schoolhouse""")
rep("}else if(b.type==='school'){if(!(window.sc47Paint","}else if(b.type==='armory'){armoryArt(g,b.x,b.y+8);health(g,b,s,b.y-38,Math.min(60,width));}else if(b.type==='school'){if(!(window.sc47Paint")
rep("function schoolArt(g,x,y){","function armoryArt(g,x,y){g.save();g.fillStyle='#7d7a6e';g.fillRect(x-25,y-4,50,16);g.fillStyle='#a8895c';g.fillRect(x-23,y-15,46,11);g.fillStyle='#3d3226';g.fillRect(x-24,y-16,48,2);g.fillStyle='#4f4650';g.beginPath();g.moveTo(x-29,y-15);g.lineTo(x,y-31);g.lineTo(x+29,y-15);g.fill();g.fillStyle='#2d241b';g.fillRect(x-4,y-9,8,13);g.fillStyle='#b23a30';g.fillRect(x-20,y-12,8,10);g.fillRect(x+12,y-12,8,10);g.fillStyle='#d9a93c';g.fillRect(x-17,y-9,3,4);g.fillRect(x+15,y-9,3,4);g.strokeStyle='#8a603e';g.lineWidth=2;g.beginPath();g.moveTo(x+27,y+9);g.lineTo(x+31,y-28);g.moveTo(x-27,y+9);g.lineTo(x-31,y-24);g.stroke();g.fillStyle='#b23a30';g.beginPath();g.moveTo(x+31,y-28);g.lineTo(x+40,y-25);g.lineTo(x+31,y-21);g.fill();g.restore();}\nfunction schoolArt(g,x,y){")
# ---- 3D model (inside the JSON-escaped game3d blob: single line, single quotes, no backslashes) ----
rep("BUILD.chapel = P =>","BUILD.armory = P => { P.add(MAT.stone, boxG(9, 3.2, 6.5), 0, 1.6, 0); P.add(MAT.wood, boxG(9.4, .4, 6.9), 0, 3.4, 0); P.add(MAT.plaster, boxG(8.6, 1.9, 6.1), 0, 4.55, 0); const r = 2.5; P.add(MAT.tile, roofG(9, 6.5, r, .55), 0, 5.5, 0); P.add(MAT.plaster, gableG(6.5, 9, r), 0, 5.5, 0); P.add(MAT.dark, boxG(1.6, 2.4, .14), 0, 1.2, 3.3); for (const sx of [-1, 1]) { P.add(MAT.red, boxG(1.3, 1.6, .16), sx * 2.9, 2.4, 3.3); P.add(MAT.gold, boxG(.34, .34, .16), sx * 2.9, 2.35, 3.34); P.add(MAT.wood, boxG(.1, 4.2, .1), sx * 4.9, 2.1, 3.6, 0, 1, 1, 1, 0, -sx * .18); P.add(MAT.stone, boxG(.22, .6, .12), sx * 5.4, 4.3, 3.6, 0, 1, 1, 1, 0, -sx * .18); } P.add(MAT.wood, boxG(.08, 3.4, .08), 4.1, 7.6, 0); P.add(MAT.red, boxG(1.3, .8, .04), 4.8, 8.7, 0); return { name: 'Armory', r: 5.5, flag: new Vector3(4.8, 8.7, 0) }; };\\nBUILD.chapel = P =>")
rep("loadingyard: 'granary', shipyard: 'dock' };","loadingyard: 'granary', shipyard: 'dock', armory: 'armory' };")
rep("school: 66, chapel: 62, workshop: 64, loadingyard: 64, shipyard: 92 };","school: 66, armory: 66, chapel: 62, workshop: 64, loadingyard: 64, shipyard: 92 };")
# ---- help text in the inspector ----
rep("school:'Schoolhouse: a resident adult","armory:'Armory: trains soldiers and archers. Every soldier and archer is trained here; the Keep no longer trains them. Advisors and spies come later.',school:'Schoolhouse: a resident adult")
# ---- Keep: 3 free soldiers/archers, then an Armory is required ----
rep("function spawn(type){let cost={worker:[50,0],soldier:[80,0],archer:[100,30]}[type];","window.scMilInfo=()=>({free:window.scFreeMil??3,armories:buildings.filter(b=>b.team===0&&b.type==='armory'&&alive(b)).length});function spawn(type){let cost={worker:[50,0],soldier:[80,0],archer:[100,30]}[type];")
rep("return msg('Not enough resources.');let keep=buildings.find(b=>b.team===0&&b.type==='keep');if(!alive(keep))return;gold-=cost[0];","return msg('Not enough resources.');if((type==='soldier'||type==='archer')&&!window.__armoryTrain){return msg(buildings.some(b=>b.team===0&&b.type==='armory'&&alive(b))?'Soldiers and archers are trained in the Armory. Click it.':'Soldiers and archers are trained in the Armory. Build one first.');}let keep=buildings.find(b=>b.team===0&&b.type==='keep');if(!alive(keep))return;gold-=cost[0];")
# new recruits appear at the Armory when one exists
rep("let k=buildings.find(b=>b.team===0&&b.type==='keep');if(k)addUnit(0,trainQueue.shift(),k.x+60+Math.random()*25,k.y-40+Math.random()*80);else trainQueue=[];","let k=buildings.find(b=>b.team===0&&b.type==='keep'),ar=(trainQueue[0]==='soldier'||trainQueue[0]==='archer')?buildings.find(b=>b.team===0&&b.type==='armory'&&alive(b)):null;if(ar)addUnit(0,trainQueue.shift(),ar.x+10+Math.random()*30,ar.y+34+Math.random()*16);else if(k)addUnit(0,trainQueue.shift(),k.x+60+Math.random()*25,k.y-40+Math.random()*80);else trainQueue=[];")


# ---- first-Armory film hook (video file arrives later; plays only when media/video/armory.webm is registered) ----
rep('"chapel": {\n    "video": "chapel",','"armory": {\n    "video": "armory",\n    "title": "What We Forge to Keep the Peace",\n    "caption": "Steel kept for peace.",\n    "lines": [\n      "Let steel be forged where honour keeps her watch;",\n      "May every blade defend, and none provoke."\n    ]\n  },\n  "chapel": {\n    "video": "chapel",')
rep("if(!['school','chapel','theater','shipyard','monastery'].includes(type))return;","if(!['school','chapel','theater','shipyard','monastery','armory'].includes(type))return;if(type==='armory'&&!window.sc47Video?.armory)return;")

rep('"theater":"media/video/theater.webm",','"theater":"media/video/theater.webm","armory":"media/video/armory.webm",')

# ---- tale goal: clearer text + the goal pill itself opens the tale when clicked ----
rep("Click your ruler\\u2019s name (bottom left) to read his tale","Click your Keep, then your ruler\\u2019s name (bottom left) to read his tale")
rep("const el=document.createElement('div');el.id='sc9918Goal';document.body.append(el);","const el=document.createElement('div');el.id='sc9918Goal';document.body.append(el);el.addEventListener('click',()=>{if(goals[gi]&&goals[gi].k==='tale'){try{window.sc9920Tale(window.scCampaign.status().originId)}catch(_){}}});")
rep("if(el.__h!==h){el.innerHTML=h;el.__h=h}el.style.display='block';","if(el.__h!==h){el.innerHTML=h;el.__h=h}el.style.display='block';{const tl=goals[gi]&&goals[gi].k==='tale';el.style.pointerEvents=tl?'auto':'none';el.style.cursor=tl?'pointer':'default'}")

# ---- Construction cards: cost line + icon for the Armory (cost tables are keyed by label in 6 scripts) ----
rep("Theater:[80,90,25],","Theater:[80,90,25],Armory:[100,80,40],",6)
rep("Theater:'theater',School:'school',Chapel:'chapel'","Theater:'theater',School:'school',Armory:'armory',Chapel:'chapel'")
rep("if(key==='school'){const k=size/80;","if(key==='armory'){const k=size/80;g.translate(size/2,size*.78);g.scale(k*1.15,k*1.15);armoryArt(g,0,0);return true;}if(key==='school'){const k=size/80;")

# ---- New Game: in-page confirmation instead of window.confirm (the browser dialog kicks the page out of full screen and the menu resets) ----
rep("&&!window.confirm('Start a new game? Unsaved changes will be replaced. Existing saves will be kept. Its future autosaves may rotate the three autosave slots; your manual save stays separate.'))return;stage='new';render()","){}stage='new';render()")

# ---- start screen: New Game / Continue previous game / Load saved game; single (new-player) Advisor, switchable inside the game ----
rep("){}stage='new';render()","){}map(window.scAdvisorOn?window.scAdvisorOn():true)")
rep("button('Return to Game','sc50Return',resumeLatest)","button('Continue previous game','sc50Return',resumeLatest),button('Load saved game','sc50Load',loadFile)")
rep("function resumeLatest(){","function loadFile(){const inp=document.createElement('input');inp.type='file';inp.accept='.json,.txt,text/plain,application/json';inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;try{const text=await f.text();const data=api.codec.decode(text);const result=engine.restore(data);if(!result.ok){message=result.message||'That file is not a valid saved game.';paintStatus();return}armed=true;budget=0;last=performance.now();message='Loaded your saved game.';dismiss();resumeCity()}catch(_){message='That file is not a valid saved game.';paintStatus()}};inp.click()}function resumeLatest(){")
rep("if(m==='tester'||m==='player')scAdvisorMode=m","scAdvisorMode='player'")
rep('<option value="player">Advisor: New player</option><option value="tester">Advisor: Tester</option>','<option value="player">Advisor: New player</option>')
js2='''<script id="sc9924Script">(function(){
window.scAdvisorOn=()=>{try{return localStorage.getItem('shattered-crowns-advisor-on-v1')!=='0'}catch(_){return true}};
setInterval(()=>{try{const sel=document.getElementById('advisorMode');if(!sel)return;sel.style.display='none';if(document.getElementById('sc9924AdvOpt'))return;const l=document.createElement('label');l.id='sc9924AdvOpt';l.style.cssText='display:block;margin:6px 0;font:600 12px system-ui;color:#f3e6b0';const c=document.createElement('input');c.type='checkbox';c.checked=window.scAdvisorOn();c.onchange=()=>{try{localStorage.setItem('shattered-crowns-advisor-on-v1',c.checked?'1':'0')}catch(_){}};l.append(c,document.createTextNode(' Open the Advisor when I start a new game'));sel.after(l)}catch(_){}},1000);
})();</script>
'''
rep("</body>",js2+"</body>")

# ---- 0.99.24: builders time-left readout (verified: speed scales 1.0/1.6/2.1/2.5 with 1-4 builders) ----
rep("'% complete · '+site.active+' active / '+site.assigned+' assigned builders. '","'% complete · '+site.active+' active / '+site.assigned+' assigned builders'+(site.active?' (about '+Math.ceil((site.required-site.progress)/[0,1,2,3,4][Math.min(4,site.active)])+'s left; each builder adds the same speed, up to 4). ':'. ')")
rep("workers.length+' worker(s) assigned to '+site.type+'. They stop gathering while building.'","(workers.length>=3&&window.dispatchEvent(new Event('sc9924-crew')),'')+workers.length+' worker(s) assigned to '+site.type+'. About '+Math.ceil(Math.max(0,site.required-site.progress)/[0,1,2,3,4][Math.min(4,workers.length)])+'s once they arrive (each builder adds the same speed, up to 4). They stop gathering while building.'")
rep("v0.99.23","v0.99.24") if False else None
rep("([0,1,1.6,2.1,2.5][Math.min(4,workers.length)])*dt","([0,1,2,3,4][Math.min(4,workers.length)])*dt")
rep("progress:0,required:scConstructionTimes[type],","progress:0,required:Math.round(scConstructionTimes[type]*5/3),")
rep("scConstructionSites.push(site);if(!scConstructionAssign(site.id))","scConstructionSites.push(site);if(!selected.some(u=>u.team===0&&u.type==='worker'&&alive(u))){const pool=units.filter(u=>u.team===0&&u.type==='worker'&&alive(u)&&!u.order).sort((a,b)=>dist(a,site)-dist(b,site)).slice(0,4);if(pool.length)selected=pool;}if(!scConstructionAssign(site.id))")
rep("function scConstructionTick(dt){\n","function scConstructionTick(dt){\n window.__scAT=(window.__scAT||0)+dt;if(window.__scAT>1&&scConstructionSites.length){window.__scAT=0;for(const u of units){if(u.team!==0||u.type!=='worker'||!alive(u)||u.order)continue;const open=scConstructionSites.filter(s=>units.filter(w=>w.order?.type==='build'&&w.order.target===s).length<4).sort((a,b)=>dist(a,u)-dist(b,u))[0];if(open){u.order={type:'build',target:open};u.target=null}}}\n")

rep(r"""([0,1,2,3,4][Math.min(4,workers.length)])*dt""",r"""([0,1,2,3,4][Math.min(4,workers.length)])*dt*(window.scAdvisorHired?1.25:1)""")
rep("function scConstructionTick(dt){\n",r"""function scConstructionTick(dt){
 if(window.__advCity!==scCityIdentity){window.__advCity=scCityIdentity;window.__advHire=0;try{window.scAdvisorHired=localStorage.getItem('sc9926-adv:'+scCityIdentity)==='1'}catch(_){window.scAdvisorHired=false}}
 if(window.__advHire>0){window.__advHire-=dt;if(window.__advHire<=0){window.__advHire=0;window.scAdvisorHired=true;try{localStorage.setItem('sc9926-adv:'+scCityIdentity,'1')}catch(_){}msg('Your Advisor has arrived: buildings now go up 25% faster.');window.dispatchEvent(new Event('sc9926-hire'));try{window.scBuildingMenus&&window.scBuildingMenus.render(true)}catch(_){}}}
""")
# ---- goals: two more checks ----
rep("{t:'Build a market',k:'market',n:1}];","{t:'Build a market',k:'market',n:1},{t:'Build an Armory (\\u2694 in the build bar)',k:'armory',n:1},{t:'Click the Armory, then train a soldier inside it',k:'train',n:1},{t:'Place any building: idle workers come to build it by themselves',k:'crew',n:1},{t:'Click the Armory, then hire an Advisor (+25% build speed)',k:'hire',n:1},{t:'Train a Scout at your Keep and send it far away: workers cannot see in the dark',k:'explore',n:1}];")
rep("const cnt={tale:0,house:0,farm:0,road:0,stone:0,well:0,market:0},base={tale:0,house:0,farm:0,road:0,stone:0,well:0,market:0};","const cnt={tale:0,house:0,farm:0,road:0,stone:0,well:0,market:0,armory:0,train:0,crew:0,hire:0,explore:0},base={tale:0,house:0,farm:0,road:0,stone:0,well:0,market:0,armory:0,train:0,crew:0,hire:0,explore:0};window.addEventListener('sc9923-train',()=>{cnt.train++;if(based)adv()});window.addEventListener('sc9924-crew',()=>{cnt.crew++;if(based)adv()});window.addEventListener('sc9926-hire',()=>{cnt.hire++;if(based)adv()});window.addEventListener('sc9928-explore',()=>{cnt.explore++;if(based)adv()});")

# ---- Armory panel + free-count label ----
js=r"""
<style id="sc9923Style">#sc9923Free{display:inline-block;margin-left:8px;padding:2px 8px;border-radius:10px;background:rgba(20,40,32,.8);border:1px solid #d9c27a;color:#f3e6b0;font:600 11px system-ui}#sc9923Menu button{width:100%;text-align:left;margin:3px 0!important;padding:6px 8px!important;font:600 13px system-ui!important}#sc9923Menu .lock{opacity:.5;margin:4px 0;font:12px system-ui}</style>
<script id="sc9923Script">(function(){
const W=()=>window.sc66World;
function mil(){return window.scMilInfo?window.scMilInfo():{free:3,armories:0}}
function menu(b){
  const q=(window.sc63Training&&window.sc63Training.snapshot().queue)||[],r=W().res(),n=(a)=>q.filter(x=>x===a).length;
  const can=(g,w)=>r.gold>=g&&r.wood>=w;
  return {html:'<div id="sc9923Menu"><b>⚔ Armory · train your army</b>'
   +'<button data-t="soldier"'+(can(80,0)?'':' disabled')+'>⚔ Soldier · 80 gold · 18 s'+(n('soldier')?'  (queued '+n('soldier')+')':'')+'</button>'
   +'<button data-t="archer"'+(can(100,30)?'':' disabled')+'>🏹 Archer · 100 gold, 30 wood · 24 s'+(n('archer')?'  (queued '+n('archer')+')':'')+'</button>'
   +'<div class="lock">🧭 Advisor — coming later</div><div class="lock">🕵 Spy — coming later</div><div class="lock">🎓 Generals — Academy, later</div></div>',
   bind:h=>{for(const bt of h.querySelectorAll('button[data-t]'))bt.onclick=()=>{const before=(window.sc63Training.snapshot().queue||[]).length;window.__armoryTrain=true;try{document.getElementById(bt.dataset.t).click()}finally{window.__armoryTrain=false}const after=(window.sc63Training.snapshot().queue||[]).length;if(after>before)window.dispatchEvent(new Event('sc9923-train'));window.scBuildingMenus.render(true)}}};
}
window.scBuildingMenus.register('armory',menu);
// small label next to the Keep's soldier/archer buttons
setInterval(()=>{try{const a=document.getElementById('archer');if(!a)return;let l=document.getElementById('sc9923Free');if(!l){l=document.createElement('span');l.id='sc9923Free';a.after(l)}const m=mil();const t=m.armories?'Armory: unlimited':'Keep: '+Math.max(0,m.free)+' free left';if(l.textContent!==t)l.textContent=t}catch(_){}},800);
window.addEventListener('sc-city-started',()=>{window.scFreeMil=3});
})();</script>
"""
rep("</body>",js+"</body>")
rep("function menu(b){",r"""function advHtml(){if(window.scAdvisorHired)return `<div class="lock" style="opacity:1">🧭 Advisor hired · buildings +25% faster</div>`;if(window.__advHire>0)return `<div class="lock" style="opacity:1">🧭 Advisor arriving…</div>`;const r=W().res();return `<button id="sc9926Hire"${r.gold>=150?'':' disabled'}>🧭 Hire Advisor · 150 gold · +25% build speed · 20 s</button>`}
function menu(b){""")
rep("""+'<div class="lock">🧭 Advisor — coming later</div>""","+advHtml()+'")
rep("bind:h=>{for(const bt of h.querySelectorAll('button[data-t]'))",r"""bind:h=>{const hb=h.querySelector('#sc9926Hire');if(hb)hb.onclick=()=>{if(window.scAdvisorHired||window.__advHire>0)return;if(!W().pay({gold:150}))return;window.__advHire=20;window.scBuildingMenus.render(true)};for(const bt of h.querySelectorAll('button[data-t]'))""")

rep("b.required!==scConstructionTimes[b.type])fail();","b.required!==scConstructionTimes[b.type]&&b.required!==Math.round(scConstructionTimes[b.type]*5/3))fail();")
rep("</body>",'<style id="sc9927Style">#sc140Commands button[data-sc31=soldier],#sc140Commands button[data-sc31=archer]{display:none!important}</style></body>')

# ---- 0.99.28: Scout unit + fog of war ----
rep("scUnitTypes=['worker','soldier','archer'];","scUnitTypes=['worker','soldier','archer','scout'];")
rep("let stats={worker:[55,58,6,15,8],soldier:[115,64,15,24,23],archer:[70,60,10,120,29]}[type];","let stats={worker:[55,58,6,15,8],soldier:[115,64,15,24,23],archer:[70,60,10,120,29],scout:[60,118,0,0,9]}[type];")
rep("function spawn(type){let cost={worker:[50,0],soldier:[80,0],archer:[100,30]}[type];","function spawn(type){let cost={worker:[50,0],soldier:[80,0],archer:[100,30],scout:[60,0]}[type];")
rep("['worker','soldier','archer'].forEach(type=>el(type).onclick=()=>spawn(type));","['worker','soldier','archer','scout'].forEach(type=>el(type).onclick=()=>spawn(type));")
rep("const scTrainTimes={worker:12,soldier:18,archer:24};","const scTrainTimes={worker:12,soldier:18,archer:24,scout:10};")
rep('<button id="archer">Train Archer (100 gold, 30 wood)</button>','<button id="archer">Train Archer (100 gold, 30 wood)</button><button id="scout">Train Scout (60 gold)</button>')
rep("Worker:'worker',Soldier:'soldier',Archer:'archer',Upgrade:'upgradeKeep'}","Worker:'worker',Soldier:'soldier',Archer:'archer',Scout:'worker',Upgrade:'upgradeKeep'}")
rep("if (type === 'archer') return 'archer_rigged';","if (type === 'archer') return 'archer_rigged'; if (type === 'scout') return 'worker_rigged_b';")
rep("lastStatus={drawn,duplicateObjects};","lastStatus={drawn,duplicateObjects};try{window.scFogPaint&&window.scFogPaint(g,s)}catch(_){}")
rep("function scConstructionTick(dt){\n","function scConstructionTick(dt){\n try{window.scFogTick&&window.scFogTick(units,buildings,dt,nodes)}catch(_){}\n")
fog=r"""
<script id="sc9928Script">(function(){
const CELL=40;let cols=0,rows=0,ex=null,ver=0,paintVer=-1,fc=null,city=null,initCount=0,fired=false,lastSave=0,WW=0,HH=0;
const foundSet=new WeakSet();
function seed(nodes,units,buildings,id){const k=buildings.find(b=>b.team===0&&b.type==='keep');if(!k||window.__seedDone===id)return;window.__seedDone=id;if(!window.scCanPlace||nodes.some(n=>Math.hypot(n.x-k.x,n.y-k.y)>520))return;const w=units.find(u=>u.type==='worker'&&u.team===0)||units[0];let h=7;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;const rnd=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};const plan=[['tree',9,5,700],['gold',5,2,750],['stone',5,3,650]];for(const [type,clusters,per,amount] of plan){for(let c=0;c<clusters;c++){let cx=0,cy=0,ok=false;for(let tries=0;tries<60&&!ok;tries++){cx=130+rnd()*2190;cy=120+rnd()*570;if(Math.hypot(cx-k.x,cy-k.y)<480)continue;try{ok=!!window.scCanPlace('house',{x:cx,y:cy},w)}catch(_){ok=false}}if(!ok)continue;let placed=0;for(let tries=0;tries<40&&placed<per;tries++){const a=rnd()*6.283,r=15+rnd()*60,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;let good=false;try{good=!!window.scCanPlace('house',{x,y},w)}catch(_){}if(good&&!nodes.some(n=>Math.hypot(n.x-x,n.y-y)<44)){nodes.push({type,x,y,amount,radius:18,renew:0});placed++}}}}}
function setup(W,H){if(cols&&WW===W&&HH===H)return;WW=W;HH=H;cols=Math.ceil(W/CELL);rows=Math.ceil(H/CELL);ex=new Uint8Array(cols*rows);ver++;paintVer=-1;}
function reveal(x,y,r){let ch=false;const c0=Math.max(0,Math.floor((x-r)/CELL)),c1=Math.min(cols-1,Math.floor((x+r)/CELL)),r0=Math.max(0,Math.floor((y-r)/CELL)),r1=Math.min(rows-1,Math.floor((y+r)/CELL));for(let j=r0;j<=r1;j++)for(let i=c0;i<=c1;i++){const cx=i*CELL+CELL/2,cy=j*CELL+CELL/2;if((cx-x)*(cx-x)+(cy-y)*(cy-y)<=r*r&&!ex[j*cols+i]){ex[j*cols+i]=1;ch=true}}if(ch)ver++;}
function count(){let n=0;for(let i=0;i<ex.length;i++)n+=ex[i];return n}
window.scFog={explored:count,isExplored:(x,y)=>{if(!ex)return true;const i=Math.floor(x/CELL),j=Math.floor(y/CELL);return i<0||j<0||i>=cols||j>=rows||!!ex[j*cols+i]},reset:()=>{if(ex){ex.fill(0);ver++}}};
window.scFogTick=function(units,buildings,dt,nodes){
  const W=window.sc66World;if(!W)return;const id=W.cityId&&W.cityId();if(!cols){setup(2450,1600)}
  if(city!==id){city=id;if(ex)ex.fill(0);fired=false;window.__fogNodesInit=false;try{const s=localStorage.getItem('sc9928-fog:'+id);if(s&&s.length===ex.length){for(let i=0;i<s.length;i++)ex[i]=s.charCodeAt(i)-48}}catch(_){}ver++;initCount=-1}
  if(nodes&&W.scenario&&W.scenario()==='city'){try{seed(nodes,units,buildings,id)}catch(_){}}
  let scouts=0;for(const u of units){if(u.team!==0||!(u.hp>0))continue;if(u.type==='scout'){scouts++;reveal(u.x,u.y,260)}else if(u.type!=='worker')reveal(u.x,u.y,110)}
  for(const b of buildings){if(b.team!==0||!(b.hp>0))continue;reveal(b.x,b.y,b.type==='keep'?330:150)}
  if(initCount<0)initCount=count();
  if(nodes){const first=!window.__fogNodesInit;window.__fogNodesInit=true;let found=0;for(const n of nodes){if(foundSet.has(n)||!(n.amount>0))continue;if(!window.scFog.isExplored(n.x,n.y))continue;foundSet.add(n);if(!first&&scouts&&(n.type==='gold'||n.type==='stone'))found++}
    if(found&&window.sc66World){window.sc66World.gain({gold:25*found});window.scToast&&window.scToast('Your Scout found '+(found>1?found+' deposits':'a deposit')+' of ore and brought back '+(25*found)+' gold.')}}
  if(scouts&&!fired&&count()-initCount>70){fired=true;window.dispatchEvent(new Event('sc9928-explore'))}
  const now=performance.now();if(now-lastSave>8000){lastSave=now;try{let s='';for(let i=0;i<ex.length;i++)s+=String.fromCharCode(48+ex[i]);localStorage.setItem('sc9928-fog:'+id,s)}catch(_){}}
};
function repaint(W,H){
  if(!fc||fc.width!==W||fc.height!==H){fc=document.createElement('canvas');fc.width=W;fc.height=H;paintVer=-1}
  if(paintVer===ver)return false;paintVer=ver;const f=fc.getContext('2d');f.globalCompositeOperation='source-over';f.clearRect(0,0,W,H);f.fillStyle='rgba(8,11,16,0.78)';f.fillRect(0,0,W,H);f.globalCompositeOperation='destination-out';
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){if(!ex[j*cols+i])continue;const cx=i*CELL+CELL/2,cy=j*CELL+CELL/2,gr=f.createRadialGradient(cx,cy,CELL*.3,cx,cy,CELL*1.15);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=gr;f.beginPath();f.arc(cx,cy,CELL*1.15,0,6.2832);f.fill()}
  return true}
window.scFogCanvas=(W,H)=>{setup(W,H);repaint(W,H);return fc};
window.scFogDirty=()=>{if(!fc)return false;return repaint(fc.width,fc.height)};
window.scFogPaint=function(g,s){if(!ex||s.W!==WW||s.H!==HH){setup(s.W,s.H);return}repaint(s.W,s.H);g.drawImage(fc,0,0)};
})();</script>
"""
rep("</body>",fog+"</body>")

rep("['🏹','Archer','archer'],['🛡️','Upgrade','upgradeKeep']","['🏹','Archer','archer'],['🔭','Scout','scout'],['🛡️','Upgrade','upgradeKeep']")
rep("scene.fog = new THREE.Fog(0xc9dbe6, 3800, 9500);","scene.fog = new THREE.Fog(0xc9dbe6, 3800, 9500); try { const fcv = window.scFogCanvas && window.scFogCanvas(W, H); if (fcv) { const ft = new THREE.CanvasTexture(fcv); const fm = new Mesh(new PlaneGeometry(W, H), new MeshBasicMaterial({ map: ft, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); fm.rotation.x = -Math.PI / 2; fm.position.set(W / 2, 42, H / 2); fm.renderOrder = 999; fm.frustumCulled = false; fm.onBeforeRender = () => { if (window.scFogDirty && window.scFogDirty()) ft.needsUpdate = true; }; scene.add(fm); window.scFogMesh = fm; const om = new MeshBasicMaterial({ color: 0x080b10, transparent: true, opacity: 0.6, depthWrite: false, depthTest: false, toneMapped: false }); for (const [cx, cz, w, h] of [[W / 2, -6000 + 0, 16000, 12000], [W / 2, H + 6000, 16000, 12000], [-6000, H / 2, 12000, H], [W + 6000, H / 2, 12000, H]]) { const op = new Mesh(new PlaneGeometry(w, h), om); op.rotation.x = -Math.PI / 2; op.position.set(cx, 42, cz); op.renderOrder = 998; op.frustumCulled = false; scene.add(op); } } } catch (_) { }")
rep("worker:{gold:50},soldier:{gold:80},archer:{gold:100,wood:30},\n  upgradeKeep","worker:{gold:50},soldier:{gold:80},archer:{gold:100,wood:30},scout:{gold:60},\n  upgradeKeep") if False else None
rep("const costs={worker:{gold:50,wood:0},soldier:{gold:80,wood:0},archer:{gold:100,wood:30}};","const costs={worker:{gold:50,wood:0},soldier:{gold:80,wood:0},archer:{gold:100,wood:30},scout:{gold:60,wood:0}};")
rep("worker:{gold:50},soldier:{gold:80},archer:{gold:100,wood:30},","worker:{gold:50},soldier:{gold:80},archer:{gold:100,wood:30},scout:{gold:60},")
rep("label.startsWith('soldier')?'soldier':'';if(k&&b.dataset.sc31!==k)","label.startsWith('soldier')?'soldier':label.startsWith('scout')?'scout':'';if(k&&b.dataset.sc31!==k)")
rep("b.closest('#sc140Commands')&&/Worker/.test(b.textContent)","b.closest('#sc140Commands')&&/Worker|Scout/.test(b.textContent)")
rep("if(gold<cost[0]||wood<cost[1])return msg('Not enough resources.');","if(gold<cost[0]||wood<cost[1]){window.scToast&&window.scToast('Not enough resources: '+type+' needs '+cost[0]+' gold'+(cost[1]?' and '+cost[1]+' wood':'')+'.');return msg('Not enough resources.');}")
rep("msg(`${type} queued (${scTrainTime(type)} seconds to train).`);","msg(`${type} queued (${scTrainTime(type)} seconds to train).`);window.scToast&&window.scToast(type[0].toUpperCase()+type.slice(1)+' is being trained ('+scTrainTime(type)+' s). It appears next to the '+((type==='soldier'||type==='archer')?'Armory':'Keep')+'.');")
rep("window.scFogTick=function","setInterval(()=>{try{const W0=window.sc66World;if(W0&&W0.cityId&&W0.cityId()&&W0.units&&window.scFogTick)window.scFogTick(W0.units(),W0.buildings(),0)}catch(_){}try{const mm=document.getElementById('scFloatingMinimap');if(!mm||!fc)return;let o=document.getElementById('sc9929MiniFog');const r=mm.getBoundingClientRect();if(!r.width)return;if(!o){o=document.createElement('canvas');o.id='sc9929MiniFog';o.style.cssText='position:fixed;pointer-events:none;z-index:100000';document.body.appendChild(o);o.__v=-1} const key=ver+':'+Math.round(r.left)+':'+Math.round(r.top)+':'+Math.round(r.width);if(o.__k===key)return;o.__k=key;o.style.left=r.left+'px';o.style.top=r.top+'px';o.style.width=r.width+'px';o.style.height=r.height+'px';o.width=Math.round(r.width);o.height=Math.round(r.height);const g=o.getContext('2d');g.clearRect(0,0,o.width,o.height);g.drawImage(fc,0,0,o.width,o.height)}catch(_){}},600);window.scToast=function(text){let d=document.getElementById('sc9928Toast');if(!d){d=document.createElement('div');d.id='sc9928Toast';d.style.cssText='position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:99999;padding:9px 16px;border-radius:10px;background:rgba(24,40,32,.95);border:1px solid #d9c27a;color:#f3e6b0;font:600 14px system-ui;pointer-events:none;transition:opacity .4s;max-width:80vw;text-align:center';document.body.appendChild(d)}d.textContent=text;d.style.opacity='1';clearTimeout(window.__toastT);window.__toastT=setTimeout(()=>{d.style.opacity='0'},3200)};\nwindow.scFogTick=function")
rep("e.root.position.set(n.x, hAt(n.x, n.y + 6) - .5, n.y + 6); });","e.root.position.set(n.x, hAt(n.x, n.y + 6) - .5, n.y + 6); e.root.visible = !window.scFog || window.scFog.isExplored(n.x, n.y); });")
rep("let available=nodes.filter(n=>n.type===type&&n.amount>0);if(!available.length)return msg(","let available=nodes.filter(n=>n.type===type&&n.amount>0&&(!window.scFog||window.scFog.isExplored(n.x,n.y)));if(!available.length&&nodes.some(n=>n.type===type&&n.amount>0)){window.scToast&&window.scToast('Nothing found yet in the light. Train a Scout and explore first.');return msg('Send a Scout to explore first.')}if(!available.length)return msg(")
# soldiers/archers must not be selectable building labels etc: nothing else

rep("// V12.11: cycle idle military units without changing approved AoE II mouse controls.","let __uk='';setInterval(()=>{try{const ib=inspectedBuilding;const k=(ib&&ib.id)+'|'+selected.map(u=>u.id).join(',');if(k===__uk)return;const prev=__uk.split('|')[0];__uk=k;if(ib&&ib.type==='keep'&&String(ib.id)!==prev&&selected.length){selected=[]}updateUI()}catch(_){}},250);window.scSelectScout=function(){const sc=units.filter(u=>u.team===0&&u.type==='scout'&&alive(u));if(!sc.length){msg('No Scout yet: train one in the Keep.');return false}window.__scoutIdx=((window.__scoutIdx||0)+1)%sc.length;selected=[sc[window.__scoutIdx]];mode=null;updateUI();msg('Scout selected. Right-click far away to explore.');return true};\n// V12.11: cycle idle military units without changing approved AoE II mouse controls.",1)
rep("const css=document.createElement('style');css.textContent=Object.keys(ICON)","ICON.scout='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(\"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#2d4e66'/><stop offset='1' stop-color='#15232d'/></linearGradient></defs><circle cx='24' cy='24' r='22' fill='url(#g)' stroke='#a07250' stroke-width='2'/><path d='M9 28 L30 14 L34 21 L13 34z' fill='#d9a93c' stroke='#d7c4a8' stroke-width='1.6'/><path d='M30 14 L38 10 L41 16 L34 21z' fill='#8e2f2a' stroke='#d7c4a8' stroke-width='1.4'/><path d='M20 32 L16 42 M20 32 L26 41' stroke='#b88b5b' stroke-width='3' stroke-linecap='round'/></svg>\");const css=document.createElement('style');css.textContent=Object.keys(ICON)",1)
rep("</body>",'<script id="sc9930Script">(function(){const b=document.createElement("button");b.id="sc9930ScoutBtn";b.textContent="\\uD83D\\uDD2D Scout";b.style.cssText="position:fixed;left:14px;top:362px;z-index:60;display:none;padding:6px 12px;border-radius:10px;border:1px solid #a07250;background:#1f3b36;color:#f1e6c8;font:600 13px system-ui,sans-serif;cursor:pointer";b.onclick=()=>{try{window.scSelectScout&&window.scSelectScout()}catch(_){}};document.body.appendChild(b);setInterval(()=>{try{const w=window.sc66World;const has=w&&w.units&&w.units().some(u=>u.team===0&&u.type==="scout"&&u.hp>0);const ib=[...document.querySelectorAll("button,div")].find(x=>x.children.length===0&&/Idle workers/.test(x.textContent));b.style.top="342px";b.style.display=has&&!document.getElementById("sc47Intro")?.offsetParent&&document.getElementById("sc140Commands")?"block":"none"}catch(_){}},500)})()</script></body>',1)


rep("function setup(W,H){","const KX=1500,KY=1180;\nfunction seedRuins(id,units){if(window.__ruinId===id)return;const w=units.find(u=>u.type==='worker'&&u.team===0)||units[0];if(!w||!window.scCanPlace)return;window.__ruinId=id;let h=99;for(const c of String(id))h=(h*37+c.charCodeAt(0))>>>0;const rnd=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};let done='';try{done=localStorage.getItem('sc9930-r:'+id)||''}catch(_){}const R=[];const kinds=['gold','wood','stone','food','gold','wood'];for(let i=0;i<6;i++){for(let t=0;t<80;t++){const x=120+rnd()*2200,y=110+rnd()*560;if(Math.hypot(x-1000,y-380)<470)continue;if(R.some(r=>Math.hypot(r.x-x,r.y-y)<260))continue;let ok=false;try{ok=!!window.scCanPlace('house',{x,y},w)}catch(_){}if(ok){R.push({x,y,k:kinds[i],found:done.indexOf(String(i))>=0});break}}}window.__ruins=R}\nfunction setup(W,H){",1)
rep("  if(initCount<0)initCount=count();","  if(initCount<0)initCount=count();\n  try{const nt=performance.now();if(!window.__boatT||nt-window.__boatT>400){window.__boatT=nt;const bl=window.scHarbour&&window.scHarbour.boats();if(bl)for(const bt of bl)if(Number.isFinite(bt.x)&&Number.isFinite(bt.y))reveal(bt.x,bt.y,300)}}catch(_){}\n  try{seedRuins(id,units);const firstK=window.__kTick!==id;window.__kTick=id;if(window.__ruins){window.__ruins.forEach((r,i)=>{if(r.found||!window.scFog.isExplored(r.x,r.y))return;r.found=true;try{localStorage.setItem('sc9930-r:'+id,window.__ruins.map((q,j)=>q.found?j:'').join(''))}catch(_){}if(firstK)return;const amt=r.k==='gold'?120:r.k==='food'?100:90;const g={};g[r.k]=amt;window.sc66World.gain(g);window.scToast&&window.scToast('Your Scout found ancient ruins and brought back '+amt+' '+r.k+'.')})}let kk=null;try{kk=localStorage.getItem('sc9930-k:'+id)}catch(_){}if(kk){window.__kingSeen=true}else if(window.scFog.isExplored(KX,KY)&&ex&&ex[Math.floor(KY/CELL)*cols+Math.floor(KX/CELL)]){window.__kingSeen=true;try{localStorage.setItem('sc9930-k:'+id,'1')}catch(_){}if(!firstK){window.sc66World.gain({gold:200});window.scToast&&window.scToast('Land across the sea! The kingdom of Aldmark is sighted. Your ship brings back 200 gold.')}}}catch(_){}",1)
rep("g.drawImage(fc,0,0,o.width,o.height)}catch(_){}},600);","g.drawImage(fc,0,0,o.width,o.height);if(window.__kingSeen){g.fillStyle='#e8c25a';g.strokeStyle='#201a10';const kx=KX/2450*o.width,ky=KY/1600*o.height;g.beginPath();g.moveTo(kx,ky-5);g.lineTo(kx+5,ky);g.lineTo(kx,ky+5);g.lineTo(kx-5,ky);g.closePath();g.fill();g.stroke()}}catch(_){}},600);",1)
rep("const key=ver+':'+Math.round(r.left)","const key=ver+':'+(window.__kingSeen?1:0)+':'+Math.round(r.left)",1)
rep("water.renderOrder = 2; scene.add(water);","water.renderOrder = 2; scene.add(water); try { const isl = new THREE.Group(); const sand = new MeshStandardMaterial({ color: 0xcdb98a, roughness: 1 }), grass = new MeshStandardMaterial({ color: 0x5f8a45, roughness: 1 }), stoneM = new MeshStandardMaterial({ color: 0x8b8578, roughness: .9 }), roof = new MeshStandardMaterial({ color: 0x7a2c28, roughness: .8 }); const base = new Mesh(new THREE.CylinderGeometry(70, 110, 34, 28), sand); base.position.y = WL - 8; isl.add(base); const top = new Mesh(new THREE.CylinderGeometry(52, 66, 6, 28), grass); top.position.y = WL + 8; isl.add(top); const keep = new Mesh(new THREE.BoxGeometry(34, 30, 34), stoneM); keep.position.y = WL + 26; isl.add(keep); for (const [dx, dz] of [[-22, -22], [22, -22], [-22, 22], [22, 22]]) { const t = new Mesh(new THREE.CylinderGeometry(7, 8, 38, 12), stoneM); t.position.set(dx, WL + 30, dz); isl.add(t); const c = new Mesh(new THREE.ConeGeometry(10, 14, 12), roof); c.position.set(dx, WL + 56, dz); isl.add(c); } const pole = new Mesh(new THREE.CylinderGeometry(.8, .8, 30, 6), stoneM); pole.position.y = WL + 56; isl.add(pole); const flag = new Mesh(new THREE.BoxGeometry(16, 9, .6), new MeshStandardMaterial({ color: 0x2f5fa8 })); flag.position.set(8, WL + 64, 0); isl.add(flag); isl.position.set(1500, 0, 1180); scene.add(isl); const rg = new THREE.Group(); scene.add(rg); let rb = false; setInterval(() => { try { if (rb || !window.__ruins) return; rb = true; for (const r of window.__ruins) { const y0 = hAt(r.x, r.y); for (let i = 0; i < 4; i++) { const a = i * 1.57 + r.x; const p = new Mesh(new THREE.CylinderGeometry(3, 3.6, 10 + (i % 3) * 7, 8), stoneM); p.position.set(r.x + Math.cos(a) * 12, y0 + 6, r.y + Math.sin(a) * 12); rg.add(p); } const b0 = new Mesh(new THREE.BoxGeometry(14, 4, 10), stoneM); b0.position.set(r.x, y0 + 2, r.y); rg.add(b0); } } catch (_) { } }, 1500); } catch (_) { }",1)

rep("</body>",'<style id="sc9930Style">#sc9918Goal.sc9930Tale{pointer-events:auto!important;cursor:pointer}#sc9918Goal.sc9930Tale::after{content:" \\2014  click here";color:#ffd77a}</style><script id="sc9930Goal">(function(){setInterval(()=>{try{const g=document.getElementById("sc9918Goal");if(g)g.classList.toggle("sc9930Tale",/Click your Keep/.test(g.textContent))}catch(_){}},400);document.addEventListener("click",e=>{try{const g=e.target.closest&&e.target.closest("#sc9918Goal.sc9930Tale");if(!g)return;const w=window.sc66World;const k=w.buildings().find(b=>b.team===0&&b.type==="keep"&&b.hp>0);if(k)w.inspect(k)}catch(_){}},true)})()</script></body>',1)


rep("isl.position.set(1500, 0, 1180); scene.add(isl);","const wallM = new MeshStandardMaterial({ color: 0xd8cdb0, roughness: 1 }), thatch = new MeshStandardMaterial({ color: 0x8a6a3a, roughness: 1 }), wood = new MeshStandardMaterial({ color: 0x6b4a2a, roughness: 1 }); for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.4, r = 40 + (i % 2) * 8; const h = new Mesh(new THREE.BoxGeometry(10, 8, 10), wallM); h.position.set(Math.cos(a) * r, WL + 14, Math.sin(a) * r); isl.add(h); const rf = new Mesh(new THREE.ConeGeometry(8.5, 7, 4), thatch); rf.position.set(h.position.x, WL + 21.5, h.position.z); rf.rotation.y = Math.PI / 4; isl.add(rf); } const pier = new Mesh(new THREE.BoxGeometry(14, 2, 60), wood); pier.position.set(-10, WL + 1.5, -92); isl.add(pier); const hull = new Mesh(new THREE.BoxGeometry(12, 5, 30), wood); hull.position.set(14, WL + 2, -88); isl.add(hull); const mast = new Mesh(new THREE.CylinderGeometry(.7, .7, 30, 6), wood); mast.position.set(14, WL + 18, -88); isl.add(mast); const sail = new Mesh(new THREE.BoxGeometry(.5, 20, 16), wallM); sail.position.set(14, WL + 20, -88); isl.add(sail); isl.position.set(1500, 0, 1180); scene.add(isl);",1)
rep("</body>",'<script id="sc9931Trade">(function(){const css=document.createElement("style");css.textContent="#sc9931Box{position:fixed;left:14px;top:392px;z-index:60;display:none;width:230px;padding:8px;border-radius:10px;border:1px solid #a07250;background:rgba(20,40,32,.94);color:#f1e6c8;font:600 13px system-ui,sans-serif}#sc9931Box button{display:block;width:100%;margin:5px 0 0;padding:6px;border-radius:8px;border:1px solid #a07250;background:#1f3b36;color:#f1e6c8;font:600 12px system-ui;cursor:pointer}#sc9931Box button:disabled{opacity:.45;cursor:default}";document.head.appendChild(css);const open=document.createElement("button");open.id="sc9931Open";open.textContent="\\u2693 Aldmark trade";open.style.cssText="position:fixed;left:14px;top:342px;z-index:60;display:none;padding:6px 12px;border-radius:10px;border:1px solid #a07250;background:#1f3b36;color:#f1e6c8;font:600 13px system-ui,sans-serif;cursor:pointer";document.body.appendChild(open);const box=document.createElement("div");box.id="sc9931Box";document.body.appendChild(box);let busy=0;const offers=[["Sell 100 wood \\u2192 140 gold",{wood:100},{gold:140}],["Sell 60 stone \\u2192 110 gold",{stone:60},{gold:110}],["Buy 100 food for 90 gold",{gold:90},{food:100}],["Buy 3 trade goods for 80 gold",{gold:80},{goods:3}]];function render(){box.innerHTML="<div>Merchant ship to Aldmark (15 s round trip)</div>";offers.forEach(o=>{const b=document.createElement("button");b.textContent=o[0];b.disabled=busy>Date.now();b.onclick=()=>{try{const w=window.sc66World;const boats=window.scHarbour&&window.scHarbour.boats();if(!boats||!boats.length){window.scToast&&window.scToast("You need a Shipyard and a ship to trade with Aldmark.");return}if(busy>Date.now())return;if(!w.pay(o[1])){window.scToast&&window.scToast("Not enough resources for this trade.");return}busy=Date.now()+15000;render();window.scToast&&window.scToast("Your ship sails for Aldmark...");setTimeout(()=>{try{w.gain(o[2]);w.refresh&&w.refresh();window.scToast&&window.scToast("Your ship returns from Aldmark with the goods.")}catch(_){}busy=0;render()},15000)}catch(_){}};box.appendChild(b)})}render();open.onclick=()=>{box.style.display=box.style.display==="block"?"none":"block";render()};setInterval(()=>{try{const ok=!!window.__kingSeen&&!document.getElementById("sc47Intro")?.offsetParent&&!!document.getElementById("sc140Commands");const bs=document.getElementById("sc9930ScoutBtn");const sc=bs&&bs.style.display==="block";open.style.top=sc?"384px":"342px";box.style.top=(sc?434:392)+"px";open.style.display=ok?"block":"none";if(!ok)box.style.display="none"}catch(_){}},500)})()</script></body>',1)


rep("function showBuilding(b){if(menu==='build')return;selected=b;menu='building';if(b.type==='keep'||b.type==='fortress'){window.sc134KeepSelected=true;showKeep();return;}","function showBuilding(b){if(menu==='build'&&b.type!=='keep'&&b.type!=='fortress')return;selected=b;menu='building';if(b.type==='keep'||b.type==='fortress'){window.sc134KeepSelected=true;showKeep(true);return;}",1)


rep("const prices={worker:'\U0001FA99 50',soldier:'\U0001FA99 80',archer:'\U0001FA99 100 · \U0001F332 30'};","const prices={worker:'\U0001FA99 50',soldier:'\U0001FA99 80',archer:'\U0001FA99 100 · \U0001F332 30',scout:'\U0001FA99 60'};",1)

rep("</body>",'<script id="sc9931Hide">(function(){const hide=()=>{const c=document.getElementById("sc140Commands");if(!c)return;for(const b of c.querySelectorAll("button")){const t=(b.textContent||"").trim().toLowerCase();if(/^(soldier|archer)\\b/.test(t)&&b.style.display!=="none")b.style.display="none"}};const start=()=>{const c=document.getElementById("sc140Commands");if(!c){setTimeout(start,300);return}new MutationObserver(hide).observe(c,{childList:true,subtree:true,characterData:true});hide()};start()})()</script></body>',1)

rep("dist(b,p)<Math.max(62,b.radius+28)||(b.type==='farm'","dist(b,p)<((b.type==='keep'||b.type==='fortress')?100:Math.max(62,b.radius+28))||(b.type==='farm'",1)

rep("const hit=locate(e);if(hit?.kind==='building')showBuilding(hit.item);else if(hit?.kind==='unit'){selected=hit.item;hit.item.type==='worker'?showWorker():showMilitary();}","const hit=null;",1)
rep("if(building.type==='keep'||building.type==='fortress')ui.showKeep();\n   else {ui.showConstruction();","if(building.type==='keep'||building.type==='fortress')ui.showKeep(true);\n   else {ui.showConstruction();",1)

rep("</body>",'<style id="sc9931PanelStyle">#scCityInspection{display:none!important}#scCityInspection.sc9931Open{display:block!important}</style><script id="sc9931Panel">(function(){const b=document.createElement("button");b.id="sc9931Details";b.textContent="\\u2139 Details";b.style.cssText="position:fixed;right:14px;bottom:100px;z-index:60;display:none;padding:6px 12px;border-radius:10px;border:1px solid #a07250;background:#1f3b36;color:#f1e6c8;font:600 13px system-ui,sans-serif;cursor:pointer";document.body.appendChild(b);b.onclick=()=>{const p=document.getElementById("scCityInspection");if(p)p.classList.toggle("sc9931Open")};let last=null;setInterval(()=>{try{const ib=window.scRTSInspectedBuilding;const id=ib&&ib.id;if(id!==last){last=id;const p=document.getElementById("scCityInspection");if(p)p.classList.remove("sc9931Open")}b.style.display=ib&&!document.getElementById("sc47Intro")?.offsetParent?"block":"none"}catch(_){}},300)})()</script></body>',1)

rep("frameSettlement();if(advisor)document.getElementById('sc1310AdvisorBtn')?.click()})}finally{busy=false}}","frameSettlement();document.getElementById('sc1310AdvisorPanel')?.setAttribute('hidden','');document.getElementById('sc1310AdvisorBtn')?.setAttribute('aria-expanded','false')})}finally{busy=false}}",1)



rep("['⚔️','Soldier','soldier'],['🏹','Archer','archer'],['🔭','Scout','scout'],['🛡️','Upgrade','upgradeKeep']];","['🔭','Scout','scout'],['🛡️','Upgrade Keep','upgradeKeep']];",1)
rep("if(isUp)b.style.display=show?'':'none';","if(isUp){b.style.display='';b.disabled=!show;b.style.opacity=show?'':'.45';b.style.filter=show?'':'grayscale(1)';b.title=show?'Reinforce the keep: 10,000 wood, gold and stone':'Needs 10,000 wood, 10,000 gold and 10,000 stone';}",1)
rep("setInterval(upd,400);upd();window.sc9915Check=upd;","setInterval(upd,400);upd();{const c=document.getElementById('sc140Commands');if(c)new MutationObserver(upd).observe(c,{childList:true});}window.sc9915Check=upd;",1)

rep('busy=Date.now()+15000;render();','busy=Date.now()+15000;try{const cw=window.sc66World;localStorage.setItem("sc9931-pending",JSON.stringify({until:busy,gain:o[2],city:String(typeof cw.cityId==="function"?cw.cityId():cw.cityId)}))}catch(_){}render();',1)
rep('try{w.gain(o[2]);w.refresh&&w.refresh();','try{w.gain(o[2]);try{localStorage.removeItem("sc9931-pending")}catch(_){}w.refresh&&w.refresh();',1)
rep('})()</script><script id="sc9931Hide">',';(function r(){try{const raw=localStorage.getItem("sc9931-pending");if(!raw)return;const p=JSON.parse(raw);const w=window.sc66World;if(!window.__kingSeen||!w||!document.getElementById("sc140Commands")){setTimeout(r,1000);return}const cid=String(typeof w.cityId==="function"?w.cityId():w.cityId);localStorage.removeItem("sc9931-pending");if(p.city!==cid)return;busy=p.until;render();setTimeout(()=>{try{w.gain(p.gain);w.refresh&&w.refresh();window.scToast&&window.scToast("Your ship returns from Aldmark with the goods.")}catch(_){}busy=0;render()},Math.max(0,p.until-Date.now()))}catch(_){}})();})()</script><script id="sc9931Hide">',1)

rep("#scCityInspection.sc9931Open{display:block!important}","#scCityInspection.sc9931Open:not([hidden]){display:block!important}",1)
rep('b.onclick=()=>{const p=document.getElementById("scCityInspection");if(p)p.classList.toggle("sc9931Open")}','b.onclick=()=>{const p=document.getElementById("scCityInspection");if(p){const o=!p.classList.contains("sc9931Open");p.classList.toggle("sc9931Open",o);if(o)p.hidden=false}};document.addEventListener("click",e=>{const x=e.target.closest&&e.target.closest("#scCityInspection button");if(x&&/close/i.test((x.getAttribute("aria-label")||"")+(x.title||""))){const p=document.getElementById("scCityInspection");if(p){p.classList.remove("sc9931Open");p.hidden=true}}},true)',1)

rep("const rich=()=>n('resGold')>=10000&&n('resStone')>=10000&&n('resWood')>=10000;","const rich=()=>{try{const r=window.sc66World.res();const v=typeof r==='function'?r():r;if(v&&v.gold!=null)return v.gold>=10000&&v.stone>=10000&&v.wood>=10000}catch(_){}return n('resGold')>=10000&&n('resStone')>=10000&&n('resWood')>=10000};",1)

rep(r"""Let none who seek our fire be cast away.'}]}
];""",r"""Let none who seek our fire be cast away.'}]},
 {video:'raiders',title:'The Shadow Beyond the Hills',lines:[],cues:[
  {start:1.2,end:9.4,text:'Sweet peace is but a candle in the gale;\nThe wolf doth watch beyond the farthest vale.'},
  {start:10.6,end:18.6,text:'For danger ever lurketh at the door,\nAnd watchful must we be for evermore.'}]}
];""",1)

rep("base.position.y = WL - 8; isl.add(base);","base.position.y = WL - 8; isl.add(base); { const cs = new Mesh(new THREE.CylinderGeometry(300, 360, 34, 44), sand); cs.scale.z = .6; cs.position.y = WL - 8; isl.add(cs); const ct = new Mesh(new THREE.CylinderGeometry(280, 332, 6, 44), grass); ct.scale.z = .6; ct.position.y = WL + 8.5; isl.add(ct); const pm = new MeshStandardMaterial({ color: 0x2f5a2c, roughness: 1 }), tm = new MeshStandardMaterial({ color: 0x5a3d22 }); let sd = 7; const rn = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296; }; for (let i = 0; i < 46; i++) { const a = rn() * 6.283, rr = Math.sqrt(rn()); const x = Math.cos(a) * rr * 270, z = Math.sin(a) * rr * 270 * .6; if (Math.hypot(x, z) < 85) continue; const tr = new Mesh(new THREE.ConeGeometry(11 + rn() * 6, 34 + rn() * 18, 8), pm); tr.position.set(x, WL + 28, z); isl.add(tr); const tk = new Mesh(new THREE.CylinderGeometry(2, 2.5, 10, 6), tm); tk.position.set(x, WL + 13, z); isl.add(tk); } }",1)

rep("resumeCity();frameSettlement();document.getElementById('sc1310AdvisorPanel')?.setAttribute('hidden','');","resumeCity();frameSettlement();try{window.scMusic&&window.scMusic.next()}catch(_){}document.getElementById('sc1310AdvisorPanel')?.setAttribute('hidden','');",1)

rep("isl.position.set(1500, 0, 1180); scene.add(isl);","isl.position.set(1500, 0, 1180); isl.visible = false; window.__isl = isl; setInterval(() => { if (window.__kingSeen && !isl.visible) isl.visible = true; }, 600); scene.add(isl);",1)

open(sys.argv[2],'w',encoding='utf8').write(s)
import hashlib;print(hashlib.sha256(s.encode()).hexdigest())

rep('[0,1,1,6,2,1,2,5]','x') if False else None
