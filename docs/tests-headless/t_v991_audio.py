"""Real recorded audio, native local-file branch and online WebAudio branch."""
from pathlib import Path
import base64
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for native in [True,False]:
  page=b.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('**/audio-fixture',lambda r:r.fulfill(content_type='text/html',body='<div id="sc146Menu"></div><div id="sc1310Welcome" hidden></div><button id="unlock">Start</button>'))
  page.goto('http://127.0.0.1/audio-fixture')
  page.evaluate("""localStorage.clear();window.__created=[];window.__mediaGraph=0;const create=document.createElement.bind(document);document.createElement=function(tag,...args){const e=create(tag,...args);if(tag==='audio')__created.push(e);return e};const old=AudioContext.prototype.createMediaElementSource;AudioContext.prototype.createMediaElementSource=function(...args){__mediaGraph++;return old.apply(this,args)};void 0;""")
  music='data:audio/mpeg;base64,'+base64.b64encode((ROOT/'web/media/music/host.mp3').read_bytes()).decode()
  page.evaluate('(src)=>window.sc47Music={host:src}',music)
  src=(ROOT/'src/v070/audio-controller.js').read_text().replace("const nativeFileMusic=location.protocol==='file:';",'const nativeFileMusic='+str(native).lower()+';')
  page.add_script_tag(content=src)
  page.evaluate("scMusic.select('leo_host');scAudio.configure({music:true,effects:true,muted:false,volume:50})")
  page.click('#unlock');page.wait_for_function('scPlaylist.status().position>2',timeout=20000)
  assert page.evaluate('__mediaGraph')==(0 if native else 1)
  assert page.evaluate('scPlaylist.status().playing')
  if native:
   assert page.evaluate('scPlaylist.status().volume')>0
   page.evaluate("""async()=>{const a=__created[0];window.__meterCtx=new AudioContext();await __meterCtx.resume();window.__meter=__meterCtx.createAnalyser();__meter.fftSize=2048;__meterCtx.createMediaStreamSource(a.captureStream()).connect(__meter)}""")
   page.wait_for_function("(()=>{const a=new Float32Array(__meter.fftSize);__meter.getFloatTimeDomainData(a);return a.some(x=>Math.abs(x)>.0001)})()",timeout=15000)
  page.evaluate('scAudio.configure({muted:true})');assert not page.evaluate('scPlaylist.status().playing')
  page.evaluate('scAudio.configure({muted:false,volume:20})');page.click('#unlock');page.wait_for_function('scPlaylist.status().playing')
  page.evaluate("scMusic.next();scMusic.select('leo_host')");page.wait_for_function('scPlaylist.status().position>0')
  assert not errors,errors
  print('PASS', 'local-file native output with nonzero captured PCM' if native else 'online WebAudio output', 'playback,mute/unmute,volume and track selection',flush=True)
  page.close()
 b.close()
