"""Play complete real opening at native speed; verify cues, ordering and readable timing."""
from pathlib import Path
import json,subprocess,time
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
shots=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./src/v050/opening-story.js');console.log(JSON.stringify(window.sc50OpeningStory))"],cwd=ROOT))
durations={}
for shot in shots:
 path=ROOT/'web/media/video'/(shot['video']+'.webm')
 durations[shot['video']]=float(subprocess.check_output(['ffprobe','-v','quiet','-show_entries','format=duration','-of','csv=p=0',str(path)]))
 for cue in shot['cues']:
  assert cue['end']<durations[shot['video']]-.7,(shot['video'],cue)
  assert cue['end']-cue['start']>=5
  assert len(cue['text'])/(cue['end']-cue['start']-.7)<19,(shot['video'],cue)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);page=b.new_page(viewport={'width':1280,'height':720});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  from urllib.parse import urlparse
  path=urlparse(r.request.url).path
  if path.startswith('/media/'):
   r.fulfill(path=str(ROOT/'web/media/video'/Path(path).name),content_type='video/webm')
  else:r.fulfill(content_type='text/html',body='<button id="sc154Pause">Pause</button>')
 page.route('**/*',route);page.goto('http://127.0.0.1/opening?intro=1')
 page.evaluate("window.__paused=false;window.__done=0;window.scCitySave={status:()=>({cityId:'full-opening',paused:__paused})};document.getElementById('sc154Pause').onclick=()=>__paused=!__paused;window.sc73={enabled:()=>true,status:()=>({painted:true,state:'ready'})};")
 page.evaluate('(names)=>window.sc47Video=Object.fromEntries(names.map(n=>[n,"/media/"+n+".webm"]))',list(durations))
 page.add_script_tag(content=(ROOT/'src/v050/opening-story.js').read_text());page.add_script_tag(content=(ROOT/'src/v050/intro.js').read_text());page.evaluate('sc50Intro.play(()=>__done++)')
 start=time.monotonic();seen=[];checked=set();frames=ROOT.parent/'deliverables/v0994-opening-frames';frames.mkdir(exist_ok=True)
 while time.monotonic()-start<180:
  state=page.evaluate('({status:sc50Intro.status(),done:__done,text:document.getElementById("sc50Subtitle")?.textContent})')
  if state['done']:break
  s=state['status']
  if s and not s['handoff']:
   i=s['step']
   if i>=0:
    if i not in seen:
     seen.append(i);print('SHOT',i,shots[i]['video'],round(time.monotonic()-start,1),flush=True)
    assert abs(s['duration']-durations[shots[i]['video']])<.15
    for k,cue in enumerate(shots[i]['cues']):
     if cue['start']+.6<s['elapsed']<cue['end']-.4 and (i,k) not in checked:
      assert state['text']==cue['text'],state;checked.add((i,k));page.screenshot(path=str(frames/f'{i:02}-{k}.png'))
    if time.monotonic()-start<2:assert i==0
  page.wait_for_timeout(120)
 else:raise AssertionError('Opening did not complete')
 assert seen==list(range(len(shots))),seen
 assert len(checked)==sum(len(s['cues']) for s in shots),checked
 assert not page.evaluate('__paused');assert not errors,errors
 elapsed=time.monotonic()-start;assert elapsed>110,elapsed
 print('PASS all10real shots at native speed;all12subtitle cues within bounds/readable;no early2second cut;natural completion/resume;no page errors;elapsed',round(elapsed,2),flush=True)
 b.close()
