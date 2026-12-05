const{test,before,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http');
const{launchBrowser,browserPage}=require('./support/browser.cjs');let browser,server,url;
before(async()=>{server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(fs.readFileSync('index.html'))});await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;browser=await launchBrowser()});after(async()=>{await browser?.close();server?.close()});
// Real renderer and assets; delay only the browser's image decode boundary.
test('cold 3D village remains covered until real model and ground textures decode',async t=>{
 const{page:p}=await browserPage(t,browser,{entryFlow:true,view3d:true,viewport:{width:1366,height:820}});p.setDefaultTimeout(30000);
 await p.addInitScript(()=>{const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');window.__slowImages=[];window.__holdImages=false;Object.defineProperty(HTMLImageElement.prototype,'src',{...d,set(value){if(__holdImages&&/^(blob:|data:image)/.test(value)){__slowImages.push(()=>d.set.call(this,value));return}d.set.call(this,value)}});window.__releaseImages=()=>{__holdImages=false;for(const f of __slowImages.splice(0))f()};});
 await p.goto(url);await p.locator('#sc74Boot').waitFor({state:'detached'});await p.evaluate(()=>{__holdImages=true});await p.locator('#sc50New').click();await p.locator('#sc50Enter').click();await p.locator('[data-sc995-start="briar-4"]').click();await p.locator('#sc995Begin').click();await p.evaluate(()=>sc50Intro.cancel());
 await p.waitForFunction(()=>sc73.status().painted&&__slowImages.length>0,null,{timeout:120000});
 await p.evaluate(()=>new Promise(resolve=>{let frames=0;function step(){if(++frames>=8)resolve();else requestAnimationFrame(step)}requestAnimationFrame(step)}));
 const pending=await p.evaluate(()=>({held:__slowImages.length,covered:sc98Startup.waiting(),grass:sc73.debug()?.U.tG.value.image?.width,painted:sc73.status().painted}));console.log('Slow-image first frame '+JSON.stringify(pending));await p.screenshot({path:'test-results/v0998-pending-textures.png'});
 await p.evaluate(()=>__releaseImages());await p.waitForFunction(()=>!sc98Startup.waiting(),null,{timeout:60000});assert.ok(pending.held>0);assert.equal(pending.covered,true,'Untextured first render must not dismiss the settlement cover');
 assert.ok(await p.evaluate(()=>sc73.debug().U.tG.value.image.width>1));await p.screenshot({path:'test-results/v0998-ready-textures.png'});
});
