const {chromium}=require('playwright');const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');const {safeName}=require('../../scripts/artifacts.cjs');
function launchBrowser(){return chromium.launch({executablePath:process.env.CHROMIUM_PATH||chromium.executablePath(),args:['--no-sandbox']})}
async function browserPage(t,browser,options0={}){
 const {autoBuilders,entryFlow=false,view3d=false,...options}=options0;const context=await browser.newContext(options);const tracing=process.env.SC_TEST_TRACES!=='0';if(tracing)await context.tracing.start({screenshots:false,snapshots:true,sources:true});const page=await context.newPage();page.setDefaultNavigationTimeout(30000);if(!view3d)await page.addInitScript(()=>{try{localStorage.setItem('shattered-crowns-view','2d');const u=new URL(location.href);u.searchParams.set('view','2d');history.replaceState(history.state,'',u.href)}catch(e){}});// Engine suites explicitly request the existing ?view=2d mode. 0.99.4 no longer reads the storage preference at startup; actual 3D tests set view3d:true.
 if(!autoBuilders)await page.addInitScript(()=>{window.scNoAutoBuilders=true});// Engine/component regression fixtures retain their established bootstrap; entryFlow suites exercise the actual new title.
 if(!entryFlow)await page.addInitScript(()=>{const observer=new MutationObserver(()=>{const n=document.getElementById('sc50Entry');if(!n)return;n.hidden=true;document.getElementById('sc1310Welcome')?.classList.remove('sc50EntryMode');observer.disconnect()});observer.observe(document,{childList:true,subtree:true})});const errors=[],consoleMessages=[];
 page.on('pageerror',e=>errors.push(e.stack||e.message));page.on('console',m=>{if(['error','warning'].includes(m.type()))consoleMessages.push(m.text())});
 const dir=path.join(process.env.TEST_ARTIFACT_DIR||'test-results',safeName(t.name));fs.mkdirSync(dir,{recursive:true});
 t.after(async()=>{
  try{await page.screenshot({path:path.join(dir,'screenshot.png')});}catch(e){consoleMessages.push('Screenshot unavailable: '+e.message)}
  try{if(tracing)await context.tracing.stop({path:path.join(dir,'trace.zip')});}finally{fs.writeFileSync(path.join(dir,'browser.json'),JSON.stringify({url:page.url(),errors,consoleMessages},null,2));await context.close()}
  assert.deepEqual(errors,[],'No uncaught game JavaScript errors');
 });
 return {context,page};
}
module.exports={launchBrowser,browserPage};
