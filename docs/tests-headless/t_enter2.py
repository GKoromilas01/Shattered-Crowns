from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader"])
    pg=b.new_page(viewport={'width':1280,'height':720})
    pg.goto('http://localhost:8766/index.html',timeout=240000)
    time.sleep(40)
    pg.evaluate("""()=>{window.__m=[];const w=document.getElementById('sc1310Welcome');new MutationObserver(l=>{for(const r of l)window.__m.push([Math.round(performance.now()),r.type,r.attributeName||'',r.target.id||r.target.tagName,r.addedNodes.length,r.removedNodes.length])}).observe(w,{childList:true,subtree:true,attributes:true})}""")
    time.sleep(3)
    m=pg.evaluate("window.__m"); print('idle',len(m)); [print(x) for x in m[:15]]
    pg.evaluate("document.getElementById('sc50New').click()"); time.sleep(3)
    m=pg.evaluate("window.__m"); print('after new',len(m)); [print(x) for x in m[-20:]]
    print(pg.evaluate("[...document.querySelectorAll('#sc1310Welcome button')].filter(b=>b.offsetParent).map(b=>b.id)"))
    b.close()
