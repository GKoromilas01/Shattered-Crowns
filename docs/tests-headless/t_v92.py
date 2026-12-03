from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]')
    pg.evaluate("document.getElementById('scIdentityStart').click()");pg.wait_for_timeout(50000)
    print('btn',pg.evaluate("!!document.querySelector('[data-action=\"farm\"]')"),flush=True)
    # fallback popup if resources allow, else pre popup test
    time.sleep(10)
    print('popup1',pg.evaluate("(()=>{const o=document.getElementById('sc88Farm');return o?o.innerText.slice(0,80):'none'})()"),flush=True)
    pg.evaluate("(()=>{const o=document.getElementById('sc88Farm');if(o)o.remove()})()")
    pg.evaluate("document.querySelector('[data-action=\"farm\"]').click()")
    time.sleep(1)
    print('pre',pg.evaluate("(()=>{const o=document.getElementById('sc88Farm');return o?o.innerText.replace(/\\n/g,' | ').slice(0,200):'none'})()"),flush=True)
    pg.screenshot(path='/tmp/v92_pre.png',timeout=120000)
    # choose wheat in pre popup if enabled
    print(pg.evaluate("(()=>{const bs=[...document.querySelectorAll('#sc88Farm button')];const w=bs.find(x=>x.textContent.includes('30 wood'));if(w&&!w.disabled){w.click();return 'chose wheat, armed='+window.scBuildArmed()}return 'disabled/none '+bs.map(x=>x.textContent+x.disabled).join(';')})()"),flush=True)
    pg.keyboard.press('Escape')
    # choose type for existing farm via menu: set directly
    print(pg.evaluate("(()=>{const f=window.scHoverBuildings.find(x=>x.type==='farm');const k='shattered-crowns-farmtype-v1';const id=String(window.scCitySave&&window.scCitySave.status().cityId||'');const all=JSON.parse(localStorage.getItem(k)||'{}');all[id]=Object.assign({},all[id],{[f.id]:'wheat'});localStorage.setItem(k,JSON.stringify(all));return JSON.stringify([f.id,f.x,f.y])})()"),flush=True)
    time.sleep(6)
    print(pg.evaluate("JSON.stringify([...window.sc73Hunt.fields.entries()].map(([i,f])=>[i,f.ty,f.zone]))"),flush=True)
    pg.evaluate("(()=>{const b=window.scHoverBuildings.find(x=>x.type==='farm');window.sc73.focus&&window.sc73.focus(b.x,b.y+40)})()")
    time.sleep(5)
    print(pg.evaluate("(()=>{const f=window.scHoverBuildings.find(x=>x.type==='farm');const z=[...window.sc73Hunt.fields.values()][0].zone;return JSON.stringify({house_in_field:window.scFarmZoneHit('house',{x:z.x,y:z.y}),road_in_field:window.scFarmZoneHit('road',{x:z.x,y:z.y}),house_outside:window.scFarmZoneHit('house',{x:z.x+200,y:z.y}),canPlaceHouse:window.scCanPlace('house',{x:z.x,y:z.y},null),click:window.scInFarmZone(f.id,{x:z.x+10,y:z.y})})})()"),flush=True)
    pg.screenshot(path='/tmp/v92_field.png',timeout=120000)
    # animals: set type animals
    pg.evaluate("(()=>{const f=window.scHoverBuildings.find(x=>x.type==='farm');const k='shattered-crowns-farmtype-v1';const id=String(window.scCitySave&&window.scCitySave.status().cityId||'');const all=JSON.parse(localStorage.getItem(k)||'{}');all[id]=Object.assign({},all[id],{[f.id]:'animals'});localStorage.setItem(k,JSON.stringify(all))})()")
    time.sleep(10)
    pg.evaluate("(()=>{const b=window.scHoverBuildings.find(x=>x.type==='farm');window.sc73.focus&&window.sc73.focus(b.x,b.y)})()")
    time.sleep(8)
    print(pg.evaluate("JSON.stringify([...window.sc73Hunt.fields.entries()].map(([i,f])=>[i,f.ty,f.zone]))"),flush=True)
    print(pg.evaluate("(()=>{const h=[...window.sc73Hunt.herds.values()][0]||[];return JSON.stringify(h.map(a=>[a.k,Math.round(a.x-a.hx),Math.round(a.z-a.hz)]))})()"),flush=True)
    pg.screenshot(path='/tmp/v92_animals.png',timeout=120000)
    time.sleep(20)
    print(pg.evaluate("(()=>{const h=[...window.sc73Hunt.herds.values()][0]||[];return JSON.stringify(h.map(a=>[a.k,Math.round(a.x-a.hx),Math.round(a.z-a.hz)]))})()"),flush=True)
    print('ERR',errs[:3]);b.close()
