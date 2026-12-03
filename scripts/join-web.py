#!/usr/bin/env python3
"""Reverse of split-web.py: join webdir (index.html + data/*) back into one self-contained index.html.
Usage: join-web.py webdir out.html. The single-file build is the owner's ZIP / file:// version."""
import sys,re
d,out=sys.argv[1:3]
h=open(d+'/index.html',encoding='utf-8').read()
for sid,fn in [('sc73Glb','glb.txt'),('sc73People','people.txt'),('sc47Media','media.json')]:
    m=re.search(r'(<script id="%s"[^>]*>)</script><script>\(function\(i,u\).*?</script>'%sid,h,re.S); assert m,sid
    data=open('%s/data/%s'%(d,fn),encoding='utf-8').read()
    h=h[:m.start()]+m.group(1)+data+'</script>'+h[m.end():]
open(out,'w',encoding='utf-8').write(h)
