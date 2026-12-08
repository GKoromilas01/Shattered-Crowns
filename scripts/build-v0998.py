#!/usr/bin/env python3
"""0.99.8: patch of the EXACT accepted 0.99.7 index.html (sha256 34e197c2...a381c). Usage: build-v0998.py in.html out.html
Adds per-culture colour accents on the six-homelands screen (style + MutationObserver script before </body>) and bumps scGameVersion."""
import sys,hashlib
s=open(sys.argv[1],encoding='utf8').read()
assert hashlib.sha256(s.encode('utf8')).hexdigest()=='34e197c2ee505207d272dd8369eb63590cdd766f6b7c2cfd559aed1f9c381a3c','input is not exact 0.99.7'
assert s.count("window.scGameVersion='0.99.7'")==1 and s.count('</body>')==1
cols={'Romans':('#c0504a','#4a2a2c','#2b1a1f'),'Celts':('#5fb36f','#213f2b','#14281d'),'Arabs':('#d9a43a','#4d3b1a','#2c2210'),'Vikings':('#6fa3d9','#243a52','#16242f'),'Greeks':('#4fb8c6','#1e4650','#12292f'),'Chinese':('#d9566f','#4f2230','#2d141c')}
css='<style id="sc998Style">#sc995Card[data-culture]{transition:background .25s,border-color .25s}'
for k,(a,b,c) in cols.items():
    css+=f'#sc995Card[data-culture="{k}"]{{border-color:{a};background:linear-gradient(145deg,{b},{c});--sc998card:{a}}}.sc995Flag[data-culture="{k}"]{{--sc998:{a}}}'
css+='.sc995Flag[data-culture]{filter:drop-shadow(0 0 5px var(--sc998,#fff))}.sc995Flag[data-culture][aria-pressed="true"]{filter:drop-shadow(0 0 11px var(--sc998,#fff)) drop-shadow(0 0 3px var(--sc998,#fff))}#sc995Card[data-culture] #sc995Begin{box-shadow:0 0 0 2px var(--sc998card,transparent)}</style>'
js="<script id=\"sc998Script\">(()=>{const card=document.getElementById('sc995Card');if(!card)return;const set=()=>{const e=card.querySelector('.sc995Eyebrow'),t=e?e.textContent.split('\\u00b7')[0].trim():'';const known=['Romans','Celts','Arabs','Vikings','Greeks','Chinese'];if(known.includes(t)){if(card.dataset.culture!==t)card.dataset.culture=t;}else if(card.dataset.culture)delete card.dataset.culture;};new MutationObserver(set).observe(card,{childList:true,subtree:true,characterData:true});set();})();</script>"
s=s.replace("window.scGameVersion='0.99.7'","window.scGameVersion='0.99.8'").replace('</body>',css+js+'</body>')
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest())
