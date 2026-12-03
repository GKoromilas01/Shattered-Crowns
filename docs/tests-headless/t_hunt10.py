from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];cons=[];pg.on('console',lambda m:cons.append(m.text[:300]) if m.type in('error','warning') else None);pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]');
    pg.evaluate("document.getElementById('scIdentityStart').click()")
    print('started',flush=True)
    pg.wait_for_timeout(45000)
    r=pg.evaluate("""(async()=>{const U=window.scRTSUnits;const w=U.find(u=>u.team===0&&u.type==='worker');
      const F=window.sc73Hunt.fauna();if(!F)return 'nofauna';const a=F.list.find(x=>x.k==='deer');
      a.x=w.x+130;a.z=w.y;a.tx=a.x;a.tz=a.z;a.hx=a.x;a.hz=a.z;a.m.position.set(a.x,window.sc73HeightAt(a.x,a.z),a.z);
      window.sc73.focus&&window.sc73.focus(w.x+60,w.y);
      await new Promise(r=>setTimeout(r,1500));
      a.dead=true;a.meat=18;a.hunted=false;a.m.rotateX(1.5);window.scRTSSelected=[w];w.speed=200;window.__w=w;window.__a=a;
      const sp=window.sc73Screen(a.x,a.z);
      return JSON.stringify({sp,speed:w.speed,food:document.getElementById('resFood').textContent,w:[w.x,w.y],deer:[a.x,a.z]})})()""")
    print(r,flush=True)
    d=json.loads(r); sp=d['sp']
    pg.mouse.click(sp['x'],sp['y']-10,button='right')
    for i in range(7):
        time.sleep(8)
        print(pg.evaluate("(()=>{const w=window.__w;return JSON.stringify({carries:window.sc73Hunt.carries.length,meat:w._meat,ord:w.order&&w.order.type,food:document.getElementById('resFood').textContent,m:window.__a.meat,w:[Math.round(w.x),Math.round(w.y)]})})()"),flush=True)
    print('ERR',errs[:3]);b.close()
