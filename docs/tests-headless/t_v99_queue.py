"""Real movie DOM with controlled scheduler ticks, no simulation acceleration."""
from pathlib import Path
import base64
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/queue-fixture?intro=1',lambda r:r.fulfill(content_type='text/html',body='<button id="sc154Pause">Pause</button><div id="sc1310Welcome" hidden></div>'));page.goto('http://127.0.0.1:8767/queue-fixture?intro=1')
 page.evaluate("""window.__paused=false;window.__city='queue';window.scCitySave={status:()=>({paused:__paused,cityId:__city})};document.getElementById('sc154Pause').onclick=()=>__paused=!__paused;window.__loops=[];window.setInterval=(cb,ms)=>{__loops.push({cb,ms})};window.__tick=()=>{for(const t of __loops.filter(t=>t.ms===1000))t.cb();for(const t of __loops.filter(t=>t.ms===250))t.cb()};localStorage.clear()""")
 movie='data:video/webm;base64,'+base64.b64encode((ROOT/'assets/v099/runtime/first-caravan.webm').read_bytes()).decode()
 page.evaluate('(src)=>window.sc47Video={first_caravan:src,monastery_hospitality:src}',movie)
 page.add_script_tag(content=(ROOT/'src/v062/first-scenes.js').read_text())
 page.evaluate("sc62Scenes.enqueue('caravan');sc62Scenes.enqueue('monastery')")
 page.wait_for_function("document.querySelector('#sc62Scene video')?.readyState>=2")
 assert page.locator('#sc62Scene').count()==1;assert page.evaluate('__paused')
 page.keyboard.press('Escape');page.wait_for_function('!sc62Scenes.status().open')
 assert not page.evaluate('__paused');assert page.evaluate('sc62Scenes.status().cooldown')==90
 page.evaluate('for(let i=0;i<89;i++)__tick()');assert not page.evaluate('sc62Scenes.status().open')
 page.evaluate('__paused=true;for(let i=0;i<50;i++)__tick()');assert page.evaluate('sc62Scenes.status().cooldown')==1
 page.evaluate('__paused=false;__tick()');page.wait_for_selector('#sc62Scene');assert page.locator('#sc62Scene').get_attribute('data-scene')=='monastery'
 page.keyboard.press('Space');page.evaluate("document.dispatchEvent(new Event('visibilitychange'))");assert page.evaluate("document.querySelector('#sc62Scene video').paused")
 page.keyboard.press('Escape');page.wait_for_function('!sc62Scenes.status().open');assert not page.evaluate('__paused')
 page.evaluate("sc62Scenes.enqueue('caravan');__city='other';window.dispatchEvent(new Event('sc-city-restored'));for(let i=0;i<100;i++)__tick()")
 assert page.evaluate('sc62Scenes.status().pending.length')==0;assert not page.evaluate('sc62Scenes.status().open');assert not errors,errors
 print('PASS sequential films,90active-second gap,paused cooldown exclusion,manual video pause retained on visibility,city-change queue cancellation; no page errors',flush=True);b.close()
