# v0.74 real-3D world: terrain renders, click selects through the ray-cast, a farm can be placed, right-drag rotates without giving an order,
# middle-drag pans, start-screen Settings opens. Needs a static server on :8766 (python3 -m http.server 8766), or edit URL to file://.
import sys
from playwright.sync_api import sync_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766/index.html?intro=1'
def enter(pg):
    pg.goto(URL);pg.wait_for_function("document.readyState==='complete' && !document.getElementById('sc74Boot')",timeout=150000);pg.wait_for_timeout(2500)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]');pg.evaluate("document.getElementById('scIdentityStart').click()")
def scr(pg,x,y):
    return pg.evaluate("""([x,y])=>{const d=window.sc73.debug();const V=d.cam.position.constructor;const v=new V(x,d.hAt(x,y),y);v.project(d.cam);const m=document.querySelector('main').getBoundingClientRect();return [(v.x*.5+.5)*m.width+m.left,(-v.y*.5+.5)*m.height+m.top]}""",[x,y])
fail=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1366,'height':700});pg.set_default_timeout(90000);errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto(URL);pg.wait_for_function("document.readyState==='complete' && !document.getElementById('sc74Boot')",timeout=150000);pg.wait_for_timeout(3000)
    pg.click('#sc74Settings');pg.wait_for_timeout(500)
    if pg.evaluate("()=>{const p=document.getElementById('sc74StartSettings');return !p||getComputedStyle(p).display==='none'}"):fail.append('start-settings')
    pg.click('#sc74StartClose')
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]');pg.evaluate("document.getElementById('scIdentityStart').click()")
    pg.wait_for_timeout(1500)
    for _ in range(4):pg.keyboard.press('Escape');pg.wait_for_timeout(900)
    pg.wait_for_timeout(3000)
    st=pg.evaluate("()=>window.sc73.status()")
    if st['state']!='ready':fail.append(('state',st))
    u=pg.evaluate("()=>{const e=[...window.sc73.debug().reg.u.values()][0];return [e.px,e.py]}")
    pg.mouse.click(*scr(pg,*u));pg.wait_for_timeout(500)
    if '1 selected' not in pg.inner_text('body'):fail.append('select')
    pg.mouse.click(535,666);pg.wait_for_timeout(300);tg=pg.evaluate("()=>window.sc73.debug().t.slice(0,2)")
    for dx,dz in [(260,-120),(-300,-100),(300,100),(-260,120),(0,-230),(0,200),(380,0),(-380,0)]:
        t=scr(pg,tg[0]+dx,tg[1]+dz)
        if not(20<t[0]<1340 and 150<t[1]<620):continue
        pg.mouse.move(*t);pg.wait_for_timeout(500);pg.mouse.click(*t);pg.wait_for_timeout(900)
        if pg.evaluate("()=>window.sc73.debug().reg.s.size")>=1:break
        pg.mouse.click(535,666);pg.wait_for_timeout(300)
    if pg.evaluate("()=>window.sc73.debug().reg.s.size")<1:fail.append(('farm-site',t,tg,pg.evaluate("()=>[innerWidth,innerHeight]")))
    y0=pg.evaluate("()=>window.sc73.debug().rig.yaw")
    pg.mouse.move(700,400);pg.mouse.down(button='right');pg.mouse.move(800,380,steps=6);pg.mouse.up(button='right');pg.wait_for_timeout(500)
    if abs(pg.evaluate("()=>window.sc73.debug().rig.yaw")-y0)<.1:fail.append('rotate')
    t0=pg.evaluate("()=>window.sc73.debug().t.slice(0,2)")
    pg.mouse.move(700,300);pg.mouse.down(button='middle');pg.mouse.move(500,250,steps=5);pg.mouse.up(button='middle');pg.wait_for_timeout(400)
    if pg.evaluate("()=>window.sc73.debug().t.slice(0,2)")==t0:fail.append('pan')
    if errs:fail.append(('errors',errs[:2]))
    b.close()
assert not fail,fail
print('v074 3d ok')
