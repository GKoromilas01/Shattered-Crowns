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
    page.add_init_script("""window.__startupSamples=[];window.__uncovered=0;function watch(){const w=document.getElementById('sc1310Welcome');if(w?.hidden&&window.sc73?.enabled()&&!sc73.status().painted&&!document.getElementById('sc47Intro')&&!document.getElementById('sc98SettlementLoading'))window.__uncovered++;requestAnimationFrame(watch)}requestAnimationFrame(watch);window.addEventListener('sc-city-started',()=>{if(!window.sc73)return;const original=sc73.frame;sc73.frame=function(...args){const result=original.apply(this,args);if(sc73.status().state==='loading')__startupSamples.push(getComputedStyle(document.getElementById('field')).opacity);return result}})""")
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
    page.wait_for_selector('#sc47Intro')
    page.wait_for_function("sc73.status().state==='ready'", timeout=240000)
    assert page.evaluate('sc98Startup.waiting() && !sc73.status().painted')
    page.wait_for_function('sc50Intro.status()?.duration>0')
    print('PASS preload behind intro; duration',page.evaluate('sc50Intro.status()'),flush=True)
    page.click('#sc98IntroNext')
    page.wait_for_function('sc50Intro.status()?.step===1 && sc50Intro.status()?.duration>0')
    duration=page.evaluate('sc50Intro.status().duration')
    assert 10<duration<=12,duration
    page.locator('#sc47Intro').focus()
    page.keyboard.press('Space')
    before=page.evaluate('sc50Intro.status().elapsed')
    page.wait_for_timeout(800)
    assert page.evaluate('sc50Intro.status().paused')
    assert page.evaluate('sc50Intro.status().elapsed')==before
    page.keyboard.press('Space')
    page.wait_for_function('sc50Intro.status()?.step===1 && sc50Intro.status()?.holding',timeout=30000)
    assert page.evaluate('sc50Intro.status().elapsed < sc50Intro.status().duration')
    page.click('#sc74IntroSkip')
    page.wait_for_function("sc73.status().painted && !sc98Startup.waiting() && !document.getElementById('sc47Intro')",timeout=240000)
    assert page.evaluate('__uncovered')==0
    assert not page.evaluate("[...document.querySelectorAll('body *')].some(e=>e.children.length===0&&e.textContent.startsWith('Drag the ground to move'))")
    assert not page.evaluate('scCitySave.status().paused')
    assert not errors,errors
    print('PASS funeral reading time/pause, skip, first paint cover, no automatic controls hint, resumed city, no page errors',flush=True)
    browser.close()
