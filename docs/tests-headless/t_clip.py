from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]');
    pg.evaluate("document.getElementById('scIdentityStart').click()")
    print('started',flush=True)
    pg.wait_for_timeout(45000)
    print(pg.evaluate("(()=>{const o=[];const d=(window.sc73.api||window.sc73.debug||{});const reg=(typeof window.sc73.debug==='function'?window.sc73.debug():window.sc73.debug||{}).reg;if(!reg)return Object.keys(window.sc73).join(',');for(const e of reg.u.values())if(e.r)o.push(Object.keys(e.r.act).join('|'));return JSON.stringify(o)})()"),flush=True)
    b.close()
