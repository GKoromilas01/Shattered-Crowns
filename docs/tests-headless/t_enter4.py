from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader"])
    pg=b.new_page(viewport={'width':1280,'height':720})
    pg.goto('http://localhost:8766/index.html',timeout=240000)
    pg.wait_for_selector('#sc50New',timeout=150000,state='attached'); time.sleep(3)
    pg.evaluate("document.getElementById('sc50New').click()"); time.sleep(.5)
    print('cover',pg.evaluate("!!document.getElementById('sc83Cover')"),flush=True)
    pg.evaluate("document.getElementById('sc50Enter').click()"); time.sleep(4)
    print('dialog',pg.evaluate("document.getElementById('scKingdomPanel').open"),flush=True)
    pg.screenshot(path='/tmp/enter.png')
    b.close()
