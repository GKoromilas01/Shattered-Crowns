#!/usr/bin/env python3
"""0.99.17: patch of exact 0.99.16 index.html. Veil no longer re-waits after intro (frames render under the intro film), shorter; texture/shader pre-warm; stale governance calendar badge reset on launch (Year 765 bug)."""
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

load="""<style id="sc9917Style">#sc9917Load{position:fixed;inset:0;background:#000;color:#f1e4c7;z-index:100000;display:none;flex-direction:column;align-items:center;justify-content:center;font:600 22px Georgia,serif;letter-spacing:.06em}#sc9917Load.on{display:flex}#sc9917Load i{display:block;width:260px;height:6px;margin-top:18px;border:1px solid #b49962;border-radius:4px;overflow:hidden}#sc9917Load i::after{content:"";display:block;width:40%;height:100%;background:#d6b66e;animation:sc9917Bar 1.4s ease-in-out infinite}@keyframes sc9917Bar{0%{margin-left:-40%}100%{margin-left:100%}}</style><div id="sc9917Load">Loading game…<i></i></div><script id="sc9917Script">(()=>{const el=document.getElementById('sc9917Load');let started=0,t0=0;const go=()=>{started=1;t0=performance.now()};window.addEventListener('sc-city-started',go);window.addEventListener('sc-city-restored',go);setInterval(()=>{try{const intro=window.sc50Intro&&window.sc50Intro.status&&window.sc50Intro.status();const c=document.getElementById('sc73Gl');const shown=c&&c.__shown===true;if(shown||performance.now()-t0>9000)started=0;el.classList.toggle('on',!!started&&!intro);}catch(_){}},100);})();</script>"""
assert s.count('</body>')==1
s=s.replace('</body>',load+'</body>')
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
