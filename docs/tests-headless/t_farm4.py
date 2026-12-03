from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]')
    pg.evaluate("document.getElementById('scIdentityStart').click()");pg.wait_for_timeout(45000)
    r=pg.evaluate("""(()=>{const bl=window.scHoverBuildings||[];return JSON.stringify(bl.filter(b=>b.team===0).map(b=>[b.type,b.id,Math.round(b.x),Math.round(b.y)]))})()""");print(r,flush=True)
    bl=json.loads(r); farm=[x for x in bl if x[0]=='farm']
    print('farms',farm,flush=True)
    time.sleep(12)
    print(pg.evaluate("(()=>{const bs=[...document.querySelectorAll('#sc88Farm button')];const b=bs.find(x=>x.textContent.includes('60 wood'));if(b){b.click();return 'clicked'}return 'nobtn '+bs.length})()"),flush=True)
    pg.evaluate("(()=>{const b=window.scHoverBuildings.find(x=>x.type==='farm');window.sc73.focus&&window.sc73.focus(b.x,b.y+50)})()")
    time.sleep(6)
    print(pg.evaluate("JSON.stringify({fields:[...window.sc73Hunt.fields.keys()]})"),flush=True)
    pg.screenshot(path='/tmp/farm.png',timeout=120000)
    print('ERR',errs[:3]);b.close()
