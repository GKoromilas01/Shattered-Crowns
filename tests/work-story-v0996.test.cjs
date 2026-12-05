/* Complete game: actual movie captions and renderer-originated work audio. */
const{test,before,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const{launchBrowser,browserPage}=require('./support/browser.cjs');const root=process.env.SC996_PREVIEW_DIR;let browser,server,url;
before(async()=>{if(!root)return;browser=await launchBrowser();server=http.createServer((q,r)=>{const rel=decodeURIComponent(new URL(q.url,'http://localhost').pathname).replace(/^\//,'')||'index.html',file=path.resolve(root,rel);if(!file.startsWith(path.resolve(root)+path.sep)||!fs.existsSync(file)){r.writeHead(404);r.end();return;}r.setHeader('Content-Type',file.endsWith('.mp3')?'audio/mpeg':file.endsWith('.webm')?'video/webm':'text/html');r.end(fs.readFileSync(file));});await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;});
after(async()=>{await browser?.close();server?.close();});
async function enter(t,view3d=false,intro=false){const{page:p}=await browserPage(t,browser,{entryFlow:true,view3d,reducedMotion:'reduce',viewport:{width:1366,height:820}});p.setDefaultTimeout(25000);await p.goto(url+(intro?'?intro=1':''));await p.locator('#sc74Boot').waitFor({state:'detached'});await p.locator('#sc50New').click();await p.locator('#sc50Enter').click();await p.locator('[data-sc995-start="home"]').click();await p.locator('#sc995Begin').click();return p;}
test('opening displays the dramatic verse on real original footage, with readable styling',{skip:!root&&'Set SC996_PREVIEW_DIR'},async t=>{
 const p=await enter(t,false,true);await p.waitForFunction(()=>sc50Intro.status()?.step===0);
 const expected=['No trumpet woke our little world at dawn;','Our furrows kept the patient count of years;','Death found the king where armies could not stand;','One heart lay still; ambition would not mourn.','Three lords would wear what one cold brow had borne;','War drove the weary to our humble door;','A lord claimed grain, our sons, the guests we hid.','We bore no crown across the winter hills—','Beyond their banners lay an unclaimed vale;','Here shall we raise a hearth before a throne;'];
 for(let i=0;i<10;i++){
  await p.waitForFunction(i=>sc50Intro.status()?.step===i,i);await p.evaluate(()=>{const cue=sc50OpeningStory[sc50Intro.status().step].cues[0],v=document.querySelector('#sc47Intro video[style*="z-index: 1"]')||[...document.querySelectorAll('#sc47Intro video')].find(v=>Number(v.dataset.shot)===sc50Intro.status().step);v.currentTime=(cue.start+cue.end)/2;});
  await p.waitForFunction(text=>document.getElementById('sc50Subtitle').textContent.startsWith(text)&&Number(getComputedStyle(document.getElementById('sc50Subtitle')).opacity)>.5,expected[i]);
  assert.equal(await p.locator('#sc50Subtitle').evaluate(e=>getComputedStyle(e).fontStyle),'italic');
  if(i===2)await p.screenshot({path:'test-results/v0996-dramatic-opening.png'});
  if(i<9)await p.locator('#sc98IntroNext').click();
 }
 await p.locator('#sc74IntroSkip').click();await p.locator('#sc47Intro').waitFor({state:'detached'});
});
test('a real 3D gathering worker emits a production event that produces audible work audio',{skip:!root&&'Set SC996_PREVIEW_DIR'},async t=>{
 const p=await enter(t,true,false);await p.waitForFunction(()=>sc73.status().state==='ready'&&sc73.enabled(),null,{timeout:120000});
 await p.locator('#sc992Sound').click();await p.keyboard.press('Escape');await p.evaluate(()=>scAudio.configure({music:false,effects:true,muted:false,volume:35}));
 if(await p.evaluate(()=>scCitySave.status().paused))await p.locator('#sc154Pause').click();
 await p.evaluate(()=>{window.__liveWorkHits=[];window.__liveWorkPeak=0;addEventListener('sc-work-hit',e=>__liveWorkHits.push({...e.detail}));function meter(){__liveWorkPeak=Math.max(__liveWorkPeak,scAudio.status().level);requestAnimationFrame(meter)}meter();const n=scRTSNodes.find(n=>n.type==='tree'&&n.amount>0),u=scRTSUnits.find(u=>u.team===0&&u.type==='worker');if(!n||!u)throw Error('Live gathering fixture unavailable');u.x=n.x-18;u.y=n.y;u.order={type:'gather',target:n};u.target=null;sc73.focus(n.x,n.y);});
 try{await p.waitForFunction(()=>__liveWorkHits.some(x=>x.type==='tree'&&x.near>.6)&&__liveWorkPeak>.002,null,{timeout:25000});}catch(e){console.log(JSON.stringify(await p.evaluate(()=>({events:__liveWorkHits,peak:__liveWorkPeak,mix:sc97WorkAudio.gain(),audio:scAudio.status(),paused:scCitySave.status().paused,focus:sc73.debug()?.t,cam:sc73.debug()?.cam?.position,workers:scRTSUnits.filter(u=>u.type==='worker').map(u=>({x:u.x,y:u.y,order:u.order}))}))));throw e;}
 const report=await p.evaluate(()=>({events:__liveWorkHits,peak:__liveWorkPeak,audio:scAudio.status(),viewMix:sc97WorkAudio.gain(),renderer:sc73.status()}));console.log('Real 3D work peak RMS '+report.peak);fs.writeFileSync('test-results/v0996-real-work.json',JSON.stringify(report,null,2));await p.screenshot({path:'test-results/v0996-real-work.png'});
 await p.evaluate(()=>scAudio.configure({effects:false}));await p.waitForTimeout(200);assert.equal(await p.evaluate(()=>scAudio.status().level),0);
});
