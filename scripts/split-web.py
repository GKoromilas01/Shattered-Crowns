#!/usr/bin/env python3
"""Split the single-file index.html into a web build: a small index.html plus data/*.{txt,json}.
GitHub rejects files >100 MB; GitHub Pages sites are limited to ~1 GB. Usage: split-web.py index.html outdir version
The ZIP for the owner stays the single-file index.html (works from file://)."""
import sys,os,re
src,out,ver=sys.argv[1:4]
h=open(src,encoding='utf-8').read()
os.makedirs(out+'/data',exist_ok=True)
for sid,fn in [('sc73Glb','glb.txt'),('sc73People','people.txt'),('sc47Media','media.json')]:
    m=re.search(r'(<script id="%s"[^>]*>)'%sid,h); assert m,sid
    s=m.end(); e=h.index('</script>',s)
    open('%s/data/%s'%(out,fn),'w',encoding='utf-8').write(h[s:e])
    fill="<script>(function(i,u){var x=new XMLHttpRequest();x.open('GET',u,false);x.send();if(x.status&&x.status!==200)throw new Error('missing '+u);document.getElementById(i).textContent=x.responseText})('%s','data/%s?v=%s')</script>"%(sid,fn,ver)
    h=h[:s]+'</script>'+fill+h[e+9:]
open(out+'/index.html','w',encoding='utf-8').write(h)
for r,_,fs in os.walk(out):
    for f in fs: print(os.path.join(r,f),os.path.getsize(os.path.join(r,f))//10**6,'MB')
