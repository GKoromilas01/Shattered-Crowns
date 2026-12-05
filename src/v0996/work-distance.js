/* Current 3D camera: ordinary ~1300-unit view remains audible; far zoom fades. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.sc97WorkAudio={...api,gain:()=>.7*api.viewGain(root)}})(typeof window!=='undefined'?window:globalThis,function(){
 function distanceGain(distance){if(!Number.isFinite(distance))return 1;return Math.max(0,Math.min(1,(2400-distance)/1000))}
 function viewGain(w){if(!w.sc73?.enabled())return 1;const d=w.sc73.debug?.(),p=d?.cam?.position,t=d?.t;if(!p||!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))return 1;const h=d.hAt?.(t[0],t[1])||0;return distanceGain(Math.hypot(p.x-t[0],p.y-h,p.z-t[1]))}
 return{distanceGain,viewGain};
});
