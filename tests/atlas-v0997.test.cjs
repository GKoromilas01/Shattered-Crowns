const{test,before,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http');
const{launchBrowser,browserPage}=require('./support/browser.cjs');let browser,server,url;
const enabled=process.env.SC997_EXPECT_SIX||fs.readFileSync('index.html','utf8').includes("window.scGameVersion='0.99.7'");
before(async()=>{if(!enabled)return;server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(fs.readFileSync('index.html'))});await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;browser=await launchBrowser()});after(async()=>{await browser?.close();server?.close()});
async function open(t,width=1366){const{page:p}=await browserPage(t,browser,{entryFlow:true,viewport:{width,height:820}});p.setDefaultTimeout(30000);await p.goto(url);await p.locator('#sc74Boot').waitFor({state:'detached'});await p.locator('#sc50New').click();await p.locator('#sc50Enter').click();await p.locator('#sc995Atlas').waitFor();return p;}
for(const width of[390,1366])test('six distinct regions and usable village markers at '+width,{skip:!enabled&&'Historical candidate; six-culture build required'},async t=>{
 const p=await open(t,width);assert.equal(await p.locator('[data-sc995-start]:visible').count(),6);
 const data=await p.evaluate(()=>({s:sc995Atlas.starts(),settlements:scWorldAtlas.settlements.length,kingdoms:scWorldAtlas.kingdoms.length}));assert.equal(data.settlements,128);assert.equal(data.kingdoms,16);assert.equal(new Set(data.s.map(s=>s.continent)).size,6);
 let boxes=[];
 for(const s of data.s){const b=p.locator('[data-sc995-start="'+s.id+'"]');await b.click();assert.equal(await p.locator('#sc995Card h3').textContent(),s.city);assert.ok(await p.locator('#sc997Emblem svg').isVisible());assert.equal(await p.locator('#sc995Begin').isVisible(),true);const bounds=await p.locator('.sc995Map').boundingBox(),box=await b.boundingBox();assert.ok(box.width>=44&&box.height>=44);assert.ok(box.x>=bounds.x-1&&box.y>=bounds.y-1&&box.x+box.width<=bounds.x+bounds.width+1&&box.y+box.height<=bounds.y+bounds.height+1,s.id+' stays inside map');boxes.push({...box,x:box.x-bounds.x,y:box.y-bounds.y});}
 fs.writeFileSync('test-results/six-regions-'+width+'-bounds.json',JSON.stringify(data.s.map((s,i)=>({id:s.id,...boxes[i]})),null,2));
 for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];assert.ok(a.x+a.width<=b.x||b.x+b.width<=a.x||a.y+a.height<=b.y||b.y+b.height<=a.y,'Markers do not overlap: '+data.s[i].id+' / '+data.s[j].id);}
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await p.screenshot({path:'test-results/six-regions-'+width+'.png'});
});
for(const id of['home','brookstead','briar-3','saffron-3','stormhaven-2','briar-4'])test('play, export and restore independent village '+id,{skip:!enabled&&'Historical candidate; six-culture build required'},async t=>{
 const p=await open(t);await p.locator('[data-sc995-start="'+id+'"]').click();await p.locator('#sc995Begin').click();await p.evaluate(()=>sc50Intro.cancel());
 // Freeze the fixture before the existing 1.5s crop-choice prompt can appear.
 // This test checks save identity, not farm crop selection.
 await p.evaluate(()=>{if(!scCitySave.status().paused)document.getElementById('sc154Pause').click();document.getElementById('sc88Later')?.click();});
 const result=await p.evaluate(()=>{const a=scCitySave.capture(),encoded=scSavedCity.codec.encode(a),decoded=scSavedCity.codec.decode(encoded),r=scCitySave.restore(decoded);return{ok:r.ok,id:scCampaign.status().originId,name:scCampaign.governor().name,pop:a.state.people.population,buildings:a.state.buildings.filter(b=>b.team===0).length};});assert.equal(result.ok,true);assert.equal(result.id,id);assert.ok(result.buildings>=1);assert.ok(result.pop>=8);
 await p.locator('#scWorldQuick').click({noWaitAfter:true});assert.equal(await p.locator('[data-sc995-start="'+id+'"]').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('#sc995Begin').textContent(),'Return to your village');await p.locator('#sc995Begin').click({noWaitAfter:true});assert.equal(await p.evaluate(()=>scCampaign.status().originId),id);
});
