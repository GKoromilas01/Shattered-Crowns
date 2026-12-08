#!/usr/bin/env python3
"""0.99.18: patch of exact 0.99.17 index.html. Farm crop popup uses Leonardo icons (wheat/corn/sheep, transparent PNG data URIs) and is delayed until 30 s of unpaused play. argv: in out farmicons.json"""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read(); ic=json.load(open(sys.argv[3]))
def rep(old,new):
    global s
    assert s.count(old)==1,(s.count(old),old[:70]); s=s.replace(old,new)
rep("window.scGameVersion='0.99.17'","window.scGameVersion='0.99.18'")
img=lambda k:'<img alt="" src="data:image/png;base64,'+ic[k]+'" style="width:92px;height:92px;object-fit:contain;display:block;margin:0 auto">'
rep("const icons={wheat:'\\u{1F33E}',corn:'\\u{1F33D}',animals:'\\u{1F411}'};","const icons={wheat:'"+img('wheat')+"',corn:'"+img('corn')+"',animals:'"+img('animals')+"'};")
rep("if(asked.has(b.id)&&t-asked.get(b.id)<90000)continue;asked.set(b.id,t);farmPopup(b);break","if(!window.__scFarmSeen)window.__scFarmSeen=new Map();if(!window.__scFarmSeen.has(b.id))window.__scFarmSeen.set(b.id,t);if(!asked.has(b.id)&&t-window.__scFarmSeen.get(b.id)<30000)continue;if(asked.has(b.id)&&t-asked.get(b.id)<90000)continue;asked.set(b.id,t);farmPopup(b);break")
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
# ---- first goal banner ----
s=open(sys.argv[2],encoding='utf8').read()
goal='''<style id="sc9918Style">#sc9918Goal{position:fixed;left:50%;top:104px;transform:translateX(-50%);z-index:900;display:none;padding:7px 16px;border-radius:18px;background:rgba(20,40,32,.88);border:1px solid #d9c27a;color:#f3e6b0;font:600 14px/1.2 system-ui,sans-serif;letter-spacing:.2px;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.45);transition:opacity .6s}#sc9918Goal b{color:#fff}</style>
<script id="sc9918Script">(function(){
const goals=[{t:'Build 2 houses',k:'house',n:2},{t:'Build a farm',k:'farm',n:1},{t:'Build a road',k:'road',n:1}];
const el=document.createElement('div');el.id='sc9918Goal';document.body.append(el);
const cnt={house:0,farm:0,road:0},base={house:0,farm:0,road:0};let gi=0,done=false,doneAt=0,firstIn=0,based=false;const D=k=>cnt[k]-base[k];
function txt(){if(gi>=goals.length)return '\\u2714 Well done! Your village is growing';const g=goals[gi];return '\\u2B50 Goal: <b>'+g.t+'</b>'+(g.n>1?' ('+Math.min(D(g.k),g.n)+'/'+g.n+')':'')}
function adv(){while(gi<goals.length&&D(goals[gi].k)>=goals[gi].n)gi++;if(gi>=goals.length&&!doneAt)doneAt=performance.now()}
window.addEventListener('sc:built',e=>{const t=e.detail&&e.detail.type;if(t in cnt){cnt[t]++;if(based)adv()}});
window.sc9918Goal={status:()=>({gi,cnt:{...cnt},base:{...base},text:el.textContent,shown:el.style.display!=='none'})};
setInterval(()=>{
 const entry=document.getElementById('sc50Entry'),intro=document.getElementById('sc47Intro');
 const ingame=!!document.getElementById('sc158CityStatus')&&!(entry&&entry.offsetParent!==null)&&!(intro&&intro.offsetParent!==null)&&(window.scCampaign&&window.scCampaign.status&&window.scCampaign.status().originId);
 if(done||!ingame){el.style.display='none';firstIn=0;return}
 if(!firstIn)firstIn=performance.now();if(performance.now()-firstIn<6000){el.style.display='none';return}
 if(!based){based=true;for(const k in cnt)base[k]=cnt[k]}
 if(doneAt&&performance.now()-doneAt>5000){done=true;el.style.display='none';return}
 const h='<span>'+txt()+'</span>';if(el.__h!==h){el.innerHTML=h;el.__h=h}el.style.display='block';
},700);
})();</script>
'''
assert s.count('</body>')>=1
k=s.rfind('</body>');s=s[:k]+goal+s[k:]
open(sys.argv[2],'w',encoding='utf8').write(s);print('final',hashlib.sha256(s.encode('utf8')).hexdigest())
