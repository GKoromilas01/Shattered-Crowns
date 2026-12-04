/* Local separation only for workers already within their construction work radius. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.sc992WorkSlots=api})(typeof window!=='undefined'?window:globalThis,function(){
function spread(units,{paused=false,dt=.016,valid=()=>true}={}){if(paused)return;const workers=units.filter(u=>u.hp>0&&u.type==='worker'&&u.order?.type==='build'&&u.order.target&&Math.hypot(u.x-u.order.target.x,u.y-u.order.target.y)<=(u.order.target.radius||24)+13).sort((a,b)=>a.id-b.id);const step=Math.min(1.5,Math.max(0,dt)*20);
for(let i=0;i<workers.length;i++)for(let j=i+1;j<workers.length;j++){const a=workers[i],b=workers[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=12)continue;if(d<.001){const angle=((a.id*31+b.id*17)%360)*Math.PI/180;dx=Math.cos(angle);dy=Math.sin(angle);d=1}else{dx/=d;dy/=d}const push=Math.min(step,(12-d)/2);for(const [u,sign]of [[a,-1],[b,1]]){const x=u.x+dx*push*sign,y=u.y+dy*push*sign,t=u.order.target;if(Math.hypot(x-t.x,y-t.y)<=(t.radius||24)+13&&valid(x,y,u)){u.x=x;u.y=y}}}}
return{spread};
});
