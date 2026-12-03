#!/usr/bin/env node
/* v0.74 preview: model gallery page (all Meshy GLBs + Leonardo textures) written to <outdir>/gallery.html with glb/ and tex/ next to it. */
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..'),out=process.argv[2];if(!out)throw Error('usage: build-gallery.cjs outdir');
const three=process.env.THREE_BUILD||'/tmp/three/build';fs.mkdirSync(path.join(out,'glb'),{recursive:true});fs.mkdirSync(path.join(out,'tex'),{recursive:true});
const names=fs.readdirSync(path.join(root,'assets/v073/glb')).filter(f=>f.endsWith('.glb')).sort();
for(const f of names)fs.copyFileSync(path.join(root,'assets/v073/glb',f),path.join(out,'glb',f));
for(const f of fs.readdirSync(path.join(root,'assets/v074/tex')))fs.copyFileSync(path.join(root,'assets/v074/tex',f),path.join(out,'tex',f));
const inGame=new Set(['house_a','house_b','tree_oak','tree_birch','tree_pine','keep','fortress','market','wallseg','tower','well','garden','plaza','clinic','bakery','granary','farm','fishery','lumberyard','theater','school','chapel','workshop','dock','longhouse','windmill']);
const esc=t=>JSON.stringify(t).replace(/<\//g,'<\\/');
const core=fs.readFileSync(path.join(three,'three.core.js'),'utf8'),mod=fs.readFileSync(path.join(three,'three.module.js'),'utf8'),kit=fs.readFileSync(path.join(root,'src/v073/kit.js'),'utf8');
const code=`
const T=JSON.parse(document.getElementById('t').textContent),NAMES=${JSON.stringify(names.map(f=>f.slice(0,-4)))},IN=new Set(${JSON.stringify([...inGame])});
const blob=t=>URL.createObjectURL(new Blob([t],{type:'text/javascript'}));
const coreUrl=blob(T.core),THREE=await import(blob(T.mod.replace(/(['"])\\.\\/three\\.core\\.js\\1/g,'"'+coreUrl+'"')));
const kitm=await import(blob(T.kit));const kit=kitm.makeKit(THREE,{glb:{}});
const grid=document.getElementById('grid');const bar=document.getElementById('bar');
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(1);renderer.setSize(220,200);
const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xdfeaff,0x7a7a52,1.2));const sun=new THREE.DirectionalLight(0xfff1d8,2.6);sun.position.set(3,5,4);scene.add(sun);
const cam=new THREE.PerspectiveCamera(32,220/200,.1,100);
let n=0;const items=[];
for(const name of NAMES){
  try{const buf=await (await fetch('glb/'+name+'.glb')).arrayBuffer();kit.registerGLB(name,buf,4);const m=kit.GLB[name].clone();
   const b=new THREE.Box3().setFromObject(m),sz=b.getSize(new THREE.Vector3()),s=3/Math.max(sz.x,sz.y,sz.z);m.scale.multiplyScalar(s);
   const g=new THREE.Group();g.add(m);const card=document.createElement('div');card.className='card';const c=document.createElement('canvas');c.width=220;c.height=200;card.appendChild(c);
   card.insertAdjacentHTML('beforeend','<b>'+name+'</b><span class="'+(IN.has(name)?'in':'out')+'">'+(IN.has(name)?'in the game':'not placed yet')+'</span>');grid.appendChild(card);items.push({g,c:c.getContext('2d'),h:sz.y*s});
  }catch(e){console.error(name,e)}
  bar.style.width=(++n/NAMES.length*100)+'%';await new Promise(r=>setTimeout(r));
}
document.getElementById('load').remove();
let t0=performance.now();function loop(){const t=(performance.now()-t0)/1000;let k=0;for(const it of items){scene.add(it.g);it.g.rotation.y=t*.6+k*.7;cam.position.set(0,it.h*.8+1.3,6.2);cam.lookAt(0,it.h*.4,0);renderer.render(scene,cam);it.c.clearRect(0,0,220,200);it.c.drawImage(renderer.domElement,0,0);scene.remove(it.g);k++}requestAnimationFrame(loop)}loop();
`;
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Shattered Crowns — model gallery (v0.74 preview)</title><style>
body{margin:0;background:#10292b;color:#f7ebca;font:15px/1.5 Georgia,serif;padding:18px}h1{font-style:italic;font-weight:400;margin:0 0 4px}p{margin:2px 0 14px;opacity:.8}
#grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.card{background:#0a1c1d;border:1px solid #3b5d5e;border-radius:8px;padding:8px;text-align:center}.card canvas{width:100%;height:auto;background:radial-gradient(#27504e,#0a1c1d)}
.card b{display:block;margin-top:4px}.card span{font-size:12px;padding:1px 8px;border-radius:9px}.in{background:#2f6b3a}.out{background:#7a5a1e}
#load{position:fixed;inset:0;background:#10292b;display:flex;flex-direction:column;align-items:center;justify-content:center;font-style:italic;font-size:22px;z-index:9}#lb{width:360px;max-width:70vw;height:12px;border:1px solid #d9b45a;border-radius:7px;margin:16px;overflow:hidden}#bar{height:100%;width:2%;background:linear-gradient(90deg,#b8862d,#f1d58a);transition:width .2s}
.tex{display:flex;gap:12px;flex-wrap:wrap;margin:6px 0 20px}.tex figure{margin:0;width:230px}.tex img{width:100%;border-radius:6px;border:1px solid #3b5d5e}
</style></head><body><div id="load"><div>Loading the models…</div><div id="lb"><div id="bar"></div></div></div>
<h1>♛ Shattered Crowns — model gallery</h1><p>All ${names.length} Meshy 3D models. Green = already used in the game, amber = made, but the game has no place for them yet.</p>
<div class="tex"><figure><img src="tex/ground_meadow.jpg"><figcaption>Ground (meadow)</figcaption></figure><figure><img src="tex/water_river.jpg"><figcaption>Water (river)</figcaption></figure><figure><img src="tex/sky.jpg"><figcaption>Sky</figcaption></figure></div>
<div id="grid"></div><script id="t" type="application/json">${esc({core,mod,kit:kit})}</script><script type="module">${code}</script></body></html>`;
fs.writeFileSync(path.join(out,'gallery.html'),html);console.log('gallery',names.length,'models',Math.round(html.length/1e6*10)/10,'MB');
