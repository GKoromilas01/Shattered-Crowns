"""Owner-scoped0.97: quieter work hits, resumed entry, single-click order handling."""
import argparse,importlib.util,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('b',ROOT/'scripts/build-v094.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
def patch_audio(s):
 for old,new in [("if(near<.6)return;const nn=","if(near<.6)return;const workZoom=window.sc97WorkAudio?.gain()??1;if(workZoom<=0)return;const nn="),('vol=.3*nn*nn+.02','vol=(.3*nn*nn+.02)*.7*workZoom'),('g.gain.value=.342*nn*nn+.018','g.gain.value=(.342*nn*nn+.018)*.7*workZoom')]:
  if s.count(old)!=1:raise ValueError('Work audio gain anchor mismatch')
  s=s.replace(old,new,1)
 return s
def patch_legacy_camera(s):
 for old,new in [("if(e.button!==2||e.target.closest('button,input,select,textarea'))return;","if(window.sc73?.enabled()){window.scRightDragDistance=0;return;}if(e.button!==2||e.target.closest('button,input,select,textarea'))return;"),("if(!drag||e.pointerId!==drag.id)return;","if(window.sc73?.enabled()||!drag||e.pointerId!==drag.id)return;")]:
  if s.count(old)!=1:raise ValueError('Legacy camera input anchor mismatch')
  s=s.replace(old,new,1)
 return s
def patch_legacy_background(s):
 old='if(suspended){requestAnimationFrame(frame);return;}'
 new="if(suspended||window.sc73?.enabled()||document.hidden||document.getElementById('sc47Intro')||document.getElementById('sc62Scene')||document.getElementById('sc1310Welcome')?.hidden===false){drag=null;keys.clear();requestAnimationFrame(frame);return;}"
 if s.count(old)!=1:raise ValueError('Legacy camera frame anchor mismatch')
 return s.replace(old,new,1)
def build(source,output,web):
 html=source.read_text();assert "window.scGameVersion='0.96.0'" in html
 html=html.replace('</head>','<script id="sc97WorkAudio">'+(ROOT/'src/v097/work-audio.js').read_text()+'</script><style id="sc97CinematicPause">html:has(#sc47Intro) #sc1311PauseOverlay,html:has(#sc62Scene) #sc1311PauseOverlay{display:none!important}</style></head>',1)
 html=b.replace_script(html,'scAudioController',patch_audio(b.script_content(html,'scAudioController')))
 html=b.replace_script(html,'sc148SingleCamera',patch_legacy_background(patch_legacy_camera(b.script_content(html,'sc148SingleCamera'))))
 html=b.replace_script(html,'sc50EntryModule',(ROOT/'src/v050/entry.js').read_text())
 html=html.replace('0.96.0','0.97.0');output.parent.mkdir(parents=True,exist_ok=True);output.write_text(html);b.write_web(html,web,'0.97.0');print(output.stat().st_size)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('output',type=Path);p.add_argument('web',type=Path);a=p.parse_args();build(a.source,a.output,a.web)
