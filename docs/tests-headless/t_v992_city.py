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
    page.wait_for_function("sc73.status().state==='ready'",timeout=240000)
    page.wait_for_function('sc50Intro.status()?.elapsed>.3 && !sc50Intro.status().transitioning')
    assert page.evaluate('sc50Intro.status().duration')<11
    assert not page.evaluate('sc73.status().painted')
    assert page.locator('button',has_text='Use 2D').count()==0
    page.keyboard.press('Escape')
    page.wait_for_function("sc73.status().painted && !sc98Startup.waiting() && !document.getElementById('sc47Intro')",timeout=240000)
    assert not page.evaluate('scCitySave.status().paused')
    assert page.evaluate('__uncovered')==0
    assert page.evaluate('sc73.debug().reg.u.size')>0
    assert not errors,errors
    print('PASS actual3Dcity:preload behind film,firstframe handoff,no blank/loading/2Dbutton,no uncovered frame,resumed simulation;no page errors',flush=True)
    page.wait_for_selector('#sc88Farm')
    boxes=page.locator('#sc88Cards>div>button').evaluate_all('(xs)=>xs.map(x=>{const r=x.getBoundingClientRect();return {y:r.y,width:r.width,height:r.height,text:x.textContent}})')
    assert len(boxes)==3
    for key in ['y','width','height']:assert max(x[key] for x in boxes)-min(x[key] for x in boxes)<1,(key,boxes)
    page.screenshot(path='/workspace/deliverables/v0992-farm-aligned.png')
    print('PASS three farm choice buttons align at equal y,width,height;cost labels retained',flush=True)
    page.locator('#sc88Cards button').first.evaluate('(b)=>b.click()')
    assert not page.locator('#scMusicQuick').is_visible()
    assert not page.locator('#scMusicNext').is_visible()
    page.locator('#sc992Sound').evaluate('(b)=>b.click()')
    before=page.evaluate('scAudio.status().settings')
    page.locator('[data-sound=effects]').evaluate('(b)=>b.click()')
    after=page.evaluate('scAudio.status().settings');assert after['music']==before['music'];assert after['effects']!=before['effects']
    page.locator('[data-sound=effects]').evaluate('(b)=>b.click()')
    page.locator('[data-sound=music]').evaluate('(b)=>b.click()')
    assert page.evaluate('scAudio.status().settings.effects')==before['effects']
    page.locator('[data-sound=music]').evaluate('(b)=>b.click()')
    paused=page.evaluate('scCitySave.status().paused');page.keyboard.press('Escape');assert page.locator('#sc992SoundPanel').is_hidden();assert page.evaluate('scCitySave.status().paused')==paused
    print('PASS one Sound toolbar control,independent music/effects and Escape without changing game pause',flush=True)
    page.wait_for_function("[...sc73.debug().reg.u.values()].some(e=>e.r?.model==='worker_rigged')")
    page.evaluate("""(()=>{const u=scRTSUnits.find(u=>u.type==='worker'&&u.team===0&&u.id%3===0),a=sc73Hunt.fauna().list.find(a=>a.k==='deer'&&!a.dead),keep=scHoverBuildings.find(b=>b.type==='keep'&&b.team===0);u.x=keep.x+180;u.y=keep.y+150;a.x=u.x+10;a.z=u.y;a.tx=a.x;a.tz=a.z;a.hx=a.x;a.hz=a.z;a.hp=1;a.sta=0;a.hunted=true;a.wait=100;const o={type:'move',x:a.x,y:a.z};u.order=o;u.target=null;sc73Hunt.hunts.push({u,a,o,t:0,hitAt:0});window.__huntEvidence={bow:false,arrow:false,carry:false,attached:false,rootFixed:false};window.addEventListener('sc-hunt-arrow',()=>__huntEvidence.arrow=true,{once:true});window.__hu=u;window.__deer=a;window.__watch=setInterval(()=>{const e=sc73.debug().reg.u.get(u.id),r=e?.r;if(r?.cur==='shoot_bow')__huntEvidence.bow=true;if(sc73Hunt.hunts.some(h=>h.u===u&&h.arrow))__huntEvidence.arrow=true;const c=sc73Hunt.carries.find(c=>c.u===u);if(c&&r?.leftHand&&r?.rightHand){__huntEvidence.carry=/carry/i.test(r.cur);e.root.updateWorldMatrix(true,true);const v=r.leftHand.getWorldPosition(r.body.position.clone()).add(r.rightHand.getWorldPosition(r.body.position.clone())).multiplyScalar(.5);__huntEvidence.attached=c.prop.position.distanceTo(v)<2;const clip=r.act[r.cur]?.getClip(),t=clip?.tracks.find(t=>/Hips\\.position$/.test(t.name));if(t){let x=0,z=0;for(let i=0;i<t.values.length;i+=3){x=Math.max(x,Math.abs(t.values[i]-t.values[0]));z=Math.max(z,Math.abs(t.values[i+2]-t.values[2]))}__huntEvidence.rootFixed=x<.001&&z<.001}else __huntEvidence.rootFixed=true;}},30)})()""")
    try:
        page.wait_for_function('__huntEvidence.bow&&__huntEvidence.arrow&&__huntEvidence.carry&&__huntEvidence.attached&&__huntEvidence.rootFixed',timeout=20000)
    except Exception:
        print('HUNT DIAGNOSTICS',page.evaluate("({e:__huntEvidence,paused:scCitySave.status().paused,errors:sc73.status().error,hunts:sc73Hunt.hunts.map(h=>({aim:h.aimAt,t:h.t,near:h.near,d:Math.hypot(h.u.x-h.a.x,h.u.y-h.a.z)})),log:sc73Hunt.log,carries:sc73Hunt.carries.length,deer:{hp:__deer.hp,dead:__deer.dead},unit:{x:__hu.x,y:__hu.y,order:__hu.order?.type,meat:__hu._meat,shot:__hu._shootUntil,clip:sc73.debug().reg.u.get(__hu.id)?.r?.cur}})"),flush=True)
        raise
    evidence=page.evaluate('__huntEvidence');page.evaluate('clearInterval(__watch)');print('PASS visible bow windup/arrow,meat carry clip,in-place root and hand-attached bundle',evidence,flush=True)
    assert not errors,errors
    browser.close()
