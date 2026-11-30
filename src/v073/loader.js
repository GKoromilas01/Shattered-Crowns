/* v0.73 lazy loader for the real-3D layer. Falls back to the 2D renderer on any failure or with ?view=2d. */
(function(){
 const field=document.getElementById('field');if(!field)return;
 const pref=()=>{try{return localStorage.getItem('shattered-crowns-view')}catch(e){return null}};
 let off=/[?&]view=2d/.test(location.search)||pref()==='2d',state='idle',api=null,error=null;
 const blob=t=>URL.createObjectURL(new Blob([t],{type:'text/javascript'}));
 const grab=id=>{const el=document.getElementById(id);if(!el)throw Error('missing '+id);return JSON.parse(el.textContent)};
 async function load(){
  state='loading';
  try{
   const t=grab('sc73Three'),coreUrl=blob(t.core),THREE=await import(blob(t.mod.replace(/(['"])\.\/three\.core\.js\1/g,'"'+coreUrl+'"')));
   const game=await import(blob(grab('sc73Game'))),g=grab('sc73Glb'),glb={};
   for(const [k,v] of Object.entries(g)){const bin=atob(v.b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);glb[k]={buf:u.buffer,width:v.width}}
   api=game.startGame3D(THREE,{viewport:field.closest('main')||field.parentElement,field,W:field.width,H:field.height,glb});state='ready';
  }catch(e){error=e;state='failed';console.error('3D view unavailable, using 2D',e)}
 }
 window.sc73={
  status:()=>({state,off,error:error&&String(error),counts:api&&api.stats()}),
  set(v){off=!v;try{localStorage.setItem('shattered-crowns-view',v?'3d':'2d')}catch(e){}if(api)api.setVisible(v);if(!v)field.style.visibility='visible'},
  enabled:()=>!off&&state!=='failed',
  frame(ctx,s){
   if(off||state==='failed')return false;
   if(state==='idle'){load();return false}
   if(state!=='ready')return false;
   try{return api.frame(ctx,s)}catch(e){console.error('3D frame failed, using 2D',e);error=e;state='failed';api.setVisible(false);return false}
  }
 };
})();
