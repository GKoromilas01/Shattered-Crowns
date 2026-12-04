const test = require('node:test');
const assert = require('node:assert/strict');
const {createController, recommend, install} = require('../src/v094/performance.js');
const store = () => { const data = new Map(); return {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}; };

test('light mode limits drawing to 30 or 20 FPS without changing ordinary mode', () => {
  const c=createController({storage:store()});
  assert.equal(c.shouldDraw(0,{}),true);
  assert.equal(c.shouldDraw(1,{}),true);
  c.setLite(true);
  let draws=0; for(let t=0;t<1000;t+=1000/120) if(c.shouldDraw(t,{})) draws++;
  assert.ok(draws>=29&&draws<=31,draws);
  c.setFps(20); draws=0;
  for(let t=1000;t<2000;t+=1000/120) if(c.shouldDraw(t,{})) draws++;
  assert.ok(draws>=19&&draws<=21,draws);
});
test('hidden and buffered or paused film overlays suppress map drawing, then resume', () => {
  const c=createController({storage:store()});
  for(const env of [{film:true},{hidden:true},{loading:true},{film:true,paused:true}]) assert.equal(c.shouldDraw(100,env),false);
  assert.equal(c.shouldDraw(101,{}),true);
});
test('preferences persist but recommendation never changes them', () => {
  const storage=store(),c=createController({storage});c.setLite(true);c.setFps(20);
  const restored=createController({storage});assert.deepEqual(restored.options(),{lite:true,fps:20});
  restored.startCheck();
  for(let t=0;t<8000;t+=100) restored.observe(t,{ready:true,quality:'high'});
  assert.equal(restored.status().recommendation.lite,true);
  assert.deepEqual(restored.options(),{lite:true,fps:20});
});
test('bad or unavailable storage cannot break defaults or setting changes', () => {
  for(const storage of [{getItem:()=>'{',setItem:()=>{throw Error('denied')}},{getItem:()=>{throw Error('denied')},setItem:()=>{throw Error('denied')}},{getItem:()=>'{"lite":"yes","fps":1}',setItem:()=>{}}]) {
    const c=createController({storage});assert.deepEqual(c.options(),{lite:false,fps:30});
    assert.doesNotThrow(()=>c.setLite(true));assert.throws(()=>c.setFps(1));
  }
});
test('film, hidden and loading intervals are excluded from measurement', () => {
  const c=createController({storage:store()});c.startCheck();
  for(let t=0;t<9000;t+=20)c.observe(t,{ready:false,quality:'high'});
  assert.equal(c.status().recommendation,null);
  for(let t=9000;t<12000;t+=20)c.observe(t,{ready:true,film:true,quality:'high'});
  assert.equal(c.status().recommendation,null);
  for(let t=12000;t<20000;t+=20)c.observe(t,{ready:true,quality:'high'});
  assert.equal(c.status().recommendation.quality,'high');
  assert.ok(c.status().recommendation.measuredFps>=49);
});
test('recommendations are bounded by the tested quality; intentional cap is not a failure', () => {
  assert.equal(recommend(60,'low',{lite:false,fps:30}).quality,'low');
  assert.equal(recommend(35,'high',{lite:false,fps:30}).quality,'medium');
  assert.deepEqual(recommend(20,'high',{lite:true,fps:20}),{quality:'high',lite:true,fps:20,measuredFps:20});
  assert.equal(recommend(15,'high',{lite:false,fps:30}).fps,20);
});
test('a quality change restarts sampling so one result does not mix settings', () => {
  const c=createController({storage:store()});c.startCheck();
  for(let t=0;t<2500;t+=20)c.observe(t,{ready:true,quality:'high'});
  for(let t=2500;t<8500;t+=20)c.observe(t,{ready:true,quality:'low'});
  assert.equal(c.status().recommendation.quality,'low');
  c.setLite(true);
  assert.equal(c.status().recommendation,null);
  assert.equal(c.status().checking,true);
});
test('opening the kingdom overview resets an active real-city measurement', () => {
  let overview=false;
  const w={localStorage:store(),document:{hidden:false,getElementById:()=>null,querySelectorAll:()=>[],querySelector:()=>null,documentElement:{classList:{contains:()=>false}}},
    sc73:{status:()=>({state:'ready'}),last:{}},scCitySave:{status:()=>({paused:false})},scCampaign:{status:()=>({overview})},sc71Effective:()=> 'high'};
  const c=install(w);
  for(let t=0;t<3000;t+=20)c.shouldDraw(t);
  overview=true;
  for(let t=3000;t<12000;t+=20)c.shouldDraw(t);
  assert.equal(c.status().recommendation,null);
  overview=false;
  for(let t=12000;t<20000;t+=20)c.shouldDraw(t);
  assert.equal(c.status().recommendation.quality,'high');
});
