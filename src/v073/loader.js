/* v0.73 lazy loader for the real-3D layer. Falls back to the 2D renderer on any failure or with ?view=2d. */
(function(){
 const field=document.getElementById('field');if(!field)return;
 const pref=()=>{try{return localStorage.getItem('shattered-crowns-view')}catch(e){return null}};
 let off=/[?&]view=2d/.test(location.search),state='idle',api=null,error=null,painted=false;
 const blob=t=>URL.createObjectURL(new Blob([t],{type:'text/javascript'}));
 const grab=id=>{const el=document.getElementById(id);if(!el)throw Error('missing '+id);return JSON.parse(el.textContent)};
 async function load(){
  state='loading';field.style.opacity='0';window.dispatchEvent(new Event('sc73-loading'));
  try{
   const t=grab('sc73Three'),coreUrl=blob(t.core),threeUrl=blob(t.mod.replace(/(['"])\.\/three\.core\.js\1/g,'"'+coreUrl+'"')),THREE=await import(threeUrl);
   const game=await import(blob(grab('sc73Game'))),g=grab('sc73Glb'),glb={};
   for(const [k,v] of Object.entries(g)){if(k==='_tex'){glb._tex=v;continue}const bin=atob(v.b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);glb[k]={buf:u.buffer,width:v.width}}
   let people=null;
   try{const pp=grab('sc73People');if(pp.addons){const T=x=>x.replace(/from\s+'three'/g,"from '"+threeUrl+"'"),bgu=blob(T(pp.addons.bgu)),su=blob(T(pp.addons.su)),gl=await import(blob(T(pp.addons.gltf).replace(/'\.\.\/utils\/BufferGeometryUtils\.js'/,"'"+bgu+"'").replace(/'\.\.\/utils\/SkeletonUtils\.js'/,"'"+su+"'"))),SU=await import(su);people={GLTFLoader:gl.GLTFLoader,SkeletonUtils:SU,glbs:{}};for(const [k,v] of Object.entries(pp.glbs)){const bin=atob(v),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);people.glbs[k]=u.buffer}}}catch(e){console.warn('animated people unavailable, using simple figures',e)}
   api=game.startGame3D(THREE,{people,viewport:field.closest('main')||field.parentElement,field,W:field.width,H:field.height,glb});state='ready';if(off){api.setVisible(false);field.style.opacity='';window.dispatchEvent(new Event('sc73-fallback'))}
  }catch(e){field.style.opacity='';error=e;state='failed';console.error('3D view unavailable, using 2D',e);window.dispatchEvent(new Event('sc73-fallback'))}
 }
 window.sc73={
  status:()=>({state,off,painted,error:error&&String(error),counts:api&&api.stats()}),
  debug:()=>api&&api.debug,
  prepare:()=>{if(!off&&state==='idle')return load()},
  set(v){off=!v;try{localStorage.setItem('shattered-crowns-view',v?'3d':'2d')}catch(e){}if(api)api.setVisible(v);if(!v){field.style.visibility='visible';field.style.opacity='';window.dispatchEvent(new Event('sc73-fallback'))}},
  enabled:()=>!off&&state!=='failed',
  focus:(x,y)=>{if(api&&api.focus)api.focus(x,y)},
  frame(ctx,s){
   if(off||state==='failed')return false;
   if(state==='idle'){load();return false}
   if(state!=='ready')return false;
   try{window.sc73.last=s;const drawn=api.frame(ctx,s);if(drawn&&!painted){painted=true;window.dispatchEvent(new Event('sc73-painted'))}return drawn}catch(e){console.error('3D frame failed, using 2D',e);error=e;state='failed';api.setVisible(false);window.dispatchEvent(new Event('sc73-fallback'));return false}
  }
 };
 for(const name of ['sc-city-started','sc-city-restored'])window.addEventListener(name,()=>{painted=false;window.sc73.last=null});
})();
