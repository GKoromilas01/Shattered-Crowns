from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]')
    pg.evaluate("document.getElementById('scIdentityStart').click()");pg.wait_for_timeout(50000)
    print(pg.evaluate("(()=>{const i=window.sc66World.inspected();return JSON.stringify({t:i&&i.type,id:i&&i.id,txt:document.body.innerText.includes('Choose what this farm grows')})})()"),flush=True)
    print(pg.evaluate("(()=>{const W=window.sc66World;return JSON.stringify({ins:typeof W.inspect,sc:W.scenario(),pa:W.paused(),farm:W.buildings().filter(b=>b.type==='farm').map(b=>[b.id,b.team,b.hp,window.scFarmType(b),window.sc66Upgrades.level(b)])})})()"),flush=True)
    pg.screenshot(path='/tmp/ask.png',timeout=120000);print('ERR',errs[:3]);b.close()
