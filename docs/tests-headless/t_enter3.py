from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader"])
    pg=b.new_page(viewport={'width':1280,'height':720})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto('http://localhost:8766/index.html',timeout=240000)
    time.sleep(40)
    pg.evaluate("document.getElementById('sc50New').click()"); time.sleep(3)
    pg.evaluate("document.getElementById('sc50Enter').click()")
    for i in range(12):
        time.sleep(3)
        print(i,flush=True) or print(pg.evaluate("[document.documentElement.className,(document.getElementById('sc1310Welcome')||{}).hidden,!!document.getElementById('sc83Cover'),!!document.fullscreenElement,typeof window.scKingdomUI,document.querySelectorAll('dialog[open]').length]"))
    print(errs)
    pg.screenshot(path='/tmp/enter.png')
    b.close()
