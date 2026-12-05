"""Opening re-edit: reusable footage, deathbed bridge and authored subtitle cues."""
import argparse,importlib.util,json,base64
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('b',ROOT/'scripts/build-v094.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
def build(source,output,web):
 html=source.read_text();assert "window.scGameVersion='0.99.3'" in html
 for sid,path in [('sc50Intro','src/v050/intro.js'),('sc50OpeningStoryModule','src/v050/opening-story.js')]:html=b.replace_script(html,sid,(ROOT/path).read_text())
 media=json.loads(b.script_content(html,'sc47Media'));assert 'king_last_hours' not in media['video'];media['video']['king_last_hours']='data:video/webm;base64,'+base64.b64encode((ROOT/'assets/v0994/runtime/king-last-hours.webm').read_bytes()).decode();html=b.replace_script(html,'sc47Media',json.dumps(media,separators=(',',':')))
 html=html.replace('0.99.3','0.99.4');output.parent.mkdir(parents=True,exist_ok=True);output.write_text(html);b.write_web(html,web,'0.99.4');print(output.stat().st_size)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('output',type=Path);p.add_argument('web',type=Path);a=p.parse_args();build(a.source,a.output,a.web)
