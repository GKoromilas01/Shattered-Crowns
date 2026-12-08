#!/usr/bin/env python3
"""0.99.17: patch of exact 0.99.16 index.html. Veil shorter and 'sc73-painted' (which ends the intro/startup cover) is held until the veil says the world is ready; texture/shader pre-warm; stale governance calendar badge reset on launch (Year 765 bug)."""
import sys,json,hashlib
s=open(sys.argv[1],encoding='utf8').read()
esc=lambda t: json.dumps(t)[1:-1]
def rep(old,new,escaped=False):
    global s
    o,n=(esc(old),esc(new)) if escaped else (old,new)
    assert s.count(o)==1,(s.count(o),old[:70]); s=s.replace(o,n)
rep("window.scGameVersion='0.99.16'","window.scGameVersion='0.99.17'")
rep("const intro = window.sc50Intro && window.sc50Intro.status && window.sc50Intro.status(); if (intro) { cv.__t0 = performance.now(); cv.__f0 = nframe; } const age = performance.now() - cv.__t0, ready = U.tG.value && U.tR.value && U.tD.value, show = (ready && !intro && nframe - cv.__f0 > 150 && age > 2500) || age > 8000;",
    "const age = performance.now() - cv.__t0, ready = U.tG.value && U.tR.value && U.tD.value, show = (ready && nframe - cv.__f0 > 90 && age > 1200) || age > 6000; if (nframe === 5 || nframe === 40) { scene.traverse(ob => { const m = ob.material; for (const mm of (Array.isArray(m) ? m : m ? [m] : [])) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap']) if (mm[k] && renderer.initTexture) renderer.initTexture(mm[k]); }); renderer.compile(scene, cam); }",True)
# calendar reset: run before governance script reads it
assert s.count('<head>')>=1
i=s.index('<head>')+len('<head>')
s=s[:i]+"<script>try{localStorage.removeItem('sc_calendar_v110')}catch(e){}</script>"+s[i:]

rep("if(drawn&&!painted){painted=true;window.dispatchEvent(new Event('sc73-painted'))}","if(drawn&&!painted){const c=document.getElementById('sc73Gl');if(!window.__sc73D)window.__sc73D=performance.now();if(!c||c.__shown===true||performance.now()-window.__sc73D>9000){painted=true;window.__sc73D=0;window.dispatchEvent(new Event('sc73-painted'))}}")
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
