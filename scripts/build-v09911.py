#!/usr/bin/env python3
"""0.99.11: patch of exact 0.99.10 index.html: crest on the keep flag; shadow-map refresh shortly after start (dark-rectangle / black-trees glitch mitigation)."""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read()
esc=lambda t: json.dumps(t)[1:-1]
def rep(old,new):
    global s
    assert s.count(esc(old))==1,(s.count(esc(old)),old[:70]); s=s.replace(esc(old),esc(new))
assert s.count("window.scGameVersion='0.99.10'")==1
s=s.replace("window.scGameVersion='0.99.10'","window.scGameVersion='0.99.11'")
rep("pole.position.set(0, 35, 96); cloth.position.set(16, 60, 96);","""try { const st = (window.sc995Atlas.starts() || []).find(x => x.id === window.scCampaign.status().originId), cvs = document.createElement('canvas'); cvs.width = 150; cvs.height = 90; const g2 = cvs.getContext('2d'), hex = '#' + new THREE.Color(fc).getHexString(); g2.fillStyle = hex; g2.fillRect(0, 0, 150, 90); g2.strokeStyle = '#f1e6c3'; g2.lineWidth = 6; g2.strokeRect(3, 3, 144, 84); const tex = new THREE.CanvasTexture(cvs); tex.colorSpace = THREE.SRGBColorSpace; cloth.material.map = tex; cloth.material.color.set(0xffffff); cloth.material.needsUpdate = true; if (st) { const im = new Image(), svg = window.scKingdomUI.bannerFor(st.crest); im.onload = () => { g2.drawImage(im, 45, 5, 60, 80); tex.needsUpdate = true; }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.includes('xmlns') ? svg : svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')); } } catch (_) { } pole.position.set(0, 35, 96); cloth.position.set(16, 60, 96);""")
rep("const dpr = display.pixelRatio, pw =","if (nframe === 60 || nframe === 240 || nframe === 900) { if (sun.shadow.map) sun.shadow.map.dispose(); sun.shadow.map = null; }\n    const dpr = display.pixelRatio, pw =")
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
