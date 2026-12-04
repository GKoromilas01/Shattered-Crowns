"""Exercise all narrative films using real media and the production presentation code."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':1366,'height':768},reduced_motion='reduce')
 page.set_default_timeout(30000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('http://localhost:8767/__story?intro=1',lambda r:r.fulfill(content_type='text/html',body='<html><body><button id="sc154Pause">Pause</button></body></html>'))
 page.goto('http://localhost:8767/__story?intro=1')
 page.evaluate("(()=>{window.__paused=false;window.__done=0;window.scCitySave={status:()=>({cityId:'fixture',paused:__paused})};document.getElementById('sc154Pause').onclick=()=>__paused=!__paused;})()")
 page.add_script_tag(path=str(root/'src/v096/caption-timing.js'));page.add_script_tag(path=str(root/'src/v050/opening-story.js'))
 page.evaluate("async()=>{window.sc47Video=Object.fromEntries(await Promise.all(['dawn','funeral','village','calm','attack','march','hill','house','market','raiders','milestone_parade','milestone_homes','milestone_market','milestone_growth','school','chapel','theater','shipyard'].map(async k=>[k,URL.createObjectURL(await (await fetch('/media/video/'+k+'.webm')).blob())])))}")
 page.add_script_tag(path=str(root/'src/v050/intro.js'));page.evaluate('sc50Intro.play(()=>__done++)')
 for i in range(10):
  page.wait_for_function('(i)=>document.getElementById("sc47Intro")?.dataset.step===String(i)',arg=i)
  page.wait_for_function('document.querySelector("#sc47Intro video")?.readyState>=2')
  page.evaluate("(()=>{const v=document.querySelector('#sc47Intro video');v.pause();v.currentTime=v.duration*.5;v.dispatchEvent(new Event('timeupdate'))})()")
  page.wait_for_timeout(300)
  page.wait_for_function('document.getElementById("sc50Subtitle").textContent.length>0')
  state=page.evaluate("(()=>{const i=+document.getElementById('sc47Intro').dataset.step,s=sc50OpeningStory[i],v=document.querySelector('#sc47Intro video');return{key:s.video,text:document.getElementById('sc50Subtitle').textContent,valid:s.lines.includes(document.getElementById('sc50Subtitle').textContent),rate:v.playbackRate,muted:v.muted}})()")
  assert state['valid'] and state['muted'] and .25<=state['rate']<=1,state
  if state['key']=='funeral':page.screenshot(path='/workspace/deliverables/v096-funeral-subtitle.png')
  print('opening',state,flush=True)
  if i<9:page.keyboard.press('Enter')
 page.keyboard.press('Escape');page.wait_for_function('!document.getElementById("sc47Intro")');print('ending',page.evaluate('({done:__done,paused:__paused})'),flush=True);page.wait_for_function('__done===1&&!__paused')
 page.add_script_tag(path=str(root/'src/v062/first-scenes.js'))
 types=page.evaluate('sc62Scenes.types()');assert len(types)==8
 for kind in types:
  assert page.evaluate('(k)=>sc62Scenes.play(k)',kind)
  page.wait_for_function('document.querySelector("#sc62Scene video")?.readyState>=2')
  page.evaluate("(()=>{const v=document.querySelector('#sc62Scene video');v.pause();v.currentTime=v.duration*.5})()")
  page.wait_for_function('document.getElementById("sc62Subtitle").textContent.length>0')
  assert page.evaluate('document.querySelector("#sc62Scene video").muted')
  page.locator('#sc62Continue').click();page.wait_for_function('!document.getElementById("sc62Scene")')
 assert not errors,errors
 print('PASS:10 opening +8 milestone films decode, verse renders, rate bounded, score preserved, skip/pause ownership restored',flush=True)
 b.close()
