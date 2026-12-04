"""Apply the owner-requested startup/timing/camera corrections to full0.95."""
import argparse,importlib.util,json,base64
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('b94',ROOT/'scripts/build-v094.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
def build(source,output,web):
 html=source.read_text();assert "window.scGameVersion='0.95.0'" in html
 html=html.replace('</head>','<script id="sc96Captions">'+(ROOT/'src/v096/caption-timing.js').read_text()+'</script></head>',1)
 html=b.replace_script(html,'sc50Intro',(ROOT/'src/v050/intro.js').read_text())
 html=b.replace_script(html,'sc50OpeningStoryModule',(ROOT/'src/v050/opening-story.js').read_text())
 html=b.replace_script(html,'sc62FirstScenes',(ROOT/'src/v062/first-scenes.js').read_text())
 media=json.loads(b.script_content(html,'sc47Media'));media['video']['funeral']='data:video/webm;base64,'+base64.b64encode((ROOT/'assets/v096/runtime/kings-funeral.webm').read_bytes()).decode();html=b.replace_script(html,'sc47Media',json.dumps(media,separators=(',',':')))
 html=b.replace_script(html,'sc63Proverbs',(ROOT/'src/v063/proverbs.js').read_text())
 html=b.replace_script(html,'sc73Loader',(ROOT/'src/v073/loader.js').read_text())
 module=(ROOT/'src/v073/kit.js').read_text()+'\n'+(ROOT/'src/v073/game3d.js').read_text().replace("import { makeKit } from './kit.js';\n",'',1)
 html=b.replace_script(html,'sc73Game',json.dumps(module).replace('</','<\\/'))
 # Startup framing may center the city, but must retain the user's chosen zoom.
 anchor='window.scMapZoom.set(z);const r=canvas.getBoundingClientRect();'
 assert html.count(anchor)==1
 html=html.replace(anchor,"if(!window.sc73?.enabled())window.scMapZoom.set(z);const r=canvas.getBoundingClientRect();",1)
 html=html.replace('0.95.0','0.96.0');output.parent.mkdir(parents=True,exist_ok=True);output.write_text(html);b.write_web(html,web,'0.96.0');print(output.stat().st_size)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('output',type=Path);p.add_argument('web',type=Path);a=p.parse_args();build(a.source,a.output,a.web)
