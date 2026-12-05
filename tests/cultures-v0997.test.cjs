const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const game=process.env.SC997_GAME,html=game?fs.readFileSync(game,'utf8'):null;
function origins(s){const prefix='const scCityOrigins=scFreezeOrigins(',i=s.indexOf(prefix)+prefix.length,j=s.indexOf('\n]);',i);return JSON.parse(s.slice(i,j+2));}
// Catches a cosmetic sixth marker which cannot create or restore its own village.
test('all six cultural villages have native playable/save identities',{skip:!game&&'Set SC997_GAME to the built candidate'},()=>{
 const a=origins(html);assert.equal(a.length,6);assert.deepEqual(a.map(p=>p.id),['home','brookstead','briar-3','saffron-3','stormhaven-2','briar-4']);
 assert.deepEqual(a.map(p=>p.name),['Mediolanum (Roman)',"Chang\u0027an (Chinese)",'Birka (Viking)','Al-Hira (Arab)','Corinth (Greek)','Bibracte (Celtic)']);
 const c=a[5];assert.equal(c.settlementId,'briar-4');assert.equal(c.biome,'woodland');assert.equal(c.population,10);assert.ok(c.buildings.some(b=>b[0]==='well'));assert.ok(c.deposits.some(d=>d[0]==='tree'));
});
// Catches an accidental stale embed/rebuild that reintroduces the silent controller.
test('accepted 0.99.6 audio, story, media and archived world are byte-preserved',{skip:(!game||!process.env.SC997_BASELINE)&&'Set SC997_GAME and SC997_BASELINE'},()=>{
 const base=fs.readFileSync(process.env.SC997_BASELINE||'../v0996/index.html','utf8');
 for(const id of ['scAudioController','sc97WorkAudio','sc50OpeningStoryModule','sc47Media','sc995MapData']){const re=new RegExp('<script\\b[^>]*id="'+id+'"[^>]*>([\\s\\S]*?)</script>');assert.equal(html.match(re)[1],base.match(re)[1],id);}
 // Reverse only the explicitly authorised catalogue, atlas module/style and version.
 let restored=html;const old=origins(base);const prefix='const scCityOrigins=scFreezeOrigins(',i=restored.indexOf(prefix)+prefix.length,j=restored.indexOf('\n]);',i);const bi=base.indexOf(prefix)+prefix.length,bj=base.indexOf('\n]);',bi);
 restored=restored.slice(0,i)+base.slice(bi,bj+2)+restored.slice(j+2);
 for(const [tag,id]of [['script','sc995AtlasModule'],['style','sc995AtlasStyle']]){const re=new RegExp('(<'+tag+'\\b[^>]*id="'+id+'"[^>]*>)([\\s\\S]*?)(</'+tag+'>)');restored=restored.replace(re,(_,a,b,c)=>a+base.match(re)[2]+c);}
 assert.equal(restored.replace("window.scGameVersion='0.99.7'","window.scGameVersion='0.99.6'"),base);
 const now=origins(html);for(const p of old){const n=now.find(n=>n.id===p.id);assert.deepEqual({...n,name:p.name},p,'Existing economy and save identity '+p.id);}
});
