/* Three visible starts; the full atlas and all save identities remain untouched. */
(()=>{'use strict';
 const ui=window.scKingdomUI,engine=window.scCampaign,atlas=window.scWorldAtlas;
 const dialog=document.getElementById('scKingdomPanel');
 if(!ui||!engine||!atlas||!dialog)return;
 const original={open:ui.open,openWorld:ui.openWorld,openIdentity:ui.openIdentity,close:ui.close};
 const starts=Object.freeze([
  Object.freeze({id:'home',continent:'aurelia',x:28,y:43,title:'The River Marches',hint:'Open land · build your first neighbourhood',story:'Between wooded hills and quiet water, a small community waits for a new beginning.'}),
  Object.freeze({id:'briar-3',continent:'verdance',x:23,y:76,title:'The Western Woodlands',hint:'Rich timber · room to grow',story:'Beyond the western sea, families make their homes among deep forests and sheltered valleys.'}),
  Object.freeze({id:'saffron-3',continent:'emberreach',x:77,y:65,title:'The River of Sands',hint:'Stone reserves · scarce timber',story:'A fertile river gives life to the dry eastern lands. Build carefully around the resources your village has.'})
 ]);
 const profiles=engine.origins();
 if(starts.some(s=>!profiles.some(p=>p.id===s.id)))throw Error('Three-village atlas: starting profile missing');
 const node=(tag,parent,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;parent.append(n);return n;};
 const root=node('section',dialog,undefined,'sc995Atlas');root.id='sc995Atlas';
 // The existing game intentionally hides document headers. Use a scoped div,
 // otherwise that old rule hides this dialog's title and Return button too.
 const head=node('div',root,undefined,'sc995Head'),headText=node('div',head);
 node('p',headText,'SHATTERED CROWNS','sc995Eyebrow');node('h2',headText,'Choose your beginning');
 const back=node('button',head,'Back','sc995Back');back.type='button';back.id='sc995Back';back.addEventListener('click',()=>ui.close());
 node('p',root,'Choose a banner. Discover its village, then begin your story.','sc995Instruction');
 const layout=node('div',root,undefined,'sc995Layout'),map=node('div',layout,undefined,'sc995Map');
 map.setAttribute('role','group');map.setAttribute('aria-label','Three starting villages on the world map');
 const image=node('img',map);image.src=JSON.parse(document.getElementById('sc995MapData').textContent);image.alt='Painted fictional world: western forests, southern green valleys and an eastern desert continent';image.width=1792;image.height=1024;image.draggable=false;
 const card=node('article',layout,undefined,'sc995Card');card.id='sc995Card';card.setAttribute('aria-live','polite');
 const buttons=new Map();let selected=null,focusBefore=null;
 for(const s of starts){
  const p=profiles.find(p=>p.id===s.id),b=node('button',map,undefined,'sc995Flag');b.type='button';b.dataset.sc995Start=s.id;b.style.left=s.x+'%';b.style.top=s.y+'%';b.setAttribute('aria-label',s.title+' — '+p.name);b.setAttribute('aria-pressed','false');
  const emblem=node('span',b,undefined,'sc995Banner');emblem.innerHTML=ui.bannerFor(p.kingdomId);emblem.setAttribute('aria-hidden','true');node('span',b,s.title,'sc995FlagLabel');
  b.addEventListener('click',()=>select(s.id));buttons.set(s.id,b);
 }
 function select(id){
  const s=starts.find(s=>s.id===id);if(!s)return false;selected=id;
  for(const [key,b]of buttons)b.setAttribute('aria-pressed',String(key===id));
  const p=profiles.find(p=>p.id===id),k=atlas.kingdoms.find(k=>k.id===p.kingdomId),c=atlas.continents.find(c=>c.id===s.continent);
  card.replaceChildren();
  const scene=node('div',card,undefined,'sc995Scene'),camp=window.sc47Art?.camp||window.sc47Art?.site_village;
  if(camp){const im=node('img',scene);im.src=camp;im.alt='Illustration of a founding settlement';}
  node('p',card,c.name,'sc995Eyebrow');node('h3',card,s.title);node('p',card,p.name,'sc995VillageName');node('p',card,s.story);
  const stats=node('dl',card,undefined,'sc995Facts');node('dt',stats,'Initial residents');node('dd',stats,String(p.population));node('dt',stats,'Your role');node('dd',stats,'Village governor');
  node('p',card,s.hint,'sc995Hint');
  // The pinned 0.99.4 init gives home 220 food; its old profile still says 100.
  // Do not change the simulation or repeat that stale catalogue number.
  const startingFood=id==='home'?220:p.food;
  const more=node('details',card);node('summary',more,'History & starting supplies');node('p',more,k.name+' · '+k.motto);node('p',more,'Realm ruler: '+k.ruler);node('p',more,k.history);node('p',more,p.description);node('p',more,p.gold+' gold · '+p.wood+' wood · '+p.stone+' stone · '+startingFood+' food');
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
  node('p',card,'YOUR STORY STARTS HERE','sc995Eyebrow');node('h3',card,'Three shores. A new beginning.');node('p',card,'Choose one of the three banners on the map to discover your starting village.');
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
