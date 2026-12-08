#!/usr/bin/env python3
"""0.99.21: deposits regrow slowly (owner: 10,000 for Keep upgrade must take a long time). argv: in out"""
import sys,hashlib
s=open(sys.argv[1],encoding='utf8').read()
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,(s.count(old),old[:70]); s=s.replace(old,new)
rep("window.scGameVersion='0.99.20'","window.scGameVersion='0.99.21'")
rep("if(n.renew>=45){n.amount=n.type==='tree'?240:n.type==='gold'?300:260;n.renew=0;}","if(n.renew>=600){n.amount=n.type==='tree'?200:n.type==='gold'?160:200;n.renew=0;}")
s=s.replace("recover after 45 seconds","regrow slowly (about 10 game minutes)").replace("recover after 45 simulation seconds","regrow slowly (about 10 game minutes)")

# ---- fix: tale modal must be in the browser top layer (the start screen is a modal layer above any z-index) ----
rep('modal.addEventListener("click",e=>{if(e.target===modal||e.target.tagName==="BUTTON")close()});document.body.append(modal)};','modal.addEventListener("click",e=>{if(e.target===modal||e.target.tagName==="BUTTON")close()});modal.style.setProperty("visibility","visible","important");modal.style.setProperty("display","flex","important");const dlg=document.querySelector("dialog[open]");if(dlg){dlg.append(modal)}else{modal.setAttribute("popover","manual");document.body.append(modal);try{modal.showPopover()}catch(_){}}};')
rep('#sc9920Tale{position:fixed;inset:0;','#sc9920Tale{position:fixed;visibility:visible!important;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;color:inherit;overflow:auto;')

rep('window.sc9920Tale=tale;','window.sc9920Tale=tale;document.addEventListener("cancel",e=>{if(modal){e.preventDefault();close()}},true);')

rep('document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal)close()});','document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal){e.preventDefault();e.stopPropagation();close()}},true);')
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest(), s.count('after 45'))
