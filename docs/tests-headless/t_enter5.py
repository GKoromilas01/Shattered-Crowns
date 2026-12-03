from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--allow-file-access-from-files"])
    pg=b.new_page(viewport={'width':1100,'height':620})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:errs.append('C:'+m.text[:200]) if m.type in('error','warning') else None)
    pg.goto('file:///tmp/z/index.html',timeout=240000)
    pg.wait_for_selector('#sc50New',timeout=200000,state='attached'); time.sleep(8)
    print('loaded',flush=True)
    pg.screenshot(path='/tmp/load.png',timeout=150000) if False else None; pg.evaluate("document.getElementById('sc50New').click()"); time.sleep(2)
    pg.evaluate("document.getElementById('sc50Enter').click()"); time.sleep(6)
    print(pg.evaluate("[document.getElementById('scKingdomPanel').open,getComputedStyle(document.getElementById('scKingdomPanel')).visibility,document.getElementById('sc1310Welcome').hidden,document.documentElement.className]"),flush=True)
    print(errs[:10],flush=True)
    try: pg.screenshot(path='/tmp/enter.png',timeout=150000); print('shot')
    except Exception as e: print('noshot')
    b.close()
