/* One continuous opening; presentation time is independent from simulation and clip length. */
(()=>{'use strict';let active=null,epoch=0,keyHandler=null,currentStatus=null;
 function cancel(){epoch++;if(active){const close=active;active=null;close()}}
 function play(onDone=()=>{}){cancel();if(navigator.webdriver&&!/[?&]intro=1/.test(location.search)){onDone();return}
  const cityId=window.scCitySave.status().cityId,token=epoch,steps=window.sc50OpeningStory||[],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,pace=window.sc98StoryPace,clock=pace.clock();
  try{window.scMusic?.select?.('leo_host')}catch(_){}
  const pause=document.getElementById('sc154Pause');let ownsPause=false;if(pause&&!window.scCitySave.status().paused){pause.click();ownsPause=true}
  const o=document.createElement('div');o.id='sc47Intro';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Opening story');o.tabIndex=-1;o.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#080d0c;color:#fff0ce;overflow:auto;transition:opacity .65s';
  const text=(id,css)=>{const p=document.createElement('p');p.id=id;p.style.cssText='position:absolute;margin:0;color:#fff6dc;font:italic 22px/1.5 Georgia,serif;text-shadow:0 2px 10px #000;background:transparent;pointer-events:none;opacity:0;'+css;return p};
  const cap=text('sc50StoryCaption','left:0;right:0;bottom:20%;padding:12px 8%;text-align:center;'),sub=text('sc50Subtitle','left:0;right:0;bottom:8%;margin:0 auto;max-width:min(860px,88%);padding:10px 18px;text-align:center;'),ttl=text('sc50StoryTitle','left:4%;top:5%;');sub.setAttribute('aria-live','polite');ttl.setAttribute('aria-hidden','true');o.append(cap,sub,ttl);document.body.append(o);
  function button(id,label,right,fn){const b=document.createElement('button');b.type='button';b.id=id;b.textContent=label;b.style.cssText='position:absolute;right:'+right+'px;bottom:24px;z-index:3;padding:10px 18px;border:1px solid #d9b45a;border-radius:8px;background:#10292bcc;color:#fff0ce;font:600 16px Georgia,serif;cursor:pointer';b.onclick=e=>{e.stopPropagation();fn()};o.append(b);return b}
  const skip=button('sc74IntroSkip','Skip intro ⏭',24,()=>end()),next=button('sc98IntroNext','Continue →',190,()=>advance());
  let video=null,i=0,done=false,phase=0,paused=false,duration=0,fade=0,raf=0;
  const fresh=()=>!done&&token===epoch&&cityId===window.scCitySave.status().cityId;
  currentStatus=()=>({step:i,elapsed:clock.seconds(),duration,paused,holding:!!video?.ended});
  function render(){if(!fresh()||!video)return;const ready=video.readyState>=2&&duration>0,t=clock.tick(performance.now(),!paused&&!document.hidden&&ready&&(video.ended||(!video.paused&&video.readyState>=3))),p=duration?t/duration:0,edge=.65;
   const v=reduce?(ready?1:0):ready?Math.max(0,Math.min(1,t/edge,(duration-t)/edge)):0;video.style.opacity=String(v);
   const step=steps[i]||{},lines=step.lines||[],ease=(s,len)=>reduce?1:Math.max(0,Math.min(1,s/.4,(len-s)/.4));cap.style.opacity=String(ready&&p<.24?Math.min(v,ease(t-.03*duration,.21*duration)):0);
   let value='',opacity=0;if(ready&&p>=.26&&p<.97&&lines.length){const len=.71*duration/lines.length,s=t-.26*duration,k=Math.min(lines.length-1,Math.floor(s/len));value=lines[k];opacity=Math.min(v,ease(s-k*len,len))}
   if(sub.textContent!==value)sub.textContent=value;sub.style.opacity=String(opacity);ttl.style.opacity=String(ready&&step.title&&p>=.26&&p<.97?Math.min(v,ease(t-.26*duration,.71*duration)):0);
   if(ready&&t>=duration){advance();return}
  }
  function frame(){if(!fresh())return;render();if(fresh())raf=requestAnimationFrame(frame)}
  function resumeVideo(){if(!video||paused||document.hidden||video.ended)return;const generation=phase;try{video.play()?.catch(()=>{if(fresh()&&generation===phase&&!paused&&!document.hidden)advance()})}catch(_){advance()}}
  function show(){if(!fresh())return;if(i>=steps.length){end();return}phase++;const generation=phase,step=steps[i];o.dataset.phase='video';o.dataset.step=String(i);duration=0;clock.reset(performance.now());cap.textContent=step.caption;sub.textContent='';ttl.textContent=step.title||'';cap.style.opacity=sub.style.opacity=ttl.style.opacity='0';next.textContent=i===steps.length-1?'Begin settlement →':'Continue →';
   if(video){video.pause();video.removeAttribute('src');video.load();video.remove()}video=document.createElement('video');video.muted=true;video.playsInline=true;video.preload='auto';video.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0';if(i===0&&window.sc98Dawn)video.poster=window.sc98Dawn;o.prepend(video);
   video.addEventListener('loadedmetadata',()=>{if(!fresh()||generation!==phase)return;duration=pace.secondsFor(step,video.duration);video.playbackRate=pace.rate;clock.reset(performance.now())});
   // At media end the browser retains the final frame; reading/quiet time continues.
   video.addEventListener('error',()=>{if(fresh()&&generation===phase)advance()});const src=window.sc47Video?.[step.video];if(!src){advance();return}video.src=src;resumeVideo();
  }
  function advance(){if(!fresh())return;phase++;video?.pause();i++;show()}
  function toggle(){if(!fresh())return;paused=!paused;clock.tick(performance.now(),false);if(paused)video?.pause();else resumeVideo()}
  function visibility(){clock.tick(performance.now(),false);if(document.hidden)video?.pause();else resumeVideo()}
  function key(e){if(done)return;if(e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();const order=[next,skip],n=order.indexOf(document.activeElement);order[n<0?(e.shiftKey?1:0):(n+1)%2].focus();return;}if(e.repeat&&['Escape','Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();return}if(!['Escape','Enter',' '].includes(e.key))return;e.stopImmediatePropagation();if(e.key!=='Escape'&&e.target.closest?.('button'))return;e.preventDefault();if(e.key==='Escape')end();else if(e.key===' ')toggle();else advance()}
  function end(resume=true){if(done&&resume)return;done=true;cancelAnimationFrame(raf);clearTimeout(fade);document.removeEventListener('keydown',key,true);document.removeEventListener('visibilitychange',visibility);video?.pause();if(!resume){o.remove();currentStatus=null;keyHandler=null;return}o.style.opacity='0';fade=setTimeout(()=>{if(token!==epoch)return;o.remove();active=null;currentStatus=null;keyHandler=null;if(window.scCitySave.status().cityId===cityId){if(ownsPause&&pause&&window.scCitySave.status().paused)pause.click();try{window.scMusic?.next?.()}catch(_){}onDone()}},reduce?0:650)}
  active=()=>end(false);keyHandler=key;document.addEventListener('keydown',key,true);document.addEventListener('visibilitychange',visibility);o.focus();show();raf=requestAnimationFrame(frame);
 }
 window.sc50Intro={play,cancel,handleKey:e=>keyHandler?.(e),status:()=>currentStatus?.()||null};for(const name of ['sc-city-restored','sc-city-started'])window.addEventListener(name,cancel);
})();
