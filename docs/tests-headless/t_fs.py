from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1366,'height':768});pg.set_default_timeout(200000)
    pg.goto('http://localhost:8766/index.html',wait_until='commit',timeout=240000)
    t0=time.time();seen=[]
    while time.time()-t0<240:
        try:
            r=pg.evaluate("(()=>{const f=document.getElementById('sc74FsBtn');const e=document.getElementById('sc50Entry');return [f?getComputedStyle(f).display:'nofs', !!document.getElementById('sc74Boot'), e?(e.offsetParent!==null):'noentry']})()")
        except Exception as ex: r=['err']
        if not seen or seen[-1][1]!=r: seen.append((round(time.time()-t0),r)); print(seen[-1],flush=True)
        if r[0]=='block' and r[1] is False: break
        time.sleep(1)
    b.close()
