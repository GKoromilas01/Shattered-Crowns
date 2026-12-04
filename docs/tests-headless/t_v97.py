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
    page.wait_for_selector('#sc88Farm')
    page.locator('#sc88Cards button').first.click()
    page.wait_for_function('sc95Workers.harvesters.size > 0', timeout=120000)
    farm = page.evaluate("""(()=>{const a=[...sc95Workers.harvesters.values()];const id=a[0].farmId;return {id,actors:a.length,staff:scCityEconomy.snapshot().workforce.sites.find(s=>s.id===id),rigs:a.map(e=>({motion:e.r.cur,phase:e.r.phase,rate:e.r.rate,model:e.r.model,joints:e.r.body.getObjectByProperty('isSkinnedMesh',true)?.skeleton.bones.length})),models:[...sc95Workers.rigStates.values()].map(r=>r.model)}})()""")
    print('farm', json.dumps(farm), flush=True)
    assert farm['actors'] == min(3, farm['staff']['filled']), farm
    assert len({r['phase'] for r in farm['rigs']}) == farm['actors']
    assert len({r['motion'] for r in farm['rigs']}) == farm['actors']
    assert all(r['joints']==66 for r in farm['rigs'])
    page.evaluate('sc73.focus([...sc95Workers.harvesters.values()][0].root.position.x,[...sc95Workers.harvesters.values()][0].root.position.z)')
    page.wait_for_timeout(2000)
    page.evaluate("(()=>{const el=document.getElementById('field');for(let i=0;i<17;i++)el.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,clientX:680,clientY:380,deltaY:-100}));const e=[...sc95Workers.harvesters.values()][1];sc73.focus(e.root.position.x,e.root.position.z)})()")
    page.wait_for_timeout(1500)
    page.screenshot(path='/workspace/deliverables/v095-farm-close.png')
    page.evaluate("(()=>{const el=document.getElementById('field');for(let i=0;i<19;i++)el.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,clientX:680,clientY:380,deltaY:100}))})()")

    assert page.evaluate('(id)=>scCityEconomy.setWorkplaceOpen(id,false)',farm['id'])
    page.wait_for_function('sc95Workers.harvesters.size===0')
    assert page.evaluate('(id)=>scCityEconomy.setWorkplaceOpen(id,true)',farm['id'])
    page.wait_for_function('sc95Workers.harvesters.size>0')
    page.evaluate("document.getElementById('sc154Pause').click()")
    page.wait_for_timeout(500)
    times=page.evaluate('[...sc95Workers.harvesters.values()].map(e=>({time:e.r.mixer.time,pose:e.r.spine.quaternion.toArray()}))')
    page.wait_for_timeout(700)
    assert page.evaluate('[...sc95Workers.harvesters.values()].map(e=>({time:e.r.mixer.time,pose:e.r.spine.quaternion.toArray()}))')==times
    print('PASS: farm staff count, 3 motions, distinct phases, pause and workplace cleanup',flush=True)
    # Pause the simulation to keep people stable while testing camera/selection.
    page.evaluate("if(!scCitySave.status().paused)document.getElementById('sc154Pause').click()")
    if not BASELINE:
        profile = page.evaluate("({shadows:sc73.debug().renderer.shadowMap.enabled, ratio:sc94Performance.profile('low').pixelRatio})")
        assert profile == {'shadows': False, 'ratio': 0.65}, profile
    page.evaluate("(()=>{const k=sc66World.buildings().find(b=>b.type==='keep'&&b.team===0);sc73.focus(k.x,k.y)})()")
    page.wait_for_timeout(1000)
    def camera():return page.evaluate("({pos:sc73.debug().cam.position.toArray(),rot:sc73.debug().cam.quaternion.toArray(),zoom:scMapZoom.get(),center:sc73.debug().t.slice(0,2)})")
    before=camera()
    pt=page.evaluate("(()=>{const k=sc66World.buildings().find(b=>b.type==='keep'&&b.team===0);return sc73Screen(k.x,k.y)})()")
    page.mouse.click(pt['x'],pt['y'])
    page.wait_for_timeout(500)
    assert camera()==before,(before,camera())
    count=page.evaluate('scRTSUnits.length')
    page.evaluate("[...document.querySelectorAll('button')].find(x=>x.offsetWidth&&/^Worker/.test(x.textContent)).click()")
    page.wait_for_timeout(500)
    assert camera()==before,(before,camera())
    print('PASS: keep selection and worker recruitment leave camera position/rotation/zoom unchanged',flush=True)
    # Return through the actual saved-city entry, starting with a paused saved city.
    page.evaluate('scSavedCity.save()')
    page.evaluate("document.getElementById('sc50GameMenu').click()")
    page.locator('#sc50Return').click()
    page.wait_for_function("document.getElementById('sc1310Welcome').hidden && !scCitySave.status().paused")
    print('PASS: Return to Game restores a paused save and resumes gameplay',flush=True)
    page.evaluate("document.getElementById('sc154Pause').click()")
    assert page.evaluate('scCitySave.status().paused')
    # Zoom attenuation follows the real camera, without changing music preferences.
    page.evaluate("(()=>{const el=document.getElementById('field');for(let i=0;i<30;i++)el.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,clientX:680,clientY:380,deltaY:100}))})()")
    page.wait_for_timeout(300)
    assert page.evaluate('sc97WorkAudio.gain()')==0
    settings=page.evaluate('scAudio.status().settings')
    page.evaluate("(()=>{const el=document.getElementById('field');for(let i=0;i<40;i++)el.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,clientX:680,clientY:380,deltaY:-100}))})()")
    page.wait_for_timeout(300)
    assert page.evaluate('sc97WorkAudio.gain()')==1
    assert page.evaluate('scAudio.status().settings')==settings
    page.evaluate("(()=>{const el=document.getElementById('field');for(let i=0;i<19;i++)el.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,clientX:680,clientY:380,deltaY:100}))})()")
    print('PASS: work mix silent zoomed out, full near-camera mix zoomed in; music settings unchanged',flush=True)
    # Reproduce the actual film path, not a fake playing-video flag.
    page.evaluate("window.__drawCalls=0;window.__frameOriginal=sc73.frame;sc73.frame=function(...args){__drawCalls++;return __frameOriginal.apply(this,args)};sc62Scenes.play(sc62Scenes.types()[0])")
    page.wait_for_selector('#sc62Scene video')
    page.wait_for_function("document.querySelector('#sc62Scene video').currentTime > .1")
    page.evaluate("document.querySelector('#sc62Scene video').pause()")
    assert not page.locator('#sc1311PauseOverlay').is_visible()
    page.evaluate('window.__drawCalls=0')
    page.wait_for_timeout(2500)
    film = page.evaluate("({draws:__drawCalls,time:document.querySelector('#sc62Scene video')?.currentTime,quality:document.querySelector('#sc62Scene video')?.getVideoPlaybackQuality?.().toJSON?.()||null})")
    print('film (paused on a decoded frame)', json.dumps(film), flush=True)
    if BASELINE:
        assert film['draws'] > 0, film
    else:
        assert film['draws'] == 0, film
    page.evaluate('sc62Scenes.cancel()')
    page.wait_for_function('__drawCalls > 0')
    page.evaluate("document.getElementById('sc88Later')?.click()")
    # Bring a known worker into view; use screen projection, not assumed map coords.
    page.evaluate("window.__worker=scRTSUnits.find(u=>u.team===0&&u.type==='worker');sc73.focus(__worker.x,__worker.y)")
    page.wait_for_timeout(2000)
    before = page.evaluate('sc73.debug().t.slice(0,2)')
    ground = page.evaluate("""(()=>{const people=scRTSUnits.filter(u=>u.team===0).map(u=>sc73Screen(u.x,u.y)).filter(Boolean);for(const y of [230,300,450,550])for(const x of [230,350,500,850,1050,1200]){if(document.elementFromPoint(x,y)?.closest('main')&&sc73.debug().groundAt(x,y)&&people.every(p=>Math.hypot(p.x-x,p.y-y)>100))return{x,y}}throw Error('No empty ground for pan test')})()""")
    print('control ground', ground, flush=True)
    def drag(x0, y0, x1, y1, button=0, shift=False):
        # Dispatch to the real viewport listener without dozens of CDP roundtrips
        # through a slow software GPU. Projection/selection still use the real city.
        page.evaluate('''a=>{const el=document.getElementById('field'),buttons=a.button===2?2:1;
          const send=(type,x,y,down)=>el.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,pointerId:1,pointerType:'mouse',clientX:x,clientY:y,button:a.button,buttons:down?buttons:0,shiftKey:a.shift}));
          send('pointerdown',a.x0,a.y0,true);send('pointermove',a.x1,a.y1,true);send('pointerup',a.x1,a.y1,false)}''',
          dict(x0=x0,y0=y0,x1=x1,y1=y1,button=button,shift=shift))
    drag(ground['x'], ground['y'], ground['x']+100, ground['y']+30)
    after = page.evaluate('sc73.debug().t.slice(0,2)')
    assert before != after, (before, after)
    # Focus again and draw a Shift-selection around the visible worker.
    page.evaluate('sc73.focus(__worker.x,__worker.y)')
    page.wait_for_timeout(2000)
    pt = page.evaluate('sc73Screen(__worker.x,__worker.y)')
    before = page.evaluate('sc73.debug().t.slice(0,2)')
    drag(pt['x']-55, pt['y']-70, pt['x']+55, pt['y']+50, shift=True)
    page.wait_for_timeout(700)
    selection = page.evaluate('scRTSSelected.map(u=>u.id)')
    assert page.evaluate('__worker.id') in selection, {'point': pt, 'selected': selection}
    assert page.evaluate('sc73.debug().t.slice(0,2)') == before
    before = page.evaluate('sc73.debug().goal.yaw')
    drag(330,300,450,320,button=2)
    assert page.evaluate('sc73.debug().goal.yaw') != before
    print('PASS: pan, Shift selection, right rotation, film map suppression/resume', flush=True)
    assert not errors, errors
    browser.close()
