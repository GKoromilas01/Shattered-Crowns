#!/usr/bin/env python3
"""0.99.20: ruler portraits (keep panel + culture cards). argv: in out rulers.js"""
import sys,hashlib
s=open(sys.argv[1],encoding='utf8').read(); R=open(sys.argv[3]).read()
def rep(old,new):
    global s
    assert s.count(old)==1,(s.count(old),old[:70]); s=s.replace(old,new)
rep("window.scGameVersion='0.99.19'","window.scGameVersion='0.99.20'")
blk='<script id="sc9920Data">'+R+'</script>\n'+'''<style id="sc9920Style">#sc140Selection.sc9920Has{position:relative;padding-left:62px!important}.sc9920Keep{position:absolute;left:6px;top:6px;width:46px;height:62px;object-fit:cover;border-radius:4px;border:1px solid #d9c27a;box-shadow:0 1px 5px rgba(0,0,0,.6)}.sc9913Flag{max-width:150px!important;margin:6px auto 4px!important}.sc9920Card{display:block;width:60px;height:80px;object-fit:cover;margin:6px auto 2px;border-radius:5px;border:1px solid #d9c27a;box-shadow:0 2px 8px rgba(0,0,0,.55)}.sc9920Card{cursor:pointer}.sc9920Keep{cursor:pointer}.sc9920Cap{display:block;width:auto!important;margin:0 auto 6px!important;background:none!important;border:0!important;padding:0!important;box-shadow:none!important;cursor:pointer;text-align:center;font:600 11px/1.25 system-ui,sans-serif;color:#e8d9a0;text-decoration:underline}.sc9920Name{background:none;border:0;color:#e8d9a0;font:600 11px system-ui,sans-serif;cursor:pointer;text-decoration:underline;padding:0 0 0 6px}#sc9920Tale{position:fixed;inset:0;z-index:2147483200;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center}.sc9920Box{display:flex;gap:18px;max-width:640px;width:90%;background:#1b3329;border:2px solid #d9c27a;border-radius:10px;padding:18px;box-shadow:0 8px 40px rgba(0,0,0,.7)}.sc9920Box img{width:150px;height:200px;object-fit:cover;border-radius:6px;border:1px solid #d9c27a;flex:none}.sc9920Box h3{margin:0 0 8px;font:700 20px Georgia,serif;color:#f3e6b0}.sc9920Box p{margin:0 0 12px;font:15px/1.5 Georgia,serif;color:#e9eadf}.sc9920Box button{background:#3b2a1a;color:#f3e6b0;border:1px solid #d9c27a;border-radius:5px;padding:6px 16px;cursor:pointer;font:600 13px system-ui}</style>
<script id="sc9920Script">(()=>{const ID={Romans:"home",Celts:"briar-4",Arabs:"saffron-3",Vikings:"briar-3",Greeks:"stormhaven-2",Chinese:"brookstead"};
const R={"home":{t:"Emperor",n:"Aurelian Valerius",s:"When the old legions fell and the roads filled with brigands, a young magistrate named Aurelian Valerius walked the broken Via Alta alone, raising one milestone at a time. Farmers followed him, then soldiers, then the envoys of kings. He would not take the purple until the people laid it upon his shoulders in the rain. Now he rules from Mediolanum, and swears that no road shall lie unpaved and no village unprotected."},
"briar-4":{t:"Chieftain",n:"Brannoc Ravenhair",s:"Brannoc was born in a winter so cold that the rivers sang as they froze. At sixteen he crossed the Black Forest alone to win back the sacred torc stolen from his people, and he returned with it, and with three rival clans who had followed to marvel at his courage. Every oak grove of Bibracte stands because Brannoc taught the clans to share one fire and one feast instead of feud."},
"saffron-3":{t:"Sultan",n:"Karim ibn Zayd",s:"The caravans of Al-Hira once vanished into the dunes and were never seen again. Karim ibn Zayd, a camel-driver's son, followed the stars for forty nights and found the hidden wells the old poets sang of. He taught the tribes to share the water and to trade rather than raid, and the markets of Al-Hira have never run dry since. They say he still reads the sky before every decision."},
"briar-3":{t:"King",n:"Halvard Bluecloak",s:"Halvard's longship was lost upon the Whale Road for nine days, and every man aboard begged to turn back. He burned the spare mast to keep them warm and steered by the cry of the gulls. When Birka's shore rose out of the fog he swore never to sail without a hearth waiting behind him. He builds halls first and ships second, and the iron crown he wears was forged from his own broken sword."},
"stormhaven-2":{t:"Archon",n:"Kallias of Corinth",s:"Kallias spent his youth as a sea-pilot among the Storm Isles and learned that no wall holds like a friendly harbour. When pirates besieged Corinth he opened the port to them, fed them, and asked what they wanted. They wanted a home. Today they are the finest sailors of the isles, and Kallias is remembered as the Archon who conquered with bread."},
"brookstead":{t:"Emperor",n:"Han Wuyi",s:"In a year of terrible floods the young prince Han Wuyi left the palace and dug canals beside the farmers until his hands bled. When the river at last turned aside, the people named him the Emperor Who Listens to Water. From Chang'an he rules by patience: he raises granaries before palaces, and no petition left at his gate is ever left unread."}};
const oid=()=>{try{return window.scCampaign.status().originId}catch(_){return null}};
let modal=null;const close=()=>{if(modal){modal.remove();modal=null}};
const tale=id=>{const r=R[id];if(!r)return;close();modal=document.createElement("div");modal.id="sc9920Tale";modal.innerHTML='<div class="sc9920Box"><img src="'+window.SC_RULERS[id]+'" alt=""><div><h3>'+r.t+" "+r.n+"</h3><p>"+r.s+'</p><button type="button">Close</button></div></div>';modal.addEventListener("click",e=>{if(e.target===modal||e.target.tagName==="BUTTON")close()});document.body.append(modal)};
window.sc9920Tale=tale;document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal)close()});
let busy=0;
const run=()=>{if(busy)return;busy=1;try{
 document.querySelectorAll(".sc995Card[data-culture]").forEach(c=>{const id=ID[c.dataset.culture];if(!id||!window.SC_RULERS||!window.SC_RULERS[id])return;const o=c.querySelector(".sc9920Card");if(o&&o.dataset.k===id)return;if(o){const n=c.querySelector(".sc9920Cap");n&&n.remove();o.remove()}const im=document.createElement("img");im.className="sc9920Card";im.dataset.k=id;im.alt="Ruler";im.src=window.SC_RULERS[id];im.onclick=()=>tale(id);const cap=document.createElement("button");cap.type="button";cap.className="sc9920Cap";cap.textContent=R[id].t+" "+R[id].n+" — read his tale";cap.onclick=()=>tale(id);const f=c.querySelector(".sc995Facts");if(f){f.before(im);f.before(cap)}else{c.appendChild(im);c.appendChild(cap)}});
 const sel=document.getElementById("sc140Selection");if(sel){const st=sel.querySelector("strong");const isKeep=st&&/Royal Keep/.test(st.textContent);const old=sel.querySelector(".sc9920Keep"),oldN=sel.querySelector(".sc9920Name");const id=oid();
  if(isKeep&&id&&R[id]&&window.SC_RULERS&&window.SC_RULERS[id]){if(!old||old.dataset.k!==id){if(old)old.remove();if(oldN)oldN.remove();const im=document.createElement("img");im.className="sc9920Keep";im.dataset.k=id;im.alt=R[id].t;im.title="Read the tale of "+R[id].n;im.src=window.SC_RULERS[id];im.onclick=()=>tale(id);sel.classList.add("sc9920Has");sel.insertBefore(im,sel.firstChild);const nm=document.createElement("button");nm.type="button";nm.className="sc9920Name";nm.textContent="\\u{1F4DC} "+R[id].n.split(" ")[0];nm.title="Read the tale of "+R[id].n;nm.onclick=()=>tale(id);st.after(nm)}}else{if(old)old.remove();if(oldN)oldN.remove();sel.classList.remove("sc9920Has")}}
}catch(_){}busy=0};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true,characterData:true});setInterval(run,1500);run();})();</script>
'''
k=s.rfind('</body>');s=s[:k]+blk+s[k:]

import re
# ---- equal start for every culture: only the Keep, same resources, same residents ----
i=s.find("const scCityOrigins=scFreezeOrigins([");j=s.find("]);",i);blk=s[i:j]
blk=re.sub(r'"gold": \d+','"gold": 240',blk);blk=re.sub(r'"wood": \d+','"wood": 220',blk);blk=re.sub(r'"stone": \d+','"stone": 60',blk);blk=re.sub(r'"food": \d+','"food": 120',blk);blk=re.sub(r'"population": \d+','"population": 8',blk)
s=s[:i]+blk+s[j:]
rep("\nel('pause').textContent='Pause';el('liveOverview')","""
// v0.99.20: every culture starts the same: only the Keep (no farm/house/road/well/etc.), same resources and residents.
if(scScenario==='city'){for(let q=buildings.length-1;q>=0;q--){const b0=buildings[q];if(b0.team===0&&b0.type!=='keep')buildings.splice(q,1)}gold=240;wood=220;stone=60;food=120;population=8;}
el('pause').textContent='Pause';el('liveOverview')""")

# ---- keep upgrade: 10,000 stone + 10,000 wood + 10,000 gold, not available earlier ----
rep("if(stone<250||gold<300)return msg('Reinforcing costs 250 stone and 300 gold.');stone-=250;gold-=300;","if(stone<10000||gold<10000||wood<10000)return msg('Reinforcing costs 10,000 stone, 10,000 wood and 10,000 gold.');stone-=10000;gold-=10000;wood-=10000;")
rep("upgradeKeep:{gold:300,stone:250}","upgradeKeep:{gold:10000,wood:10000,stone:10000}")
rep("Reinforce Keep (250 stone, 300 gold)","Reinforce Keep (10,000 stone, wood and gold)")
rep("n('resGold')>=400&&n('resStone')>=300","n('resGold')>=10000&&n('resStone')>=10000&&n('resWood')>=10000")

rep("window.addEventListener('sc:built',e=>{\n  if(e.detail.type==='house')houses++;","window.addEventListener('sc:built',e=>{\n  if(!window.__scCityLive)return;if(e.detail.type==='house')houses++;")
rep("if(scScenario==='city'){for(let q=buildings.length-1;","window.__scCityLive=false;if(scScenario==='city'){for(let q=buildings.length-1;")
s=s.replace('<script id="sc9920Script">','<script id="sc9920Live">window.addEventListener("sc-city-started",()=>{window.__scCityLive=true});</script>\n<script id="sc9920Script">',1)
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
