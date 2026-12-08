#!/usr/bin/env python3
"""0.99.12: patch of exact 0.99.11 index.html: house pennants in culture colour, stronger worker clothes tint, clickable village pill."""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read()
esc=lambda t: json.dumps(t)[1:-1]
def rep(old,new):
    global s
    assert s.count(esc(old))==1,(s.count(esc(old)),old[:70]); s=s.replace(esc(old),esc(new))
assert s.count("window.scGameVersion='0.99.11'")==1
s=s.replace("window.scGameVersion='0.99.11'","window.scGameVersion='0.99.12'")
rep("const tintMat = (m, c) => { const k = m.uuid + '|' + c; let t = tintCache.get(k); if (!t) { t = m.clone(); t.color = new THREE.Color(0xffffff).lerp(new THREE.Color(c), .55);","const tintMat = (m, c, a = .55) => { const k = m.uuid + '|' + c + '|' + a; let t = tintCache.get(k); if (!t) { t = m.clone(); t.color = new THREE.Color(0xffffff).lerp(new THREE.Color(c), a);")
rep("n.material = tintMat(n.material, cc);","n.material = tintMat(n.material, cc, type === 'worker' ? .9 : .55);")
rep("mkBuilding, (e, b) => { if (b.type === 'keep'","mkBuilding, (e, b) => { if (b.type === 'house' && b.team === 0 && !e.pen) { const hc = cultCol(); if (hc) { const hp = new THREE.Mesh(new THREE.CylinderGeometry(.5, .6, 24, 5), MAT.wood), hcl = new THREE.Mesh(new THREE.PlaneGeometry(9, 5.5, 3, 1), new THREE.MeshStandardMaterial({ color: hc, side: THREE.DoubleSide, roughness: .8 })); hp.position.set(-8, 34, 6); hcl.position.set(-3.5, 43, 6); hp.castShadow = true; e.root.add(hp); e.root.add(hcl); e.pen = hcl; } else e.pen = true; } if (e.pen && e.pen.geometry) { const t2 = performance.now() / 300, p2 = e.pen.geometry.attributes.position; for (let i = 0; i < p2.count; i++) { const x2 = p2.getX(i) + 4.5; p2.setZ(i, Math.sin(t2 + x2 * .8) * (x2 / 9) * 1.4); } p2.needsUpdate = true; } if (b.type === 'keep'")
old1="pointer-events:none;display:none}#sc9910Village i";assert s.count(old1)==1;s=s.replace(old1,"pointer-events:auto;cursor:pointer;display:none}#sc9910Village i")
old2="d.id='sc9910Village';document.body.append(d);";assert s.count(old2)==1;s=s.replace(old2,"d.id='sc9910Village';d.title='Open the world map';d.addEventListener('click',()=>{try{window.sc995Atlas.open();}catch(_){}});document.body.append(d);")
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
