#!/usr/bin/env python3
"""0.99.13: patch of exact 0.99.12 index.html. Leonardo culture flags (5 of 6; Chinese pending) on keep flag, house pennants, selection card and village label. argv: in out flags.js"""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read(); flags=open(sys.argv[3],encoding='utf8').read()
esc=lambda t: json.dumps(t)[1:-1]
def rep(old,new):
    global s
    assert s.count(esc(old))==1,(s.count(esc(old)),old[:70]); s=s.replace(esc(old),esc(new))
assert s.count("window.scGameVersion='0.99.12'")==1
s=s.replace("window.scGameVersion='0.99.12'","window.scGameVersion='0.99.13'")
rep("} catch (_) { } pole.position.set(0, 35, 96); cloth.position.set(16, 60, 96);","} catch (_) { } try { const fid = window.scCampaign.status().originId, fu = window.SC_FLAGS && window.SC_FLAGS[fid]; if (fu) { const fi = new Image(); fi.onload = () => { const t2 = new THREE.Texture(fi); t2.colorSpace = THREE.SRGBColorSpace; t2.needsUpdate = true; cloth.material.map = t2; cloth.material.color.set(0xffffff); cloth.material.needsUpdate = true; }; fi.src = fu; } } catch (_) { } pole.position.set(0, 35, 96); cloth.position.set(19, 60, 96);")
rep("new THREE.PlaneGeometry(30, 18, 6, 1)","new THREE.PlaneGeometry(36, 21.6, 6, 1)")
rep("const x = p.getX(i) + 15; p.setZ(i, Math.sin(t + x * .35) * (x / 30) * 3);","const x = p.getX(i) + 18; p.setZ(i, Math.sin(t + x * .35) * (x / 36) * 3);")
rep("hp.castShadow = true; e.root.add(hp); e.root.add(hcl); e.pen = hcl;","hp.castShadow = true; e.root.add(hp); e.root.add(hcl); e.pen = hcl; try { const hid = window.scCampaign.status().originId, hu = window.SC_FLAGS && window.SC_FLAGS[hid]; if (hu) { const hi = new Image(); hi.onload = () => { const t3 = new THREE.Texture(hi); t3.colorSpace = THREE.SRGBColorSpace; t3.needsUpdate = true; hcl.material.map = t3; hcl.material.color.set(0xffffff); hcl.material.needsUpdate = true; }; hi.src = hu; } } catch (_) { }")
rep("n.material = tintMat(n.material, cc, type === 'worker' ? .9 : .55); });","n.material = tintMat(n.material, cc, type === 'worker' ? .6 : .55); }); if (cc && type === 'worker') { const belt = new THREE.Mesh(new THREE.TorusGeometry(3.1, .75, 6, 14), new THREE.MeshStandardMaterial({ color: cc, roughness: .7 })); belt.rotation.x = Math.PI / 2; belt.position.y = PH * .5; belt.castShadow = true; holder.add(belt); }")
# pill thumb
old="d.innerHTML='<i style=\"background:'+(C[v.id]||'#fff')+'\"></i>'+v.city"
assert s.count(old)==1
s=s.replace(old,"d.innerHTML=(window.SC_FLAGS&&window.SC_FLAGS[v.id]?'<img src=\"'+window.SC_FLAGS[v.id]+'\" style=\"height:16px;width:26px;border-radius:2px;margin-right:6px;vertical-align:middle\">':'<i style=\"background:'+(C[v.id]||'#fff')+'\"></i>')+v.city")
card="""<style id="sc9913Style">.sc9913Flag{display:block;width:100%;max-width:230px;margin:10px auto 6px;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.5)}</style>
<script id="sc9913Script">(()=>{const ID={Romans:'home',Celts:'briar-4',Arabs:'saffron-3',Vikings:'briar-3',Greeks:'stormhaven-2',Chinese:'brookstead'};let busy=0;const add=()=>{if(busy)return;busy=1;try{document.querySelectorAll('.sc995Card[data-culture]').forEach(c=>{const id=ID[c.dataset.culture];if(!id||!window.SC_FLAGS||!window.SC_FLAGS[id])return;const old=c.querySelector('.sc9913Flag');if(old&&old.dataset.k===id)return;if(old)old.remove();const im=document.createElement('img');im.className='sc9913Flag';im.dataset.k=id;im.alt='Culture flag';im.src=window.SC_FLAGS[id];const f=c.querySelector('.sc995Facts');if(f)f.before(im);else c.appendChild(im);});}catch(_){}busy=0;};new MutationObserver(add).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-culture']});add();})();</script>"""
assert s.count('</body>')==1
s=s.replace('</body>','<script id="sc9913Flags">'+flags+'</script>'+card+'</body>')
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
