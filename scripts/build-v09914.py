#!/usr/bin/env python3
"""0.99.14 (flags-everywhere fix): patch of exact 0.99.13 index.html. Removes circular emblem top-right of selection card; replaces old crest shield on map pins with the Leonardo culture flag."""
import sys,hashlib
s=open(sys.argv[1],encoding='utf8').read()
assert s.count("window.scGameVersion='0.99.13'")==1
s=s.replace("window.scGameVersion='0.99.13'","window.scGameVersion='0.99.14'")
add='''<style id="sc9914Style">#sc997Emblem,.sc997Emblem{display:none!important}.sc995Flag .sc995Banner{display:none!important}.sc995Flag .sc9914Pin{display:block;width:38px;height:23px;object-fit:cover;border-radius:3px;border:1px solid #f1e4c7;box-shadow:0 1px 5px rgba(0,0,0,.6);margin:0 auto 2px}</style>
<script id="sc9914Script">(()=>{let busy=0;const run=()=>{if(busy)return;busy=1;try{document.querySelectorAll('.sc995Flag[data-sc995-start]').forEach(b=>{if(b.querySelector('.sc9914Pin'))return;const u=window.SC_FLAGS&&window.SC_FLAGS[b.dataset.sc995Start];if(!u)return;const i=document.createElement('img');i.className='sc9914Pin';i.alt='';i.src=u;b.insertBefore(i,b.firstChild);});}catch(_){}busy=0;};new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run();})();</script>'''
assert s.count('</body>')==1
s=s.replace('</body>',add+'</body>')
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
