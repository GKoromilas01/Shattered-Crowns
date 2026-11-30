// Builds a single self-contained 3D city preview (Three.js MIT embedded). Usage: node scripts/build-3d-preview.cjs [three-build-dir] [out.html]
const fs=require('fs'),path=require('path');
const dir=process.argv[2]||'/tmp/three/build',out=process.argv[3]||'dist/city3d-preview.html';
const b64=f=>fs.readFileSync(f).toString('base64');
const core=fs.readFileSync(path.join(dir,'three.core.js'),'utf8'),mod=fs.readFileSync(path.join(dir,'three.module.js'),'utf8');
const app=fs.readFileSync('src/v073/city3d.js','utf8');
const glbDir='assets/v073/glb';const GLBS={};if(fs.existsSync(glbDir))for(const f of fs.readdirSync(glbDir))if(f.endsWith('.glb'))GLBS[f.slice(0,-4)]=b64(path.join(glbDir,f));
const logo='data:image/png;base64,'+b64('docs/visual-concepts/shattered-crowns-logo.png');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Shattered Crowns — 3D city (v0.73 first preview)</title>
<style>
html,body{margin:0;height:100%;background:#16231d;color:#f3ead4;font:14px system-ui,sans-serif;overflow:hidden}
#view{position:fixed;inset:0}
#load{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(circle at 50% 40%,#2a4a3b,#0f1a15);transition:opacity .6s}
#load img{width:min(420px,70vw);filter:drop-shadow(0 8px 24px #000a)}
#load .bar{width:min(360px,70vw);height:8px;border-radius:5px;background:#ffffff22;overflow:hidden}#load .bar i{display:block;height:100%;width:40%;border-radius:5px;background:linear-gradient(90deg,#d8b24a,#f2d98a);animation:ld 1.3s ease-in-out infinite}
@keyframes ld{0%{margin-left:-40%}100%{margin-left:100%}}
#load p{margin:0;letter-spacing:.14em;font-size:12px;text-transform:uppercase;opacity:.8}
#hud{position:fixed;left:12px;top:12px;z-index:10;display:flex;flex-direction:column;gap:8px;max-width:min(340px,92vw)}
.card{background:#10211bcc;backdrop-filter:blur(6px);border:1px solid #ffffff22;border-radius:12px;padding:10px 12px}
.card h1{margin:0 0 4px;font-size:15px}.card small{opacity:.75;display:block;line-height:1.4}
.row{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
button,select{font:inherit;color:#f3ead4;background:#27493b;border:1px solid #ffffff30;border-radius:8px;padding:6px 9px;cursor:pointer}
button.on{background:#d8b24a;color:#1b1708;border-color:#f2d98a}
input[type=range]{width:100%}
#info{position:fixed;right:12px;top:12px;z-index:10;min-width:170px;display:none}
#toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:10;padding:8px 14px;border-radius:20px;background:#10211bee;opacity:0;transition:opacity .3s}
#fps{position:fixed;right:12px;bottom:10px;z-index:10;opacity:.6;font-size:12px}
</style></head><body>
<div id="view"></div>
<div id="load"><img src="${logo}" alt="Shattered Crowns"><div class="bar"><i></i></div><p id="lt">Loading the 3D world…</p></div>
<div id="hud"><div class="card"><h1>Shattered Crowns — 3D (first preview)</h1><small>Left-drag: move the map · Right-drag or Shift+drag: rotate and tilt · Wheel: zoom · WASD/arrows move · Q/E rotate · R/F tilt · Click a building to select it.</small>
<div class="row"><button id="bDay">Time of day</button></div><input id="tod" type="range" min="0" max="1" step="0.01" value="0.30" aria-label="Time of day">
<small style="margin-top:8px">Build: pick a building, then click the ground to place it.</small><div class="row" id="bl"></div><div class="row"><button id="bStop" style="display:none;background:#8a3a2f">✕ Stop building (or press Esc)</button></div></div></div>
<div id="info" class="card"><h1 id="in">–</h1><small id="id"></small></div><div id="toast"></div><div id="fps"></div>
<script>
const CORE=${JSON.stringify(core)},MOD=${JSON.stringify(mod)};
const APP=${JSON.stringify(app)};
const GLBS=${JSON.stringify(GLBS)};const GLBW={house_a:5.6,house_b:5.2};
const b64buf=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
(async()=>{
 const lt=document.getElementById('lt');
 const coreUrl=URL.createObjectURL(new Blob([CORE],{type:'text/javascript'}));
 const modUrl=URL.createObjectURL(new Blob([MOD.replace(/(['"])\\.\\/three\\.core\\.js\\1/g,'"'+coreUrl+'"')],{type:'text/javascript'}));
 const THREE=await import(modUrl);
 const appUrl=URL.createObjectURL(new Blob([APP],{type:'text/javascript'}));
 lt.textContent='Building the town…';await new Promise(r=>setTimeout(r,30));
 const {startCity3D}=await import(appUrl);
 const toast=document.getElementById('toast');let tt;
 const glb={};for(const k in GLBS)glb[k]={buf:b64buf(GLBS[k]),width:GLBW[k]||5};
 const api=startCity3D(THREE,document.getElementById('view'),{glb,
  onToast(s){toast.textContent=s;toast.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>toast.style.opacity=0,1800)},
  onFps(f){document.getElementById('fps').textContent=f+' fps'},
  onSelect(d){const i=document.getElementById('info');if(!d){i.style.display='none';return}i.style.display='block';document.getElementById('in').textContent=d.name;document.getElementById('id').textContent='Footprint radius '+d.r.toFixed(1)+' m'}});
 const tod=document.getElementById('tod');tod.oninput=()=>api.setTime(+tod.value);
 let dir=1;document.getElementById('bDay').onclick=()=>{const t=+tod.value;tod.value=t<.5?.95:.3;api.setTime(+tod.value)};
 const bl=document.getElementById('bl'),bStop=document.getElementById('bStop');let cur=null;const stop=()=>{cur=null;api.setMode(null);bStop.style.display='none';bl.querySelectorAll('button').forEach(x=>x.classList.remove('on'))};bStop.onclick=stop;
 const names={house_a:'House A (Meshy)',house_b:'House B (Meshy)',house:'House',cottage:'Cottage',longhouse:'Longhouse',bakery:'Bakery',granary:'Granary',workshop:'Workshop',lumberyard:'Lumber yard',well:'Well',market:'Market',farm:'Farm',windmill:'Windmill',tower:'Tower',chapel:'Chapel',garden:'Garden'};
 for(const t of api.types){const b=document.createElement('button');b.textContent=names[t]||t;b.onclick=()=>{if(cur===t){stop();return}cur=t;api.setMode(t);bStop.style.display='block';bl.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};bl.appendChild(b)}
 addEventListener('keydown',e=>{if(e.key==='Escape')stop()});document.getElementById('view').addEventListener('dblclick',()=>{if(cur)stop()});
 const L=document.getElementById('load');L.style.opacity=0;setTimeout(()=>L.remove(),650);
})().catch(e=>{document.getElementById('lt').textContent='Error: '+e.message;console.error(e)});
</script></body></html>`;
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,html);console.log(out,(html.length/1048576).toFixed(2)+' MB');
