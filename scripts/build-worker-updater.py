"""Build the small local HTML updater, using compressed existing assets."""
import base64,gzip,importlib.util,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('build',ROOT/'scripts/build-v095.py');build=importlib.util.module_from_spec(spec);spec.loader.exec_module(build)
module=(ROOT/'src/v073/kit.js').read_text()+'\n'+(ROOT/'src/v073/game3d.js').read_text().replace("import { makeKit } from './kit.js';\n",'',1)
payload={'game':json.dumps(module).replace('</','<\\/'),'policy':(ROOT/'src/v095/worker-animation.js').read_text(),'asset':base64.b64encode(gzip.compress((ROOT/'assets/v095/people/woodland_worker_rigged.glb').read_bytes(),mtime=0)).decode(),'staff':build.patch_staff('window.sc73.frame(ctx,{W,H,buildings,nodes,units,sites:')}
header='''<!doctype html><html lang="el"><meta charset="utf-8"><title>Shattered Crowns 0.95</title><style>body{max-width:740px;margin:40px auto;padding:20px;font:18px/1.6 system-ui;background:#f7f5ef;color:#203b33}input,button{font:inherit;padding:12px;max-width:100%}button{background:#234b3e;color:white;border:0;border-radius:8px;cursor:pointer;margin-top:16px}button:disabled{opacity:.5}</style><h1>Shattered Crowns 0.94 → 0.95</h1><p>Κατέβασε αυτή τη σελίδα HTML και άνοιξέ την από τις Λήψεις με Chrome. Διάλεξε το <b>πλήρες HTML της 0.94</b>. Θα δημιουργηθεί το <b>shattered-crowns-0.95.html</b>, με έγχρωμους εργάτες και τρεις διαφορετικές κινήσεις στο χωράφι.</p><p>Η μετατροπή γίνεται στον υπολογιστή σου. Το αρχικό αρχείο παραμένει ανέπαφο.</p><input id="file" type="file" accept=".html,text/html"><br><button id="build" disabled>Δημιουργία και λήψη της 0.95</button><p id="status" role="status"></p>'''
js=r'''
'use strict';const file=document.getElementById('file'),button=document.getElementById('build'),status=document.getElementById('status');file.onchange=()=>{button.disabled=!file.files.length;status.textContent=''};
button.onclick=async()=>{button.disabled=true;status.textContent='Ετοιμάζω την 0.95…';try{
if(location.protocol!=='file:'&&!['localhost','127.0.0.1'].includes(location.hostname))throw Error('Άνοιξε πρώτα αυτή τη σελίδα HTML από τις Λήψεις του υπολογιστή σου.');
const source=await file.files[0].text(),payload=JSON.parse(document.getElementById('payload').textContent),edits=[];
if(!source.includes("window.scGameVersion='0.94.0'")||!source.includes('<script id="sc94Performance">')||source.includes('<script id="sc95WorkerAnimation">'))throw Error('Διάλεξε το πλήρες HTML της 0.94.');
function add(at,end,text){if(at<0||end<at)throw Error('Δεν βρέθηκε αναμενόμενο σημείο του αρχείου.');edits.push({at,end,text})}
function part(sid){const at=source.indexOf('<script id="'+sid+'"');if(at<0)throw Error('Λείπει τμήμα: '+sid);const a=source.indexOf('>',at)+1,b=source.indexOf('<'+'/script>',a);if(b<0)throw Error('Ελλιπές αρχείο.');return{a,b}}
const zipped=Uint8Array.from(atob(payload.asset),c=>c.charCodeAt(0)),asset=new Uint8Array(await new Response(new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());let encoded='';for(let i=0;i<asset.length;i+=24576)encoded+=btoa(String.fromCharCode(...asset.subarray(i,i+24576)));
let p=part('sc73People'),people=JSON.parse(source.slice(p.a,p.b));people.glbs.woodland_worker_rigged=encoded;add(p.a,p.b,JSON.stringify(people).replaceAll('</','<\\/'));
p=part('sc73Game');add(p.a,p.b,payload.game);
const anchor='window.sc73.frame(ctx,{W,H,buildings,nodes,units,sites:',at=source.indexOf(anchor);if(at<0||source.indexOf(anchor,at+1)>=0)throw Error('Διαφορετική έκδοση παιχνιδιού.');add(at,at+anchor.length,payload.staff);
const head=source.indexOf('</head>');add(head,head,'<script id="sc95WorkerAnimation">'+payload.policy+'<'+'/script>');
for(let p=source.indexOf('0.94.0');p>=0;p=source.indexOf('0.94.0',p+6))if(!edits.some(e=>p>=e.at&&p<e.end))add(p,p+6,'0.95.0');
edits.sort((a,b)=>a.at-b.at);const parts=[];let pos=0;for(const e of edits){if(e.at<pos)throw Error('Επικαλυπτόμενες αλλαγές.');parts.push(source.slice(pos,e.at),e.text);pos=e.end}parts.push(source.slice(pos));const blob=new Blob(parts,{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='shattered-crowns-0.95.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),120000);status.textContent='Δόθηκε η λήψη του shattered-crowns-0.95.html. Όταν ολοκληρωθεί, άνοιξέ το με Chrome.';
}catch(e){status.textContent='Σφάλμα: '+e.message}finally{button.disabled=false}};
'''
out=Path('/workspace/deliverables/update-shattered-crowns-0.95.html');out.write_text(header+'<script id="payload" type="application/json">'+json.dumps(payload,separators=(',',':'),ensure_ascii=False).replace('</','<\\/')+'</script><script>'+js+'</script></html>');print(out.stat().st_size)
