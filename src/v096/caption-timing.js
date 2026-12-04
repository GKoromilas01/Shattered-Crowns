/* Keep the existing subtitle phases while allowing time to read the original verse. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.sc96Captions=api})(typeof window!=='undefined'?window:globalThis,function(){
 function requiredSeconds(caption,lines){const cap=(String(caption||'').length/17+.6)/.21;const verse=Math.max(0,...lines.map(x=>String(x).length))/17+.6;return Math.max(cap,verse*lines.length/.71)}
 function playbackRate(duration,caption,lines){if(!Number.isFinite(duration)||duration<=0)return 1;return Math.min(1,Math.max(.25,duration/requiredSeconds(caption,lines)))}
 return{requiredSeconds,playbackRate};
});
