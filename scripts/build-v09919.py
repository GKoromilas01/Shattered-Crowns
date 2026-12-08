#!/usr/bin/env python3
"""0.99.19: every city gets enough wood/stone/gold near the keep (top-up of sparse presets) + 4th goal 'Gather stone'. argv: in out"""
import sys,hashlib
s=open(sys.argv[1],encoding='utf8').read()
def rep(old,new):
    global s
    assert s.count(old)==1,(s.count(old),old[:70]); s=s.replace(old,new)
rep("window.scGameVersion='0.99.18'","window.scGameVersion='0.99.19'")
rep("\nel('pause').textContent='Pause';el('liveOverview')","""
// v0.99.19: balanced resource profile per city (same total value, different emphasis); no basic may be missing.
if(scScenario==='city'){const BAL={'home':[8,10,4],'briar-4':[12,6,4],'saffron-3':[7,6,9],'briar-3':[11,8,3],'stormhaven-2':[8,8,6],'brookstead':[10,6,6]}[scOriginId];const K=buildings.find(b=>b.type==='keep');
 if(BAL&&K){const T=['tree','stone','gold'],AM={tree:700,stone:650,gold:750},cx=K.x,cy=K.y,dk=n=>Math.hypot(n.x-cx,n.y-cy);
  T.forEach((t,ti)=>{const want=BAL[ti];let mine=nodes.filter(n=>n.type===t).sort((a,b)=>dk(a)-dk(b));
   while(mine.length>want){const far=mine.pop();nodes.splice(nodes.indexOf(far),1);}
   const have=mine.slice();let tries=0,k=0;
   while(nodes.filter(n=>n.type===t).length<want&&tries++<2500){const b=have.length?have[k++%have.length]:{x:cx,y:cy},a=(tries*2.399)%(Math.PI*2),r=have.length?36+(tries%9)*10:90+(tries%12)*12,nx=b.x+Math.cos(a)*r,ny=b.y+Math.sin(a)*r,d=Math.hypot(nx-cx,ny-cy);
    if(d>250||d<60)continue;if(nodes.some(o=>Math.hypot(nx-o.x,ny-o.y)<o.radius+16))continue;if(buildings.some(o=>Math.hypot(nx-o.x,ny-o.y)<42))continue;nodes.push({type:t,x:nx,y:ny,amount:AM[t],radius:18,renew:0});}
   for(const n of nodes)if(n.type===t)n.amount=AM[t];});}}
el('pause').textContent='Pause';el('liveOverview')""")
# goal 4: gather stone
rep("{t:'Build a road',k:'road',n:1}];","{t:'Build a road',k:'road',n:1},{t:'Gather 20 stone',k:'stone',n:20}];")
rep("const cnt={house:0,farm:0,road:0},base={house:0,farm:0,road:0};","const cnt={house:0,farm:0,road:0,stone:0},base={house:0,farm:0,road:0,stone:0};let lastSt=null;window.sc9919Feed=function(v){if(lastSt!==null&&v>lastSt)cnt.stone+=v-lastSt;lastSt=v;if(based)adv()};")
rep("if(done||!ingame){","{const rs=document.getElementById('resStone');if(rs){const v=parseInt(rs.textContent.replace(/\\D/g,''),10);if(!isNaN(v))window.sc9919Feed(v)}}\n if(done||!ingame){")
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
