from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]')
    pg.evaluate("document.getElementById('scIdentityStart').click()");pg.wait_for_timeout(50000)
    time.sleep(8)
    pg.evaluate("document.getElementById('sc88Farm')&&document.getElementById('sc88Farm').remove()")
    print(pg.evaluate("(()=>{const f=window.scHoverBuildings.find(x=>x.type==='farm');const k='shattered-crowns-farmtype-v1';const id=String(window.scCitySave&&window.scCitySave.status().cityId||'');const all=JSON.parse(localStorage.getItem(k)||'{}');all[id]=Object.assign({},all[id],{[f.id]:'animals'});localStorage.setItem(k,JSON.stringify(all));return 'set'})()"),flush=True)
    time.sleep(8)
    for i in range(6):
        print(pg.evaluate("(()=>{const h=[...window.sc73Hunt.herds.values()][0]||[];const d=window.sc73Hunt.fauna().list.filter(a=>a.k==='deer').slice(0,1);return JSON.stringify({sheep:h.map(a=>[Math.round(a.x),Math.round(a.z),Math.round(a.tx),Math.round(a.tz),+a.wait.toFixed(1)]),deer:d.map(a=>[Math.round(a.x),Math.round(a.z)]),t:Math.round(performance.now()/1000)})})()"),flush=True)
        time.sleep(6)
    print('ERR',errs[:3]);b.close()
