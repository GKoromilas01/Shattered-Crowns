#!/usr/bin/env python3
"""0.99.16: patch of exact 0.99.15 index.html. 3D canvas veil at start (hidden until terrain textures loaded, intro finished, >=150 frames and >=2.5 s; failsafe 8 s) to hide black-model/shadow flash; bigger worker belt."""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read()
esc=lambda t: json.dumps(t)[1:-1]
def rep(old,new,escaped=False):
    global s
    o,n=(esc(old),esc(new)) if escaped else (old,new)
    assert s.count(o)==1,(s.count(o),old[:70]); s=s.replace(o,n)
rep("window.scGameVersion='0.99.15'","window.scGameVersion='0.99.16'")
veil="try { if (!cv.__l) { cv.__l = 1; cv.__t0 = performance.now(); cv.__f0 = nframe; const rs = () => { cv.__t0 = performance.now(); cv.__f0 = nframe; cv.__shown = null; }; window.addEventListener('sc-city-started', rs); window.addEventListener('sc-city-restored', rs); } const intro = window.sc50Intro && window.sc50Intro.status && window.sc50Intro.status(); if (intro) { cv.__t0 = performance.now(); cv.__f0 = nframe; } const age = performance.now() - cv.__t0, ready = U.tG.value && U.tR.value && U.tD.value, show = (ready && !intro && nframe - cv.__f0 > 150 && age > 2500) || age > 8000; if (show !== cv.__shown) { cv.__shown = show; cv.style.transition = 'opacity .7s'; cv.style.opacity = show ? '1' : '0'; } } catch (_) { } "
rep("const dpr = display.pixelRatio, pw =", veil+"const dpr = display.pixelRatio, pw =",True)
rep("new THREE.TorusGeometry(3.1, .75, 6, 14), new THREE.MeshStandardMaterial({ color: cc, roughness: .7 })","new THREE.TorusGeometry(3.4, 1.15, 6, 14), new THREE.MeshStandardMaterial({ color: cc, roughness: .6, emissive: cc, emissiveIntensity: .35 })",True)
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
