const{test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),{execFileSync}=require('node:child_process');
const receipt=require('./fixtures/owner-v0994-media.json'),zip=process.env.SC997_PREVIEW_ZIP;
test('0.99.7 delivery ZIP has every immutable external recording and film',{skip:!zip&&'Set SC997_PREVIEW_ZIP to actual delivery'},()=>{
 const list=execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n'),entry=list.find(x=>/^[^/]+\/index\.html$/.test(x));assert.ok(entry);const root=entry.slice(0,-10);
 const read=ref=>execFileSync('unzip',['-p',zip,root+ref],{maxBuffer:100*1024*1024}),html=read('index.html');
 assert.equal(crypto.createHash('sha256').update(html).digest('hex'),'73cfa38a50eeb907540a55a2d0e804da14cf78bb089eae8512534337827635e6');
 const media=JSON.parse(html.toString().match(/<script[^>]*id="sc47Media"[^>]*>([\s\S]*?)<\/script>/)[1]);const refs=Object.values(media).flatMap(Object.values);assert.equal(refs.length,47);
 for(const ref of refs){const expected=receipt.files.find(x=>x.path===ref);assert.ok(expected);assert.ok(list.includes(root+ref),'Missing '+ref);const b=read(ref);assert.equal(b.length,expected.bytes);assert.equal(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),expected.gitBlob);}
});

