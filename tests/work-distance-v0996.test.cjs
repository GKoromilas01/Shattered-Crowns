/* Regression: current normal 3D camera must not be interpreted as silent far zoom. */
const{test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function mix(distance){const html=fs.readFileSync(process.env.SC996_GAME||'index.html','utf8'),code=html.match(/<script[^>]*id="sc97WorkAudio"[^>]*>([\s\S]*?)<\/script>/)[1],window={sc73:{enabled:()=>true,debug:()=>({cam:{position:{x:0,y:distance,z:0}},t:[0,0],hAt:()=>0})}};vm.runInNewContext(code,{window});return window.sc97WorkAudio.gain();}
test('ordinary current-camera distance keeps a usable work mix, while a distant overview is quiet',()=>{assert.ok(mix(1400)>.2,'Normal 3D camera must not hard-mute nearby work');assert.equal(mix(3000),0);assert.ok(mix(2000)<mix(1400));});
