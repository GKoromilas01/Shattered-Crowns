#!/usr/bin/env python3
"""0.99.10: patch of exact 0.99.9 index.html: village name pill, side rings under soldiers/archers, culture flag at the keep."""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read()
esc=lambda t: json.dumps(t)[1:-1]
def rep(old,new):
    global s
    assert s.count(esc(old))==1,(s.count(esc(old)),old[:70]); s=s.replace(esc(old),esc(new))
assert s.count("window.scGameVersion='0.99.9'")==1
s=s.replace("window.scGameVersion='0.99.9'","window.scGameVersion='0.99.10'")
rep("const root = new Group(); root.add(g); return { root, g, r, px: u.x,","const root = new Group(); root.add(g); if (u.type !== 'worker') { const rc = u.team === 1 ? 0xe02a2a : (cultCol() || 0x3a7bd5), ring = new THREE.Mesh(new THREE.RingGeometry(5.2, 6.8, 28), new THREE.MeshBasicMaterial({ color: rc, transparent: true, opacity: .9, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .5; root.add(ring); } return { root, g, r, px: u.x,")
rep("mkBuilding, (e, b) => { e.gy = footY(","mkBuilding, (e, b) => { if (b.type === 'keep' && b.team === 0 && !e.flag) { const fc = cultCol() || 0x3a7bd5, pole = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 70, 6), MAT.wood), cloth = new THREE.Mesh(new THREE.PlaneGeometry(30, 18, 6, 1), new THREE.MeshStandardMaterial({ color: fc, side: THREE.DoubleSide, roughness: .8 })); pole.position.set(0, 35, 96); cloth.position.set(16, 60, 96); cloth.castShadow = true; pole.castShadow = true; e.root.add(pole); e.root.add(cloth); e.flag = cloth; } if (e.flag) { const t = performance.now() / 400, p = e.flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 15; p.setZ(i, Math.sin(t + x * .35) * (x / 30) * 3); } p.needsUpdate = true; } e.gy = footY(")
# village pill
pill="""<style id="sc9910Style">#sc9910Village{position:fixed;left:8px;top:198px;z-index:30;padding:4px 10px;border:1px solid #d8bc81;border-radius:12px;background:rgba(20,40,34,.85);color:#f1e6c3;font:600 12px system-ui,sans-serif;pointer-events:none;display:none}#sc9910Village i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:middle}</style>
<script id="sc9910Script">(()=>{const C={'home':'#9a4fa8','briar-4':'#5fb36f','saffron-3':'#d9a43a','briar-3':'#6fa3d9','stormhaven-2':'#4fb8c6','brookstead':'#d9566f'};const d=document.createElement('div');d.id='sc9910Village';document.body.append(d);const upd=()=>{try{const st=window.scCampaign.status(),w=document.getElementById('sc1310Welcome'),v=(window.sc995Atlas.starts()||[]).find(x=>x.id===st.originId);if(v&&st.scenario==='city'&&w&&w.hidden){d.innerHTML='<i style="background:'+(C[v.id]||'#fff')+'"></i>'+v.city+' \\u00b7 '+v.culture;d.style.display='block';}else d.style.display='none';}catch(_){d.style.display='none';}};setInterval(upd,1500);upd();})();</script>"""
assert s.count('</body>')==1
s=s.replace('</body>',pill+'</body>')
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
