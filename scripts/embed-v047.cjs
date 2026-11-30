// Embeds assets/v047/runtime/*.webp as window.sc47Art in index.html.
const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..');
const crypto=require('crypto');const inventory=JSON.parse(fs.readFileSync(path.join(root,'assets/v070/inventory.json'),'utf8'));for(const row of inventory.files){for(const item of [{path:row.source_path,sha256:row.sha256},row.runtime].filter(Boolean)){const bytes=fs.readFileSync(path.join(root,item.path));if(crypto.createHash('sha256').update(bytes).digest('hex')!==item.sha256)throw Error('Owner media integrity mismatch: '+item.path);}}
const dir=path.join(root,'assets/v047/runtime'),art={};
for(const f of fs.readdirSync(dir).sort())if(f.endsWith('.webp'))art[f.slice(0,-5)]='data:image/webp;base64,'+fs.readFileSync(path.join(dir,f)).toString('base64');
// v0.52: owner requested original one-minute recordings; extended copies remain archived.
const mdir=path.join(root,'assets/v048/music-originals'),mus={};
for(const dir of [mdir,path.join(root,'assets/v062/music'),path.join(root,'assets/v070/music')])if(fs.existsSync(dir))for(const f of fs.readdirSync(dir).sort())if(f.endsWith('.mp3'))mus[f.slice(0,-4)]='data:audio/mpeg;base64,'+fs.readFileSync(path.join(dir,f)).toString('base64');
const vdir=path.join(root,'assets/v047/video'),vid={};
for(const dir of [vdir,path.join(root,'assets/v062/video'),path.join(root,'assets/v070/video')])if(fs.existsSync(dir))for(const f of fs.readdirSync(dir).sort())if(f.endsWith('.webm'))vid[f.slice(0,-5)]='data:video/webm;base64,'+fs.readFileSync(path.join(dir,f)).toString('base64');
const artTag='<script id="sc47Art">window.sc47Art='+JSON.stringify(art)+';</script>';
// v0.72: the 62 MB media block sits at the very end of the page so the game can start while it is still downloading.
const mediaTag='<script id="sc47Media" type="application/json">'+JSON.stringify({music:mus,video:vid})+'</script>'+
 '<script id="sc47MediaLoader">(function(){let c=null;function d(){if(c)return c;const el=document.getElementById("sc47Media");if(!el)return null;c=JSON.parse(el.textContent);el.remove();return c}const none={};Object.defineProperty(window,"sc47Music",{get:()=>(d()||{music:none}).music,configurable:true});Object.defineProperty(window,"sc47Video",{get:()=>(d()||{video:none}).video,configurable:true})})();</script>';

// v0.73: lazily loaded real-3D layer (Three.js MIT + kit/game module + Meshy GLB models). Stored as inert text and only parsed on first use.
const sc73Tags=(()=>{const rd=f=>fs.readFileSync(path.join(root,f),'utf8'),esc=t=>JSON.stringify(t).replace(/<\//g,'<\\/');
 const three=process.env.THREE_BUILD||'/tmp/three/build',core=fs.existsSync(path.join(three,'three.core.js'))?fs.readFileSync(path.join(three,'three.core.js'),'utf8'):null;
 if(!core){const keep=fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<script id="sc73Three"[\s\S]*?<\/script><script id="sc73Game"[\s\S]*?<\/script><script id="sc73Glb"[\s\S]*?<\/script>/);if(!keep)throw Error('three.js build not found (set THREE_BUILD) and no embedded copy');return keep[0]}
 const mod=fs.readFileSync(path.join(three,'three.module.js'),'utf8'),game=rd('src/v073/kit.js')+'\n'+rd('src/v073/game3d.js').replace(/^import \{ makeKit \} from '\.\/kit\.js';\n/m,'');
 const W={house_a:5.6,house_b:5.2},glb={};const gdir=path.join(root,'assets/v073/glb');for(const f of fs.existsSync(gdir)?fs.readdirSync(gdir).sort():[])if(f.endsWith('.glb')){const k=f.slice(0,-4);glb[k]={width:W[k]||5.4,b64:fs.readFileSync(path.join(gdir,f)).toString('base64')}}
 return '<script id="sc73Three" type="text/plain">'+esc({core,mod})+'</script><script id="sc73Game" type="text/plain">'+esc(game)+'</script><script id="sc73Glb" type="text/plain">'+esc(glb)+'</script><script id="sc73Loader">'+rd('src/v073/loader.js')+'</script>'})();
let s=fs.readFileSync(path.join(root,'index.html'),'utf8');
s=s.replace(/<script id="sc73Three"[\s\S]*?<script id="sc73Loader">[\s\S]*?<\/script>/,'');s=s.replace(/<script id="sc47Art">[\s\S]*?<\/script>/,'');s=s.replace(/<script id="sc47Media" type="application\/json">[\s\S]*?<\/script>/,'');s=s.replace(/<script id="sc47MediaLoader">[\s\S]*?<\/script>/,'');
const first=s.indexOf('<script id="sc26TradeTownPresentation">');const i=first>=0?first:s.lastIndexOf('</body>');s=s.slice(0,i)+artTag+sc73Tags+s.slice(i);const j=s.lastIndexOf('</body>');s=s.slice(0,j)+mediaTag+s.slice(j);
if(process.argv.includes('--check')){process.exit(0)}
fs.writeFileSync(path.join(root,'index.html'),s);console.log('sc47Art',Object.keys(art).length,'images',Object.keys(mus).length,'tracks',Object.keys(vid).length,'clips');
