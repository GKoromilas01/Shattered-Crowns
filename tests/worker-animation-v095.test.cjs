const test=require('node:test'),assert=require('node:assert/strict');
const {variation,chooseClip,farmWorkers}=require('../src/v095/worker-animation.js');
const names=['Walking','Running','Idle_02','Idle_7','chop','mine','Heavy_Hammer_Swing','Carry_Heavy_Object_Walk','shoot_bow','harvest_sickle','harvest_cut','harvest_crop'];
test('per-worker timing is stable, bounded and different',()=>{
  const rows=Array.from({length:12},(_,i)=>variation(i));
  assert.deepEqual(variation(4),variation(4));
  assert.ok(new Set(rows.map(r=>r.phase)).size>10);
  assert.ok(new Set(rows.map(r=>r.rate)).size>10);
  for(const r of rows){assert.ok(r.phase>=0&&r.phase<1);assert.ok(r.rate>=.92&&r.rate<=1.08)}
});
test('work selection follows current job without changing unit appearance or orders',()=>{
  const u={id:3,hp:100,order:{type:'gather',target:{type:'tree'}}},before=JSON.stringify(u);
  assert.equal(chooseClip(names,u,{moving:false}), 'chop');assert.equal(JSON.stringify(u),before);
  assert.equal(chooseClip(names,{...u,order:{type:'gather',target:{type:'gold'}}},{}),'mine');
  assert.equal(chooseClip(names,{...u,order:{type:'build'}},{}),'Heavy_Hammer_Swing');
});
test('moving load and hunter get appropriate locomotion, then bow on hit',()=>{
  assert.equal(chooseClip(names,{id:1,hp:100,carry:4},{moving:true}),'Carry_Heavy_Object_Walk');
  assert.equal(chooseClip(names,{id:1,hp:100},{moving:true,hunting:true}),'Running');
  assert.equal(chooseClip(names,{id:1,hp:100,_hit:100},{hunting:true,now:200}),'shoot_bow');
});
test('fallbacks do not require new asset or clips',()=>{
  assert.equal(chooseClip(['Walking','Idle'],{id:0,hp:100},{moving:true,hunting:true}),'Walking');
  assert.equal(chooseClip(['Idle'],{id:0,hp:100,order:{type:'build'}},{}),'Idle');
  assert.equal(chooseClip([],{id:0,hp:100},{}),null);
});
test('farm workers represent actual filled crop jobs, not extra population',()=>{
  const buildings=[{id:10,type:'farm',team:0,hp:100},{id:11,type:'farm',team:0,hp:100}];
  const staff=[{id:10,filled:3},{id:11,filled:2}];
  const result=farmWorkers(buildings,staff,id=>id===10?'wheat':'animals');
  assert.equal(result.length,3);assert.equal(new Set(result.map(r=>r.motion)).size,3);
  assert.deepEqual(new Set(result.map(r=>r.motion)),new Set(['harvest_sickle','harvest_cut','harvest_crop']));
  assert.equal(farmWorkers(buildings,[{id:10,filled:0}],()=> 'corn').length,0);
  assert.equal(farmWorkers(buildings,[{id:10,filled:3,paused:true}],()=> 'corn').length,0);
  assert.equal(farmWorkers([{...buildings[0],hp:0}],staff,()=> 'corn').length,0);
  assert.equal(farmWorkers(buildings,[{id:10,filled:100}],()=> 'wheat').length,3);
});

test('meat transport wins over the last hit;an aimed shot remains visible',()=>{assert.equal(chooseClip(names,{id:1,hp:100,_meat:true,_hit:100,_shootUntil:2000},{now:200,hunting:true,moving:true}),'Carry_Heavy_Object_Walk');assert.equal(chooseClip(names,{id:1,hp:100,_shootUntil:2000},{now:200,hunting:true,moving:false}),'shoot_bow')});
