"""Local integration/controls check. Usage: python t_v94.py URL [baseline]."""
import json
import sys
from playwright.sync_api import sync_playwright

URL = sys.argv[1]
BASELINE = len(sys.argv) > 2 and sys.argv[2] == 'baseline'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=[
        '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    page = browser.new_page(viewport={'width': 1366, 'height': 768})
    page.set_default_timeout(120000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)[:250]))
    page.add_init_script("""window.__startupSamples=[];window.addEventListener('sc-city-started',()=>{if(!window.sc73)return;const original=sc73.frame;sc73.frame=function(...args){const result=original.apply(this,args);if(sc73.status().state==='loading')__startupSamples.push(getComputedStyle(document.getElementById('field')).opacity);return result}})""")
    page.goto(URL, timeout=240000)
    page.wait_for_selector('#sc50Entry')
    print('loaded', flush=True)
    if not BASELINE:
        page.evaluate('window.sc74OpenStartSettings()')
        box = page.locator('#sc74StartSettings')
        box.locator('[data-sc94-lite]').check()
        box.locator('[data-sc94-fps]').select_option('20')
        assert page.evaluate('sc94Performance.options()') == {'lite': True, 'fps': 20}
        box.locator('[data-q="high"]').click()
        assert page.evaluate('sc94Performance.options().lite') is False
        box.locator('[data-sc94-lite]').check()
        box.locator('#sc74StartClose').click()
        print('settings: light/20, manual High override, light enabled again', flush=True)
    # Do not let the headless GPU spend a minute drawing the title screen at High.
    page.evaluate("sc71Display.setQuality('low')")
    if not BASELINE:
        page.evaluate('sc94Performance.setLite(true)')
    page.fill('#sc50PlayerName', 'Performance tester')
    for selector in ['#sc50New', '#sc50Enter', '[data-continent=aurelia]',
                     '[data-kingdom=marches]', '#scAtlasIdentity', '[data-world-place=brookstead]']:
        page.click(selector)
    page.evaluate("document.getElementById('scIdentityStart').click()")
    page.wait_for_function("sc73?.status().state === 'ready' && sc73.debug()?.reg.u.size > 0", timeout=240000)
    page.wait_for_function('performance.now() > sc73.debug().t[6] + 1000', timeout=180000)
    print('city ready', flush=True)
    startup=page.evaluate('__startupSamples');assert startup and all(x=='0' for x in startup),startup
    assert page.evaluate('sc63Proverbs.status().next')==360
    assert page.evaluate('sc63Proverbs.status().visible') is False
    print('PASS: no visible 2D fallback during 3D load; first proverb remains delayed',flush=True)
    page.evaluate("document.getElementById('sc88Later')?.click();if(!scCitySave.status().paused)document.getElementById('sc154Pause').click()")
    page.evaluate("window.__u=scRTSUnits.find(u=>u.type==='worker'&&u.team===0);sc73.focus(__u.x,__u.y)")
    page.wait_for_timeout(1000)
    pt=page.evaluate("(()=>{const d=sc73.debug(),r=d.reg.u.get(__u.id).r,vec=d.cam.position.clone();r.spine.getWorldPosition(vec);vec.project(d.cam);const b=d.renderer.domElement.getBoundingClientRect();return{x:b.left+(vec.x+1)*b.width/2,y:b.top+(1-vec.y)*b.height/2}})()")
    page.mouse.click(pt['x'],pt['y'])
    assert page.evaluate('__u.id') in page.evaluate('scRTSSelected.map(u=>u.id)')
    print('FIRST SELECT',page.evaluate('scRTSSelected.map(u=>u.id)'),page.evaluate('__u.id'),flush=True)
    target=page.evaluate('sc73Screen(__u.x+70,__u.y+35)')
    page.mouse.move(target['x'],target['y']);page.mouse.down(button='right');page.mouse.move(target['x']+1,target['y']+1);page.mouse.up(button='right')
    print('FIRST ORDER',page.evaluate('({order:__u.order,legacyDistance:window.scRightDragDistance||0})'),flush=True)
    assert page.evaluate('__u.order!==null'), 'First right click was swallowed'
    print('PASS: first body click selects and first right click with1px jitter issues an order',flush=True)
    browser.close()
