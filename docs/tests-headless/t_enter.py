from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader"])
    pg=b.new_page(viewport={'width':1280,'height':720})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));pg.on('console',lambda m:errs.append('C:'+m.text[:150]) if m.type=='error' else None)
    pg.goto('http://localhost:8766/index.html',timeout=240000)
    time.sleep(45)
    st=lambda:pg.evaluate("[document.documentElement.className,[...document.querySelectorAll('#sc1310Welcome button')].filter(b=>b.offsetParent).map(b=>b.id+':'+b.textContent.trim()+(b.disabled?'(dis)':'')).join('|'),!!document.getElementById('sc83Cover'),(document.getElementById('sc1310Welcome')||{}).hidden]")
    print('0',st())
    try:
        pg.fill('input',  'Test', timeout=3000)
    except Exception as e: print('fill',str(e)[:80])
    pg.click('text=New Game',timeout=5000); time.sleep(3); print('1',st())
    pg.click('#sc50Enter',timeout=5000)
    for i in range(6):
        time.sleep(2); print('2',i,st())
    pg.screenshot(path='/tmp/enter.png')
    print(errs[:8])
    b.close()
