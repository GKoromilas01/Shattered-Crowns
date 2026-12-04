
(()=>{'use strict';
const LINES=[['Fortune favours the bold.','Virgil, Aeneid'],['Veni, vidi, vici — I came, I saw, I conquered.','Julius Caesar'],['The die is cast.','Julius Caesar, crossing the Rubicon'],['What stands in the way becomes the way.','Marcus Aurelius, Meditations'],['The unexamined life is not worth living.','Socrates, in Plato’s Apology'],['Courage is knowing what not to fear.','Plato, Laches'],['Nothing in excess.','Inscribed at the Temple of Apollo, Delphi'],['A man’s character is his fate.','Heraclitus'],['No man ever steps in the same river twice.','Heraclitus'],['Water is the best of all things.','Pindar, Olympian Ode I'],['Man is the measure of all things.','Protagoras'],['Give me a lever long enough and I shall move the world.','Archimedes'],['A journey of a thousand miles begins with a single step.','Laozi, Tao Te Ching'],['The supreme art of war is to subdue the enemy without fighting.','Sun Tzu, The Art of War'],['Cattle die, kinsmen die, you yourself will die; but fame never dies for the one who earns a good name.','Hávamál, Old Norse poem'],['In union there is strength.','Aesop'],['It is not that we have a short time to live, but that we waste much of it.','Seneca, On the Shortness of Life'],['Fate leads the willing and drags along the reluctant.','Seneca, Letters'],['He conquers who conquers himself.','Publilius Syrus'],['Knowledge is power.','Francis Bacon'],['I think, therefore I am.','René Descartes'],['To be, or not to be, that is the question.','William Shakespeare, Hamlet']];
const FIRST=360,EVERY=360,SHOW=16,params=new URLSearchParams(location.search);
if(navigator.webdriver&&!params.has('proverbs'))return;
const node=document.createElement('div');node.id='sc63Proverb';node.hidden=true;node.setAttribute('role','status');document.body.append(node);
let idle=0,shownAt=null,next=FIRST,index=0,gap=false;
try{index=Math.floor(Math.random()*LINES.length)}catch(_){}
function quiet(){
 if(document.hidden||document.getElementById('sc65Motto'))return false;
 if(window.sc73?.enabled()&&window.sc73.status().state!=='ready')return false;
 const w=document.getElementById('sc1310Welcome');if(w&&w.hidden===false)return false;
 if(document.getElementById('sc47Intro')||document.getElementById('sc62Scene'))return false;
 try{if(window.scCitySave?.status?.().paused)return false}catch(_){return false}
 return true;
}
function hide(){node.hidden=true;node.classList.remove('sc63Fade');shownAt=null}
function show(){
 node.replaceChildren();const h=document.createElement('small');h.textContent='';h.hidden=true;const L=LINES[index%LINES.length];const c=document.createElement('small');c.textContent='\u2014 '+L[1];c.style.cssText='display:block;margin-top:5px;font:600 12px Georgia,serif;letter-spacing:.04em;text-transform:none;color:#e8cd94';const nm=String(L[1]).split(',')[0].split(/\s+/).filter(w=>/^[A-ZÀ-Ý]/.test(w)),ini=((nm[0]||'?')[0]+(nm.length>1?nm[nm.length-1][0]:'')).toUpperCase(),bd=document.createElement('span');bd.textContent=ini;bd.setAttribute('aria-hidden','true');bd.style.cssText='display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:0 auto 7px;border-radius:50%;border:2px solid #d9b45a;background:radial-gradient(circle at 35% 30%,#3d6a52,#14261f);box-shadow:0 0 0 3px #162620,0 0 0 4px #b79b62;color:#f5dc9c;font:700 17px Georgia,serif;font-style:normal;letter-spacing:.04em';node.append(bd,h,document.createTextNode(L[0]),c);index++;
 node.classList.remove('sc63Fade');node.hidden=false;shownAt=0;
}
setInterval(()=>{
 if(document.hidden)return;
 if(shownAt!==null&&!quiet()){hide();idle=0}
 if(!quiet())return
 if(shownAt!==null){shownAt++;if(shownAt===SHOW-1)node.classList.add('sc63Fade');if(shownAt>=SHOW)hide();return}
 idle++;if(idle>=next){idle=0;next=EVERY;show()}
},1000);
for(const ev of ['sc-city-started','sc-city-restored'])window.addEventListener(ev,()=>{hide();idle=0;next=FIRST});
window.sc63Proverbs={lines:()=>LINES.map(x=>x[0]),force:()=>show(),status:()=>({visible:!node.hidden,text:node.textContent,idle,next})};
})();
