const {test,before,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),vm=require('node:vm');
const {launchBrowser,browserPage}=require('./support/browser.cjs');
let browser,server,url;before(async()=>{server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(fs.readFileSync('index.html'))});await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;browser=await launchBrowser()});after(async()=>{await browser?.close();server?.close()});
async function page(t,width=1366,view3d=false){const {page:p}=await browserPage(t,browser,{entryFlow:true,view3d,viewport:{width,height:820}});p.setDefaultTimeout(30000);await p.goto(url);await p.locator('#sc74Boot').waitFor({state:'detached'});await p.locator('#sc50New').waitFor();return p;}
async function open(p){await p.locator('#sc50New').click();await p.locator('#sc50Enter').click();await p.locator('#sc995Atlas').waitFor();}
for(const width of [390,1366])test('three readable starts, preserved data and no crowded atlas at '+width,async t=>{
 const p=await page(t,width);await open(p);
 assert.equal(await p.locator('#sc995Heading').isVisible(),true);assert.equal(await p.locator('#sc995Back').isVisible(),true);
 assert.equal(await p.locator('[data-sc995-start]:visible').count(),3);
 assert.equal(await p.locator('.scWorldDot:visible,[data-continent-place]:visible,[data-world-place]:visible').count(),0);
 const data=await p.evaluate(()=>({settlements:scWorldAtlas.settlements.length,kingdoms:scWorldAtlas.kingdoms.length,origins:scCampaign.origins().length,starts:sc995Atlas.starts(),source:document.querySelector('.sc995Map>img').naturalWidth}));
 assert.equal(data.settlements,128);assert.equal(data.kingdoms,16);assert.equal(data.origins,5);assert.equal(new Set(data.starts.map(s=>s.continent)).size,3);assert.ok(data.source>0);
 for(const s of data.starts){await p.locator('[data-sc995-start="'+s.id+'"]').click();assert.equal(await p.locator('#sc995Begin').isVisible(),true);assert.equal(await p.locator('[data-sc995-start="'+s.id+'"]').getAttribute('aria-pressed'),'true');}
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await p.screenshot({path:'test-results/atlas-'+width+'.png'});
 await p.locator('#sc995Back').click({noWaitAfter:true});assert.equal(await p.locator('#scKingdomPanel').isVisible(),false);assert.equal(await p.locator('#sc50Entry').isVisible(),true);
});
for(const id of ['home','briar-3','saffron-3'])test('new village '+id+' uses the existing profile and save codec',async t=>{
 const p=await page(t);await open(p);const expected=await p.evaluate(id=>scCampaign.origins().find(p=>p.id===id),id);
 await p.locator('[data-sc995-start="'+id+'"]').click();await p.locator('#sc995Begin').click();
 assert.equal(await p.evaluate(()=>scCampaign.status().originId),id);
 await p.evaluate(()=>sc50Intro.cancel());
 const result=await p.evaluate(()=>{const snapshot=scCitySave.capture(),encoded=scSavedCity.codec.encode(snapshot),decoded=scSavedCity.codec.decode(encoded);return {origin:decoded.state.originId||scCampaign.status().originId,ok:scCitySave.restore(decoded).ok};});
 assert.equal(result.origin,expected.id);assert.equal(result.ok,true);
});
test('opening and closing atlas preserves current city, pause and all hidden origins',async t=>{
 const p=await page(t);await p.evaluate(()=>{sc50Entry.start('brookstead');sc50Intro.cancel();});
 await p.locator('#sc88Later').waitFor();await p.locator('#sc88Later').click();
 const before=await p.evaluate(()=>({city:scCitySave.status().cityId,origin:scCampaign.status().originId,paused:scCitySave.status().paused,storage:JSON.stringify(localStorage)}));
 await p.locator('#scWorldQuick').click({noWaitAfter:true});assert.equal(await p.locator('[data-sc995-start]:visible').count(),3);await p.locator('[data-sc995-start="saffron-3"]').click();
 p.once('dialog',d=>d.dismiss());await p.locator('#sc995Begin').click();assert.equal(await p.evaluate(()=>scCitySave.status().cityId),before.city);
 await p.locator('#sc995Back').click({noWaitAfter:true});const after=await p.evaluate(()=>({city:scCitySave.status().cityId,origin:scCampaign.status().originId,paused:scCitySave.status().paused,storage:JSON.stringify(localStorage)}));assert.deepEqual(after,before);
});
test('actual 3D city still starts and atlas returns to the same renderer',async t=>{
 const p=await page(t,1366,true);await open(p);await p.locator('[data-sc995-start="home"]').click();await p.locator('#sc995Begin').click();await p.evaluate(()=>sc50Intro.cancel());
 await p.waitForFunction(()=>window.sc73?.status().state==='ready',{},{timeout:120000});
 assert.equal(await p.evaluate(()=>sc73.enabled()),true);await p.locator('#scWorldQuick').click({noWaitAfter:true});await p.locator('#sc995Back').click({noWaitAfter:true});assert.equal(await p.evaluate(()=>sc73.enabled()),true);
 await p.screenshot({path:'test-results/city-v0995.png'});
});
