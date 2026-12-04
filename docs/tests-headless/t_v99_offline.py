"""Local integration/controls check. Usage: python t_v94.py URL [baseline]."""
from pathlib import Path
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
    external=[]
    def offline_route(route):
        if route.request.url==URL:
            route.fulfill(content_type='text/html',body=Path('/workspace/deliverables/shattered-crowns-0.99/index.html').read_text())
        else:
            external.append(route.request.url)
            route.abort()
    page.route('**/*',offline_route)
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
    page.wait_for_function("document.getElementById('sc1310Welcome').hidden && !sc98Startup.waiting()")
    assert page.evaluate('Object.keys(sc47Video).length')==24
    assert page.evaluate('Object.keys(sc47Music).length')==22
    assert page.evaluate("sc47Video.first_caravan.startsWith('data:video/')")
    page.evaluate("sc62Scenes.play('caravan')")
    page.wait_for_function("document.querySelector('#sc62Scene video')?.readyState>=2")
    assert page.evaluate("document.querySelector('#sc62Scene video').duration")>9
    page.keyboard.press('Escape')
    page.wait_for_function('!sc62Scenes.status().open')
    assert not page.evaluate('scCitySave.status().paused')
    assert not errors,errors
    assert not external,external
    print('PASS standalone with all external requests blocked: city entry, all24films/22music values, embedded new film decode,Skip/resume; no page errors',flush=True)
    browser.close()
