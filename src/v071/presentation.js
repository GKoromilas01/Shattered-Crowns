/* v0.71: compact bars on short screens, Hide menus, graphics quality. No economy or save changes. */
(()=>{'use strict';document.documentElement.classList.remove('sc71Loading');const menu=document.getElementById('sc146Menu');if(!menu)return;
const root=document.documentElement,KEY='shattered-crowns-display-v1';
let pref={quality:'auto',hidden:false};try{const q=JSON.parse(localStorage.getItem(KEY)||'{}');if(['auto','high','low'].includes(q.quality))pref.quality=q.quality;pref.hidden=q.hidden===true}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(pref))}catch(_){}};
const style=document.createElement('style');style.id='sc71Style';style.textContent=`
@media (max-height:760px){#scResponsiveHud,#sc140Bar{zoom:.8}}
main{bottom:var(--sc71-bar,88px)!important}
html.sc71-hidden #scResponsiveHud,html.sc71-hidden #sc140Bar,html.sc71-hidden #scHudNotices{display:none!important}
html.sc71-hidden main{top:0!important;bottom:0!important}
html.sc71-low #sc36Daylight,html.sc71-low #sc159Atmosphere,html.sc71-low #sc162BirdLayer,html.sc71-low #sc172LifeLayer,html.sc71-low #sc173Atmosphere{display:none!important}
#sc71Show{position:fixed;top:6px;right:6px;z-index:8100;padding:6px 12px;border:1px solid #bb9a58;border-radius:6px;background:#10292bdd;color:#f7ebca;font:13px system-ui,sans-serif;cursor:pointer}
html:not(.sc71-hidden) #sc71Show{display:none}
#sc71Display{border-top:1px solid #8d7951;padding-top:8px}#sc71Display button{position:static!important;float:none!important;display:inline-block;margin:4px;padding:7px 10px;max-width:100%}#sc71Display button[aria-pressed=true]{outline:2px solid #e8cd94}`;document.head.append(style);
const sec=document.createElement('section');sec.id='sc71Display';sec.innerHTML='<h3>Screen & graphics</h3><p id="sc71Note">Hide the top and bottom bars for a bigger map, or lower the graphics if videos or play stutter.</p>';menu.append(sec);
function btn(label,attrs,fn){const b=document.createElement('button');b.type='button';b.textContent=label;for(const k in attrs)b.setAttribute(k,attrs[k]);b.addEventListener('click',e=>{e.stopPropagation();fn()});sec.append(b);return b}
const hide=btn('Hide menus',{id:'sc71Hide'},()=>{menu.classList.remove('open');setHidden(true)});
const pill=document.createElement('button');pill.type='button';pill.id='sc71Show';pill.textContent='Show menus';pill.addEventListener('click',()=>setHidden(false));document.body.append(pill);
const qbtn={};for(const [k,l]of [['auto','Graphics: Auto'],['high','Graphics: High'],['low','Graphics: Low']])qbtn[k]=btn(l,{'data-sc71-quality':k,'aria-pressed':'false'},()=>setQuality(k));
const v3=btn('3D view: On',{id:'sc73View3d'},()=>{const on=!(window.sc73&&window.sc73.enabled());window.sc73&&window.sc73.set(on);v3.textContent='3D view: '+(on?'On':'Off')});
let autoLow=false;const effective=()=>pref.quality==='auto'?(autoLow?'low':'high'):pref.quality;
function apply(){root.classList.toggle('sc71-hidden',pref.hidden);root.classList.toggle('sc71-low',effective()==='low');for(const k in qbtn)qbtn[k].setAttribute('aria-pressed',String(pref.quality===k));if(window.sc73)v3.textContent='3D view: '+(window.sc73.enabled()?'On':'Off');qbtn.auto.textContent='Graphics: Auto'+(pref.quality==='auto'?' ('+effective()+')':'');hide.textContent=pref.hidden?'Show menus':'Hide menus';layout()}
function setHidden(v){pref.hidden=v;save();apply()}function setQuality(q){pref.quality=q;save();apply()}
function layout(){const bar=document.getElementById('sc140Bar'),hud=document.getElementById('scResponsiveHud');if(pref.hidden){root.style.setProperty('--sc71-bar','0px');return}
 if(!matchMedia('(max-height:760px)').matches){root.style.removeProperty('--sc71-bar');return}
 if(bar){const h=Math.round(bar.getBoundingClientRect().height);if(h>0)root.style.setProperty('--sc71-bar',h+'px')}
 if(hud){const h=Math.round(hud.getBoundingClientRect().height);if(h>0)root.style.setProperty('--sc-hud-height',h+'px')}}
const ro=new ResizeObserver(()=>requestAnimationFrame(layout));for(const id of ['sc140Bar','scResponsiveHud']){const e=document.getElementById(id);if(e)ro.observe(e)}addEventListener('resize',()=>requestAnimationFrame(layout));
document.addEventListener('keydown',e=>{if(e.key==='h'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))setHidden(!pref.hidden)});
/* Auto: measure ~3 s of frame rate after start; below 30 fps switches to the lighter look. */
if(pref.quality==='auto'){let n=0,t0=0;const tick=t=>{if(!t0)t0=t;n++;if(t-t0<3000)requestAnimationFrame(tick);else if(n/((t-t0)/1000)<30){autoLow=true;apply()}};setTimeout(()=>requestAnimationFrame(tick),4000)}
/* Low graphics skips automatic films; menu replays still play. */
let allow=0;sec.ownerDocument.addEventListener('click',e=>{if(e.target.closest?.('[data-sc70-film]'))allow=Date.now()+4000},true);
new MutationObserver(()=>{const o=document.getElementById('sc62Scene');if(o&&effective()==='low'&&Date.now()>allow&&!o.dataset.sc71){o.dataset.sc71='1';document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}))}}).observe(document.body,{childList:true});
window.sc71Display=Object.freeze({status:()=>({quality:pref.quality,effective:effective(),hidden:pref.hidden}),setHidden,setQuality});
apply();
})();
