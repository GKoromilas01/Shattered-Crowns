/* Six cultural starting villages; original archive/save identities remain intact. */
(()=>{'use strict';
 const ui=window.scKingdomUI,engine=window.scCampaign,atlas=window.scWorldAtlas;
 const dialog=document.getElementById('scKingdomPanel');
 if(!ui||!engine||!atlas||!dialog)return;
 const original={open:ui.open,openWorld:ui.openWorld,openIdentity:ui.openIdentity,close:ui.close};
 const starts=Object.freeze((/*__SC997_VILLAGES__*/[]).map(s=>Object.freeze(s)));
 const profiles=engine.origins();
 if(starts.some(s=>!profiles.some(p=>p.id===s.id)))throw Error('Six-region atlas: starting profile missing');
 const node=(tag,parent,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;parent.append(n);return n;};
 const root=node('section',dialog,undefined,'sc995Atlas');root.id='sc995Atlas';
 // The existing game intentionally hides document headers. Use a scoped div,
 // otherwise that old rule hides this dialog's title and Return button too.
 const head=node('div',root,undefined,'sc995Head'),headText=node('div',head);
 node('p',headText,'SHATTERED CROWNS','sc995Eyebrow');node('h2',headText,'Choose your beginning');
 const back=node('button',head,'Back','sc995Back');back.type='button';back.id='sc995Back';back.addEventListener('click',()=>ui.close());
 node('p',root,'Six homelands. Choose a village and begin your story.','sc995Instruction');
 const layout=node('div',root,undefined,'sc995Layout'),map=node('div',layout,undefined,'sc995Map');
 map.setAttribute('role','group');map.setAttribute('aria-label','Six cultural villages, one per world region');
 const image=node('img',map);image.src=JSON.parse(document.getElementById('sc995MapData').textContent);image.alt='Painted fictional world with six homelands: western mainland, southwestern forests, eastern desert, northern snow, central islands and southern mountains';image.width=1792;image.height=1024;image.draggable=false;
 const card=node('article',layout,undefined,'sc995Card');card.id='sc995Card';card.setAttribute('aria-live','polite');
 const buttons=new Map();let selected=null,focusBefore=null;
 for(const s of starts){
  const p=profiles.find(p=>p.id===s.id),b=node('button',map,undefined,'sc995Flag');b.type='button';b.dataset.sc995Start=s.id;b.style.left=s.x+'%';b.style.top=s.y+'%';b.setAttribute('aria-label',s.city+' — '+s.culture);b.setAttribute('aria-pressed','false');
  b.dataset.continent=s.continent;b.dataset.culture=s.culture;
  const camp=window.sc47Art?.camp||window.sc47Art?.site_village;
  if(camp){const village=node('img',b,undefined,'sc997VillageIcon');village.src=camp;village.alt='';}
  const emblem=node('span',b,undefined,'sc995Banner');emblem.innerHTML=ui.bannerFor(s.crest);emblem.setAttribute('aria-hidden','true');
  const label=node('span',b,undefined,'sc995FlagLabel');node('span',label,s.city);node('small',label,s.culture);
  b.addEventListener('click',()=>select(s.id));buttons.set(s.id,b);
 }
 function select(id){
  const s=starts.find(s=>s.id===id);if(!s)return false;selected=id;
  for(const [key,b]of buttons)b.setAttribute('aria-pressed',String(key===id));
  const p=profiles.find(p=>p.id===id),k=atlas.kingdoms.find(k=>k.id===p.kingdomId),c=atlas.continents.find(c=>c.id===s.continent);
  card.replaceChildren();
  const scene=node('div',card,undefined,'sc995Scene'),camp=window.sc47Art?.camp||window.sc47Art?.site_village;
  if(camp){const im=node('img',scene);im.src=camp;im.alt='Illustration of a founding settlement';}
  const emblem=node('div',scene,undefined,'sc997Emblem');emblem.id='sc997Emblem';
  // Reuse the existing charge artwork, separately from its banner outline.
  const source=document.createElement('template');source.innerHTML=ui.bannerFor(s.crest);
  const old=source.content.querySelector('svg'),charge=old?.querySelector('g');
  if(charge){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 84 100');svg.setAttribute('role','img');svg.setAttribute('aria-label',s.culture+' village emblem');svg.append(charge.cloneNode(true));emblem.append(svg);}
  node('p',card,s.culture+' · '+c.name,'sc995Eyebrow');node('h3',card,s.city);node('p',card,'Your founding village','sc995VillageName');node('p',card,s.story);
  const stats=node('dl',card,undefined,'sc995Facts');node('dt',stats,'Initial residents');node('dd',stats,String(p.population));node('dt',stats,'Your role');node('dd',stats,'Village governor');
  node('p',card,s.hint,'sc995Hint');
  // The pinned 0.99.4 init gives home 220 food; its old profile still says 100.
  // Do not change the simulation or repeat that stale catalogue number.
  const startingFood=id==='home'?220:p.food;
  const more=node('details',card);node('summary',more,'Name & starting supplies');node('p',more,s.inspiration);node('p',more,'A fictional world inspired by different historical cultures, not a reconstruction of one era. Village architecture and the shared music are unchanged in this preview.');node('p',more,p.gold+' gold · '+p.wood+' wood · '+p.stone+' stone · '+startingFood+' food');
  const current=document.getElementById('sc1310Welcome').hidden&&engine.status().scenario==='city'&&engine.status().originId===id;
  const start=node('button',card,current?'Return to your village':'Begin in this village','sc995Begin');start.type='button';start.id='sc995Begin';start.addEventListener('click',()=>begin(id));return true;
 }
 function begin(id){
  if(!starts.some(s=>s.id===id))return false;
  const welcome=document.getElementById('sc1310Welcome'),inGame=welcome.hidden;
  if(inGame&&engine.status().scenario==='city'&&engine.status().originId===id){ui.close();return true;}
  if(inGame&&!window.confirm('Begin a new village? Unsaved city progress will be replaced. Existing saved checkpoints remain available.'))return false;
  const advisor=window.sc50Entry.status().advisor;ui.close();window.sc50Entry.start(id,advisor);return true;
 }
 function open(){
  focusBefore=document.activeElement;dialog.classList.add('sc995Active');original.openWorld();
  dialog.setAttribute('aria-labelledby','sc995Heading');headText.querySelector('h2').id='sc995Heading';
  back.textContent=document.getElementById('sc1310Welcome').hidden?'Return to city':'Back';
  selected=null;for(const b of buttons.values())b.setAttribute('aria-pressed','false');card.replaceChildren();
  node('p',card,'YOUR STORY STARTS HERE','sc995Eyebrow');node('h3',card,'Six homelands. A new beginning.');node('p',card,'Choose a village on the map to meet its culture and see where your story begins.');
  const current=starts.find(s=>s.id===engine.status().originId);if(document.getElementById('sc1310Welcome').hidden&&current)select(current.id);
  back.focus();return true;
 }
 ui.open=ui.openWorld=ui.openIdentity=open;
 ui.close=()=>{original.close();if(focusBefore?.isConnected&&focusBefore.getClientRects().length)focusBefore.focus();};
 // Original native click closures still reference the old functions: intercept only atlas entry controls.
 document.addEventListener('click',e=>{if(e.target.closest?.('#scWorldQuick,#scWorldOpen,#scKingdomOpen,#scGovernorCard')){e.preventDefault();e.stopImmediatePropagation();open();}},true);
 dialog.addEventListener('close',()=>{dialog.classList.remove('sc995Active');dialog.setAttribute('aria-labelledby','scKingdomTitle');});
 window.sc995Atlas=Object.freeze({open,select,begin,starts:()=>starts.map(s=>({...s})),selected:()=>selected});
})();

