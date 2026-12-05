/* Complete offline delivery; never change the owner-tested game to repair packaging. */
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),{execFileSync}=require('node:child_process');
const ROOT=path.resolve(__dirname,'..'),receipt=require('../tests/fixtures/owner-v0994-media.json');
function pack(input,output){
 const html=fs.readFileSync(input),hash=crypto.createHash('sha256').update(html).digest('hex');
 if(hash!=='5051c60afe7c454b1ee67eca632042fb7564188457f309b30f5dbe7ded52e9ec')throw Error('Refusing to replace the tested 0.99.6 game');
 const data=JSON.parse(html.toString().match(/<script\b[^>]*id="sc47Media"[^>]*>([\s\S]*?)<\/script>/)[1]);
 const refs=Object.values(data).flatMap(Object.values).filter(x=>!x.startsWith('data:'));
 if(refs.length!==47||new Set(refs).size!==47)throw Error('Unexpected media registry');
 const stage=fs.mkdtempSync(path.join(os.tmpdir(),'sc995-media-')),name='Shattered_Crowns_0.99.6_Preview',dir=path.join(stage,name);
 fs.mkdirSync(dir);fs.writeFileSync(path.join(dir,'index.html'),html);
 for(const ref of refs){
  const expected=receipt.files.find(f=>f.path===ref);if(!expected)throw Error('Unverified media path: '+ref);
  const bytes=fs.readFileSync(path.join(ROOT,'web',ref));
  const blob=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  if(bytes.length!==expected.bytes||blob!==expected.gitBlob)throw Error('Original media changed: '+ref);
  const target=path.join(dir,ref);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,bytes);
 }
 fs.copyFileSync(path.join(ROOT,'docs/OWNER_PREVIEW_V0996.txt'),path.join(dir,'READ_ME_FIRST.txt'));
 fs.copyFileSync(path.join(ROOT,'docs/CONTINUATION_V0996_WORK_SOUND_STORY.md'),path.join(dir,'HANDOFF.md'));
 fs.writeFileSync(path.join(dir,'BUILD_INFO.json'),JSON.stringify({version:'0.99.6',gameSHA256:hash,baselineGameSHA256:'3f01cc11399f2bdd97cd3b7133be5007cf78e7fb757a2bb564c77e6639d701b0',baselineMediaCommit:receipt.commit,media:receipt.files,verificationDocument:'HANDOFF.md',productionDeployed:false},null,2));
 const zip=path.join(stage,'preview.zip');execFileSync('zip',['-q','-r','-9',zip,name],{cwd:stage});execFileSync('unzip',['-t',zip]);
 fs.mkdirSync(path.dirname(output),{recursive:true});fs.copyFileSync(zip,output);
 return{output,bytes:fs.statSync(output).size,mediaFiles:refs.length,gameSHA256:hash,stage:dir};
}
module.exports={pack};if(require.main===module){const[input,output]=process.argv.slice(2);if(!input||!output)throw Error('Usage: node scripts/package-v0996.cjs index.html output.zip');console.log(JSON.stringify(pack(input,output),null,2));}
