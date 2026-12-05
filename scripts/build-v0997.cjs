/* Extend ONLY the exact owner-accepted sound fix; never rebuild from older main. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const ROOT=path.resolve(__dirname,'..'),BASE_SHA256='345ea34fe63de7dbd44482ef416a5f8eb1a5e209b88186548e7b179ac39bd99d';
function catalogue(html){const prefix='const scCityOrigins=scFreezeOrigins(',start=html.indexOf(prefix)+prefix.length,end=html.indexOf('\n]);',start)+2;if(start<prefix.length||end<start)throw Error('Missing native origin registry');return{start,end,profiles:JSON.parse(html.slice(start,end))};}
function block(html,tag,id,content){const re=new RegExp('(<'+tag+'\\b[^>]*id="'+id+'"[^>]*>)([\\s\\S]*?)(</'+tag+'>)');if(!re.test(html))throw Error('Missing '+id);return html.replace(re,(_,a,b,c)=>a+content+c);}
function build(input,output){
 const bytes=fs.readFileSync(input);if(crypto.createHash('sha256').update(bytes).digest('hex')!==BASE_SHA256)throw Error('Use exact accepted 0.99.6 preview');
 let html=bytes.toString();const{start,end,profiles}=catalogue(html);
 const names={home:'Mediolanum (Roman)',brookstead:"Chang\u0027an (Chinese)",'briar-3':'Birka (Viking)','saffron-3':'Al-Hira (Arab)','stormhaven-2':'Corinth (Greek)'};
 for(const p of profiles)p.name=names[p.id];
 // New Celtic start reuses the proven woodland starter layout without changing
 // any of the five old economies/IDs. briar-4 already exists in archived atlas.
 profiles.push({...structuredClone(profiles.find(p=>p.id==='briar-3')),id:'briar-4',settlementId:'briar-4',name:'Bibracte (Celtic)',description:'A Celtic-inspired woodland village: a farm, house, well, lumberyard and connected road.'});
 html=html.slice(0,start)+JSON.stringify(profiles,null,1)+html.slice(end);
 const villages=JSON.parse(fs.readFileSync(path.join(ROOT,'src/v0997/villages.json'),'utf8'));
 if(villages.length!==6||new Set(villages.map(v=>v.continent)).size!==6)throw Error('Exactly one village in each of six regions required');
 const js=fs.readFileSync(path.join(ROOT,'src/v0997/atlas.js'),'utf8').replace('/*__SC997_VILLAGES__*/[]',JSON.stringify(villages));
 html=block(html,'script','sc995AtlasModule',js);html=block(html,'style','sc995AtlasStyle',fs.readFileSync(path.join(ROOT,'src/v0995/atlas.css'),'utf8')+'\n'+fs.readFileSync(path.join(ROOT,'src/v0997/atlas.css'),'utf8'));
 html=html.replace("window.scGameVersion='0.99.6'","window.scGameVersion='0.99.7'");
 let scripts=0;for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/\btype\s*=\s*["'](?:application\/json|text\/plain|[^"']*shader)/i.test(m[1])||/\bsrc\s*=/i.test(m[1]))continue;new vm.Script(m[2],{filename:'inline-'+(++scripts)});}
 fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,html);return{bytes:Buffer.byteLength(html),inlineScriptsChecked:scripts,sha256:crypto.createHash('sha256').update(html).digest('hex')};
}
module.exports={build,catalogue,BASE_SHA256};if(require.main===module){const[input,output]=process.argv.slice(2);if(!input||!output)throw Error('Usage: build-v0997.cjs accepted-v0996.html output.html');console.log(JSON.stringify(build(input,output),null,2));}
