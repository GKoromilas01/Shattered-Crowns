/* Rendering policy only: no mutation of gameplay orders, economy or saves. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.sc95WorkerAnimation=api;})(typeof window!=='undefined'?window:globalThis,function(){
  'use strict';
  function hash(value){let h=2166136261;for(const c of String(value)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;return (h>>>0)/4294967296}
  function variation(id){return {phase:hash('phase:'+id),rate:.92+hash('rate:'+id)*.16}}
  function chooseClip(names,u,context={}){
    const has=re=>names.find(n=>re.test(n)),idle=()=>{const all=names.filter(n=>/^idle/i.test(n));return all.length?all[Math.floor(hash(u.id)*all.length)]:null};
    if(u.hp<=0)return has(/dead|fall/i)||idle();
    if(u._meat)return has(/carry/i)||has(/^Walking$/)||idle();
    if(u._aiming||u._shootUntil>context.now)return has(/shoot_bow/i)||idle();
    if(u._hit&&context.now-u._hit<650)return (context.hunting?has(/shoot_bow/i):null)||has(/chop|hammer|attack|slash|combo|hook/i)||idle();
    if(context.moving)return ((u.carry>0||u._meat)&&has(/carry/i))||(context.hunting&&has(/^Running$/))||has(/^Walking$/)||idle();
    const o=u.order;
    if(o?.type==='attack'&&(u.cool>0||u.target))return has(/shoot|attack|slash|combo|punch|hook/i)||idle();
    if(o?.type==='build')return has(/hammer/i)||idle();
    if(o?.type==='gather')return has(o.target?.type==='tree'?/chop/i:/mine/i)||has(/hammer/i)||idle();
    return idle();
  }
  function farmWorkers(buildings,staff,typeForId){
    const jobs=new Map(staff.map(s=>[s.id,s])),result=[],motions=['harvest_sickle','harvest_cut','harvest_crop'];
    for(const b of buildings){if(b.type!=='farm'||b.team!==0||!(b.hp>0))continue;const type=typeForId(b.id);if(type!=='wheat'&&type!=='corn')continue;
      const job=jobs.get(b.id),count=job?.paused?0:Math.min(3,Math.max(0,Math.floor(job?.filled||0)));
      for(let slot=0;slot<count;slot++)result.push({id:'farm:'+b.id+':'+slot,farmId:b.id,slot,motion:motions[(Math.abs(b.id)+slot)%motions.length]});
    }
    return result;
  }
  return {variation,chooseClip,farmWorkers};
});
