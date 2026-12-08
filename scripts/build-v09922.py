#!/usr/bin/env python3
"""0.99.22: goal banner always visible (follows map top), 2 more goals (well, market), old 3-banner picker removed. argv: in out"""
import sys,hashlib
s=open(sys.argv[1],encoding='utf8').read()
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,(s.count(old),old[:70]); s=s.replace(old,new)
rep("window.scGameVersion='0.99.21'","window.scGameVersion='0.99.22'")
# goal banner follows the top of the map area (header height changes when the window is narrow / not fullscreen)
rep("if(done||!ingame){el.style.display='none';firstIn=0;return}","if(done||!ingame){el.style.display='none';firstIn=0;return}\n {const gl=document.getElementById('sc73Gl');const hb=document.getElementById('sc140Bar');const t=gl?gl.getBoundingClientRect().top:96;el.style.top=Math.max(40,Math.round(t)+8)+'px'}")
rep("z-index:900;display:none;","z-index:2000;display:none;")
# more goals
rep("{t:'Gather 20 stone',k:'stone',n:20}];","{t:'Gather 20 stone',k:'stone',n:20},{t:'Build a well',k:'well',n:1},{t:'Build a market',k:'market',n:1}];")
rep("const cnt={house:0,farm:0,road:0,stone:0},base={house:0,farm:0,road:0,stone:0};","const cnt={house:0,farm:0,road:0,stone:0,well:0,market:0},base={house:0,farm:0,road:0,stone:0,well:0,market:0};")
# old banner picker in the keep panel: the culture flag is the banner now
s=s.replace('<style id="sc9920Style">','<style id="sc9920Style">#sc65Banner{display:none!important}',1)
assert '#sc65Banner{display:none' in s

# ---- music: all 21 tracks play (random start + shuffle bag) instead of always host/byzantine/celtic ----
rep("function scPickNext(cur){return (cur+1)%playlistTracks.length;}","let scBag=[];function scPickNext(cur){const n=playlistTracks.length;if(!scBag.length){scBag=[...Array(n).keys()].filter(i=>i!==cur);for(let i=scBag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[scBag[i],scBag[j]]=[scBag[j],scBag[i]]}}return scBag.shift();}")
rep("playlistStart=null;playlistIndex=0;playlistFading=false;musicStyle=value;","playlistStart=null;playlistIndex=Math.floor(Math.random()*playlistTracks.length);scBag=[];playlistFading=false;musicStyle=value;")
# ---- goal: read your ruler's tale (version check) ----
rep("const goals=[{t:'Build 2 houses',k:'house',n:2}","const goals=[{t:'Click your ruler\\u2019s name (bottom left) to read his tale',k:'tale',n:1},{t:'Build 2 houses',k:'house',n:2}")
rep("const cnt={house:0,farm:0,road:0,stone:0,well:0,market:0},base={house:0,farm:0,road:0,stone:0,well:0,market:0};","const cnt={tale:0,house:0,farm:0,road:0,stone:0,well:0,market:0},base={tale:0,house:0,farm:0,road:0,stone:0,well:0,market:0};window.addEventListener('sc9922-tale',()=>{cnt.tale++;if(based)adv()});")
rep("const tale=id=>{const r=R[id];if(!r)return;close();","const tale=id=>{const r=R[id];if(!r)return;close();window.dispatchEvent(new Event('sc9922-tale'));")
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
