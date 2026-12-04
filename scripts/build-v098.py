"""Owner-scoped0.98: opening breathing/read time and first-painted settlement entry."""
import argparse,base64,importlib.util,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('b',ROOT/'scripts/build-v094.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
def build(source,output,web):
 html=source.read_text();assert "window.scGameVersion='0.97.0'" in html
 dawn='data:image/webp;base64,'+base64.b64encode((ROOT/'assets/v098/runtime/settlement-dawn.webp').read_bytes()).decode()
 head='<script id="sc98StoryPace">'+(ROOT/'src/v098/story-pace.js').read_text()+'</script><script id="sc98Startup">window.sc98Dawn='+json.dumps(dawn)+';'+(ROOT/'src/v098/startup.js').read_text()+'</script>'
 html=html.replace('</head>',head+'</head>',1)
 for sid,path in [('sc50Intro','src/v050/intro.js'),('sc50OpeningStoryModule','src/v050/opening-story.js'),('sc73Loader','src/v073/loader.js'),('sc65BannerModule','src/v065/banner.js')]:html=b.replace_script(html,sid,(ROOT/path).read_text())
 # Suppress only the obsolete automatic startup hint; preserve the rest of presentation.
 import re
 match=re.search(r'(<script[^>]*id=["\']sc71DisplayPresentation["\'][^>]*>)(.*?)(</script>)',html,re.S)
 assert match, 'presentation block missing'
 presentation=match.group(2)
 start=presentation.index("window.addEventListener('sc-city-started',()=>{try{if(sessionStorage.getItem('sc77Tip'))")
 end=presentation.index('/* v0.77.4:',start)
 presentation=presentation[:start]+'/*0.98: controls remain in Help; no automatic city-entry toast.*/'+presentation[end:]
 html=html[:match.start(2)]+presentation+html[match.end(2):]
 module=(ROOT/'src/v073/kit.js').read_text()+'\n'+(ROOT/'src/v073/game3d.js').read_text().replace("import { makeKit } from './kit.js';\n",'',1)
 html=b.replace_script(html,'sc73Game',json.dumps(module).replace('</','<\\/'))
 html=html.replace('0.97.0','0.98.0');output.parent.mkdir(parents=True,exist_ok=True);output.write_text(html);b.write_web(html,web,'0.98.0');print(output.stat().st_size)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('output',type=Path);p.add_argument('web',type=Path);a=p.parse_args();build(a.source,a.output,a.web)
