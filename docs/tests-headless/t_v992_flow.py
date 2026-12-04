"""Real decoded frames: no artificial hold,overlapping dissolve,and painted-world handoff."""
from pathlib import Path
import base64
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':1280,'height':720});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/flow-fixture?intro=1',lambda r:r.fulfill(content_type='text/html',body='<button id="sc154Pause">Pause</button>'));page.goto('http://127.0.0.1/flow-fixture?intro=1')
 page.evaluate("""window.__paused=false;window.__painted=false;window.__done=0;window.scCitySave={status:()=>({cityId:'flow',paused:__paused})};document.getElementById('sc154Pause').onclick=()=>__paused=!__paused;window.sc73={enabled:()=>true,status:()=>({state:'ready',painted:__painted}),prepare(){}};window.sc50OpeningStory=[{video:'a',title:'The Oath',lines:['Before strife,our wealth was bread and open doors.']},{video:'b',lines:['One heart lies still.']},{video:'a',lines:['A shared fire.']}];""")
 movie={k:'data:video/webm;base64,'+base64.b64encode((ROOT/f'assets/v099/runtime/{name}.webm').read_bytes()).decode() for k,name in [('a','realm-dawn'),('b','empty-throne')]}
 page.evaluate('(x)=>window.sc47Video=x',movie);page.add_script_tag(content=(ROOT/'src/v050/intro.js').read_text());page.evaluate('sc50Intro.play(()=>__done++)')
 page.wait_for_function('sc50Intro.status()?.step===0 && sc50Intro.status()?.elapsed>.3 && !sc50Intro.status()?.transitioning')
 assert page.evaluate("document.querySelector('video[data-shot=\"0\"]').playbackRate")==1
 assert page.evaluate('sc50Intro.status().duration')<11
 page.wait_for_function("document.querySelector('video[data-shot=\"1\"]')?.readyState>=2")
 page.evaluate("const v=document.querySelector('video[data-shot=\"0\"]');v.currentTime=v.duration-.4")
 page.wait_for_function('sc50Intro.status()?.step===1 && sc50Intro.status()?.transitioning')
 page.wait_for_function("(()=>{const a=document.querySelector('video[data-shot=\"0\"]'),b=document.querySelector('video[data-shot=\"1\"]');return a&&b&&Number(getComputedStyle(a).opacity)===1&&Number(getComputedStyle(b).opacity)>.05})()")
 page.screenshot(path='/workspace/deliverables/v0992-crossfade.png')
 page.wait_for_function('!sc50Intro.status().transitioning');assert page.locator('video[data-shot="0"]').count()==0
 page.keyboard.press('Space');assert page.evaluate('sc50Intro.status().paused');before=page.evaluate('sc50Intro.status().elapsed');page.wait_for_timeout(400);assert abs(page.evaluate('sc50Intro.status().elapsed')-before)<.05
 page.keyboard.press('Space');page.keyboard.press('Escape');page.wait_for_function('sc50Intro.status()?.handoff')
 assert page.evaluate('__done')==0;assert page.locator('#sc47Intro').count()==1
 assert page.evaluate("getComputedStyle(document.querySelector('#sc47Intro video')).opacity")== '1'
 page.evaluate("__painted=true;window.dispatchEvent(new Event('sc73-painted'))")
 page.wait_for_function('__done===1');assert not page.evaluate('__paused');assert page.locator('#sc47Intro').count()==0
 assert not errors,errors
 print('PASS native-duration,no reading hold,predecoded overlapping crossfade,manual pause,final frame retained until painted world,cleanup/resume;no page errors',flush=True);b.close()
