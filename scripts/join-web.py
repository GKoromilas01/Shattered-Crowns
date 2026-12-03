#!/usr/bin/env python3
"""Reverse of split-web.py: join webdir (index.html + data/*) back into one self-contained index.html.
Usage: join-web.py webdir out.html. The single-file build is the owner's ZIP / file:// version."""
import sys,re,json,base64
from pathlib import Path
d,out=sys.argv[1:3]
h=open(d+'/index.html',encoding='utf-8').read()
for sid,fn in [('sc73Glb','glb.txt'),('sc73People','people.txt'),('sc47Media','media.json')]:
    m=re.search(r'(<script id="%s"[^>]*>)</script><script>\(function\(i,u\).*?</script>'%sid,h,re.S)
    if not m and sid=='sc47Media': continue
    assert m,sid
    data=open('%s/data/%s'%(d,fn),encoding='utf-8').read()
    h=h[:m.start()]+m.group(1)+data+'</script>'+h[m.end():]
m=re.search(r'(<script id="sc47Media"[^>]*>)(.*?)</script>',h,re.S)
media=json.loads(m.group(2))
for kind,entries in media.items():
    for key,url in entries.items():
        if url.startswith('data:'): continue
        if not re.fullmatch(r'media/(music|video)/[A-Za-z0-9_-]+\.(mp3|webm)',url): raise ValueError('Unexpected media path')
        mime='video/webm' if kind=='video' else 'audio/mpeg'
        entries[key]='data:'+mime+';base64,'+base64.b64encode((Path(d)/url).read_bytes()).decode()
h=h[:m.start()]+m.group(1)+json.dumps(media,separators=(',',':'))+'</script>'+h[m.end():]
open(out,'w',encoding='utf-8').write(h)
