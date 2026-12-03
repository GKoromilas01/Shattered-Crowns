from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]')
    pg.evaluate("document.getElementById('scIdentityStart').click()");pg.wait_for_timeout(50000)
    print('popup',pg.evaluate("!!document.getElementById('sc88Farm')"),flush=True)
    pg.screenshot(path='/tmp/pop.png',timeout=120000)
    pg.evaluate("[...document.querySelectorAll('#sc88Cards button')][1].click()")
    time.sleep(6)
    print('after',pg.evaluate("JSON.stringify({pop:!!document.getElementById('sc88Farm'),type:window.scFarmType(window.scHoverBuildings.find(x=>x.type==='farm')),fields:[...window.sc73Hunt.fields.keys()],rz:[...window.sc73Hunt.fields.values()].map(f=>f.g.rotation.z)})"),flush=True)
    pg.evaluate("(()=>{const b=window.scHoverBuildings.find(x=>x.type==='farm');window.sc73.focus(b.x,b.y+40)})()");time.sleep(4)
    pg.screenshot(path='/tmp/pop2.png',timeout=120000);print('ERR',errs[:3]);b.close()
