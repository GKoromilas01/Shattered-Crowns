#!/usr/bin/env python3
"""0.99.15: patch of exact 0.99.14 index.html. Keep upgrade hidden until rich (cost raised), shadow-start mitigation, constant file-music volume, start banner flag."""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read()
esc=lambda t: json.dumps(t)[1:-1]
def rep(old,new,escaped=False):
    global s
    o,n=(esc(old),esc(new)) if escaped else (old,new)
    assert s.count(o)==1,(s.count(o),old[:70]); s=s.replace(o,n)
rep("window.scGameVersion='0.99.14'","window.scGameVersion='0.99.15'")
# upgrade cost
rep("if(stone<100||gold<80)return msg('Reinforcing costs 100 stone and 80 gold.');stone-=100;gold-=80;","if(stone<250||gold<300)return msg('Reinforcing costs 250 stone and 300 gold.');stone-=250;gold-=300;")
rep("upgradeKeep:{gold:80,stone:100}","upgradeKeep:{gold:300,stone:250}")
rep("Reinforce Keep (100 stone, 80 gold)","Reinforce Keep (250 stone, 300 gold)")
# music: constant file-track volume
rep("fileEl.volume=Math.min(1,Math.max(0,settings.volume/100*(music?.gain.value||0)*.55));","fileEl.volume=Math.min(1,Math.max(0,settings.volume/100*((!fileEl.paused&&!fileEl.ended)?1.2:(music?.gain.value||0))*.55));")
# shadow start mitigation
rep("if (nframe === 60 || nframe === 240 || nframe === 900) {","if ('intensity' in sun.shadow) sun.shadow.intensity = nframe < 90 ? 0 : Math.min(.62, (nframe - 90) / 60 * .62); if (nframe === 60 || nframe === 240 || nframe === 900) {",True)
add='''<script id="sc9915Script">(()=>{const n=id=>Number(document.getElementById(id)?.textContent||0);const rich=()=>n('resGold')>=400&&n('resStone')>=300;const upd=()=>{try{const show=rich();document.querySelectorAll('#sc140Commands button,#scContextActions button,#upgradeKeep,button[data-command="upgradeKeep"]').forEach(b=>{const isUp=b.id==='upgradeKeep'||b.dataset.command==='upgradeKeep'||/^\\s*(🛡️)?\\s*Upgrade( Keep)?\\s*$/.test(b.textContent||'');if(isUp)b.style.display=show?'':'none';});}catch(_){}
try{const sb=document.getElementById('scStartBanner');const k=window.scCampaign&&window.scCampaign.status&&window.scCampaign.status().originId;const u=window.SC_FLAGS&&window.SC_FLAGS[k];}catch(_){}};setInterval(upd,400);upd();window.sc9915Check=upd;
const ST=()=>{try{const sb=document.getElementById('scStartBanner');if(!sb||sb.dataset.f)return;const sel=window.sc995Atlas&&window.sc995Atlas.selected&&window.sc995Atlas.selected();const id=(typeof sel==='string'?sel:sel&&sel.id)||(window.scCampaign&&window.scCampaign.status&&window.scCampaign.status().originId);const u=window.SC_FLAGS&&window.SC_FLAGS[id];if(!u)return;sb.dataset.f='1';sb.innerHTML='<img alt="" src="'+u+'" style="display:block;width:150px;max-width:100%;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.5)">';}catch(_){}};setInterval(ST,500);})();</script>'''
assert s.count('</body>')==1
s=s.replace('</body>',add+'</body>')
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
