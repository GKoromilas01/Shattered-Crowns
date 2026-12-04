"""Small browser UI/remembered-preference test, without loading the 3D assets."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
html = '<!doctype html><html><body><main><canvas id="field"></canvas></main><div id="sc146Menu"></div></body></html>'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page()
    page.route('http://localhost:8767/__settings-fixture', lambda route: route.fulfill(status=200, content_type='text/html', body=html))
    def load():
        page.goto('http://localhost:8767/__settings-fixture')
        page.add_script_tag(path=str(root / 'src/v094/performance.js'))
        page.add_script_tag(path=str(root / 'src/v071/presentation.js'))
        page.evaluate('sc74OpenStartSettings()')
    load()
    page.evaluate("sc94Performance.startCheck();for(let t=0;t<8000;t+=40)sc94Performance.observe(t,{ready:true,quality:'high'})")
    assert page.evaluate('sc71Display.status().quality') == 'high'
    assert page.evaluate('sc94Performance.options().lite') is False
    page.locator('#sc74StartSettings [data-sc94-apply]').click()
    assert page.evaluate('sc71Display.status().quality') == 'low'
    assert page.evaluate('sc94Performance.options().lite') is True
    page.locator('#sc74StartSettings [data-q="high"]').click()
    assert page.evaluate('sc71Display.status().quality') == 'high'
    assert page.evaluate('sc94Performance.options().lite') is False
    assert not page.locator('#sc74StartSettings [data-sc94-lite]').is_checked()
    page.locator('#sc74StartSettings [data-sc94-lite]').check()
    page.locator('#sc74StartSettings [data-sc94-fps]').select_option('20')
    load()
    assert page.locator('#sc74StartSettings [data-sc94-lite]').is_checked()
    assert page.locator('#sc74StartSettings [data-sc94-fps]').input_value() == '20'
    assert page.evaluate('sc71Display.status().quality') == 'high'
    page.evaluate("const o=document.createElement('div');o.id='sc47Intro';document.body.append(o)")
    assert page.evaluate('sc94Performance.shouldDraw(100)') is False
    page.evaluate("document.getElementById('sc47Intro').remove()")
    assert page.evaluate('sc94Performance.shouldDraw(101)') is True
    page.evaluate("document.documentElement.classList.add('scStarting')")
    assert page.evaluate('sc94Performance.shouldDraw(200)') is False
    print('PASS: recommendation requires Apply, manual High overrides, local preferences restore, intro/start gates')
    browser.close()
