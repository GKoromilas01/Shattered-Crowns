"""Build worker/harvest integration on the verified complete0.94 standalone."""
import argparse
import base64
import importlib.util
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('build94',ROOT/'scripts/build-v094.py')
previous=importlib.util.module_from_spec(spec)
spec.loader.exec_module(previous)


def patch_staff(html):
    anchor='window.sc73.frame(ctx,{W,H,buildings,nodes,units,sites:'
    if html.count(anchor)!=1:
        raise ValueError('Expected exactly one renderer snapshot')
    replacement="window.sc73.frame(ctx,{W,H,buildings,nodes,units,farmStaff:scScenario==='city'?buildings.filter(b=>b.type==='farm'&&b.team===0).map(b=>({id:b.id,filled:employment.byId.get(b.id)?.count||0,paused:!!b.cityWorkPaused})):[],cityPaused:paused||scOverview||document.hidden,sites:"
    return html.replace(anchor,replacement,1)


def build(source,standalone,web):
    html=source.read_text(encoding='utf-8')
    if "window.scGameVersion='0.94.0'" not in html or '<script id="sc94Performance">' not in html:
        raise ValueError('Use the verified full0.94 offline HTML')
    if '<script id="sc95WorkerAnimation">' in html:
        raise ValueError('Worker patch already applied')
    html=patch_staff(html)
    policy=(ROOT/'src/v095/worker-animation.js').read_text()
    html=html.replace('</head>','<script id="sc95WorkerAnimation">'+policy+'</script></head>',1)
    module=(ROOT/'src/v073/kit.js').read_text()+'\n'+(ROOT/'src/v073/game3d.js').read_text().replace("import { makeKit } from './kit.js';\n",'',1)
    html=previous.replace_script(html,'sc73Game',json.dumps(module).replace('</','<\\/'))
    people=json.loads(previous.script_content(html,'sc73People'))
    asset=(ROOT/'assets/v095/people/woodland_worker_rigged.glb').read_bytes()
    people['glbs']['woodland_worker_rigged']=base64.b64encode(asset).decode()
    html=previous.replace_script(html,'sc73People',json.dumps(people,separators=(',',':')).replace('</','<\\/'))
    html=html.replace('0.94.0','0.95.0')
    standalone.parent.mkdir(parents=True,exist_ok=True)
    standalone.write_text(html,encoding='utf-8')
    previous.write_web(html,web,'0.95.0')
    print(json.dumps({'version':'0.95.0','standalone_bytes':standalone.stat().st_size,'people':len(people['glbs'])}))


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('source',type=Path);p.add_argument('standalone',type=Path);p.add_argument('web',type=Path)
    args=p.parse_args();build(args.source,args.standalone,args.web)
