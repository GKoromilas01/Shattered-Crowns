/* Opening pacing with a bounded visual budget; long exposition needs more footage. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.sc98StoryPace=api})(typeof window!=='undefined'?window:globalThis,function(){
 const rate=.85,maxHold=4,minimum={dawn:18,funeral:12,village:20,calm:18,attack:24,march:20,hill:24,house:18,market:20,raiders:24};
 function assess(step,mediaSeconds){if(!Number.isFinite(mediaSeconds)||mediaSeconds<=0)return{seconds:0,needsShot:false,hold:0};const lines=step.lines||[],cap=(String(step.caption||'').length/14+.8)/.21,line=(Math.max(0,...lines.map(x=>String(x).length))/14+.8)*lines.length/.71,reading=Math.max(cap,line),moving=mediaSeconds/rate,limit=moving+maxHold,seconds=Math.min(limit,Math.max(moving,minimum[step.video]||18,reading));return{seconds,needsShot:reading>limit,hold:Math.min(maxHold,Math.max(0,seconds-moving))}}
 function secondsFor(step,mediaSeconds){return assess(step,mediaSeconds).seconds}
 function clock(){let elapsed=0,last=null;return{tick(now,active){const dt=last===null?0:Math.min(.25,Math.max(0,(now-last)/1000));last=now;if(active)elapsed+=dt;return elapsed},reset(now){elapsed=0;last=now??null},seconds:()=>elapsed}}
 return{secondsFor,assess,clock,rate,maxHold,minimum:{...minimum}};
});
