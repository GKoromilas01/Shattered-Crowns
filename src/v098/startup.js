/* Cover only the initial unpainted world, never a playable city or a cinematic. */
(()=>{'use strict';let cover=null,timeout=0,fallbackTimer=0;
 function finish(){clearTimeout(timeout);clearTimeout(fallbackTimer);if(!cover)return;const mine=cover;requestAnimationFrame(()=>{if(cover!==mine)return;mine.remove();cover=null})}
 function fallback(){clearTimeout(fallbackTimer);fallbackTimer=setTimeout(finish,140)}
 function begin(){const welcome=document.getElementById('sc1310Welcome');if(!document.body||!welcome?.hidden)return;
  if(!cover){cover=document.createElement('div');cover.id='sc98SettlementLoading';cover.setAttribute('role','status');cover.setAttribute('aria-live','polite');cover.style.cssText='position:fixed;inset:0;z-index:2147482000;display:grid;place-items:end center;padding:8vh 20px;box-sizing:border-box;background:#102621 center/cover no-repeat;color:#fff4d8;text-align:center;font:italic 21px Georgia,serif';if(window.sc98Dawn)cover.style.backgroundImage='linear-gradient(0deg,rgba(5,15,12,.8),rgba(5,15,12,.1)),url("'+window.sc98Dawn+'")';
   const text=document.createElement('div');text.textContent='Preparing your settlement…';const button=document.createElement('button');button.textContent='Use 2D view';button.hidden=true;button.style.cssText='display:block;margin:16px auto 0;padding:9px 16px;background:#19382d;color:#fff0ce;border:1px solid #bba06a;border-radius:6px;cursor:pointer';button.onclick=()=>window.sc73?.set(false);text.append(button);cover.append(text);document.body.append(cover);timeout=setTimeout(()=>{if(cover)button.hidden=false},12000);
  }
  if(!window.sc73?.enabled()){fallback();return}if(window.sc73.status().painted){finish();return}window.sc73.prepare?.();
 }
 for(const name of ['sc-city-started','sc-city-restored'])window.addEventListener(name,()=>{clearTimeout(timeout);clearTimeout(fallbackTimer);if(cover){cover.remove();cover=null}queueMicrotask(begin)});
 window.addEventListener('sc73-loading',begin);window.addEventListener('sc73-painted',finish);window.addEventListener('sc73-fallback',fallback);
 window.sc98Startup={waiting:()=>!!cover};
})();
