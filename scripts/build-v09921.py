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
open(sys.argv[2],'w',encoding='utf8').write(s);print(hashlib.sha256(s.encode('utf8')).hexdigest(), s.count('after 45'))
