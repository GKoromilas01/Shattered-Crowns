import re
s=open('/tmp/p998/idx9935.html',encoding='utf-8').read()
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,(s.count(old),old[:70]); s=s.replace(old,new)
# 1 construction label: compute for every site, draw ring/2D label only on details
rep("if(!window.sc54SiteDetails(site.id))continue;const pulse=Math.sin(t/260+site.id)*.5+.5;ctx.strokeStyle='rgba(240,200,90,'+(.55+pulse*.4)+')';ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(site.x,site.y+4,site.radius+12+pulse*5,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);",
    "const sc9936det=!!window.sc54SiteDetails(site.id);if(sc9936det){const pulse=Math.sin(t/260+site.id)*.5+.5;ctx.strokeStyle='rgba(240,200,90,'+(.55+pulse*.4)+')';ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(site.x,site.y+4,site.radius+12+pulse*5,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}")
rep("if(performance.now()-(window.__sc3dHud||0)<600)continue;ctx.font='bold 12px system-ui';const w=ctx.measureText(txt).width+12;",
    "if(!sc9936det||performance.now()-(window.__sc3dHud||0)<600)continue;ctx.font='bold 12px system-ui';const w=ctx.measureText(txt).width+12;")
# 2 Armory bottom bar
rep("function showMilitary(){if(menu==='build')return;",
"""function showArmory(b){selected=b;menu='building';updateMode();render('⚔️ Armory','Train soldiers and archers here',[['⚔️','Soldier','soldier'],['🏹','Archer','archer']]);const info={soldier:'80 gold',archer:'100 gold, 30 wood'};for(const bt of commands.children){const key=bt.textContent.includes('Soldier')?'soldier':'archer';bt.innerHTML='<span class="sc140Icon">'+(key==='soldier'?'⚔️':'🏹')+'</span>'+(key==='soldier'?'Soldier':'Archer')+'<br><small>'+info[key]+'</small>';bt.title=key==='soldier'?'Soldier · 80 gold · 18 s':'Archer · 100 gold, 30 wood · 24 s';bt.onclick=()=>{const before=(window.sc63Training.snapshot().queue||[]).length;window.__armoryTrain=true;try{document.getElementById(key).click()}finally{window.__armoryTrain=false}const after=(window.sc63Training.snapshot().queue||[]).length;if(after>before)window.dispatchEvent(new Event('sc9923-train'))}}}
function showMilitary(){if(menu==='build')return;""")
rep("window.sc140UI={showKeep,showConstruction,showMilitary,showWorker,focusKeep,locate};","window.sc140UI={showKeep,showConstruction,showMilitary,showWorker,showArmory,focusKeep,locate};")
rep("else {ui.showConstruction();name.textContent='🏘 '+building.type;","else if(building.type==='armory'&&ui.showArmory){ui.showArmory(building);detail.textContent='Train soldiers and archers here · '+Math.ceil(building.hp)+' HP';}else {ui.showConstruction();name.textContent='🏘 '+building.type;")
# 3 minimap drives the 3D camera too
rep("vp.scrollTop=y*cr.height/field.height-vp.clientHeight/2;e.preventDefault();e.stopPropagation()}",
    "vp.scrollTop=y*cr.height/field.height-vp.clientHeight/2;try{if(window.sc73&&window.sc73.focus)window.sc73.focus(x,y)}catch(_){}e.preventDefault();e.stopPropagation()}")
# 4 English full-screen hint
rep("</body>","<script id=\"sc9936Fs\">document.addEventListener('fullscreenchange',()=>{try{if(document.fullscreenElement&&window.scToast)window.scToast('Full screen is on. Press Esc to exit full screen.')}catch(_){}});</script></body>")
s=s.replace("window.scGameVersion='0.99.35'","window.scGameVersion='0.99.36'")
open('/tmp/p998/idx9936.html','w',encoding='utf-8').write(s)
print('ok')
