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
    if farm:
        fid=farm[0][1]
        res=pg.evaluate("""(id)=>{const b=window.scHoverBuildings.find(x=>x.id===id);const m=window.scBuildingMenus.get('farm')(b);const d=document.createElement('div');d.innerHTML=m.html;document.body.append(d);m.bind(d);const btns=[...d.querySelectorAll('[data-sc86ft]')].map(x=>x.dataset.sc86ft+':'+x.disabled);window.__btns=btns;const bt=d.querySelector('[data-sc86ft=animals]');if(bt&&!bt.disabled)bt.click();return JSON.stringify({btns,html:m.html.slice(0,80),type:window.scFarmType(b)})}""",fid);print(res,flush=True)
        pg.evaluate("(id)=>{const b=window.scHoverBuildings.find(x=>x.id===id);window.sc73.focus&&window.sc73.focus(b.x,b.y+40)}",fid)
        g0=pg.evaluate("document.getElementById('resGoods').textContent");pg.evaluate("(()=>{window.sc66World.gain({goods:5,food:7});window.sc66World.refresh()})()");time.sleep(3);print('goods',g0,pg.evaluate("document.getElementById('resGoods').textContent"),'food',pg.evaluate("document.getElementById('resFood').textContent"),flush=True)
        print(pg.evaluate("JSON.stringify({fields:[...window.sc73Hunt.fields.keys()],herds:[...window.sc73Hunt.herds.keys()],type:window.scFarmType(window.scHoverBuildings.find(x=>x.type==='farm'))})"),flush=True)
        pg.screenshot(path='/tmp/farm.png',timeout=120000)
    print('ERR',errs[:3]);b.close()
