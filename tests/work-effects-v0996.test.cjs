/* Regression: production work events must reach audible output, not merely selection cues. */
const {test,before,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http');
const {launchBrowser,browserPage}=require('./support/browser.cjs');let browser,server,url;
before(async()=>{server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end('<div id="sc146Menu"></div><div id="sc1310Welcome" hidden></div><div id="sc149Status"><button id="scWorldQuick">Map</button></div><button id="unlock">Start</button><script>'+fs.readFileSync('src/v097/work-audio.js','utf8')+'</script><script>'+fs.readFileSync('src/v070/audio-controller.js','utf8')+'</script>');});await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;browser=await launchBrowser();});
after(async()=>{await browser?.close();server?.close();});
async function setup(t){const {page:p}=await browserPage(t,browser,{entryFlow:true});await p.goto(url);await p.evaluate(()=>scAudio.configure({music:false,effects:true,muted:false,volume:35}));await p.locator('#unlock').click();await p.waitForFunction(()=>scAudio.status().contextState==='running');return p;}
async function hit(p,type,near=1){return p.evaluate(async({type,near})=>{window.dispatchEvent(new CustomEvent('sc-work-hit',{detail:{type,near}}));let peak=0;for(let i=0;i<35;i++){peak=Math.max(peak,scAudio.status().level);await new Promise(r=>setTimeout(r,10));}return peak;},{type,near});}
for(const type of ['tree','stone','gold','build','collapse'])test(type+' work produces a quiet but audible real WebAudio signal',async t=>{
 const p=await setup(t);await hit(p,type);await p.waitForTimeout(1200);const peak=await hit(p,type);console.log(type+' default-volume work RMS '+peak);assert.ok(peak>.002,type+' near work must be audible; RMS '+peak);assert.ok(peak<.25,type+' must remain restrained at default volume; RMS '+peak);
 await p.evaluate(()=>scAudio.configure({effects:false}));await p.waitForTimeout(150);assert.equal(await hit(p,type),0,'Effects off is silent, including active work tails');
});
test('work sound respects far distance, overview and explicit mute',async t=>{
 const p=await setup(t);assert.equal(await hit(p,'tree',.1),0);
 await p.evaluate(()=>{window.scCampaign={status:()=>({overview:true})};});assert.equal(await hit(p,'tree'),0,'No city work through the world map');
 await p.evaluate(()=>{window.scCampaign={status:()=>({overview:false})};scAudio.configure({muted:true});});assert.equal(await hit(p,'tree'),0);
 await p.evaluate(()=>{scAudio.configure({muted:false});window.scCitySave={status:()=>({paused:true})};});assert.equal(await hit(p,'tree'),0,'Paused city stays quiet');
 await p.evaluate(()=>{window.scCitySave={status:()=>({paused:false})};const film=document.createElement('div');film.id='sc47Intro';document.body.append(film);});assert.equal(await hit(p,'tree'),0,'Opening film stays quiet');
});
