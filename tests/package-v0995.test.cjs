/* Regression: a valid HTML file alone is NOT a complete offline game. */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),{execFileSync}=require('node:child_process');
const receipt=require('./fixtures/owner-v0994-media.json');
const zip=process.env.SC995_PREVIEW_ZIP;
test('downloaded ZIP contains every original music/video byte referenced by the unchanged game',{skip:!zip&&'Set SC995_PREVIEW_ZIP to the actual delivery ZIP'},()=>{
 assert.ok(fs.existsSync(zip),'Delivery ZIP must exist');
 const list=execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n');
 const entry=list.find(x=>/^[^/]+\/index\.html$/.test(x));assert.ok(entry,'One versioned game folder');
 const root=entry.slice(0,-'index.html'.length),read=name=>execFileSync('unzip',['-p',zip,root+name],{maxBuffer:100*1024*1024});
 const html=read('index.html');assert.equal(crypto.createHash('sha256').update(html).digest('hex'),'3f01cc11399f2bdd97cd3b7133be5007cf78e7fb757a2bb564c77e6639d701b0','No gameplay, map or audio-controller changes');
 const registry=JSON.parse(html.toString().match(/<script\b[^>]*id="sc47Media"[^>]*>([\s\S]*?)<\/script>/)[1]);
 const references=Object.values(registry).flatMap(Object.values).filter(x=>!x.startsWith('data:'));
 assert.equal(references.length,47);assert.equal(new Set(references).size,47);
 for(const ref of references){
  assert.ok(list.includes(root+ref),'Missing offline media: '+ref);
  const expected=receipt.files.find(f=>f.path===ref);assert.ok(expected,'Unverified media reference: '+ref);
  const bytes=read(ref);assert.equal(bytes.length,expected.bytes,ref+' original size');
  assert.equal(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),expected.gitBlob,ref+' original immutable bytes');
 }
});
