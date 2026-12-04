"""Real DOM + fake wall-clock checks for the active-play wisdom schedule."""
from pathlib import Path
import base64
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1366,'height':768});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/wisdom-fixture?proverbs=1',lambda route:route.fulfill(content_type='text/html',body='<html><head></head><body style="background:#152c25"><button id="sc154Pause">Pause</button><div id="sc1310Welcome" hidden></div></body></html>'))
 page.goto('http://127.0.0.1:8767/wisdom-fixture?proverbs=1')
 page.evaluate("""window.__city='wisdom-fixture';window.__paused=false;window.__hidden=false;Object.defineProperty(document,'hidden',{get:()=>window.__hidden,configurable:true});window.scCitySave={status:()=>({cityId:__city,paused:__paused})};window.sc73={enabled:()=>false};document.getElementById('sc154Pause').onclick=()=>__paused=!__paused;localStorage.clear();""")
 page.clock.install()
 page.add_script_tag(content=(ROOT/'src/v099/proverb-library.js').read_text())
 portraits={key:'data:image/jpeg;base64,'+base64.b64encode((ROOT/f'assets/v099/originals/{name}.jpg').read_bytes()).decode() for key,name in {'aristotle':'aristotle-bust-wide','confucius':'confucius-bust'}.items()}
 page.evaluate('(x)=>window.sc99Portraits=x',portraits)
 page.add_style_tag(content='#sc63Proverb{position:fixed;top:140px;left:50%;transform:translateX(-50%);color:#fff0ce;border:1px solid #b79b62;border-radius:8px}'+(ROOT/'src/v099/wisdom.css').read_text())
 page.add_script_tag(content=(ROOT/'src/v063/proverbs.js').read_text())
 page.clock.run_for(599000);assert not page.evaluate('sc63Proverbs.status().visible')
 page.clock.run_for(1000);assert page.evaluate('sc63Proverbs.status().visible');assert page.evaluate('sc63Proverbs.status().next')==1800
 page.screenshot(path='/workspace/deliverables/v099-aristotle-card.png')
 page.get_by_role('button',name='Read more',exact=True).click();assert page.evaluate('__paused && sc63Proverbs.status().details')
 before=page.evaluate('sc63Proverbs.status().idle');page.clock.run_for(60000);assert page.evaluate('sc63Proverbs.status().idle')==before
 page.keyboard.press('Escape');assert not page.evaluate('__paused');page.clock.run_for(1199000);assert not page.evaluate('sc63Proverbs.status().visible');page.clock.run_for(1000);assert page.evaluate('sc63Proverbs.status().visible')
 assert 'Confucius' in page.evaluate('sc63Proverbs.status().text');page.screenshot(path='/workspace/deliverables/v099-confucius-card.png')
 page.evaluate('__paused=true');page.clock.run_for(60000);assert page.evaluate('sc63Proverbs.status().idle')==1800
 page.evaluate("sc63Proverbs.force('c-action')");page.get_by_role('button',name='Read more',exact=True).click();page.keyboard.press('Escape');assert page.evaluate('__paused')
 page.evaluate('__paused=false;__hidden=true');page.clock.run_for(60000);assert page.evaluate('sc63Proverbs.status().idle')==1800
 page.evaluate("__hidden=false;const x=document.createElement('div');x.id='sc62Scene';document.body.append(x)");page.clock.run_for(60000);assert page.evaluate('sc63Proverbs.status().idle')==1800
 page.evaluate("document.getElementById('sc62Scene').remove();window.dispatchEvent(new Event('sc-city-restored'))");assert page.evaluate('sc63Proverbs.status().idle')==1800
 assert not errors,errors
 print('PASS 10/20 active-minute schedule, portraits, Read more/source context, pause ownership, hidden/film exclusion, persisted city clock; no page errors',flush=True)
 b.close()
