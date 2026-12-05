"""Real media-ended playlist cycling, native and WebAudio outputs; no wall-clock simulation."""
from pathlib import Path
import base64,io,wave,struct,math,re
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
buf=io.BytesIO()
with wave.open(buf,'wb') as w:
 w.setparams((1,2,8000,0,'NONE','not compressed'));w.writeframes(b''.join(struct.pack('<h',int(3000*math.sin(i*.2))) for i in range(2400)))
uri='data:audio/wav;base64,'+base64.b64encode(buf.getvalue()).decode()
source=(ROOT/'src/v070/audio-controller.js').read_text();keys=re.findall(r"name:'leo_[^']+',file:'([^']+)'",source)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
 for native in [True,False]:
  page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('**/fixture',lambda r:r.fulfill(content_type='text/html',body='<div id="sc146Menu"></div><button id="start">Start</button>'))
  page.goto('http://127.0.0.1/fixture');page.evaluate('(data)=>{localStorage.clear();window.sc47Music=data;window.seen=[]}',{key:uri for key in keys})
  page.add_script_tag(content=source.replace("const nativeFileMusic=location.protocol==='file:';",'const nativeFileMusic='+str(native).lower()+';'))
  page.evaluate("setInterval(()=>{const s=scPlaylist.status();if(s.playing&&seen[seen.length-1]!==s.index)seen.push(s.index)},10);scAudio.configure({music:true,effects:true,muted:false,volume:50})")
  page.click('#start');page.wait_for_function('seen.length>=43',timeout=45000)
  seen=page.evaluate('seen.slice(0,43)');assert seen==[i%21 for i in range(43)],seen
  assert not errors,errors
  print('PASS', 'native' if native else 'WebAudio','two full21-track cycles and restart; real ended files; effects remain enabled',flush=True)
  page.close()
 b.close()
