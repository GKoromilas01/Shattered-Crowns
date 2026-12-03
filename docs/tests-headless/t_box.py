from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]')
    pg.evaluate("document.getElementById('scIdentityStart').click()");pg.wait_for_timeout(45000)
    print(pg.evaluate("""(()=>{const ws=window.scRTSUnits.filter(u=>u.team===0&&u.type==='worker').slice(0,2);window.sc73.focus&&window.sc73.focus(ws[0].x,ws[0].y);window.scRTSSelected=[];return JSON.stringify(ws.map(w=>window.sc73Screen(w.x,w.y)))})()"""),flush=True)
    pg.wait_for_timeout(2500)
    pts=json.loads(pg.evaluate("JSON.stringify(window.scRTSUnits.filter(u=>u.team===0&&u.type==='worker').slice(0,2).map(w=>window.sc73Screen(w.x,w.y)))"))
    xs=[q['x'] for q in pts];ys=[q['y'] for q in pts]
    x0,x1=min(xs)-60,max(xs)+60;y0,y1=min(ys)-80,max(ys)+50
    c0=pg.evaluate("[window.sc73.last&&0]")
    pg.mouse.move(x0,y0);pg.mouse.down();pg.mouse.move((x0+x1)/2,(y0+y1)/2,steps=8);pg.mouse.move(x1,y1,steps=8);pg.mouse.up();time.sleep(1)
    print('sel',pg.evaluate("(window.scRTSSelected||[]).length"),'pts',pts,flush=True)
    pg.screenshot(path='/tmp/box.png',timeout=120000);print('ERR',errs[:3]);b.close()
