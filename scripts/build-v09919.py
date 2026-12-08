#!/usr/bin/env python3
"""0.99.19: every city gets enough wood/stone/gold near the keep (top-up of sparse presets) + 4th goal 'Gather stone'. argv: in out"""
import sys,hashlib
s=open(sys.argv[1],encoding='utf8').read()
def rep(old,new):
    global s
    assert s.count(old)==1,(s.count(old),old[:70]); s=s.replace(old,new)
rep("window.scGameVersion='0.99.18'","window.scGameVersion='0.99.19'")
rep(" {const kept=[];for(const n of nodes)if(kept.every(o=>Math.hypot(n.x-o.x,n.y-o.y)>=n.radius+o.radius+2))kept.push(n);nodes=kept;}\n gold=p.gold;",
""" {const kept=[];for(const n of nodes)if(kept.every(o=>Math.hypot(n.x-o.x,n.y-o.y)>=n.radius+o.radius+2))kept.push(n);nodes=kept;}
 // v0.99.19: every city must have wood, stone and gold close to the keep (sparse presets such as Corinth/Al-Hira were short).
 {const need={tree:10,stone:6,gold:4};for(const t in need){const have=nodes.filter(n=>n.type===t);if(!have.length)continue;let tries=0,k=0;while(nodes.filter(n=>n.type===t).length<need[t]&&tries++<1500){const b=have[k++%have.length],a=(tries*2.399)%(Math.PI*2),r=36+(tries%9)*10,nx=b.x+Math.cos(a)*r,ny=b.y+Math.sin(a)*r;if(Math.hypot(nx-cx,ny-cy)>250||Math.hypot(nx-cx,ny-cy)<60)continue;if(nodes.some(o=>Math.hypot(nx-o.x,ny-o.y)<o.radius+16))continue;if(buildings.some(o=>Math.hypot(nx-o.x,ny-o.y)<42))continue;nodes.push({type:t,x:nx,y:ny,amount:Math.max(500,b.amount|0),radius:18,renew:0});}}}
 gold=p.gold;""")
# goal 4: gather stone
rep("{t:'Build a road',k:'road',n:1}];","{t:'Build a road',k:'road',n:1},{t:'Gather 20 stone',k:'stone',n:20}];")
rep("const cnt={house:0,farm:0,road:0},base={house:0,farm:0,road:0};","const cnt={house:0,farm:0,road:0,stone:0},base={house:0,farm:0,road:0,stone:0};let lastSt=null;window.sc9919Feed=function(v){if(lastSt!==null&&v>lastSt)cnt.stone+=v-lastSt;lastSt=v;if(based)adv()};")
rep("if(done||!ingame){","{const rs=document.getElementById('resStone');if(rs){const v=parseInt(rs.textContent.replace(/\\D/g,''),10);if(!isNaN(v))window.sc9919Feed(v)}}\n if(done||!ingame){")
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
