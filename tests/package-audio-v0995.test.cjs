/* Real delivery, real local/HTTP media, no mocked decoder or autoplay override. */
const{test,before,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{pathToFileURL}=require('node:url');
const{launchBrowser,browserPage}=require('./support/browser.cjs');
const root=process.env.SC995_PREVIEW_DIR;let browser,server,url;
before(async()=>{if(!root)return;browser=await launchBrowser();server=http.createServer((q,r)=>{
 const relative=decodeURIComponent(new URL(q.url,'http://localhost').pathname).replace(/^\//,'')||'index.html',file=path.resolve(root,relative);
 if(!file.startsWith(path.resolve(root)+path.sep)||!fs.existsSync(file)){r.writeHead(404);r.end('Missing');return;}
 r.setHeader('Content-Type',file.endsWith('.mp3')?'audio/mpeg':file.endsWith('.webm')?'video/webm':'text/html');r.end(fs.readFileSync(file));
});await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port;});
after(async()=>{await browser?.close();server?.close();});
for(const native of [true,false])test('complete delivery plays real '+(native?'file:// native':'HTTP WebAudio')+' music and audible effects',{skip:!root&&'Set SC995_PREVIEW_DIR to extracted delivery'},async t=>{
 const{page:p}=await browserPage(t,browser,{entryFlow:true,viewport:{width:1366,height:820}});p.setDefaultTimeout(20000);
 await p.addInitScript(()=>{window.__recordings=[];const create=document.createElement.bind(document);document.createElement=function(tag,...args){const e=create(tag,...args);if(tag.toLowerCase()==='audio')__recordings.push(e);return e;};});
 await p.goto(native?pathToFileURL(path.join(root,'index.html')).href:url);
 await p.locator('#sc74Boot').waitFor({state:'detached'});await p.locator('#sc50New').click();
 await p.waitForFunction(()=>scPlaylist.status().position>1&&scPlaylist.status().playing);
 assert.equal(await p.evaluate(()=>scPlaylist.status().output),native?'native':'web-audio');
 if(native){
  // Chromium intentionally forbids captureStream() for cross-origin file data.
  // Check real local decoding/output state without weakening browser security;
  // the HTTP case below measures the same immutable MP3's nonzero output PCM.
  const media=await p.evaluate(()=>{const a=__recordings.find(e=>!e.paused);return{ready:a.readyState,error:a.error?.code||null,muted:a.muted,volume:a.volume,duration:a.duration};});
  assert.ok(media.ready>=3);assert.equal(media.error,null);assert.equal(media.muted,false);assert.ok(media.volume>0);assert.ok(media.duration>60);
 }else await p.waitForFunction(()=>scAudio.status().level>.0001);
 await p.locator('#sc50Enter').click();await p.locator('[data-sc995-start="home"]').click();await p.locator('#sc995Begin').click();
 await p.keyboard.press('Escape');await p.locator('#sc47Intro').waitFor({state:'detached'});
 await p.waitForFunction(()=>scPlaylist.status().position>.5&&scPlaylist.status().playing);
 await p.locator('#sc992Sound').click();await p.locator('[data-sound="music"]').click();
 assert.equal(await p.evaluate(()=>scAudio.status().settings.music),false);
 await p.keyboard.press('Escape');
 const count=await p.evaluate(()=>scAudio.status().effectsPlayed);await p.locator('#sc140Keep').click();
 await p.waitForFunction(n=>scAudio.status().effectsPlayed>n,count);await p.waitForFunction(()=>scAudio.status().level>.0001);
 assert.equal(await p.evaluate(()=>scPlaylist.status().playing),false);
 await p.locator('#sc992Sound').click();await p.locator('[data-sound="effects"]').click();await p.keyboard.press('Escape');
 const stopped=await p.evaluate(()=>scAudio.status().effectsPlayed);await p.locator('#sc140Keep').click();assert.equal(await p.evaluate(()=>scAudio.status().effectsPlayed),stopped);
 await p.locator('#sc992Sound').click();await p.locator('[data-sound="music"]').click();await p.keyboard.press('Escape');
 await p.waitForFunction(()=>scPlaylist.status().playing&&scPlaylist.status().position>.5);
 await p.evaluate(()=>scAudio.configure({muted:true}));assert.equal(await p.evaluate(()=>scPlaylist.status().playing),false);
 await p.evaluate(()=>scAudio.configure({muted:false,volume:20}));await p.locator('#sc992Sound').click();await p.waitForFunction(()=>scPlaylist.status().playing&&scPlaylist.status().position>.5);
 if(native)assert.ok(await p.evaluate(()=>scPlaylist.status().volume>0&&scPlaylist.status().volume<.2));
 const report=await p.evaluate(()=>({audio:scAudio.status(),playlist:scPlaylist.status()}));fs.mkdirSync('test-results',{recursive:true});fs.writeFileSync('test-results/real-package-audio-'+(native?'file':'http')+'.json',JSON.stringify(report,null,2));
});
