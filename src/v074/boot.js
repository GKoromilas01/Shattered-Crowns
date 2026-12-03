/* v0.74 boot bar: appears as soon as the first bytes arrive, fills while the large single-file game downloads, removed on load. */
(function(){
 var css='#sc74Boot{opacity:0;animation:sc74Show .01s linear 1.2s forwards;position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#10292b;color:#f7ebca;font:italic 24px/1.6 Georgia,serif;text-align:center}#sc74Boot small{font-size:15px;opacity:.75}#sc74Bar{width:420px;max-width:70vw;height:12px;margin:18px 0;border:1px solid #d9b45a;border-radius:7px;overflow:hidden;background:#0a1c1d}#sc74Bar .f{display:block;height:100%;width:100%;background:linear-gradient(90deg,#b8862d,#f1d58a);transform-origin:left;transform:scaleX(.02);transition:transform .35s}@keyframes sc74Show{to{opacity:1}}@keyframes sc74Fill{from{transform:scaleX(.02)}to{transform:scaleX(.96)}}';
 document.write('<style id="sc74BootCss">'+css+'</style><div id="sc74Boot"><div>\u265b Shattered Crowns</div><div id="sc74Bar"><span class="f"></span></div><small id="sc74Pct">Loading the game… 0%</small></div>');
 window.sc74Progress=function(p){var f=document.querySelector('#sc74Bar .f'),t=document.getElementById('sc74Pct');if(f)f.style.transform='scaleX('+Math.max(.02,Math.min(1,p))+')';if(t)t.textContent='Loading the game… '+Math.round(p*100)+'%'};
 function done(){var d=document.getElementById('sc74Boot');if(!d)return;var i=d.querySelector('.f');if(i){i.style.transform='scaleX(1)'}d.remove();var c=document.getElementById('sc74BootCss');if(c)c.remove()}
 var t0=Date.now();function poll(){if(document.readyState==='complete'){window.sc74Progress(1);done()}else setTimeout(poll,300)}
 poll();

 /* Diagnostics: if the page loads but cannot be clicked, show why (open modal dialog, covering element, script errors). */
 var errs=[];addEventListener('error',function(e){errs.push(String(e.message||e).slice(0,140))});addEventListener('unhandledrejection',function(e){errs.push('promise: '+String(e.reason&&e.reason.message||e.reason).slice(0,120))});
 function diag(){if(document.readyState!=='complete')return setTimeout(diag,1500);
  setTimeout(function(){var out=[],dl=document.querySelectorAll('dialog[open]');if(dl.length)out.push('open dialog: '+[].map.call(dl,function(d){return d.id||d.className||'?'}).join(','));
   var el=document.elementFromPoint(innerWidth/2,innerHeight/2);if(el&&el.id&&/Boot|Gl|Veil|Cinema|Modal|Overlay/i.test(el.id))out.push('center covered by #'+el.id);
   if(errs.length)out.push('errors: '+errs.slice(0,3).join(' | '));
   if(!out.length)return;try{console.warn('Diagnostics: '+out.join(' ; '))}catch(e){}},6000)}
 diag();
})();
