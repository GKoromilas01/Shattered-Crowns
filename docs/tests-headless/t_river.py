from playwright.sync_api import sync_playwright
import time,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':768});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.set_default_timeout(150000);pg.goto('http://localhost:8766/index.html',timeout=240000);pg.wait_for_selector('#sc50Entry',timeout=150000)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]');
    pg.evaluate("document.getElementById('scIdentityStart').click()")
    pg.wait_for_timeout(40000)
    print(pg.evaluate("""(()=>{const R=window.scRiverRule;const U=window.scRTSUnits;const ws=U.filter(u=>u.team===0&&u.type==='worker').slice(0,3);
      window.__ws=ws;window.__wet=0;window.__crossed=[0,0,0];
      ws[0].x=300;ws[0].y=150;ws[0].speed=160;ws[0].order={type:'move',x:700,y:150};
      ws[1].x=700;ws[1].y=500;ws[1].speed=160;ws[1].order={type:'move',x:300,y:480};
      ws[2].x=420;ws[2].y=320;ws[2].speed=160;ws[2].order={type:'move',x:600,y:330};
      window.__iv=setInterval(()=>{for(const u of window.__ws){if(R.wet(u.x,u.y)&&!R.onBridge(u.x,u.y))window.__wet++}},100);
      return JSON.stringify(ws.map(u=>[u.x,u.y]))})()"""))
    for i in range(8):
        time.sleep(5)
        print(pg.evaluate("JSON.stringify({wet:window.__wet,pos:window.__ws.map(u=>[Math.round(u.x),Math.round(u.y)]),ord:window.__ws.map(u=>u.order&&u.order.type)})"),flush=True)
    print('ERR',errs[:3]);b.close()
