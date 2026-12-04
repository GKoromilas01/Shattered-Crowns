/* v0.62: one short film when the first school, chapel, theatre or shipyard is finished. Verse subtitles describe the picture; the game's music keeps playing. */
(()=>{'use strict';
const SCENES={
  "parade": {
    "video": "milestone_parade",
    "title": "The Living Come Home",
    "caption": "Count the hands returned.",
    "lines": [
      "Let honour kneel before the lives it keeps."
    ]
  },
  "homes": {
    "video": "milestone_homes",
    "title": "A Hearth Against the Night",
    "caption": "A shelter for tomorrow.",
    "lines": [
      "A roof grants more than shelter from the rain;",
      "It gives the weary leave to dream again."
    ]
  },
  "market": {
    "video": "milestone_market",
    "title": "The Measure of Our Welcome",
    "caption": "Our welcome has a measure.",
    "lines": [
      "Let bread pass freely where the sword once passed.",
      "May no man’s hunger be another’s gain."
    ]
  },
  "growth": {
    "video": "milestone_growth",
    "title": "The Widening Circle",
    "caption": "Make room beside the fire.",
    "lines": [
      "A town grows great by whom it lets belong."
    ]
  },
  "school": {
    "video": "school_learning",
    "title": "What We Entrust to Morning",
    "caption": "What fire could not take.",
    "lines": [
      "Let little hands learn more than how to toil;",
      "We plant a morrow we may never see."
    ],
    "shots": [
      {
        "video": "school",
        "duration": 3
      },
      {
        "video": "school_learning",
        "duration": 10.125
      }
    ]
  },
  "chapel": {
    "video": "chapel",
    "title": "A Light We Keep Together",
    "caption": "Here grief may rest.",
    "lines": [
      "Let none bear sorrow unaccompanied.",
      "A little flame outlasts the longest night."
    ]
  },
  "shipyard": {
    "video": "shipyard",
    "title": "Beyond the Reach of Ashes",
    "caption": "Beyond the reach of ashes.",
    "lines": [
      "Let oak remember roots, yet trust the tide.",
      "May every voyage find a welcome home."
    ]
  },
  "theater": {
    "video": "theater",
    "title": "The Courage to Rejoice",
    "caption": "The courage to rejoice.",
    "lines": [
      "Let laughter claim the breath that fear once held.",
      "We leave less lonely than we came within."
    ]
  },
  "caravan": {
    "video": "first_caravan",
    "title": "The Road Returns",
    "caption": "Strangers at our gate.",
    "lines": [
      "We once were strangers, asking bread of others.",
      "Let trust bring home what walls alone cannot."
    ]
  },
  "monastery": {
    "video": "monastery_hospitality",
    "title": "A Door Against the Storm",
    "caption": "Mercy keeps this threshold.",
    "lines": [
      "Let prayer find hands, and hunger find its bread;",
      "No weary soul shall stand beyond our care."
    ]
  }
};
const KEY='shattered-crowns-first-scenes-v1';let active=null,epoch=0,cooldown=0;const pending=[];
const seen=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(_){return {}}};
const remember=k=>{try{const s=seen();s[k]=1;localStorage.setItem(KEY,JSON.stringify(s))}catch(_){}};
function cancel(){epoch++;cooldown=0;pending.length=0;if(active){const close=active;active=null;close(false)}}
function enqueue(type,onDone=()=>{}){if(!SCENES[type]){onDone();return false}pending.push({type,onDone,epoch});pump();return true;}
function pump(){if(active||cooldown>0||document.getElementById('sc88Farm')?.getClientRects().length||document.getElementById('sc47Intro')||document.getElementById('sc34Milestone')||document.hidden||window.scCitySave?.status().paused||document.getElementById('sc1310Welcome')?.hidden===false)return;const next=pending.shift();if(next&&next.epoch===epoch)play(next.type,next.onDone);}
setInterval(pump,250);setInterval(()=>{if(cooldown>0&&!active&&!document.hidden&&!document.getElementById('sc47Intro')&&!window.scCitySave?.status().paused)cooldown--},1000);
function play(type,onDone=()=>{}){const scene=SCENES[type];if(!scene||!window.sc47Video?.[scene.video]){onDone();return false}if(active||document.getElementById('sc47Intro'))return enqueue(type,onDone);
 const token=epoch,cityId=window.scCitySave?.status().cityId,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,pause=document.getElementById('sc154Pause');let ownsPause=false;if(pause&&!window.scCitySave?.status().paused){pause.click();ownsPause=true}
 const o=document.createElement('div');o.id='sc62Scene';o.dataset.scene=type;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',scene.title);o.tabIndex=-1;o.style.cssText='position:fixed;inset:0;z-index:2147482000;background:#080d0c;color:#fff0ce;transition:opacity .6s';
 const shots=scene.shots||[{video:scene.video,duration:scene.video==='first_caravan'||scene.video==='monastery_hospitality'?10.125:8.459}],rate=.9;let total=shots.reduce((n,x)=>n+x.duration,0)/rate,shotIndex=0,offset=0,userPaused=false;
 const video=document.createElement('video');video.muted=true;video.playsInline=true;video.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:'+(reduce?'1':'0');
 const mk=(id,css)=>{const e=document.createElement('p');e.id=id;e.style.cssText='position:absolute;margin:0;pointer-events:none;opacity:0;text-shadow:0 2px 10px #000,0 0 3px #000;'+css;return e};
 const cap=mk('sc62Caption','left:0;right:0;bottom:20%;padding:12px 8%;text-align:center;color:#fff6dc;font:italic 22px/1.5 Georgia,serif;text-shadow:0 2px 12px #000,0 0 3px #000;background:transparent');
 const sub=mk('sc62Subtitle','left:0;right:0;bottom:6%;margin:0 auto;max-width:min(860px,88%);padding:10px 18px;text-align:center;color:#fff6dc;font:italic 22px/1.5 Georgia,serif;text-shadow:0 2px 10px #000,0 0 3px #000;background:transparent');sub.setAttribute('aria-live','polite');
 const ttl=mk('sc62Title','left:4%;top:5%;color:#fff6dc;font:italic 22px/1.5 Georgia,serif;text-shadow:0 2px 12px #000,0 0 3px #000;background:transparent');ttl.setAttribute('aria-hidden','true');
 const next=document.createElement('button');next.type='button';next.id='sc62Continue';next.textContent='Skip film';next.style.cssText='position:absolute;right:4%;top:5%;padding:8px 16px;border:1px solid #e8cd94;border-radius:6px;background:rgba(8,13,12,.6);color:#fff0ce;font:15px Georgia,serif;cursor:pointer;opacity:0;transition:opacity .5s';
 cap.textContent=scene.caption;ttl.textContent=scene.title;o.append(video,cap,sub,ttl,next);document.body.append(o);
 let done=false,cleaned=false,cleanupTimer=0,raf=0;const fresh=()=>!done&&token===epoch;
 function frame(){if(!fresh())return;const d=total,t=offset+Math.min(video.currentTime,shots[shotIndex].duration)/rate,ok=Number.isFinite(video.duration)&&video.duration>0,p=ok?t/d:0,edge=Math.min(.5,ok?d/3:.5),v=reduce?1:Math.max(0,Math.min(1,t/edge,ok?(d-t)/edge:1));video.style.opacity=String(v);
  const ease=(s,len)=>reduce?1:Math.max(0,Math.min(1,s/.4,(len-s)/.4)),from=.26,to=.97;cap.style.opacity=String(p<.24?Math.min(v,ease(t-.03*d,.21*d)):0);
  let text='',op=0;if(ok&&p>=from&&p<to){const len=(to-from)*d/scene.lines.length,s0=t-from*d,k=Math.min(scene.lines.length-1,Math.floor(s0/len));text=scene.lines[k];op=Math.min(v,ease(s0-k*len,len))}
  if(sub.textContent!==text)sub.textContent=text;sub.style.opacity=String(op);ttl.style.opacity=String(ok&&p>=from&&p<to?Math.min(v,reduce?1:Math.min(1,(t-from*d)/.6,(to*d-t)/.6)):0);next.style.opacity=t>1.5?'1':'0';raf=requestAnimationFrame(frame)}
 function cleanup(resume,immediate){if(cleaned)return;cleaned=true;if(resume)cooldown=90;clearTimeout(cleanupTimer);o.remove();if(active===closer)active=null;
  const sameCity=token===epoch&&window.scCitySave?.status().cityId===cityId;if(resume&&sameCity&&ownsPause&&pause&&window.scCitySave?.status().paused)pause.click();if(sameCity)onDone();if(sameCity&&resume&&!immediate)pump();}
 function finish(resume=true,immediate=false){if(cleaned)return;if(done){if(!resume||immediate)cleanup(resume,immediate);return;}done=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',key,true);document.removeEventListener('visibilitychange',vis);video.pause();
  if(!resume||reduce||immediate){cleanup(resume,immediate);return;}o.style.opacity='0';cleanupTimer=setTimeout(()=>cleanup(resume,false),600);}
 const closer=(r,i)=>finish(r,i);function key(e){if(done)return;if(e.key==='Tab'){e.preventDefault();next.focus();return}if(!['Escape','Enter',' '].includes(e.key))return;e.preventDefault();e.stopImmediatePropagation();if(e.key===' '){userPaused=!userPaused;if(userPaused)video.pause();else if(!userPaused)video.play().catch(()=>finish())}else finish()}
 function vis(){if(document.hidden)video.pause();else if(!userPaused)video.play().catch(()=>finish())}
 next.addEventListener('click',()=>finish());video.addEventListener('loadedmetadata',()=>{if(shots.length===1||shotIndex>0)shots[shotIndex].duration=video.duration;total=shots.reduce((n,x)=>n+x.duration,0)/rate;video.playbackRate=rate});function nextShot(){if(done)return;offset+=shots[shotIndex].duration/rate;shotIndex++;if(shotIndex>=shots.length){finish();return}video.src=window.sc47Video[shots[shotIndex].video];if(!userPaused&&!document.hidden)video.play().catch(()=>finish())}video.addEventListener('timeupdate',()=>{if(shots.length>1&&video.currentTime>=shots[shotIndex].duration-.03)nextShot()});video.addEventListener('ended',()=>nextShot());video.addEventListener('error',()=>finish());document.addEventListener('keydown',key,true);document.addEventListener('visibilitychange',vis);
 active=closer;video.src=window.sc47Video[shots[0].video];video.play().catch(()=>finish());o.focus();raf=requestAnimationFrame(frame);return true}
function cityKey(type){let id='';try{id=window.scCitySave.status().cityId||''}catch(_){}return id+':'+type}
function onBuilt(e){const type=e.detail?.type;if(!['school','chapel','theater','shipyard','monastery'].includes(type))return;if(navigator.webdriver&&!/[?&]intro=1/.test(location.search))return;const key=cityKey(type);if(seen()[key])return;
 const count=(window.scHoverBuildings||[]).filter(b=>b.team===0&&b.type===type&&b.hp>0).length;if(count>1)return;remember(key);const generation=epoch;setTimeout(()=>{if(generation===epoch)enqueue(type)},900)}
window.addEventListener('sc-construction-completed',onBuilt);for(const ev of ['sc-city-restored','sc-city-started'])window.addEventListener(ev,cancel);
window.sc62Scenes={play,enqueue,cancel,types:()=>Object.keys(SCENES).filter(k=>!!window.sc47Video?.[SCENES[k].video]),status:()=>({open:!!active,pending:pending.map(x=>x.type),cooldown}),catalogue:()=>JSON.parse(JSON.stringify(SCENES))};
})();
