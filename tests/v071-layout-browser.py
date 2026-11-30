# Play-area share at three window sizes, Hide menus toggle, quality setting. Needs a server on :8766.
import sys
from playwright.sync_api import sync_playwright
def enter(pg):
    pg.goto('http://localhost:8766/index.html?intro=1');pg.wait_for_timeout(2500)
    pg.fill('#sc50PlayerName','Tester');pg.click('#sc50New');pg.click('#sc50Enter');pg.click('[data-continent=aurelia]');pg.click('[data-kingdom=marches]');pg.click('#scAtlasIdentity');pg.click('[data-world-place=brookstead]');pg.click('#scIdentityStart')
    pg.wait_for_timeout(1500);pg.keyboard.press('Escape');pg.wait_for_timeout(2500)
M="()=>{const m=document.querySelector('main').getBoundingClientRect();return [Math.round(m.top),Math.round(innerHeight-m.bottom),Math.round(m.height),innerHeight]}"
fail=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    for W,H,minshare in ((1366,607,.70),(1093,480,.60),(390,844,.55)):
        pg=b.new_page(viewport={'width':W,'height':H});pg.set_default_timeout(8000);enter(pg)
        t,bt,h,ih=pg.evaluate(M);share=h/ih;print(W,H,'top',t,'bottom',bt,'share',round(share,2))
        if share<minshare:fail.append(('share',W,H,share))
        pg.click('#sc146MenuButton');pg.click('#sc71Hide');pg.wait_for_timeout(300)
        t,bt,h,ih=pg.evaluate(M);print('  hidden share',round(h/ih,2))
        if h/ih<.97:fail.append(('hidden',W,H))
        if not pg.is_visible('#sc71Show'):fail.append(('pill',W,H))
        pg.click('#sc71Show');pg.wait_for_timeout(300)
        if pg.evaluate(M)[2]/ih>share+.02:fail.append(('restore',W,H))
        pg.click('#sc146MenuButton');pg.click('[data-sc71-quality=low]');pg.wait_for_timeout(200)
        if pg.evaluate("getComputedStyle(document.getElementById('sc173Atmosphere')).display")!='none':fail.append(('low',W,H))
        pg.reload();pg.wait_for_timeout(1500)
        if pg.evaluate("window.sc71Display.status().quality")!='low':fail.append(('persist',W,H))
        pg.evaluate("localStorage.removeItem('shattered-crowns-display-v1')");pg.close()
    b.close()
assert not fail,fail
print('v071 layout ok')
