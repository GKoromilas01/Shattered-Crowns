const {test}=require('node:test'),assert=require('node:assert/strict'),{spread}=require('../src/v0992/work-slots.js');
function workers(){const target={x:100,y:100,radius:30};return [1,2,3].map(id=>({id,hp:100,type:'worker',x:110,y:100,order:{type:'build',target}}))}
test('nearby construction workers separate without replacing their orders',()=>{const u=workers(),orders=u.map(x=>x.order);for(let n=0;n<100;n++)spread(u,{dt:.05});for(let i=0;i<3;i++){assert.equal(u[i].order,orders[i]);for(let j=i+1;j<3;j++)assert.ok(Math.hypot(u[i].x-u[j].x,u[i].y-u[j].y)>11.9)}});
test('pause,invalid ground and unrelated workers are untouched',()=>{for(const options of [{paused:true},{valid:()=>false}]){const u=workers(),before=JSON.stringify(u);spread(u,options);assert.equal(JSON.stringify(u),before)}const u=workers().map(x=>({...x,order:{type:'move',x:0,y:0}})),before=JSON.stringify(u);spread(u);assert.equal(JSON.stringify(u),before)});

test('separation keeps every builder inside the active labour radius',()=>{const u=workers();for(const x of u)x.x=143;for(let i=0;i<100;i++)spread(u,{dt:.05});for(const x of u)assert.ok(Math.hypot(x.x-100,x.y-100)<=43.00001)});
