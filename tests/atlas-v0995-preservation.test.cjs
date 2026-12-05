const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),os=require('node:os'),path=require('node:path');
const {build}=require('../scripts/build-v0995.cjs');
const baseline=process.env.SC995_BASELINE;
test('builder rejects any source other than exact owner-played artifact',()=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'sc995-reject-')),p=path.join(d,'wrong.html');fs.writeFileSync(p,'old build');assert.throws(()=>build(p,path.join(d,'out.html')),/unverified baseline/);assert.equal(fs.existsSync(path.join(d,'out.html')),false);});
test('all original scripts and layout bytes survive except declared version; new map is additive',{skip:!baseline},()=>{
 const before=fs.readFileSync(baseline,'utf8'),after=fs.readFileSync('index.html','utf8');
 const added=/<style id="sc995AtlasStyle">[\s\S]*?<\/style><script id="sc995MapData" type="application\/json">[\s\S]*?<\/script><script id="sc995AtlasModule">[\s\S]*?<\/script>/;
 assert.match(after,added);assert.equal(after.replace(added,'').replace("window.scGameVersion='0.99.5'","window.scGameVersion='0.99.4'"),before);
 const block=(s,id)=>s.match(new RegExp('<script id="'+id+'"[^>]*>([\\s\\S]*?)<\\/script>'))?.[1];
 for(const id of ['sc47Art','sc47Media','sc73Glb','sc73People','sc50Intro','sc50OpeningStoryModule','scAudioController'])assert.equal(block(after,id),block(before,id),id+' unchanged');
});
