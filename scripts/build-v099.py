"""Build the complete owner 0.99 film-and-wisdom candidate from verified 0.98."""
import argparse,base64,importlib.util,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('b',ROOT/'scripts/build-v094.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
def build(source,output,web):
 html=source.read_text();assert "window.scGameVersion='0.98.0'" in html
 media=json.loads(b.script_content(html,'sc47Media'))
 for key,name in {'realm_dawn':'realm-dawn','empty_throne':'empty-throne','founding_fire':'founding-fire','first_caravan':'first-caravan','monastery_hospitality':'monastery-hospitality','school_learning':'school-learning'}.items():
  media['video'][key]='data:video/webm;base64,'+base64.b64encode((ROOT/f'assets/v099/runtime/{name}.webm').read_bytes()).decode()
 html=b.replace_script(html,'sc47Media',json.dumps(media,separators=(',',':')))
 portraits={key:'data:image/jpeg;base64,'+base64.b64encode((ROOT/f'assets/v099/originals/{name}.jpg').read_bytes()).decode() for key,name in {'aristotle':'aristotle-bust-wide','confucius':'confucius-bust'}.items()}
 html=html.replace('</head>','<script id="sc99WisdomLibrary">'+(ROOT/'src/v099/proverb-library.js').read_text()+'</script><script id="sc99Portraits">window.sc99Portraits='+json.dumps(portraits)+';</script></head>',1)
 html=html.replace('</head>','<style id="sc99WisdomStyle">'+(ROOT/'src/v099/wisdom.css').read_text()+'</style></head>',1)
 for sid,path in [('sc50OpeningStoryModule','src/v050/opening-story.js'),('sc62FirstScenes','src/v062/first-scenes.js'),('sc63Proverbs','src/v063/proverbs.js'),('sc70MediaPresentation','src/v070/presentation.js')]:
  html=b.replace_script(html,sid,(ROOT/path).read_text())
 start=html.index('/* v0.34 milestone story cards:');end=html.index('/* v0.33 collapsible building details */',start)
 html=html[:start]+(ROOT/'src/v069/milestones.js').read_text()+'\n'+html[end:]
 html=html.replace('0.98.0','0.99.0');output.parent.mkdir(parents=True,exist_ok=True);output.write_text(html);b.write_web(html,web,'0.99.0');print(output.stat().st_size)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('output',type=Path);p.add_argument('web',type=Path);a=p.parse_args();build(a.source,a.output,a.web)
