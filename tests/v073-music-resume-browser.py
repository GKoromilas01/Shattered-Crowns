# Leaving the tab pauses the music and returning continues from the same second. Needs a server on :8766.
from playwright.sync_api import sync_playwright
import importlib.util,sys
spec=importlib.util.spec_from_file_location('t','tests/v073-3d-browser.py')
HOOK="""(()=>{window.__aud=[];const P=HTMLMediaElement.prototype,pl=P.play;P.play=function(){if(!window.__aud.includes(this))window.__aud.push(this);return pl.apply(this,arguments)}})()"""
def enter(pg):
    pg.goto('http://localhost:8766/index.html?intro=1');pg.wait_for_timeout(2500)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]');pg.evaluate("document.getElementById('scIdentityStart').click()")
    pg.wait_for_timeout(1500)
    for _ in range(4):pg.keyboard.press('Escape');pg.wait_for_timeout(900)
fail=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    pg=b.new_page(viewport={'width':1366,'height':700});pg.set_default_timeout(8000);errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script(HOOK);enter(pg)
    pg.click('body');pg.wait_for_timeout(9000)
    info=pg.evaluate("()=>window.__aud.filter(a=>a.src&&a.src.length>100).map(a=>({t:a.currentTime,p:a.paused}))")
    print('tracks',info)
    idx=next((i for i,a in enumerate(info) if not a['p'] and a['t']>2),None)
    if idx is None:fail.append(('not-playing',info))
    else:
        pg.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))}");pg.wait_for_timeout(1200)
        h=pg.evaluate("()=>{const a=window.__aud.filter(a=>a.src&&a.src.length>100)[%d]" % idx + ";return {t:a.currentTime,p:a.paused}}");print('hidden',h)
        if not h['p']:fail.append('not-paused')
        pg.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))}");pg.wait_for_timeout(2500)
        r=pg.evaluate("()=>{const a=window.__aud.filter(a=>a.src&&a.src.length>100)[%d]" % idx + ";return {t:a.currentTime,p:a.paused}}");print('back',r)
        if r['p']:fail.append('not-resumed')
        if r['t']<h['t']-0.5 or r['t']<2:fail.append(('restarted',h,r))
    if errs:fail.append(('errors',errs[:2]))
    pg.close();b.close()
assert not fail,fail
print('music resume ok')
