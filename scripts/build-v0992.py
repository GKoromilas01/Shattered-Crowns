"""Natural crossfades,first-world-frame handoff and owner30% work-hit reduction."""
import argparse,base64,importlib.util,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('b',ROOT/'scripts/build-v094.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
def build(source,output,web):
 html=source.read_text();assert "window.scGameVersion='0.99.1'" in html
 for sid,path in [('scAudioController','src/v070/audio-controller.js'),('sc50Intro','src/v050/intro.js'),('sc50OpeningStoryModule','src/v050/opening-story.js'),('sc94Performance','src/v094/performance.js'),('sc97WorkAudio','src/v097/work-audio.js'),('sc95WorkerAnimation','src/v095/worker-animation.js')]:html=b.replace_script(html,sid,(ROOT/path).read_text())
 module=(ROOT/'src/v073/kit.js').read_text()+'\n'+(ROOT/'src/v073/game3d.js').read_text().replace("import { makeKit } from './kit.js';\n",'',1)
 html=b.replace_script(html,'sc73Game',json.dumps(module).replace('</','<\\/'))
 html=html.replace('</head>','<script id="sc992WorkSlots">'+(ROOT/'src/v0992/work-slots.js').read_text()+'</script></head>',1)
 html=html.replace('</body>','<script id="sc992SoundControls">'+(ROOT/'src/v0992/sound-controls.js').read_text()+'</script></body>',1)
 dawn='data:image/webp;base64,'+base64.b64encode((ROOT/'assets/v0992/runtime/realm-dawn-cover.webp').read_bytes()).decode()
 html=b.replace_script(html,'sc98Startup','window.sc98Dawn='+json.dumps(dawn)+';'+(ROOT/'src/v098/startup.js').read_text())
 html=html.replace('</head>','<style id="sc992FarmCards">'+(ROOT/'src/v0992/farm-cards.css').read_text()+'</style></head>',1)
 html=html.replace('0.99.1','0.99.2');output.parent.mkdir(parents=True,exist_ok=True);output.write_text(html);b.write_web(html,web,'0.99.2');print(output.stat().st_size)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('output',type=Path);p.add_argument('web',type=Path);a=p.parse_args();build(a.source,a.output,a.web)
