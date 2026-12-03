# Real-3D layer: loads lazily, mirrors game state, toggles back to 2D. Needs a server on :8766 (python3 -m http.server 8766).
import sys
from playwright.sync_api import sync_playwright
def enter(pg):
    pg.goto('http://localhost:8766/index.html?intro=1');pg.wait_for_function("document.readyState==='complete' && !document.getElementById('sc74Boot')",timeout=150000);pg.wait_for_timeout(2500)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]');pg.evaluate("document.getElementById('scIdentityStart').click()")
    pg.wait_for_timeout(1500)
    for _ in range(4):pg.keyboard.press('Escape');pg.wait_for_timeout(900)
    pg.wait_for_timeout(3000)
fail=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1366,'height':700});pg.set_default_timeout(60000);errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    enter(pg)
    st=pg.evaluate("()=>window.sc73.status()");print('3D',st)
    if st['state']!='ready':fail.append(('state',st))
    c=st.get('counts') or {}
    if not(c.get('b',0)>=1 and c.get('n',0)>=10 and c.get('u',0)>=1):fail.append(('counts',c))
    if pg.evaluate("()=>!!document.getElementById('sc73Gl')")is not True:fail.append('canvas')
    pg.click('#sc146MenuButton');pg.click('#sc73View3d');pg.wait_for_timeout(500)
    if pg.evaluate("()=>window.sc73.enabled()")is not False:fail.append('toggle-off')
    if pg.evaluate("()=>getComputedStyle(document.getElementById('sc73Gl')).display")!='none':fail.append('gl-hidden')
    pg.click('#sc73View3d');pg.wait_for_timeout(500)
    if pg.evaluate("()=>window.sc73.enabled()")is not True:fail.append('toggle-on')
    pg.evaluate("()=>localStorage.removeItem('shattered-crowns-view')")
    if errs:fail.append(('errors',errs[:2]))
    pg.close();b.close()
assert not fail,fail
print('v073 3d ok')
