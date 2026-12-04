const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const ensure=require('../scripts/ensure-index.cjs');
test('external web media is embedded again when producing the standalone game',t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'sc94-join-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  fs.mkdirSync(path.join(root,'web/data'),{recursive:true});fs.mkdirSync(path.join(root,'web/media/video'),{recursive:true});
  fs.writeFileSync(path.join(root,'web/media/video/test.webm'),Buffer.from([1,2,3]));
  let html='';for(const [id,file] of [['sc73Glb','glb.txt'],['sc73People','people.txt']]){
    fs.writeFileSync(path.join(root,'web/data',file),'{}');
    html+='<script id="'+id+'" type="text/plain"></script><script>(function(i,u){})()</script>';
  }
  html+='<script id="sc47Media" type="application/json">'+JSON.stringify({music:{},video:{test:'media/video/test.webm'}})+'</script>';
  fs.writeFileSync(path.join(root,'web/index.html'),html);
  ensure(root);
  const result=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.ok(result.includes('data:video/webm;base64,AQID'));
  assert.ok(!result.includes('(function(i,u)'));
});
