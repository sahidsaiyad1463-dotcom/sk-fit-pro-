/* SK FIT PRO V7.1 — exercise-specific YouTube, automatic target tagging, cadence-filtered steps */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch(e){return f}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const MULTI='skfitpro_v5_addon', STEP='skfitpro_v7_steps';
const targetMap={};

function buildTargetMap(){
 const groups=$('v6Groups'),parts=$('v6Parts'),host=$('v6Exercises');
 if(!groups||!parts||!host)return;
 const oldGroup=groups.querySelector('[data-g].active')?.dataset.g;
 let oldPart=parts.querySelector('[data-p].active')?.dataset.p||parts.querySelector('[data-v7part].active')?.dataset.v7part;
 [...groups.querySelectorAll('[data-g]')].forEach(g=>{
  g.click();
  const partButtons=[...parts.querySelectorAll('[data-p],[data-v7part]')];
  partButtons.forEach(p=>{
   p.click();
   const part=p.dataset.p||p.dataset.v7part;
   const group=g.dataset.g;
   host.querySelectorAll('[data-v7add]').forEach(b=>targetMap[b.dataset.v7add.toLowerCase()]={group,part});
   host.querySelectorAll('.v6exercise').forEach(card=>{
    const name=card.querySelector('summary b')?.textContent?.replace(/^\s*\d+\.\s*/,'').trim();
    if(name)targetMap[name.toLowerCase()]={group,part};
   });
  });
 });
 if(oldGroup){
  const g=[...groups.querySelectorAll('[data-g]')].find(x=>x.dataset.g===oldGroup);
  g?.click();
  const p=[...parts.querySelectorAll('[data-p],[data-v7part]')].find(x=>(x.dataset.p||x.dataset.v7part)===oldPart);
  p?.click();
 }
}
function normalized(s){return String(s||'').trim().toLowerCase().replace(/\s+/g,' ')}
function lookup(name){
 const n=normalized(name);
 if(targetMap[n])return targetMap[n];
 const keys=Object.keys(targetMap);
 const matches=keys.filter(k=>k===n || k.replace(/[^a-z0-9]/g,'')===n.replace(/[^a-z0-9]/g,''));
 return matches.length===1?targetMap[matches[0]]:null;
}
function addTargetPicker(){
 const name=$('v51name'),form=$('v51Workout');
 if(!name||!form)return;
 let sel=$('v71Target');
 if(!sel){
  const label=document.createElement('label');label.textContent='Automatic muscle target';
  sel=document.createElement('select');sel.id='v71Target';
  sel.innerHTML='<option value="">Type/select an exercise name</option>';
  const status=document.createElement('div');status.id='v71TargetStatus';status.className='v51sub';
  name.insertAdjacentElement('afterend',label);label.insertAdjacentElement('afterend',sel);sel.insertAdjacentElement('afterend',status);
 }
 const options=[...new Set(Object.values(targetMap).map(x=>x.group+' — '+x.part))].sort();
 sel.innerHTML='<option value="">Not matched — choose manually</option>'+options.map(x=>`<option value="${x.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}">${x}</option>`).join('');
 const update=()=>{
  const found=lookup(name.value);
  if(found){
   const val=found.group+' — '+found.part;
   if([...sel.options].some(o=>o.value===val))sel.value=val;
   $('v71TargetStatus').textContent='✓ Auto-detected: '+val;
  }else{
   sel.value='';
   $('v71TargetStatus').textContent=name.value.trim()?'Name not in library — please choose target manually.':'Exercise name type करें; target अपने-आप आएगा।';
  }
 };
 name.addEventListener('input',update);
 name.addEventListener('change',update);
 sel.addEventListener('change',()=>{$('v71TargetStatus').textContent=sel.value?'Selected: '+sel.value:'Choose a target.'});
 update();
 const save=$('v51save');
 if(save&&!save.dataset.v71wrapped){
  save.dataset.v71wrapped='1';
  const original=save.onclick;
  save.onclick=function(ev){
   const exercise=name.value.trim(),target=sel.value;
   if(typeof original==='function')original.call(this,ev);
   setTimeout(()=>{
    if(!exercise||!target)return;
    const data=read(MULTI,{workouts:[]});
    const item=(data.workouts||[]).find(x=>x.name===exercise && (!x.date||x.date===($('v51date')?.value||''))) || (data.workouts||[])[0];
    if(item){item.target=target;write(MULTI,data)}
   },30);
  };
 }
}
function setTargetForName(name){
 const found=lookup(name),sel=$('v71Target'),input=$('v51name');
 if(input)input.value=name;
 if(sel&&found){
  const value=found.group+' — '+found.part;
  if([...sel.options].some(o=>o.value===value))sel.value=value;
  $('v71TargetStatus').textContent='✓ Auto-detected: '+value;
 }
}
function addYoutubeButtons(){
 const host=$('v6Exercises');if(!host)return;
 host.querySelectorAll('[data-v7add]').forEach(add=>{
  const card=add.closest('.v7day');if(!card||card.querySelector('[data-v71youtube]'))return;
  const b=document.createElement('button');b.type='button';b.className='secondary';b.dataset.v71youtube=add.dataset.v7add;b.textContent='YouTube form';
  add.insertAdjacentElement('afterend',b);
 });
}
function bindLibrary(){
 const host=$('v6Exercises');if(!host)return;
 if(!host.dataset.v71bound){
  host.dataset.v71bound='1';
  host.addEventListener('click',e=>{
   const yt=e.target.closest('[data-v71youtube],[data-yt]');
   if(yt){
    const name=yt.dataset.v71youtube||yt.dataset.yt;
    const t=lookup(name);
    const muscle=t?.group==='Triceps'?'triceps':t?.group==='Biceps'?'biceps':(t?.group||'').toLowerCase();
    const q=name+' '+muscle+' exercise proper form tutorial';
    window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q),'_blank','noopener');
    return;
   }
   const add=e.target.closest('[data-v7add],[data-add]');
   if(add){
    const name=add.dataset.v7add||add.dataset.add;
    setTimeout(()=>setTargetForName(name),0);
   }
  });
  new MutationObserver(addYoutubeButtons).observe(host,{childList:true,subtree:true});
 }
 addYoutubeButtons();
 // Existing V6 YouTube buttons are rebound to use exact exercise + its target group.
 host.querySelectorAll('[data-yt]').forEach(b=>{
  b.onclick=()=>{const name=b.dataset.yt,t=lookup(name),muscle=t?.group?.toLowerCase()||'exercise';window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(name+' '+muscle+' exercise proper form tutorial'),'_blank','noopener')};
 });
}
function patchStepCounter(){
 const start=$('v7StartSteps'),pause=$('v7StopSteps'),goal=$('v7StepGoal'),manual=$('v7ManualSteps'),save=$('v7SaveSteps');
 if(!start||!pause||!goal||!manual||!save)return;
 // Stop the V7.0 motion listener before installing the cadence-filtered listener.
 try{pause.onclick?.()}catch(e){}
 let running=false,baseline=null,above=false,lastPeak=0,peaks=[],countedThrough=0;
 const status=$('v7StepStatus');
 const draw=()=>{
  const s=read(STEP,{goal:8000,days:{}}),n=s.days?.[today()]||0,g=s.goal||8000;
  $('v7StepCount').textContent=n.toLocaleString('en-IN');
  $('v7StepBar').style.width=Math.min(100,n/g*100)+'%';
  manual.value=n;goal.value=g;
 };
 function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
 function addSteps(n){
  const s=read(STEP,{goal:8000,days:{}});s.days=s.days||{};s.days[today()]=(s.days[today()]||0)+n;write(STEP,s);draw();
 }
 function motion(e){
  if(!running)return;
  const a=e.acceleration;
  const g=e.accelerationIncludingGravity;
  let mag;
  if(a&&[a.x,a.y,a.z].every(v=>v!==null&&v!==undefined))mag=Math.sqrt(a.x*a.x+a.y*a.y+a.z*a.z);
  else if(g&&[g.x,g.y,g.z].every(v=>v!==null&&v!==undefined))mag=Math.sqrt(g.x*g.x+g.y*g.y+g.z*g.z);
  else return;
  if(baseline===null)baseline=mag;
  baseline=baseline*.92+mag*.08;
  const dynamic=Math.abs(mag-baseline);
  const now=Date.now();
  if(dynamic>1.25&&!above&&now-lastPeak>280){
   above=true;lastPeak=now;peaks.push(now);if(peaks.length>4)peaks.shift();
   if(peaks.length>=3){
    const intervals=peaks.slice(1).map((t,i)=>t-peaks[i]);
    const avg=intervals.reduce((a,b)=>a+b,0)/intervals.length;
    const regular=intervals.every(x=>x>=300&&x<=1300)&&Math.max(...intervals)-Math.min(...intervals)<Math.max(220,avg*.42);
    if(regular){
     if(countedThrough<peaks.length){addSteps(peaks.length-countedThrough);countedThrough=peaks.length;}
     else addSteps(1);
    }else{countedThrough=0}
   }
  }
  if(dynamic<.65)above=false;
  if(peaks.length&&now-peaks[peaks.length-1]>1600){peaks=[];countedThrough=0;above=false}
 }
 start.onclick=async()=>{
  if(!('DeviceMotionEvent'in window)){status.textContent='Motion sensor unavailable. Steps manually enter करें.';return}
  try{
   if(typeof DeviceMotionEvent.requestPermission==='function'){
    const p=await DeviceMotionEvent.requestPermission();if(p!=='granted')throw new Error('permission denied');
   }
   if(!running){running=true;baseline=null;above=false;lastPeak=0;peaks=[];countedThrough=0;window.addEventListener('devicemotion',motion);status.textContent='Walking pattern detection ON · app open रखें.'}
  }catch(e){status.textContent='Sensor permission unavailable. Manual steps use करें.'}
 };
 pause.onclick=()=>{running=false;window.removeEventListener('devicemotion',motion);peaks=[];countedThrough=0;above=false;status.textContent='Paused · Resume के लिए Start sensor दबाएँ.'};
 save.onclick=()=>{
  const s=read(STEP,{goal:8000,days:{}});s.goal=Math.max(500,Math.min(50000,+goal.value||8000));s.days=s.days||{};s.days[today()]=Math.max(0,+manual.value||0);write(STEP,s);draw();status.textContent=running?'Walking pattern detection ON.':'Steps and target saved.';
 };
 draw();
}
function init(){
 buildTargetMap();
 addTargetPicker();
 bindLibrary();
 patchStepCounter();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,1300));
else setTimeout(init,1300);
})();
